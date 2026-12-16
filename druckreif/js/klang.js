/* DRUCKREIF – Klänge (im Code erzeugt, keine Dateien) und Vorlesen (Gerätestimme).
   Einstellung in localStorage 'druckreif-ton' ('1' an, '0' aus). Standard: an. */
(function () {
  'use strict';
  let ctx = null;
  const an = () => { try { return localStorage.getItem('druckreif-ton') !== '0'; } catch (e) { return true; } };
  const setze = (v) => { try { localStorage.setItem('druckreif-ton', v ? '1' : '0'); } catch (e) { /* egal */ } };
  function ac() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function ton(freq, dauer, typ = 'sine', laut = 0.18, start = 0, gleiten = 0) {
    const a = ac(); if (!a) return;
    const t = a.currentTime + start, o = a.createOscillator(), g = a.createGain();
    o.type = typ; o.frequency.setValueAtTime(freq, t);
    if (gleiten) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + gleiten), t + dauer);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dauer + 0.02);
  }
  function rauschen(dauer, laut = 0.2, start = 0, filter = 1800, typ = 'bandpass') {
    const a = ac(); if (!a) return;
    const n = Math.floor(a.sampleRate * dauer), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime + start;
    s.buffer = buf; f.type = typ; f.frequency.value = filter; g.gain.value = laut;
    s.connect(f).connect(g).connect(a.destination); s.start(t);
  }
  const K = {
    an, umschalten() { setze(!an()); return an(); },
    klack() { if (!an()) return; rauschen(0.06, 0.5, 0, 900, 'lowpass'); ton(140, 0.09, 'square', 0.12, 0, -60); },
    richtig() { if (!an()) return; ton(660, 0.12, 'triangle', 0.16); ton(990, 0.18, 'triangle', 0.16, 0.1); },
    falsch() { if (!an()) return; ton(220, 0.16, 'sawtooth', 0.08, 0, -40); ton(165, 0.22, 'sawtooth', 0.08, 0.14, -30); },
    plopp() { if (!an()) return; ton(520, 0.09, 'sine', 0.2, 0, -300); },
    papier() { if (!an()) return; rauschen(0.18, 0.18, 0, 3500, 'highpass'); rauschen(0.12, 0.12, 0.12, 2500, 'highpass'); },
    whoosh() { if (!an()) return; rauschen(0.5, 0.12, 0, 700, 'bandpass'); },
    kasse() { if (!an()) return; ton(1320, 0.08, 'square', 0.06); ton(1760, 0.25, 'triangle', 0.14, 0.07); rauschen(0.08, 0.15, 0.05, 5000, 'highpass'); },
    surren(dauer = 0.8) { if (!an()) return; for (let i = 0; i < dauer / 0.05; i++) ton(180 + (i % 2) * 15, 0.045, 'sawtooth', 0.035, i * 0.05); },
    tusch() { if (!an()) return; [523, 659, 784, 1047].forEach((f, i) => ton(f, 0.25, 'triangle', 0.12, i * 0.09)); },
    /* Telefonklingeln: schneller Wechsel zweier Töne wie eine alte Telefonglocke, ca. 0,9 s */
    klingeln() { if (!an()) return; for (let i = 0; i < 18; i++) ton(i % 2 ? 1180 : 980, 0.045, 'triangle', 0.07, i * 0.05); },
    /* ganz leise Raumgeräusche für den Rundumblick */
    leise(art) {
      if (!an()) return;
      if (art === 'maschine') for (let i = 0; i < 24; i++) ton(170 + (i % 2) * 12, 0.045, 'sawtooth', 0.007, i * 0.05);
      else if (art === 'drucker') for (let i = 0; i < 14; i++) ton(380 + (i % 3) * 45, 0.06, 'square', 0.005, i * 0.07);
      else if (art === 'papier') { rauschen(0.22, 0.035, 0, 3500, 'highpass'); rauschen(0.15, 0.025, 0.18, 2800, 'highpass'); }
      else if (art === 'glocke') { ton(1568, 0.7, 'sine', 0.02); ton(1319, 0.9, 'sine', 0.016, 0.18); }
      else if (art === 'klack') rauschen(0.05, 0.07, 0, 900, 'lowpass');
      else if (art === 'band') rauschen(0.5, 0.03, 0, 1200, 'bandpass');
    },
    hupe() { if (!an()) return; ton(330, 0.25, 'square', 0.07); ton(311, 0.35, 'square', 0.07, 0.22); }
  };
  window.Klang = K;

  /* Vorlesen mit der deutschen Gerätestimme */
  window.Vorlesen = {
    geht: 'speechSynthesis' in window,
    sprich(text) {
      if (!this.geht) return;
      const s = window.speechSynthesis;
      if (s.speaking) { s.cancel(); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'de-DE'; u.rate = 1;
      const de = s.getVoices().find((v) => /^de(-|_)/i.test(v.lang));
      if (de) u.voice = de;
      s.speak(u);
    },
    stopp() { if (this.geht) window.speechSynthesis.cancel(); }
  };
})();
