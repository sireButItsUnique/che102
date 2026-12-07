/* Unit 5 — Equilibrium in Reactive Systems (follows "Unit 5 Chemical Equilibrium Guided Notes"; Tutorial 8 P3–P4) */
'use strict';
(function () {
const M = mm; const RB = 0.08314, RA = 0.08206; // L·bar/(mol·K) is the course default (Kp in bar); L·atm only when a problem says atm
const ln = Math.log, exp = Math.exp;
const ARROW = ' ⇌ ';
/** bisection root of f on [lo, hi] (f(lo), f(hi) must differ in sign) */
const root = (f, lo, hi) => { let fl = f(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, fm = f(m); if ((fm < 0) === (fl < 0)) { lo = m; fl = fm; } else hi = m; } return (lo + hi) / 2; };
const co = c => (c === 1 ? '' : c === 0.5 ? '½' : c === 1.5 ? '³⁄₂' : c === 2.5 ? '⁵⁄₂' : c);
/** species: [coef, formula, phase] */
const side = sp => sp.map(([c, f, p]) => `${co(c)}{${f}}(${p})`).join(' + ');
const rxn = (l, r) => side(l) + ARROW + side(r);
const term = ([c, f], br = ['[', ']']) => `${br[0]}{${f}}${br[1]}${c === 1 ? '' : '^' + c}`;
const prod = (sp, br) => sp.map(s => term(s, br)).join('') || '1';
const frac = (n, d) => d === '1' ? n : `[[ ${n} || ${d} ]]`; // spaces stop a trailing ']' merging into ']]'
const gasOnly = sp => sp.filter(s => s[2] === 'g' || s[2] === 'aq');
const dn = (l, r) => r.filter(s => s[2] === 'g').reduce((a, s) => a + s[0], 0) - l.filter(s => s[2] === 'g').reduce((a, s) => a + s[0], 0);
const sgn = x => (x > 0 ? 1 : x < 0 ? -1 : 0);

const RX = { // reactions reused by several generators
  nh3: [[[1, 'N2', 'g'], [3, 'H2', 'g']], [[2, 'NH3', 'g']]],
  so3: [[[2, 'SO2', 'g'], [1, 'O2', 'g']], [[2, 'SO3', 'g']]],
  no: [[[4, 'NH3', 'g'], [5, 'O2', 'g']], [[4, 'NO', 'g'], [6, 'H2O', 'g']]],
  fe: [[[3, 'Fe', 's'], [4, 'H2O', 'g']], [[1, 'Fe3O4', 's'], [4, 'H2', 'g']]],
  nahco3: [[[2, 'NaHCO3', 's']], [[1, 'Na2CO3', 's'], [1, 'CO2', 'g'], [1, 'H2O', 'g']]],
  cs2: [[[1, 'CH4', 'g'], [2, 'H2S', 'g']], [[1, 'CS2', 'g'], [4, 'H2', 'g']]],
  caco3: [[[1, 'CaCO3', 's']], [[1, 'CaO', 's'], [1, 'CO2', 'g']]],
  n2o4: [[[1, 'N2O4', 'g']], [[2, 'NO2', 'g']]],
  pcl5: [[[1, 'PCl5', 'g']], [[1, 'PCl3', 'g'], [1, 'Cl2', 'g']]],
  nocl: [[[2, 'NOCl', 'g']], [[2, 'NO', 'g'], [1, 'Cl2', 'g']]],
  hi: [[[1, 'H2', 'g'], [1, 'I2', 'g']], [[2, 'HI', 'g']]],
  cgas: [[[1, 'C', 's'], [1, 'CO2', 'g']], [[2, 'CO', 'g']]],
  wat: [[[2, 'H2O', 'l']], [[2, 'H2', 'g'], [1, 'O2', 'g']]],
  so2cl2: [[[1, 'SO2Cl2', 'g']], [[1, 'SO2', 'g'], [1, 'Cl2', 'g']]],
  sb2s3: [[[1, 'Sb2S3', 's'], [3, 'H2', 'g']], [[2, 'Sb', 's'], [3, 'H2S', 'g']]],
  steam: [[[1, 'C', 's'], [1, 'H2O', 'g']], [[1, 'CO', 'g'], [1, 'H2', 'g']]],
  no2: [[[2, 'NO', 'g'], [1, 'O2', 'g']], [[2, 'NO2', 'g']]],
};
/** reactions with ΔH (kJ/mol) for Le Chatelier and van 't Hoff */
const RXH = [
  ['nh3', -92.2], ['n2o4', 57.2], ['so3', -198], ['pcl5', 88], ['caco3', 178], ['fe', -150], ['cgas', 172],
  ['ref', 206, [[[1, 'CH4', 'g'], [1, 'H2O', 'g']], [[3, 'H2', 'g'], [1, 'CO', 'g']]]],
  ['meoh', -90.5, [[[1, 'CO', 'g'], [2, 'H2', 'g']], [[1, 'CH3OH', 'g']]]],
  ['coke', -221, [[[2, 'C', 's'], [1, 'O2', 'g']], [[2, 'CO', 'g']]]],
].map(([k, dH, r]) => ({ k, dH, r: r || RX[k] }));

/* ---------------- 5.1 ---------------- */
const L1 = {
  id: 'u5l1', title: '5.1 Chemical equilibrium & equilibrium constants',
  outcomes: ['Explain dynamic equilibrium and K = k<sub>f</sub>/k<sub>r</sub>', 'Write K<sub>c</sub> and K<sub>p</sub>, leaving out pure solids and liquids', 'Convert with K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> (R = 0.08314 L·bar/(mol·K))', 'Interpret the magnitude of K'],
  notes: `
<h2>Dynamic equilibrium</h2>
<p>For the elementary reaction 2{NO2}(g) ⇌ {N2O4}(g): R<sub>f</sub> = k<sub>f</sub>[{NO2}]<sup>2</sup> and R<sub>r</sub> = k<sub>r</sub>[{N2O4}]. At equilibrium the <b>rates</b> are equal (both reactions keep running), so</p>
${EQ('k<sub>f</sub>[{NO2}]<sup>2</sup> = k<sub>r</sub>[{N2O4}] &nbsp;→&nbsp; K<sub>c</sub> = [[k_(f) || k_(r)]] = [[ [{N2O4}] || [{NO2}]^2 ]]', [["k<sub>f</sub>, k<sub>r</sub>", "forward and reverse <b>rate</b> constants (lowercase k)"], ["K<sub>c</sub>", "equilibrium constant (capital K), concentrations in mol/L"]])}
<p>For a multi-step mechanism each step is at equilibrium, and multiplying them gives the overall K. For {NO2} + CO ⇌ NO + {CO2} via 2{NO2} ⇌ {NO3} + NO (slow) and {NO3} + CO ⇌ {NO2} + {CO2} (fast):</p>
${EQ('K<sub>c</sub> = [[k_(f1) || k_(r1)]] × [[k_(f2) || k_(r2)]] = [[ [NO][{NO3}] || [{NO2}]^2 ]] × [[ [{NO2}][{CO2}] || [{NO3}][CO] ]] = [[ [NO][{CO2}] || [{NO2}][CO] ]]', [["k<sub>f1</sub>, k<sub>r1</sub>", "forward / reverse rate constants of step 1 (likewise f2, r2 for step 2)"]])}
<p>The overall K always matches the <b>overall balanced equation</b>, even though the rate law depends on the mechanism. Equilibrium concentrations are constant but <b>not</b> equal to each other.</p>
${TIP('Run the same reaction many times <b>at the same temperature</b> from different starting mixtures: only K is the same every time. The equilibrium concentrations differ from run to run, and the forward and reverse rates at equilibrium differ too (they are equal to each other, but not the same between runs).', 'Which quantity is fixed?')}
<h2>The equilibrium constant K<sub>c</sub></h2>
${EQ('aA + bB ⇌ cC + dD &nbsp;&nbsp;→&nbsp;&nbsp; K<sub>c</sub> = [[ [C]^(c)[D]^(d) || [A]^(a)[B]^(b) ]]', [["a, b, c, d", "coefficients of the reaction <b>as written</b> (they become exponents)"], ["[A], [B], …", "<b>equilibrium</b> concentrations (mol/L); pure solids and liquids are left out"]])}
<ul><li>Use <b>equilibrium</b> concentrations (mol/L), with coefficients as <b>exponents</b>.</li>
<li>Written with concentrations, K<sub>c</sub> has units of (mol/L)<sup>Δn</sup>. The <b>thermodynamic K</b> uses activities (a = c/c° with c° = 1 M; a = P/P° with P° = 1 bar; a = 1 for pure solids and liquids), so <b>K is dimensionless</b>. For ideal systems it has the same <i>number</i> as K<sub>c</sub> (in mol/L) or K<sub>p</sub> (in bar).</li></ul>
${EX('Example 5.1', 'N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g). At equilibrium [{N2}] = 0.025 M, [{H2}] = 0.0013 M, [{NH3}] = 0.028 M. K<sub>c</sub>?',
  `K<sub>c</sub> = ${frac('[{NH3}]^2', '[{N2}][{H2}]^3')} = 0.028<sup>2</sup>/(0.025 × 0.0013<sup>3</sup>) = <b>1.4×10<sup>7</sup></b>. Cubing a small number makes K large: don't drop the exponent.`)}
<h2>K<sub>p</sub>, and converting between K<sub>c</sub> and K<sub>p</sub></h2>
${EQ('K<sub>p</sub> = [[P_(C)^(c) P_(D)^(d) || P_(A)^(a) P_(B)^(b)]] &nbsp;&nbsp; (equilibrium partial pressures in <b>bar</b>)', [["P<sub>A</sub>, P<sub>B</sub>, …", "equilibrium <b>partial</b> pressures in bar (not the total pressure)"]])}
<p>From PV = nRT, [i] = n/V = P<sub>i</sub>/RT. Substituting into K<sub>c</sub>:</p>
${EQ('K<sub>c</sub> = K<sub>p</sub>(RT)<sup>−Δn<sub>gas</sub></sup> &nbsp;⇔&nbsp; K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn<sub>gas</sub></sup> &nbsp;&nbsp;&nbsp; Δn<sub>gas</sub> = (mol <b>gas</b> products) − (mol <b>gas</b> reactants)', [["R", "0.08314 L·bar/(mol·K), to match K<sub>p</sub> in bar " + NB("not 8.314, and not the rate R")], ["T", "absolute temperature, in <b>K</b>"], ["Δn<sub>gas</sub>", "change in moles of <b>gas</b> only, from the coefficients"]])}
${TRAP('R = <b>0.08314 L·bar·mol<sup>−1</sup>K<sup>−1</sup></b> (K<sub>p</sub> in bar), T in <b>kelvin</b>. Only gases count in Δn. If a question says "pressures in atmospheres" (several Petrucci practice problems do), use R = 0.08206 L·atm·mol<sup>−1</sup>K<sup>−1</sup>: when Δn ≠ 0 the number you get for K<sub>p</sub> depends on the pressure unit.', 'Common slips')}
${EX('Example 5.2', '{N2O4}(g) ⇌ 2{NO2}(g), K<sub>p</sub> = 0.15 at 25 °C. K<sub>c</sub>?', 'Δn = 2 − 1 = 1. K<sub>c</sub> = K<sub>p</sub>/(RT) = 0.15/(0.08314 × 298.15) = <b>6.1×10<sup>−3</sup></b>.')}
${EX('Practice 5.1 and 5.2', `(a) ${rxn(...RX.so2cl2)}, K<sub>p</sub> = 2.9×10<sup>−2</sup> at 303 K: K<sub>c</sub>? (b) ${rxn([[2, 'H2S', 'g'], [1, 'CH4', 'g']], [[4, 'H2', 'g'], [1, 'CS2', 'g']])}, K<sub>c</sub> = 5.27×10<sup>−8</sup> at 973 K: K<sub>p</sub>?`,
  '(a) Δn = +1: K<sub>c</sub> = 2.9×10<sup>−2</sup>/(0.08314 × 303) = <b>1.15×10<sup>−3</sup></b>. (b) Δn = 5 − 3 = +2: K<sub>p</sub> = 5.27×10<sup>−8</sup> × (0.08314 × 973)<sup>2</sup> = <b>3.45×10<sup>−4</sup></b>.')}
${CHECK('u5l1q2')}
<h2>Heterogeneous reactions</h2>
<p>Pure solids and pure liquids have activity 1, so they are <b>left out</b> of K. For C(s) + {H2O}(g) ⇌ CO(g) + {H2}(g): K<sub>c</sub> = ${frac('[CO][{H2}]', '[{H2O}]')}, and Δn counts only the gases (2 − 1 = 1).</p>
${CHECK('u5l1q1')}
${CHECK('u5l1q8')}
<h2>Magnitude of K</h2>
<ul><li>K &gt; 10<sup>10</sup>: the reaction goes essentially to <b>completion</b>.</li><li>K &lt; 10<sup>−10</sup>: the forward reaction <b>hardly proceeds</b> at all.</li><li>In between, there are significant amounts of both reactants and products at equilibrium.</li></ul>
`,
  questions: [
    { id: 'u5l1q1', diff: 1, type: 'mcq', src: 'Heterogeneous K', gen: R => {
      const [l, r] = RX[R.pick(['nh3', 'so3', 'no', 'fe', 'nahco3', 'cs2', 'cgas', 'wat', 'sb2s3', 'steam'])];
      const gl = gasOnly(l), gr = gasOnly(r);
      const right = frac(prod(gr), prod(gl));
      const cand = [right, frac(prod(gl), prod(gr)), frac(prod(r), prod(l)), frac(prod(gr.map(s => [1, s[1]])), prod(gl.map(s => [1, s[1]]))),
        frac(gr.map(s => (s[0] === 1 ? '' : s[0]) + `[{${s[1]}}]`).join(' · ') || '1', gl.map(s => (s[0] === 1 ? '' : s[0]) + `[{${s[1]}}]`).join(' · ') || '1'),
        frac(prod(r.map(s => [1, s[1]])), prod(l.map(s => [1, s[1]])))];
      const choices = [...new Set(cand)].slice(0, 5);
      return { prompt: `What is K<sub>c</sub> for ${rxn(l, r)}?`, choices, answer: 0,
        solution: `Products over reactants, coefficients as exponents, and only (g)/(aq) species: K<sub>c</sub> = ${right}.${l.concat(r).some(s => s[2] === 's' || s[2] === 'l') ? ' Pure solids and liquids are left out.' : ''}` };
    }},
    { id: 'u5l1q2', diff: 2, type: 'num', src: 'Example 5.2 / Practice 5.1–5.2 / PP 15.7', gen: R => {
      const key = R.pick(['nh3', 'so3', 'n2o4', 'pcl5', 'nocl', 'caco3', 'cgas', 'cs2', 'no', 'so2cl2', 'no2', 'steam', 'sb2s3']); const [l, r] = RX[key]; const d = dn(l, r);
      const T = R.pick([298, 303, 400, 457, 500, 600, 713, 800, 973, 1000, 1200]); const K = R.sig(0.01, 50, 3); const toP = R.rand() < 0.5; const cel = R.rand() < 0.35;
      const ans = toP ? K * (RB * T) ** d : K / (RB * T) ** d;
      return { prompt: `For ${rxn(l, r)} at ${cel ? (T - 273) + ' °C' : T + ' K'}, K<sub>${toP ? 'c' : 'p'}</sub> = ${sf(K)}. What is K<sub>${toP ? 'p' : 'c'}</sub>? (K<sub>p</sub> in bar)`, answer: ans,
        solution: `Δn<sub>gas</sub> = ${d}${l.concat(r).some(s => s[2] === 's') ? ' (solids don\'t count)' : ''}. ${cel ? `T = ${T - 273} + 273 = ${T} K. ` : ''}RT = 0.08314 × ${T} = ${sf(RB * T, 4)}. K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> → K<sub>${toP ? 'p' : 'c'}</sub> = ${sf(K)} × ${sf(RB * T, 4)}<sup>${toP ? d : -d}</sup> = <b>${sf(ans)}</b>${d === 0 ? ' (Δn = 0, so they are equal)' : ''}` };
    }},
    { id: 'u5l1q3', diff: 2, type: 'mcq', src: 'Concept', gen: R => {
      const key = R.pick(['nh3', 'so3', 'n2o4', 'pcl5', 'caco3', 'cgas', 'hi', 'fe', 'cs2', 'nahco3', 'sb2s3', 'steam']); const [l, r] = RX[key]; const d = dn(l, r);
      return { prompt: `At 600 K, how does K<sub>p</sub> (bar) compare with K<sub>c</sub> for ${rxn(l, r)}?`, choices: ['K<sub>p</sub> &gt; K<sub>c</sub>', 'K<sub>p</sub> &lt; K<sub>c</sub>', 'K<sub>p</sub> = K<sub>c</sub>'], answer: d > 0 ? 0 : d < 0 ? 1 : 2, fixed: true,
        solution: `Δn<sub>gas</sub> = ${d}${l.concat(r).some(s => s[2] === 's') ? ' (solids excluded)' : ''}; RT = ${sf(RB * 600, 3)} &gt; 1, so K<sub>p</sub> = K<sub>c</sub>(RT)<sup>${d}</sup> is <b>${d > 0 ? 'larger' : d < 0 ? 'smaller' : 'equal'}</b>.` };
    }},
    { id: 'u5l1q4', diff: 2, type: 'mcq', src: 'Concept Check 5.1', prompt: 'Identify the TRUE statement about a system at chemical equilibrium.',
      choices: ['K is calculated from the final (equilibrium) concentrations, and it changes only if the temperature changes', 'K is calculated from the initial concentrations of reactants and products', 'The rates of the forward and reverse reactions become zero', 'Reactant concentrations equal product concentrations', 'Adding a catalyst increases K'], answer: 0,
      solution: 'K uses equilibrium ("final") values. Equilibrium is dynamic: the rates are equal, not zero. Concentrations are constant, not equal. For a given reaction (written a given way), K changes only with T; a catalyst speeds up both directions equally and leaves K alone.' },
    { id: 'u5l1q5', diff: 2, type: 'num', src: 'Example 5.1', gen: R => {
      const key = R.pick(['nh3', 'so3', 'n2o4', 'pcl5', 'hi', 'cs2', 'nocl', 'no2']); const [l, r] = RX[key];
      const c = {}; for (const s of l.concat(r)) c[s[1]] = R.sig(0.001, 0.9, 2);
      const K = r.reduce((k, s) => k * c[s[1]] ** s[0], 1) / l.reduce((k, s) => k * c[s[1]] ** s[0], 1);
      return { prompt: `For ${rxn(l, r)}, the equilibrium concentrations are ${l.concat(r).map(s => `[{${s[1]}}] = ${c[s[1]]} M`).join(', ')}. What is K<sub>c</sub>?`, answer: K,
        solution: `K<sub>c</sub> = ${frac(prod(r), prod(l))} = ${frac(r.map(s => c[s[1]] + (s[0] === 1 ? '' : '^' + s[0])).join(' × '), l.map(s => c[s[1]] + (s[0] === 1 ? '' : '^' + s[0])).join(' × '))} = <b>${sf(K)}</b>` };
    }},
    { id: 'u5l1q6', diff: 1, type: 'mcq', src: 'Concept Check 5.2', gen: R => {
      const big = R.rand() < 0.5;
      return { prompt: big ? 'At equilibrium, nearly all the reactants have been consumed. The equilibrium constant is expected to have:' : 'At equilibrium, almost no products have formed. The equilibrium constant is expected to have:',
        choices: ['a very large value (e.g. &gt; 10<sup>10</sup>)', 'a very small value (e.g. &lt; 10<sup>−10</sup>)', 'a value slightly greater than 1.0', 'a value slightly less than 1.0'], answer: big ? 0 : 1, fixed: true,
        solution: big ? 'Products ≫ reactants at equilibrium → numerator ≫ denominator → K is very large (essentially complete reaction).' : 'Reactants ≫ products → K is very small (the reaction hardly proceeds).' };
    }},
    { id: 'u5l1q8', diff: 1, type: 'mcq', src: 'Concept: what K depends on', gen: R => {
      const Q = [
        ['K<sub>c</sub> for {N2} + 3{H2} ⇌ 2{NH3} is known at 500 K. Which of these has the <b>same</b> K<sub>c</sub> at 500 K?', ['The same reaction started from a different initial mixture', '2{NH3} ⇌ {N2} + 3{H2}', '½{N2} + ³⁄₂{H2} ⇌ {NH3}', 'The same reaction at 600 K'], 'K is fixed for one reaction, written one way, at one T. Reversing gives 1/K, halving gives K<sup>½</sup>, and a different T gives a different K. The starting mixture doesn\'t matter.'],
        ['Two different reactions are both at equilibrium at 298 K. Their equilibrium constants are:', ['generally different: each reaction (as written) has its own K', 'equal, because K depends only on temperature', 'equal if they have the same Δn<sub>gas</sub>', 'both equal to 1 at equilibrium'], '"K depends only on T" is shorthand for "for a given reaction, only T changes K". Different reactions have different K at the same T.'],
        ['For a given gas-phase reaction at fixed T, which change alters the numerical value of K<sub>c</sub>?', ['None of these', 'Adding more reactant', 'Compressing the mixture to half the volume', 'Adding a catalyst'], 'Concentration, volume (pressure) and catalyst changes shift Q or the rates, not K. Only a temperature change (or rewriting the equation) changes K.']];
      const q = R.pick(Q); return { prompt: q[0], choices: q[1], answer: 0, solution: q[2] };
    }},
    { id: 'u5l1q7', diff: 2, type: 'mcq', src: '5.1 notes (mechanism)', prompt: `The overall reaction ${RXN('{NO2}(g) + CO(g) ⇌ NO(g) + {CO2}(g)')}occurs in two elementary steps:${RXLIST([['(1)', '2{NO2} ⇌ {NO3} + NO', 'k<sub>f1</sub>, k<sub>r1</sub>'], ['(2)', '{NO3} + CO ⇌ {NO2} + {CO2}', 'k<sub>f2</sub>, k<sub>r2</sub>']], ['Step', 'Elementary reaction', 'Rate constants'])}` + 'Which expression equals K<sub>c</sub> for the overall reaction?',
      choices: ['[[k_(f1)k_(f2) || k_(r1)k_(r2)]] = [[ [NO][{CO2}] || [{NO2}][CO] ]]', '[[k_(f1) || k_(r1)]] = [[ [NO][{CO2}] || [{NO2}][CO] ]] (only the slow step matters)', '[[k_(r1)k_(r2) || k_(f1)k_(f2)]] = [[ [NO][{CO2}] || [{NO2}][CO] ]]', '[[k_(f1)k_(f2) || k_(r1)k_(r2)]] = [[ [NO][{CO2}] || [{NO2}]^2[CO] ]]'], answer: 0,
      solution: 'Each step is at equilibrium: K<sub>1</sub> = k<sub>f1</sub>/k<sub>r1</sub>, K<sub>2</sub> = k<sub>f2</sub>/k<sub>r2</sub>. Adding the steps gives the overall reaction, so K = K<sub>1</sub>K<sub>2</sub>, and the {NO3} and one {NO2} cancel, leaving the expression for the overall balanced equation. The slow step controls the <i>rate</i>, not K.' },
  ],
};

/* ---------------- 5.2 ---------------- */
// decomposition-type systems for "find K from one measured amount" (Tutorial 8 P4)
const SYS = [
  { r: [[2, 'HI']], p: [[1, 'H2'], [1, 'I2']], m: 1, T: '458 °C' },
  { r: [[1, 'PCl5']], p: [[1, 'PCl3'], [1, 'Cl2']], m: 1, T: '250 °C' },
  { r: [[2, 'NOCl']], p: [[2, 'NO'], [1, 'Cl2']], m: 1, T: '500 K' },
  { r: [[2, 'SO3']], p: [[2, 'SO2'], [1, 'O2']], m: 1, T: '1000 K' },
  { r: [[1, 'N2O4']], p: [[2, 'NO2']], m: 0, T: '100 °C' },
  { r: [[2, 'NH3']], p: [[1, 'N2'], [3, 'H2']], m: 0, T: '700 K' },
];
const L2 = {
  id: 'u5l2', title: '5.2 Properties of K & ICE-table calculations',
  outcomes: ['Reverse, scale and add reactions; convert K<sub>p</sub>/K<sub>c</sub> <i>before</i> combining', 'Build an ICE table in mol/L (or bar) and find K from one measured amount', 'Solve for equilibrium amounts from K: small-x, perfect squares, quadratics', 'Use total-pressure data, conversions and heterogeneous equilibria'],
  notes: `
<h2>Properties of equilibrium constants</h2>
<table><tr><th>Change to the equation</th><th>New K</th></tr>
<tr><td>Multiply all coefficients by n (including ½)</td><td>K<sup>n</sup></td></tr><tr><td>Reverse it</td><td>1/K (reciprocals)</td></tr><tr><td>Add two or more reactions</td><td>K<sub>1</sub> × K<sub>2</sub> × …</td></tr></table>
${EX('Example 5.3 (a liquid that becomes a gas)', `At 298 K: {Fe2O3}(s) + 3{H2}(g) ⇌ 2Fe(s) + 3{H2O}(l), K<sub>p1</sub> = 4.0×10<sup>−6</sup>; {H2O}(l) ⇌ {H2O}(g), K<sub>p2</sub> = 3.13×10<sup>−2</sup>. Find K<sub>p3</sub> for Fe(s) + ³⁄₂{H2O}(g) ⇌ ½{Fe2O3}(s) + ³⁄₂{H2}(g).`,
  steps(['Reverse (1) and halve it: Fe(s) + ³⁄₂{H2O}(l) ⇌ ½{Fe2O3}(s) + ³⁄₂{H2}(g), K = K<sub>p1</sub><sup>−½</sup> = 500.', 'The target has {H2O}(g), not (l): add −³⁄₂ × (2), i.e. ³⁄₂{H2O}(g) ⇌ ³⁄₂{H2O}(l), K = K<sub>p2</sub><sup>−3/2</sup> = 180.6.', 'K<sub>p3</sub> = 500 × 180.6 = <b>9.0×10<sup>4</sup></b>.']) + '<p class="small muted">K<sub>p2</sub> = P<sub>H2O</sub> is just the vapour pressure of water at 25 °C (3.13 kPa), Unit 4 in disguise.</p>')}
${KEY('Before multiplying K values together, they must be the <b>same kind</b>: convert everything to K<sub>c</sub> (or everything to K<sub>p</sub>) first, each with its <i>own</i> Δn. Then combine. Then convert the overall K if the other kind is asked for, using the <i>overall</i> Δn.', 'Tutorial 8 P3 recipe')}
${EX('Tutorial 8 P3', `At 500. K: 3A(g) ⇌ 2B(g), K<sub>p,1</sub> = 6.0932; B(g) + C(g) ⇌ D(g), K<sub>c,2</sub> = 10.0. Find K<sub>c</sub> and K<sub>p</sub> for the overall reaction.`,
  steps(['Overall = (1) + 2×(2): 3A + 2C ⇌ 2D (the 2B cancel).', 'RT = 0.08314 × 500. = 41.57. Reaction 1 has Δn = 2 − 3 = −1, so K<sub>c,1</sub> = K<sub>p,1</sub>/(RT)<sup>−1</sup> = 6.0932 × 41.57 = 253.3.',
    'K<sub>c</sub> = K<sub>c,1</sub> × K<sub>c,2</sub><sup>2</sup> = 253.3 × 100 = <b>2.53×10<sup>4</sup></b>.', 'Overall Δn = 2 − 5 = −3 → K<sub>p</sub> = 2.53×10<sup>4</sup> × 41.57<sup>−3</sup> = <b>0.353</b>.']))}
${EX('Problem 5.3', 'At 1200 K: C(s) + {CO2} ⇌ 2CO, K<sub>c</sub> = 0.64; {CO2} + {H2} ⇌ CO + {H2O}, K<sub>c</sub> = 1.4; C(s) + ½{O2} ⇌ CO, K<sub>c</sub> = 1×10<sup>8</sup>. Estimate K<sub>p</sub> for 2{H2}(g) + {O2}(g) ⇌ 2{H2O}(g).',
  'Target = 2×(2) + 2×(3) − 2×(1): check that C, CO and {CO2} all cancel. K<sub>c</sub> = 1.4<sup>2</sup> × (10<sup>8</sup>)<sup>2</sup>/0.64<sup>2</sup> = 4.79×10<sup>16</sup>. Δn = 2 − 3 = −1 → K<sub>p</sub> = K<sub>c</sub>/(RT) = 4.79×10<sup>16</sup>/(0.08314 × 1200) = <b>4.80×10<sup>14</sup></b>.')}
${CHECK('u5l2q2')}
<h2>The ICE table: plan of attack</h2>
${steps(['Write the <b>I</b>nitial amount of each species, in the units K uses: <b>mol/L</b> for K<sub>c</sub> (divide moles by V), <b>bar</b> for K<sub>p</sub>.', 'If products are present at the start, compute Q first to see which way it goes.', 'Let x be the <b>C</b>hange of one species; use the coefficients to write every other change.', '<b>E</b>quilibrium = I + C.', 'Write K, substitute and solve for x. Check that nothing goes negative.'])}
${TRAP('K<sub>c</sub> uses concentrations, not moles. For 2HI ⇌ {H2} + {I2} (Δn = 0) the volume happens to cancel, but for {PCl5} ⇌ {PCl3} + {Cl2} it does not. Divide by V every time and you never have to think about it.', 'Moles vs mol/L')}
${EX('Tutorial 8 P4', '4.00 mol HI in a 5.00 L vessel at 458 °C: 2HI(g) ⇌ {H2}(g) + {I2}(g). At equilibrium there is 0.442 mol {I2}. K<sub>c</sub>?',
  `<table><tr><th></th><th>[HI]</th><th>[{H2}]</th><th>[{I2}]</th></tr><tr><td>I</td><td>0.800</td><td>0</td><td>0</td></tr><tr><td>C</td><td>−2x</td><td>+x</td><td>+x</td></tr><tr><td>E</td><td>0.800 − 2x</td><td>x</td><td>x</td></tr></table>
  x = 0.442/5.00 = 0.0884 M → [HI] = 0.800 − 0.1768 = 0.6232 M. K<sub>c</sub> = (0.0884)<sup>2</sup>/(0.6232)<sup>2</sup> = <b>0.0201</b>. The 2 in front of HI makes the change −2x <i>and</i> the exponent 2.`)}
${CHECK('u5l2q5')}
<h2>From K to the equilibrium composition</h2>
${EX('Example 5.4: very small K (small-x approximation)', '{COCl2}(g) ⇌ CO(g) + {Cl2}(g), K<sub>c</sub> = 2.2×10<sup>−10</sup> at 100 °C, [{COCl2}]<sub>0</sub> = 0.095 M. Equilibrium concentrations?',
  'x<sup>2</sup>/(0.095 − x) = 2.2×10<sup>−10</sup>. K is tiny, so x ≪ 0.095 and 0.095 − x ≈ 0.095: x = √(2.2×10<sup>−10</sup> × 0.095) = <b>4.6×10<sup>−6</sup> M</b> = [CO] = [{Cl2}]; [{COCl2}] = <b>0.095 M</b>. Check: x/0.095 = 0.005% ≪ 5%, so the approximation is fine.')}
${EX('Example 5.5: perfect square', 'CO(g) + {H2O}(g) ⇌ {CO2}(g) + {H2}(g), K<sub>c</sub> = 4.06 at 500 °C; 0.10 mol each of CO and {H2O} in 1.0 L. [{CO2}]?',
  'x<sup>2</sup>/(0.10 − x)<sup>2</sup> = 4.06 → x/(0.10 − x) = 2.015 → x = 0.2015/3.015 = <b>0.067 M</b>.')}
${EX('Example 5.6: products present at the start (quadratic)', '{POCl3}(g) ⇌ POCl(g) + {Cl2}(g), K<sub>c</sub> = 0.450. Start: 0.750 M {POCl3}, 0.550 M POCl, 0.150 M {Cl2}. Equilibrium [POCl]?',
  'Q = (0.550)(0.150)/0.750 = 0.110 &lt; K → goes <b>forward</b>. (0.550 + x)(0.150 + x)/(0.750 − x) = 0.450 → x<sup>2</sup> + 1.15x − 0.255 = 0 → x = 0.190 → [POCl] = <b>0.740 M</b>. Keep the positive root, below 0.750.')}
${EX('Problem 5.4', '{PCl5} ⇌ {PCl3} + {Cl2}, K<sub>c</sub> = 3.8×10<sup>−2</sup>, 2.50 L at 250 °C. Moles of {PCl5} at equilibrium if (a) 0.550 mol each of {PCl5} and {PCl3} are added; (b) only 0.610 mol {PCl5} is added?',
  '(a) 0.220 M each: x(0.220 + x)/(0.220 − x) = 0.038 → x = 0.0291 → [{PCl5}] = 0.191 M × 2.50 L = <b>0.48 mol</b>. (b) 0.244 M: x<sup>2</sup>/(0.244 − x) = 0.038 → x = 0.0792 → 0.165 M × 2.50 = <b>0.41 mol</b>. The {PCl3} already present in (a) holds back the dissociation (Le Chatelier).')}
${CHECK('u5l2q7')}
<h2>Gas-phase data: total pressure, conversion and degree of dissociation</h2>
<p>In a rigid vessel at fixed T, pressures behave like concentrations. If the number of gas moles changes, P<sub>total</sub> (or n<sub>total</sub> = PV/RT) tells you x.</p>
${EX('Example 5.7: K<sub>p</sub> from total pressure (hard)', '1.0 mol {N2} and 3.0 mol {H2} in a rigid 30. L vessel at 800 K; at equilibrium P<sub>total</sub> = 8.1 bar. K<sub>p</sub> for {N2} + 3{H2} ⇌ 2{NH3}?',
  steps(['n<sub>total</sub> = PV/RT = 8.1 × 30/(0.08314 × 800) = 3.654 mol.', 'ICE in moles: (1 − x) + (3 − 3x) + 2x = 4 − 2x = 3.654 → x = 0.173.', 'P<sub>i</sub> = n<sub>i</sub>RT/V (RT/V = 2.217 bar/mol): P<sub>N2</sub> = 1.83, P<sub>H2</sub> = 5.50, P<sub>NH3</sub> = 0.768 bar.', 'K<sub>p</sub> = 0.768<sup>2</sup>/(1.83 × 5.50<sup>3</sup>) = <b>1.9×10<sup>−3</sup></b>.']))}
${EX('Example 5.8: find T (hard)', '2{SO2} + {O2} ⇌ 2{SO3}, K<sub>c</sub> = 8.2362. A stoichiometric {SO2}/{O2} mixture reaches equilibrium at total pressure 6.00 atm with 40.0% of the {SO2} converted. T?',
  steps(['Basis 2 mol {SO2}, 1 mol {O2}: 1.2 {SO2}, 0.6 {O2}, 0.8 {SO3}; total 2.6 mol.', 'P = 6.00 atm = 6.08 bar. K<sub>p</sub> = y<sub>SO3</sub><sup>2</sup>/(y<sub>SO2</sub><sup>2</sup>y<sub>O2</sub>P<sub>total</sub>) = (0.3077)<sup>2</sup>/[(0.4615)<sup>2</sup>(0.2308)(6.08)] = 0.3168.', 'Δn = −1: K<sub>p</sub> = K<sub>c</sub>(RT)<sup>−1</sup> → RT = K<sub>c</sub>/K<sub>p</sub> = 26.0 → T = 26.0/0.08314 = <b>313 K</b>.']))}
<p>The <b>degree of dissociation</b> α is the fraction of the reactant that has reacted. For {N2O4} ⇌ 2{NO2} at total pressure P<sub>total</sub>, per mole: (1 − α), 2α, total 1 + α, so</p>
${EQ('K<sub>p</sub> = [[(2α/(1+α))^2 P<sub>total</sub>^2 || ((1−α)/(1+α)) P<sub>total</sub>]] = [[4α^2 P<sub>total</sub> || 1 − α^2]]', [["α", "degree of dissociation: fraction of the N<sub>2</sub>O<sub>4</sub> that has split (0 to 1)"], ["P<sub>total</sub>", "total pressure of the equilibrium mixture (bar)"]])}
${CHECK('u5l2q9')}
<h2>Heterogeneous equilibria</h2>
${EX('Problem 5.5', '{H2S}(g) at 747.6 mmHg and 1.85 g {I2}(s) in a 725 mL flask at 60 °C: {H2S}(g) + {I2}(s) ⇌ 2HI(g) + S(s), K<sub>p</sub> = 1.34×10<sup>−5</sup>. Total pressure at equilibrium?',
  'P<sub>H2S,0</sub> = 747.6/750.06 = 0.9967 bar. (2x)<sup>2</sup>/(0.9967 − x) = 1.34×10<sup>−5</sup> → x = 1.83×10<sup>−3</sup> bar. P<sub>total</sub> = 0.9967 − x + 2x = <b>1.0 bar</b>. Check that enough {I2}(s) remains: it uses x·V/RT = 4.8×10<sup>−5</sup> mol of the 7.3×10<sup>−3</sup> mol available. The solids\' amounts don\'t enter K, but they must not run out.')}
${CHECK('u5l2q11')}
`,
  questions: [
    { id: 'u5l2q1', diff: 2, type: 'num', src: 'Properties of K', gen: R => {
      const t = R.pick([
        ['2{SO2}(g) + {O2}(g) ⇌ 2{SO3}(g)', '{SO3}(g) ⇌ {SO2}(g) + ½{O2}(g)', -0.5, 'reversed and halved'],
        ['{N2}(g) + 3{H2}(g) ⇌ 2{NH3}(g)', '{NH3}(g) ⇌ ½{N2}(g) + ³⁄₂{H2}(g)', -0.5, 'reversed and halved'],
        ['{N2}(g) + 3{H2}(g) ⇌ 2{NH3}(g)', '½{N2}(g) + ³⁄₂{H2}(g) ⇌ {NH3}(g)', 0.5, 'halved'],
        ['{N2O4}(g) ⇌ 2{NO2}(g)', '4{NO2}(g) ⇌ 2{N2O4}(g)', -2, 'reversed and doubled'],
        ['{H2}(g) + {I2}(g) ⇌ 2{HI}(g)', '{HI}(g) ⇌ ½{H2}(g) + ½{I2}(g)', -0.5, 'reversed and halved'],
        ['2{NO}(g) + {O2}(g) ⇌ 2{NO2}(g)', '6{NO2}(g) ⇌ 6{NO}(g) + 3{O2}(g)', -3, 'reversed and tripled'],
        ['{CO}(g) + 2{H2}(g) ⇌ {CH3OH}(g)', '2{CO}(g) + 4{H2}(g) ⇌ 2{CH3OH}(g)', 2, 'doubled']]);
      const K = R.sig(0.02, 400, 3); const ans = K ** t[2];
      return { prompt: `For ${t[0]}, K<sub>c</sub> = ${sf(K)} at some temperature. What is K<sub>c</sub> for ${t[1]} at the same temperature?`, answer: ans,
        solution: `The equation is ${t[3]}: exponent ${t[2]}. K = ${sf(K)}<sup>${t[2]}</sup> = <b>${sf(ans)}</b>` };
    }},
    { id: 'u5l2q2', diff: 3, type: 'multi', src: 'Tutorial 8 P3', hint: 'Convert both K values to K<sub>c</sub> (each with its own Δn) before combining.', gen: R => {
      const [a, b] = R.pick([[3, 2], [2, 1], [1, 2], [2, 3], [3, 1]]); const T = R.pick([400, 450, 500, 600, 700]); const RT = RB * T;
      const swap = R.rand() < 0.35; const K1 = R.sig(0.5, 20, 5), K2 = R.sig(2, 50, 3);
      const Kc1 = swap ? K1 : K1 / RT ** (b - a), Kc2 = swap ? K2 * RT : K2;
      const Kc = Kc1 * Kc2 ** b, Kp = Kc * RT ** (-a);
      const A_ = `${co(a)}A(g)`, B_ = `${co(b)}B(g)`;
      return { prompt: `Consider the successive gas-phase reactions at ${T} K:${RXLIST([['(1)', `${A_} ⇌ ${B_}`, `K<sub>${swap ? 'c' : 'p'},1</sub> = ${K1}`], ['(2)', 'B(g) + C(g) ⇌ D(g)', `K<sub>${swap ? 'p' : 'c'},2</sub> = ${K2}`]], ['', 'Reaction', 'K'])}For the overall reaction (B cancels), find:`,
        parts: [{ label: '(a)', prompt: 'K<sub>c</sub> overall', type: 'num', answer: Kc }, { label: '(b)', prompt: 'K<sub>p</sub> overall (bar)', type: 'num', answer: Kp }],
        solution: steps([`Overall = (1) + ${b === 1 ? '' : b + '×'}(2): ${A_} + ${co(b)}C(g) ⇌ ${co(b)}D(g). RT = ${sf(RT, 4)}.`,
          swap ? `Reaction 2 has Δn = −1: K<sub>c,2</sub> = K<sub>p,2</sub>/(RT)<sup>−1</sup> = ${K2} × ${sf(RT, 4)} = ${sf(Kc2, 4)}.` : `Reaction 1 has Δn = ${b} − ${a} = ${b - a}: K<sub>c,1</sub> = K<sub>p,1</sub>/(RT)<sup>${b - a}</sup> = ${sf(Kc1, 4)}.`,
          `K<sub>c</sub> = K<sub>c,1</sub> × K<sub>c,2</sub>${b === 1 ? '' : '<sup>' + b + '</sup>'} = ${sf(Kc1, 4)} × ${sf(Kc2, 4)}${b === 1 ? '' : '<sup>' + b + '</sup>'} = <b>${sf(Kc)}</b>.`,
          `Overall Δn = ${b} − ${a + b} = −${a} → K<sub>p</sub> = K<sub>c</sub>(RT)<sup>−${a}</sup> = <b>${sf(Kp)}</b>.`]) };
    }},
    { id: 'u5l2q3', diff: 3, type: 'num', src: 'Example 5.3 / Problem 5.3 style', hint: 'Find the multiples n<sub>1</sub>, n<sub>2</sub> (negative = reversed) so that n<sub>1</sub>(1) + n<sub>2</sub>(2) = target; then K = K<sub>1</sub><sup>n1</sup>K<sub>2</sub><sup>n2</sup>.', gen: R => {
      const t = R.pick([
        ['{N2}(g) + {O2}(g) ⇌ 2{NO}(g)', '2{NO}(g) + {O2}(g) ⇌ 2{NO2}(g)', '{NO2}(g) ⇌ ½{N2}(g) + {O2}(g)', -0.5, -0.5],
        ['{CO}(g) + {H2O}(g) ⇌ {CO2}(g) + {H2}(g)', '{CH4}(g) + {H2O}(g) ⇌ {CO}(g) + 3{H2}(g)', '{CH4}(g) + 2{H2O}(g) ⇌ {CO2}(g) + 4{H2}(g)', 1, 1],
        ['2{NO2}(g) ⇌ {N2O4}(g)', '{N2}(g) + 2{O2}(g) ⇌ 2{NO2}(g)', '{N2O4}(g) ⇌ {N2}(g) + 2{O2}(g)', -1, -1],
        ['2{SO2}(g) + {O2}(g) ⇌ 2{SO3}(g)', '2{NO2}(g) ⇌ 2{NO}(g) + {O2}(g)', '{SO2}(g) + {NO2}(g) ⇌ {SO3}(g) + {NO}(g)', 0.5, 0.5],
        ['C(s) + {CO2}(g) ⇌ 2{CO}(g)', 'C(s) + {H2O}(g) ⇌ {CO}(g) + {H2}(g)', '{CO}(g) + {H2O}(g) ⇌ {CO2}(g) + {H2}(g)', -1, 1],
        ['{H2}(g) + {Br2}(g) ⇌ 2{HBr}(g)', '{H2}(g) ⇌ 2H(g)', '2{HBr}(g) ⇌ 2H(g) + {Br2}(g)', -1, 1],
        ['{Fe2O3}(s) + 3{H2}(g) ⇌ 2Fe(s) + 3{H2O}(l)', '{H2O}(l) ⇌ {H2O}(g)', 'Fe(s) + ³⁄₂{H2O}(g) ⇌ ½{Fe2O3}(s) + ³⁄₂{H2}(g)', -0.5, -1.5],
        ['{N2}(g) + 3{H2}(g) ⇌ 2{NH3}(g)', '{H2}(g) + ½{O2}(g) ⇌ {H2O}(g)', '4{NH3}(g) + 3{O2}(g) ⇌ 2{N2}(g) + 6{H2O}(g)', -2, 6]]);
      const K1 = R.sig(0.05, 200, 3), K2 = R.sig(0.05, 200, 3); const ans = K1 ** t[3] * K2 ** t[4];
      return { prompt: `At one temperature:${RXLIST([['(1)', t[0], `K<sub>1</sub> = ${sf(K1)}`], ['(2)', t[1], `K<sub>2</sub> = ${sf(K2)}`]], ['', 'Reaction', 'K'])}Find K for the target reaction:${RXN(t[2])}`, answer: ans,
        solution: `Target = (${t[3]})×(1) + (${t[4]})×(2). K = K<sub>1</sub><sup>${t[3]}</sup> × K<sub>2</sub><sup>${t[4]}</sup> = ${sf(K1)}<sup>${t[3]}</sup> × ${sf(K2)}<sup>${t[4]}</sup> = <b>${sf(ans)}</b>` };
    }},
    { id: 'u5l2q4', diff: 3, type: 'num', src: 'PP 15.14', hint: 'Target = 2×(1) − 2×(2) + 2×(3). All three are K<sub>p</sub>; convert the overall K<sub>p</sub> to K<sub>c</sub> at the end.', prompt: `At 298 K:${RXLIST([['(1)', '½{N2}(g) + {O2}(g) ⇌ {NO2}(g)', 'K<sub>p</sub> = 1.0×10<sup>−9</sup>'], ['(2)', 'NOCl(g) + ½{O2}(g) ⇌ {NO2Cl}(g)', 'K<sub>p</sub> = 1.1×10<sup>2</sup>'], ['(3)', '{NO2}(g) + ½{Cl2}(g) ⇌ {NO2Cl}(g)', 'K<sub>p</sub> = 0.3']], ['', 'Reaction', 'K<sub>p</sub>'])}Determine K<sub>c</sub> for the target reaction:${RXN('{N2}(g) + {O2}(g) + {Cl2}(g) ⇌ 2NOCl(g)')}`,
      answer: 1e-18 * 0.09 / 1.21e4 * RB * 298, tol: 0.03,
      solution: 'Target = 2(1) + 2(3) − 2(2): N<sub>2</sub> + 2O<sub>2</sub> → 2NO<sub>2</sub>; 2NO<sub>2</sub> + Cl<sub>2</sub> → 2NO<sub>2</sub>Cl; 2NO<sub>2</sub>Cl → 2NOCl + O<sub>2</sub>. K<sub>p</sub> = (1.0×10<sup>−9</sup>)<sup>2</sup>(0.3)<sup>2</sup>/(1.1×10<sup>2</sup>)<sup>2</sup> = 7.4×10<sup>−24</sup>. Δn = 2 − 3 = −1 → K<sub>c</sub> = K<sub>p</sub>(RT) = 7.4×10<sup>−24</sup> × 24.78 = <b>1.8×10<sup>−22</sup></b>.' },
    { id: 'u5l2q5', diff: 2, type: 'num', src: 'Tutorial 8 P4', hint: 'Divide every amount by V first; the changes follow the coefficients.', gen: R => {
      const s = R.pick(SYS); const a = s.r[0][0]; const V = R.pick([1.00, 2.00, 2.50, 5.00, 10.0]);
      const n0 = R.sig(0.5, 5, 3); const frac0 = R.int(10, 55) / 100; const pm = s.p[s.m][0];
      const nm = +(n0 * frac0 / a * pm).toPrecision(3); const x = nm / pm / V; const c0 = n0 / V;
      const cr = c0 - a * x; const Kc = s.p.reduce((k, [c]) => k * (c * x) ** c, 1) / cr ** a;
      const eq = `${co(a)}{${s.r[0][1]}}(g) ⇌ ${s.p.map(([c, f]) => `${co(c)}{${f}}(g)`).join(' + ')}`;
      return { prompt: `${n0} mol {${s.r[0][1]}} is placed in an evacuated ${sf(V)} L vessel at ${s.T}: ${eq}. At equilibrium the vessel contains ${nm} mol {${s.p[s.m][1]}}. What is K<sub>c</sub>?`, answer: Kc,
        solution: `[{${s.r[0][1]}}]<sub>0</sub> = ${n0}/${sf(V)} = ${sf(c0, 4)} M. [{${s.p[s.m][1]}}] = ${nm}/${sf(V)} = ${sf(pm * x, 4)} M = ${pm === 1 ? '' : pm}x → x = ${sf(x, 4)} M.<br>E: [{${s.r[0][1]}}] = ${sf(c0, 4)} − ${a === 1 ? '' : a}x = ${sf(cr, 4)}; ${s.p.map(([c, f]) => `[{${f}}] = ${sf(c * x, 4)}`).join(', ')}.<br>K<sub>c</sub> = ${frac(prod(s.p.map(([c, f]) => [c, f])), prod([[a, s.r[0][1]]]))} = <b>${sf(Kc)}</b>` };
    }},
    { id: 'u5l2q6', diff: 3, type: 'num', src: 'Example 5.5 style', hint: 'K = (2x)²/((a − x)(b − x)); the volume cancels because Δn = 0.', gen: R => {
      const K = R.pick([50.5, 54.3, 46.0, 64.0, 34.5]); const a = R.sig(0.2, 2, 3); const same = R.rand() < 0.35; const b = same ? a : R.sig(0.2, 2, 3); const V = R.pick([1.00, 2.00, 5.00]);
      const g = x => 4 * x * x - K * (a - x) * (b - x); const x = root(g, 0, Math.min(a, b)); const ans = 2 * x;
      return { prompt: `${RXN('{H2}(g) + {I2}(g) ⇌ 2HI(g)', `K<sub>c</sub> = ${K} at 448 °C`)}${a} mol {H2} and ${b} mol {I2} are placed in a ${sf(V)} L flask at 448 °C. How many moles of HI are present at equilibrium?`, answer: ans, unit: 'mol',
        solution: same ? `Equal starts: ${K} = (2x)<sup>2</sup>/(${a} − x)<sup>2</sup> (V cancels) → √${K} = ${sf(Math.sqrt(K), 4)} = 2x/(${a} − x) → x = ${sf(x, 4)} → n<sub>HI</sub> = 2x = <b>${sf(ans)} mol</b>`
          : `Δn = 0 so V cancels: ${K} = (2x)<sup>2</sup>/[(${a} − x)(${b} − x)] → (4 − ${K})x<sup>2</sup> + ${sf(K * (a + b), 4)}x − ${sf(K * a * b, 4)} = 0. The root with 0 &lt; x &lt; ${Math.min(a, b)} is x = ${sf(x, 4)} → n<sub>HI</sub> = <b>${sf(ans)} mol</b>` };
    }},
    { id: 'u5l2q7', diff: 3, type: 'num', src: 'Problem 5.4 / Example 5.6 style', gen: R => {
      const K = R.sig(0.02, 0.8, 2); const V = R.pick([1.00, 2.00, 2.50, 5.00]); const n0 = R.sig(0.2, 2, 3); const n1 = R.rand() < 0.5 ? 0 : R.sig(0.1, 1, 3);
      const which = R.pick(['Cl2', 'PCl3']); const c0 = n0 / V, c1 = n1 / V;
      const x = root(x => x * (c1 + x) - K * (c0 - x), 0, c0); const ans = (c0 - x) * V;
      return { prompt: `${RXN('{PCl5}(g) ⇌ {PCl3}(g) + {Cl2}(g)', `K<sub>c</sub> = ${sf(K)} at 250 °C`)}${n0} mol {PCl5}${n1 ? ` and ${n1} mol {${which}}` : ''} are introduced into an evacuated ${sf(V)} L flask. How many moles of {PCl5} are present at equilibrium?`, answer: ans, unit: 'mol',
        solution: `Concentrations first: [{PCl5}]<sub>0</sub> = ${sf(c0, 4)} M${n1 ? `, [{${which}}]<sub>0</sub> = ${sf(c1, 4)} M` : ''}. ${n1 ? `x(${sf(c1, 4)} + x)` : 'x<sup>2</sup>'}/(${sf(c0, 4)} − x) = ${sf(K)} → x<sup>2</sup> + ${sf(c1 + K, 4)}x − ${sf(K * c0, 4)} = 0 → x = ${sf(x, 4)} M. [{PCl5}] = ${sf(c0 - x, 4)} M × ${sf(V)} L = <b>${sf(ans)} mol</b>${n1 ? '. The product already present holds back the dissociation.' : ''}` };
    }},
    { id: 'u5l2q8', diff: 3, type: 'multi', src: 'Pressure ICE', hint: 'P<sub>tot</sub> − P<sub>0</sub> = (Δn per extent) × x.', gen: R => {
      const s = R.pick([{ r: [1, 'N2O4'], p: [[2, 'NO2']], T: 330 }, { r: [1, 'PCl5'], p: [[1, 'PCl3'], [1, 'Cl2']], T: 500 }, { r: [2, 'NOCl'], p: [[2, 'NO'], [1, 'Cl2']], T: 600 }, { r: [1, 'COCl2'], p: [[1, 'CO'], [1, 'Cl2']], T: 700 }]);
      const a = s.r[0], P0 = R.sig(0.5, 3, 3); const d = s.p.reduce((t, [c]) => t + c, 0) - a; const f = R.int(15, 60) / 100;
      const Pt = +(P0 + d * f * P0 / a).toPrecision(4); const x = (Pt - P0) / d; const Pr = P0 - a * x;
      const Kp = s.p.reduce((k, [c]) => k * (c * x) ** c, 1) / Pr ** a; const Kc = Kp / (RB * s.T) ** d;
      return { prompt: `${RXN(`${co(a)}{${s.r[1]}}(g) ⇌ ${s.p.map(([c, f]) => `${co(c)}{${f}}(g)`).join(' + ')}`)}A rigid vessel is filled with pure {${s.r[1]}} at ${P0} bar and held at ${s.T} K. At equilibrium the total pressure is ${Pt} bar. Find:`,
        parts: [{ label: '(a)', prompt: 'K<sub>p</sub>', type: 'num', answer: Kp }, { label: '(b)', prompt: `K<sub>c</sub> at ${s.T} K`, type: 'num', answer: Kc }],
        solution: steps([`P<sub>tot</sub> = (${P0} − ${a === 1 ? '' : a}x) + ${s.p.map(([c]) => (c === 1 ? '' : c) + 'x').join(' + ')} = ${P0} + ${d === 1 ? '' : d}x = ${Pt} → x = ${sf(x, 4)} bar.`,
          `P<sub>${s.r[1]}</sub> = ${sf(Pr, 4)}; ${s.p.map(([c, f]) => `P<sub>${f}</sub> = ${sf(c * x, 4)}`).join(', ')} bar. K<sub>p</sub> = <b>${sf(Kp)}</b>.`,
          `Δn = ${d}: K<sub>c</sub> = K<sub>p</sub>/(RT)<sup>${d}</sup> = ${sf(Kp)}/${sf(RB * s.T, 4)}${d === 1 ? '' : '<sup>' + d + '</sup>'} = <b>${sf(Kc)}</b>.`]) };
    }},
    { id: 'u5l2q9', diff: 3, type: 'num', src: 'Degree of dissociation', hint: 'Use mole fractions: K<sub>p</sub> = 4α²P/(1 − α²).', gen: R => {
      const Kp = R.sig(0.1, 5, 3); const P = R.pick([0.50, 1.00, 2.00, 5.00, 10.0]); const al = Math.sqrt(Kp / (Kp + 4 * P));
      return { prompt: `${RXN('{N2O4}(g) ⇌ 2{NO2}(g)', `K<sub>p</sub> = ${sf(Kp)}`)}Pure {N2O4} is allowed to reach equilibrium at a constant total pressure of ${sf(P)} bar. What percentage of the {N2O4} is dissociated?`, answer: al * 100, unit: '%',
        solution: `Per mole {N2O4}: (1 − α) {N2O4}, 2α {NO2}, total 1 + α. K<sub>p</sub> = [(2α/(1+α))P]<sup>2</sup>/[((1−α)/(1+α))P] = 4α<sup>2</sup>P/(1 − α<sup>2</sup>) → α = √(K<sub>p</sub>/(K<sub>p</sub> + 4P)) = √(${sf(Kp)}/${sf(Kp + 4 * P, 4)}) = <b>${sf(al * 100)}%</b>` };
    }},
    { id: 'u5l2q10', diff: 3, type: 'num', src: 'Reverse direction from products', hint: 'You start with product only, so the reaction runs in reverse: let 2y be the HI lost.', gen: R => {
      const K = R.pick([50.5, 54.3, 46.0, 64.0]); const n = R.sig(0.5, 4, 3); const V = R.pick([1.00, 2.00, 5.00, 10.0]); const c = n / V;
      const y = c / (2 + Math.sqrt(K));
      return { prompt: `${RXN('{H2}(g) + {I2}(g) ⇌ 2HI(g)', `K<sub>c</sub> = ${K} at 448 °C`)}${n} mol of pure HI is placed in a ${sf(V)} L vessel at that temperature. What is [{I2}] at equilibrium?`, answer: y, unit: 'M',
        solution: `Q → ∞ &gt; K, so HI decomposes. [HI]<sub>0</sub> = ${sf(c, 4)} M; E: [HI] = ${sf(c, 4)} − 2y, [{H2}] = [{I2}] = y. ${K} = (${sf(c, 4)} − 2y)<sup>2</sup>/y<sup>2</sup> → √${K} = ${sf(Math.sqrt(K), 4)} = (${sf(c, 4)} − 2y)/y → y = ${sf(c, 4)}/(2 + ${sf(Math.sqrt(K), 4)}) = <b>${sf(y)} M</b>` };
    }},
    { id: 'u5l2q11', diff: 3, type: 'num', src: 'Heterogeneous equilibrium', gen: R => {
      const Kp = R.sig(0.05, 1.5, 3); const T = R.pick([800, 900, 1000, 1100]); const V = R.pick([2.00, 5.00, 10.0]);
      const nCO2 = Kp * V / (RB * T); const mg = R.sig(nCO2 * M('CaCO3') * 1.3, nCO2 * M('CaCO3') * 4, 3); const left = mg - nCO2 * M('CaCO3');
      const ask = R.pick(['left', 'co2']); const ans = ask === 'left' ? left : nCO2 * M('CO2');
      return { prompt: `${RXN('{CaCO3}(s) ⇌ CaO(s) + {CO2}(g)', `K<sub>p</sub> = ${sf(Kp)} at ${T} K`)}${mg} g {CaCO3} is heated to ${T} K in an evacuated, rigid ${sf(V)} L vessel. ${ask === 'left' ? 'What mass of {CaCO3} remains at equilibrium?' : 'What mass of {CO2} is in the vessel at equilibrium?'}`, answer: ans, unit: 'g',
        solution: `Solids drop out: K<sub>p</sub> = P<sub>CO2</sub> = ${sf(Kp)} bar. n = PV/RT = ${sf(Kp)}(${sf(V)})/(0.08314 × ${T}) = ${sf(nCO2, 4)} mol ${ask === 'left' ? `× 100.09 = ${sf(nCO2 * M('CaCO3'), 4)} g {CaCO3} decomposed → <b>${sf(left)} g</b> left` : `× 44.01 = <b>${sf(ans)} g</b> {CO2}`}. The amount of solid doesn't affect P<sub>CO2</sub>, as long as some remains.` };
    }},
    { id: 'u5l2q12', diff: 2, type: 'num', src: 'Example 5.4', hint: 'K is tiny, so c<sub>0</sub> − x ≈ c<sub>0</sub>.', gen: R => {
      const e = R.int(5, 12); const K = R.sig(1, 9.9, 2) * 10 ** -e; const c0 = R.sig(0.01, 1, 2); const x = root(x => x * x - K * (c0 - x), 0, c0);
      return { prompt: `${RXN('{COCl2}(g) ⇌ CO(g) + {Cl2}(g)', `K<sub>c</sub> = ${sf(K, 2)} at 100 °C`)}A sample of {COCl2} at ${c0} M (no CO or {Cl2}) comes to equilibrium. What is [CO]?`, answer: x, unit: 'M',
        solution: `x<sup>2</sup>/(${c0} − x) = ${sf(K, 2)}. Since K is tiny, ${c0} − x ≈ ${c0}: x = √(${sf(K, 2)} × ${c0}) = <b>${sf(x)} M</b> (${sf(x / c0 * 100, 2)}% of ${c0}, far below 5%, so the approximation holds).` };
    }},
    { id: 'u5l2q13', diff: 3, type: 'num', src: 'Example 5.7', hint: 'n<sub>total</sub> = PV/RT; set it equal to the ICE total (n<sub>N2</sub> + n<sub>H2</sub> − 2x).', gen: R => {
      const a = R.sig(0.5, 2, 2); const b = R.pick([3, 2, 4]) * a; const V = R.pick([10, 20, 30, 50]); const T = R.pick([600, 700, 800]);
      const x0 = a * R.int(10, 40) / 100; const Pt = +((a + b - 2 * x0) * RB * T / V).toPrecision(3);
      const nt = Pt * V / (RB * T); const x = (a + b - nt) / 2; const f = RB * T / V; const [N, H, A] = [(a - x) * f, (b - 3 * x) * f, 2 * x * f]; const Kp = A * A / (N * H ** 3);
      return { prompt: `${RXN('{N2}(g) + 3{H2}(g) ⇌ 2{NH3}(g)')}${a} mol {N2} and ${sf(b, 3)} mol {H2} are introduced into a rigid ${V} L vessel held at ${T} K. At equilibrium the total pressure is ${Pt} bar. Determine K<sub>p</sub>.`, answer: Kp, tol: 0.03,
        solution: steps([`n<sub>total</sub> = PV/RT = ${Pt} × ${V}/(0.08314 × ${T}) = ${sf(nt, 4)} mol.`, `ICE (mol): ${a} − x, ${sf(b, 3)} − 3x, 2x; total ${sf(a + b, 3)} − 2x = ${sf(nt, 4)} → x = ${sf(x, 4)}.`,
          `P<sub>i</sub> = n<sub>i</sub>RT/V (RT/V = ${sf(f, 4)}): P<sub>N2</sub> = ${sf(N, 4)}, P<sub>H2</sub> = ${sf(H, 4)}, P<sub>NH3</sub> = ${sf(A, 4)} bar.`, `K<sub>p</sub> = ${sf(A, 4)}<sup>2</sup>/(${sf(N, 4)} × ${sf(H, 4)}<sup>3</sup>) = <b>${sf(Kp)}</b>`]) };
    }},
    { id: 'u5l2q14', diff: 3, type: 'num', src: 'Example 5.8', hint: 'Mole fractions from a 2:1 basis → K<sub>p</sub> (pressure in bar), then RT = K<sub>c</sub>/K<sub>p</sub> because Δn = −1.', gen: R => {
      const f = R.int(20, 70) / 100; const Patm = R.pick([1.00, 2.00, 4.00, 6.00, 10.0]); const T0 = R.int(300, 900);
      const n = [2 - 2 * f, 1 - f, 2 * f], t = 3 - f; const y = n.map(v => v / t); const P = Patm * 1.01325;
      const Kp = y[2] ** 2 / (y[0] ** 2 * y[1] * P); const Kc = +(Kp * RB * T0).toPrecision(5); const T = Kc / Kp / RB;
      return { prompt: `${RXN('2{SO2}(g) + {O2}(g) ⇌ 2{SO3}(g)', `K<sub>c</sub> = ${Kc}`)}A stoichiometric mixture of {SO2} and {O2} comes to equilibrium at temperature T and a constant total pressure of ${sf(Patm)} atm. ${(f * 100).toFixed(1)}% of the {SO2} is converted to {SO3}. What is T?`, answer: T, unit: 'K',
        solution: steps([`Basis 2 mol {SO2}, 1 mol {O2}: ${sf(n[0], 3)} {SO2}, ${sf(n[1], 3)} {O2}, ${sf(n[2], 3)} {SO3}; total ${sf(t, 3)} mol → y = ${y.map(v => sf(v, 4)).join(', ')}.`,
          `P = ${sf(Patm)} atm = ${sf(P, 4)} bar. K<sub>p</sub> = y<sub>SO3</sub><sup>2</sup>/(y<sub>SO2</sub><sup>2</sup> y<sub>O2</sub> P) = ${sf(Kp, 4)}.`, `Δn = −1 → K<sub>p</sub> = K<sub>c</sub>/(RT) → T = K<sub>c</sub>/(K<sub>p</sub>R) = ${Kc}/(${sf(Kp, 4)} × 0.08314) = <b>${sf(T)} K</b>`]) };
    }},
    { id: 'u5l2q15', diff: 3, type: 'multi', src: 'PP 15.19', prompt: `${RXN('{PCl3}(g) + {Cl2}(g) ⇌ {PCl5}(g)')}` + 'At 250 °C, an equilibrium mixture in a 2.50 L flask contains 0.105 g {PCl5}, 0.220 g {PCl3} and 2.12 g {Cl2}. Find:',
      parts: [{ label: '(a)', prompt: 'K<sub>c</sub>', type: 'num', answer: 26.3 }, { label: '(b)', prompt: 'K<sub>p</sub> with pressures in <b>atm</b>', type: 'num', answer: 26.32 / (RA * 523.15) }],
      solution: '[{PCl5}] = (0.105/208.22)/2.50 = 2.017×10<sup>−4</sup>; [{PCl3}] = (0.220/137.32)/2.50 = 6.408×10<sup>−4</sup>; [{Cl2}] = (2.12/70.90)/2.50 = 0.01196 M (diatomic: 70.90!). (a) K<sub>c</sub> = 2.017×10<sup>−4</sup>/(6.408×10<sup>−4</sup> × 0.01196) = <b>26.3</b>. (b) Δn = −1, atm requested → R = 0.08206: K<sub>p</sub> = 26.3/(0.08206 × 523.15) = <b>0.613</b>.' },
    { id: 'u5l2q16', diff: 2, type: 'num', src: 'PP 15.24', gen: R => {
      const K = R.sig(0.005, 0.05, 2); const r = R.sig(0.1, 0.8, 2); const nI2 = R.pick([1.00, 0.500, 2.00]);
      const nI = +(r * nI2).toPrecision(2); const V = nI ** 2 / (nI2 * K);
      return { prompt: `${RXN('{I2}(g) ⇌ 2I(g)', `K<sub>c</sub> = ${sf(K, 2)} at about 1200 °C`)}What flask volume is needed so that ${nI} mol I is present for every ${sf(nI2, 3)} mol {I2} at equilibrium?`, answer: V, unit: 'L',
        solution: `K<sub>c</sub> = (n<sub>I</sub>/V)<sup>2</sup>/(n<sub>I2</sub>/V) = n<sub>I</sub><sup>2</sup>/(n<sub>I2</sub>V) → V = ${nI}<sup>2</sup>/(${sf(nI2, 3)} × ${sf(K, 2)}) = <b>${sf(V)} L</b>. Δn ≠ 0, so V doesn't cancel: that's why it can be found.` };
    }},
    { id: 'u5l2q17', diff: 3, type: 'num', src: 'PP 15.40', hint: 'After the expansion, Q &lt; K (more gas moles on the right), so more {N2O4} dissociates. Work in moles with the total volume.', gen: R => {
      const K = 4.61e-3; const V1 = R.pick([0.500, 0.750, 1.00]); const V2 = R.pick([1.50, 2.25, 3.00]); const nA = R.sig(0.5, 1.5, 3);
      const nB = +Math.sqrt(K * nA * V1).toPrecision(3); const Vt = V1 + V2;
      const x = root(x => (nB + 2 * x) ** 2 - K * Vt * (nA - x), 0, nA); const ans = nB + 2 * x;
      return { prompt: `${RXN('{N2O4}(g) ⇌ 2{NO2}(g)', 'K<sub>c</sub> = 4.61×10<sup>−3</sup> at 25 °C')}An equilibrium mixture of ${nA} mol {N2O4} and ${nB} mol {NO2} in a ${sf(V1)} L flask at 25 °C is allowed to expand into a connected, evacuated ${sf(V2)} L flask. How many moles of {NO2} are present once equilibrium is re-established?`, answer: ans, unit: 'mol', tol: 0.015,
        solution: `V = ${sf(Vt, 3)} L. Q = (${nB}/${sf(Vt, 3)})<sup>2</sup>/(${nA}/${sf(Vt, 3)}) = ${sf(nB ** 2 / (nA * Vt), 3)} &lt; K → forward. ((${nB} + 2x)/${sf(Vt, 3)})<sup>2</sup>/((${nA} − x)/${sf(Vt, 3)}) = 4.61×10<sup>−3</sup> → (${nB} + 2x)<sup>2</sup> = ${sf(K * Vt, 4)}(${nA} − x) → x = ${sf(x, 3)} mol → n<sub>NO2</sub> = <b>${sf(ans)} mol</b> (n<sub>N2O4</sub> = ${sf(nA - x, 3)} mol).` };
    }},
    { id: 'u5l2q18', diff: 3, type: 'multi', src: 'PP 15.43', prompt: `${RXN('2{Cr^3+}(aq) + Cd(s) ⇌ 2{Cr^2+}(aq) + {Cd^2+}(aq)', 'K<sub>c</sub> = 0.288')}Cadmium metal is added to 0.350 L of an aqueous solution in which [{Cr^3+}] = 1.00 M. Find:`,
      parts: [{ label: '(a)', prompt: '[{Cr^3+}] at equilibrium (M)', type: 'num', answer: 0.4858 }, { label: '(b)', prompt: '[{Cd^2+}] at equilibrium (M)', type: 'num', answer: 0.2571 }, { label: '(c)', prompt: 'minimum mass of Cd needed (g)', type: 'num', answer: 10.11 }],
      solution: 'Cd(s) is left out of K. ICE: [{Cr^3+}] = 1.00 − 2x, [{Cr^2+}] = 2x, [{Cd^2+}] = x. (2x)<sup>2</sup>x/(1.00 − 2x)<sup>2</sup> = 0.288 → 4x<sup>3</sup> = 0.288(1 − 2x)<sup>2</sup>. Solve by trial (cubic): x = 0.257. (a) <b>0.486 M</b>; [{Cr^2+}] = 0.514 M; (b) <b>0.257 M</b>. (c) Cd consumed = 0.257 × 0.350 = 0.0900 mol × 112.41 = <b>10.1 g</b>: at least this much must be added so that some solid remains.' },
    { id: 'u5l2q19', diff: 2, type: 'multi', src: 'PP 15.51', gen: R => {
      const K = R.sig(5, 50, 3); const p = R.sig(0.02, 0.2, 3); const O = Math.cbrt(K * p * p);
      return { prompt: `${RXN('4{KO2}(s) + 2{CO2}(g) ⇌ 2{K2CO3}(s) + 3{O2}(g)', `K<sub>p</sub> = ${sf(K)} at 25 °C (pressures in atm)`)}{CO2} is added to an evacuated flask containing {KO2}(s); at equilibrium P<sub>CO2</sub> = ${p} atm. Find:`,
        parts: [{ label: '(a)', prompt: 'P<sub>O2</sub> (atm)', type: 'num', answer: O }, { label: '(b)', prompt: 'total gas pressure (atm)', type: 'num', answer: O + p }],
        solution: `Solids drop out: K<sub>p</sub> = P<sub>O2</sub><sup>3</sup>/P<sub>CO2</sub><sup>2</sup> → P<sub>O2</sub> = (${sf(K)} × ${p}<sup>2</sup>)<sup>1/3</sup> = <b>${sf(O)} atm</b>; P<sub>total</sub> = ${sf(O)} + ${p} = <b>${sf(O + p)} atm</b>.` };
    }},
    { id: 'u5l2q20', diff: 3, type: 'num', src: 'PP 15.89', hint: 'How many BaSO<sub>4</sub> come from one {CS2}?', prompt: `${RXN('2{H2S}(g) + {CH4}(g) ⇌ {CS2}(g) + 4{H2}(g)')}` + '{H2S}(g) and {CH4}(g) in mole ratio 2:1 come to equilibrium at 700 °C and 1 atm total. The mixture contains 9.54×10<sup>−3</sup> mol {H2S}. The {CS2} was converted to {H2SO4} and then to {BaSO4}: 1.42×10<sup>−3</sup> mol {BaSO4}. K<sub>p</sub> (atm)?',
      answer: 3.335e-4, tol: 0.03,
      solution: 'Each {CS2} has 2 S → 2 {BaSO4}, so n<sub>CS2</sub> = x = 7.10×10<sup>−4</sup> mol (not 1.42×10<sup>−3</sup>!). Start 2a {H2S}, a {CH4}: 2a − 2x = 9.54×10<sup>−3</sup> → a = 5.48×10<sup>−3</sup>. Equilibrium: {H2S} 9.54×10<sup>−3</sup>, {CH4} 4.77×10<sup>−3</sup>, {CS2} 7.10×10<sup>−4</sup>, {H2} 2.84×10<sup>−3</sup>; total 0.01786 mol. With P = 1 atm, P<sub>i</sub> = y<sub>i</sub>: K<sub>p</sub> = (0.03975)(0.1590)<sup>4</sup>/[(0.5342)<sup>2</sup>(0.2671)] = <b>3.3×10<sup>−4</sup></b>.' },
    { id: 'u5l2q21', diff: 3, type: 'num', src: 'PP 15.95', hint: 'Convert K<sub>c</sub> to K<sub>p</sub> (atm, Δn = −2), then a pressure ICE from P<sub>CO</sub> = 35.0 and P<sub>H2</sub> = 65.0 atm.', prompt: `${RXN('CO(g) + 2{H2}(g) ⇌ {CH3OH}(g)', 'K<sub>c</sub> = 14.5 at 483 K')}` + 'Synthesis gas of 35.0 mol% CO and 65.0 mol% {H2} at a total pressure of 100.0 atm and 483 K is allowed to come to equilibrium (rigid vessel). Partial pressure of {CH3OH} (atm)?',
      answer: 24.53, tol: 0.03,
      solution: 'K<sub>p</sub> = K<sub>c</sub>(RT)<sup>−2</sup> = 14.5/(0.08206 × 483)<sup>2</sup> = 9.23×10<sup>−3</sup> (atm). ICE: CO 35.0 − x, {H2} 65.0 − 2x, {CH3OH} x. x/[(35.0 − x)(65.0 − 2x)<sup>2</sup>] = 9.23×10<sup>−3</sup>. Solve by trial (cubic): <b>x = 24.5 atm</b>.' },
  ],
};

/* ---------------- 5.3 ---------------- */
const LC = { // disturbance → shift (+1 forward, −1 reverse, 0 none); needs the reaction object
  add: { t: o => `adding more {${o.rg}} at constant volume`, s: () => 1, why: 'a reactant was added; the system uses some of it up' },
  addP: { t: o => `adding more {${o.pg}} at constant volume`, s: () => -1, why: 'a product was added; the system uses some of it up' },
  remP: { t: o => `removing some {${o.pg}} at constant volume`, s: () => 1, why: 'a product was removed; the system makes more' },
  addS: { t: o => `adding more {${o.sol}}(s)`, s: () => 0, why: 'a pure solid is not in K, so Q doesn\'t change' },
  Tup: { t: () => 'raising the temperature', s: o => sgn(o.dH), why: 'heat acts like a reactant of an endothermic reaction (a product of an exothermic one); K changes' },
  Tdn: { t: () => 'lowering the temperature', s: o => -sgn(o.dH), why: 'removing heat favours the exothermic direction; K changes' },
  Vdn: { t: () => 'decreasing the volume (compressing)', s: o => -sgn(o.dn), why: 'higher pressure favours the side with fewer moles of gas' },
  Vup: { t: () => 'increasing the volume', s: o => sgn(o.dn), why: 'lower pressure favours the side with more moles of gas' },
  inV: { t: () => 'adding argon at constant volume and temperature', s: () => 0, why: 'partial pressures (and concentrations) of the reacting gases are unchanged, so Q = K still (midterm Q5 idea)' },
  inP: { t: () => 'adding argon at constant total pressure', s: o => sgn(o.dn), why: 'the volume has to increase, which lowers every partial pressure: like an expansion' },
  cat: { t: () => 'adding a catalyst', s: () => 0, why: 'a catalyst speeds up both directions equally; it does not change K or the position of equilibrium' },
};
const L3 = {
  id: 'u5l3', title: '5.3 Net direction of change: Q, Le Chatelier & van \'t Hoff',
  outcomes: ['Use Q vs K to predict the direction of change', 'Apply Le Chatelier to changes in concentration, volume, pressure (three ways) and temperature', 'Use the van \'t Hoff equation to find K at a new T, or ΔH', 'Connect van \'t Hoff to Clausius–Clapeyron and Arrhenius'],
  notes: `
<h2>The reaction quotient Q</h2>
<p>Q has the same form as K (Q<sub>c</sub> with concentrations, Q<sub>p</sub> with partial pressures) but uses the <b>current</b> values, not necessarily equilibrium ones. K is a single number at a given T; Q changes as the reaction proceeds until Q = K.</p>
<table><tr><th>Q<sub>c</sub></th><th>meaning</th></tr><tr><td>0</td><td>only reactants present → goes forward</td></tr><tr><td>&lt; K<sub>c</sub></td><td>too few products → net <b>forward</b></td></tr><tr><td>= K<sub>c</sub></td><td>at equilibrium, no net change</td></tr><tr><td>&gt; K<sub>c</sub></td><td>too many products → net <b>reverse</b></td></tr><tr><td>→ ∞</td><td>only products present → goes in reverse</td></tr></table>
${EX('Concept Check 5.3', 'A 40.0 L reactor starts with 0.80 mol {N2}, 2.40 mol {H2} and 0.40 mol {NH3}; {N2} + 3{H2} ⇌ 2{NH3}, K<sub>c</sub> = 0.5. What happens?',
  'Concentrations: 0.0200, 0.0600, 0.0100 M. Q = 0.0100<sup>2</sup>/(0.0200 × 0.0600<sup>3</sup>) = 23 &gt; 0.5 → <b>{NH3} decomposes</b>. Use concentrations, not moles: with moles you would get Q = 0.014 and the wrong direction.')}
${EX('Problem 5.6', 'Is a mixture of 0.0205 mol {NO2}(g) and 0.750 mol {N2O4}(g) in a 5.25 L flask at 25 °C at equilibrium? If not, which way does it go? {N2O4}(g) ⇌ 2{NO2}(g), K<sub>c</sub> = 4.61×10<sup>−3</sup>.',
  '[{NO2}] = 0.0205/5.25 = 3.905×10<sup>−3</sup> M; [{N2O4}] = 0.750/5.25 = 0.1429 M. Q<sub>c</sub> = (3.905×10<sup>−3</sup>)<sup>2</sup>/0.1429 = 1.07×10<sup>−4</sup> &lt; K<sub>c</sub> → not at equilibrium; the <b>forward</b> reaction proceeds (more {NO2} forms). With moles instead of mol/L you would get Q = 5.6×10<sup>−4</sup>: same direction here, but only by luck.')}
${CHECK('u5l3q2')}
<h2>Le Chatelier's principle</h2>
<p>"When an equilibrium system is subjected to a change in temperature, pressure or concentration of a reacting species, the system responds by attaining a new equilibrium that partially offsets the impact of the change."</p>
<ul><li><b>Concentration</b> (constant V): add a species → the reaction consumes some of it; remove one → the reaction makes more. K is unchanged; only Q moved. Adding a pure solid or liquid does nothing.</li>
<li><b>Volume</b>: decreasing V raises every concentration/partial pressure → shift toward the side with <b>fewer moles of gas</b>. If Δn<sub>gas</sub> = 0, no shift.</li>
<li><b>Pressure can be changed three ways:</b> (1) add or remove a gaseous reactant or product (= a concentration change); (2) change the volume (above); (3) add an inert gas. At <b>constant V</b> an inert gas changes nothing: the partial pressures of the reacting gases stay the same. At constant total P, the volume must grow, so it acts like an expansion.</li>
<li>Of these disturbances, <b>temperature</b> is the only one that alters <b>K</b>. (K belongs to one reaction <i>as written</i>: a different reaction, or the same one reversed or multiplied, has a different K, as in Lesson 5.2.) Treat heat as a reactant (endothermic, ΔH &gt; 0) or a product (exothermic, ΔH &lt; 0).</li></ul>
${TRAP('Adding an inert gas at constant V and T: total pressure goes up, but the reacting gases\' partial pressures do not, so there is <b>no shift</b>. Same idea as midterm Q5.', 'Midterm trap')}
<table><tr><th>Reaction</th><th>K<sub>p</sub></th><th>T ↑ shifts toward</th></tr>
<tr><td>{CH4} + {H2O} ⇌ 3{H2} + CO (endothermic)</td><td>2.679 at 649 °C; 6755 at 982 °C</td><td><b>products</b> (K grows)</td></tr>
<tr><td>{N2} + 3{H2} ⇌ 2{NH3} (exothermic)</td><td>0.0902 at 227 °C; 9.71×10<sup>−8</sup> at 827 °C</td><td><b>reactants</b> (K shrinks)</td></tr></table>
${EX('Concept Check 5.4 and 5.5', '(a) {N2O4} ⇌ 2{NO2}: exothermic or endothermic? (b) 2C(s) + {O2}(g) ⇌ 2CO(g) is exothermic. Effect on the amount of CO of: adding {O2}; adding C; raising T; decreasing V; adding {N2} at constant V and T?',
  '(a) <b>Endothermic</b>: it breaks the N–N bond, and the mixture gets browner ({NO2}) when heated. (b) Adding {O2}: <b>increase</b>. Adding C(s): <b>no effect</b> (solid). Raising T: <b>decrease</b> (exothermic). Decreasing V: <b>decrease</b> (1 mol gas on the left vs 2 on the right). Adding {N2} at constant V: <b>no effect</b>.')}
${CHECK('u5l3q3')}
<h2>The van 't Hoff equation</h2>
${EQ('ln[[K_(2) || K_(1)]] = −[[ΔH° || R]]([[1 || T_(2)]] − [[1 || T_(1)]]) &nbsp;&nbsp;&nbsp; R = 8.314 J·mol<sup>−1</sup>K<sup>−1</sup>, ΔH in J/mol, T in K', [["K<sub>1</sub>, K<sub>2</sub>", "<b>equilibrium</b> constants of the same reaction at T<sub>1</sub>, T<sub>2</sub> " + NB("not rate constants")], ["ΔH°", "standard enthalpy of reaction (J/mol)"]])}
<ul><li>It agrees with Le Chatelier: if ΔH &gt; 0 and T<sub>2</sub> &gt; T<sub>1</sub>, then (1/T<sub>2</sub> − 1/T<sub>1</sub>) &lt; 0, so ln(K<sub>2</sub>/K<sub>1</sub>) &gt; 0 and K increases.</li>
<li><b>Clausius–Clapeyron is a special case</b>: for liquid ⇌ vapour, K = P<sup>vap</sup> (the liquid is left out) and ΔH = ΔH<sub>vap</sub>.</li>
<li><b>Same form as Arrhenius</b> because K = k<sub>f</sub>/k<sub>r</sub>: each k follows Arrhenius, so ln K has slope −(E<sub>a,f</sub> − E<sub>a,r</sub>)/R and ΔH = E<sub>a,f</sub> − E<sub>a,r</sub>.</li></ul>
${EX('From the table above', 'Use the two {CH4}/{H2O} K<sub>p</sub> values to estimate ΔH°.',
  'ln(6755/2.679) = 7.833. 1/1255.15 − 1/922.15 = −2.877×10<sup>−4</sup> K<sup>−1</sup>. ΔH = −8.314 × 7.833/(−2.877×10<sup>−4</sup>) = <b>+226 kJ/mol</b>, endothermic, as expected. The {NH3} data give −105 kJ/mol.')}
${CHECK('u5l3q5')}
`,
  questions: [
    { id: 'u5l3q1', diff: 2, type: 'mcq', src: 'Q vs K', gen: R => {
      const K = R.sig(0.05, 5, 3); const f = R.pick([R.sig(0.05, 0.3, 2), R.sig(3, 20, 2)]);
      const n2 = R.sig(0.1, 1.5, 3), h2 = R.sig(0.1, 1.5, 3); const nh3 = +Math.sqrt(f * K * n2 * h2 ** 3).toPrecision(3); const Q = nh3 ** 2 / (n2 * h2 ** 3);
      return { prompt: `${RXN('{N2}(g) + 3{H2}(g) ⇌ 2{NH3}(g)', `K<sub>c</sub> = ${sf(K)}`)}A vessel contains [{N2}] = ${n2} M, [{H2}] = ${h2} M and [{NH3}] = ${nh3} M. What happens?`,
        choices: ['The reaction proceeds forward (more {NH3} forms)', 'The reaction proceeds in reverse ({NH3} decomposes)', 'The mixture is already at equilibrium'], answer: Q < K ? 0 : 1, fixed: true,
        solution: `Q = ${nh3}<sup>2</sup>/(${n2} × ${h2}<sup>3</sup>) = ${sf(Q)}. Q ${Q < K ? '&lt;' : '&gt;'} K = ${sf(K)} → <b>${Q < K ? 'forward' : 'reverse'}</b>.` };
    }},
    { id: 'u5l3q2', diff: 2, type: 'mcq', src: 'Problem 5.6 / Concept Check 5.3', hint: 'Convert moles to mol/L before calculating Q.', gen: R => {
      const K = 4.61e-3; const V = R.pick([1.00, 2.50, 5.25, 10.0]); const nA = R.sig(0.2, 1.5, 3); const f = R.pick([R.sig(0.05, 0.4, 2), R.sig(2.5, 15, 2)]);
      const nB = +Math.sqrt(f * K * nA * V).toPrecision(3); const Q = (nB / V) ** 2 / (nA / V);
      return { prompt: `${RXN('{N2O4}(g) ⇌ 2{NO2}(g)', 'K<sub>c</sub> = 4.61×10<sup>−3</sup> at 25 °C')}Is a mixture of ${nB} mol {NO2}(g) and ${nA} mol {N2O4}(g) in a ${sf(V)} L flask at 25 °C at equilibrium?`,
        choices: ['No: the forward reaction proceeds ({N2O4} → {NO2})', 'No: the reverse reaction proceeds ({NO2} → {N2O4})', 'Yes, it is at equilibrium'], answer: Q < K ? 0 : 1, fixed: true,
        solution: `Q = (${nB}/${sf(V)})<sup>2</sup>/(${nA}/${sf(V)}) = ${sf(Q)} ${Q < K ? '&lt;' : '&gt;'} K = 4.61×10<sup>−3</sup> → <b>${Q < K ? 'forward' : 'reverse'}</b>. (Using moles instead of mol/L would ${V === 1 ? 'happen to give the same Q here, because V = 1 L' : 'give a different Q, because Δn ≠ 0'}.)` };
    }},
    { id: 'u5l3q3', diff: 2, type: 'mcq', src: 'Le Chatelier (Concept Check 5.5 / PP 15.57)', gen: R => {
      const o = R.pick(RXH); const [l, r] = o.r; const gl = l.filter(s => s[2] === 'g'), gr = r.filter(s => s[2] === 'g'); const sol = l.concat(r).find(s => s[2] === 's');
      const obj = { dH: o.dH, dn: dn(l, r), rg: gl.length ? R.pick(gl)[1] : null, pg: gr.length ? R.pick(gr)[1] : null, sol: sol && sol[1] };
      const keys = Object.keys(LC).filter(k => !(k === 'addS' && !obj.sol) && !((k === 'add') && !obj.rg) && !((k === 'addP' || k === 'remP') && !obj.pg));
      const k = R.pick(keys); const s = LC[k].s(obj);
      const pool = l.concat(r).filter(x => x[2] === 'g' && x[1] !== (k === 'add' ? obj.rg : k === 'addP' || k === 'remP' ? obj.pg : null));
      if (!pool.length) return { prompt: `For ${rxn(l, r)} (ΔH = ${o.dH} kJ/mol), what is the effect of ${LC.cat.t(obj)} on the position of equilibrium?`, choices: ['shifts toward products', 'shifts toward reactants', 'no effect'], answer: 2, fixed: true, solution: LC.cat.why + '.' };
      const tgt = R.pick(pool); const isP = r.includes(tgt); const eff = s * (isP ? 1 : -1);
      return { prompt: `For the equilibrium ${rxn(l, r)}, ΔH° = ${o.dH > 0 ? '+' : ''}${o.dH} kJ/mol. What is the effect of ${LC[k].t(obj)} on the <b>amount</b> (moles) of {${tgt[1]}}?`,
        choices: ['increases', 'decreases', 'no effect'], answer: eff > 0 ? 0 : eff < 0 ? 1 : 2, fixed: true,
        solution: `${LC[k].why[0].toUpperCase() + LC[k].why.slice(1)}${['Vdn', 'Vup', 'inP'].includes(k) ? ` (Δn<sub>gas</sub> = ${obj.dn}${obj.dn === 0 ? ': equal gas moles on both sides, so neither is favoured' : ''})` : ''}. Shift: <b>${s > 0 ? 'forward' : s < 0 ? 'reverse' : 'none'}</b> → {${tgt[1]}} (a ${isP ? 'product' : 'reactant'}) <b>${eff > 0 ? 'increases' : eff < 0 ? 'decreases' : 'is unchanged'}</b>.` };
    }},
    { id: 'u5l3q4', diff: 2, type: 'mcq', src: '5.3 notes (K vs T data)', gen: R => {
      const o = R.pick(RXH.filter(x => !x.r[0].concat(x.r[1]).some(s => s[2] === 's'))); const T1 = R.pick([500, 600, 700]), T2 = T1 + R.pick([100, 200, 300]);
      const K1 = R.sig(0.01, 50, 3); const K2 = K1 * exp(-o.dH * 1000 / 8.314 * (1 / T2 - 1 / T1));
      return { prompt: `For ${rxn(...o.r)}, K<sub>p</sub> = ${sf(K1)} at ${T1} K and ${sf(K2)} at ${T2} K. The forward reaction is:`,
        choices: ['endothermic', 'exothermic', 'impossible to tell from these data'], answer: o.dH > 0 ? 0 : 1, fixed: true,
        solution: `K ${K2 > K1 ? 'increases' : 'decreases'} as T increases → heating favours the ${K2 > K1 ? 'products' : 'reactants'} → the forward reaction is <b>${o.dH > 0 ? 'endothermic' : 'exothermic'}</b>.` };
    }},
    { id: 'u5l3q5', diff: 2, type: 'num', src: 'van \'t Hoff', gen: R => {
      const o = R.pick(RXH); const T1 = R.pick([298, 400, 500, 600, 700]); const T2 = T1 + R.pick([-100, 50, 100, 150, 200, 300]); const K1 = R.sig(0.01, 100, 3);
      const K2 = K1 * exp(-o.dH * 1000 / 8.314 * (1 / T2 - 1 / T1));
      return { prompt: `For ${rxn(...o.r)}, ΔH° = ${o.dH > 0 ? '+' : ''}${o.dH} kJ/mol and K<sub>p</sub> = ${sf(K1)} at ${T1} K. Assuming ΔH° is constant, what is K<sub>p</sub> at ${T2} K?`, answer: K2,
        solution: `ln(K<sub>2</sub>/K<sub>1</sub>) = −(${o.dH * 1000}/8.314)(1/${T2} − 1/${T1}) = ${sf(ln(K2 / K1), 4)} → K<sub>2</sub> = ${sf(K1)} × e<sup>${sf(ln(K2 / K1), 4)}</sup> = <b>${sf(K2)}</b>. ${(o.dH > 0) === (T2 > T1) ? 'K grows' : 'K shrinks'}, consistent with Le Chatelier.` };
    }},
    { id: 'u5l3q6', diff: 3, type: 'num', src: 'van \'t Hoff (ΔH from two K)', hint: 'ΔH = −R ln(K<sub>2</sub>/K<sub>1</sub>)/(1/T<sub>2</sub> − 1/T<sub>1</sub>); keep the sign.', gen: R => {
      const o = R.pick(RXH); const c1 = R.pick([227, 350, 427, 500, 649]); const c2 = c1 + R.pick([150, 250, 333, 400]); const T1 = c1 + 273.15, T2 = c2 + 273.15;
      const K1 = R.sig(0.01, 50, 3); const K2 = +(K1 * exp(-o.dH * 1000 / 8.314 * (1 / T2 - 1 / T1))).toPrecision(3); const dH = -8.314 * ln(K2 / K1) / (1 / T2 - 1 / T1) / 1000;
      return { prompt: `For ${rxn(...o.r)}, K<sub>p</sub> = ${sf(K1)} at ${c1} °C and ${sf(K2)} at ${c2} °C. Estimate ΔH° (kJ/mol), assuming it is constant over this range.`, answer: dH, unit: 'kJ/mol',
        solution: `T<sub>1</sub> = ${T1.toFixed(2)} K, T<sub>2</sub> = ${T2.toFixed(2)} K. ln(K<sub>2</sub>/K<sub>1</sub>) = ${sf(ln(K2 / K1), 4)}; 1/T<sub>2</sub> − 1/T<sub>1</sub> = ${sf(1 / T2 - 1 / T1, 4)} K<sup>−1</sup>. ΔH = −8.314 × ${sf(ln(K2 / K1), 4)}/(${sf(1 / T2 - 1 / T1, 4)}) = <b>${sf(dH)} kJ/mol</b> (${dH > 0 ? 'endothermic: K rises with T' : 'exothermic: K falls with T'}).` };
    }},
    { id: 'u5l3q7', diff: 2, type: 'mcq', src: 'PP 15.64', prompt: `For which reactions does the extent of the forward reaction increase with increasing temperature?${RXLIST([['(a)', 'NO ⇌ ½{N2} + ½{O2}', '−90.2'], ['(b)', '{SO3} ⇌ {SO2} + ½{O2}', '+98.9'], ['(c)', '{N2H4} ⇌ {N2} + 2{H2}', '−95.4'], ['(d)', '{COCl2} ⇌ CO + {Cl2}', '+108.3']], ['', 'Reaction', 'ΔH° (kJ/mol)'])}`,
      choices: ['(b) and (d)', '(a) and (c)', 'all four', '(b) only', 'none of them'], answer: 0, solution: 'Raising T favours the endothermic direction, so only reactions with ΔH° &gt; 0 go further forward: <b>(b) and (d)</b>. Their K increases with T (van \'t Hoff).' },
    { id: 'u5l3q8', diff: 3, type: 'multi', src: 'PP 15.57', prompt: `${RXN('3Fe(s) + 4{H2O}(g) ⇌ {Fe3O4}(s) + 4{H2}(g)', 'Δ<sub>r</sub>H° = −150 kJ')}` + 'Effect on the amount of {H2} at equilibrium of:',
      parts: [['(a)', 'raising the temperature', 1], ['(b)', 'adding more {H2O}(g) at constant volume', 0], ['(c)', 'doubling the volume of the container', 2], ['(d)', 'adding a catalyst', 2]].map(([label, prompt, answer]) => ({ label, prompt, type: 'mcq', choices: ['increases', 'decreases', 'no effect'], answer, fixed: true })),
      solution: '(a) Exothermic → heating shifts it back: <b>decreases</b>. (b) More reactant → forward: <b>increases</b>. (c) 4 mol gas on each side (solids don\'t count), so a volume change causes <b>no shift</b>. (d) A catalyst changes only the rate: <b>no effect</b>.' },
  ],
};

addUnit({ id: 'u5', num: 5, short: 'Unit 5 · Chemical Equilibrium', title: 'Unit 5: Equilibrium in Reactive Systems', isNew: true, examSize: 14,
  intro: 'New since Tutorial 8. Equilibrium constants (K<sub>c</sub>, K<sub>p</sub>), properties of K and ICE-table calculations, then Q, Le Chatelier and van \'t Hoff. The course uses K<sub>p</sub> in <b>bar</b> with R = 0.08314 L·bar/(mol·K); a few Petrucci practice problems ask for atm, and they say so.',
  lessons: [L1, L2, L3] });
})();
