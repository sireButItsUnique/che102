/* Unit 6 — Equilibrium in Electrochemical Systems (follows "Unit 6 Electrochemical Equilibrium Guided Notes" + Unit 6 Additional Practice) */
'use strict';
(function () {
const F = 96485, RJ = 8.314, T25 = 298.15, RTF = RJ * T25 / F; // RT/F = 0.025693 V at 25 °C
const L10 = Math.log(10), ln = Math.log, exp = Math.exp;
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a, b) => a * b / gcd(a, b);
const root = (f, lo, hi) => { let fl = f(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, fm = f(m); if ((fm < 0) === (fl < 0)) { lo = m; fl = fm; } else hi = m; } return (lo + hi) / 2; };
const Ec = 'E°<sub>cell</sub>';
const EL = 'e<sup>−</sup>';
const v3 = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(3); // signed potential with 3 decimals
const e3 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(3);   // unsigned style for data
const chg = c => (c === 0 ? '' : '^' + (Math.abs(c) === 1 ? '' : Math.abs(c)) + (c > 0 ? '+' : '-'));
const cf = c => (c === 1 ? '' : c);
const fracTxt = x => { for (const d of [1, 2, 3, 4, 5, 6, 8]) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return d === 1 ? (n > 0 ? '+' + n : n === 0 ? '0' : '−' + -n) : `${n < 0 ? '−' : '+'}${Math.abs(n)}/${d}`; } return sf(x); };

/* ======================================================================
   Redox-balancing engine. Each entry is a REDUCTION half-reaction in acidic
   solution: [lhs, rhs, electrons on the left, element, OS on left, OS on right].
   combine() scales to a common electron count, cancels, converts to basic
   if asked, and the harness checks atom and charge balance.
   ====================================================================== */
const HR = {
  MnO4: [{ 'MnO4^-': 1, 'H^+': 8 }, { 'Mn^2+': 1, H2O: 4 }, 5, 'Mn', 7, 2],
  Cr2O7: [{ 'Cr2O7^2-': 1, 'H^+': 14 }, { 'Cr^3+': 2, H2O: 7 }, 6, 'Cr', 6, 3],
  NO3NO: [{ 'NO3^-': 1, 'H^+': 4 }, { NO: 1, H2O: 2 }, 3, 'N', 5, 2],
  NO3NO2: [{ 'NO3^-': 1, 'H^+': 2 }, { NO2: 1, H2O: 1 }, 1, 'N', 5, 4],
  H2O2: [{ H2O2: 1, 'H^+': 2 }, { H2O: 2 }, 2, 'O', -1, -2],
  BrO3: [{ 'BrO3^-': 1, 'H^+': 6 }, { 'Br^-': 1, H2O: 3 }, 6, 'Br', 5, -1],
  ClO3: [{ 'ClO3^-': 1, 'H^+': 6 }, { 'Cl^-': 1, H2O: 3 }, 6, 'Cl', 5, -1],
  IO3: [{ 'IO3^-': 2, 'H^+': 12 }, { I2: 1, H2O: 6 }, 10, 'I', 5, 0],
  MnO2: [{ MnO2: 1, 'H^+': 4 }, { 'Mn^2+': 1, H2O: 2 }, 2, 'Mn', 4, 2],
  H2SO4: [{ H2SO4: 1, 'H^+': 2 }, { SO2: 1, H2O: 2 }, 2, 'S', 6, 4],
  Cl2: [{ Cl2: 1 }, { 'Cl^-': 2 }, 2, 'Cl', 0, -1],
  VO4: [{ 'VO4^3-': 1, 'H^+': 6 }, { 'VO^2+': 1, H2O: 3 }, 1, 'V', 5, 4],
  O2: [{ O2: 1, 'H^+': 4 }, { H2O: 2 }, 4, 'O', 0, -2],
  I2: [{ I2: 1 }, { 'I^-': 2 }, 2, 'I', 0, -1],
  Fe3: [{ 'Fe^3+': 1 }, { 'Fe^2+': 1 }, 1, 'Fe', 3, 2],
  S: [{ S: 1, 'H^+': 2 }, { H2S: 1 }, 2, 'S', 0, -2],
  SO4: [{ 'SO4^2-': 1, 'H^+': 4 }, { H2SO3: 1, H2O: 1 }, 2, 'S', 6, 4],
  CH2O2: [{ CH2O2: 1, 'H^+': 2 }, { CH2O: 1, H2O: 1 }, 2, 'C', 2, 0],
  C2O4: [{ CO2: 2, 'H^+': 2 }, { H2C2O4: 1 }, 2, 'C', 4, 3],
  N2H4: [{ N2: 1, 'H^+': 4 }, { N2H4: 1 }, 4, 'N', 0, -2],
  MeOH: [{ CH2O2: 1, 'H^+': 4 }, { CH3OH: 1, H2O: 1 }, 4, 'C', 2, -2],
  Zn: [{ 'Zn^2+': 1 }, { Zn: 1 }, 2, 'Zn', 2, 0],
  Cu: [{ 'Cu^2+': 1 }, { Cu: 1 }, 2, 'Cu', 2, 0],
  Sn4: [{ 'Sn^4+': 1 }, { 'Sn^2+': 1 }, 2, 'Sn', 4, 2],
  As: [{ H3AsO4: 2, 'H^+': 4 }, { As2O3: 1, H2O: 5 }, 4, 'As', 5, 3],
  P4: [{ 'H2PO4^-': 4, 'H^+': 24 }, { P4: 1, H2O: 16 }, 20, 'P', 5, 0],
  UO: [{ 'UO2^2+': 1, 'H^+': 2 }, { 'UO^2+': 1, H2O: 1 }, 2, 'U', 6, 4],
};
const OXK = ['MnO4', 'Cr2O7', 'NO3NO', 'NO3NO2', 'H2O2', 'BrO3', 'ClO3', 'IO3', 'MnO2', 'H2SO4', 'Cl2', 'VO4', 'O2']; // used as oxidants
const RDK = ['I2', 'Fe3', 'S', 'SO4', 'CH2O2', 'C2O4', 'N2H4', 'MeOH', 'Zn', 'Cu', 'Sn4', 'As', 'P4', 'UO'];   // reversed: used as reductants
const AUX = ['H^+', 'OH^-', 'H2O'];
const spCharge = s => { const m = s.match(/\^(\d*)([+-])$/); return m ? (m[2] === '+' ? 1 : -1) * (m[1] ? +m[1] : 1) : 0; };
const spAtoms = s => atoms(s.split('^')[0]);
const elems = k => { const s = new Set(); for (const side of [HR[k][0], HR[k][1]]) for (const sp in side) for (const e in spAtoms(sp)) if (e !== 'H' && e !== 'O') s.add(e); return s; };
const share = (a, b) => { const B = elems(b); for (const e of elems(a)) if (B.has(e)) return true; return false; };
const mainOf = side => Object.keys(side).find(s => !AUX.includes(s)) || 'H2O';

/** balance oxidant half `ok` (reduced) with reductant half `rk` (oxidized) */
function combine(ok, rk, basic, mult) {
  const o = HR[ok], r = HR[rk];
  const L = lcm(o[2], r[2]); const a = mult ? mult[0] : L / o[2], b = mult ? mult[1] : L / r[2];
  const net = {}; const add = (side, k) => { for (const s in side) net[s] = (net[s] || 0) + k * side[s]; };
  add(o[0], a); add(o[1], -a); add(r[0], -b); add(r[1], b);
  const eLeft = a * o[2] - b * r[2]; // 0 when the electrons cancel
  if (basic) { const h = net['H^+'] || 0; delete net['H^+']; net.H2O = (net.H2O || 0) + h; net['OH^-'] = (net['OH^-'] || 0) - h; }
  for (const s in net) if (!net[s]) delete net[s];
  let g = 0; for (const s in net) g = gcd(g, net[s]); if (!mult && g > 1) for (const s in net) net[s] /= g; else g = 1;
  const order = [mainOf(o[0]), mainOf(r[1]), mainOf(o[1]), mainOf(r[0]), 'H^+', 'OH^-', 'H2O'];
  const sorted = Object.keys(net).sort((x, y) => (order.indexOf(x) + 99 * (order.indexOf(x) < 0)) - (order.indexOf(y) + 99 * (order.indexOf(y) < 0)));
  const left = sorted.filter(s => net[s] > 0).map(s => [net[s], s]), right = sorted.filter(s => net[s] < 0).map(s => [-net[s], s]);
  return { left, right, net, n: L / g, eLeft, ox: mainOf(o[0]), red: mainOf(r[1]), oxP: mainOf(o[1]), redP: mainOf(r[0]), o, r };
}
const eqStr = (left, right, arrow = ' → ') => left.map(([c, s]) => `${cf(c)}{${s}}`).join(' + ') + arrow + right.map(([c, s]) => `${cf(c)}{${s}}`).join(' + ');
const eqOf = res => eqStr(res.left, res.right);
const skeleton = res => `{${res.ox}} + {${res.red}} → {${res.oxP}} + {${res.redP}}`;
/** atom and charge check (used by the harness through the exported hook) */
function balanced(res) {
  const t = {}; let q = 0;
  for (const s in res.net) { const k = res.net[s]; q += k * spCharge(s); const at = spAtoms(s); for (const e in at) t[e] = (t[e] || 0) + k * at[e]; }
  return q === 0 && Object.values(t).every(v => v === 0) && res.eLeft === 0;
}
const halfStr = (k, rev) => { const h = HR[k]; const l = Object.entries(h[0]).map(([s, c]) => [c, s]), r = Object.entries(h[1]).map(([s, c]) => [c, s]);
  return rev ? eqStr(r, l) + ` + ${h[2]}${EL}` : eqStr(l, r).replace(' → ', ` + ${h[2]}${EL} → `); };
function pickPair(R) { for (;;) { const ok = R.pick(OXK), rk = R.pick(RDK); if (!share(ok, rk)) return [ok, rk]; } }
const solveSteps = (ok, rk, basic) => {
  const res = combine(ok, rk, false); const o = HR[ok], r = HR[rk]; const L = lcm(o[2], r[2]);
  const st = [`Reduction: ${halfStr(ok)} (${o[3]}: ${fracTxt(o[4])} → ${fracTxt(o[5])})`, `Oxidation: ${halfStr(rk, true)} (${r[3]}: ${fracTxt(r[5])} → ${fracTxt(r[4])})`,
    `Multiply to ${L} ${EL}: reduction × ${L / o[2]}, oxidation × ${L / r[2]}; add and cancel → ${eqOf(res)}`];
  if (basic) { const b = combine(ok, rk, true); st.push(`Basic: add as many {OH^-} as there are {H^+} to <i>both</i> sides, turn {H^+} + {OH^-} into {H2O} and cancel → ${eqOf(b)}`); }
  return steps(st);
};

/* oxidation-state data: [formula, charge, element, OS of the other atoms, note] */
const OSD = [
  ['CH4', 0, 'C', { H: 1 }], ['SF4', 0, 'S', { F: -1 }], ['Na2O2', 0, 'O', { Na: 1 }, 'a peroxide: the group 1 rule outranks O = −2'],
  ['C2H3O2', -1, 'C', { H: 1, O: -2 }, 'this is the <i>average</i> over the two C atoms'], ['FeO4', -2, 'Fe', { O: -2 }], ['MnO4', -1, 'Mn', { O: -2 }],
  ['Fe3O4', 0, 'Fe', { O: -2 }, 'a fractional average: really one Fe²⁺ and two Fe³⁺'], ['Cr2O7', -2, 'Cr', { O: -2 }], ['S4O6', -2, 'S', { O: -2 }, 'an average over four S atoms'],
  ['S2O3', -2, 'S', { O: -2 }, 'an average over two S atoms'], ['NaH', 0, 'H', { Na: 1 }, 'a metal hydride: the group 1 rule outranks H = +1'], ['CaH2', 0, 'H', { Ca: 2 }, 'a metal hydride: group 2 outranks H = +1'],
  ['OF2', 0, 'O', { F: -1 }, 'F is always −1 and outranks O'], ['KO2', 0, 'O', { K: 1 }, 'a superoxide'], ['H2O2', 0, 'O', { H: 1 }, 'a peroxide: H = +1 outranks O = −2'],
  ['NH4', 1, 'N', { H: 1 }], ['N2H4', 0, 'N', { H: 1 }], ['HClO4', 0, 'Cl', { H: 1, O: -2 }], ['ClO2', -1, 'Cl', { O: -2 }], ['UO2', 2, 'U', { O: -2 }],
  ['VO4', -3, 'V', { O: -2 }], ['H2PO4', -1, 'P', { H: 1, O: -2 }], ['C3H8', 0, 'C', { H: 1 }, 'an average over three C atoms'], ['K2Cr2O7', 0, 'Cr', { K: 1, O: -2 }],
  ['Fe(CN)6', -3, 'Fe', { C: 2, N: -3 }, 'each cyanide ion {CN^-} counts −1 in total'], ['Hg2', 2, 'Hg', {}], ['CH2O', 0, 'C', { H: 1, O: -2 }], ['H3AsO4', 0, 'As', { H: 1, O: -2 }],
  ['As2O3', 0, 'As', { O: -2 }], ['NO2', 0, 'N', { O: -2 }], ['N2O', 0, 'N', { O: -2 }], ['SO3', -2, 'S', { O: -2 }], ['CrO4', -2, 'Cr', { O: -2 }], ['P4', 0, 'P', {}],
];
const osCalc = ([f, c, el, fx]) => { const at = atoms(f); let s = c; for (const e in at) if (e !== el) s -= at[e] * fx[e]; return s / at[el]; };

/* ======================================================================
   Electrode couples (reduction). Table 6.1 values unless marked.
   ox, red, n e⁻, oc/rc = coefficients, po/pr = phases, pt = needs inert electrode
   ====================================================================== */
const C = (k, ox, red, n, E, oc = 1, rc = 1, po = 'aq', pr = 's', pt = false, extra = false) => ({ k, ox, red, n, E, oc, rc, po, pr, pt, extra });
const CP = {
  Au: C('Au', 'Au^3+', 'Au', 3, 1.500), Cl2: C('Cl2', 'Cl2', 'Cl^-', 2, 1.358, 1, 2, 'g', 'aq', true), Br2: C('Br2', 'Br2', 'Br^-', 2, 1.065, 1, 2, 'l', 'aq', true),
  Ag: C('Ag', 'Ag^+', 'Ag', 1, 0.800), Fe3: C('Fe3', 'Fe^3+', 'Fe^2+', 1, 0.771, 1, 1, 'aq', 'aq', true), I2: C('I2', 'I2', 'I^-', 2, 0.535, 1, 2, 's', 'aq', true),
  Cu: C('Cu', 'Cu^2+', 'Cu', 2, 0.340), H2: C('H2', 'H^+', 'H2', 2, 0.000, 2, 1, 'aq', 'g', true), Pb: C('Pb', 'Pb^2+', 'Pb', 2, -0.125), Sn: C('Sn', 'Sn^2+', 'Sn', 2, -0.137),
  Ni: C('Ni', 'Ni^2+', 'Ni', 2, -0.250, 1, 1, 'aq', 's', false, true), Co: C('Co', 'Co^2+', 'Co', 2, -0.277, 1, 1, 'aq', 's', false, true),
  Fe: C('Fe', 'Fe^2+', 'Fe', 2, -0.440), Zn: C('Zn', 'Zn^2+', 'Zn', 2, -0.763), Al: C('Al', 'Al^3+', 'Al', 3, -1.676), Mg: C('Mg', 'Mg^2+', 'Mg', 2, -2.370), Na: C('Na', 'Na^+', 'Na', 1, -2.713),
};
const METALS = ['Au', 'Ag', 'Cu', 'Pb', 'Sn', 'Ni', 'Co', 'Fe', 'Zn', 'Al', 'Mg'];
const ALLC = ['Au', 'Cl2', 'Br2', 'Ag', 'Fe3', 'I2', 'Cu', 'H2', 'Pb', 'Sn', 'Fe', 'Zn', 'Al', 'Mg'];
const elOf = c => [...new Set([...Object.keys(spAtoms(c.ox)), ...Object.keys(spAtoms(c.red))])].filter(e => e !== 'H' || c.k === 'H2');
const clash = (a, b) => elOf(a).some(e => elOf(b).includes(e));
const halfC = c => `${cf(c.oc)}{${c.ox}}(${c.po}) + ${cf(c.n)}${EL} → ${cf(c.rc)}{${c.red}}(${c.pr})`;
const dataC = c => `${halfC(c)}, E° = ${e3(c.E)} V`;
/** half-reaction data as a table: one reduction half-reaction per row, E° in its own column */
const HALFT = rows => `<table class="data half"><thead><tr><th>Reduction half-reaction</th><th>E° (V)</th></tr></thead><tbody>${rows.map(([h, e]) => `<tr><td class="eqn">${h}</td><td class="num">${e}</td></tr>`).join('')}</tbody></table>`;
const HALF = (...cs) => HALFT(cs.map(c => [halfC(c), e3(c.E)]));
/** overall spontaneous-as-built cell reaction with `cat` reduced and `an` oxidized */
function cellRxn(cat, an) {
  const n = lcm(cat.n, an.n), a = n / cat.n, b = n / an.n;
  const L = [[a * cat.oc, cat.ox, cat.po], [b * an.rc, an.red, an.pr]], Rr = [[a * cat.rc, cat.red, cat.pr], [b * an.oc, an.ox, an.po]];
  const side = s => s.map(([c, f, p]) => `${cf(c)}{${f}}(${p})`).join(' + ');
  const Qf = (conc) => { let q = 1; for (const [c, f, p] of Rr) if (p === 'aq' || p === 'g') q *= conc[f] ** c; for (const [c, f, p] of L) if (p === 'aq' || p === 'g') q /= conc[f] ** c; return q; };
  const term = ([c, f, p]) => (p === 'aq' ? `[{${f}}]` : `P<sub>${f}</sub>`) + (c === 1 ? '' : '^' + c);
  const Qexpr = `[[ ${Rr.filter(s => s[2] === 'aq' || s[2] === 'g').map(term).join('') || '1'} || ${L.filter(s => s[2] === 'aq' || s[2] === 'g').map(term).join('') || '1'} ]]`;
  return { n, a, b, L, Rr, str: side(L) + ' → ' + side(Rr), rev: side(Rr) + ' → ' + side(L), E: cat.E - an.E, Qf, Qexpr };
}
const nernst = (E0, n, Q) => E0 - RTF / n * ln(Q);
/** cell notation, anode on the left */
const notation = (an, cat, conc = {}) => {
  const ion = (f, p) => `{${f}}(${p}${conc[f] != null ? ', ' + conc[f] + ' M' : ''})`;
  const A = an.pt ? (an.k === 'Fe3' ? `Pt(s) | ${ion(an.red, an.pr)}, ${ion(an.ox, an.po)}` : `Pt(s) | {${an.k === 'H2' ? 'H2' : an.ox}}(${an.k === 'H2' ? 'g' : an.po}) | ${ion(an.k === 'H2' ? 'H^+' : an.red, 'aq')}`) : `{${an.red}}(s) | ${ion(an.ox, 'aq')}`;
  const Cc = cat.pt ? (cat.k === 'Fe3' ? `${ion(cat.ox, cat.po)}, ${ion(cat.red, cat.pr)} | Pt(s)` : `${ion(cat.k === 'H2' ? 'H^+' : cat.red, 'aq')} | {${cat.k === 'H2' ? 'H2' : cat.ox}}(${cat.k === 'H2' ? 'g' : cat.po}) | Pt(s)`) : `${ion(cat.ox, 'aq')} | {${cat.red}}(s)`;
  return `${A} || ${Cc}`;
};
function pickCells(R, keys, minE = 0.05) { for (;;) { const a = CP[R.pick(keys)], b = CP[R.pick(keys)]; if (a === b || clash(a, b) || Math.abs(a.E - b.E) < minE) continue; return a.E > b.E ? [a, b] : [b, a]; } } // [cathode, anode]

/* ---------- galvanic-cell picture ---------- */
function cellPic(o) {
  const { an = 'Zn', cat = 'Cu', anIon = 'Zn²⁺', catIon = 'Cu²⁺', anion = 'NO₃⁻', caption = '' } = o;
  return `<figure class="fig"><svg class="diag" viewBox="0 0 460 330" role="img" aria-label="Galvanic cell with ${an} anode and ${cat} cathode">
<path d="M105 72 V40 H212 M248 40 H355 V72" class="ln"/><circle cx="230" cy="40" r="18" class="ln"/><text x="230" y="45" text-anchor="middle" class="sl">V</text>
<text x="150" y="30" class="txt" style="fill:var(--c2)">e⁻ →</text><text x="282" y="30" class="txt" style="fill:var(--c2)">e⁻ →</text>
<path d="M40 120 V280 H180 V120 M280 120 V280 H420 V120" class="ln"/>
<rect x="42" y="150" width="136" height="128" fill="var(--c1)" opacity=".13"/><rect x="282" y="150" width="136" height="128" fill="var(--c1)" opacity=".13"/>
<rect x="96" y="72" width="18" height="170" fill="var(--muted)" opacity=".7"/><rect x="346" y="72" width="18" height="170" fill="var(--c4)" opacity=".55"/>
<path d="M150 255 V100 H310 V255" fill="none" stroke="var(--muted)" stroke-width="16" opacity=".35"/>
<text x="230" y="86" text-anchor="middle" class="tk">salt bridge (KNO₃)</text>
<text x="160" y="122" class="tk">← ${anion}</text><text x="262" y="122" class="tk">K⁺ →</text>
<text x="56" y="215" class="txt">${anIon}</text><text x="300" y="215" class="txt">${catIon}</text>
<text x="110" y="300" text-anchor="middle" class="sl">Anode (−): ${an}</text><text x="110" y="318" text-anchor="middle" class="tk">oxidation · loses mass</text>
<text x="350" y="300" text-anchor="middle" class="sl">Cathode (+): ${cat}</text><text x="350" y="318" text-anchor="middle" class="tk">reduction · gains mass</text>
</svg>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

/* ====================================================================== 6.1 */
const L1 = {
  id: 'u6l1', title: '6.1 Oxidation states & balancing redox reactions',
  outcomes: ['Assign oxidation states, including the exceptions (peroxides, hydrides, OF<sub>2</sub>, fractional averages)', 'Identify what is oxidized and reduced, and the oxidizing and reducing agents', 'Balance redox equations by the half-reaction method in acidic <b>and</b> basic solution'],
  notes: `
<h2>Oxidation state (oxidation number)</h2>
<p>The oxidation state (OS) is the charge each atom would have <b>if every bond were completely ionic</b>. It is bookkeeping, not a real charge.</p>
${EX('Example 6.1', 'What are the oxidation states of Na and Cl in NaCl?', 'Na is a group 1 metal: <b>+1</b>. The compound is neutral, so Cl is <b>−1</b>.')}
<h3>Rules for assigning oxidation states</h3>
${steps(['An atom in a <b>free element</b> is 0: Cu(s), {H2}(g), {O3}, {P4}, {S8}.', 'A <b>monatomic ion</b> has OS equal to its charge: {Cu^2+} is +2.', 'The OS values add up to <b>0</b> in a neutral species and to the <b>charge</b> in an ion.'])}
<p>Then use this priority list, from the top down:</p>
<table><tr><th>Atom</th><th>OS</th><th>Examples</th></tr>
<tr><td>Group 1 metals</td><td>+1</td><td>Na in NaCl, {Na2O2}, NaH</td></tr>
<tr><td>Group 2 metals</td><td>+2</td><td>Mg in {MgBr2}, Ca in {CaH2}</td></tr>
<tr><td>F</td><td>−1</td><td>always</td></tr>
<tr><td>H</td><td>+1</td><td>except in metal hydrides</td></tr>
<tr><td>O</td><td>−2</td><td>except peroxides, superoxides, {OF2}</td></tr>
<tr><td>Group 17 / 16 / 15 in binary compounds with metals</td><td>−1 / −2 / −3</td><td>Cl in NaCl, S in ZnS, N in {Mg3N2}</td></tr></table>
${KEY('<b>Exceptions happen when two rules conflict.</b> The rule higher in the list wins. In NaH, "Na = +1" outranks "H = +1", so H = −1. In {H2O2} and {Na2O2}, H/Na outrank O, so O = −1. In {KO2} (a superoxide), O = −½. In {OF2}, F = −1 outranks O, so O = +2.', 'Exceptions')}
${EX('Example 6.2', '(a) OS of Mg and Br in {MgBr2}? (b) OS of Mn in {MnO4^-}? (c) OS of Fe in {Fe3O4}?',
  '(a) Mg (group 2) = <b>+2</b>; 2Br = −2 → Br = <b>−1</b>. (b) x + 4(−2) = −1 → Mn = <b>+7</b>. (c) 3x + 4(−2) = 0 → Fe = <b>+8/3</b>. A fractional OS is an <i>average</i>: {Fe3O4} = FeO·{Fe2O3} has one Fe²⁺ and two Fe³⁺.')}
${EX('PP 3.51 and 3.54', 'PP 3.51: OS of the underlined atom in (a) <u>C</u>{H4}; (b) <u>S</u>{F4}; (c) Na<sub>2</sub><u>O</u><sub>2</sub>; (d) <u>C</u><sub>2</sub>{H3O2^-}; (e) <u>Fe</u>{O4^2-}. PP 3.54: N forms five oxides with OS +1, +2, +3, +4, +5. Write their formulas.',
  'PP 3.51: (a) x + 4 = 0 → <b>−4</b>; (b) x − 4 = 0 → <b>+4</b>; (c) 2(+1) + 2x = 0 → <b>−1</b> (peroxide); (d) 2x + 3 − 4 = −1 → <b>0</b> (average); (e) x − 8 = −2 → <b>+6</b>. PP 3.54: <b>{N2O}</b> (+1), <b>NO</b> (+2), <b>{N2O3}</b> (+3), <b>{NO2}</b> (or {N2O4}) (+4), <b>{N2O5}</b> (+5).')}
${CHECK('u6l1q1')}
<h2>Redox reactions</h2>
<ul><li><b>Reduction</b>: OS decreases by <b>gaining</b> electrons. {Cu^2+}(aq) + 2${EL} → Cu(s) (+2 → 0).</li>
<li><b>Oxidation</b>: OS increases by <b>losing</b> electrons. Zn(s) → {Zn^2+}(aq) + 2${EL} (0 → +2).</li>
<li>The <b>oxidizing agent</b> (oxidant) causes the oxidation of something else, so it is itself <b>reduced</b>. The <b>reducing agent</b> (reductant) is itself <b>oxidized</b>.</li></ul>
${KEY('<b>LEO the lion says GER</b>: <b>L</b>oss of <b>E</b>lectrons is <b>O</b>xidation; <b>G</b>ain of <b>E</b>lectrons is <b>R</b>eduction. A redox reaction is two coupled half-reactions: every electron lost by one species is gained by another.', 'LEO says GER')}
${TRAP('The oxidizing agent is the species that is <b>reduced</b> (and vice versa). Name the whole species, e.g. {MnO4^-}, not just "Mn". If no atom changes OS, it is <b>not</b> redox, even if the equation looks complicated (e.g. {Cr2O7^2-} + 2{OH^-} → 2{CrO4^2-} + {H2O}: Cr is +6 on both sides).', 'Agent vs. what happens to it')}
${EX('Concept Checks 6.1 and 6.2', '(6.1) {As2O3}(s) + {NO3^-}(aq) → {H3AsO4}(aq) + NO(g): redox? Is N oxidized, reduced or neither? (6.2) {SiCl4} + {H2O} → {SiO2} + HCl: redox? What happens to Cl?',
  '(6.1) As: +3 → +5 (oxidized); N: +5 → +2 (<b>reduced</b>). <b>True</b>, it is redox. (6.2) Si stays +4, Cl stays −1, O stays −2, H stays +1: <b>False</b>, not redox; Cl is <b>neither</b> oxidized nor reduced.')}
${EX('PP 5.33 and 5.47', 'PP 5.33: which are redox? (a) {MgCO3}(s) + 2{H^+} → {Mg^2+} + {H2O} + {CO2}; (b) {Cl2} + 2{Br^-} → 2{Cl^-} + {Br2}; (c) Ag(s) + 2{H^+} + {NO3^-} → {Ag^+} + {H2O} + {NO2}; (d) 2{Ag^+} + {CrO4^2-} → {Ag2CrO4}(s). PP 5.47: oxidizing and reducing agents in (a) 5{SO3^2-} + 2{MnO4^-} + 6{H^+} → 5{SO4^2-} + 2{Mn^2+} + 3{H2O}; (b) 2{NO2} + 7{H2} → 2{NH3} + 4{H2O}; (c) 2[Fe(CN)<sub>6</sub>]<sup>4−</sup> + {H2O2} + 2{H^+} → 2[Fe(CN)<sub>6</sub>]<sup>3−</sup> + 2{H2O}.',
  'PP 5.33: (a) Mg +2, C +4, O −2, H +1 on both sides: <b>not redox</b> (acid–carbonate). (b) Cl 0 → −1, Br −1 → 0: <b>redox</b>. (c) Ag 0 → +1, N +5 → +4: <b>redox</b>. (d) Ag +1, Cr +6, O −2 throughout: <b>not redox</b> (precipitation).<br>PP 5.47: (a) S +4 → +6, so {SO3^2-} is the <b>reducing agent</b>; Mn +7 → +2, so {MnO4^-} is the <b>oxidizing agent</b>. (b) N +4 → −3: {NO2} is the <b>oxidizing agent</b>; {H2} is the <b>reducing agent</b>. (c) Fe +2 → +3: [Fe(CN)<sub>6</sub>]<sup>4−</sup> is the <b>reducing agent</b>; O −1 → −2: {H2O2} is the <b>oxidizing agent</b>.')}
${CHECK('u6l1q3')}
${CHECK('u6l1q2')}
<h2>Balancing redox equations: the half-reaction method</h2>
<p>Both <b>mass (atoms)</b> and <b>charge</b> must balance. Inspection works for easy ones; this procedure works every time:</p>
${steps(['Write separate half-reactions for oxidation and reduction.', 'Balance all atoms except H and O.', 'Balance O by adding {H2O}.', 'Balance H by adding {H^+}.', `Balance charge by adding ${EL}.`, `Multiply the half-reactions so the ${EL} are equal; add them and cancel ${EL} and anything on both sides.`, '<b>Basic solution:</b> add as many {OH^-} as there are {H^+} to <i>both</i> sides, combine {H^+} + {OH^-} → {H2O}, and cancel water.', 'Check: atoms <b>and</b> charge balance, and no electrons are left.'])}
${EX('Example 6.3(a) (acidic)', '{I2} + {H2S} → {H^+} + {I^-} + S', steps([`Reduction: {I2} + 2${EL} → 2{I^-}`, `Oxidation: {H2S} → S + 2{H^+} + 2${EL}`, 'Electrons already equal: <b>{I2} + {H2S} → 2{H^+} + 2{I^-} + S</b>. Charge: 0 = +2 − 2 ✓']))}
${EX('Example 6.3(b) (acidic)', '{I^-} + {H2SO4} → {I2} + {SO2}', steps([`Oxidation: 2{I^-} → {I2} + 2${EL}`, `Reduction (S: +6 → +4): {H2SO4} → {SO2}; O: add 2{H2O} right; H: add 2{H^+} left; charge: add 2${EL} left → {H2SO4} + 2{H^+} + 2${EL} → {SO2} + 2{H2O}`, 'Add: <b>2{I^-} + {H2SO4} + 2{H^+} → {I2} + {SO2} + 2{H2O}</b>. Charge: −2 + 2 = 0 ✓']))}
${EX('Example 6.3(c) (basic)', '{Cr2O7^2-} + {CH2O} → {Cr^3+} + {CH2O2}', solveSteps('Cr2O7', 'CH2O2', true) + '<p>Charge check: left −2; right 2(+3) + 8(−1) = −2 ✓.</p>')}
${EX('Practice 6.1 (acidic)', '{P4}(s) + {NO3^-}(aq) → {H2PO4^-}(aq) + NO(g)', solveSteps('NO3NO', 'P4', false) + `<p>Answer: <b>${eqOf(combine('NO3NO', 'P4', false))}</b>. P goes 0 → +5, and there are 4 P per {P4}, so 20 ${EL} per {P4}.</p>`)}
${EX('PP 5.37 (acidic)', `(a) {MnO4^-} + {I^-} → {Mn^2+} + {I2}; (b) {BrO3^-} + {N2H4} → {Br^-} + {N2}; (c) {VO4^3-} + {Fe^2+} → {VO^2+} + {Fe^3+}; (d) {UO^2+} + {NO3^-} → {UO2^2+} + NO`,
  `(a) <b>${eqOf(combine('MnO4', 'I2'))}</b><br>(b) <b>${eqOf(combine('BrO3', 'N2H4'))}</b> (the 12 {H^+} cancel)<br>(c) <b>${eqOf(combine('VO4', 'Fe3'))}</b><br>(d) <b>${eqOf(combine('NO3NO', 'UO'))}</b>`)}
${TIP('After adding the half-reactions, {H^+} and {H2O} often appear on both sides: cancel them to the net amount. In basic solution never leave {H^+} in the final answer. Last step, always: count the charge on each side.')}
${CHECK('u6l1q5')}
`,
  questions: [
    { id: 'u6l1q1', diff: 2, type: 'num', src: 'Example 6.2 / PP 3.51', atol: 0.02, hint: 'Sum of OS = charge. Use the priority list: group 1/2, F, H, O.', gen: R => {
      const d = R.pick(OSD); const ans = osCalc(d); const [f, c, el, fx, note] = d; const at = atoms(f);
      const others = Object.keys(at).filter(e => e !== el);
      return { prompt: `What is the oxidation state of <b>${el}</b> in {${f}${chg(c)}}? (Give a fraction as a decimal.)`, answer: ans,
        solution: `${others.length ? others.map(e => `${e} = ${fracTxt(fx[e])}`).join(', ') + '. ' : ''}${at[el]}x${others.map(e => ` + ${at[e]}(${fracTxt(fx[e])})`).join('')} = ${c} → x = <b>${fracTxt(ans)}</b>${Number.isInteger(ans) ? '' : ' ≈ ' + sf(ans, 3)}.${note ? ' Note: ' + note + '.' : ''}` };
    }},
    { id: 'u6l1q2', diff: 2, type: 'mcq', src: 'PP 5.47 / Concept Check 6.1', gen: R => {
      const [ok, rk] = pickPair(R); const basic = R.rand() < 0.25; const res = combine(ok, rk, basic);
      const ask = R.pick([['the oxidizing agent', res.ox], ['the reducing agent', res.red], ['the species that is oxidized', res.red], ['the species that is reduced', res.ox]]);
      const choices = [...new Set([ask[1], res.ox, res.red, res.oxP, res.redP])].map(s => `{${s}}`);
      return { prompt: `In the reaction ${eqOf(res)}${basic ? ' (basic solution)' : ''}, which is <b>${ask[0]}</b>?`, choices, answer: 0,
        solution: `${res.o[3]} goes ${fracTxt(res.o[4])} → ${fracTxt(res.o[5])} (reduced), so {${res.ox}} is reduced: it is the <b>oxidizing agent</b>. ${res.r[3]} goes ${fracTxt(res.r[5])} → ${fracTxt(res.r[4])} (oxidized), so {${res.red}} is oxidized: it is the <b>reducing agent</b>. Answer: <b>{${ask[1]}}</b>. Products are never the agents.` };
    }},
    { id: 'u6l1q3', diff: 2, type: 'mcq', src: 'PP 5.33 / Concept Check 6.2', gen: R => {
      const RED = [['{Zn}(s) + {Cu^2+}(aq) → {Zn^2+}(aq) + Cu(s)', 'Zn 0 → +2, Cu +2 → 0'], ['2{H2O2} → 2{H2O} + {O2}', 'O −1 → −2 and −1 → 0 (disproportionation)'], ['{Cl2} + 2{Br^-} → 2{Cl^-} + {Br2}', 'Cl 0 → −1, Br −1 → 0'],
        ['Ag + 2{H^+} + {NO3^-} → {Ag^+} + {H2O} + {NO2}', 'Ag 0 → +1, N +5 → +4'], ['{CH4} + 2{O2} → {CO2} + 2{H2O}', 'C −4 → +4, O 0 → −2'], ['2Na + 2{H2O} → 2NaOH + {H2}', 'Na 0 → +1, H +1 → 0'],
        ['{Fe2O3} + 3CO → 2Fe + 3{CO2}', 'Fe +3 → 0, C +2 → +4'], ['2{KClO3} → 2KCl + 3{O2}', 'Cl +5 → −1, O −2 → 0'], ['{As2O3} + {NO3^-} → {H3AsO4} + NO (unbalanced)', 'As +3 → +5, N +5 → +2']];
      const NOT = [['{MgCO3} + 2{H^+} → {Mg^2+} + {H2O} + {CO2}', 'acid + carbonate; every OS unchanged'], ['2{Ag^+} + {CrO4^2-} → {Ag2CrO4}', 'precipitation; Cr stays +6'], ['{SiCl4} + 2{H2O} → {SiO2} + 4HCl', 'hydrolysis; Si +4, Cl −1 throughout'],
        ['HCl + NaOH → NaCl + {H2O}', 'neutralization'], ['{CaCO3} → CaO + {CO2}', 'decomposition but C stays +4'], ['{Cr2O7^2-} + 2{OH^-} → 2{CrO4^2-} + {H2O}', 'Cr is +6 on both sides'],
        ['{SO3} + {H2O} → {H2SO4}', 'S stays +6'], ['{N2O4} → 2{NO2}', 'N is +4 on both sides'], ['{BaCl2} + {Na2SO4} → {BaSO4} + 2NaCl', 'precipitation']];
      const wantRedox = R.rand() < 0.5; const one = R.pick(wantRedox ? RED : NOT), rest = R.sample(wantRedox ? NOT : RED, 3);
      return { prompt: `Which reaction is ${wantRedox ? '' : '<b>NOT</b> '}a redox reaction?`, choices: [one[0], ...rest.map(x => x[0])], answer: 0,
        solution: `Look for an atom whose OS changes. <b>${one[0]}</b>: ${one[1]}. The others: ${rest.map(x => x[1]).join('; ')}.` };
    }},
    { id: 'u6l1q4', diff: 1, type: 'mcq', src: 'PP 3.54', gen: R => {
      const OX = [['{N2O}', 1], ['NO', 2], ['{N2O3}', 3], ['{NO2}', 4], ['{N2O5}', 5]]; const t = R.pick(OX);
      return { prompt: `Which nitrogen oxide has N in the <b>+${t[1]}</b> oxidation state?`, choices: [t[0], ...OX.filter(x => x !== t).map(x => x[0])], answer: 0,
        solution: OX.map(([f, n]) => `${f}: ${n === 1 ? '2x − 2 = 0' : n === 3 ? '2x − 6 = 0' : n === 5 ? '2x − 10 = 0' : 'x − ' + 2 * (n / 2) + ' = 0'} → +${n}`).join('; ') + `. Answer: <b>${t[0]}</b>.` };
    }},
    { id: 'u6l1q5', diff: 3, type: 'multi', src: 'Example 6.3 / Practice 6.1 / PP 5.37', hint: 'Half-reactions: atoms other than H and O, then O with H₂O, H with H⁺, charge with e⁻. Equalize electrons, add, cancel. Basic: add OH⁻ to both sides.', gen: R => {
      const [ok, rk] = pickPair(R); const basic = R.rand() < 0.35; const res = combine(ok, rk, basic);
      const coef = s => res.net[s] ? Math.abs(res.net[s]) : 0; const w = res.net.H2O || 0;
      const wTxt = k => (k === 0 ? 'no {H2O} is needed' : `${Math.abs(k)} {H2O} on the ${k > 0 ? 'reactant' : 'product'} side`);
      const wc = [...new Set([w, -w, w + (w >= 0 ? 1 : -1), w ? 0 : 2, 2 * w || -2, w - (w >= 0 ? 1 : -1) || 3])].slice(0, 4);
      return { prompt: `Balance in <b>${basic ? 'basic' : 'acidic'}</b> solution, using the smallest whole-number coefficients: ${skeleton(res)}`,
        parts: [{ label: '(a)', prompt: `coefficient of {${res.ox}}`, type: 'num', answer: coef(res.ox), tol: 0, atol: 0.01 },
          { label: '(b)', prompt: 'water in the balanced equation', type: 'mcq', choices: wc.map(wTxt), answer: 0 },
          { label: '(c)', prompt: `total number of ${EL} transferred in the balanced equation`, type: 'num', answer: res.n, tol: 0, atol: 0.01 }],
        solution: solveSteps(ok, rk, basic) + `<p>Balanced: <b>${eqOf(res)}</b>. Electrons transferred: <b>${res.n}</b>.</p>` };
    }},
    { id: 'u6l1q6', diff: 3, type: 'mcq', src: 'Balancing check', hint: 'Check charge first: it rules out most wrong answers quickly.', gen: R => {
      const [ok, rk] = pickPair(R); const basic = R.rand() < 0.4; const res = combine(ok, rk, basic);
      const wrong = [];
      const other = combine(ok, rk, !basic); wrong.push(eqOf(other));
      const raw = combine(ok, rk, basic, [1, 1]); if (raw.eLeft !== 0) wrong.push(eqOf(raw).replace(/ \+ \d*e<sup>−<\/sup>/, ''));
      const bump = JSON.parse(JSON.stringify(res)); const wi = bump.left.concat(bump.right).find(x => x[1] === 'H2O') || bump.left[0]; wi[0] += 1; wrong.push(eqOf(bump));
      const b2 = JSON.parse(JSON.stringify(res)); b2.right[0][0] += 1; wrong.push(eqOf(b2));
      const sw = JSON.parse(JSON.stringify(res)); const ia = sw.left.findIndex(x => x[1] === res.ox), ib = sw.left.findIndex(x => x[1] === res.red);
      if (ia >= 0 && ib >= 0 && sw.left[ia][0] !== sw.left[ib][0]) { const t = sw.left[ia][0]; sw.left[ia][0] = sw.left[ib][0]; sw.left[ib][0] = t; wrong.push(eqOf(sw)); }
      const choices = [...new Set([eqOf(res), ...wrong])].slice(0, 5);
      return { prompt: `Which is the correctly balanced equation for ${skeleton(res)} in <b>${basic ? 'basic' : 'acidic'}</b> solution?`, choices, answer: 0,
        solution: solveSteps(ok, rk, basic) + `<p>Answer: <b>${eqOf(res)}</b>. Wrong choices fail a check: the ${basic ? 'acidic' : 'basic'}-solution version uses the wrong ion, an unscaled sum leaves charge unbalanced, and a changed coefficient breaks the atom count.</p>` };
    }},
    { id: 'u6l1q7', diff: 2, type: 'multi', src: 'PP 5.47', prompt: `Identify the agents in each reaction:${RXLIST([['(a)', '5{SO3^2-} + 2{MnO4^-} + 6{H^+} → 5{SO4^2-} + 2{Mn^2+} + 3{H2O}'], ['(b)', '2{NO2}(g) + 7{H2}(g) → 2{NH3}(g) + 4{H2O}(g)'], ['(c)', '2[Fe(CN)<sub>6</sub>]<sup>4−</sup> + {H2O2} + 2{H^+} → 2[Fe(CN)<sub>6</sub>]<sup>3−</sup> + 2{H2O}']])}`,
      parts: [{ label: '(a)', prompt: 'oxidizing agent in (a)', type: 'mcq', choices: ['{MnO4^-}', '{SO3^2-}', '{Mn^2+}', '{H^+}'], answer: 0 },
        { label: '(b)', prompt: 'reducing agent in (b)', type: 'mcq', choices: ['{H2}', '{NO2}', '{NH3}', '{H2O}'], answer: 0 },
        { label: '(c)', prompt: 'oxidizing agent in (c)', type: 'mcq', choices: ['{H2O2}', '[Fe(CN)<sub>6</sub>]<sup>4−</sup>', '{H^+}', '[Fe(CN)<sub>6</sub>]<sup>3−</sup>'], answer: 0 }],
      solution: '(a) Mn +7 → +2: {MnO4^-} is reduced → <b>oxidizing agent</b> ({SO3^2-}, S +4 → +6, is the reducing agent). (b) H 0 → +1: {H2} is oxidized → <b>reducing agent</b> (N +4 → −3 in {NO2}: oxidizing agent). (c) O −1 → −2: {H2O2} is reduced → <b>oxidizing agent</b>; Fe +2 → +3, so [Fe(CN)<sub>6</sub>]<sup>4−</sup> is the reducing agent.' },
    { id: 'u6l1q8', diff: 3, type: 'num', src: 'PP 5.37 / Example 6.3', tol: 0, atol: 0.01, hint: 'Balance fully first, then add up every coefficient (including H⁺, OH⁻ and H₂O; not electrons).', gen: R => {
      const pool = [['MnO4', 'I2', false, 'PP 5.37(a)'], ['BrO3', 'N2H4', false, 'PP 5.37(b)'], ['VO4', 'Fe3', false, 'PP 5.37(c)'], ['NO3NO', 'UO', false, 'PP 5.37(d)'], ['H2SO4', 'I2', false, 'Example 6.3(b)'], ['Cr2O7', 'CH2O2', true, 'Example 6.3(c)'], ['NO3NO', 'P4', false, 'Practice 6.1'], ['NO3NO', 'As', false, 'Concept Check 6.1']];
      const [ok, rk, basic, src] = R.rand() < 0.6 ? R.pick(pool) : [...pickPair(R), R.rand() < 0.4, 'new'];
      const res = combine(ok, rk, basic); const tot = Object.values(res.net).reduce((a, v) => a + Math.abs(v), 0);
      return { prompt: `Balance ${skeleton(res)} in <b>${basic ? 'basic' : 'acidic'}</b> solution with the smallest whole numbers. What is the <b>sum of all the coefficients</b>?${src !== 'new' ? ` (${src})` : ''}`, answer: tot,
        solution: solveSteps(ok, rk, basic) + `<p><b>${eqOf(res)}</b>: sum = ${Object.values(res.net).map(Math.abs).join(' + ')} = <b>${tot}</b>.</p>` };
    }},
  ],
};

/* ====================================================================== 6.2 */
const MET = [['Al', 3, 'Al^3+'], ['Cu', 2, 'Cu^2+'], ['Ag', 1, 'Ag^+'], ['Ni', 2, 'Ni^2+'], ['Cr', 3, 'Cr^3+'], ['Zn', 2, 'Zn^2+'], ['Au', 3, 'Au^3+'], ['Sn', 2, 'Sn^2+'], ['Pb', 2, 'Pb^2+'], ['Co', 2, 'Co^2+'], ['Cd', 2, 'Cd^2+']];
const tTxt = (R) => { const u = R.pick(['s', 'min', 'h']); const v = u === 's' ? R.int(300, 7200) : u === 'min' ? R.int(10, 180) : R.sig(0.5, 6, 3); return { v, u, s: v * (u === 's' ? 1 : u === 'min' ? 60 : 3600) }; };
const L2 = {
  id: 'u6l2', title: '6.2 The galvanic cell & Faraday\'s law',
  outcomes: ['Describe the parts of a galvanic cell: anode, cathode, salt bridge, external circuit', 'Read and write cell notation', 'Use I = Q<sub>charge</sub>/t and Q<sub>charge</sub> = n<sub>e</sub>F to relate current and time to moles and masses at each electrode', 'Use current efficiency'],
  notes: `
<h2>The galvanic (voltaic) cell</h2>
<p>A galvanic cell separates the two half-reactions of a spontaneous redox reaction, so the electrons have to travel through an external wire, where they can do work. Zn dropped into {CuSO4} just gets hot; built as a cell, it lights a bulb.</p>
${cellPic({ caption: 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s). Electrons go through the wire from Zn to Cu; ions go through the salt bridge.' })}
<table><tr><th>Part</th><th>What happens</th></tr>
<tr><td><b>Anode</b> (−)</td><td><b>Oxidation</b>: Zn(s) → {Zn^2+} + 2${EL}. Releases electrons into the wire; the electrode <b>loses mass</b>.</td></tr>
<tr><td><b>Cathode</b> (+)</td><td><b>Reduction</b>: {Cu^2+} + 2${EL} → Cu(s). Takes electrons from the wire; metal plates out, so it <b>gains mass</b>.</td></tr>
<tr><td>External circuit</td><td>Electrons flow <b>anode → cathode</b> through the wire (never through the solution).</td></tr>
<tr><td>Salt bridge (e.g. {KNO3})</td><td>Completes the circuit with <b>ions</b>: anions drift toward the anode (where new {Zn^2+} is building up positive charge), cations toward the cathode (where {Cu^2+} is being removed). Without it, charge builds up and the current stops at once.</td></tr></table>
${KEY('<b>An Ox, Red Cat</b>: oxidation at the anode, reduction at the cathode. That is true for every electrochemical cell. In a galvanic cell the anode is the negative electrode.', 'Memory aid')}
<h3>Cell notation</h3>
${EQ('Zn(s) | {Zn^2+}(aq) || {Cu^2+}(aq) | Cu(s)')}
<ul><li><b>Anode on the left</b>, cathode on the right ("alphabetical": a before c).</li><li><b>|</b> is a phase boundary; <b>||</b> is the salt bridge; a comma separates species in the same phase (e.g. {Fe^3+}(aq), {Fe^2+}(aq)).</li>
<li>If neither member of a couple is a solid conductor (gases like {Cl2}, {H2}, or two ions like {Fe^3+}/{Fe^2+}), an <b>inert electrode</b> (Pt or graphite) is added. It provides a surface and carries electrons but does not react: Pt(s) | {H2}(g) | {H^+}(aq).</li></ul>
<h3>A real example: the alkaline battery</h3>
<p>You do not need to memorize this, but it is the same anode/cathode logic. Anode: Zn(s) + 2{OH^-} → {Zn(OH)2}(s) + 2${EL}. Cathode: 2{MnO2}(s) + {H2O}(l) + 2${EL} → {Mn2O3}(s) + 2{OH^-}. Overall: Zn + 2{MnO2} + {H2O} → {Zn(OH)2} + {Mn2O3}.</p>
<h2>Current and Faraday's law</h2>
${EQ('I = [[Q<sub>charge</sub> || t]] &nbsp;&nbsp; (1 A = 1 C/s) &nbsp;&nbsp;&nbsp;&nbsp; F = N<sub>A</sub>e = 6.022×10<sup>23</sup> × 1.602×10<sup>−19</sup> C = <b>96 485 C/mol e<sup>−</sup></b>', [["I", "current (A = C/s)"], ["Q<sub>charge</sub>", "charge (C)"], ["t", "time in <b>seconds</b>"], ["F", "Faraday's constant: charge of 1 mol of electrons"], ["e", "charge of one electron"]])}
${EQ('Q<sub>charge</sub> = n<sub>e</sub>F &nbsp;&nbsp;⇒&nbsp;&nbsp; n<sub>e</sub> = [[Q<sub>charge</sub> || F]] = [[It || F]]', [["Q<sub>charge</sub>", "charge in coulombs " + NB("not the reaction quotient Q of the Nernst equation")], ["n<sub>e</sub>", "<b>moles of electrons</b> passed " + NB("not n, the electrons per reaction in Nernst")]])}
<p>Faraday's constant is the charge of one mole of electrons. From n<sub>e</sub> the half-reaction gives the moles of anything made or used at each electrode. For Cu(s) | {Cu^2+} || {Ag^+} | Ag(s): per 1 mol ${EL}, <b>½ mol Cu</b> dissolves (Cu → {Cu^2+} + 2${EL}) and <b>1 mol Ag</b> is deposited ({Ag^+} + ${EL} → Ag).</p>
${KEY(steps(['I and t (in <b>seconds</b>) → Q<sub>charge</sub> = It', 'Q<sub>charge</sub> → n<sub>e</sub> = Q<sub>charge</sub>/F', 'n<sub>e</sub> → n<sub>species</sub> using the electrons per formula unit in its half-reaction', 'n → mass (× M) or gas volume (V = nRT/P)']), 'Faraday road map')}
${EX('Example 6.4', 'A galvanic cell has a Zn anode in {Zn(NO3)2}(aq) and a Pt cathode in NaCl(aq) equilibrated with {Cl2}(g) at 1 atm and 25 °C; a salt bridge connects them. (a) Balanced cell reaction? (b) A current of 0.80 A flows for 25 min: charge passed, and moles of electrons? (c) Change in mass of the Zn electrode? (d) Volume of {Cl2} generated or consumed?',
  steps(['(a) Anode: Zn → {Zn^2+} + 2' + EL + '. Cathode: {Cl2} + 2' + EL + ' → 2{Cl^-}. Overall: <b>Zn(s) + {Cl2}(g) → {Zn^2+}(aq) + 2{Cl^-}(aq)</b>.', '(b) Q<sub>charge</sub> = It = 0.80 A × 1500 s = <b>1200 C</b>; n<sub>e</sub> = 1200/96485 = <b>0.0124 mol</b>.',
    `(c) n<sub>Zn</sub> = n<sub>e</sub>/2 = 6.22×10<sup>−3</sup> mol × 65.38 g/mol = 0.407 g. The anode dissolves: Δm = <b>−0.407 g</b>.`, `(d) {Cl2} is <b>consumed</b>: n = n<sub>e</sub>/2 = 6.22×10<sup>−3</sup> mol. V = nRT/P = 6.22×10<sup>−3</sup> × 0.08206 × 298.15/1 = <b>0.152 L</b>.`]))}
${TRAP('{Cl2} takes <b>2</b> electrons per molecule ({Cl2} + 2' + EL + ' → 2{Cl^-}), and its molar mass is <b>70.90</b> g/mol, not 35.45. {O2} takes <b>4</b> electrons and has M = 32.00. This is midterm Q7/Q10 again.', 'Diatomic gases at electrodes')}
<h3>Gas electrodes</h3>
<p>In Example 6.4 the cathode is a <b>gas electrode</b>: {Cl2} is bubbled over an inert Pt surface in a {Cl^-} solution. The Pt only carries the electrons; the couple {Cl2}/{Cl^-} does the chemistry. The standard hydrogen electrode (Lesson 6.3) is built the same way.</p>
<h2>Current efficiency</h2>
${EQ('η = [[charge used in the process || charge supplied]] × 100% = [[actual mass of metal deposited || theoretical mass of metal deposited]] × 100%')}
<p>Some current is lost to side reactions (often {H2} evolution at the cathode). Theoretical mass is from Faraday's law with all the charge supplied.</p>
${EX('Practice 6.2', 'How many grams of metal are deposited at the cathode by 2.15 A for 75 min in the electrolysis of an aqueous solution containing {Al^3+}?',
  `Q<sub>charge</sub> = 2.15 × 4500 = 9675 C → n<sub>e</sub> = 0.1003 mol. {Al^3+} + 3${EL} → Al: n<sub>Al</sub> = 0.03342 mol × 26.98 = <b>0.90 g</b>.`)}
${CHECK('u6l2q1')}
${EX('PP 19.72 (electrolysis, hard)', 'Electrolysis runs for 2.00 h. The Pt cathode (in {AgNO3}(aq)) goes from 25.0782 g to 25.8639 g; the Pt anode (in {H2SO4}(aq)) is unchanged. (a) Half-reactions? (b) Current? (c) A gas collects at the anode: which, and what volume (dry) at 23 °C and 755 mmHg?',
  steps([`(a) Cathode: {Ag^+} + ${EL} → Ag(s). Anode: Pt doesn't change and {SO4^2-} is very hard to oxidize, so water is oxidized: 2{H2O} → {O2}(g) + 4{H^+} + 4${EL}.`, `(b) Δm = 0.7857 g Ag = 7.284×10<sup>−3</sup> mol = n<sub>e</sub>. I = n<sub>e</sub>F/t = 7.284×10<sup>−3</sup> × 96485/7200 s = <b>0.0976 A</b>.`,
    `(c) <b>{O2}</b>: n = n<sub>e</sub>/4 = 1.821×10<sup>−3</sup> mol. V = nRT/P = 1.821×10<sup>−3</sup> × 62.364 × 296.15/755 = 0.0445 L = <b>44.5 mL</b>.`]))}
${EX('PP 19.94 (geometry + Faraday, hard)', 'A Ni anode and an Fe cathode (a washer: outer radius 2.50 cm, hole radius 1.00 cm, thickness 0.50 cm) are in 1.0 M {Ni^2+}. How long at 1.50 A to build a 0.050 mm thick Ni deposit on every surface of the washer? ρ<sub>Ni</sub> = 8.90 g/cm<sup>3</sup>.',
  steps(['Area: two faces 2π(2.50² − 1.00²) = 32.99 cm²; outer edge 2π(2.50)(0.50) = 7.85 cm²; hole edge 2π(1.00)(0.50) = 3.14 cm². Total = 43.98 cm².', 'Volume = 43.98 × 0.0050 cm = 0.2199 cm³ → mass = 1.957 g Ni → 0.03335 mol.', `n<sub>e</sub> = 2 × 0.03335 = 0.06670 mol → Q = 6436 C → t = Q/I = 4290 s = <b>1.19 h</b>.`]) + '<p class="small muted">The radii are read from the figure (dimensions measured from the centre line). Don\'t forget the two edges.</p>')}
${CHECK('u6l2q3')}
`,
  questions: [
    { id: 'u6l2q1', diff: 2, type: 'num', src: 'Practice 6.2', unit: 'g', gen: R => {
      const [m, z, ion] = R.pick(MET); const I = R.sig(0.5, 12, 3); const t = tTxt(R); const ne = I * t.s / F; const g = ne / z * AM[m];
      return { prompt: `How many grams of metal are deposited at the cathode by passing ${I} A for ${t.v} ${t.u} through an aqueous solution containing {${ion}}?`, answer: g,
        solution: `t = ${t.s} s. Q<sub>charge</sub> = It = ${sf(I * t.s, 4)} C → n<sub>e</sub> = Q<sub>charge</sub>/F = ${sf(ne, 4)} mol. {${ion}} + ${z}${EL} → ${m}: n = ${sf(ne, 4)}/${z} = ${sf(ne / z, 4)} mol × ${AM[m]} g/mol = <b>${sf(g)} g</b>` };
    }},
    { id: 'u6l2q2', diff: 3, type: 'num', src: 'Faraday + efficiency', unit: 'h', hint: 'Work out the OS of the metal in the plating bath first: that is the number of electrons per atom.', gen: R => {
      const b = R.pick([['Cr', 6, 'a chromic acid bath ({CrO3} in water, Cr is +6)'], ['Au', 1, 'a cyanide bath containing [Au(CN)<sub>2</sub>]<sup>−</sup> (Au is +1)'], ['Ni', 2, 'a {NiSO4} bath'], ['Cu', 2, 'a {CuSO4} bath'], ['Ag', 1, 'a [Ag(CN)<sub>2</sub>]<sup>−</sup> bath (Ag is +1)'], ['Zn', 2, 'a {ZnSO4} bath']]);
      const m = R.sig(0.5, 25, 3), I = R.sig(1, 20, 3), eta = R.int(55, 98); const t = m / AM[b[0]] * b[1] * F / (I * eta / 100) / 3600;
      return { prompt: `${b[0]} is electroplated from ${b[2]} at ${I} A with a current efficiency of ${eta}%. How many hours are needed to deposit ${m} g of ${b[0]}?`, answer: t,
        solution: `n<sub>${b[0]}</sub> = ${m}/${AM[b[0]]} = ${sf(m / AM[b[0]], 4)} mol; ${b[1]} ${EL} per atom → n<sub>e</sub> = ${sf(m / AM[b[0]] * b[1], 4)} mol → Q<sub>used</sub> = ${sf(m / AM[b[0]] * b[1] * F, 4)} C. Only ${eta}% of the supplied charge is used: Q<sub>supplied</sub> = Q<sub>used</sub>/${eta / 100}. t = Q/I = <b>${sf(t)} h</b>. ${b[1] === 6 ? 'Using 3 e⁻ (as if from Cr³⁺) gives half the time: the bath is Cr(VI).' : ''}` };
    }},
    { id: 'u6l2q3', diff: 3, type: 'multi', src: 'Example 6.4', hint: 'Q<sub>charge</sub> = It → n<sub>e</sub> = Q<sub>charge</sub>/F. The anode metal loses n<sub>e</sub>/(its charge) mol; Cl₂ uses 2 e⁻ per molecule, O₂ uses 4.', gen: R => {
      const an = R.pick([['Zn', 2], ['Fe', 2], ['Ni', 2], ['Mg', 2], ['Al', 3], ['Cd', 2]]); const gas = R.pick([['Cl2', 2, 'NaCl solution equilibrated with {Cl2}(g)', '{Cl2} + 2' + EL + ' → 2{Cl^-}'], ['O2', 4, 'acidic solution saturated with {O2}(g)', '{O2} + 4{H^+} + 4' + EL + ' → 2{H2O}']]);
      const I = R.sig(0.2, 3, 2), min = R.int(10, 90), Tc = R.pick([25, 25, 30, 20]), P = R.pick([1, 1, 0.95, 1.05]); const Q = I * min * 60, ne = Q / F;
      const dm = -ne / an[1] * AM[an[0]], V = ne / gas[1] * 0.08206 * (Tc + 273.15) / P;
      return { prompt: `A galvanic cell has a ${an[0]} anode in a {${an[0]}${an[1] === 3 ? '(NO3)3' : '(NO3)2'}} solution and a Pt cathode in ${gas[2]} at ${P} atm and ${Tc} °C. A current of ${I} A flows for ${min} min.`,
        parts: [{ label: '(a)', prompt: 'charge passed (C)', type: 'num', answer: Q }, { label: '(b)', prompt: 'moles of electrons', type: 'num', answer: ne },
          { label: '(c)', prompt: `change in mass of the ${an[0]} electrode (g; negative if it loses mass)`, type: 'num', answer: dm }, { label: '(d)', prompt: `volume of {${gas[0]}} consumed (L)`, type: 'num', answer: V }],
        solution: steps([`Q<sub>charge</sub> = It = ${I} × ${min * 60} s = <b>${sf(Q)} C</b>`, `n<sub>e</sub> = ${sf(Q, 4)}/96485 = <b>${sf(ne)} mol</b>`, `Anode: ${an[0]} → {${an[0]}${chg(an[1])}} + ${an[1]}${EL}: ${sf(ne / an[1], 4)} mol × ${AM[an[0]]} = ${sf(-dm, 3)} g dissolves → Δm = <b>${sf(dm)} g</b>`,
          `Cathode: ${gas[3]}: n<sub>${gas[0]}</sub> = n<sub>e</sub>/${gas[1]} = ${sf(ne / gas[1], 4)} mol; V = nRT/P = ${sf(ne / gas[1], 4)} × 0.08206 × ${(Tc + 273.15).toFixed(2)}/${P} = <b>${sf(V)} L</b>`]) };
    }},
    { id: 'u6l2q4', diff: 2, type: 'num', src: 'Current efficiency', unit: '%', pctOk: true, gen: R => {
      const [m, z, ion] = R.pick(MET); const I = R.sig(0.5, 8, 3), t = R.int(15, 150); const th = I * t * 60 / F / z * AM[m]; const eta = R.int(60, 97); const act = +(th * eta / 100).toPrecision(3); const ans = act / th * 100;
      return { prompt: `A current of ${I} A is passed for ${t} min through a solution of {${ion}}; ${act} g of ${m} is deposited. What is the current efficiency?`, answer: ans,
        solution: `Theoretical: n<sub>e</sub> = ${I} × ${t * 60}/96485 = ${sf(I * t * 60 / F, 4)} mol → ${sf(I * t * 60 / F / z, 4)} mol ${m} → ${sf(th, 4)} g. η = ${act}/${sf(th, 4)} × 100% = <b>${sf(ans)}%</b>` };
    }},
    { id: 'u6l2q5', diff: 2, type: 'mcq', src: 'Galvanic cell components', gen: R => {
      const POOL = [
        ['In a galvanic cell, electrons flow through the external wire from:', ['the anode to the cathode', 'the cathode to the anode', 'the salt bridge to the cathode', 'the anode through the solution to the cathode'], 'Oxidation at the anode releases electrons; they travel through the wire to the cathode. Electrons never travel through the solution: ions carry the current there.'],
        ['In the salt bridge of Zn | {Zn^2+} || {Cu^2+} | Cu, the {NO3^-} ions move toward:', ['the Zn (anode) compartment', 'the Cu (cathode) compartment', 'neither: they stay in the bridge', 'the electrode with the higher E°'], 'New {Zn^2+} ions build up positive charge at the anode; anions move there to balance it (cations move toward the cathode, where {Cu^2+} is being removed).'],
        ['In a galvanic cell, the anode is:', ['the negative electrode, where oxidation occurs', 'the positive electrode, where oxidation occurs', 'the negative electrode, where reduction occurs', 'the positive electrode, where reduction occurs'], 'An Ox: oxidation at the anode. In a galvanic cell it pushes electrons into the wire, so it is (−).'],
        ['Why is a Pt electrode used in the {Cl2}/{Cl^-} half-cell?', ['Neither {Cl2} nor {Cl^-} is a solid conductor; Pt is an inert surface that carries electrons', 'Pt is oxidized instead of {Cl^-}', 'Pt catalyses the formation of {Cl2} from the salt bridge', 'Pt has the highest E° so it acts as the cathode'], 'Gas electrode: the couple reacts at the inert Pt surface; Pt itself does not react.'],
        ['What happens if the salt bridge is removed from a working galvanic cell?', ['The current stops almost immediately because charge builds up in each compartment', 'The voltage doubles', 'Electrons start to flow through the solution instead', 'Nothing: the salt bridge only prevents mixing'], 'The circuit is incomplete without ion flow: the anode compartment becomes positive and the cathode compartment negative, which stops electron flow.'],
        ['In Cu(s) | {Cu^2+} || {Ag^+} | Ag(s), which electrode gains mass?', ['The silver electrode', 'The copper electrode', 'Both', 'Neither'], 'Ag is the cathode: {Ag^+} + ' + EL + ' → Ag plates onto it. Cu dissolves at the anode.'],
        ['In the cell notation Pt(s) | {H2}(g) | {H^+}(aq) || {Ag^+}(aq) | Ag(s), the single vertical lines represent:', ['phase boundaries', 'the salt bridge', 'the direction of electron flow', 'inert electrodes'], '| = phase boundary, || = salt bridge. The anode is written on the left.'],
      ];
      const q = R.pick(POOL); return { prompt: q[0], choices: q[1], answer: 0, solution: q[2] };
    }},
    { id: 'u6l2q6', diff: 3, type: 'num', src: 'PP 19.94', unit: 'h', hint: 'Plate every surface: two flat faces, the outer edge and the edge of the hole. Volume = area × deposit thickness (in cm).', gen: R => {
      const met = R.pick([['Ni', 2, 8.90], ['Cu', 2, 8.96], ['Ag', 1, 10.49], ['Zn', 2, 7.14]]); const Ro = R.num(1.8, 3.0, 2), ri = R.num(0.5, 1.2, 2), h = R.num(0.3, 0.8, 2), d = R.pick([0.020, 0.030, 0.040, 0.050, 0.075, 0.100]), I = R.sig(0.8, 4, 3);
      const A = 2 * Math.PI * (Ro ** 2 - ri ** 2) + 2 * Math.PI * Ro * h + 2 * Math.PI * ri * h; const mass = A * d / 10 * met[2]; const t = mass / AM[met[0]] * met[1] * F / I / 3600;
      return { prompt: `An Fe washer (outer radius ${Ro} cm, hole radius ${ri} cm, thickness ${h} cm) is the cathode in a 1.0 M {${met[0]}${chg(met[1])}} solution with a ${met[0]} anode. How long (hours) at ${I} A is needed to build a ${d} mm thick deposit of ${met[0]} on all of its surfaces? (ρ<sub>${met[0]}</sub> = ${met[2]} g/cm³)`, answer: t,
        solution: steps([`Area = 2π(${Ro}² − ${ri}²) + 2π(${Ro})(${h}) + 2π(${ri})(${h}) = ${sf(A, 4)} cm²`, `V = ${sf(A, 4)} × ${d / 10} cm = ${sf(A * d / 10, 4)} cm³ → m = ${sf(mass, 4)} g → ${sf(mass / AM[met[0]], 4)} mol ${met[0]}`, `n<sub>e</sub> = ${met[1]} × ${sf(mass / AM[met[0]], 4)} = ${sf(mass / AM[met[0]] * met[1], 4)} mol → t = n<sub>e</sub>F/I = ${sf(t * 3600, 4)} s = <b>${sf(t)} h</b>`]) };
    }},
    { id: 'u6l2q7', diff: 3, type: 'multi', src: 'PP 19.72', hint: 'The cathode gain is the metal deposited; the anode (Pt, in H₂SO₄) oxidizes water to O₂ with 4 e⁻ per O₂.', gen: R => {
      const cat = R.pick([['Ag', 1, '{AgNO3}'], ['Cu', 2, '{CuSO4}']]); const hrs = R.pick([1.00, 1.50, 2.00, 2.50, 3.00]); const I = R.sig(0.05, 0.5, 3); const ne = I * hrs * 3600 / F; const m0 = R.num(24, 27, 4); const dm = ne / cat[1] * AM[cat[0]]; const m1 = +(m0 + dm).toFixed(4);
      const neD = (m1 - m0) / AM[cat[0]] * cat[1]; const Ia = neD * F / (hrs * 3600); const Tc = R.int(18, 30), P = R.int(735, 770); const V = neD / 4 * 62.364 * (Tc + 273.15) / P * 1000;
      return { prompt: `Electrolysis is carried out for ${hrs.toFixed(2)} h with two Pt electrodes. The cathode, in ${cat[2]}(aq), goes from ${m0.toFixed(4)} g to ${m1.toFixed(4)} g. The anode, in {H2SO4}(aq), keeps the same mass, and a gas collects there.`,
        parts: [{ label: '(a)', prompt: 'current used (A)', type: 'num', answer: Ia }, { label: '(b)', prompt: `volume of dry gas at the anode at ${Tc} °C and ${P} mmHg (mL)`, type: 'num', answer: V }],
        solution: steps([`Δm = ${(m1 - m0).toFixed(4)} g ${cat[0]} = ${sf((m1 - m0) / AM[cat[0]], 4)} mol; ${cat[1]} ${EL} each → n<sub>e</sub> = ${sf(neD, 4)} mol`, `I = n<sub>e</sub>F/t = ${sf(neD, 4)} × 96485/${hrs * 3600} = <b>${sf(Ia)} A</b>`, `Anode: 2{H2O} → {O2} + 4{H^+} + 4${EL}: n<sub>O2</sub> = ${sf(neD / 4, 4)} mol; V = nRT/P = ${sf(neD / 4, 4)} × 62.364 × ${(Tc + 273.15).toFixed(2)}/${P} = <b>${sf(V)} mL</b>`]) };
    }},
    { id: 'u6l2q8', diff: 2, type: 'mcq', src: 'Cell notation', gen: R => {
      const [cat, an] = pickCells(R, METALS); const c = cellRxn(cat, an);
      const B = (q, p) => `${cf(q)}{${cat.ox}}(aq) + ${cf(p)}{${an.red}}(s) → ${cf(q)}{${cat.red}}(s) + ${cf(p)}{${an.ox}}(aq)`;
      const choices = [...new Set([B(c.a, c.b), c.rev, B(c.b, c.a), B(1, 1), B(2, 1), B(1, 2)])].slice(0, 4);
      return { prompt: `What is the overall reaction in the cell ${notation(an, cat)}?`, choices, answer: 0,
        solution: `Left = anode (oxidation): ${an.red} → {${an.ox}} + ${an.n}${EL}. Right = cathode (reduction): {${cat.ox}} + ${cat.n}${EL} → ${cat.red}. Equalize to ${c.n} ${EL}: <b>${c.str}</b>.${an.n !== cat.n ? ' The 1:1 equation does not balance charge.' : ''}` };
    }},
    { id: 'u6l2q9', diff: 3, type: 'num', src: 'Faraday + limiting reactant', unit: 'g', hint: 'Compare the moles of metal ion available with the moles the charge could deposit. Whichever is smaller limits.', gen: R => {
      const [m, z, ion] = R.pick([['Cu', 2, 'Cu^2+'], ['Ag', 1, 'Ag^+'], ['Ni', 2, 'Ni^2+'], ['Zn', 2, 'Zn^2+']]); const V = R.pick([100, 150, 200, 250, 500]), c = R.sig(0.02, 0.2, 2), I = R.sig(0.5, 5, 2), min = R.int(10, 120);
      const avail = c * V / 1000, can = I * min * 60 / F / z; const dep = Math.min(avail, can) * AM[m];
      return { prompt: `${V} mL of ${c} M {${ion}} is electrolysed with inert electrodes at ${I} A for ${min} min (100% efficiency for metal deposition while the ion lasts). What mass of ${m} is deposited?`, answer: dep,
        solution: `Charge could deposit: ${I} × ${min * 60}/96485/${z} = ${sf(can, 4)} mol. Available: ${c} × ${V / 1000} = ${sf(avail, 4)} mol. ${can < avail ? 'The charge limits' : 'The ion runs out first (after that the current just electrolyses water)'} → ${sf(Math.min(avail, can), 4)} mol × ${AM[m]} = <b>${sf(dep)} g</b>. Same habit as midterm Q2: check what limits at every step.` };
    }},
  ],
};

/* ====================================================================== 6.3 */
const T61rows = [['{Au^3+}(aq) + 3' + EL + ' → Au(s)', 1.500], ['{Cl2}(g) + 2' + EL + ' → 2{Cl^-}(aq)', 1.358], ['{O2}(g) + 4{H^+}(aq) + 4' + EL + ' → 2{H2O}(l)', 1.229], ['{Br2}(l) + 2' + EL + ' → 2{Br^-}(aq)', 1.065], ['{Ag^+}(aq) + ' + EL + ' → Ag(s)', 0.800], ['{Fe^3+}(aq) + ' + EL + ' → {Fe^2+}(aq)', 0.771], ['{I2}(s) + 2' + EL + ' → 2{I^-}(aq)', 0.535], ['{Cu^2+}(aq) + 2' + EL + ' → Cu(s)', 0.340], ['S(s) + 2{H^+}(aq) + 2' + EL + ' → {H2S}(g)', 0.140], ['2{H^+}(aq) + 2' + EL + ' → {H2}(g)', 0.000], ['{Pb^2+}(aq) + 2' + EL + ' → Pb(s)', -0.125], ['{Sn^2+}(aq) + 2' + EL + ' → Sn(s)', -0.137], ['{Fe^2+}(aq) + 2' + EL + ' → Fe(s)', -0.440], ['{Zn^2+}(aq) + 2' + EL + ' → Zn(s)', -0.763], ['{Al^3+}(aq) + 3' + EL + ' → Al(s)', -1.676], ['{Mg^2+}(aq) + 2' + EL + ' → Mg(s)', -2.370], ['{Na^+}(aq) + ' + EL + ' → Na(s)', -2.713]];
const CCT = [C('Au1', 'Au^+', 'Au', 1, 1.680), C('Hg', 'Hg^2+', 'Hg2^2+', 2, 0.905, 2, 1, 'aq', 'aq', true), C('I2', 'I2', 'I^-', 2, 0.535, 1, 2, 's', 'aq', true), C('Cu', 'Cu^2+', 'Cu', 2, 0.340), C('Cu1', 'Cu^2+', 'Cu^+', 1, 0.158, 1, 1, 'aq', 'aq', true)];
const L3 = {
  id: 'u6l3', title: '6.3 Standard cell potential & the Nernst equation',
  outcomes: ['Find E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> and the spontaneous direction', 'Rank oxidizing and reducing agents from a table of E°', 'Back out an unknown E° from a measured cell voltage', 'Use the Nernst equation, including concentration cells and pH'],
  notes: `
<h2>Cell potential</h2>
<p>The cell potential E<sub>cell</sub> is the voltage between the two electrodes (1 V = 1 J/C). It depends on the <b>electrode materials and solutions</b>, the <b>concentrations</b> (and gas pressures) and the <b>temperature</b>. Standard conditions: solutes at <b>1 M (1 m)</b>, gases at <b>1 bar</b>, pure solids and liquids, usually at 25 °C; then it is written E°<sub>cell</sub>.</p>
<h3>Measuring electrode potentials</h3>
<p>Only differences can be measured, so every half-cell is measured against a reference: the <b>standard hydrogen electrode (SHE)</b>, Pt(s) | {H2}(g, 1 bar) | {H^+}(1 M), defined as E° = 0 V for 2{H^+} + 2${EL} → {H2}. Against the SHE, Cu²⁺|Cu reads +0.340 V (Cu is the cathode) and Zn²⁺|Zn reads −0.763 V (Zn is the anode). All E° values are written as <b>reductions</b>.</p>
${EQ(Ec + ' = E°<sub>cathode</sub> − E°<sub>anode</sub> &nbsp;&nbsp;&nbsp; (both as reduction potentials, from the table)', [["E°<sub>cathode</sub>", "standard <b>reduction</b> potential of the couple being reduced (V)"], ["E°<sub>anode</sub>", "standard <b>reduction</b> potential of the couple being oxidized, as listed (don't flip its sign)"]])}
${KEY('Electrons flow from <b>lower</b> to <b>higher</b> electrode potential. The electrode with the <b>lower</b> E° is the <b>anode</b>; the one with the <b>higher</b> E° is the <b>cathode</b>. A reaction is spontaneous as written when ' + Ec + ' &gt; 0.', 'Which way does it go?')}
<table><tr><th>Reduction half-reaction</th><th>E° (V)</th></tr>${T61rows.map(([h, e]) => `<tr><td>${h}</td><td>${v3(e)}</td></tr>`).join('')}</table>
<p class="small muted">Table 6.1: standard electrode potentials at 25 °C in acidic media. Higher up = stronger oxidizing agent on the left; lower down = stronger reducing agent on the right. Two values used in Examples 6.11 and Practice 6.5 that are not in the table: {Ni^2+}/Ni −0.250 V, {Co^2+}/Co −0.277 V.</p>
${TRAP('E° is an <b>intensive</b> property (energy per coulomb). Multiplying a half-reaction by 2 to balance electrons does <b>not</b> change its E°. Never multiply E° by a coefficient; and never flip the sign by hand: just use E°<sub>cathode</sub> − E°<sub>anode</sub>.', 'Most common mistake')}
${EX('Concept Check 6.3', 'A Cu strip is placed in {AgNO3}(aq) and another in {Zn(NO3)2}(aq). Which flask shows a reaction (i.e. which one is the {AgNO3})?',
  '{Ag^+}/Ag (+0.800) is above {Cu^2+}/Cu (+0.340), so Cu reduces {Ag^+}: silver crystals form on the strip and the solution turns blue ({Cu^2+}). {Zn^2+}/Zn (−0.763) is below Cu, so Cu cannot reduce {Zn^2+}: nothing happens. <b>The flask where the Cu gets coated is the {AgNO3}</b>.')}
${EX('Example 6.5', 'Spontaneous direction and E°<sub>cell</sub> for a cell made from {Fe^3+}/{Fe^2+} (E° = 0.771 V) and [Fe(CN)<sub>6</sub>]<sup>3−</sup>/[Fe(CN)<sub>6</sub>]<sup>4−</sup> (E° = 0.361 V) half-cells.',
  'Higher E° is the cathode: {Fe^3+} + ' + EL + ' → {Fe^2+}. The anode is oxidation of [Fe(CN)<sub>6</sub>]<sup>4−</sup>. Overall: <b>{Fe^3+} + [Fe(CN)<sub>6</sub>]<sup>4−</sup> → {Fe^2+} + [Fe(CN)<sub>6</sub>]<sup>3−</sup></b>; ' + Ec + ' = 0.771 − 0.361 = <b>0.410 V</b>. Both couples need Pt electrodes.')}
${CHECK('u6l3q1')}
${EX('Example 6.6 (unknown E°)', 'One half-cell: Zn in 1.0 m {Zn(NO3)2}. The other: In on graphite in 1.0 m {In(NO3)3}. Indium plates out, and the initial voltage is 0.425 V at 25 °C. (a) Half-reactions? (b) Overall? (c) E° of {In^3+}/In?',
  steps(['(a) In plates out, so In is the <b>cathode</b>: {In^3+} + 3' + EL + ' → In(s). Anode: Zn(s) → {Zn^2+} + 2' + EL + '.', '(b) 6 electrons: <b>3Zn(s) + 2{In^3+} → 3{Zn^2+} + 2In(s)</b>.', '(c) 0.425 = E°<sub>In</sub> − (−0.763) → E°<sub>In</sub> = <b>−0.338 V</b>.']))}
${EX('PP 19.6 (fuel cell)', 'The theoretical ' + Ec + ' for the methane–oxygen fuel cell is 1.06 V. What is E° for {CO2}(g) + 8{H^+} + 8' + EL + ' → {CH4}(g) + 2{H2O}(l)?',
  'Overall {CH4} + 2{O2} → {CO2} + 2{H2O}: {O2} is reduced (cathode, 1.229 V) and {CH4} is oxidized (anode). 1.06 = 1.229 − E°<sub>anode</sub> → E° = <b>0.17 V</b>.')}
${CHECK('u6l3q4')}
<h3>Concept Checks 6.4–6.7</h3>
<table><tr><th>Reduction half-reaction</th><th>E° (V)</th></tr><tr><td>{Au^+} + ${EL} → Au(s)</td><td>+1.680</td></tr><tr><td>2{Hg^2+} + 2${EL} → {Hg2^2+}</td><td>+0.905</td></tr><tr><td>{I2}(s) + 2${EL} → 2{I^-}</td><td>+0.535</td></tr><tr><td>{Cu^2+} + 2${EL} → Cu(s)</td><td>+0.340</td></tr><tr><td>{Cu^2+} + ${EL} → {Cu^+}</td><td>+0.158</td></tr></table>
${EX('Concept Checks 6.4–6.7 (true or false?)', '(6.4) Combining Au⁺|Au with Cu²⁺|Cu, the Au half-cell is the anode. (6.5) E° for {Hg^2+} + ' + EL + ' → ½{Hg2^2+} is 0.4525 V. (6.6) {Cu^+} is the best reducing agent here. (6.7) {I2}(s) + Cu(s) → 2{I^-} + {Cu^2+} is spontaneous under standard conditions.',
  '(6.4) <b>False</b>: Au has the higher E°, so it is the cathode. (6.5) <b>False</b>: halving the equation does not change E°; it is still 0.905 V. (6.6) <b>True</b>: the best reducing agent is the reduced form with the <i>lowest</i> E°, which is {Cu^+} (0.158 V). (6.7) <b>True</b>: E°<sub>cell</sub> = 0.535 − 0.340 = +0.195 V &gt; 0.')}
${CHECK('u6l3q7')}
${EX('Example 6.7 (both electrodes dissolve)', 'Pb(s) in {Pb^2+}, and {PbO2}(s) in {Pb^2+} + {H^+}, all at standard conditions. {PbO2} + 4{H^+} + 2' + EL + ' → {Pb^2+} + 2{H2O}, E° = 1.455 V; {Pb^2+} + 2' + EL + ' → Pb, E° = −0.125 V. (a) Spontaneous reaction and initial E? (b) Total mass that dissolves when 2.5 A flows for 37 min?',
  steps(['(a) Cathode {PbO2} (1.455), anode Pb (−0.125): <b>Pb(s) + {PbO2}(s) + 4{H^+} → 2{Pb^2+} + 2{H2O}</b>; ' + Ec + ' = 1.455 − (−0.125) = <b>1.580 V</b>.', '(b) n<sub>e</sub> = 2.5 × 2220/96485 = 0.05752 mol. Each electrode passes 2 ' + EL + ' per formula unit, so 0.02876 mol Pb <i>and</i> 0.02876 mol {PbO2} dissolve.', 'Mass = 0.02876 × (207.2 + 239.2) = <b>12.8 g</b>. Counting only the Pb (5.96 g) is the trap.']))}
<h2>The Nernst equation</h2>
${EQ('E<sub>cell</sub> = E°<sub>cell</sub> − [[RT || nF]] ln Q &nbsp;&nbsp;&nbsp;&nbsp; at 25 °C: &nbsp; E<sub>cell</sub> = E°<sub>cell</sub> − [[0.05916 V || n]] log Q', [["E<sub>cell</sub>", "cell potential at the actual concentrations (V)"], ["E°<sub>cell</sub>", "standard cell potential (V)"], ["R", "8.314 J/(mol·K), gas constant"], ["T", "absolute temperature, in <b>K</b>"], ["n", "mol of electrons transferred per mol of the balanced overall reaction " + NB("not n<sub>e</sub>")], ["F", "96 485 C/mol"], ["Q", "reaction quotient (as in Unit 5) " + NB("not charge")]])}
<p>R = 8.314 J/(mol·K), T in K, F = 96485 C/mol, n = mol electrons transferred per mol of the <b>balanced overall</b> reaction (a whole number, not n<sub>e</sub>), Q = reaction quotient with aqueous species in mol/L (m) and gases in bar (solids and liquids left out, as in Unit 5). RT/F = 0.025693 V at 298.15 K.</p>
${EX('Example 6.8', 'Au electrode in 0.10 m {Au^+}; Cu electrode in 1.0 m {Cu^2+}; 25 °C. {Au^+} + ' + EL + ' → Au, E° = 1.680 V; {Cu^2+} + 2' + EL + ' → Cu, E° = 0.339 V. Cell potential?',
  steps(['Cathode Au, anode Cu: 2{Au^+} + Cu → 2Au + {Cu^2+}, <b>n = 2</b>; E° = 1.680 − 0.339 = 1.341 V.', 'Q = [[ [{Cu^2+}] || [{Au^+}]^2 ]] = 1.0/0.10² = 100.', `E = 1.341 − (0.025693/2) ln 100 = 1.341 − 0.0592 = <b>1.282 V</b>.`]))}
${EX('Practice 6.3', '{Al^3+} + 3' + EL + ' → Al, E° = −1.662 V; {Cl2} + 2' + EL + ' → 2{Cl^-}, E° = 1.36 V. Standard potential and overall reaction?',
  'Cathode {Cl2}, anode Al: <b>2Al(s) + 3{Cl2}(g) → 2{Al^3+} + 6{Cl^-}</b> (6 ' + EL + '); ' + Ec + ' = 1.36 − (−1.662) = <b>3.022 V</b>. (The printed answer writes the reaction with Fe; it should be Al.)')}
${EX('Practice 6.4', 'Al(s) | {Al^3+}(0.18 M) || {Fe^2+}(0.85 M) | Fe(s) at 298 K. Data: Al −1.662 V, Fe −0.440 V.',
  `2Al + 3{Fe^2+} → 2{Al^3+} + 3Fe, n = 6, E° = −0.440 + 1.662 = 1.222 V. Q = 0.18²/0.85³ = 0.0528. E = 1.222 − (0.025693/6) ln 0.0528 = 1.222 + 0.0126 = <b>1.235 V</b>.`)}
${CHECK('u6l3q5')}
<h2>Concentration cells</h2>
<p>Same couple on both sides, different concentrations: e.g. Cu | {Cu^2+}(dilute) || {Cu^2+}(conc.) | Cu. The overall "reaction" just moves ions from concentrated to dilute, so <b>E°<sub>cell</sub> = 0</b> and</p>
${EQ('E<sub>cell</sub> = −[[RT || nF]] ln [[ c_(anode) || c_(cathode) ]] = [[RT || nF]] ln [[ c_(cathode) || c_(anode) ]]', [["c<sub>anode</sub>, c<sub>cathode</sub>", "ion concentrations in the anode and cathode compartments"], ["n", "electrons per ion in the half-reaction"]])}
<p>The <b>more concentrated</b> side is the cathode (reduction uses up its ions; oxidation at the dilute side makes more). The voltage stops when the concentrations are equal.</p>
${EX('Example 6.9', 'Two {H^+}/{H2} half-cells at 25 °C: one has pH 1.0, the other unknown. The voltage is 0.16 V and the electrode in the known (pH 1.0) half-cell is positive. (a) Is the unknown [{H^+}] greater or less? (b) Unknown pH and [{H^+}]?',
  steps(['(a) Positive electrode = cathode = higher [{H^+}]. So the unknown is <b>less</b> concentrated.', '(b) 2{H^+}(cath) → 2{H^+}(an), n = 2: 0.16 = −(0.05916/2) log([[ [{H^+}]_(an)^2 || [{H^+}]_(cath)^2 ]]) = 0.05916 (pH<sub>an</sub> − pH<sub>cath</sub>).', 'pH<sub>an</sub> = 1.0 + 0.16/0.05916 = <b>3.7</b>; [{H^+}] = 10<sup>−3.70</sup> = <b>2.0×10<sup>−4</sup> M</b>.']))}
${CHECK('u6l3q6')}
${EX('PP 19.24 (cell diagrams)', 'Write a cell diagram and find ' + Ec + ' for a voltaic cell in which (a) {Cl2}(g) is reduced to {Cl^-} and Fe(s) is oxidized to {Fe^2+}; (b) {Ag^+} is displaced from solution by Zn(s); (c) the reaction is 2{Cu^+} → {Cu^2+} + Cu(s); (d) {MgBr2}(aq) is made from Mg(s) and {Br2}(l).',
  '(a) Fe(s) | {Fe^2+} || {Cl^-} | {Cl2}(g) | Pt(s): 1.358 − (−0.440) = <b>1.798 V</b>. (b) Zn(s) | {Zn^2+} || {Ag^+} | Ag(s): 0.800 − (−0.763) = <b>1.563 V</b>. (c) {Cu^+} is both reduced (to Cu, E° = 0.520 V from Appendix D) and oxidized (to {Cu^2+}, E° = 0.158 V): Pt(s) | {Cu^+}, {Cu^2+} || {Cu^+} | Cu(s); 0.520 − 0.158 = <b>0.362 V</b>. (d) Mg(s) | {Mg^2+} || {Br^-} | {Br2}(l) | Pt(s): 1.065 − (−2.370) = <b>3.435 V</b>.')}
${CHECK('u6l3q10')}
${CHECK('u6l3q12')}
${CHECK('u6l3q9')}
`,
  questions: [
    { id: 'u6l3q1', diff: 2, type: 'num', src: 'Example 6.5 / Table 6.1', unit: 'V', gen: R => {
      const [cat, an] = pickCells(R, ALLC); const c = cellRxn(cat, an); const swap = R.rand() < 0.5; const [h1, h2] = swap ? [cat, an] : [an, cat];
      return { prompt: `A galvanic cell is built from these half-cells under standard conditions:${HALF(h1, h2)}What is E°<sub>cell</sub> for the spontaneous reaction?`, answer: c.E,
        solution: `Higher E° = cathode ({${cat.ox}} reduced); lower = anode ({${an.red}} oxidized). ${Ec} = ${e3(cat.E)} − (${e3(an.E)}) = <b>${c.E.toFixed(3)} V</b>. Reaction: ${c.str}. The coefficients do not change E°.` };
    }},
    { id: 'u6l3q2', diff: 2, type: 'mcq', src: 'PP 19.11 / 19.21', gen: R => {
      const [cat, an] = pickCells(R, ALLC); const c = cellRxn(cat, an); const fwd = R.rand() < 0.5;
      return { prompt: `Does this reaction occur spontaneously as written under standard conditions?${RXN(fwd ? c.str : c.rev)}Table 6.1 data:${HALF(cat, an)}`,
        choices: ['Yes: E°<sub>cell</sub> &gt; 0 as written', 'No: E°<sub>cell</sub> &lt; 0 as written, so the reverse reaction is spontaneous'], answer: fwd ? 0 : 1, fixed: true,
        solution: `As written, the species being reduced is {${fwd ? cat.ox : an.ox}}, so the cathode is that couple: ${Ec} = ${fwd ? `${e3(cat.E)} − (${e3(an.E)}) = <b>${v3(c.E)} V</b> → spontaneous` : `${e3(an.E)} − (${e3(cat.E)}) = <b>${v3(-c.E)} V</b> → not spontaneous; the reverse is`}.` };
    }},
    { id: 'u6l3q3', diff: 2, type: 'mcq', src: 'Concept Check 6.6', gen: R => {
      const ks = R.sample(['Au', 'Cl2', 'Br2', 'Ag', 'Fe3', 'I2', 'Cu', 'Pb', 'Sn', 'Fe', 'Zn', 'Al', 'Mg'], 4).map(k => CP[k]).sort((a, b) => b.E - a.E);
      if (new Set(ks.flatMap(c => [c.ox, c.red])).size < 8) return { prompt: 'Which species is the strongest oxidizing agent: {Cl2}, {Br2}, {I2} or {Fe^2+}?', choices: ['{Cl2}', '{Br2}', '{I2}', '{Fe^2+}'], answer: 0, solution: 'Highest E° (1.358 V) for the oxidized form: {Cl2}.' };
      const ox = R.rand() < 0.5; const ans = ox ? ks[0].ox : ks[3].red; const trap = ox ? ks[0].red : ks[3].ox;
      const choices = [ans, trap, ...(ox ? ks.slice(1).map(c => c.ox) : ks.slice(0, 3).map(c => c.red))].filter((v, i, a) => a.indexOf(v) === i).slice(0, 5).map(s => `{${s}}`);
      return { prompt: `Given ${ks.map(dataC).join('; ')}: which species is the <b>strongest ${ox ? 'oxidizing' : 'reducing'} agent</b>?`, choices, answer: 0,
        solution: ox ? `An oxidizing agent gets reduced, so look at the oxidized forms (left side). The highest E° (${e3(ks[0].E)} V) has the strongest: <b>{${ans}}</b>. {${trap}} is the <i>weakest</i> reducing agent, not an oxidizer.` : `A reducing agent gets oxidized, so look at the reduced forms (right side). The lowest E° (${e3(ks[3].E)} V) has the strongest: <b>{${ans}}</b>. {${trap}} is the <i>weakest</i> oxidizing agent.` };
    }},
    { id: 'u6l3q4', diff: 3, type: 'num', src: 'Example 6.6', unit: 'V', atol: 0.005, hint: 'Decide which electrode is the cathode from what plates out or dissolves, then E°cell = E°cathode − E°anode.', gen: R => {
      const U = R.pick([['In', 3, -0.338], ['Cd', 2, -0.403], ['Mn', 2, -1.185], ['Cr', 3, -0.744], ['Tl', 1, -0.336], ['Ga', 3, -0.549], ['V', 2, -1.175], ['Pd', 2, 0.951], ['Hg', 2, 0.854]]);
      let k; do { k = CP[R.pick(['Au', 'Ag', 'Cu', 'Pb', 'Sn', 'Fe', 'Zn', 'Al', 'Mg'])]; } while (Math.abs(k.E - U[2]) < 0.1);
      const Ucat = U[2] > k.E; const E = +Math.abs(U[2] - k.E).toFixed(3); const ans = Ucat ? k.E + E : k.E - E;
      const n = lcm(U[1], k.n);
      return { prompt: `One half-cell is ${k.red} in 1.0 M {${k.ox}} (E° = ${e3(k.E)} V); the other is ${U[0]} in 1.0 M {${U[0]}${chg(U[1])}}. As the cell runs, ${Ucat ? `${U[0]} plates out` : `the ${U[0]} electrode loses mass`}, and the initial voltage at 25 °C is ${E.toFixed(3)} V. What is E° for {${U[0]}${chg(U[1])}} + ${U[1]}${EL} → ${U[0]}(s)?`, answer: ans,
        solution: `${Ucat ? `${U[0]} plates out → ${U[0]} is the <b>cathode</b>: ${E.toFixed(3)} = E°<sub>${U[0]}</sub> − (${e3(k.E)}) → E° = <b>${e3(ans)} V</b>` : `${U[0]} dissolves → ${U[0]} is the <b>anode</b>: ${E.toFixed(3)} = ${e3(k.E)} − E°<sub>${U[0]}</sub> → E° = <b>${e3(ans)} V</b>`}. (Overall reaction transfers ${n} ${EL}, but n doesn't matter for E°.)` };
    }},
    { id: 'u6l3q5', diff: 3, type: 'num', src: 'Example 6.8 / Practice 6.4', unit: 'V', hint: 'Balance the overall reaction to get n; then Q = products/reactants with coefficients as exponents (solids left out).', gen: R => {
      const [cat, an] = pickCells(R, METALS, 0.1); const c = cellRxn(cat, an); const conc = { [an.ox]: R.sig(0.001, 1.5, 2), [cat.ox]: R.sig(0.001, 1.5, 2) };
      const Q = c.Qf(conc); const E = nernst(c.E, c.n, Q);
      return { prompt: `Calculate E<sub>cell</sub> at 25 °C for the cell${RXN(notation(an, cat, conc))}${HALF(an, cat)}`, answer: E, tol: 0.005, atol: 0.002,
        solution: steps([`${c.str}, n = ${c.n}; E° = ${e3(cat.E)} − (${e3(an.E)}) = ${c.E.toFixed(3)} V`, `Q = ${c.Qexpr} = ${sf(Q, 4)}`, `E = ${c.E.toFixed(3)} − (0.025693/${c.n}) ln(${sf(Q, 4)}) = <b>${E.toFixed(3)} V</b>`]) };
    }},
    { id: 'u6l3q6', diff: 3, type: 'multi', src: 'Example 6.9', hint: 'The positive electrode (cathode) of a concentration cell is the more concentrated side. E = 0.05916 × (pH difference) for H⁺/H₂.', gen: R => {
      const p1 = R.num(0.5, 3.0, 1); const knownPos = R.rand() < 0.6; const d = R.num(0.6, 3.0, 2); const p2 = knownPos ? p1 + d : p1 - d;
      if (p2 <= 0.1) { const E = 0.180; return { prompt: 'A concentration cell has Cu | {Cu^2+}(0.0010 M) || {Cu^2+}(x M) | Cu at 25 °C, E = 0.180 V. Find x.', parts: [{ label: '(a)', prompt: 'which side is the cathode?', type: 'mcq', choices: ['the x M side', 'the 0.0010 M side'], answer: 0, fixed: true }, { label: '(b)', prompt: 'x (M)', type: 'num', answer: 0.001 * exp(E * 2 / RTF) }], solution: `E = (RT/2F) ln(x/0.0010) → x = 0.0010 e<sup>${sf(E * 2 / RTF, 4)}</sup> = <b>${sf(0.001 * exp(E * 2 / RTF))} M</b>. The concentrated side is the cathode.` }; }
      const E = +(d * RTF * L10).toFixed(3); const pAns = knownPos ? p1 + E / (RTF * L10) : p1 - E / (RTF * L10);
      return { prompt: `Two {H^+}/{H2} half-cells (Pt, {H2} at 1 bar) are joined at 25 °C. One has pH ${p1.toFixed(1)}; the other's pH is unknown. The voltage is ${E.toFixed(3)} V and the electrode in the <b>${knownPos ? 'known' : 'unknown'}</b> half-cell is positive.`,
        parts: [{ label: '(a)', prompt: 'the unknown [H⁺] is', type: 'mcq', choices: ['less than the known [H⁺]', 'greater than the known [H⁺]'], answer: knownPos ? 0 : 1, fixed: true }, { label: '(b)', prompt: 'unknown pH', type: 'num', answer: pAns }],
        solution: steps([`Positive = cathode = more concentrated in {H^+}. The ${knownPos ? 'known side is the cathode, so the unknown [H⁺] is <b>less</b>' : 'unknown side is the cathode, so the unknown [H⁺] is <b>greater</b>'}.`, `E = (0.05916)(pH<sub>anode</sub> − pH<sub>cathode</sub>) (n = 2 and Q = [H⁺]<sub>an</sub>²/[H⁺]<sub>cath</sub>²)`, `ΔpH = ${E.toFixed(3)}/0.05916 = ${sf(E / (RTF * L10), 3)} → unknown pH = ${p1.toFixed(1)} ${knownPos ? '+' : '−'} ${sf(E / (RTF * L10), 3)} = <b>${sf(pAns, 3)}</b>`]) };
    }},
    { id: 'u6l3q7', diff: 2, type: 'mcq', src: 'Concept Checks 6.4–6.7', gen: R => {
      const tab = 'Using: ' + CCT.map(dataC).join('; ') + '. ';
      const kind = R.int(0, 4); let st, tr, why; let a, b;
      if (kind === 0) { do { [a, b] = R.sample(CCT, 2); } while (a.ox === b.ox || a.red === b.red || a.k.startsWith('Cu') && b.k.startsWith('Cu')); st = `When the {${a.ox}}|{${a.red}} and {${b.ox}}|{${b.red}} half-cells are combined under standard conditions, the {${a.ox}}|{${a.red}} half-cell is the anode.`; tr = a.E < b.E; why = `The anode has the lower E°: ${e3(a.E)} vs ${e3(b.E)} V.`; }
      else if (kind === 1) { const z = R.pick(CCT); st = `{${z.red}} is the best reducing agent in the table.`; tr = z === CCT[4]; why = 'The best reducing agent is the reduced form with the lowest E°: {Cu^+} (0.158 V).'; }
      else if (kind === 2) { const z = R.pick(CCT); st = `{${z.ox}} is the strongest oxidizing agent in the table.`; tr = z === CCT[0]; why = 'The strongest oxidizing agent is the oxidized form with the highest E°: {Au^+} (1.680 V).'; }
      else if (kind === 3) { const h = R.rand() < 0.5; st = h ? 'E° for {Hg^2+} + ' + EL + ' → ½{Hg2^2+} is 0.4525 V.' : 'E° for 2{Au^+} + 2' + EL + ' → 2Au(s) is 3.360 V.'; tr = false; why = 'Multiplying or dividing a half-reaction does not change E° (it is intensive).'; }
      else { [a, b] = R.sample([CCT[0], CCT[2], CCT[3]], 2); const c = cellRxn(a, b); const fwd = R.rand() < 0.5; st = `Under standard conditions, ${fwd ? c.str : c.rev} proceeds spontaneously in the forward direction.`; tr = (fwd ? c.E : -c.E) > 0; why = `E°<sub>cell</sub> as written = ${v3(fwd ? c.E : -c.E)} V.`; }
      return { prompt: tab + '<br><b>True or false?</b> ' + st, choices: ['True', 'False'], answer: tr ? 0 : 1, fixed: true, solution: `<b>${tr ? 'True' : 'False'}</b>. ${why}` };
    }},
    { id: 'u6l3q8', diff: 3, type: 'num', src: 'Nernst with pH', hint: 'M + 2H⁺ → M²⁺ + H₂: Q = [M²⁺]·P<sub>H2</sub>/[H⁺]². Put [H⁺] = 10<sup>−pH</sup>.', gen: R => {
      const an = CP[R.pick(['Zn', 'Fe', 'Mg', 'Al'])]; const cat = CP.H2; const c = cellRxn(cat, an); const cM = R.sig(0.01, 1.5, 2), P = R.pick([1.00, 1.00, 0.50, 2.00, 0.80]);
      const findPH = R.rand() < 0.5; const pH = R.num(0.5, an.k === 'Fe' ? 4.5 : 6, 2);
      const conc = { [an.ox]: cM, 'H^+': 10 ** -pH, H2: P }; const Eexact = nernst(c.E, c.n, c.Qf(conc)); const E = +Eexact.toFixed(3);
      const pHsolve = root(x => nernst(c.E, c.n, c.Qf({ [an.ox]: cM, 'H^+': 10 ** -x, H2: P })) - E, -2, 16);
      return { prompt: findPH ? `The cell${RXN(notation(an, cat, { [an.ox]: cM }))}with P<sub>H2</sub> = ${P.toFixed(2)} bar has E<sub>cell</sub> = ${E.toFixed(3)} V at 25 °C. What is the pH in the cathode compartment?${HALF(an)}` : `Calculate E<sub>cell</sub> at 25 °C for the cell${RXN(notation(an, cat, { [an.ox]: cM }))}with P<sub>H2</sub> = ${P.toFixed(2)} bar and pH = ${pH.toFixed(2)} in the cathode compartment.${HALF(an)}`,
        answer: findPH ? pHsolve : Eexact, unit: findPH ? '' : 'V', tol: findPH ? 0.02 : 0.005, atol: findPH ? 0.03 : 0.002,
        solution: steps([`${c.str}, n = ${c.n}, E° = 0 − (${e3(an.E)}) = ${c.E.toFixed(3)} V`, `Q = ${c.Qexpr}`, findPH ? `${E.toFixed(3)} = ${c.E.toFixed(3)} − (0.025693/${c.n}) ln Q → ln Q = ${sf((c.E - E) * c.n / RTF, 4)} → [{H^+}] = ${sf(10 ** -pHsolve, 3)} M → pH = <b>${sf(pHsolve, 3)}</b>` : `[{H^+}] = 10<sup>−${pH.toFixed(2)}</sup> = ${sf(10 ** -pH, 3)} M → Q = ${sf(c.Qf(conc), 4)} → E = <b>${Eexact.toFixed(3)} V</b>. Less acid (higher pH) means a lower voltage.`]) };
    }},
    { id: 'u6l3q9', diff: 3, type: 'multi', src: 'PP 19.38', prompt: `Use the Nernst equation at 25 °C to find E<sub>cell</sub> for each cell.${RXLIST([['(a)', 'Mn(s) | {Mn^2+}(0.40 M) || {Cr^3+}(0.35 M), {Cr^2+}(0.25 M) | Pt(s)'], ['(b)', 'Mg(s) | {Mg^2+}(0.016 M) || [Al(OH)<sub>4</sub>]<sup>−</sup>(0.25 M), {OH^-}(0.042 M) | Al(s)']], ['', 'Cell'])}${HALFT([[`{Mn^2+} + 2${EL} → Mn`, '−1.18'], [`{Cr^3+} + ${EL} → {Cr^2+}`, '−0.424'], [`{Mg^2+} + 2${EL} → Mg`, '−2.356'], [`[Al(OH)<sub>4</sub>]<sup>−</sup> + 3${EL} → Al + 4{OH^-}`, '−2.310']])}`,
      parts: [{ label: '(a)', prompt: 'E<sub>cell</sub> (V)', type: 'num', answer: nernst(-0.424 + 1.18, 2, 0.40 * 0.25 ** 2 / 0.35 ** 2), tol: 0.005 }, { label: '(b)', prompt: 'E<sub>cell</sub> (V)', type: 'num', answer: nernst(-2.310 + 2.356, 6, 0.016 ** 3 * 0.042 ** 8 / 0.25 ** 2), tol: 0.01 }],
      solution: `(a) Mn + 2{Cr^3+} → {Mn^2+} + 2{Cr^2+}, n = 2, E° = −0.424 + 1.18 = 0.756 V. Q = (0.40)(0.25)²/(0.35)² = 0.204. E = 0.756 − (0.025693/2) ln 0.204 = <b>${nernst(0.756, 2, 0.40 * 0.25 ** 2 / 0.35 ** 2).toFixed(3)} V</b>.<br>(b) 3Mg + 2[Al(OH)<sub>4</sub>]<sup>−</sup> → 3{Mg^2+} + 2Al + 8{OH^-}, n = 6, E° = −2.310 + 2.356 = 0.046 V. Q = (0.016)³(0.042)⁸/(0.25)² = ${sf(0.016 ** 3 * 0.042 ** 8 / 0.0625, 3)}. E = 0.046 − (0.025693/6) ln Q = <b>${nernst(0.046, 6, 0.016 ** 3 * 0.042 ** 8 / 0.0625).toFixed(3)} V</b>. {OH^-} is a product, so it goes in the numerator with exponent 8.` },
    { id: 'u6l3q10', diff: 2, type: 'mcq', src: 'PP 19.24', gen: R => {
      const [cat, an] = pickCells(R, ['Cl2', 'Br2', 'Ag', 'Fe3', 'I2', 'Cu', 'Pb', 'Sn', 'Fe', 'Zn', 'Al', 'Mg', 'H2']); const c = cellRxn(cat, an);
      const good = notation(an, cat); const swapped = notation(cat, an); const single = good.replace(' || ', ' | ');
      const noPt = good.replace(/Pt\(s\) \| /, '').replace(/ \| Pt\(s\)/, '');
      const [gl, gr] = good.split(' || '); const back = gl.split(' | ').reverse().join(' | ') + ' || ' + gr;
      const choices = [...new Set([good, swapped, single, (cat.pt || an.pt) ? noPt : back, back])].slice(0, 4);
      return { prompt: `Which cell diagram describes a voltaic cell whose reaction is ${c.str}?`, choices, answer: 0,
        solution: `Anode (oxidation of ${an.k === 'H2' ? '{H2}' : `{${an.red}}`}) on the left, salt bridge ||, cathode on the right; couples with no solid conductor need Pt. <b>${good}</b>. ${Ec} = ${e3(cat.E)} − (${e3(an.E)}) = ${c.E.toFixed(3)} V.` };
    }},
    { id: 'u6l3q11', diff: 3, type: 'multi', src: 'Example 6.7', hint: 'Both electrodes dissolve: Pb and PbO₂ each go to Pb²⁺ with 2 e⁻ per formula unit.', gen: R => {
      const I = R.sig(0.5, 5, 2), min = R.int(10, 90); const ne = I * min * 60 / F; const mass = ne / 2 * (AM.Pb + mm('PbO2'));
      return { prompt: `A cell has a Pb(s) electrode in {Pb^2+}(aq) and a {PbO2}(s) electrode in {Pb^2+}/{H^+}(aq), initially at standard conditions.${HALFT([[`{PbO2}(s) + 4{H^+}(aq) + 2${EL} → {Pb^2+}(aq) + 2{H2O}(l)`, '1.455'], [`{Pb^2+}(aq) + 2${EL} → Pb(s)`, '−0.125']])}A current of ${I} A flows for ${min} min.`,
        parts: [{ label: '(a)', prompt: 'initial E<sub>cell</sub> (V)', type: 'num', answer: 1.580 }, { label: '(b)', prompt: 'total mass of electrode material that dissolves (g)', type: 'num', answer: mass }],
        solution: `(a) Pb + {PbO2} + 4{H^+} → 2{Pb^2+} + 2{H2O}: ${Ec} = 1.455 − (−0.125) = <b>1.580 V</b>. (b) n<sub>e</sub> = ${I} × ${min * 60}/96485 = ${sf(ne, 4)} mol → ${sf(ne / 2, 4)} mol of <i>each</i> electrode dissolves: ${sf(ne / 2, 4)} × (207.2 + ${sf(mm('PbO2'), 4)}) = <b>${sf(mass)} g</b>.` };
    }},
    { id: 'u6l3q12', diff: 2, type: 'multi', src: 'PP 19.21', prompt: `Calculate E°<sub>cell</sub> for each reaction and decide whether it is spontaneous. Data (Appendix D):${HALFT([[`{F2} + 2${EL} → 2{F^-}`, '2.866'], [`{Ba^2+} + 2${EL} → Ba`, '−2.912'], [`{Cu^2+} + 2${EL} → Cu`, '0.340'], [`{Fe^2+} + 2${EL} → Fe`, '−0.440'], [`{Fe^3+} + ${EL} → {Fe^2+}`, '0.771'], [`2{HgCl2} + 2${EL} → {Hg2Cl2} + 2{Cl^-}`, '0.63'], [`{Hg2Cl2} + 2${EL} → 2Hg + 2{Cl^-}`, '0.2676']])}`,
      parts: [{ label: '(a)', prompt: '{H2}(g) + {F2}(g) → 2{H^+} + 2{F^-}: E°<sub>cell</sub> (V)', type: 'num', answer: 2.866 }, { label: '(b)', prompt: 'Cu(s) + {Ba^2+} → {Cu^2+} + Ba(s): E°<sub>cell</sub> (V)', type: 'num', answer: -3.252 },
        { label: '(c)', prompt: '3{Fe^2+} → Fe(s) + 2{Fe^3+}: E°<sub>cell</sub> (V)', type: 'num', answer: -1.211 }, { label: '(d)', prompt: 'Hg(l) + {HgCl2}(aq) → {Hg2Cl2}(s): E°<sub>cell</sub> (V)', type: 'num', answer: 0.3624, tol: 0.03 }],
      solution: 'E°<sub>cell</sub> = E°(species reduced) − E°(species oxidized). (a) 2.866 − 0 = <b>+2.866 V</b>, spontaneous. (b) −2.912 − 0.340 = <b>−3.252 V</b>, not spontaneous. (c) {Fe^2+} is both reduced (to Fe) and oxidized (to {Fe^3+}): −0.440 − 0.771 = <b>−1.211 V</b>, not spontaneous. (d) {HgCl2} reduced to {Hg2Cl2} (0.63), Hg oxidized to {Hg2Cl2} (0.2676): <b>+0.36 V</b>, spontaneous. Only (a) and (d) occur.' },
    { id: 'u6l3q13', diff: 2, type: 'multi', src: 'PP 19.11', prompt: `Standard states. Use Table 6.1 data, plus:${HALFT([[`{NO3^-} + 4{H^+} + 3${EL} → NO + 2{H2O}`, '0.956'], [`{O3} + {H2O} + 2${EL} → {O2} + 2{OH^-} (basic)`, '1.246'], [`{OCl^-} + {H2O} + 2${EL} → {Cl^-} + 2{OH^-} (basic)`, '0.890']])}Is each reaction spontaneous in the forward direction?`,
      parts: [['(a)', 'Sn(s) + {Pb^2+} → {Sn^2+} + Pb(s)', 0], ['(b)', '{Cu^2+} + 2{I^-} → Cu(s) + {I2}(s)', 1], ['(c)', '4{NO3^-} + 4{H^+} → 3{O2}(g) + 4NO(g) + 2{H2O}', 1], ['(d)', '{O3}(g) + {Cl^-} → {OCl^-} + {O2}(g) (basic)', 0]].map(([label, prompt, answer]) => ({ label, prompt, type: 'mcq', choices: ['yes', 'no'], answer, fixed: true })),
      solution: '(a) −0.125 − (−0.137) = +0.012 V: <b>yes</b> (barely). (b) 0.340 − 0.535 = −0.195 V: <b>no</b>. (c) 0.956 − 1.229 = −0.273 V: <b>no</b>. (d) 1.246 − 0.890 = +0.356 V: <b>yes</b>.' },
  ],
};

/* ====================================================================== 6.4 */
const DEAD = [['Sn', 'Pb'], ['Co', 'Ni'], ['Fe', 'Cd']];
CP.Cd = C('Cd', 'Cd^2+', 'Cd', 2, -0.403, 1, 1, 'aq', 's', false, true);
/** extent ξ (mol, + = forward as written) for A(s) + C²⁺ → A²⁺ + C(s) reaching (nA+ξ)/VA ÷ (nC−ξ)/VC = K */
const deadCell = (cA, VA, cC, VC, K) => { const nA = cA * VA, nC = cC * VC; return root(x => (nA + x) / VA - K * (nC - x) / VC, -nA, nC); };
const L4 = {
  id: 'u6l4', title: '6.4 Nernst at equilibrium & electrolytic cells',
  outcomes: ['Explain why E<sub>cell</sub> falls as a cell runs, reaching 0 at equilibrium', 'Find K from E°<sub>cell</sub>, and decide whether a reaction goes to completion', 'Find the concentrations in a "dead" cell (equilibrium ICE in each compartment)', 'Contrast galvanic and electrolytic cells; do electrolysis calculations'],
  notes: `
${EX('Concept Check 6.8', 'Based on the Nernst equation, as a galvanic cell runs in its spontaneous direction, does E<sub>cell</sub> increase or decrease?',
  'Products build up and reactants are used, so Q increases, ln Q increases and E<sub>cell</sub> = E°<sub>cell</sub> − (RT/nF) ln Q <b>decreases</b>. It reaches 0 when Q = K: the battery is "dead" (at equilibrium).')}
<h2>The Nernst equation at equilibrium</h2>
${EQ('0 = E°<sub>cell</sub> − [[RT || nF]] ln K &nbsp;&nbsp;⇒&nbsp;&nbsp; K = exp([[nFE°_(cell) || RT]]) &nbsp;&nbsp; (at 25 °C: log K = [[nE°_(cell) || 0.05916]])', [["K", "equilibrium constant of the cell reaction"], ["n", "electrons per reaction as written"]])}
<p>Even a small E° gives a big K: at 25 °C each 0.059 V (per electron) is a factor of 10. A galvanic cell is a way to <b>measure</b> equilibrium constants.</p>
${EX('Example 6.10', 'Should the displacement of {Cu^2+} from aqueous solution by Al(s) go to completion at 25 °C?',
  `2Al + 3{Cu^2+} → 2{Al^3+} + 3Cu, n = 6. E° = 0.340 − (−1.676) = 2.016 V. log K = 6 × 2.016/0.05916 = ${sf(6 * 2.016 / (RTF * L10), 4)} → K ≈ 10<sup>${Math.round(6 * 2.016 / (RTF * L10))}</sup>. K ≫ 10<sup>10</sup>: <b>yes, it goes to completion</b>.`)}
${EX('Example 6.11 (dead cell with unequal volumes, hard)', 'Compartment 1: Co electrode in 1 L of 0.1 m {Co^2+}. Compartment 2: Ni electrode in 4 L of 1.0 m {Ni^2+}. {Co^2+}/Co: −0.277 V; {Ni^2+}/Ni: −0.250 V. Equilibrium [{Co^2+}] at 25 °C?',
  (() => { const K = exp(2 * 0.027 / RTF); const x = deadCell(0.1, 1, 1.0, 4, K); return steps([`Co (lower E°) is the anode: Co + {Ni^2+} → {Co^2+} + Ni, n = 2, E° = −0.250 − (−0.277) = 0.027 V.`, `K = exp(2 × 0.027/0.025693) = ${sf(K, 3)}.`, `Work in <b>moles</b> because the volumes differ: let ξ mol react. [{Co^2+}] = (0.1 + ξ)/1, [{Ni^2+}] = (4.0 − ξ)/4.`, `[[ (0.1 + ξ)/1 || (4.0 − ξ)/4 ]] = ${sf(K, 3)} → ξ = ${sf(x, 3)} mol → [{Co^2+}] = <b>${sf(0.1 + x, 3)} M</b> (and [{Ni^2+}] = ${sf((4 - x) / 4, 3)} M).`]); })())}
${TRAP('When the compartments have different volumes, ξ (moles) is the same in both, but the <b>concentration</b> changes are ξ/V<sub>1</sub> and ξ/V<sub>2</sub>. Writing "+x" and "−x" in M for both sides is only right if the volumes are equal.', 'Unequal volumes')}
${EX('Practice 6.5', 'Sn(s) | {Sn^2+}(0.075 M) || {Pb^2+}(0.600 M) | Pb(s), equal volumes, 298 K. {Sn^2+}/Sn −0.137 V; {Pb^2+}/Pb −0.125 V. Concentrations when the cell is dead?',
  (() => { const K = exp(2 * 0.012 / RTF); const x = deadCell(0.075, 1, 0.600, 1, K); return `Sn + {Pb^2+} → {Sn^2+} + Pb, n = 2, E° = 0.012 V, K = exp(2 × 0.012/0.025693) = ${sf(K, 3)}. Q<sub>0</sub> = 0.075/0.600 = 0.125 &lt; K, so it runs forward. (0.075 + x)/(0.600 − x) = ${sf(K, 3)} → x = ${sf(x, 3)} → [{Pb^2+}] = <b>${sf(0.6 - x, 2)} M</b>, [{Sn^2+}] = <b>${sf(0.075 + x, 3)} M</b>.`; })())}
${CHECK('u6l4q2')}
<h2>Galvanic vs. electrolytic cells</h2>
<table><tr><th></th><th>Galvanic (voltaic)</th><th>Electrolytic</th></tr>
<tr><td>Reaction</td><td>spontaneous (E<sub>cell</sub> &gt; 0)</td><td>non-spontaneous, driven by an external power source</td></tr>
<tr><td>Energy</td><td>chemical → electrical</td><td>electrical → chemical</td></tr>
<tr><td>Anode</td><td><b>oxidation</b>, negative (−): electrons are <i>freed</i> by oxidation</td><td><b>oxidation</b>, positive (+): electrons are <i>withdrawn</i> by the source</td></tr>
<tr><td>Cathode</td><td><b>reduction</b>, positive (+): electrons are <i>removed</i> by reduction</td><td><b>reduction</b>, negative (−): electrons are <i>forced onto</i> it</td></tr></table>
${KEY('Oxidation is <b>always</b> at the anode and reduction <b>always</b> at the cathode. Only the <b>signs</b> swap between galvanic and electrolytic cells. To drive the non-spontaneous direction the applied voltage must exceed |E<sub>cell</sub>| of the spontaneous reaction (in practice more, because of overpotential).', 'What changes and what doesn\'t')}
<p>Applications: recharging car and Li-ion batteries, electrorefining copper, electroplating, and electrosynthesis (Al, {Cl2}, NaOH). Faraday's law from Lesson 6.2 applies unchanged.</p>
${EX('Example 6.12', 'Electrolysis of an alkaline earth metal chloride at 5.0 A for 748 s deposits 0.471 g of metal at the cathode. Which chloride?',
  `n<sub>e</sub> = 5.0 × 748/96485 = 0.03876 mol. Group 2: {M^2+} + 2${EL} → M, so n<sub>M</sub> = 0.01938 mol. M = 0.471/0.01938 = <b>24.3 g/mol → Mg, so {MgCl2}</b>.`)}
${CHECK('u6l4q5')}
${EX('Running a cell down (Faraday + Nernst, hard)', 'A Daniell cell (Zn | {Zn^2+} 1.00 M, 0.500 L || {Cu^2+} 1.00 M, 0.500 L | Cu) delivers 2.00 A for 10.0 h. New concentrations and E<sub>cell</sub>?',
  (() => { const ne = 2 * 36000 / F, d = ne / 2; const zn = 1 + d / 0.5, cu = 1 - d / 0.5; return steps([`n<sub>e</sub> = 2.00 × 36000/96485 = ${sf(ne, 4)} mol → ${sf(d, 4)} mol Zn dissolves and ${sf(d, 4)} mol Cu deposits.`, `[{Zn^2+}] = 1.00 + ${sf(d, 4)}/0.500 = ${sf(zn, 3)} M; [{Cu^2+}] = 1.00 − ${sf(d, 4)}/0.500 = ${sf(cu, 3)} M.`, `E = 1.103 − (0.025693/2) ln(${sf(zn, 3)}/${sf(cu, 3)}) = <b>${nernst(1.103, 2, zn / cu).toFixed(3)} V</b>. The voltage hardly moves until one ion is nearly used up: that is why batteries "die" suddenly.`]); })())}
${CHECK('u6l4q9')}
`,
  questions: [
    { id: 'u6l4q1', diff: 2, type: 'num', src: 'Example 6.10', hint: 'K = exp(nFE°/RT). Use the n of the balanced overall reaction.', gen: R => {
      const [cat, an] = pickCells(R, ALLC.filter(k => k !== 'H2').concat(['Ni', 'Co']), 0.01); const c = cellRxn(cat, an); const lk = c.n * c.E / (RTF * L10); const big = lk > 6;
      return { prompt: `${RXN(c.str, 'at 25 °C')}${HALF(cat, an)}What is ${big ? '<b>log<sub>10</sub> K</b>' : 'the equilibrium constant K'}?`, answer: big ? lk : 10 ** lk, tol: big ? 0.02 : 0.03,
        solution: `n = ${c.n}, ${Ec} = ${c.E.toFixed(3)} V. ln K = nFE°/RT = ${c.n} × ${c.E.toFixed(3)}/0.025693 = ${sf(c.n * c.E / RTF, 4)}; ${big ? `log K = ${sf(c.n * c.E / RTF, 4)}/2.3026 = <b>${sf(lk)}</b> (K ≈ 10<sup>${Math.round(lk)}</sup>: essentially complete)` : `K = e<sup>${sf(c.n * c.E / RTF, 4)}</sup> = <b>${sf(10 ** lk)}</b>`}.` };
    }},
    { id: 'u6l4q2', diff: 3, type: 'num', src: 'Practice 6.5 / Example 6.11', unit: 'M', hint: 'K = exp(2FΔE°/RT). Let ξ mol react; each concentration changes by ξ/V of its own compartment. Check Q vs K for the direction.', gen: R => {
      const [a, b] = R.pick(DEAD); const an = CP[a], cat = CP[b]; const dE = +(cat.E - an.E).toFixed(3); const K = exp(2 * dE / RTF);
      const cA = R.sig(0.02, 1.0, 2), cC = R.sig(0.02, 1.0, 2); const eqV = R.rand() < 0.6; const VA = eqV ? 1 : R.pick([0.5, 1, 2]), VC = eqV ? VA : R.pick([1, 2, 4].filter(v => v !== VA));
      const x = deadCell(cA, VA, cC, VC, K); const askA = R.rand() < 0.5; const ans = askA ? cA + x / VA : cC - x / VC; const Q0 = cA / cC;
      return { prompt: `${RXN(`${an.red}(s) | {${an.ox}}(${cA} M${eqV ? '' : ', ' + VA + ' L'}) || {${cat.ox}}(${cC} M${eqV ? '' : ', ' + VC + ' L'}) | ${cat.red}(s)`, `at 25 °C${eqV ? ', equal volumes' : ''}`)}${HALF(an, cat)}What is [{${askA ? an.ox : cat.ox}}] when the cell is dead?`, answer: ans,
        solution: steps([`${an.red} + {${cat.ox}} → {${an.ox}} + ${cat.red}, n = 2, E° = ${dE.toFixed(3)} V → K = exp(2 × ${dE.toFixed(3)}/0.025693) = ${sf(K, 4)}`, `Q<sub>0</sub> = ${cA}/${cC} = ${sf(Q0, 3)} ${Q0 < K ? '&lt; K: runs forward as written' : '&gt; K: runs in <b>reverse</b> (the "anode" as written actually gains mass)'}`,
          `${eqV ? `(${cA} + x)/(${cC} − x) = ${sf(K, 4)} → x = ${sf(x, 4)} M` : `Moles: (${sf(cA * VA, 3)} + ξ)/${VA} ÷ (${sf(cC * VC, 3)} − ξ)/${VC} = ${sf(K, 4)} → ξ = ${sf(x, 4)} mol`}`, `[{${an.ox}}] = ${sf(cA + x / VA, 3)} M, [{${cat.ox}}] = ${sf(cC - x / VC, 3)} M → answer <b>${sf(ans)} M</b>`]) };
    }},
    { id: 'u6l4q3', diff: 2, type: 'mcq', src: 'Concept Check 6.8 / galvanic vs electrolytic', gen: R => {
      const POOL = [
        ['As a galvanic cell discharges, E<sub>cell</sub>:', ['decreases, reaching 0 when Q = K', 'increases until Q = K', 'stays at E°<sub>cell</sub> until the reactants run out', 'decreases to −E°<sub>cell</sub>'], 'Q grows as products form, so E = E° − (RT/nF) ln Q falls; at equilibrium Q = K and E = 0.'],
        ['In an electrolytic cell, the anode is:', ['positive, and oxidation occurs there', 'negative, and oxidation occurs there', 'positive, and reduction occurs there', 'negative, and reduction occurs there'], 'Oxidation is always at the anode; in an electrolytic cell the power source withdraws electrons from it, so it is (+).'],
        ['A cell has E°<sub>cell</sub> = 0. Then K is:', ['1', '0', 'infinite', 'impossible to tell without n'], 'K = exp(nFE°/RT) = e<sup>0</sup> = 1 whatever n is.'],
        ['When a cell is "dead", which statement is true?', ['Q = K and E<sub>cell</sub> = 0', 'All reactants have been used up', 'E<sub>cell</sub> = E°<sub>cell</sub>', 'Q = 1'], 'Dead = equilibrium: E = 0, Q = K. Reactants are usually still present.'],
        ['Which is true of BOTH galvanic and electrolytic cells?', ['Reduction occurs at the cathode', 'The anode is negative', 'The reaction is spontaneous', 'Electrical energy is converted into chemical energy'], 'An Ox, Red Cat holds for every electrochemical cell; the signs and the spontaneity differ.'],
        ['Doubling all the coefficients of a cell reaction (and so doubling n) changes K by:', ['squaring it (E° is unchanged, n doubles)', 'doubling it', 'nothing', 'halving it'], 'K = exp(nFE°/RT): E° stays the same, n doubles, so K becomes K² (same rule as Unit 5).'],
      ];
      const q = R.pick(POOL); return { prompt: q[0], choices: q[1], answer: 0, solution: q[2] };
    }},
    { id: 'u6l4q4', diff: 2, type: 'num', src: 'E° from K', unit: 'V', atol: 0.002, gen: R => {
      const n = R.pick([1, 2, 2, 3, 4, 6]); const K = R.sig(1.5, 9.9, 2) * 10 ** R.int(-8, 30); const E = RTF / n * ln(K);
      return { prompt: `A redox reaction that transfers ${n} electron${n > 1 ? 's' : ''} has K = ${sf(K, 2)} at 25 °C. What is E°<sub>cell</sub>?`, answer: E,
        solution: `E° = (RT/nF) ln K = (0.025693/${n}) × ln(${sf(K, 2)}) = (0.025693/${n}) × ${sf(ln(K), 4)} = <b>${E.toFixed(3)} V</b>${K < 1 ? ' (K &lt; 1 → negative E°: not spontaneous at standard conditions)' : ''}.` };
    }},
    { id: 'u6l4q5', diff: 3, type: 'mcq', src: 'Example 6.12', hint: 'n<sub>e</sub> = It/F; divide by the ion charge to get moles of metal; then M = mass/moles.', gen: R => {
      const g = R.rand() < 0.65 ? [['Be', 9.012], ['Mg', 24.305], ['Ca', 40.078], ['Sr', 87.62], ['Ba', 137.327]] : [['Li', 6.941], ['Na', 22.990], ['K', 39.098], ['Rb', 85.468], ['Cs', 132.905]];
      const z = g[0][0] === 'Be' ? 2 : 1; const met = R.pick(g); const I = R.sig(1, 8, 2), t = R.int(300, 1500); const m = +(I * t / F / z * met[1]).toPrecision(3); const M_ = m / (I * t / F / z);
      return { prompt: `Electrolysis of a molten ${z === 2 ? 'alkaline earth (group 2)' : 'alkali (group 1)'} metal chloride at ${I} A for ${t} s deposits ${m} g of metal at the cathode. Which chloride was electrolysed?`, choices: g.map(([s]) => `{${s}${z === 2 ? 'Cl2' : 'Cl'}}`), answer: g.indexOf(met), fixed: true,
        solution: `n<sub>e</sub> = ${I} × ${t}/96485 = ${sf(I * t / F, 4)} mol; {M${z === 2 ? '^2+' : '^+'}} + ${z}${EL} → M: n<sub>M</sub> = ${sf(I * t / F / z, 4)} mol. M = ${m}/${sf(I * t / F / z, 4)} = ${sf(M_, 3)} g/mol → <b>${met[0]}</b>, so <b>{${met[0]}${z === 2 ? 'Cl2' : 'Cl'}}</b>.` };
    }},
    { id: 'u6l4q6', diff: 3, type: 'multi', src: 'Electrolysis of molten salts', hint: '{Cl2} is diatomic: 2 e⁻ per {Cl2}. Apply the efficiency to the metal (charge used = η × charge supplied).', gen: R => {
      const s = R.pick([['NaCl', 'Na', 1], ['MgCl2', 'Mg', 2], ['CaCl2', 'Ca', 2], ['AlCl3', 'Al', 3], ['LiCl', 'Li', 1], ['KCl', 'K', 1]]); const I = R.sig(2, 25, 3), min = R.int(20, 240), eta = R.int(80, 98), Tc = R.pick([25, 0, 20, 30]), P = R.pick([1.00, 1.00, 0.950, 1.10]);
      const ne = I * min * 60 / F * eta / 100; const m = ne / s[2] * AM[s[1]]; const V = ne / 2 * RJ / 100 * (Tc + 273.15) / P;
      return { prompt: `Molten {${s[0]}} is electrolysed with inert electrodes at ${I} A for ${min} min. The current efficiency is ${eta}% for both electrodes.`,
        parts: [{ label: '(a)', prompt: `mass of ${s[1]} at the cathode (g)`, type: 'num', answer: m }, { label: '(b)', prompt: `volume of {Cl2} at the anode at ${Tc} °C and ${P.toFixed(2)} bar (L)`, type: 'num', answer: V }],
        solution: steps([`Charge used = ${eta / 100} × ${I} × ${min * 60} = ${sf(ne * F, 4)} C → n<sub>e</sub> = ${sf(ne, 4)} mol`, `Cathode: {${s[1]}${chg(s[2])}} + ${s[2]}${EL} → ${s[1]}: ${sf(ne / s[2], 4)} mol × ${AM[s[1]]} = <b>${sf(m)} g</b>`, `Anode: 2{Cl^-} → {Cl2} + 2${EL}: ${sf(ne / 2, 4)} mol; V = nRT/P = ${sf(ne / 2, 4)} × 0.08314 × ${(Tc + 273.15).toFixed(2)}/${P.toFixed(2)} = <b>${sf(V)} L</b>`]) };
    }},
    { id: 'u6l4q7', diff: 3, type: 'num', src: 'Example 6.10 (how complete?)', unit: 'M', hint: 'Assume it goes essentially to completion to get the product ion concentration, then use K to find the tiny amount left.', gen: R => {
      for (;;) {
        const [cat, an] = pickCells(R, METALS, 0.2); const c = cellRxn(cat, an); const lnK = c.n * c.E / RTF; if (lnK > 140) continue;
        const c0 = R.sig(0.05, 1.0, 2); const a = c.a, b = c.b; const P = c0 * b / a; const left = (P ** b / exp(lnK)) ** (1 / a);
        return { prompt: `Excess ${an.red}(s) is added to a ${c0} M solution of {${cat.ox}} at 25 °C.${HALF(cat, an)}What is [{${cat.ox}}] at equilibrium? Use RT/F = 0.025693 V.`, answer: left, tol: 0.05,
          solution: steps([`${c.str}, n = ${c.n}, E° = ${c.E.toFixed(3)} V → ln K = ${sf(lnK, 4)} (K = ${sf(exp(lnK), 3)})`, `K is huge, so the reaction is essentially complete: [{${an.ox}}] ≈ ${c0} × ${b}/${a} = ${sf(P, 4)} M`, `K = ${c.Qexpr} → [{${cat.ox}}] = (${sf(P, 4)}${b === 1 ? '' : '^' + b}/K)^(1/${a}) = <b>${sf(left)} M</b>. Yes: complete for all practical purposes.`]) };
      }
    }},
    { id: 'u6l4q8', diff: 2, type: 'num', src: 'Minimum electrolysis voltage', unit: 'V', gen: R => {
      const m = CP[R.pick(['Zn', 'Cu', 'Pb', 'Sn', 'Fe', 'Ni', 'Co'])], x = CP[R.pick(['Cl2', 'Br2', 'I2'])]; const salt = `${m.k}${x.k === 'Cl2' ? 'Cl2' : x.k === 'Br2' ? 'Br2' : 'I2'}`; const Emin = x.E - m.E;
      return { prompt: `An aqueous 1 M {${salt}} solution is electrolysed with inert electrodes, depositing ${m.red} at the cathode and forming {${x.ox}} at the anode (standard conditions). What minimum applied voltage is needed? (${dataC(m)}; ${dataC(x)})`, answer: Emin,
        solution: `The spontaneous reaction is ${m.red} + {${x.ox}} → {${m.ox}} + 2{${x.red}}, E° = ${e3(x.E)} − (${e3(m.E)}) = ${Emin.toFixed(3)} V. Electrolysis drives the reverse (E<sub>cell</sub> = −${Emin.toFixed(3)} V), so the source must supply at least <b>${Emin.toFixed(3)} V</b> (more in practice: overpotential and resistance).` };
    }},
    { id: 'u6l4q9', diff: 3, type: 'multi', src: 'Faraday + Nernst', hint: 'n<sub>e</sub> = It/F. The anode ion gains n<sub>e</sub>/z<sub>anode</sub> mol, the cathode ion loses n<sub>e</sub>/z<sub>cathode</sub> mol; divide by each volume. Then Nernst.', gen: R => {
      for (;;) {
        const [cat, an] = pickCells(R, ['Ag', 'Cu', 'Pb', 'Sn', 'Ni', 'Fe', 'Zn', 'Mg'], 0.1); const c = cellRxn(cat, an);
        const c1 = R.sig(0.05, 1.0, 2), c2 = R.sig(0.5, 1.5, 2), V = R.pick([0.250, 0.500, 1.00]), I = R.sig(0.5, 3, 2), h = R.sig(1, 12, 2); const ne = I * h * 3600 / F;
        const A = c1 + ne / an.n / V, Cc = c2 - ne / cat.n / V; if (Cc < 0.1 * c2) continue; const E = nernst(c.E, c.n, c.Qf({ [an.ox]: A, [cat.ox]: Cc }));
        return { prompt: `The cell${RXN(notation(an, cat, { [an.ox]: c1, [cat.ox]: c2 }), `each compartment ${V.toFixed(3)} L`)}${HALF(an, cat)}delivers ${I} A for ${h} h at 25 °C.`,
          parts: [{ label: '(a)', prompt: `new [{${an.ox}}] (M)`, type: 'num', answer: A }, { label: '(b)', prompt: `new [{${cat.ox}}] (M)`, type: 'num', answer: Cc }, { label: '(c)', prompt: 'new E<sub>cell</sub> (V)', type: 'num', answer: E, tol: 0.005 }],
          solution: steps([`n<sub>e</sub> = ${I} × ${sf(h * 3600, 4)}/96485 = ${sf(ne, 4)} mol`, `Anode: +${sf(ne / an.n, 4)} mol {${an.ox}} → [{${an.ox}}] = ${c1} + ${sf(ne / an.n, 4)}/${V} = <b>${sf(A)} M</b>`, `Cathode: −${sf(ne / cat.n, 4)} mol {${cat.ox}} → [{${cat.ox}}] = ${c2} − ${sf(ne / cat.n, 4)}/${V} = <b>${sf(Cc)} M</b>`, `${c.str}, n = ${c.n}: E = ${c.E.toFixed(3)} − (0.025693/${c.n}) ln(${sf(c.Qf({ [an.ox]: A, [cat.ox]: Cc }), 4)}) = <b>${E.toFixed(3)} V</b>`]) };
      }
    }},
  ],
};

addUnit({ id: 'u6', num: 6, short: 'Unit 6 · Electrochemistry', title: 'Unit 6: Equilibrium in Electrochemical Systems', isNew: true, examSize: 14,
  intro: 'Newest unit. Oxidation states and balancing redox reactions, then galvanic cells and Faraday\'s law, standard potentials and the Nernst equation, and finally K from E° and electrolysis. The two ideas that tie it together: <b>E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub></b> (never scale E°) and <b>n<sub>e</sub> = It/F</b>.',
  lessons: [L1, L2, L3, L4] });

// exposed for the content-check harness only
window.__U6 = { combine, balanced, HR, OXK, RDK, share, OSD, osCalc };
})();
