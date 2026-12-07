/* Unit 3 — Rate of Reactions (course convention: R = −(1/a) d[A]/dt = k[A]^n) */
'use strict';
(function () {
const ln = Math.log, exp = Math.exp;
const kUnits = n => n === 0 ? 'M/s' : n === 1 ? '1/s' : n === 2 ? '1/(M·s)' : `M<sup>${1 - n}</sup>/s`;
const ordWord = n => ({ 0: 'zero', 0.5: 'one-half', 1: 'first', 1.5: 'three-halves', 2: 'second', '-1': 'negative first' })[n];
const profile = (r, ts, p, cat) => {
  // energy profile svg: r, ts, p in kJ/mol (0..max)
  const W = 420, H = 220, top = 20, bot = 190; const mx = Math.max(r, ts, p) * 1.1, mn = Math.min(r, p, 0) - 10;
  const Y = e => bot - (e - mn) / (mx - mn) * (bot - top);
  const path = (peak, cls, dash) => `<path d="M40 ${Y(r)} H110 C170 ${Y(r)}, 170 ${Y(peak)}, 210 ${Y(peak)} S 250 ${Y(p)}, 310 ${Y(p)} H390" class="${cls}" ${dash ? 'stroke-dasharray="6 4" stroke="var(--c3)"' : ''} fill="none" stroke-width="2.2"/>`;
  return `<figure class="fig"><svg class="diag" viewBox="0 0 ${W} ${H}">
  <line x1="30" y1="${bot + 6}" x2="400" y2="${bot + 6}" class="ax"/><line x1="30" y1="10" x2="30" y2="${bot + 6}" class="ax"/>
  <text x="215" y="${H - 4}" class="lbl" text-anchor="middle">reaction progress →</text><text x="14" y="110" class="lbl" transform="rotate(-90 14 110)" text-anchor="middle">energy</text>
  ${path(ts, 'ln')}${cat ? path(cat, '', true) : ''}
  <line x1="120" y1="${Y(r)}" x2="120" y2="${Y(ts)}" stroke="var(--c2)" stroke-width="1.5"/><text x="124" y="${(Y(r) + Y(ts)) / 2}" class="sl" fill="var(--c2)">E<tspan dy="3" font-size="9">a</tspan></text>
  <line x1="350" y1="${Y(r)}" x2="350" y2="${Y(p)}" stroke="var(--c4)" stroke-width="1.5"/><text x="354" y="${(Y(r) + Y(p)) / 2}" class="sl" fill="var(--c4)">ΔH</text>
  <line x1="300" y1="${Y(r)}" x2="390" y2="${Y(r)}" class="guide"/>
  <text x="45" y="${Y(r) - 6}" class="txt">reactants</text><text x="315" y="${Y(p) + 16}" class="txt">products</text><text x="190" y="${Y(ts) - 6}" class="txt">transition state</text>
  ${cat ? `<text x="200" y="${Y(cat) + 16}" class="sl" fill="var(--c3)">catalysed</text>` : ''}</svg>
  <figcaption>Exothermic profile: products lie below reactants (ΔH &lt; 0). A catalyst (dashed) lowers E<sub>a</sub> but not ΔH.</figcaption></figure>`;
};

/* ---------------- 3.1 ---------------- */
const L1 = {
  id: 'u3l1', title: '3.1 Collision theory & measuring rates',
  outcomes: ['State the three requirements for a reaction to occur', 'Read a reaction energy profile (E<sub>a</sub>, ΔH, catalyst)', 'Relate rates of change of different species through stoichiometry'],
  notes: `
<h2>What has to happen for molecules to react</h2>
<ol><li>The molecules must <b>collide</b>.</li><li>With <b>enough energy</b> — at least the activation energy E<sub>a</sub> — to break bonds.</li><li>With the <b>correct orientation</b> so the right atoms meet.</li></ol>
<p>Only a tiny fraction of collisions satisfy all three, which is why rates vary so much.</p>
<h2>Energy profiles</h2>
${profile(40, 130, 0, 80)}
<ul><li><b>Activation energy E<sub>a</sub></b>: energy barrier from reactants to the transition state (activated complex).</li>
<li>Breaking bonds <b>absorbs</b> energy; forming bonds <b>releases</b> it.</li>
<li><b>ΔH</b> = H<sub>products</sub> − H<sub>reactants</sub>. Exothermic: ΔH &lt; 0 (products lower). Endothermic: ΔH &gt; 0.</li>
<li>E<sub>a,reverse</sub> = E<sub>a,forward</sub> − ΔH.</li>
<li>Higher T → a larger fraction of molecules have energy ≥ E<sub>a</sub> (the right tail of the Maxwell–Boltzmann curve grows).</li>
<li>A <b>catalyst</b> provides an alternative pathway with lower E<sub>a</sub>; it speeds up forward and reverse equally and does not change ΔH or the equilibrium position. It is not consumed.</li></ul>
${CHECK('u3l1q6')}
<h2>Factors affecting rate</h2>
<table><tr><th>Factor</th><th>Why (in terms of the three requirements)</th></tr>
<tr><td>↑ concentration (or partial pressure)</td><td>more collisions per second</td></tr>
<tr><td>↑ temperature</td><td>more collisions and, far more importantly, a larger fraction with E ≥ E<sub>a</sub></td></tr>
<tr><td>catalyst</td><td>lower E<sub>a</sub> → larger fraction of collisions are effective</td></tr>
<tr><td>physical state / surface area</td><td>reactions involving solids happen only at the surface; grinding (coal dust!) or stirring increases contact → faster</td></tr></table>
<h2>Rate of reaction</h2>
<p>For aA + bB → cC + dD, reactants are consumed (negative d[ ]/dt) and products formed (positive). Divide by coefficients so every species gives the same number:</p>
${EQ('R = −[[1 || a]][[d[A] || dt]] = −[[1 || b]][[d[B] || dt]] = [[1 || c]][[d[C] || dt]] = [[1 || d]][[d[D] || dt]]', [["R", "rate of reaction (M/s), one value for the whole reaction " + NB("not the gas constant R (8.314)")], ["a, b, c, d", "coefficients in aA + bB → cC + dD"], ["d[A]/dt", "how fast [A] changes; negative for a reactant, hence the minus sign"]])}
${TRAP('Watch signs and factors. If R = 2.0×10<sup>−5</sup> M/s for C<sub>2</sub>H<sub>4</sub>Br<sub>2</sub> + 3 KI → …, then d[KI]/dt = −3R = <b>−6.0×10<sup>−5</sup> M/s</b> (negative: consumed).', 'Concept 3.2')}
<p>The rate generally decreases as reactants are used up. The <b>average</b> rate over an interval is −Δ[A]/(aΔt); the <b>instantaneous</b> rate is the slope of the tangent to the [A]–t curve.</p>
${plot({ x: [0, 1000], y: [0, 1.0], xlabel: 't (s)', ylabel: '[A] (M)', xticks: [0, 250, 500, 750, 1000], yticks: [0, 0.5, 1.0], series: [{ f: t => 1 / (1 + 0.05 * t) }, { f: t => 0.444 - 0.01 * 0.444 * 0.444 * 50 * (t - 25), dash: true, label: 'tangent at 25 s', labelAt: [60, 0.6] }], caption: 'Data from the notes: [A] falls quickly at first, then slowly. The tangent slope is the instantaneous d[A]/dt.' })}
${EX('Practice 3.1', 'A + 2B → 2C. At [A] = 0.3580 M the rate is 1.76×10<sup>−5</sup> M/s. (a) Rate of formation of C? (b) [A] one minute later (assume constant rate)?', '(a) d[C]/dt = 2R = <b>3.52×10<sup>−5</sup> M/s</b>. (b) [A] = 0.3580 − 1.76×10<sup>−5</sup> × 60 = <b>0.3569 M</b>.')}
`,
  questions: [
    { id: 'u3l1q1', diff: 1, type: 'multi', src: 'Petrucci 20.1', gen: R => {
      const [a, b, c, d] = [R.pick([1, 2, 3]), R.pick([1, 2]), R.pick([1, 2]), R.pick([1, 2, 3])]; const rA = R.sig(1, 9, 2) * 1e-4;
      const co = k => k === 1 ? '' : k + ' ';
      return { prompt: `${RXN(`${co(a)}A + ${co(b)}B → ${co(c)}C + ${co(d)}D`)}A is disappearing at ${sf(rA, 2)} M/s.`, parts: [
        { label: '(a)', prompt: 'rate of reaction R', type: 'num', unit: 'M/s', answer: rA / a }, { label: '(b)', prompt: 'rate of disappearance of B', type: 'num', unit: 'M/s', answer: rA * b / a }, { label: '(c)', prompt: 'rate of formation of D', type: 'num', unit: 'M/s', answer: rA * d / a }],
        solution: `R = (1/${a})(${sf(rA, 2)}) = ${sf(rA / a)} M/s. −d[B]/dt = ${b}R = ${sf(rA * b / a)}; d[D]/dt = ${d}R = ${sf(rA * d / a)} M/s.` };
    }},
    { id: 'u3l1q2', diff: 1, type: 'mcq', src: 'Concept 3.2', gen: R => {
      const rx = R.pick([['{C2H4Br2} + 3 KI → {C2H4} + 2 KBr + {KI3}', 'KI', -3], ['2 {N2O5} → 4 {NO2} + {O2}', '{NO2}', 4], ['2 {N2O5} → 4 {NO2} + {O2}', '{N2O5}', -2], ['{H2} + {I2} → 2 HI', 'HI', 2], ['4 {NH3} + 5 {O2} → 4 NO + 6 {H2O}', '{O2}', -5]]);
      const Rr = R.sig(1, 9, 2) * 1e-5; const ans = rx[2] * Rr;
      const vals = [ans, -ans, Rr / rx[2], -Rr / rx[2], Rr];
      return { prompt: `For ${rx[0]}, the rate of reaction is ${sf(Rr, 2)} M/s. What is d[${rx[1]}]/dt?`, choices: vals.map(v => sf(v, 2) + ' M/s'), answer: 0,
        solution: `d[${rx[1]}]/dt = ν × R with ν = ${rx[2]} (negative for reactants) → <b>${sf(ans, 2)} M/s</b>.` };
    }},
    { id: 'u3l1q3', diff: 1, type: 'num', gen: R => {
      const A0 = R.sig(0.2, 0.9, 4), Rr = R.sig(1, 5, 3) * 1e-5, a = R.pick([1, 2]), t = R.pick([30, 60, 120]);
      return { prompt: `${a === 1 ? '' : a + ' '}A + B → 2 C has rate R = ${sf(Rr)} M/s when [A] = ${A0} M. Assuming the rate stays constant, what is [A] after ${t} s? (Give 4 decimal places.)`, answer: A0 - a * Rr * t, unit: 'M', tol: 0, atol: 0.00006, sig: 4,
        solution: `−d[A]/dt = ${a}R = ${sf(a * Rr)} M/s → [A] = ${A0} − ${sf(a * Rr)} × ${t} = <b>${(A0 - a * Rr * t).toFixed(4)} M</b>` };
    }},
    { id: 'u3l1q4', diff: 1, type: 'mcq', fixed: true, gen: R => {
      const s = R.pick([['the temperature is increased', 0], ['the solution is stirred', 0], ['the HCl concentration is increased', 0], ['the iron is ground into a powder', 0], ['the solution is diluted with water', 1], ['the reaction is cooled in an ice bath', 1]]);
      return { prompt: `${RXN('Fe(s) + 2 HCl(aq) → {FeCl2}(aq) + {H2}(g)')}What happens to the rate when ${s[0]}?`, choices: ['increases', 'decreases', 'stays the same'], answer: s[1], solution: 'More collisions (concentration, stirring, surface area) or more energetic collisions (temperature) increase the rate; dilution and cooling do the opposite.' };
    }},
    { id: 'u3l1q5', diff: 1, type: 'mcq', prompt: 'Which statement about a catalyst is correct?', choices: ['It lowers E<sub>a</sub> for both the forward and reverse reactions without changing ΔH', 'It lowers ΔH, making the reaction more exothermic', 'It increases the fraction of molecules with high kinetic energy', 'It is consumed in the reaction', 'It speeds up only the forward reaction'], answer: 0, solution: 'A catalyst opens a lower-energy pathway; the energies of reactants and products are unchanged, so ΔH is unchanged. It speeds both directions and is regenerated.' },
    { id: 'u3l1q6', diff: 2, type: 'multi', gen: R => {
      const r = R.int(20, 80), ts = r + R.int(40, 150), p = R.int(0, ts - 20);
      return { prompt: `In a reaction energy profile, reactants are at ${r} kJ/mol, the transition state at ${ts} kJ/mol and products at ${p} kJ/mol.`, parts: [
        { label: '(a)', prompt: 'E<sub>a</sub> (forward)', type: 'num', unit: 'kJ/mol', answer: ts - r }, { label: '(b)', prompt: 'E<sub>a</sub> (reverse)', type: 'num', unit: 'kJ/mol', answer: ts - p },
        { label: '(c)', prompt: 'ΔH', type: 'num', unit: 'kJ/mol', answer: p - r, atol: 0.5 }, { label: '(d)', prompt: 'forward reaction is', type: 'mcq', fixed: true, choices: ['exothermic', 'endothermic', 'thermoneutral'], answer: p < r ? 0 : p > r ? 1 : 2 }],
        solution: `E<sub>a,f</sub> = ${ts} − ${r} = ${ts - r}; E<sub>a,r</sub> = ${ts} − ${p} = ${ts - p}; ΔH = ${p} − ${r} = ${p - r} kJ/mol → ${p < r ? 'exothermic' : p > r ? 'endothermic' : 'thermoneutral'}.` };
    }},
    { id: 'u3l1q7', diff: 2, type: 'num', gen: R => {
      const t = [0, 25, 50, 75, 100, 150, 200]; const A = [1.000, 0.444, 0.286, 0.211, 0.167, 0.118, 0.091];
      const i = R.int(0, 5); const j = i + 1;
      return { prompt: `${RXN('A + BC → AB + C')}[A] = ${A[i]} M at ${t[i]} s and ${A[j]} M at ${t[j]} s. Average rate of reaction over this interval (M/s)?`, answer: -(A[j] - A[i]) / (t[j] - t[i]), unit: 'M/s',
        solution: `R = −Δ[A]/Δt = −(${A[j]} − ${A[i]})/(${t[j] - t[i]}) = <b>${sf(-(A[j] - A[i]) / (t[j] - t[i]))} M/s</b>` };
    }},
    { id: 'u3l1q8', diff: 1, type: 'mcq', prompt: 'A lump of coal burns slowly, but coal dust suspended in air can explode. Why?', choices: ['Dust has vastly more surface area in contact with O<sub>2</sub>, so far more collisions occur per second', 'Dust has a lower activation energy than a lump', 'Dust changes ΔH of combustion', 'The lump contains no carbon on its surface', 'Dust particles are at a higher temperature'], answer: 0, solution: 'Reactions of solids occur only at the surface. Same chemistry (same E<sub>a</sub>, ΔH), but many more effective collisions per second.' },
  ],
};

/* ---------------- 3.2 Rate laws ---------------- */
const L2 = {
  id: 'u3l2', title: '3.2 Rate laws & the method of initial rates',
  outcomes: ['Write a differential rate law and interpret orders', 'Find orders and k from initial-rate data', 'Give units of k for any overall order'],
  notes: `
<h2>Differential rate law</h2>
${EQ('R = −[[1 || a]][[d[A] || dt]] = k[A]^(m)[B]^(n)', [["R", "rate of reaction (M/s) " + NB("not the gas constant")], ["k", "rate constant of this reaction " + NB("not K (equilibrium) or k<sub>B</sub>")], ["[A], [B]", "concentrations (mol/L)"], ["m, n", "orders in A and B, found from <b>experiments</b>, not from the coefficients " + NB("not mass, molality or moles")], ["a", "coefficient of A in the balanced equation"]])}
<p>m, n are the <b>orders</b> (found by experiment — <b>not</b> the stoichiometric coefficients); m + n is the overall order; k is the rate constant. Example: H<sub>2</sub> + I<sub>2</sub> → 2HI has R = k[H<sub>2</sub>][I<sub>2</sub>], but H<sub>2</sub> + Br<sub>2</sub> → 2HBr has R = k[H<sub>2</sub>][Br<sub>2</sub>]<sup>1/2</sup>: different reactions can even have different <i>forms</i> of rate law.</p>
${KEY('<b>k belongs to one specific reaction.</b> Two different reactions (say A + B → C and B + C → D) have different k values at the same temperature, often by many orders of magnitude. For <b>one given reaction</b>, k does <b>not</b> change with concentration or time; it changes with <b>temperature</b> (Arrhenius, Lesson 3.4), and also if you add a <b>catalyst</b> (new pathway) or change the <b>solvent</b>. Its numerical value also depends on how the rate is defined (this course divides by the coefficient a), so always check the convention.', 'What k depends on (and what it doesn\'t)')}
${CHECK('u3l2q8')}
${KEY('Doubling [A] multiplies the rate by 2<sup>m</sup>: m = 0 → ×1, m = 1 → ×2, m = 2 → ×4, m = ½ → ×1.41, m = −1 → ×½. In general m = ln(rate ratio)/ln(conc ratio).', 'Reading orders')}
<h2>Units of k</h2>
<p>R is always M/s, so k has units M<sup>1−n</sup>·s<sup>−1</sup> for overall order n: zero → M/s, first → s<sup>−1</sup>, second → M<sup>−1</sup>s<sup>−1</sup>, third → M<sup>−2</sup>s<sup>−1</sup>. With gas pressures, replace M by atm (or kPa, mmHg). <b>The units of k tell you the order</b> (Tutorial 5 P5 relied on this).</p>
<h2>Method of initial rates</h2>
${steps(['Write R = k[A]<sup>m</sup>[B]<sup>n</sup>…', 'Pick two experiments where only one concentration changes; divide the rate laws: R<sub>2</sub>/R<sub>1</sub> = ([A]<sub>2</sub>/[A]<sub>1</sub>)<sup>m</sup>.', 'Repeat for each reactant. If no pair changes only one, divide out the known orders first.', 'Substitute any experiment to get k (with units).'])}
${EX('Concept checks 3.3–3.5', `${RXN('3A + 2B + ½C → D + E')}${DATA(['Expt', '[A]<sub>0</sub> (M)', '[B]<sub>0</sub> (M)', '[C]<sub>0</sub> (M)', 'Initial rate (M/s)'], [[1, '1.0', '1.0', '2.0', '0.16'], [2, '9.0', '1.0', '2.0', '0.48'], [3, '9.0', '0.5', '2.0', '0.12'], [4, '1.0', '1.0', '4.0', '0.16']])}Find each order and k.`,
 '1→2: [A] ×9, R ×3 → 9<sup>m</sup> = 3 → <b>m = ½</b>. 2→3: [B] ×½, R ×¼ → <b>n = 2</b>. 1→4: [C] ×2, R unchanged → <b>order 0 in C</b>. k = 0.16/(1.0<sup>½</sup>·1.0<sup>2</sup>) = <b>0.16 M<sup>−3/2</sup>s<sup>−1</sup></b>. Note none of the orders match the coefficients.')}
${EX('Tutorial 5 P2', `${RXN('2{ClO2}(aq) + 2{OH^-}(aq) → {ClO3^-}(aq) + {ClO2^-}(aq) + {H2O}(l)')}${DATA(['Expt', '[{ClO2}]<sub>0</sub> (M)', '[{OH^-}]<sub>0</sub> (M)', 'Initial rate (M/s)'], [[1, '0.0500', '0.1000', '5.75×10<sup>−2</sup>'], [2, '0.1000', '0.1000', '2.30×10<sup>−1</sup>'], [3, '0.1000', '0.0500', '1.15×10<sup>−1</sup>']])}What is the initial rate when [{ClO2}]<sub>0</sub> = 0.1750 M and [{OH^-}]<sub>0</sub> = 0.0844 M?`, '[ClO<sub>2</sub>] ×2 → R ×4: order 2. [OH<sup>−</sup>] ×½ → R ×½: order 1. k = 0.230/(0.1<sup>2</sup>·0.1) = 230 M<sup>−2</sup>s<sup>−1</sup>. R = 230(0.175)<sup>2</sup>(0.0844) = <b>0.594 M/s</b>.')}
${CHECK('u3l2q1')}
${TIP('Negative orders exist: in OCl<sup>−</sup> + I<sup>−</sup> → OI<sup>−</sup> + Cl<sup>−</sup> (catalysed by OH<sup>−</sup>), halving [OH<sup>−</sup>] doubles the rate → order −1 in OH<sup>−</sup> (Petrucci 20.79).', 'Not just 0, 1, 2')}
`,
  questions: [
    { id: 'u3l2q1', diff: 2, type: 'multi', gen: R => {
      const m = R.pick([0, 1, 2, 1, 2]), n = R.pick([0, 1, 2, 1]); const k = R.sig(0.05, 50, 2);
      const A1 = R.pick([0.10, 0.20, 0.15, 0.050]), B1 = R.pick([0.10, 0.20, 0.30, 0.050]); const fa = R.pick([2, 3]), fb = R.pick([2, 3, 0.5]);
      const rows = [[A1, B1], [A1 * fa, B1], [A1, B1 * fb]].map(([a, b]) => [a, b, k * a ** m * b ** n]);
      const tbl = DATA(['Expt', '[A]<sub>0</sub> (M)', '[B]<sub>0</sub> (M)', 'Initial rate (M/s)'], rows.map((r, i) => [i + 1, sf(r[0], 3), sf(r[1], 3), sf(r[2], 3)]));
      return { prompt: `${RXN('A + 2B → products')}Initial-rate data:${tbl}`, parts: [
        { label: '(a)', prompt: 'order in A', type: 'num', answer: m, atol: 0.05 }, { label: '(b)', prompt: 'order in B', type: 'num', answer: n, atol: 0.05 },
        { label: '(c)', prompt: `k (units ${kUnits(m + n)})`, type: 'num', answer: k, tol: 0.02 }],
        solution: `1→2: [A] ×${fa}, R ×${sf(fa ** m)} → m = ${m}. 1→3: [B] ×${fb}, R ×${sf(fb ** n)} → n = ${n}. k = R<sub>1</sub>/([A]<sup>${m}</sup>[B]<sup>${n}</sup>) = ${sf(rows[0][2])}/(${sf(A1)}<sup>${m}</sup>·${sf(B1)}<sup>${n}</sup>) = <b>${sf(k)} ${kUnits(m + n)}</b>.` };
    }},
    { id: 'u3l2q2', diff: 2, type: 'num', src: 'Tutorial 5 P2 style', gen: R => {
      const m = R.pick([1, 2]), n = R.pick([1, 2]); const k = R.sig(10, 400, 2); const c1 = R.sig(0.05, 0.25, 3), c2 = R.sig(0.03, 0.15, 3);
      return { prompt: `A reaction has rate law R = k[X]<sup>${m}</sup>[Y]<sup>${n}</sup> with k = ${k} ${kUnits(m + n)}. Initial rate when [X]<sub>0</sub> = ${c1} M and [Y]<sub>0</sub> = ${c2} M?`, answer: k * c1 ** m * c2 ** n, unit: 'M/s',
        solution: `R = ${k} × ${c1}<sup>${m}</sup> × ${c2}<sup>${n}</sup> = <b>${sf(k * c1 ** m * c2 ** n)} M/s</b>` };
    }},
    { id: 'u3l2q3', diff: 3, type: 'multi', src: 'Concepts 3.3–3.5 style', hint: 'Orders need not match coefficients, and can be fractional or zero.', gen: R => {
      const m = R.pick([0.5, 1, 2, 1.5]), n = R.pick([2, 1, 0.5]), p = 0; const k = R.sig(0.05, 2, 2);
      const fa = R.pick([4, 9, 16]); const fb = R.pick([0.5, 2]); const fc = 2;
      const rows = [[1.0, 1.0, 2.0], [fa, 1.0, 2.0], [fa, fb, 2.0], [1.0, 1.0, 4.0]].map(r => [...r, k * r[0] ** m * r[1] ** n]);
      return { prompt: `${RXN('3A + 2B + C → D + E')}Initial rates:${DATA(['Expt', '[A]<sub>0</sub> (M)', '[B]<sub>0</sub> (M)', '[C]<sub>0</sub> (M)', 'Initial rate (M/s)'], rows.map((r, i) => [i + 1, r[0].toFixed(1), r[1].toFixed(1), r[2].toFixed(1), sf(r[3], 3)]))}`, parts: [
        { label: '(a)', prompt: 'order in A', type: 'num', answer: m, atol: 0.05 }, { label: '(b)', prompt: 'order in B', type: 'num', answer: n, atol: 0.05 }, { label: '(c)', prompt: 'order in C', type: 'num', answer: 0, atol: 0.05 }, { label: '(d)', prompt: 'k', type: 'num', answer: k }],
        solution: `1→2: [A] ×${fa}, R ×${sf(fa ** m)} → m = ln(${sf(fa ** m)})/ln(${fa}) = ${m}. 2→3: [B] ×${fb}, R ×${sf(fb ** n)} → n = ${n}. 1→4: [C] doubled, R unchanged → 0. k = ${sf(rows[0][3])}/(1.0·1.0) = <b>${sf(k)}</b>.` };
    }},
    { id: 'u3l2q4', diff: 3, type: 'multi', src: 'Petrucci 20.79', prompt: `${RXN('{OCl^-}(aq) + {I^-}(aq) → {OI^-}(aq) + {Cl^-}(aq)', 'in the presence of {OH^-} (not consumed)')}${DATA(['Expt', '[{OCl^-}] (M)', '[{I^-}] (M)', '[{OH^-}] (M)', 'Initial rate (M/s)'], [[1, '0.0040', '0.0020', '1.00', '4.8×10<sup>−4</sup>'], [2, '0.0020', '0.0040', '1.00', '5.0×10<sup>−4</sup>'], [3, '0.0020', '0.0020', '1.00', '2.4×10<sup>−4</sup>'], [4, '0.0020', '0.0020', '0.50', '4.6×10<sup>−4</sup>'], [5, '0.0020', '0.0020', '0.25', '9.4×10<sup>−4</sup>']])}`,
      parts: [{ label: '(a)', prompt: 'order in OCl<sup>−</sup>', type: 'num', answer: 1, atol: 0.1 }, { label: '(b)', prompt: 'order in I<sup>−</sup>', type: 'num', answer: 1, atol: 0.1 }, { label: '(c)', prompt: 'order in OH<sup>−</sup>', type: 'num', answer: -1, atol: 0.1 }, { label: '(d)', prompt: 'overall order', type: 'num', answer: 1, atol: 0.1 }, { label: '(e)', prompt: 'k (s<sup>−1</sup>)', type: 'num', answer: 60, tol: 0.05 }],
      solution: 'OCl<sup>−</sup> ×2 → rate ×2: 1. I<sup>−</sup> ×2 → ×2.08 ≈ 2: 1. OH<sup>−</sup> ×½ → rate ×~2: −1. Overall 1 + 1 − 1 = 1. k = 2.4×10<sup>−4</sup> × 1.00/(0.0020 × 0.0020) = <b>60 s<sup>−1</sup></b>.' },
    { id: 'u3l2q5', diff: 1, type: 'mcq', gen: R => {
      const n = R.pick([0, 1, 2, 3]); const all = ['M/s', '1/s', '1/(M·s)', '1/(M²·s)', 'M²/s'];
      return { prompt: `A reaction is overall ${['zero', 'first', 'second', 'third'][n]} order with concentrations in M and time in s. Units of k?`, choices: all, answer: n, fixed: true, solution: `k has units M<sup>1−n</sup>/s = ${all[n]}.` };
    }},
    { id: 'u3l2q6', diff: 1, type: 'mcq', gen: R => {
      const m = R.pick([0, 0.5, 1, 2, 3]); const f = R.pick([2, 3]);
      const ans = f ** m; const vals = [ans, f, f * f, 1, Math.sqrt(f), f ** 3].filter((v, i, s) => s.findIndex(w => Math.abs(w - v) < 1e-6) === i).slice(0, 5);
      return { prompt: `A reaction is order ${m} in A. If [A] is multiplied by ${f} (all else fixed), the rate is multiplied by:`, choices: vals.map(v => sf(v, 3)), answer: 0, solution: `Factor = ${f}<sup>${m}</sup> = ${sf(ans)}.` };
    }},
    { id: 'u3l2q8', diff: 1, type: 'mcq', src: 'Concept: what k depends on', gen: R => {
      const Q = [
        ['Reaction 1 (A + B → C) and reaction 2 (B + C → D) are run at the same temperature. Which is true of their rate constants?', ['They are generally different: each reaction has its own k (its own A and E<sub>a</sub>)', 'They are equal, because k depends only on temperature', 'They are equal if both reactions have the same overall order', 'They are equal if B has the same concentration in both'], 'k = A·e<sup>−Ea/RT</sup>, and A and E<sub>a</sub> belong to the specific reaction. Same T does not mean same k.'],
        ['For one reaction at constant temperature, the initial [A] is doubled. What happens to k?', ['Nothing: k does not depend on concentration', 'It doubles', 'It changes by a factor of 2<sup>m</sup>, where m is the order in A', 'It halves'], 'The <i>rate</i> changes by 2<sup>m</sup>; k stays the same. For a given reaction k changes with T (or with a catalyst), not with concentration.'],
        ['Which change alters the rate constant k of a given reaction?', ['Adding a catalyst', 'Doubling the concentration of a reactant', 'Letting the reaction run longer', 'Using a bigger container at the same concentrations'], 'A catalyst provides a new pathway with lower E<sub>a</sub>, so k increases. Concentration, time and container size do not change k (temperature does).'],
        ['k for 2HI → H<sub>2</sub> + I<sub>2</sub> is reported once using R = −½ d[HI]/dt and once using R = −d[HI]/dt, at the same T. The two numbers:', ['differ by a factor of 2, because the rate is defined differently', 'are equal, because k depends only on T', 'differ by a factor of 4, because the reaction is second order', 'are equal, because it is the same reaction'], 'Same reaction, same T, but −d[HI]/dt = 2 × (−½ d[HI]/dt), so the second k is twice the first. That is the "ak" in the integrated laws.']];
      const q = R.pick(Q); return { prompt: q[0], choices: q[1], answer: 0, solution: q[2] };
    }},
    { id: 'u3l2q7', diff: 2, type: 'mcq', src: 'Petrucci 20.13', prompt: `${RXN('2NO(g) + {Cl2}(g) → 2NOCl(g)')}${DATA(['Expt', '[NO]<sub>0</sub> (M)', '[{Cl2}]<sub>0</sub> (M)', 'Initial rate (M/s)'], [[1, '0.0125', '0.0255', '2.27×10<sup>−5</sup>'], [2, '0.0125', '0.0510', '4.55×10<sup>−5</sup>'], [3, '0.0250', '0.0255', '9.08×10<sup>−5</sup>']])}What is the rate law?`, choices: ['R = k[NO]<sup>2</sup>[Cl<sub>2</sub>]', 'R = k[NO][Cl<sub>2</sub>]', 'R = k[NO][Cl<sub>2</sub>]<sup>2</sup>', 'R = k[NO]<sup>2</sup>', 'R = k[NO]<sup>2</sup>[Cl<sub>2</sub>]<sup>2</sup>'], answer: 0,
      solution: '[Cl<sub>2</sub>] ×2 → ×2.00: first order. [NO] ×2 → ×4.00: second order. (The textbook prints 9.08×10<sup>−2</sup> for expt 3 — a typo.)' },
  ],
};

/* ---------------- 3.3 Integrated rate laws ---------------- */
const L3 = {
  id: 'u3l3', title: '3.3 Integrated rate laws & half-life',
  outcomes: ['Use the zero-, first- and second-order integrated rate laws (with the stoichiometric coefficient a)', 'Identify the order from a linear plot', 'Solve gas-phase kinetics problems using total pressure'],
  notes: `
<h2>Integrating the rate law</h2>
<p>For aA → products with only A varying: −(1/a)d[A]/dt = k[A]<sup>n</sup>. Separate variables and integrate from [A]<sub>0</sub> at t = 0 to [A]<sub>t</sub> at time t. Here a is the coefficient of the <b>reactant</b> A (never a product's):</p>
<table><tr><th>Order</th><th>Integrated law</th><th>Linear plot</th><th>Slope</th><th>t<sub>½</sub></th><th>k units</th></tr>
<tr><td>0</td><td>[A]<sub>t</sub> = [A]<sub>0</sub> − akt</td><td>[A]<sub>t</sub> vs t</td><td>−ak</td><td>[A]<sub>0</sub>/(2ak)</td><td>M s<sup>−1</sup></td></tr>
<tr><td>1</td><td>ln[A]<sub>t</sub> = ln[A]<sub>0</sub> − akt</td><td>ln[A]<sub>t</sub> vs t</td><td>−ak</td><td>ln 2/(ak)</td><td>s<sup>−1</sup></td></tr>
<tr><td>2</td><td>1/[A]<sub>t</sub> = 1/[A]<sub>0</sub> + akt</td><td>1/[A]<sub>t</sub> vs t</td><td>+ak</td><td>1/(ak[A]<sub>0</sub>)</td><td>M<sup>−1</sup>s<sup>−1</sup></td></tr>
<tr><td>n ≠ 1</td><td>[[1 || [A]<sub>t</sub>^(n−1)]] = [[1 || [A]<sub>0</sub>^(n−1)]] + (n−1)akt</td><td></td><td></td><td>[[2^(n−1) − 1 || (n−1)ak[A]<sub>0</sub>^(n−1)]]</td><td>M<sup>1−n</sup>s<sup>−1</sup></td></tr></table>
${WHERE([['[A]<sub>t</sub>', 'concentration of reactant A at time t (for a gas: its partial pressure P<sub>A</sub>, never P<sub>total</sub>)'], ['[A]<sub>0</sub>', 'initial concentration of A, at t = 0'], ['a', 'coefficient of the <b>reactant</b> A in the balanced equation ' + NB('not a product\'s coefficient')], ['k', 'rate constant ' + NB('not K (equilibrium)')], ['n', 'reaction order ' + NB('not moles')], ['t<sub>½</sub>', 'half-life: time for [A] to fall to half']])}
${TRAP('Your course defines R with the 1/a factor, so the integrated laws contain <b>ak</b>, not k. For 2 HI → H<sub>2</sub> + I<sub>2</sub> (second order): 1/[HI] − 1/[HI]<sub>0</sub> = <b>2k</b>t. If a problem gives k for "the reaction", include a; if it gives the rate constant for the disappearance of A, a is already absorbed. When a = 1 (most problems) it makes no difference.', 'The factor a')}
${plot({ x: [0, 100], y: [0, 1], xlabel: 't', ylabel: '[A]/[A]₀', xticks: [0, 25, 50, 75, 100], yticks: [0, 0.5, 1],
  series: [{ f: t => Math.max(0, 1 - t / 80), label: 'zero order', labelAt: [55, 0.33] }, { f: t => Math.exp(-t / 40 * Math.LN2 * 1.4), label: 'first', labelAt: [62, 0.17] }, { f: t => 1 / (1 + t / 25), label: 'second', labelAt: [72, 0.32] }],
  caption: 'Same initial rate, different orders: second-order reactions slow down the most as A is used up.' })}
<h2>Half-life</h2>
<ul><li><b>First order: t<sub>½</sub> is independent of [A]<sub>0</sub></b> — radioactive decay. After n half-lives, fraction left = (½)<sup>n</sup>. A constant half-life in data is a signature of first order.</li><li>Zero order: t<sub>½</sub> ∝ [A]<sub>0</sub> (gets shorter as the reaction proceeds). Second order: t<sub>½</sub> ∝ 1/[A]<sub>0</sub> (gets longer).</li></ul>
${EX('Tutorial 5 P1', 'I-131 has t<sub>½</sub> = 8.0 days. Fraction left after 24 days?', '24 days = 3 half-lives → (½)<sup>3</sup> = <b>0.125</b>.')}
${EX('Tutorial 5 P3 — second order with a = 2', '2 HI → H<sub>2</sub> + I<sub>2</sub>, second order. 5.0% decomposes in 5.0 min. Time for 20%?', '1/(0.95[HI]<sub>0</sub>) − 1/[HI]<sub>0</sub> = 2k(5) → 2k[HI]<sub>0</sub> = (1/0.95 − 1)/5 = 1/95 min<sup>−1</sup>. For 20%: (1/0.80 − 1) = 0.25 = (1/95)t → <b>t = 23.75 ≈ 24 min</b>. Notice [HI]<sub>0</sub> and k never needed separately — work in fractions.')}
<h2>Identifying the order from data</h2>
<p>Compute [A], ln[A] and 1/[A] at each time; whichever is linear in t gives the order. Quick tests: constant Δ[A] per Δt → zero; constant ratio [A]<sub>t+Δt</sub>/[A]<sub>t</sub> → first; constant Δ(1/[A]) → second.</p>
${EX('Example 3.1 — two reactants, equal concentrations', 'O<sub>3</sub> + NO → NO<sub>2</sub> + O<sub>2</sub>, first order in each. Starting at 0.04 M each, 75% of NO reacts in 46 s. k?', 'Since [O<sub>3</sub>] = [NO] throughout, R = k[NO]<sup>2</sup> — effectively second order. 1/0.01 − 1/0.04 = 75 = k(46) → <b>k = 1.63 M<sup>−1</sup>s<sup>−1</sup></b>.')}
<h2>Gas-phase kinetics with total pressure</h2>
<p>At fixed V and T, partial pressure ∝ concentration, so you can use pressures in the integrated laws. But usually only the <b>total</b> pressure is measured — use a pressure ICE table to get P<sub>A</sub>.</p>
${EX('Example 3.2 — DTBP (hard)', 'C<sub>8</sub>H<sub>18</sub>O<sub>2</sub>(g) → 2 C<sub>3</sub>H<sub>6</sub>O(g) + C<sub>2</sub>H<sub>6</sub>(g), first order, k = 8.7×10<sup>−3</sup> min<sup>−1</sup> at 147 °C. P<sub>0</sub> = 800 mmHg pure DTBP. When is P<sub>total</sub> = 2100 mmHg?',
 `ICE: DTBP 800 − x; acetone 2x; ethane x → P<sub>tot</sub> = 800 + 2x = 2100 → x = 650 → P<sub>DTBP</sub> = 150 mmHg.<br>ln(800/150) = kt → t = 1.674/8.7×10<sup>−3</sup> = <b>192 min</b>.`)}
${EX('Tutorial 5 P4 — PCl<sub>5</sub>', 'PCl<sub>5</sub> → PCl<sub>3</sub> + Cl<sub>2</sub>; P<sub>tot</sub>: 10.00, 12.00, 13.58, 14.84, 15.86 atm at 0, 15, 30, 45, 60 min. ln P<sub>PCl5</sub> vs t is linear. k?', 'P<sub>tot</sub> = P<sub>0</sub> + x → P<sub>PCl5</sub> = P<sub>0</sub> − x = 2P<sub>0</sub> − P<sub>tot</sub> = 10.00, 8.00, 6.42, 5.16, 4.14. k = ln(10.00/6.42)/30 = <b>0.0148 min<sup>−1</sup></b>.')}
${EX('Tutorial 5 P5 — units reveal the order', 'N<sub>2</sub>H<sub>6</sub>(g) → N<sub>2</sub> + 3H<sub>2</sub>, k = 4.25×10<sup>−5</sup> s<sup>−1</sup>atm<sup>−1</sup>. From 4.00 atm, when is P<sub>tot</sub> = 5.20 atm?', 'k in atm<sup>−1</sup>s<sup>−1</sup> → second order. P<sub>tot</sub> = 4 − x + x + 3x = 4 + 3x = 5.20 → x = 0.40 → P<sub>A</sub> = 3.60. 1/3.60 − 1/4.00 = kt → <b>t = 653 s = 10.9 min</b>.')}
${CHECK('u3l3q6')}
`,
  questions: [
    { id: 'u3l3q1', diff: 1, type: 'num', gen: R => {
      const k = R.sig(1e-3, 5e-2, 2); const A0 = R.sig(0.2, 2, 3); const what = R.pick(['conc', 'time']);
      if (what === 'conc') { const t = R.int(10, 200); const A = A0 * exp(-k * t); return { prompt: `A → products is first order with k = ${sf(k, 2)} s<sup>−1</sup>. [A]<sub>0</sub> = ${A0} M. [A] after ${t} s?`, answer: A, unit: 'M', solution: `[A] = [A]<sub>0</sub>e<sup>−kt</sup> = ${A0} × e<sup>−${sf(k * t, 3)}</sup> = <b>${sf(A)} M</b>` }; }
      const f = R.pick([0.5, 0.25, 0.1, 0.75, 0.9, 0.01]);
      return { prompt: `A → products is first order with k = ${sf(k, 2)} s<sup>−1</sup>. How long until ${Math.round(f * 100)}% of A <b>remains</b>?`, answer: ln(1 / f) / k, unit: 's', solution: `t = ln([A]<sub>0</sub>/[A])/k = ln(${sf(1 / f, 3)})/${sf(k, 2)} = <b>${sf(ln(1 / f) / k)} s</b>` };
    }},
    { id: 'u3l3q2', diff: 1, type: 'num', gen: R => {
      const th = R.pick([8.0, 5.27, 12.3, 30.2, 2.0, 14.3]); const n = R.pick([2, 3, 4, 5, 2.5]); const t = th * n;
      return { prompt: `A radioisotope has a half-life of ${th} days (first order). What fraction remains after ${sf(t, 3)} days?`, answer: 0.5 ** n, solution: `${sf(t, 3)}/${th} = ${n} half-lives → (½)<sup>${n}</sup> = <b>${sf(0.5 ** n)}</b>` };
    }},
    { id: 'u3l3q3', diff: 3, type: 'num', src: 'Tutorial 5 P3 style', hint: 'Work in fractions of [HI]<sub>0</sub>: the product 2k[HI]<sub>0</sub> is the only thing you need.', gen: R => {
      const p1 = R.pick([2, 5, 10]), t1 = R.pick([3.0, 5.0, 8.0, 10.0]), p2 = R.pick([20, 30, 40, 50]);
      const c = (1 / (1 - p1 / 100) - 1) / t1; const t2 = (1 / (1 - p2 / 100) - 1) / c;
      return { prompt: `${RXN('2 HI(g) → {H2}(g) + {I2}(g)', 'second order in HI')}In a rigid container at 500 K it takes ${t1} min to decompose ${p1}% of the HI. How long (min) to reach ${p2}% decomposition?`, answer: t2, unit: 'min',
        solution: `1/[HI] − 1/[HI]<sub>0</sub> = 2kt. Multiply by [HI]<sub>0</sub>: 1/f − 1 = (2k[HI]<sub>0</sub>)t, where f = fraction left.<br>${p1}%: 1/${1 - p1 / 100} − 1 = ${sf(1 / (1 - p1 / 100) - 1, 4)} = (2k[HI]<sub>0</sub>)(${t1}) → 2k[HI]<sub>0</sub> = ${sf(c, 4)} min<sup>−1</sup>.<br>${p2}%: 1/${1 - p2 / 100} − 1 = ${sf(1 / (1 - p2 / 100) - 1, 4)} → t = <b>${sf(t2)} min</b>.` };
    }},
    { id: 'u3l3q4', diff: 2, type: 'num', gen: R => {
      const k = R.sig(1e-4, 5e-3, 2), A0 = R.sig(0.1, 1, 2), a = R.pick([1, 2]); const f = R.pick([0.5, 0.25, 0.9]);
      return { prompt: `${a === 1 ? '' : a + ' '}A → products is <b>zero order</b>, with k = ${sf(k, 2)} M/s (R = −(1/${a})d[A]/dt = k). [A]<sub>0</sub> = ${A0} M. How long until ${Math.round(f * 100)}% of A remains?`, answer: A0 * (1 - f) / (a * k), unit: 's',
        solution: `[A] = [A]<sub>0</sub> − akt → t = ([A]<sub>0</sub> − [A])/(ak) = ${sf(A0 * (1 - f))}/(${a} × ${sf(k, 2)}) = <b>${sf(A0 * (1 - f) / (a * k))} s</b>` };
    }},
    { id: 'u3l3q5', diff: 2, type: 'multi', src: 'Practice 3.3 style', gen: R => {
      const A0 = R.sig(0.5, 1.2, 3); const k = R.sig(0.008, 0.05, 2); const t1 = R.int(8, 30); const A1 = +(A0 * exp(-k * t1)).toPrecision(3); const kr = ln(A0 / A1) / t1; const A2 = +(A0 * R.pick([0.1, 0.2, 0.3])).toPrecision(3);
      return { prompt: `For A → products, ln[A] vs t is linear. [A] = ${A0} M initially and ${A1} M after ${t1} min.`, parts: [
        { label: '(a)', prompt: 'k', type: 'num', unit: 'min<sup>−1</sup>', answer: kr }, { label: '(b)', prompt: 't<sub>½</sub>', type: 'num', unit: 'min', answer: ln(2) / kr }, { label: '(c)', prompt: `time when [A] = ${A2} M`, type: 'num', unit: 'min', answer: ln(A0 / A2) / kr }],
        solution: `Linear ln[A] → first order. k = ln(${A0}/${A1})/${t1} = ${sf(kr)} min<sup>−1</sup>; t<sub>½</sub> = 0.693/k = ${sf(ln(2) / kr)} min; t = ln(${A0}/${A2})/k = ${sf(ln(A0 / A2) / kr)} min.` };
    }},
    { id: 'u3l3q6', diff: 3, type: 'num', src: 'Example 3.2 style', hint: 'Write a pressure ICE table to turn P<sub>total</sub> into P<sub>reactant</sub>.', gen: R => {
      const rx = R.pick([['DTBP: {C8H18O2}(g) → 2 {C3H6O}(g) + {C2H6}(g)', 2], ['{N2O5}(g) → 2 {NO2}(g) + ½ {O2}(g)', 1.5], ['{SO2Cl2}(g) → {SO2}(g) + {Cl2}(g)', 1], ['{CH3COCH3}(g) → {C2H4}(g) + CO(g) + {H2}(g)', 2]]);
      const P0 = R.pick([400, 500, 600, 800]); const k = R.sig(2e-3, 2e-2, 2); const f = R.pick([0.3, 0.2, 0.15, 0.5]);
      const x = P0 * (1 - f); const Pt = Math.round(P0 + rx[1] * x);
      const PA = P0 - (Pt - P0) / rx[1];
      return { prompt: `${rx[0]} is first order with k = ${sf(k, 2)} min<sup>−1</sup>. A rigid reactor initially contains only the reactant at ${P0} mmHg. At what time is the total pressure ${Pt} mmHg (constant T)?`, answer: ln(P0 / PA) / k, unit: 'min',
        solution: `ICE: reactant ${P0} − x; products add ${rx[1] + 1}x in total → P<sub>tot</sub> = ${P0} + ${rx[1]}x = ${Pt} → x = ${sf((Pt - P0) / rx[1], 4)} → P<sub>A</sub> = ${sf(PA, 4)} mmHg.<br>t = ln(${P0}/${sf(PA, 4)})/${sf(k, 2)} = <b>${sf(ln(P0 / PA) / k)} min</b>` };
    }},
    { id: 'u3l3q7', diff: 3, type: 'num', src: 'Tutorial 5 P4 style', gen: R => {
      const P0 = R.pick([5.00, 8.00, 10.00, 12.00]); const k = R.sig(0.008, 0.03, 3); const ts = [0, 15, 30, 45, 60];
      const Pt = ts.map(t => +(2 * P0 - P0 * exp(-k * t)).toFixed(2)); const i = R.int(2, 4);
      const kr = ln(P0 / (2 * P0 - Pt[i])) / ts[i];
      return { prompt: `${RXN('{PCl5}(g) → {PCl3}(g) + {Cl2}(g)', 'starting from pure {PCl5}')}ln P<sub>PCl5</sub> vs t is linear.${SERIES([['t (min)', ts], ['P<sub>total</sub> (atm)', Pt.map(p => p.toFixed(2))]])}Rate constant k (min<sup>−1</sup>)?`, answer: kr, tol: 0.03,
        solution: `P<sub>tot</sub> = P<sub>0</sub> + x → P<sub>PCl5</sub> = 2P<sub>0</sub> − P<sub>tot</sub>: ${Pt.map(p => (2 * P0 - p).toFixed(2)).join(', ')} atm. First order: k = ln(${P0.toFixed(2)}/${(2 * P0 - Pt[i]).toFixed(2)})/${ts[i]} = <b>${sf(kr)} min<sup>−1</sup></b>.` };
    }},
    { id: 'u3l3q8', diff: 3, type: 'num', src: 'Tutorial 5 P5 style', hint: 'The units of k tell you the order.', gen: R => {
      const k = R.sig(2e-5, 8e-5, 3); const P0 = R.pick([2.00, 3.00, 4.00, 5.00]); const Pt = +(P0 * R.pick([1.15, 1.3, 1.45])).toFixed(2);
      const x = (Pt - P0) / 3; const PA = P0 - x;
      return { prompt: `${RXN('{N2H6}(g) → {N2}(g) + 3 {H2}(g)')}k = ${sf(k, 3)} atm<sup>−1</sup>s<sup>−1</sup>. A rigid vessel is filled with ${P0.toFixed(2)} atm {N2H6}. How long (s) until the total pressure is ${Pt.toFixed(2)} atm?`, answer: (1 / PA - 1 / P0) / k, unit: 's',
        solution: `k in atm<sup>−1</sup>s<sup>−1</sup> → second order. P<sub>tot</sub> = ${P0} − x + x + 3x = ${P0} + 3x = ${Pt} → x = ${sf(x, 4)} → P<sub>A</sub> = ${sf(PA, 4)} atm. t = (1/${sf(PA, 4)} − 1/${P0})/${sf(k, 3)} = <b>${sf((1 / PA - 1 / P0) / k)} s</b>` };
    }},
    { id: 'u3l3q9', diff: 3, type: 'mcq', src: 'Petrucci 20.27 style', fixed: true, gen: R => {
      const n = R.pick([0, 1, 2]); const ts = [0, 25, 50, 75, 100, 150];
      const k = n === 0 ? 0.006 : n === 1 ? 0.012 : 0.02;
      const A = ts.map(t => n === 0 ? Math.max(0, 1 - k * t) : n === 1 ? exp(-k * t) : 1 / (1 + k * t)).map(v => v.toFixed(3));
      return { prompt: `${RXN('A → products')}[A] vs time:${SERIES([['t (s)', ts], ['[A] (M)', A]])}What is the order?`, choices: ['zero', 'first', 'second', 'cannot tell'], answer: n,
        solution: n === 0 ? 'Δ[A] is constant (−0.15 M per 25 s) → [A] vs t linear → zero order.' : n === 1 ? `The ratio [A]<sub>t+25</sub>/[A]<sub>t</sub> is constant (${(exp(-k * 25)).toFixed(3)}) → ln[A] linear → first order.` : 'Δ(1/[A]) is constant (+0.5 M<sup>−1</sup> per 25 s) → 1/[A] linear → second order.' };
    }},
    { id: 'u3l3q10', diff: 3, type: 'num', src: 'Example 3.1 style', gen: R => {
      const c0 = R.pick([0.02, 0.04, 0.05, 0.10]); const p = R.pick([50, 75, 80, 90]); const t = R.int(20, 120);
      const c = c0 * (1 - p / 100);
      return { prompt: `${RXN('{O3} + NO → {NO2} + {O2}', 'first order in each reactant')}Starting with ${c0} M {O3} and ${c0} M NO, ${p}% of the NO has reacted after ${t} s. Rate constant k (M<sup>−1</sup>s<sup>−1</sup>)?`, answer: (1 / c - 1 / c0) / t, unit: 'M^-1 s^-1',
        solution: `Equal starting concentrations and 1:1 stoichiometry → [O<sub>3</sub>] = [NO] always → R = k[NO]<sup>2</sup>. 1/${sf(c)} − 1/${c0} = k(${t}) → <b>k = ${sf((1 / c - 1 / c0) / t)} M<sup>−1</sup>s<sup>−1</sup></b>` };
    }},
    { id: 'u3l3q11', diff: 3, type: 'num', src: 'Petrucci 20.90', hint: '2 CO → {CO2} + C(s): only CO and CO<sub>2</sub> are gases. Find P<sub>CO</sub> at each time, then test which plot is linear. Use the course convention with a = 2.', prompt: `${RXN('2CO(g) → {CO2}(g) + C(s)')}The rate was followed by total pressure at constant V and T:${SERIES([['t (s)', [0, 398, 1002, 1801]], ['P<sub>total</sub> (Torr)', [250, 238, 224, 210]]])}Find k in the course convention R = −½ dP<sub>CO</sub>/dt = kP<sub>CO</sub><sup>n</sup> (Torr<sup>1−n</sup>s<sup>−1</sup>).`, type: 'num', answer: 5.25e-7, tol: 0.04,
      solution: 'P<sub>CO</sub> = 250 − 2x, P<sub>CO2</sub> = x → P<sub>tot</sub> = 250 − x. So x = 12, 26, 40 → P<sub>CO</sub> = 226, 198, 170 Torr.<br>First-order test: ln(250/P)/t = 2.54, 2.33, 2.14 ×10<sup>−4</sup> — drifting. Second-order: (1/P − 1/250)/t = 1.067, 1.048, 1.045 ×10<sup>−6</sup> — constant → <b>second order</b>.<br>1/P − 1/P<sub>0</sub> = 2kt → k ≈ 1.05×10<sup>−6</sup>/2 = <b>5.2×10<sup>−7</sup> Torr<sup>−1</sup>s<sup>−1</sup></b> (the textbook, without the ½, reports 1.05×10<sup>−6</sup>).' },
    { id: 'u3l3q12', diff: 1, type: 'mcq', gen: R => {
      const n = R.pick([0, 1, 2]);
      return { prompt: `For a ${['zero', 'first', 'second'][n]}-order reaction, if [A]<sub>0</sub> is doubled the half-life:`, choices: ['doubles', 'is unchanged', 'halves', 'quadruples'], fixed: true, answer: [0, 1, 2][n], solution: 't<sub>½</sub> = [A]<sub>0</sub>/(2ak) (zero), ln2/(ak) (first), 1/(ak[A]<sub>0</sub>) (second).' };
    }},
    { id: 'u3l3q13', diff: 2, type: 'num', gen: R => {
      const k = R.sig(1e-3, 1e-2, 2); const a = 2; const A0 = R.sig(0.1, 1, 2); const t = R.int(30, 300);
      return { prompt: `2 A → B is first order in A with R = −½ d[A]/dt = k[A], k = ${sf(k, 2)} s<sup>−1</sup>. [A]<sub>0</sub> = ${A0} M. [A] after ${t} s?`, answer: A0 * exp(-a * k * t), unit: 'M',
        solution: `ln[A] = ln[A]<sub>0</sub> − akt with a = 2: [A] = ${A0} e<sup>−2(${sf(k, 2)})(${t})</sup> = <b>${sf(A0 * exp(-a * k * t))} M</b>. (Forgetting a gives ${sf(A0 * exp(-k * t))} M.)` };
    }},
  ],
};

/* ---------------- 3.4 Arrhenius ---------------- */
const L4 = {
  id: 'u3l4', title: '3.4 Temperature & the Arrhenius equation',
  outcomes: ['Use k = A e<sup>−Ea/RT</sup> and its two-point form', 'Get E<sub>a</sub> from an ln k vs 1/T plot', 'Combine Arrhenius with half-life data'],
  notes: `
<h2>The Arrhenius equation</h2>
${EQ('k = A·e^(−E<sub>a</sub>/RT) &nbsp;&nbsp; ⇔ &nbsp;&nbsp; ln k = ln A − [[E<sub>a</sub> || R]]·[[1 || T]]', [["k", "rate constant"], ["A", "pre-exponential (frequency) factor, same units as k " + NB("not reactant A or mass number A")], ["E<sub>a</sub>", "activation energy (J/mol)"], ["R", "gas constant, 8.314 J/(mol·K) " + NB("not the reaction rate R of Unit 3")], ["T", "absolute temperature, in <b>K</b>"]])}
<p>A is the pre-exponential (frequency/orientation) factor and E<sub>a</sub> the activation energy. <b>Both are properties of the particular reaction and its pathway</b>, and both are treated as constant with T. That is why different reactions have different k at the same T, and why a catalyst (lower E<sub>a</sub>) raises k. E<sub>a</sub> in J/mol; R = 8.314 J/(mol·K); T in K. A plot of ln k vs 1/T is a straight line with slope −E<sub>a</sub>/R.</p>
${plot({ x: [0.0025, 0.0040], y: [-12, 0], xlabel: '1/T (K⁻¹)', ylabel: 'ln k', xticks: [0.0025, 0.003, 0.0035, 0.004], yticks: [-12, -8, -4, 0], series: [{ f: x => 18 - 8000 * x, label: 'slope = −Eₐ/R', labelAt: [0.0029, -5.0] }], caption: 'Steeper slope ↔ larger E<sub>a</sub> ↔ rate more sensitive to temperature.' })}
<h2>Two-point form (eliminates A)</h2>
${EQ('ln [[k<sub>2</sub> || k<sub>1</sub>]] = −[[E<sub>a</sub> || R]] ( [[1 || T<sub>2</sub>]] − [[1 || T<sub>1</sub>]] )', [["k<sub>1</sub>, k<sub>2</sub>", "rate constants of the <b>same</b> reaction at T<sub>1</sub> and T<sub>2</sub>"], ["E<sub>a</sub>", "activation energy (J/mol)"], ["R", "8.314 J/(mol·K), gas constant"], ["T<sub>1</sub>, T<sub>2</sub>", "temperatures in K"]])}
${TRAP('Pair k<sub>1</sub> with T<sub>1</sub> and k<sub>2</sub> with T<sub>2</sub>; temperatures in kelvin; E<sub>a</sub> in J/mol with R = 8.314. Sense-check: k must increase with T.', 'Common slips')}
${EX('Example 3.3', 'A reaction doubles its rate between 25 °C and 35 °C. E<sub>a</sub>?', 'ln 2 = (E<sub>a</sub>/8.314)(1/298.15 − 1/308.15) = (E<sub>a</sub>/8.314)(1.088×10<sup>−4</sup>) → <b>E<sub>a</sub> = 52.9 kJ/mol</b>.')}
${EX('Tutorial 6 P2 — half-life + Arrhenius', 'Benzoyl peroxide decomposes by first-order kinetics: t<sub>½</sub> = 10 h at 70 °C; k = 5.00×10<sup>−4</sup> s<sup>−1</sup> at 100 °C. E<sub>a</sub>?', 'k(70 °C) = ln 2/(36000 s) = 1.925×10<sup>−5</sup> s<sup>−1</sup>. E<sub>a</sub> = 8.314 ln(5.00×10<sup>−4</sup>/1.925×10<sup>−5</sup>)/(1/343.15 − 1/373.15) = <b>116 kJ/mol</b>. Convert units so both k are in s<sup>−1</sup>!')}
${CHECK('u3l4q1')}
${TIP('The Clausius–Clapeyron equation in Unit 4 has exactly the same form, with ΔH<sub>vap</sub> in place of E<sub>a</sub> and vapour pressure in place of k. Learn one, get both.', 'Connection')}
`,
  questions: [
    { id: 'u3l4q1', diff: 2, type: 'num', gen: R => {
      const Ea = R.int(40, 180) * 1000; const T1 = R.int(280, 600); const T2 = T1 + R.int(10, 100); const k1 = R.sig(1e-5, 1e-1, 2); const k2 = +(k1 * exp(-Ea / 8.314 * (1 / T2 - 1 / T1))).toPrecision(3);
      const ans = -8.314 * ln(k2 / k1) / (1 / T2 - 1 / T1) / 1000;
      return { prompt: `k = ${sf(k1, 2)} s<sup>−1</sup> at ${T1} K and ${sf(k2, 3)} s<sup>−1</sup> at ${T2} K. Activation energy (kJ/mol)?`, answer: ans, unit: 'kJ/mol',
        solution: `E<sub>a</sub> = −R ln(k<sub>2</sub>/k<sub>1</sub>)/(1/T<sub>2</sub> − 1/T<sub>1</sub>) = −8.314 × ln(${sf(k2 / k1, 4)})/(${sf(1 / T2 - 1 / T1, 4)}) = <b>${sf(ans)} kJ/mol</b>` };
    }},
    { id: 'u3l4q2', diff: 2, type: 'num', gen: R => {
      const Ea = R.int(40, 150); const T1 = R.pick([298, 300, 310, 350]); const T2 = T1 + R.pick([10, 20, 30, 50, -20]); const k1 = R.sig(1e-4, 1e-1, 2);
      const k2 = k1 * exp(-Ea * 1000 / 8.314 * (1 / T2 - 1 / T1));
      return { prompt: `E<sub>a</sub> = ${Ea} kJ/mol and k = ${sf(k1, 2)} s<sup>−1</sup> at ${T1} K. Find k at ${T2} K.`, answer: k2, unit: 's^-1',
        solution: `ln(k<sub>2</sub>/k<sub>1</sub>) = −(${Ea * 1000}/8.314)(1/${T2} − 1/${T1}) = ${sf(ln(k2 / k1), 4)} → k<sub>2</sub> = ${sf(k1, 2)} × ${sf(k2 / k1, 4)} = <b>${sf(k2)} s<sup>−1</sup></b>` };
    }},
    { id: 'u3l4q3', diff: 2, type: 'num', src: 'Example 3.3 style', gen: R => {
      const f = R.pick([2, 3, 1.5]); const T1 = R.pick([20, 25, 30, 37]); const dT = R.pick([10, 5, 15]);
      const ans = 8.314 * ln(f) / (1 / (T1 + 273.15) - 1 / (T1 + dT + 273.15)) / 1000;
      return { prompt: `A reaction's rate increases by a factor of ${f} when T rises from ${T1} °C to ${T1 + dT} °C. E<sub>a</sub> (kJ/mol)?`, answer: ans, unit: 'kJ/mol', solution: `E<sub>a</sub> = R ln(${f})/(1/${(T1 + 273.15).toFixed(2)} − 1/${(T1 + dT + 273.15).toFixed(2)}) = <b>${sf(ans)} kJ/mol</b>` };
    }},
    { id: 'u3l4q4', diff: 3, type: 'num', src: 'Tutorial 6 P2 style', hint: 'Convert the half-life to k (first order), in the same time units as the other k.', gen: R => {
      const th = R.pick([10, 5, 20, 2]); const T1 = R.pick([60, 70, 80]); const T2 = T1 + R.pick([20, 30]); const Ea = R.int(90, 140) * 1000;
      const k1 = ln(2) / (th * 3600); const k2 = +(k1 * exp(-Ea / 8.314 * (1 / (T2 + 273.15) - 1 / (T1 + 273.15)))).toPrecision(3);
      const ans = -8.314 * ln(k2 / k1) / (1 / (T2 + 273.15) - 1 / (T1 + 273.15)) / 1000;
      return { prompt: `A first-order decomposition has a half-life of ${th} hours at ${T1} °C and a rate constant of ${sf(k2, 3)} s<sup>−1</sup> at ${T2} °C. Activation energy (kJ/mol)?`, answer: ans, unit: 'kJ/mol',
        solution: `k<sub>1</sub> = ln 2/t<sub>½</sub> = 0.6931/(${th} × 3600 s) = ${sf(k1)} s<sup>−1</sup>. E<sub>a</sub> = −8.314 ln(${sf(k2, 3)}/${sf(k1)})/(1/${(T2 + 273.15).toFixed(2)} − 1/${(T1 + 273.15).toFixed(2)}) = <b>${sf(ans)} kJ/mol</b>` };
    }},
    { id: 'u3l4q5', diff: 3, type: 'num', gen: R => {
      const Ea = R.int(50, 120); const T1 = R.pick([298, 300, 310]); const f = R.pick([10, 100, 5, 50]);
      const invT2 = 1 / T1 - 8.314 * ln(f) / (Ea * 1000); const T2 = 1 / invT2;
      return { prompt: `E<sub>a</sub> = ${Ea} kJ/mol. To what temperature (K) must the reaction be heated, from ${T1} K, to make it ${f}× faster?`, answer: T2, unit: 'K', tol: 0.01,
        solution: `1/T<sub>2</sub> = 1/T<sub>1</sub> − R ln(${f})/E<sub>a</sub> = ${sf(1 / T1, 5)} − ${sf(8.314 * ln(f) / (Ea * 1000), 4)} = ${sf(invT2, 5)} → <b>T<sub>2</sub> = ${sf(T2, 4)} K</b>` };
    }},
    { id: 'u3l4q6', diff: 2, type: 'num', gen: R => {
      const slope = -R.int(3000, 20000);
      return { prompt: `A plot of ln k vs 1/T is linear with slope ${slope} K. E<sub>a</sub> (kJ/mol)?`, answer: -slope * 8.314 / 1000, unit: 'kJ/mol', solution: `slope = −E<sub>a</sub>/R → E<sub>a</sub> = ${-slope} × 8.314 = <b>${sf(-slope * 8.314 / 1000)} kJ/mol</b>` };
    }},
    { id: 'u3l4q7', diff: 1, type: 'mcq', prompt: 'Two reactions have the same rate at 300 K. Reaction X has E<sub>a</sub> = 50 kJ/mol; Y has E<sub>a</sub> = 120 kJ/mol. At 350 K:', choices: ['Y is faster, because a larger E<sub>a</sub> makes k more sensitive to temperature', 'X is faster, because it has the lower barrier', 'They remain equal', 'Both rates decrease', 'Cannot be determined without A'], answer: 0, solution: 'ln(k<sub>350</sub>/k<sub>300</sub>) = (E<sub>a</sub>/R)(1/300 − 1/350): proportional to E<sub>a</sub>. Starting equal, the high-E<sub>a</sub> reaction gains more.' },
    { id: 'u3l4q8', diff: 2, type: 'num', src: 'Practice 3.4', prompt: `${RXN('{H2} + {I2} → 2 HI')}` + 'k = 5.4×10<sup>−4</sup> M<sup>−1</sup>s<sup>−1</sup> at 599 K and 2.8×10<sup>−2</sup> M<sup>−1</sup>s<sup>−1</sup> at 683 K. E<sub>a</sub> (kJ/mol)?', answer: 8.314 * ln(2.8e-2 / 5.4e-4) / (1 / 599 - 1 / 683) / 1000, unit: 'kJ/mol',
      solution: 'E<sub>a</sub> = 8.314 × ln(51.85)/(1/599 − 1/683) = 8.314 × 3.948/2.053×10<sup>−4</sup> = <b>160 kJ/mol</b>' },
  ],
};

addUnit({ id: 'u3', num: 3, short: 'Unit 3 · Rates of Reaction', title: 'Unit 3: Rate of Reactions (kinetics)', isNew: true, examSize: 14,
  intro: 'New since the midterm. The course writes the rate with a 1/a factor (R = −(1/a)d[A]/dt), so its integrated laws have "ak". Most hard exam problems here are gas-phase reactions tracked by total pressure — the same pressure-ICE skill as Dalton\'s law.',
  lessons: [L1, L2, L3, L4] });
})();
