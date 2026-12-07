/* ChE 102 study site — core helpers (formatting, chemistry, RNG, plotting) */
'use strict';
window.COURSE = { units: [] };

/* ---------- periodic data (g/mol) ---------- */
const AM = {
  H: 1.008, He: 4.003, Li: 6.941, Be: 9.012, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998, Ne: 20.180,
  Na: 22.990, Mg: 24.305, Al: 26.982, Si: 28.086, P: 30.974, S: 32.06, Cl: 35.45, Ar: 39.948, K: 39.098,
  Ca: 40.078, Ti: 47.867, Cr: 51.996, Mn: 54.938, Fe: 55.845, Ni: 58.693, Cu: 63.546, Zn: 65.38, Ga: 69.723,
  Br: 79.904, Kr: 83.798, Pd: 106.42, Ag: 107.868, Sn: 118.71, I: 126.904, Xe: 131.293, Ba: 137.327,
  La: 138.905, Hg: 200.59, Pb: 207.2, Bi: 208.98, Ra: 226.0,
  Co: 58.933, Cd: 112.41, Au: 196.967, Sr: 87.62, Rb: 85.468, Cs: 132.905, U: 238.029, V: 50.942, In: 114.818
};
const Z = { H:1,He:2,Li:3,B:5,C:6,N:7,O:8,F:9,Ne:10,Na:11,Mg:12,Al:13,Si:14,P:15,S:16,Cl:17,Ar:18,K:19,Ca:20,
  Fe:26,Ni:28,Cu:29,Zn:30,Ga:31,Br:35,Kr:36,Pd:46,Ag:47,Sn:50,I:53,Xe:54,Ba:56,La:57,Hg:80,Pb:82,Bi:83,Ra:88 };

/** molar mass of a formula like "Ca(OH)2", "CuSO4·5H2O", "CH3COCH3" */
function mm(formula) {
  const parts = formula.split(/[·*.]/);
  let total = 0;
  for (let part of parts) {
    let mult = 1;
    const lead = part.match(/^(\d+)(.*)$/);
    if (lead) { mult = +lead[1]; part = lead[2]; }
    total += mult * parseGroup(part);
  }
  return total;
}
function parseGroup(s) {
  let i = 0;
  function group() {
    let sum = 0;
    while (i < s.length) {
      const ch = s[i];
      if (ch === '(' || ch === '[') { i++; const g = group(); i++; sum += g * num(); }
      else if (ch === ')' || ch === ']') return sum;
      else if (/[A-Z]/.test(ch)) {
        let el = ch; i++;
        if (i < s.length && /[a-z]/.test(s[i])) { el += s[i]; i++; }
        if (!(el in AM)) throw new Error('Unknown element ' + el + ' in ' + s);
        sum += AM[el] * num();
      } else i++;
    }
    return sum;
  }
  function num() {
    let d = '';
    while (i < s.length && /\d/.test(s[i])) d += s[i++];
    return d ? +d : 1;
  }
  return group();
}
/** atom counts {C:2,H:6} */
function atoms(formula) {
  const out = {};
  let s = formula, i = 0;
  function group(mult) {
    while (i < s.length) {
      const ch = s[i];
      if (ch === '(') { i++; const start = i; let depth = 1; while (depth) { if (s[i] === '(') depth++; if (s[i] === ')') depth--; i++; }
        const inner = s.slice(start, i - 1); let d = ''; while (i < s.length && /\d/.test(s[i])) d += s[i++];
        const sub = atoms(inner); for (const k in sub) out[k] = (out[k] || 0) + sub[k] * (d ? +d : 1) * mult;
      } else if (/[A-Z]/.test(ch)) {
        let el = ch; i++; if (i < s.length && /[a-z]/.test(s[i])) { el += s[i]; i++; }
        let d = ''; while (i < s.length && /\d/.test(s[i])) d += s[i++];
        out[el] = (out[el] || 0) + (d ? +d : 1) * mult;
      } else i++;
    }
  }
  group(1);
  return out;
}

/* ---------- constants ---------- */
const Rg = { L_atm: 0.08206, J: 8.314, L_kPa: 8.314, L_mmHg: 62.364, L_bar: 0.08314 };
const NA = 6.022e23;

/* ---------- random helpers (seedable) ---------- */
function makeRng(seed) {
  let s = seed >>> 0 || (Math.random() * 2 ** 32) >>> 0;
  const next = () => { s += 0x6D2B79F5; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const R = {
    seed: s,
    rand: next,
    int: (a, b) => a + Math.floor(next() * (b - a + 1)),
    /** random number in [a,b] rounded to `dp` decimals */
    num: (a, b, dp = 2) => +(a + next() * (b - a)).toFixed(dp),
    /** random with n significant figures */
    sig: (a, b, n = 3) => +(a + next() * (b - a)).toPrecision(n),
    pick: arr => arr[Math.floor(next() * arr.length)],
    shuffle: arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    sample: (arr, k) => R.shuffle(arr).slice(0, k),
  };
  return R;
}

/* ---------- number formatting ---------- */
/** format x to n significant figures as HTML (scientific when tiny/huge) */
function sf(x, n = 3) {
  if (x === 0) return '0';
  if (!isFinite(x)) return String(x);
  const ax = Math.abs(x);
  if (ax >= 1e5 || ax < 1e-3) {
    const e = Math.floor(Math.log10(ax));
    let m = x / 10 ** e;
    let ms = m.toPrecision(n);
    if (Math.abs(+ms) >= 10) { ms = (m / 10).toPrecision(n); return `${ms}×10<sup>${e + 1}</sup>`; }
    return `${ms}×10<sup>${e}</sup>`;
  }
  let s = x.toPrecision(n);
  if (s.includes('e')) s = String(+s);
  return s;
}
/** plain-text version for inputs */
function sfText(x, n = 3) { return sf(x, n).replace(/×10<sup>(-?\d+)<\/sup>/, 'e$1'); }
const pct = (x, n = 3) => sf(x * 100, n) + '%';

/** parse user numeric input: 1.2e-3, 1.2x10^-3, 1.2×10^-3, 1,234.5, 45% */
function parseNum(str) {
  if (str == null) return NaN;
  let s = String(str).trim().replace(/,/g, '').replace(/\s+/g, '').replace(/−/g, '-');
  s = s.replace(/%$/, '');
  s = s.replace(/[x×*]10\^?\(?([+-]?\d+)\)?/i, 'e$1');
  s = s.replace(/^10\^\(?([+-]?\d+)\)?$/, '1e$1');
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return NaN;
  return parseFloat(s);
}

/* ---------- text markup ----------
   {C2H6}        chemical formula: digits after letters/brackets become subscripts, ^2- becomes charge
   [[a || b]]    stacked fraction
   ^(...) / ^-3  superscript ;  _(...)  subscript
*/
function chem(f) {
  let out = '';
  for (let i = 0; i < f.length; i++) {
    const c = f[i];
    if (c === '^') {
      let j = i + 1, sup = '';
      while (j < f.length && /[0-9+\-]/.test(f[j])) sup += f[j++];
      out += `<sup>${sup.replace('-', '−')}</sup>`; i = j - 1;
    } else if (/\d/.test(c) && i > 0 && /[A-Za-z)\]]/.test(f[i - 1]) && !(f[i - 1] === ' ')) {
      let j = i, d = '';
      while (j < f.length && /\d/.test(f[j])) d += f[j++];
      out += `<sub>${d}</sub>`; i = j - 1;
    } else out += c;
  }
  return `<span class="chem">${out}</span>`;
}
function fmt(s) {
  if (s == null) return '';
  s = String(s);
  // fractions (allow one level of nesting by repeating)
  for (let k = 0; k < 3; k++) s = s.replace(/\[\[((?:(?!\[\[|\]\]).)*?)\|\|((?:(?!\[\[|\]\]).)*?)\]\]/gs, '<span class="frac"><span>$1</span><span>$2</span></span>');
  s = s.replace(/\{([A-Za-z0-9()\[\]·+\-^ ]*[A-Z][A-Za-z0-9()\[\]·+\-^ ]*)\}/g, (m, f) => chem(f));
  s = s.replace(/\^\(([^)]*)\)/g, '<sup>$1</sup>');
  s = s.replace(/\^(-?\d+(\.\d+)?)/g, '<sup>$1</sup>');
  s = s.replace(/_\(([^)]*)\)/g, '<sub>$1</sub>');
  return s;
}

/* ---------- SVG plotting ---------- */
/**
 * plot({x:[min,max], y:[min,max], xlabel, ylabel, series:[{f, color, label, dash, pts}], marks:[{x,y,label}], w, h})
 * colours: 1..4 map to CSS vars --c1..--c4
 */
function plot(o) {
  const W = o.w || 420, H = o.h || 260, L = 52, B = 40, T = 14, Rt = 16;
  const pw = W - L - Rt, ph = H - T - B;
  const [x0, x1] = o.x, [y0, y1] = o.y;
  const X = x => L + (x - x0) / (x1 - x0) * pw;
  const Y = y => T + ph - (y - y0) / (y1 - y0) * ph;
  let g = `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || o.ylabel + ' vs ' + o.xlabel}">`;
  g += `<line x1="${L}" y1="${T + ph}" x2="${L + pw}" y2="${T + ph}" class="ax"/><line x1="${L}" y1="${T}" x2="${L}" y2="${T + ph}" class="ax"/>`;
  if (o.xticks) for (const t of o.xticks) g += `<text x="${X(t)}" y="${T + ph + 14}" class="tk" text-anchor="middle">${t}</text><line x1="${X(t)}" y1="${T + ph}" x2="${X(t)}" y2="${T + ph + 4}" class="ax"/>`;
  if (o.yticks) for (const t of o.yticks) g += `<text x="${L - 6}" y="${Y(t) + 4}" class="tk" text-anchor="end">${t}</text><line x1="${L - 4}" y1="${Y(t)}" x2="${L}" y2="${Y(t)}" class="ax"/>`;
  g += `<text x="${L + pw / 2}" y="${H - 6}" class="lbl" text-anchor="middle">${o.xlabel || ''}</text>`;
  g += `<text x="14" y="${T + ph / 2}" class="lbl" text-anchor="middle" transform="rotate(-90 14 ${T + ph / 2})">${o.ylabel || ''}</text>`;
  (o.series || []).forEach((s, si) => {
    const col = `var(--c${s.color || si + 1})`;
    let pts = s.pts;
    if (!pts) { pts = []; const n = 160; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; const y = s.f(x); if (isFinite(y)) pts.push([x, y]); } }
    pts = pts.filter(p => p[1] >= y0 - (y1 - y0) * 0.02 && p[1] <= y1 + (y1 - y0) * 0.02);
    if (s.dots) for (const p of pts) g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.2" fill="${col}"/>`;
    else g += `<polyline fill="none" stroke="${col}" stroke-width="2.2" ${s.dash ? 'stroke-dasharray="6 4"' : ''} points="${pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>`;
    if (s.label) {
      const lp = s.labelAt ? [s.labelAt[0], s.labelAt[1]] : pts[Math.floor(pts.length * 0.6)];
      if (lp) g += `<text x="${X(lp[0]) + 4}" y="${Y(lp[1]) - 6}" class="sl" fill="${col}">${s.label}</text>`;
    }
  });
  (o.marks || []).forEach(m => {
    g += `<circle cx="${X(m.x)}" cy="${Y(m.y)}" r="3.5" class="mk"/>`;
    if (m.label) g += `<text x="${X(m.x) + (m.dx || 6)}" y="${Y(m.y) + (m.dy || -6)}" class="sl">${m.label}</text>`;
  });
  (o.vlines || []).forEach(v => { g += `<line x1="${X(v.x)}" y1="${T}" x2="${X(v.x)}" y2="${T + ph}" class="guide"/>${v.label ? `<text x="${X(v.x) + 4}" y="${T + 12}" class="tk">${v.label}</text>` : ''}`; });
  g += '</svg>';
  return `<figure class="fig">${g}${o.caption ? `<figcaption>${o.caption}</figcaption>` : ''}</figure>`;
}

/* ---------- small content helpers ---------- */
const box = (kind, title, body) => `<div class="box ${kind}"><div class="box-t">${title}</div>${body}</div>`;
const KEY = (body, t = 'Key idea') => box('key', t, body);
const TRAP = (body, t = 'Midterm trap') => box('trap', '⚠ ' + t, body);
const TIP = (body, t = 'Tip') => box('tip', t, body);
const EX = (title, prompt, sol) => `<div class="ex"><div class="ex-t">${title}</div><div class="ex-p">${prompt}</div><details><summary>Show worked solution</summary><div class="ex-s">${sol}</div></details></div>`;
/** WHERE([[symbol, meaning], …]) — a "where" legend; EQ(s, legend?) puts it right under the equation.
 *  Use NB('…') inside a meaning to flag a symbol that means something else elsewhere in the course. */
const NB = t => `<span class="clash">⚠ ${t}</span>`;
const WHERE = rows => `<div class="where"><span class="where-t">where</span><dl>${rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>`;
const EQ = (s, w) => `<div class="eq">${s}</div>` + (w ? WHERE(w) : '');
const CHECK = id => `<div class="inline-check" data-q="${id}"></div>`;
const steps = arr => `<ol class="steps">${arr.map(s => `<li>${s}</li>`).join('')}</ol>`;

/** build a list of plausible numeric distractors around a value (for MCQ generators) */
function numChoices(R, correct, wrongs, n = 5, digits = 3) {
  const set = [correct];
  for (const w of wrongs) if (isFinite(w) && w > 0 && set.every(v => Math.abs(v - w) / Math.abs(v) > 0.03)) set.push(w);
  const facs = [0.5, 2, 1.5, 0.75, 1.25, 3, 0.33, 0.9, 1.1];
  for (const f of R.shuffle(facs)) { if (set.length >= n) break; const w = correct * f; if (set.every(v => Math.abs(v - w) / Math.abs(v) > 0.03)) set.push(w); }
  return set.slice(0, n).map(v => sf(v, digits));
}

/** register a unit */
function addUnit(u) { COURSE.units.push(u); }

/* ---------- reaction & data layout helpers ----------
   RXN('2NO(g) + {Cl2}(g) → 2NOCl(g)')                 one equation, on its own line
   RXLIST([['(1)', eq, 'K<sub>1</sub> = 4.2'], ...], ['', 'Reaction', 'K'])   several reactions, one per row,
                                                       label | equation | value each in its own column
   DATA(['Expt', '[NO]<sub>0</sub> (M)', ...], [[1, 0.0125, ...], ...])   experiment table (first column = run label)
   SERIES([['t (s)', [0, 25, 50]], ['[A] (M)', [1, .8, .6]]])             a time series, one row per quantity */
const RXN = (eq, note) => `<div class="rxn"><span class="rxn-eq">${eq}</span>${note ? `<span class="rxn-note">${note}</span>` : ''}</div>`;
function RXLIST(rows, head) {
  const h = head ? `<thead><tr>${head.map(c => `<th>${c}</th>`).join('')}</tr></thead>` : '';
  return `<table class="data rxns">${h}<tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i === 0 ? 'lab' : i === 1 ? 'eqn' : 'num'}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function DATA(head, rows, caption) {
  return `<table class="data">${caption ? `<caption>${caption}</caption>` : ''}<thead><tr>${head.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i === 0 ? 'lab' : 'num'}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function SERIES(rows, caption) {
  return `<table class="data series">${caption ? `<caption>${caption}</caption>` : ''}<tbody>${rows.map(([h, vals]) => `<tr><th>${h}</th>${vals.map(v => `<td class="num">${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
