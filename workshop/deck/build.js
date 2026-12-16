// Build the 50-slide "Bold Story" deck from content.js
const pptxgen = require('pptxgenjs');
const path = require('path');
const { applyTheme } = require('/root/.claude/skills/synced/1a04a215-a608-4738-b9bb-2a5d7bb2fac8_0c3e89c5-6dc9-4ddb-825a-ee4b5db339c9/pptx/scripts/apply_theme.js');
const { SOURCES, CHAPTERS, SLIDES } = require('./content.js');

const THEME = {
  name: 'Bold Story',
  headFontFace: 'Archivo Black',
  bodyFontFace: 'DM Sans',
  colors: {
    dk1: '0D0D0D', lt1: 'FFFFFF', dk2: '5A5A5A', lt2: 'F1F1EE',
    accent1: 'FFE14D', accent2: '0A66C2', accent3: '2B2B2B', accent4: 'BDBDBD', accent5: 'FFF3B0', accent6: '8A8A8A',
    hlink: '0A66C2', folHlink: '5A5A5A',
  },
};
const YEL = 'FFE14D';

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pres.author = 'Edward Ng';
pres.title = 'LinkedIn: From Campus to Career';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const W = 13.333, M = 0.6, CW = W - 2 * M;

// ---------- layouts ----------
const footer = (color) => [
  { text: { text: 'From campus to career', options: { x: M, y: 6.95, w: 6, h: 0.3, fontSize: 11, color, margin: 0 } } },
];
const titlePh = (color, size = 34, y = 0.5, h = 1.15) => ({
  placeholder: { options: { name: 'title', type: 'title', x: M, y, w: CW, h, fontFace: THEME.headFontFace, fontSize: size, color, valign: 'top', align: 'left', margin: 0, lineSpacingMultiple: 0.95 }, text: '' },
});
const num = (color) => ({ x: 12.2, y: 6.95, w: 0.55, h: 0.3, fontSize: 11, color, align: 'right' });

pres.defineSlideMaster({ title: 'LIGHT', background: { color: C.background1 }, objects: [...footer(C.text2), titlePh(C.text1)], slideNumber: num(C.text2) });
pres.defineSlideMaster({ title: 'YELLOW', background: { color: C.accent1 }, objects: [...footer(C.text1), titlePh(C.text1)], slideNumber: num(C.text1) });
pres.defineSlideMaster({ title: 'DARK', background: { color: C.text1 }, objects: [...footer(C.accent4), titlePh(C.background1)], slideNumber: num(C.accent4) });
pres.defineSlideMaster({ title: 'STATEMENT', background: { color: C.text1 }, objects: [...footer(C.accent4), titlePh(C.background1, 60, 1.7, 2.6)], slideNumber: num(C.accent4) });
pres.defineSlideMaster({ title: 'COVER', background: { color: C.background1 }, objects: [titlePh(C.text1, 88, 1.1, 2.9)] });

// ---------- helpers ----------
const T = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, fontFace: THEME.bodyFontFace, valign: 'top', ...o });
const H = (s, text, o) => T(s, text, { fontFace: THEME.headFontFace, ...o });
const runsHL = (title, hl, dark) => {
  if (!hl || !title.includes(hl)) return title;
  const i = title.indexOf(hl), out = [];
  if (i > 0) out.push({ text: title.slice(0, i) });
  out.push({ text: hl, options: dark ? { highlight: YEL, color: '0D0D0D' } : { highlight: YEL } });
  if (i + hl.length < title.length) out.push({ text: title.slice(i + hl.length) });
  return out;
};
const box = (s, x, y, w, h, fill, o = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill, width: 0 }, rectRadius: 0.12, ...o });
const circle = (s, x, y, d, fill, o = {}) => s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill, width: 0 }, ...o });
const srcLine = (s, text, color = C.text2) => T(s, text, { x: M, y: 6.4, w: CW, h: 0.4, fontSize: 12, color, valign: 'bottom' });
const tagNew = (s, sl, dark) => {
  if (sl.tag !== 'new') return;
  box(s, 11.25, 0.18, 1.5, 0.32, dark ? C.accent1 : C.text1, { objectName: 'new-tag', rectRadius: 0.16 });
  T(s, 'New in 2025–26', { x: 11.25, y: 0.18, w: 1.5, h: 0.32, fontSize: 10, bold: true, align: 'center', valign: 'middle', color: dark ? C.text1 : C.background1 });
};
const titleOf = (sl) => sl.title.replace(/\.$/, '');

// ---------- slide renderers ----------
const R = {
  cover(s, sl) {
    s.addText(runsHL(sl.title, sl.hl), { placeholder: 'title' });
    T(s, sl.sub, { x: M, y: 4.35, w: 10, h: 1.0, fontSize: 22, color: C.text1 });
    box(s, M, 5.9, 3.2, 0.5, C.accent1, { rectRadius: 0.25 });
    T(s, 'Workshop · 120 minutes', { x: M, y: 5.9, w: 3.2, h: 0.5, fontSize: 14, bold: true, align: 'center', valign: 'middle', color: C.text1 });
    T(s, sl.who, { x: 8.7, y: 5.75, w: 4.03, h: 0.9, fontSize: 16, bold: true, align: 'right', color: C.text1, valign: 'bottom' });
  },
  poll(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    const widths = [1, 0.86, 0.76, 0.68];
    sl.items.forEach((it, i) => {
      const y = 1.95 + i * 1.08;
      box(s, M, y, CW * widths[i], 0.82, i === 0 ? C.accent1 : C.background2, { objectName: `poll-bar-${i + 1}` });
      T(s, it, { x: M + 0.3, y, w: CW - 0.6, h: 0.82, fontSize: 22, bold: true, valign: 'middle', color: C.text1 });
    });
    T(s, 'Keep your hand up only while the answer is yes', { x: M, y: 6.3, w: CW, h: 0.4, fontSize: 14, color: C.text2 });
  },
  timeline(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    const n = sl.items.length, y0 = 2.75, step = CW / n;
    s.addShape(pres.shapes.LINE, { x: M + 0.2, y: y0 + 0.2, w: CW - 0.4, h: 0, line: { color: C.text1, width: 2 } });
    sl.items.forEach(([d, t], i) => {
      const x = M + i * step;
      circle(s, x + 0.05, y0 + 0.02, 0.36, i === 0 ? C.background2 : C.accent1, { line: { color: C.text1, width: 2 } });
      H(s, d, { x, y: y0 + 0.65, w: step - 0.25, h: 0.5, fontSize: 22, color: C.text1 });
      T(s, t, { x, y: y0 + 1.25, w: step - 0.3, h: 1.6, fontSize: 16, color: C.text1 });
    });
    box(s, M, 5.75, CW, 0.65, C.text1);
    T(s, sl.foot, { x: M + 0.3, y: 5.75, w: CW - 0.6, h: 0.65, fontSize: 18, bold: true, valign: 'middle', color: C.background1 });
  },
  stats(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    const n = sl.stats.length, gap = 0.35, w = (CW - gap * (n - 1)) / n;
    sl.stats.forEach(([b, l, src], i) => {
      const x = M + i * (w + gap);
      H(s, b, { x, y: 2.0, w, h: 1.5, fontSize: 64, color: C.text1 });
      T(s, l, { x, y: 3.65, w, h: 0.9, fontSize: 22, bold: true, color: C.text1 });
      T(s, src, { x, y: 4.6, w, h: 0.4, fontSize: 12, color: C.text1 });
    });
    srcLine(s, 'Members are registered accounts, not daily users. The Malaysia figure is advertising reach.', C.text1);
  },
  stat(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    H(s, sl.big, { x: M, y: 1.75, w: 5.4, h: 2.6, fontSize: sl.big.length > 3 ? 120 : 150, color: C.text1, valign: 'middle' });
    T(s, sl.label, { x: 6.3, y: 2.05, w: 6.43, h: 2.2, fontSize: 28, bold: true, color: C.text1, valign: 'middle' });
    if (sl.extra) {
      box(s, M, 4.65, CW, 1.15, C.background1, { objectName: 'extra-card' });
      T(s, sl.extra, { x: M + 0.3, y: 4.65, w: CW - 0.6, h: 1.15, fontSize: 17, color: C.text1, valign: 'middle' });
    }
    srcLine(s, 'Source: ' + sl.srcLine, C.text1);
  },
  compare(s, sl) {
    s.addText(titleOf(sl), { placeholder: 'title' });
    const y = 1.95, h = sl.foot ? 3.9 : 4.4, w = 5.55;
    box(s, M, y, w, h, C.background2, { objectName: 'left-card' });
    box(s, W - M - w, y, w, h, C.text1, { objectName: 'right-card' });
    T(s, sl.left.h, { x: M + 0.35, y: y + 0.3, w: w - 0.7, h: 0.45, fontSize: 16, bold: true, color: C.text2 });
    T(s, sl.right.h, { x: W - M - w + 0.35, y: y + 0.3, w: w - 0.7, h: 0.45, fontSize: 16, bold: true, color: C.accent1 });
    const list = (items, color, strike) => items.map((t, i) => ({ text: t, options: { color, strike: strike ? 'sngStrike' : undefined, breakLine: i < items.length - 1, paraSpaceAfter: 12 } }));
    const fs = (items) => (items.join('').length > 90 ? 20 : 22);
    T(s, list(sl.left.items, C.text2, sl.left.h === 'Instead of'), { x: M + 0.35, y: y + 0.9, w: w - 0.7, h: h - 1.2, fontSize: fs(sl.left.items) });
    T(s, list(sl.right.items, C.background1, false), { x: W - M - w + 0.35, y: y + 0.9, w: w - 0.7, h: h - 1.2, fontSize: fs(sl.right.items), bold: true });
    s.addShape(pres.shapes.RIGHT_ARROW, { x: W / 2 - 0.35, y: y + h / 2 - 0.3, w: 0.7, h: 0.6, fill: { color: C.accent1 }, line: { color: C.text1, width: 1.5 } });
    if (sl.foot) srcLine(s, sl.foot);
  },
  dark(s, sl) {
    s.addText(runsHL(titleOf(sl), sl.hl, true), { placeholder: 'title' });
    T(s, sl.sub, { x: M, y: 4.55, w: 9.5, h: 1.6, fontSize: 24, color: C.background2 });
  },
  closing(s, sl) {
    s.addText(runsHL(titleOf(sl), sl.hl, true), { placeholder: 'title' });
    H(s, sl.sub, { x: M, y: 4.45, w: 8, h: 0.9, fontSize: 40, color: C.accent1 });
    T(s, sl.who, { x: M, y: 5.6, w: 9, h: 0.5, fontSize: 18, color: C.background2 });
  },
  anatomy(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    // profile mock
    const x = M, y = 1.85, w = 6.6;
    box(s, x, y, w, 4.75, C.background2, { objectName: 'profile-mock' });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.2, y: y + 0.2, w: w - 0.4, h: 0.9, fill: { color: C.accent4 }, line: { width: 0, color: C.accent4 }, objectName: 'mock-banner' });
    circle(s, x + 0.45, y + 0.6, 1.0, C.background1, { line: { color: C.text1, width: 2 }, objectName: 'mock-photo' });
    const bar = (bx, by, bw, bh, c, name) => s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: bw, h: bh, fill: { color: c }, line: { width: 0, color: c }, objectName: name });
    bar(x + 1.7, y + 1.25, 2.4, 0.22, C.text1, 'mock-name');
    bar(x + 0.45, y + 1.75, 5.2, 0.18, C.text2, 'mock-headline');
    bar(x + 0.45, y + 2.2, 5.6, 0.12, C.accent4, 'mock-about-1');
    bar(x + 0.45, y + 2.42, 4.9, 0.12, C.accent4, 'mock-about-2');
    box(s, x + 0.45, y + 2.75, 5.7, 0.7, C.background1, { objectName: 'mock-exp' });
    [0, 1, 2].forEach(i => box(s, x + 0.45 + i * 1.3, y + 3.6, 1.15, 0.32, C.accent1, { rectRadius: 0.16, objectName: 'mock-skill' }));
    [0, 1].forEach(i => box(s, x + 4.45 + i * 0.85, y + 3.55, 0.75, 0.95, C.background1, { objectName: 'mock-featured' }));
    // labels with target y on mock
    const targets = [y + 1.1, y + 0.55, y + 1.84, y + 2.35, y + 3.1, y + 3.76, y + 4.0];
    const lx = 7.75;
    sl.labels.forEach((lab, i) => {
      const ly = 1.9 + i * 0.66;
      s.addShape(pres.shapes.LINE, { x: x + w + 0.05, y: targets[i], w: lx - (x + w + 0.05), h: ly + 0.22 - targets[i], line: { color: C.text1, width: 1 }, flipV: ly + 0.22 < targets[i] });
      box(s, lx, ly, 2.4, 0.44, C.accent1, { rectRadius: 0.22 });
      T(s, `${i + 1}  ${lab}`, { x: lx + 0.2, y: ly, w: 2.2, h: 0.44, fontSize: 16, bold: true, valign: 'middle', color: C.text1 });
    });
    T(s, 'Top three decide if they scroll.\nThe rest decide if they message you.', { x: 10.45, y: 1.95, w: 2.3, h: 1.6, fontSize: 15, color: C.text2 });
  },
  cards(s, sl, idx) {
    s.addText(titleOf(sl), { placeholder: 'title' });
    tagNew(s, sl);
    const n = sl.cards.length, grid = idx % 2 === 0; // alternate 2x2 and 4-across
    const top = 1.95, bottom = sl.foot ? 6.15 : 6.55;
    sl.cards.forEach(([h, b], i) => {
      let x, y, w, hh;
      if (grid) { w = (CW - 0.35) / 2; hh = (bottom - top - 0.35) / 2; x = M + (i % 2) * (w + 0.35); y = top + Math.floor(i / 2) * (hh + 0.35); }
      else { w = (CW - 0.35 * (n - 1)) / n; hh = Math.min(bottom - top, 3.5); x = M + i * (w + 0.35); y = top + 0.2; }
      box(s, x, y, w, hh, C.background2, { objectName: `card-${i + 1}` });
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.3, y: y + 0.32, w: 0.3, h: 0.3, fill: { color: C.accent1 }, line: { color: C.text1, width: 1.5 }, objectName: `card-mark-${i + 1}` });
      T(s, h, { x: x + 0.3, y: y + 0.8, w: w - 0.6, h: grid ? 0.5 : 0.95, fontSize: 21, bold: true, color: C.text1 });
      T(s, b, { x: x + 0.3, y: y + (grid ? 1.35 : 1.85), w: w - 0.6, h: grid ? hh - 1.55 : hh - 2.1, fontSize: 17, color: C.text1 });
    });
    if (sl.foot) srcLine(s, sl.foot);
  },
  cards3(s, sl) {
    s.addText(titleOf(sl), { placeholder: 'title' });
    tagNew(s, sl);
    const n = sl.cards.length, gap = 0.35, w = (CW - gap * (n - 1)) / n, top = 2.05, hh = 3.75;
    sl.cards.forEach(([h, b], i) => {
      const x = M + i * (w + gap), dark = i === 1;
      box(s, x, top, w, hh, dark ? C.text1 : C.background2, { objectName: `card-${i + 1}` });
      circle(s, x + 0.35, top + 0.35, 0.8, C.accent1);
      H(s, String(i + 1), { x: x + 0.35, y: top + 0.35, w: 0.8, h: 0.8, fontSize: 28, align: 'center', valign: 'middle', color: C.text1 });
      T(s, h, { x: x + 0.35, y: top + 1.45, w: w - 0.7, h: 1.0, fontSize: 22, bold: true, color: dark ? C.background1 : C.text1 });
      T(s, b, { x: x + 0.35, y: top + 2.5, w: w - 0.7, h: hh - 2.7, fontSize: 17, color: dark ? C.background2 : C.text1 });
    });
    if (sl.foot) srcLine(s, sl.foot);
  },
  exercise(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    T(s, `Exercise ${sl.n}`, { x: M, y: 0.18, w: 4, h: 0.32, fontSize: 14, bold: true, color: C.accent1 });
    circle(s, 10.0, 1.85, 2.6, C.accent1, { objectName: 'timer' });
    H(s, sl.time, { x: 10.0, y: 1.85, w: 2.6, h: 2.6, fontSize: 40, align: 'center', valign: 'middle', color: C.text1 });
    sl.steps.forEach((st, i) => {
      const y = 2.0 + i * 0.95;
      circle(s, M, y, 0.62, C.background1);
      H(s, String(i + 1), { x: M, y, w: 0.62, h: 0.62, fontSize: 22, align: 'center', valign: 'middle', color: C.text1 });
      T(s, st, { x: M + 0.9, y, w: 8.2, h: 0.62, fontSize: 22, valign: 'middle', color: C.background1 });
    });
    box(s, M, 5.15, CW, 1.0, C.accent1, { objectName: 'check-box' });
    T(s, sl.check, { x: M + 0.35, y: 5.15, w: CW - 0.7, h: 1.0, fontSize: 19, bold: true, valign: 'middle', color: C.text1 });
  },
  steps(s, sl) {
    s.addText(titleOf(sl), { placeholder: 'title' });
    tagNew(s, sl);
    const n = sl.steps.length, gap = 0.45, w = (CW - gap * (n - 1)) / n, top = 2.1, hh = 3.3;
    sl.steps.forEach(([h, b], i) => {
      const x = M + i * (w + gap);
      box(s, x, top, w, hh, i === n - 1 ? C.accent1 : C.background2, { objectName: `step-${i + 1}` });
      T(s, String(i + 1), { x: x + 0.3, y: top + 0.3, w: 1, h: 0.4, fontSize: 15, bold: true, color: C.text2 });
      H(s, h, { x: x + 0.3, y: top + 0.7, w: w - 0.5, h: 0.95, fontSize: 22, color: C.text1 });
      T(s, b, { x: x + 0.3, y: top + 1.75, w: w - 0.5, h: hh - 1.9, fontSize: 17, color: C.text1 });
      if (i < n - 1) s.addShape(pres.shapes.CHEVRON, { x: x + w + 0.08, y: top + hh / 2 - 0.2, w: 0.29, h: 0.4, fill: { color: C.text1 }, line: { color: C.text1, width: 0 } });
    });
    if (sl.foot) srcLine(s, sl.foot);
  },
  beforeafter(s, sl) {
    s.addText(titleOf(sl), { placeholder: 'title' });
    const w = 5.55, y = 1.95, h = 4.2;
    [[sl.before, 'Before', M, C.background2, C.text2], [sl.after, 'After', W - M - w, C.text1, C.background1]].forEach(([items, lab, x, fill, ink], k) => {
      box(s, x, y, w, h, fill, { objectName: `${lab.toLowerCase()}-card` });
      circle(s, x + 0.35, y + 0.35, 0.9, k ? C.accent1 : C.accent4);
      H(s, lab, { x: x + 1.45, y: y + 0.5, w: 3, h: 0.6, fontSize: 28, color: k ? C.accent1 : C.text2 });
      items.forEach((t, i) => T(s, t, { x: x + 0.35, y: y + 1.55 + i * 0.6, w: w - 0.7, h: 0.55, fontSize: 18, bold: k === 1, color: ink, valign: 'middle' }));
    });
    s.addShape(pres.shapes.RIGHT_ARROW, { x: W / 2 - 0.35, y: y + h / 2 - 0.3, w: 0.7, h: 0.6, fill: { color: C.accent1 }, line: { color: C.text1, width: 1.5 } });
    srcLine(s, sl.foot + ' · Same person, same CGPA, same experience');
  },
  story(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    T(s, 'My story', { x: M, y: 0.18, w: 4, h: 0.32, fontSize: 14, bold: true, color: C.accent1 });
    const w = CW / 3;
    sl.stats.forEach(([b, l], i) => {
      H(s, b, { x: M + i * w, y: 1.9, w: w - 0.3, h: 1.3, fontSize: 60, color: C.accent1 });
      T(s, l, { x: M + i * w, y: 3.2, w: w - 0.3, h: 0.5, fontSize: 20, color: C.background2 });
    });
    H(s, sl.head, { x: M, y: 4.3, w: CW, h: 1.8, fontSize: 44, color: C.background1 });
  },
  storyquote(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    T(s, 'My story', { x: M, y: 0.18, w: 4, h: 0.32, fontSize: 14, bold: true, color: C.accent1 });
    H(s, '“', { x: M, y: 1.65, w: 1.2, h: 1.3, fontSize: 110, color: C.accent1 });
    T(s, sl.quote.replace(/[“”]/g, ''), { x: M + 1.3, y: 1.95, w: CW - 1.3, h: 2.3, fontSize: 22, italic: true, color: C.background2 });
    T(s, 'My LinkedIn message to a SeaMoney recruiter, November 2021', { x: M + 1.3, y: 4.25, w: CW - 1.3, h: 0.4, fontSize: 14, color: C.accent4 });
    H(s, sl.head, { x: M, y: 5.05, w: CW, h: 1.0, fontSize: 36, color: C.accent1 });
  },
  equation(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    const n = sl.parts.length, op = 0.5, bw = 1.95, y = 2.5, h = 1.9;
    sl.parts.forEach((p, i) => {
      const x = M + i * (bw + op);
      box(s, x, y, bw, h, i === n - 1 ? C.text1 : C.background2, { objectName: `part-${i + 1}` });
      T(s, p, { x, y, w: bw, h, fontSize: 21, bold: true, align: 'center', valign: 'middle', color: i === n - 1 ? C.accent1 : C.text1 });
      H(s, i < n - 1 ? '+' : '=', { x: x + bw, y, w: op, h, fontSize: 36, align: 'center', valign: 'middle', color: C.text1 });
    });
    const x = M + n * (bw + op);
    box(s, x, y, W - M - x, h, C.accent1, { objectName: 'result' });
    H(s, 'Your edge', { x, y, w: W - M - x, h, fontSize: 24, align: 'center', valign: 'middle', color: C.text1 });
    T(s, 'Degree gets you considered. Proof gets you shortlisted. Personality gets you hired. AI fluency is the new tiebreaker.', { x: M, y: 4.85, w: CW, h: 0.9, fontSize: 18, color: C.text1 });
    srcLine(s, sl.foot);
  },
  checklist(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    const n = sl.items.length, rh = Math.min(0.78, 4.4 / n);
    sl.items.forEach((t, i) => {
      const y = 1.95 + i * rh;
      s.addShape(pres.shapes.RECTANGLE, { x: M, y: y + 0.12, w: 0.42, h: 0.42, fill: { color: C.background1 }, line: { color: C.text1, width: 2 }, objectName: `check-${i + 1}` });
      T(s, t, { x: M + 0.75, y, w: 7.6, h: rh, fontSize: 22, valign: 'middle', color: C.text1 });
    });
    circle(s, 9.3, 2.0, 3.4, C.accent1, { objectName: 'count' });
    H(s, String(n), { x: 9.3, y: 2.0, w: 3.4, h: 2.3, fontSize: 110, align: 'center', valign: 'bottom', color: C.text1 });
    T(s, 'to fix this weekend', { x: 9.3, y: 4.3, w: 3.4, h: 0.6, fontSize: 18, bold: true, align: 'center', color: C.text1 });
  },
  scorecard(s, sl) {
    s.addText(titleOf(sl), { placeholder: 'title' });
    T(s, 'My story', { x: M, y: 0.18, w: 4, h: 0.32, fontSize: 14, bold: true, color: C.text2 });
    const w = 5.95, y = 1.95, h = 3.0;
    [[sl.left, M, C.background2], [sl.right, W - M - w, C.accent1]].forEach(([col, x, fill], k) => {
      box(s, x, y, w, h, fill, { objectName: k ? 'from-linkedin' : 'not-linkedin' });
      H(s, col.h, { x: x + 0.35, y: y + 0.3, w: w - 0.7, h: 0.55, fontSize: 24, color: C.text1 });
      T(s, col.items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < col.items.length - 1, paraSpaceAfter: 8 } })), { x: x + 0.35, y: y + 1.0, w: w - 0.7, h: h - 1.2, fontSize: 18, color: C.text1 });
    });
    box(s, M, 5.25, CW, 1.15, C.text1, { objectName: 'takeaway' });
    H(s, sl.head, { x: M + 0.35, y: 5.25, w: CW - 0.7, h: 1.15, fontSize: 24, valign: 'middle', color: C.background1 });
  },
  plan(s, sl) {
    s.addText(sl.title, { placeholder: 'title' });
    const n = sl.weeks.length, gap = 0.35, w = (CW - gap * (n - 1)) / n, y = 2.0;
    s.addShape(pres.shapes.LINE, { x: M + 0.5, y: y + 0.5, w: CW - 1.0, h: 0, line: { color: C.text1, width: 2 } });
    sl.weeks.forEach(([wk, t], i) => {
      const x = M + i * (w + gap);
      circle(s, x, y, 1.0, C.accent1, { line: { color: C.text1, width: 2 } });
      H(s, String(i + 1), { x, y, w: 1.0, h: 1.0, fontSize: 32, align: 'center', valign: 'middle', color: C.text1 });
      box(s, x, y + 1.35, w, 2.9, C.background2, { objectName: `week-${i + 1}` });
      H(s, wk, { x: x + 0.3, y: y + 1.6, w: w - 0.6, h: 0.5, fontSize: 22, color: C.text1 });
      T(s, t, { x: x + 0.3, y: y + 2.25, w: w - 0.6, h: 1.8, fontSize: 18, color: C.text1 });
    });
    srcLine(s, 'About one hour a week. Take a photo of this slide.');
  },
};

const LAYOUT = { cover: 'COVER', stats: 'YELLOW', stat: 'YELLOW', dark: 'STATEMENT', closing: 'STATEMENT', exercise: 'DARK', story: 'DARK', storyquote: 'DARK' };

(async () => {
  let ch = 0;
  SLIDES.forEach((sl, i) => {
    const n = i + 1;
    const chap = CHAPTERS.find(c => n >= c.from && n <= c.to);
    const sectionTitle = `Chapter ${chap.n}: ${chap.name}`;
    if (chap.n !== ch) { pres.addSection({ title: sectionTitle }); ch = chap.n; }
    const s = pres.addSlide({ masterName: LAYOUT[sl.t] || 'LIGHT', sectionTitle });
    R[sl.t](s, sl, i);
    if ((sl.t === 'stat' || sl.t === 'stats') && sl.tag === 'new') tagNew(s, sl, false);
    if (sl.t === 'dark' && sl.tag === 'story') T(s, 'My story', { x: M, y: 1.2, w: 4, h: 0.32, fontSize: 14, bold: true, color: C.accent1 });
    const srcs = (sl.src || []).map(k => SOURCES[k]).map(x => `- ${x.pub}, "${x.t}", ${x.date}: ${x.url}`);
    s.addNotes(`[${sl.m} min] ${sl.notes}` + (srcs.length ? `\n\nSources (re-check before presenting):\n${srcs.join('\n')}` : ''));
  });
  const out = path.join(__dirname, 'LinkedIn-From-Campus-to-Career.pptx');
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log('wrote', out);
})();
