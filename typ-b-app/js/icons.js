// Einheitliche Linien-Icons (24er Raster, Strich 2, Farbe = Textfarbe).
// Verwendung: ICO('book') liefert ein <svg>; in Missionen ersetzt gemeinsam.js Emojis automatisch.
(function () {
  const P = {
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
    ausweis: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16c.6-1.5 1.7-2 3-2s2.4.5 3 2M14 10h5M14 14h3"/>',
    datei: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    fabrik: '<path d="M2 20h20M4 20V10l5 3v-3l5 3V5h6v15"/><path d="M8 17h1M13 17h1M17 9v3"/>',
    klemmbrett: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M8 12h8M8 16h5"/>',
    formel: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
    sprechen: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    schloss: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    haken: '<path d="M20 6 9 17l-5-5"/>',
    kreuz: '<path d="M18 6 6 18M6 6l12 12"/>',
    stift: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
    drehen: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    tacho: '<path d="m12 14 4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    tachoLangsam: '<path d="m12 14-4-3"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    lineal: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z"/><path d="m7.5 10.5 2-2M10.5 13.5l2-2M13.5 16.5l2-2"/>',
    personal: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    strom: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    wartung: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    uhr: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    euro: '<path d="M4 10h12M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/>',
    baustelle: '<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14 2.3 6.3M14 6l7.7 7.7M8 6l8 8"/>',
    mond: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    runter: '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
    rauf: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    flamme: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.4 1.4 1.3 2.5 2.5 2.8z"/>',
    etikett: '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    folge: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    wecker: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>',
    muenzen: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4"/>',
    plus: '<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>',
    handy: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    stuhl: '<path d="M7 3h10v8H7zM5 11h14v3H5zM7 14v7M17 14v7"/>'
  };
  const ICO = (n, cls) => P[n] ? `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>` : '';
  // Emoji → Icon (für automatische Ersetzung in den Missionen)
  const EMOJI = {
    '📖': 'book', '🪪': 'ausweis', '📄': 'datei', '✉️': 'mail', '✉': 'mail', '🏭': 'fabrik', '📋': 'klemmbrett', '🔣': 'formel',
    '👋': 'sprechen', '🔒': 'schloss', '✎': 'stift', '↻': 'drehen', '⚙️': 'tacho', '⚙': 'tacho', '📏': 'lineal', '👷': 'personal',
    '⚡': 'strom', '🔧': 'wartung', '🕗': 'uhr', '💶': 'euro', '🚧': 'baustelle', '🌗': 'mond', '📉': 'runter', '📈': 'rauf',
    '🔥': 'flamme', '🐢': 'tachoLangsam', '🏷️': 'etikett', '🏷': 'etikett', '🔁': 'folge', '⏰': 'wecker', '⏱️': 'uhr', '⏱': 'uhr', '📱': 'handy',
    '🔩': 'muenzen', '➕': 'plus', '🪑': 'stuhl'
  };
  window.ICO = ICO;
  window.ICO_EMOJI = EMOJI;

  // Emojis im Text automatisch durch Icons ersetzen (auch bei später eingefügtem Inhalt)
  const keys = Object.keys(EMOJI).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const RX = new RegExp('(' + keys.join('|') + ')\\uFE0F?', 'g');
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, TITLE: 1 };
  function ersetzeText(t) {
    if (!t.nodeValue || !RX.test(t.nodeValue)) { RX.lastIndex = 0; return; }
    RX.lastIndex = 0;
    const p = t.parentNode; if (!p || SKIP[p.nodeName] || (p.closest && p.closest('svg'))) return;
    const span = document.createElement('span');
    span.innerHTML = t.nodeValue.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(RX, (m, k) => ICO(EMOJI[k] || EMOJI[k + '️']));
    const frag = document.createDocumentFragment();
    while (span.firstChild) frag.appendChild(span.firstChild);
    p.replaceChild(frag, t);
  }
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) { ersetzeText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const l = []; while (w.nextNode()) l.push(w.currentNode);
    l.forEach(ersetzeText);
  }
  function start() {
    scan(document.body);
    new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(scan))).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
