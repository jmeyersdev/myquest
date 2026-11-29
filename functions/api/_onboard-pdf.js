import { PDFDocument, rgb, degrees } from './_vendor/pdf-lib.esm.min.js';
import fontkit from './_vendor/fontkit.esm.min.js';
import { IS_REGULAR, IS_SEMIBOLD } from './_vendor/instrument-sans.js';
import { agreementHtml, HANDBOOK_HTML } from './_onboard-docs.js';

// The badge logo from public/assets/myquest-logo-badge.svg: the wordmark in Instrument Sans on a green rounded box.
const BADGE = { x: -119.7, y: -973.1, w: 4259.4, h: 1318.4, rx: 187, d: "M86 0L86 -720L212 -720L472 -26L434 -26L692 -720L820 -720L820 0L739 0L739 -677L750 -677L499 0L401 0L150 -671L161 -671L161 0ZM985 205L1099 -60L1117 -88L1284 -510L1366 -510L1070 205ZM1108 5L879 -510L967 -510L1164 -49ZM1747 10Q1634 10 1553 -38Q1472 -86 1429 -170.5Q1386 -255 1386 -363Q1386 -470 1430 -553Q1474 -636 1551.5 -683Q1629 -730 1728 -730Q1829 -730 1906.5 -683Q1984 -636 2028 -553Q2072 -470 2072 -362Q2072 -282 2045 -213.5Q2018 -145 1966 -99Q1914 -53 1837 -37ZM1728 -60Q1807 -60 1865 -99.5Q1923 -139 1955.5 -208Q1988 -277 1988 -364Q1988 -450 1955.5 -516Q1923 -582 1864.5 -619Q1806 -656 1728 -656Q1650 -656 1592 -619Q1534 -582 1502 -516.5Q1470 -451 1470 -364Q1470 -276 1502.5 -207.5Q1535 -139 1593 -99.5Q1651 -60 1728 -60ZM1747 10L1729 -44L2099 -72L2099 0Q2038 0 1996.5 1.5Q1955 3 1920 5Q1885 7 1845 8.5Q1805 10 1747 10ZM2337 10Q2287 10 2248 -10.5Q2209 -31 2187 -68.5Q2165 -106 2165 -155L2165 -510L2245 -510L2245 -176Q2245 -118 2273.5 -89Q2302 -60 2355 -60Q2403 -60 2440 -82Q2477 -104 2498.5 -143.5Q2520 -183 2520 -234L2533 -113Q2508 -56 2455 -23Q2402 10 2337 10ZM2525 0L2525 -120L2520 -120L2520 -510L2600 -510L2600 0ZM2922 10Q2849 10 2793 -24.5Q2737 -59 2705 -119Q2673 -179 2673 -257Q2673 -335 2704.5 -394.5Q2736 -454 2793 -487Q2850 -520 2924 -520Q2995 -520 3047.5 -489Q3100 -458 3128.5 -402Q3157 -346 3157 -270Q3157 -260 3156.5 -251Q3156 -242 3154 -231L2733 -231L2733 -298L3105 -298L3079 -261Q3079 -353 3038.5 -402.5Q2998 -452 2924 -452Q2848 -452 2801.5 -399.5Q2755 -347 2755 -258Q2755 -167 2801.5 -112.5Q2848 -58 2926 -58Q2975 -58 3012 -79.5Q3049 -101 3066 -141L3142 -141Q3117 -71 3058.5 -30.5Q3000 10 2922 10ZM3405 10Q3311 10 3255 -33.5Q3199 -77 3191 -157L3268 -157Q3275 -108 3311 -82Q3347 -56 3407 -56Q3460 -56 3490 -76Q3520 -96 3520 -133Q3520 -159 3503 -178.5Q3486 -198 3435 -211L3353 -232Q3283 -250 3248 -287.5Q3213 -325 3213 -377Q3213 -443 3262 -481.5Q3311 -520 3395 -520Q3478 -520 3530 -480Q3582 -440 3589 -369L3512 -369Q3505 -410 3474 -432Q3443 -454 3392 -454Q3343 -454 3316 -435.5Q3289 -417 3289 -383Q3289 -357 3308.5 -338Q3328 -319 3374 -306L3454 -284Q3525 -265 3561 -226Q3597 -187 3597 -132Q3597 -65 3546 -27.5Q3495 10 3405 10ZM3864 9Q3779 9 3740.5 -29.5Q3702 -68 3702 -141L3702 -629L3782 -659L3782 -142Q3782 -99 3804 -79Q3826 -59 3876 -59Q3896 -59 3910.5 -61.5Q3925 -64 3934 -68L3934 0Q3924 4 3905.5 6.5Q3887 9 3864 9ZM3597 -442L3597 -510L3934 -510L3934 -442Z" };

const INK = rgb(0.067, 0.067, 0.067);
const GREY = rgb(0.333, 0.333, 0.333);
const SOFT = rgb(0.467, 0.467, 0.467);
const HAIR = rgb(0.933, 0.933, 0.925);
const PANEL = rgb(0.957, 0.957, 0.949);
const HL = rgb(0.898, 0.957, 0.894);
const HLT = rgb(0.078, 0.247, 0.114);
const WHITE = rgb(1, 1, 1);
const MOTTO = rgb(0.91, 0.91, 0.91);
const COVER_SOFT = rgb(0.6, 0.6, 0.6);

const W = 595.28, H = 841.89, M = 50, CW = W - M * 2;
const FOOT_Y = 30, BOTTOM = 62;

const b64bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const ent = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');
const plain = (s) => ent(String(s || '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const fmtWhen = (d) => d.toLocaleString('en-AU', { timeZone: 'Australia/Brisbane', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' (Brisbane time)';
const fmtDay = (d) => d.toLocaleDateString('en-AU', { timeZone: 'Australia/Brisbane', day: 'numeric', month: 'long', year: 'numeric' });

const rrPath = (w, h, r) => {
  r = Math.min(r, w / 2, h / 2);
  return `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - r} Q ${w} ${h} ${w - r} ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${r} Q 0 0 ${r} 0 Z`;
};
const topRoundPath = (w, h, r) => `M 0 ${h} V ${r} Q 0 0 ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h} Z`;

// Splits inline HTML into words, each made of runs that are bold or not, so mixed text wraps and measures properly.
function words(html) {
  const chars = [];
  const re = /<b>([\s\S]*?)<\/b>|<[^>]+>|([^<]+)/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[1] !== undefined) for (const c of ent(m[1].replace(/<[^>]+>/g, ''))) chars.push([c, true]);
    else if (m[2] !== undefined) for (const c of ent(m[2])) chars.push([c, false]);
  }
  const out = [];
  let cur = null;
  for (const [c, b] of chars) {
    if (/\s/.test(c)) { cur = null; continue; }
    if (!cur) { cur = []; out.push(cur); }
    const last = cur[cur.length - 1];
    if (last && last.b === b) last.s += c; else cur.push({ s: c, b });
  }
  return out;
}

async function setup(title, subject) {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  pdf.setTitle(title);
  pdf.setAuthor('MyQuest Pty Ltd');
  pdf.setSubject(subject);
  pdf.setCreator('myquest.au/start');
  const reg = await pdf.embedFont(b64bytes(IS_REGULAR), { subset: true });
  const semi = await pdf.embedFont(b64bytes(IS_SEMIBOLD), { subset: true });
  const known = new Set(reg.getCharacterSet());
  // Swap anything the font can't draw for its plain letter, or drop it, so no box or error ever appears.
  const safe = (s) => [...String(s || '').normalize('NFC')].map((c) => {
    if (known.has(c.codePointAt(0))) return c;
    const base = c.normalize('NFD')[0];
    return known.has(base.codePointAt(0)) ? base : '';
  }).join('');
  return { pdf, reg, semi, safe };
}

class Doc {
  constructor(t, { header, footer }) {
    Object.assign(this, t);
    this.header = header; this.footer = footer; this.pages = []; this.cover = null;
  }

  font(b) { return b ? this.semi : this.reg; }
  width(s, b, size) { return this.font(b).widthOfTextAtSize(this.safe(s), size); }
  wordWidth(w, size) { return w.reduce((a, r) => a + this.width(r.s, r.b, size), 0); }

  logo(page, x, yTop, width) {
    const s = width / BADGE.w;
    page.drawSvgPath(rrPath(BADGE.w * s, BADGE.h * s, BADGE.rx * s), { x, y: yTop, color: HL });
    page.drawSvgPath(BADGE.d, { x: x - BADGE.x * s, y: yTop + BADGE.y * s, scale: s, color: INK });
  }

  newPage() {
    const p = this.pdf.addPage([W, H]);
    this.pages.push(p); this.page = p;
    this.logo(p, M, H - M + 4, 92);
    this.header.forEach((l, i) => {
      const size = 7.5; let s = this.safe(l);
      while (this.reg.widthOfTextAtSize(s, size) > CW - 150 && s.length > 4) s = s.slice(0, -2).trimEnd() + '...';
      p.drawText(s, { x: W - M - this.reg.widthOfTextAtSize(s, size), y: H - M - 3 - i * 10.5, size, font: this.reg, color: GREY });
    });
    p.drawLine({ start: { x: M, y: H - M - 34 }, end: { x: W - M, y: H - M - 34 }, thickness: 1.2, color: INK });
    this.y = H - M - 58;
  }
  need(h) { if (this.y - h < BOTTOM) this.newPage(); }

  // Wraps words into lines no wider than max; a single word wider than a line is broken by letters.
  wrap(ws, size, max) {
    const space = this.reg.widthOfTextAtSize(' ', size);
    const lines = []; let line = []; let lw = 0;
    const push = (w, ww) => {
      if (line.length && lw + space + ww > max) { lines.push(line); line = []; lw = 0; }
      lw += (line.length ? space : 0) + ww; line.push(w);
    };
    for (const w of ws) {
      const ww = this.wordWidth(w, size);
      if (ww <= max) { push(w, ww); continue; }
      let piece = [];
      for (const r of w) for (const c of r.s) {
        const tryW = [...piece, { s: c, b: r.b }];
        if (this.wordWidth(tryW, size) > max && piece.length) { push(piece, this.wordWidth(piece, size)); piece = []; }
        const last = piece[piece.length - 1];
        if (last && last.b === r.b) last.s += c; else piece.push({ s: c, b: r.b });
      }
      if (piece.length) push(piece, this.wordWidth(piece, size));
    }
    if (line.length) lines.push(line);
    return lines;
  }
  drawLine(page, line, x, y, size, color, boldColor) {
    const space = this.reg.widthOfTextAtSize(' ', size);
    let cx = x;
    line.forEach((w, i) => {
      if (i) cx += space;
      for (const r of w) {
        const s = this.safe(r.s);
        page.drawText(s, { x: cx, y, size, font: this.font(r.b), color: r.b && boldColor ? boldColor : color });
        cx += this.font(r.b).widthOfTextAtSize(s, size);
      }
    });
  }

  para(html, { size = 9.5, lead = 14, color = INK, x = M, width = CW, after = 6 } = {}) {
    const lines = this.wrap(words(html), size, width);
    for (const l of lines) { this.need(lead); this.drawLine(this.page, l, x, this.y - size, size, color); this.y -= lead; }
    this.y -= after;
  }

  heading(text, { size = 11.5, hl = 0, before = 10, after = 8 } = {}) {
    this.y -= before;
    this.need(size + 46);
    const ws = text.split(' ');
    const split = ws.length - hl;
    const a = this.safe(ws.slice(0, split).join(' ')); const b = this.safe(ws.slice(split).join(' '));
    const full = this.semi.widthOfTextAtSize(this.safe(text), size);
    const base = this.y - size;
    if (!hl || full + 12 > CW) {
      this.para(`<b>${text}</b>`, { size, lead: size * 1.3, after: 0 });
      this.y -= after; return;
    }
    const aw = a ? this.semi.widthOfTextAtSize(a + ' ', size) : 0;
    const bw = this.semi.widthOfTextAtSize(b, size);
    if (a) this.page.drawText(a, { x: M, y: base, size, font: this.semi, color: INK });
    const px = size * 0.3;
    this.page.drawSvgPath(rrPath(bw + px * 2, size * 1.32, size * 0.3), { x: M + aw - px * 0.4, y: base + size * 0.98, color: HL });
    this.page.drawText(b, { x: M + aw + px * 0.6, y: base, size, font: this.semi, color: HLT });
    this.y -= size * 1.35 + after;
  }

  list(items, ordered) {
    const size = 9.5, lead = 14, indent = 20;
    items.forEach((html, i) => {
      const lines = this.wrap(words(html), size, CW - indent);
      this.need(lead + 2);
      const top = this.y;
      if (ordered) {
        this.page.drawText(`${i + 1}.`, { x: M + 2, y: top - size, size, font: this.semi, color: INK });
      } else {
        const r = 6.2, cx = M + r, cy = top - size * 0.62;
        this.page.drawCircle({ x: cx, y: cy, size: r, color: HL });
        this.page.drawSvgPath('M -2.6 0 L -0.8 1.8 L 2.6 -1.8', { x: cx, y: cy, borderColor: HLT, borderWidth: 1.2 });
      }
      for (const l of lines) { this.need(lead); this.drawLine(this.page, l, M + indent, this.y - size, size, INK); this.y -= lead; }
      this.y -= 3;
    });
    this.y -= 5;
  }

  layoutTable(rows) {
    const size = 8.8, lead = 12.5, pad = 7, n = rows[0].length;
    const nat = Array.from({ length: n }, (_, c) => Math.max(...rows.map((r) => Math.min(this.width(plain(r[c] || ''), c === 0, size), 230))) + pad * 2);
    let ws = nat.map((v) => (CW * v) / nat.reduce((a, b) => a + b, 0));
    const MIN = Math.min(84, CW / n);
    for (let k = 0; k < 3; k++) {
      const low = ws.map((w) => w < MIN);
      const fixed = low.reduce((a, l) => a + (l ? MIN : 0), 0);
      const rest = ws.reduce((a, w, i) => a + (low[i] ? 0 : w), 0);
      ws = ws.map((w, i) => (low[i] ? MIN : (w * (CW - fixed)) / rest));
    }
    const laid = rows.map((r, ri) => {
      const cells = r.map((html, c) => this.wrap(words(ri === 0 || c === 0 ? `<b>${plain(html)}</b>` : html), size, ws[c] - pad * 2));
      return { cells, h: Math.max(...cells.map((l) => l.length)) * lead + pad * 2 - 3 };
    });
    return { ws, laid, size, lead, pad, total: laid.reduce((a, r) => a + r.h, 0) };
  }

  table(rows) {
    const { ws, laid, size, lead, pad, total: whole } = this.layoutTable(rows);
    const head = laid[0];
    let i = 1;
    this.y -= 2;
    if (this.y - whole < BOTTOM && whole <= H - M - 58 - BOTTOM) this.newPage();
    while (i < laid.length) {
      this.need(head.h + laid[i].h + 4);
      const top = this.y;
      const seg = [head];
      let used = head.h;
      while (i < laid.length && (seg.length === 1 || this.y - used - laid[i].h >= BOTTOM)) { seg.push(laid[i]); used += laid[i].h; i++; }
      const p = this.page;
      p.drawSvgPath(topRoundPath(CW, head.h, 10), { x: M, y: top, color: INK });
      let ry = top;
      seg.forEach((row, k) => {
        if (k > 1) p.drawLine({ start: { x: M + 1, y: ry }, end: { x: M + CW - 1, y: ry }, thickness: 0.7, color: HAIR });
        let cx = M;
        row.cells.forEach((lines, c) => {
          lines.forEach((l, li) => this.drawLine(p, l, cx + pad, ry - pad - size + 1 - li * lead, size, k === 0 ? WHITE : INK));
          cx += ws[c];
        });
        ry -= row.h;
      });
      p.drawSvgPath(rrPath(CW, used, 10), { x: M, y: top, borderColor: INK, borderWidth: 1.3 });
      this.y = top - used - 10;
    }
  }

  kv(rows) {
    const size = 9, lead = 13, kw = 118, padX = 14, padY = 6;
    const laid = rows.map(([k, v]) => ({ k: this.safe(k), lines: this.wrap(words(v), size, CW - padX * 2 - kw) }));
    const hs = laid.map((r) => r.lines.length * lead + 9);
    const total = hs.reduce((a, b) => a + b, 0) + padY * 2;
    this.need(total + 4);
    const top = this.y; const p = this.page;
    let ry = top - padY;
    laid.forEach((r, i) => {
      p.drawText(r.k, { x: M + padX, y: ry - size - 4, size, font: this.reg, color: GREY });
      r.lines.forEach((l, li) => this.drawLine(p, l, M + padX + kw, ry - size - 4 - li * lead, size, INK));
      ry -= hs[i];
      if (i < laid.length - 1) p.drawLine({ start: { x: M + padX, y: ry }, end: { x: W - M - padX, y: ry }, thickness: 0.7, color: HAIR });
    });
    p.drawSvgPath(rrPath(CW, total, 14), { x: M, y: top, borderColor: INK, borderWidth: 1.3 });
    this.y = top - total - 14;
  }

  chip(text, x, y) {
    const size = 8, s = this.safe(text);
    const w = this.semi.widthOfTextAtSize(s, size) + 30;
    this.page.drawSvgPath(rrPath(w, 17, 8.5), { x, y, color: HL });
    this.page.drawSvgPath('M -2.6 0 L -0.8 1.8 L 2.6 -1.8', { x: x + 12, y: y - 8.5, borderColor: HLT, borderWidth: 1.2 });
    this.page.drawText(s, { x: x + 20, y: y - 11.6, size, font: this.semi, color: HLT });
    return w;
  }

  panel(html, { size = 8, lead = 11.5, color = GREY, fill = PANEL } = {}) {
    const lines = this.wrap(words(html), size, CW - 28);
    const h = lines.length * lead + 20;
    this.need(h + 4);
    this.page.drawSvgPath(rrPath(CW, h, 12), { x: M, y: this.y, color: fill });
    lines.forEach((l, i) => this.drawLine(this.page, l, M + 14, this.y - 10 - size - i * lead, size, color));
    this.y -= h + 10;
  }

  // Lays out the onboarding HTML: headings, paragraphs, lists and tables, in the order they appear.
  html(src, { hlHeadings = false, headingSize = 11.5 } = {}) {
    const re = /<(h3|p|ul|ol|table)([^>]*)>([\s\S]*?)<\/\1>/g;
    let m;
    while ((m = re.exec(src))) {
      const [, tag, attrs, body] = m;
      if (tag === 'h3') {
        const t = plain(body);
        // Keep a heading on the same page as the table that follows it.
        const next = /^\s*<table(?![^>]*class="kv")[^>]*>([\s\S]*?)<\/table>/.exec(src.slice(re.lastIndex));
        if (next) {
          const trs = [...next[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((x) => [...x[1].matchAll(/<t[hd]>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1]));
          const th = this.layoutTable(trs).total;
          if (th <= H - M - 58 - BOTTOM - 60) this.need(th + headingSize * 1.35 + 30);
        }
        this.heading(t, { size: headingSize, hl: hlHeadings ? pickHighlight(t) : 0 });
      } else if (tag === 'p') this.para(body);
      else if (tag === 'ul' || tag === 'ol') this.list([...body.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => x[1]), tag === 'ol');
      else {
        const trs = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((x) => [...x[1].matchAll(/<t[hd]>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1]));
        if (/class="kv"/.test(attrs)) this.kv(trs.map((r) => [plain(r[0]), r[1] || '']));
        else if (trs.length > 1) this.table(trs);
      }
    }
  }

  finish() {
    const n = this.pdf.getPageCount();
    this.pdf.getPages().forEach((p, i) => {
      if (p === this.cover) return;
      p.drawLine({ start: { x: M, y: FOOT_Y + 12 }, end: { x: W - M, y: FOOT_Y + 12 }, thickness: 0.7, color: HAIR });
      const left = this.safe(this.footer); const right = `Page ${i + 1} of ${n}`;
      const max = CW - this.reg.widthOfTextAtSize(right, 7.5) - 20;
      let l = left;
      while (this.reg.widthOfTextAtSize(l, 7.5) > max && l.length > 4) l = l.slice(0, -2);
      if (l !== left) l = l.trimEnd() + '...';
      p.drawText(l, { x: M, y: FOOT_Y, size: 7.5, font: this.reg, color: SOFT });
      p.drawText(right, { x: W - M - this.reg.widthOfTextAtSize(right, 7.5), y: FOOT_Y, size: 7.5, font: this.reg, color: SOFT });
    });
    return this.pdf.save();
  }
}

// Picks the key words of a heading to highlight: the words after a comma, or the last two, never starting on a small word.
function pickHighlight(t) {
  const ws = t.split(' ');
  const comma = t.indexOf(', ');
  if (comma > 0) return t.slice(comma + 2).split(' ').length;
  let n = ws.length >= 3 ? 2 : ws.length === 2 ? 1 : 1;
  while (n > 1 && /^(and|to|the|of|a|by|at|in|on|for)$/i.test(ws[ws.length - n])) n--;
  return n;
}

export async function agreementPdf({ name, address, start, email, signedAt, sentAt, ip, signaturePng, ref }) {
  const t = await setup(`Casual employment agreement, ${name}`, 'Signed casual employment agreement');
  const d = new Doc(t, { header: ['MyQuest Pty Ltd', 'ABN 65 693 175 405', 'hello@myquest.au  ·  0413 154 932'], footer: `Casual employment agreement  ·  ${name}` });
  d.newPage();
  d.heading('Casual employment agreement', { size: 24, hl: 1, before: 0, after: 10 });
  let cx = M;
  for (const c of [`Signed ${fmtDay(signedAt)}`, name]) {
    const w = d.semi.widthOfTextAtSize(d.safe(c), 8) + 30;
    if (cx + w > W - M && cx > M) { cx = M; d.y -= 22; }
    cx += d.chip(c, cx, d.y) + 6;
  }
  d.y -= 30;
  d.html(agreementHtml({ name, address, start }));

  // Signature block: MyQuest on the left, the employee on the right.
  d.need(250); d.y -= 6;
  d.heading('Signed', { size: 11.5, before: 4 });
  const p = d.page, colW = (CW - 14) / 2, xL = M, xR = M + colW + 14, top = d.y, bh = 168;
  const box = (x, title) => {
    p.drawSvgPath(rrPath(colW, bh, 14), { x, y: top, borderColor: INK, borderWidth: 1.3 });
    p.drawText(title, { x: x + 14, y: top - 22, size: 9.5, font: d.semi, color: INK });
    p.drawLine({ start: { x: x + 14, y: top - 78 }, end: { x: x + colW - 14, y: top - 78 }, thickness: 0.8, color: INK });
  };
  const detail = (x, k, v, dy) => {
    p.drawText(d.safe(k), { x: x + 14, y: top - dy, size: 7.5, font: d.reg, color: GREY });
    d.wrap(words(v), 8.5, colW - 28).slice(0, 2).forEach((l, i) => d.drawLine(p, l, x + 14, top - dy - 11 - i * 11, 8.5, INK));
  };
  box(xL, 'For MyQuest Pty Ltd'); box(xR, 'Employee');
  p.drawText('Harry Conway', { x: xL + 16, y: top - 70, size: 22, font: d.reg, color: INK, ySkew: degrees(14) });
  detail(xL, 'Name and position', 'Harry Conway, Director', 96);
  detail(xL, 'Signed', fmtWhen(sentAt), 126);
  if (signaturePng) {
    const img = await t.pdf.embedPng(signaturePng);
    const s = Math.min((colW - 28) / img.width, 44 / img.height);
    p.drawImage(img, { x: xR + 14, y: top - 76, width: img.width * s, height: img.height * s });
  } else {
    p.drawText('Not drawn (test link)', { x: xR + 14, y: top - 68, size: 9, font: d.reg, color: GREY });
  }
  detail(xR, 'Name (typed to sign)', name, 96);
  detail(xR, 'Signed', fmtWhen(signedAt), 126);
  d.y = top - bh - 12;
  d.panel(`Signed electronically at myquest.au/start. The employee opened a personal link sent to ${email}, read the agreement and both Fair Work information statements, ticked that they agree, typed their name and drew their signature. Sent from IP address ${ip || 'unknown'}. Reference ${ref}.`);
  return d.finish();
}

export async function handbookPdf({ name, givenAt }) {
  const t = await setup(`MyQuest Staff Handbook, ${name}`, 'MyQuest Staff Handbook');
  const d = new Doc(t, { header: ['Staff Handbook', `Copy for ${name}`], footer: `MyQuest Staff Handbook  ·  ${name}` });

  const c = t.pdf.addPage([W, H]); d.cover = c;
  c.drawRectangle({ x: 0, y: 0, width: W, height: H, color: INK });
  d.logo(c, M + 4, H - M - 4, 120);
  let y = 420;
  let kx = M + 4;
  for (const ch of 'MYQUEST STAFF HANDBOOK') { c.drawText(ch, { x: kx, y, size: 9, font: t.semi, color: rgb(0.74, 0.74, 0.74) }); kx += t.semi.widthOfTextAtSize(ch, 9) + 1.6; }
  y -= 50;
  c.drawText('Everything about', { x: M + 4, y, size: 38, font: t.semi, color: WHITE });
  y -= 50;
  const big = 'working at MyQuest'; const bw = t.semi.widthOfTextAtSize(big, 38);
  c.drawSvgPath(rrPath(bw + 22, 48, 12), { x: M - 3, y: y + 38, color: HL });
  c.drawText(big, { x: M + 8, y, size: 38, font: t.semi, color: HLT });
  y -= 40;
  c.drawText('Life gets busy. We’ve got the cleaning covered.', { x: M + 4, y, size: 14, font: t.reg, color: MOTTO });
  y -= 30;
  const cardW = CW - 8;
  const nameLines = d.wrap(words(`<b>${name}</b>`), 14, cardW - 36);
  const cardH = 62 + nameLines.length * 17;
  c.drawSvgPath(rrPath(cardW, cardH, 16), { x: M + 4, y, color: WHITE });
  c.drawText('Your copy', { x: M + 22, y: y - 22, size: 8.5, font: t.reg, color: GREY });
  nameLines.forEach((l, i) => d.drawLine(c, l, M + 22, y - 42 - i * 17, 14, INK));
  c.drawText(d.safe(`Given with your signed agreement on ${fmtDay(givenAt)}`), { x: M + 22, y: y - 42 - nameLines.length * 17 - 4, size: 8.5, font: t.reg, color: INK });
  c.drawText('MyQuest Pty Ltd  ·  ABN 65 693 175 405  ·  hello@myquest.au  ·  0413 154 932  ·  myquest.au', { x: M + 4, y: M, size: 7.5, font: t.reg, color: COVER_SOFT });

  d.newPage();
  d.heading('MyQuest Staff Handbook', { size: 22, hl: 2, before: 0, after: 12 });
  d.html(HANDBOOK_HTML, { hlHeadings: true, headingSize: 14 });
  return d.finish();
}
