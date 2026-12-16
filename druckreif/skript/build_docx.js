// blocks.json -> Skript_Deckungsbeitragsrechnung.docx
const fs = require('fs'), path = require('path');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  AlignmentType, ImageRun, PageBreak, Footer, Header, PageNumber, LevelFormat, HeadingLevel, TableLayoutType } = require('docx');
const H = __dirname;
const { meta, blocks } = JSON.parse(fs.readFileSync(path.join(H, 'blocks.json'), 'utf8'));
const F = 'Times New Roman';
const C = { tinte: '1E2A30', petrol: '1F5F63', koralle: 'E8604C', creme: 'FBF7EF', papier: 'F6F1E8', leise: '5B6670', grau: 'F3F5F5', zeile: 'FAF8F3', linie: 'C9CDCF' };
const TEXTW = 9070; // A4, Ränder 2,5 cm

function runs(s, o = {}) {
  const out = []; const re = /(\*\*(.+?)\*\*|(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*]))/g; let last = 0, m;
  const size = o.size || 24;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(new TextRun({ text: s.slice(last, m.index), font: F, size, bold: o.bold, italics: o.italics, color: o.color }));
    if (m[2]) out.push(new TextRun({ text: m[2], font: F, size, bold: true, italics: o.italics, color: o.color }));
    else out.push(new TextRun({ text: m[3], font: F, size, italics: true, bold: o.bold, color: o.color }));
    last = re.lastIndex;
  }
  if (last < s.length) out.push(new TextRun({ text: s.slice(last), font: F, size, bold: o.bold, italics: o.italics, color: o.color }));
  return out;
}
const P = (s, o = {}) => new Paragraph({ children: runs(s, o), spacing: { after: o.after ?? 100, before: o.before ?? 0, line: 276 }, alignment: o.align, keepNext: o.keepNext, keepLines: true });
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const thin = { style: BorderStyle.SINGLE, size: 4, color: C.linie };

function pngSize(file) { const b = fs.readFileSync(file); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; }

function table(b, width) {
  const n = b.head.length;
  const all = [b.head, ...b.rows];
  const small = n >= 7 ? 18 : n >= 5 ? 19 : 21;
  // Spaltenbreiten nach Textlänge
  const clean = t => (t || '').replace(/\*/g, '');
  const capped = [...Array(n)].map((_, i) => {
    const body = Math.max(0, ...b.rows.map(r => clean(r[i]).length));
    const hw = Math.max(...clean(b.head[i]).split(/\s+/).map(x => x.length));
    const hl = clean(b.head[i]).length;
    return 3 + Math.max(5, Math.min(i === 0 ? 34 : 30, Math.max(body, hw + 1, Math.min(hl, 12))));
  });
  // Mindestbreite: längstes Wort passt ohne Trennung
  const cw = small * 5.2; // DXA je Zeichen (grob)
  const minw = [...Array(n)].map((_, i) => Math.round(Math.max(...all.map(r => Math.max(...clean(r[i]).split(/\s+/).map(x => x.length)))) * cw + 200));
  const sum = capped.reduce((a, c) => a + c, 0);
  let w = capped.map(l => width * l / sum);
  for (let it = 0; it < 5; it++) {
    const fix = w.map((x, i) => x < minw[i]);
    const need = w.reduce((a, x, i) => a + (fix[i] ? minw[i] - x : 0), 0);
    if (need <= 0) break;
    const free = w.reduce((a, x, i) => a + (fix[i] ? 0 : x), 0);
    w = w.map((x, i) => fix[i] ? minw[i] : x - need * x / free);
  }
  w = w.map(x => Math.floor(x)); w[0] += width - w.reduce((a, c) => a + c, 0);
  const cell = (txt, i, head, ri) => new TableCell({
    width: { size: w[i], type: WidthType.DXA },
    shading: head ? { type: ShadingType.CLEAR, fill: C.petrol, color: 'auto' } : (ri % 2 ? { type: ShadingType.CLEAR, fill: C.zeile, color: 'auto' } : undefined),
    margins: { top: 40, bottom: 40, left: 80, right: 80 },
    borders: { top: thin, bottom: thin, left: thin, right: thin },
    children: [new Paragraph({ alignment: b.align[i] === 'r' ? AlignmentType.RIGHT : AlignmentType.LEFT, children: runs(txt, { size: small, bold: head, color: head ? 'FFFFFF' : undefined }) })]
  });
  return new Table({
    width: { size: width, type: WidthType.DXA }, columnWidths: w, layout: TableLayoutType.FIXED,
    rows: [new TableRow({ tableHeader: true, cantSplit: true, children: b.head.map((c, i) => cell(c, i, true, 0)) }),
      ...b.rows.map((r, ri) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, i, false, ri)) }))]
  });
}

const BOX = {
  merke: { t: 'Merke', fill: C.creme, rand: C.petrol, tc: C.petrol },
  fehler: { t: 'Typischer Fehler', fill: 'FFFFFF', rand: C.koralle, tc: 'B8402E' },
  beispiel: { t: 'Beispiel', fill: 'FFFFFF', rand: C.petrol, tc: C.petrol, duenn: true },
  hinweis: { t: 'Hinweis', fill: C.grau, rand: C.linie, tc: C.tinte, duenn: true },
  uebung: { t: 'Übung', fill: 'FFFFFF', rand: '9AA3A8', tc: C.tinte, duenn: true, dash: true },
  einstieg: { t: 'Bei DRUCKREIF', fill: C.papier, rand: C.leise, tc: C.leise, kursiv: true },
};

function render(bs, width, ctx = {}) {
  const out = [];
  for (const b of bs) {
    switch (b.t) {
      case 'h2': out.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: b.text, font: F })] })); break;
      case 'h3': out.push(P(b.text, { bold: true, keepNext: true, before: 120 })); break;
      case 'station': out.push(P(b.text.toUpperCase(), { size: 18, bold: true, color: C.petrol, after: 40 })); break;
      case 'p': out.push(P(b.text, { italics: ctx.kursiv })); break;
      case 'formel': out.push(new Paragraph({ alignment: AlignmentType.CENTER, shading: { type: ShadingType.CLEAR, fill: C.creme, color: 'auto' }, spacing: { before: 120, after: 160 },
        children: runs(b.text, { bold: true, size: 26 }) })); break;
      case 'ul': case 'ol': { const ref = b.t === 'ul' ? 'punkte' : NUMREF();
        b.items.forEach(it => out.push(new Paragraph({ numbering: { reference: ref, level: 0 },
        children: runs(it, { italics: ctx.kursiv }), spacing: { after: 60, line: 276 }, keepLines: true })));
        break; }
      case 'img': {
        const f = path.join(H, b.src + '.png'); const s = pngSize(f);
        let wpx = b.src.includes('portfolio') ? 380 : b.src.includes('kapazitaet') ? 580 : 520; let hpx = Math.round(wpx * s.h / s.w);
        out.push(new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 40 }, children: [new ImageRun({ type: 'png', data: fs.readFileSync(f), transformation: { width: wpx, height: hpx }, altText: { title: b.cap, description: b.cap, name: b.src } })] }));
        out.push(P(b.cap, { size: 20, italics: true, color: C.leise, align: AlignmentType.CENTER, after: 200 }));
        break; }
      case 'table': out.push(table(b, width)); out.push(spacer(80)); break;
      case 'box': {
        const k = BOX[b.kind]; const inner = width - 400;
        const kids = [P(b.title || k.t, { bold: true, color: k.tc, keepNext: true, after: 60 }), ...render(b.children, inner, { kursiv: k.kursiv })];
        const rb = { style: k.dash ? BorderStyle.DASHED : BorderStyle.SINGLE, size: k.duenn ? 6 : 12, color: k.rand };
        out.push(new Table({ width: { size: width, type: WidthType.DXA }, columnWidths: [width], layout: TableLayoutType.FIXED,
          rows: [new TableRow({ cantSplit: b.kind !== 'beispiel' && b.kind !== 'hinweis', children: [new TableCell({ width: { size: width, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: k.fill, color: 'auto' }, margins: { top: 100, bottom: 60, left: 180, right: 180 },
            borders: { top: rb, bottom: rb, right: rb, left: { ...rb, size: k.duenn ? 6 : 36 } }, children: kids })] })] }));
        out.push(spacer(100));
        break; }
    }
  }
  return out;
}
let numCount = 0; const NUMREF = () => 'zahlen-' + (++numCount);

// Gliederung in Kapitel
const secs = []; let cur = null;
for (const b of blocks) { if (b.t === 'h1') { cur = { h: b, body: [] }; secs.push(cur); } else if (cur) cur.body.push(b); }

const children = []; const SPACER = new WeakSet(); const spacer = (a) => { const p = new Paragraph({ spacing: { after: a }, children: [] }); SPACER.add(p); return p; };
// Titelseite
children.push(new Paragraph({ spacing: { before: 600, after: 200 }, children: [new TextRun({ text: 'LK WIRTSCHAFTSLEHRE · Q1.1', font: F, size: 22, bold: true, color: C.leise })] }));
children.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: meta[0], font: F, size: 56, bold: true, color: C.petrol })] }));
children.push(P('Kostenarten, Deckungsbeitrag, Gewinnschwelle, Zusatzauftrag, Engpass und Produktprogramm', { size: 28, after: 400 }));
children.push(P('Skript zur Lern-App DRUCKREIF', { size: 24, color: C.leise, after: 500 }));
children.push(P('Inhalt', { bold: true, size: 28, color: C.petrol, after: 120 }));
for (const s of secs) {
  children.push(P(s.h.text, { bold: true, after: 20, before: 60 }));
  const subs = s.body.filter(b => b.t === 'h2' && !s.h.id.startsWith('loesungen'));
  if (subs.length) children.push(new Paragraph({ indent: { left: 360 }, spacing: { after: 40 }, children: runs(subs.map(x => x.text).join('  ·  '), { size: 19, color: C.leise }) }));
}
for (const s of secs) {
  children.push(new Paragraph({ children: [new PageBreak()] }));
  const st = s.body.find(b => b.t === 'station'); if (st) children.push(...render([st], TEXTW));
  children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: s.h.text, font: F })] }));
  const r = render(s.body.filter(b => b.t !== 'station'), TEXTW); while (r.length && SPACER.has(r[r.length - 1])) r.pop(); children.push(...r);
}

// Nummerierungen: je Liste eine eigene Referenz, damit jede nummerierte Liste bei 1 beginnt
const nums = [{ reference: 'punkte', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 280 } } } }] }];
for (let i = 1; i <= numCount; i++) nums.push({ reference: 'zahlen-' + i, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 320 } } } }] });

const doc = new Document({
  creator: 'LK Wirtschaftslehre', title: 'Skript Deckungsbeitragsrechnung',
  styles: {
    default: { document: { run: { font: F, size: 24, color: C.tinte } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: F, size: 36, bold: true, color: C.petrol }, paragraph: { spacing: { before: 0, after: 200 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: F, size: 28, bold: true, color: C.tinte }, paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, outlineLevel: 1 } },
    ]
  },
  numbering: { config: nums },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1300, bottom: 1300, left: 1418, right: 1418 } }, titlePage: true },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'Skript Deckungsbeitragsrechnung · DRUCKREIF', font: F, size: 18, color: C.leise })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: ['Seite ', PageNumber.CURRENT, ' von ', PageNumber.TOTAL_PAGES], font: F, size: 18, color: C.leise })] })] }) },
    children
  }]
});
Packer.toBuffer(doc).then(buf => { fs.writeFileSync(path.join(H, 'Skript_Deckungsbeitragsrechnung.docx'), buf); console.log('docx ok'); });
