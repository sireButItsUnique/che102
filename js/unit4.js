/* Unit 4 — Phase Equilibrium */
'use strict';
(function () {
const M = mm; const ln = Math.log, exp = Math.exp; const R_ = 0.08206;
const WATER = [[0, 4.58], [10, 9.21], [20, 17.54], [25, 23.76], [30, 31.82], [40, 55.32], [50, 92.51], [60, 149.4], [70, 233.7], [80, 355.1], [90, 525.8], [100, 760.0]];
const CC = (P1, T1, dH, T2) => P1 * exp(-dH / 8.314 * (1 / T2 - 1 / T1));
const LIQ = [ // name, formula, ΔHvap kJ/mol, normal bp °C
  ['diethyl ether', 'C4H10O', 29.1, 34.6], ['methanol', 'CH4O', 38.0, 64.7], ['ethanol', 'C2H6O', 42.6, 78.4], ['water', 'H2O', 44.0, 100.0],
  ['benzene', 'C6H6', 30.8, 80.1], ['acetone', 'C3H6O', 31.3, 56.1], ['chloroform', 'CHCl3', 29.2, 61.2], ['ammonia', 'NH3', 23.3, -33.0], ['toluene', 'C7H8', 33.2, 110.6]];
const KB = [['water', 0.512, 1.86, 100.0, 0.0, 'H2O'], ['benzene', 2.53, 5.12, 80.1, 5.5, 'C6H6'], ['cyclohexane', 2.79, 20.0, 80.7, 6.5, 'C6H12'], ['camphor', 5.95, 37.7, 207.4, 179.8, 'C10H16O']];

function phaseDiagram(o = {}) {
  const water = !!o.water;
  const tp = [170, 175], cp = [340, 70];
  const fus = water ? `M${tp[0]} ${tp[1]} L150 22` : `M${tp[0]} ${tp[1]} L205 22`;
  const pts = (o.points || []).map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" class="mk"/><text x="${p[0] + 7}" y="${p[1] - 6}" class="sl">${p[2]}</text>`).join('');
  return `<figure class="fig"><svg class="diag" viewBox="0 0 420 280">
  <line x1="50" y1="250" x2="410" y2="250" class="ax"/><line x1="50" y1="250" x2="50" y2="12" class="ax"/>
  <text x="230" y="272" class="lbl" text-anchor="middle">temperature →</text><text x="18" y="130" class="lbl" text-anchor="middle" transform="rotate(-90 18 130)">pressure →</text>
  <path d="M62 245 Q120 225 ${tp[0]} ${tp[1]}" class="ln"/><path d="M${tp[0]} ${tp[1]} Q270 150 ${cp[0]} ${cp[1]}" class="ln"/><path d="${fus}" class="ln"/>
  <circle cx="${tp[0]}" cy="${tp[1]}" r="4" fill="var(--ink)"/><circle cx="${cp[0]}" cy="${cp[1]}" r="4" fill="var(--ink)"/>
  ${o.points ? '' : `<text x="${tp[0] + 8}" y="${tp[1] + 16}" class="txt">triple point</text><text x="${cp[0] - 82}" y="${cp[1] + 4}" class="txt">critical point</text><text x="346" y="26" class="rg" style="font-size:11px">supercritical</text>`}
  <text x="80" y="90" class="rg">solid</text><text x="215" y="60" class="rg">liquid</text><text x="270" y="220" class="rg">gas</text>
  <line x1="${cp[0]}" y1="${cp[1]}" x2="${cp[0]}" y2="12" class="guide"/><line x1="${cp[0]}" y1="${cp[1]}" x2="410" y2="${cp[1]}" class="guide"/>
  ${o.oneAtm ? `<line x1="50" y1="${o.oneAtm}" x2="410" y2="${o.oneAtm}" class="guide"/><text x="54" y="${o.oneAtm - 4}" class="tk">1 atm</text>` : ''}
  ${pts}</svg>${o.caption ? `<figcaption>${o.caption}</figcaption>` : ''}</figure>`;
}

/** sulfur: two solid phases, three triple points (Tutorial 7 P3). Schematic, not to scale. */
function sulfurDiagram(caption) {
  const t1 = [140, 235], t2 = [200, 212], t3 = [262, 48], y1 = 130;
  const vap = [[200, 212], [320, 165], [440, 85]];
  const bz = t => [0, 1].map(k => (1 - t) ** 2 * vap[0][k] + 2 * t * (1 - t) * vap[1][k] + t * t * vap[2][k]);
  let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; bz(m)[1] > y1 ? lo = m : hi = m; }
  const bp = bz(lo);
  const xAt = (a, b) => a[0] + (a[1] - y1) / (a[1] - b[1]) * (b[0] - a[0]);
  const rm = xAt(t1, t3), ml = xAt(t2, t3);
  const dot = (p, r = 4) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="var(--ink)"/>`;
  return `<figure class="fig"><svg class="diag" viewBox="0 0 460 290">
  <line x1="50" y1="270" x2="450" y2="270" class="ax"/><line x1="50" y1="270" x2="50" y2="10" class="ax"/>
  <text x="250" y="286" class="lbl" text-anchor="middle">temperature →</text><text x="18" y="140" class="lbl" text-anchor="middle" transform="rotate(-90 18 140)">pressure →</text>
  <path d="M60 262 Q100 252 ${t1[0]} ${t1[1]}" class="ln"/><line x1="${t1[0]}" y1="${t1[1]}" x2="${t2[0]}" y2="${t2[1]}" class="ln"/>
  <line x1="${t1[0]}" y1="${t1[1]}" x2="${t3[0]}" y2="${t3[1]}" class="ln"/><line x1="${t2[0]}" y1="${t2[1]}" x2="${t3[0]}" y2="${t3[1]}" class="ln"/>
  <line x1="${t3[0]}" y1="${t3[1]}" x2="285" y2="12" class="ln"/>
  <path d="M${vap[0].join(' ')} Q${vap[1].join(' ')} ${vap[2].join(' ')}" class="ln"/>
  <line x1="50" y1="${y1}" x2="450" y2="${y1}" class="guide"/><text x="54" y="${y1 - 5}" class="tk">1 atm</text>
  ${dot(t1)}${dot(t2)}${dot(t3)}${dot([rm, y1], 3)}${dot([ml, y1], 3)}${dot(bp, 3)}
  <text x="${rm - 4}" y="${y1 - 6}" class="tk" text-anchor="end">95.4 °C</text><text x="${ml + 5}" y="${y1 - 6}" class="tk">115.21 °C</text><text x="${bp[0] + 6}" y="${bp[1] + 15}" class="tk">444.6 °C</text>
  <text x="${t1[0] - 6}" y="${t1[1] + 22}" class="tk">95.3 °C, 5.1×10⁻⁶ atm</text><text x="${t2[0] + 8}" y="${t2[1] + 14}" class="tk">115.2 °C, 3.2×10⁻⁵ atm</text><text x="${t3[0] + 8}" y="${t3[1] + 6}" class="tk">153 °C, 1420 atm</text>
  <text x="80" y="170" class="rg">rhombic</text><text x="390" y="40" class="rg">liquid</text><text x="360" y="235" class="rg">gas</text>
  <text x="128" y="206" class="txt" text-anchor="end">monoclinic</text><line x1="131" y1="202" x2="182" y2="192" class="guide"/>
  </svg>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}
/** unfamiliar labelled diagram (Tutorial 7 P4): points d, e, f, g; region names configurable */
function lettersDiagram(rg = ['A', 'B', 'C'], caption) {
  const d = [70, 250], e = [175, 185], f = [380, 85], g = [152, 14];
  const dot = (p, l, dx = 7, dy = -6) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--ink)"/><text x="${p[0] + dx}" y="${p[1] + dy}" class="sl">${l}</text>`;
  return `<figure class="fig"><svg class="diag" viewBox="0 0 420 280">
  <line x1="50" y1="262" x2="410" y2="262" class="ax"/><line x1="50" y1="262" x2="50" y2="10" class="ax"/>
  <text x="230" y="278" class="lbl" text-anchor="middle">temperature →</text><text x="18" y="135" class="lbl" text-anchor="middle" transform="rotate(-90 18 135)">pressure →</text>
  <path d="M${d.join(' ')} Q120 225 ${e.join(' ')}" class="ln"/><path d="M${e.join(' ')} Q280 150 ${f.join(' ')}" class="ln"/><line x1="${e[0]}" y1="${e[1]}" x2="${g[0]}" y2="${g[1]}" class="ln"/>
  ${dot(d, 'd', -4, 16)}${dot(e, 'e', 2, 18)}${dot(f, 'f')}${dot(g, 'g')}
  <text x="95" y="120" class="rg">${rg[0]}</text><text x="270" y="70" class="rg">${rg[1]}</text><text x="290" y="215" class="rg">${rg[2]}</text>
  </svg>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}
window.U4FIG = { sulfurDiagram, lettersDiagram };

/* ---------------- 4.1 ---------------- */
const L1 = {
  id: 'u4l1', title: '4.1 Phase transitions & vapour pressure',
  outcomes: ['Name phase transitions and the sign of their energy change', 'Decide whether a closed system is liquid, vapour or both, and split the mass', 'Use the Clausius–Clapeyron equation; relative humidity and dew point'],
  notes: `
<h2>Phases and transitions</h2>
<p>A <b>phase</b> is a region uniform in both structure and composition. It's not the same as a state of matter: oil and water are two liquid phases; diamond and graphite are two solid phases of carbon.</p>
<table><tr><th>From → to</th><th>Name</th><th>Energy</th></tr>
<tr><td>liquid → gas</td><td>vaporization</td><td>absorbed (+)</td></tr><tr><td>gas → liquid</td><td>condensation</td><td>released (−)</td></tr>
<tr><td>solid → gas</td><td>sublimation</td><td>absorbed (+)</td></tr><tr><td>gas → solid</td><td>deposition</td><td>released (−)</td></tr>
<tr><td>solid → liquid</td><td>melting (fusion)</td><td>absorbed (+)</td></tr><tr><td>liquid → solid</td><td>freezing (solidification)</td><td>released (−)</td></tr></table>
<p>ΔH<sub>vap</sub> reflects IMF strength: diethyl ether 29.1 &lt; methanol 38.0 &lt; ethanol 42.6 &lt; water 44.0 kJ/mol (dispersion+dipole → H-bonding, more H-bonds per molecule in water). ΔH<sub>vap</sub> <b>decreases</b> as T rises (molecules already have more energy; it reaches 0 at the critical point). ΔH<sub>vap</sub> ≫ ΔH<sub>fus</sub> because vaporizing separates molecules completely, while melting only loosens them. ΔH<sub>sub</sub> = ΔH<sub>fus</sub> + ΔH<sub>vap</sub>.</p>
<h2>Vapour pressure</h2>
<p>In a closed container, molecules escape from the liquid surface and return. When evaporation and condensation rates are equal, the system is in <b>dynamic equilibrium</b> and the vapour's pressure is the <b>vapour pressure</b> P<sup>vap</sup>. It depends only on the substance (IMFs) and T — <i>not</i> on the amount of liquid or the container volume.</p>
${KEY(`Closed container with total mass m of a substance at T:<br>1. Compute the mass that <i>would</i> be vapour at P = P<sup>vap</sup>: m<sub>vap,max</sub> = P<sup>vap</sup>VM/RT.<br>2. If m &lt; m<sub>vap,max</sub>: <b>all vapour</b>, with P = mRT/(MV) &lt; P<sup>vap</sup>.<br>3. If m &gt; m<sub>vap,max</sub>: <b>vapour–liquid equilibrium</b>; m<sub>vap</sub> = m<sub>vap,max</sub>, the rest is liquid.`, 'Liquid, vapour, or both?')}
${EX('Example 4.1', '0.132 g {H2O} at 50 °C in a closed 525 mL flask (P<sup>vap</sup> = 92.5 mmHg). Phases and masses?', 'm<sub>vap,max</sub> = (92.5/760)(0.525)(18.02)/(0.08206 × 323.15) = 0.0435 g &lt; 0.132 g → <b>both phases</b>: 0.0435 g vapour, <b>0.089 g liquid</b>.')}
${EX('Tutorial 6 P4', 'Closed 5 US gal drum, 50. g diethyl ether, 25 °C, P<sup>vap</sup> = 545 mmHg. Grams of liquid?', 'V = 5 × 3.785 = 18.93 L. m<sub>vap</sub> = (0.7171)(18.93)(74.12)/(0.08206 × 298.15) = 41 g → <b>9 g liquid</b>.')}
<h2>Boiling vs evaporation</h2>
<p>Evaporation happens at the surface at any T. <b>Boiling</b> happens throughout the liquid (bubbles) when P<sup>vap</sup> = external pressure. The <b>normal</b> boiling point is where P<sup>vap</sup> = 1 atm.</p>
<h2>Clausius–Clapeyron</h2>
${EQ('ln [[P<sup>vap</sup><sub>2</sub> || P<sup>vap</sup><sub>1</sub>]] = −[[ΔH<sub>vap</sub> || R]] ( [[1 || T<sub>2</sub>]] − [[1 || T<sub>1</sub>]] )', [["P<sup>vap</sup><sub>1</sub>, P<sup>vap</sup><sub>2</sub>", "vapour pressures of the <b>same</b> liquid at T<sub>1</sub> and T<sub>2</sub> (any unit, as long as both match); the normal boiling point gives P<sup>vap</sup> = 1 atm"], ["ΔH<sub>vap</sub>", "enthalpy of vaporization (J/mol)"], ["R", "8.314 J/(mol·K), gas constant"], ["T<sub>1</sub>, T<sub>2</sub>", "temperatures in K"]])}
${plot({ x: [0, 100], y: [0, 800], xlabel: 'T (°C)', ylabel: 'vapour pressure (mmHg)', xticks: [0, 25, 50, 75, 100], yticks: [0, 200, 400, 600, 760],
  series: [{ f: T => CC(760, 307.75, 29100, T + 273.15), label: 'diethyl ether', labelAt: [18, 560] }, { f: T => CC(760, 351.55, 42600, T + 273.15), label: 'ethanol', labelAt: [62, 420] }, { f: T => CC(760, 373.15, 44000, T + 273.15), label: 'water', labelAt: [80, 270] }],
  caption: 'Vapour pressure rises steeply with T; each liquid boils (at 1 atm) where its curve reaches 760 mmHg. Stronger IMFs → lower curve → higher boiling point.' })}
<p>Assumes constant ΔH<sub>vap</sub> (fine over modest ΔT); T in K; same form as Arrhenius. Use ΔH<sub>sub</sub> for solid–vapour equilibrium.</p>
${EX('Concept 4.2 — tea on Mont Blanc', 'P = 420 mmHg. Can water reach 90 °C?', 'ln(420/760) = −(44000/8.314)(1/T − 1/373.15) → 1/T = 0.0026799 + 1.121×10<sup>−4</sup> → T = 358 K = <b>85 °C</b>. No — the water boils at 85 °C.')}
${EX('Example 4.2 — ammonia', 'NH<sub>3</sub>: normal bp −33.0 °C; P<sup>vap</sup> = 100. mmHg at −68.5 °C. ΔH<sub>vap</sub>? T at which P<sup>vap</sup> = 10.0 atm?', 'ln(760/100) = (ΔH/8.314)(1/204.65 − 1/240.15) → <b>ΔH = 23.3 kJ/mol</b>. Then ln 10 = (23340/8.314)(1/240.15 − 1/T) → <b>T = 299 K (26 °C)</b>.')}
${EX('Tutorial 6 P3 — no ΔH given (hard)', 'Benzene: P<sup>vap</sup> = 1.34 atm at 90 °C; normal bp 80 °C. At what P does it boil at 0 °C?', 'Write C–C twice and divide to eliminate ΔH/R: ln(P/1) = ln(1.34) × (1/273.15 − 1/353.15)/(1/363.15 − 1/353.15) → <b>P = 0.0445 atm</b>.')}
${CHECK('u4l1q3')}
<h2>Humidity and dew point</h2>
${EQ('relative humidity = [[P<sub>H2O</sub> || P<sup>vap</sup><sub>H2O</sub>(T)]] × 100%', [["P<sub>H2O</sub>", "partial pressure of water vapour actually in the air"], ["P<sup>vap</sup><sub>H2O</sub>(T)", "vapour pressure of pure water at the air's temperature (the most the air can hold)"]])}
<p>Air can hold water vapour up to P<sup>vap</sup>(T) (100% RH, saturated). Below that, no liquid is present and there's no equilibrium — perfectly stable. The <b>dew point</b> is the temperature at which the existing P<sub>H2O</sub> equals P<sup>vap</sup> (first drop condenses). <i>Relative saturation</i> is the same idea for other species. Mole fraction of water in air = P<sub>H2O</sub>/P<sub>total</sub>.</p>
${EX('Tutorial 6 P5 — condensation on cooling (hard)', 'Rigid 1.00 m<sup>3</sup> of air at 50 °C, 80% RH, is cooled to 20 °C. P<sup>vap</sup>: 12.35 kPa (50 °C), 2.34 kPa (20 °C). Mass condensed?', 'P<sub>H2O</sub> = 0.80 × 12.35 = 9.88 kPa → m = PVM/RT = 9.88 × 1000 × 18.02/(8.314 × 323.15) = 66.3 g. At 20 °C only 2.34 kPa can stay as vapour → 17.3 g. Condensed = <b>49 g</b>.<br><small>Note: cooling a rigid vessel also lowers P<sub>H2O</sub> slightly (P ∝ T), but it\'s still far above 2.34 kPa, so the vapour is capped at P<sup>vap</sup>.</small>')}
${EX('Example 4.4', '26 °C, 759.5 mmHg, 87% RH. Mole fraction of water in the air? (ΔH<sub>vap</sub> = 44.0 kJ/mol)', 'P<sup>vap</sup>(26 °C) from C–C with the normal bp: 760 exp[−(44000/8.314)(1/299.15 − 1/373.15)] = 22.8 mmHg (tables say 25.2 — C–C over 74 K is approximate). P<sub>H2O</sub> = 0.87 × 22.8 = 19.8 → <b>y = 0.026</b>.')}
`,
  questions: [
    { id: 'u4l1q1', diff: 1, type: 'mcq', gen: R => {
      const t = R.pick([['solid → gas', 'sublimation', '+'], ['gas → solid', 'deposition', '−'], ['liquid → gas', 'vaporization', '+'], ['gas → liquid', 'condensation', '−'], ['solid → liquid', 'fusion (melting)', '+'], ['liquid → solid', 'freezing', '−']]);
      const opts = ['sublimation', 'deposition', 'vaporization', 'condensation', 'fusion (melting)', 'freezing'];
      const ch = [`${t[1]}; energy ${t[2] === '+' ? 'absorbed' : 'released'}`, `${t[1]}; energy ${t[2] === '+' ? 'released' : 'absorbed'}`, ...R.sample(opts.filter(o => o !== t[1]), 2).map(o => `${o}; energy ${R.pick(['absorbed', 'released'])}`)];
      return { prompt: `The phase transition ${t[0]} is called … and the system …`, choices: ch, answer: 0, solution: `${t[0]} = ${t[1]}. Going to a less ordered phase absorbs energy; the reverse releases it.` };
    }},
    { id: 'u4l1q2', diff: 2, type: 'multi', src: 'Example 4.1 / Tutorial 6 P4 style', gen: R => {
      const [T, Pv] = R.pick(WATER.slice(3, 10)); const V = R.pick([0.250, 0.525, 1.00, 2.00]); const mmax = Pv / 760 * V * 18.02 / (R_ * (T + 273.15));
      const m = +(mmax * R.pick([0.5, 0.8, 1.5, 3, 5])).toPrecision(3); const both = m > mmax;
      return { prompt: `${m} g of water is sealed in an evacuated ${V} L flask held at ${T} °C (P<sup>vap</sup> = ${Pv} mmHg).`, parts: [
        { label: '(a)', prompt: 'At equilibrium the flask contains', type: 'mcq', fixed: true, choices: ['vapour only', 'liquid only', 'liquid and vapour in equilibrium'], answer: both ? 2 : 0 },
        { label: '(b)', prompt: 'mass of liquid water', type: 'num', unit: 'g', answer: both ? m - mmax : 0, atol: 0.0005 + 0.02 * Math.abs(m - mmax) }],
        solution: `Max vapour mass = P<sup>vap</sup>VM/RT = (${Pv}/760)(${V})(18.02)/(0.08206 × ${(T + 273.15).toFixed(2)}) = ${sf(mmax)} g. ${both ? `${m} g &gt; ${sf(mmax)} g → VLE; liquid = ${sf(m - mmax)} g.` : `${m} g &lt; ${sf(mmax)} g → all vapour (P = ${sf(Pv * m / mmax)} mmHg &lt; P<sup>vap</sup>); liquid = 0.`}` };
    }},
    { id: 'u4l1q3', diff: 2, type: 'num', src: 'Tutorial 6 P1 style', gen: R => {
      const P = R.int(400, 740); const T = 1 / (1 / 373.15 - 8.314 * ln(P / 760) / 44000);
      return { prompt: `At a mountain location the atmospheric pressure is ${P} mmHg. At what temperature (°C) does water boil? (ΔH<sub>vap</sub> = 44.0 kJ/mol, normal bp 100 °C)`, answer: T - 273.15, unit: '°C', atol: 0.3,
        solution: `Boils when P<sup>vap</sup> = ${P} mmHg. 1/T<sub>2</sub> = 1/373.15 − (8.314/44000) ln(${P}/760) = ${sf(1 / T, 5)} → T<sub>2</sub> = ${sf(T, 4)} K = <b>${sf(T - 273.15, 3)} °C</b>` };
    }},
    { id: 'u4l1q4', diff: 2, type: 'num', src: 'Practice 4.2 style', gen: R => {
      const [n, f, dH, bp] = R.pick(LIQ); const T1 = bp - R.int(20, 50), T2 = bp - R.int(0, 15);
      const P1 = +CC(760, bp + 273.15, dH * 1000, T1 + 273.15).toPrecision(3), P2 = +CC(760, bp + 273.15, dH * 1000, T2 + 273.15).toPrecision(3);
      const ans = 8.314 * ln(P2 / P1) / (1 / (T1 + 273.15) - 1 / (T2 + 273.15)) / 1000;
      return { prompt: `The vapour pressure of ${n} is ${P1} mmHg at ${T1.toFixed(1)} °C and ${P2} mmHg at ${T2.toFixed(1)} °C. ΔH<sub>vap</sub> (kJ/mol)?`, answer: ans, unit: 'kJ/mol',
        solution: `ΔH = R ln(P<sub>2</sub>/P<sub>1</sub>)/(1/T<sub>1</sub> − 1/T<sub>2</sub>) = 8.314 × ln(${sf(P2 / P1, 4)})/(${sf(1 / (T1 + 273.15) - 1 / (T2 + 273.15), 4)}) = <b>${sf(ans)} kJ/mol</b>` };
    }},
    { id: 'u4l1q5', diff: 2, type: 'num', src: 'Petrucci 14.40/14.42 style', gen: R => {
      const [n, f, dH, bp] = R.pick(LIQ.filter(l => l[0] !== 'water')); const T1 = bp - R.int(25, 60); const P1 = +CC(760, bp + 273.15, dH * 1000, T1 + 273.15).toPrecision(3);
      const Tb = 1 / (1 / (T1 + 273.15) - 8.314 * ln(760 / P1) / (dH * 1000));
      return { prompt: `${n[0].toUpperCase() + n.slice(1)} has a vapour pressure of ${P1} mmHg at ${T1.toFixed(1)} °C and ΔH<sub>vap</sub> = ${dH} kJ/mol. Estimate its normal boiling point (°C).`, answer: Tb - 273.15, unit: '°C', atol: 0.5,
        solution: `Normal bp: P = 760 mmHg. 1/T<sub>b</sub> = 1/${(T1 + 273.15).toFixed(2)} − (8.314/${dH * 1000}) ln(760/${P1}) → T<sub>b</sub> = ${sf(Tb, 4)} K = <b>${sf(Tb - 273.15, 3)} °C</b>` };
    }},
    { id: 'u4l1q6', diff: 3, type: 'num', src: 'Tutorial 6 P3 style', hint: 'Write C–C for both pairs of points and divide to cancel ΔH/R.', gen: R => {
      const [n, f, dH, bp] = R.pick(LIQ); const T1 = Math.round(bp + R.int(5, 15)); const P1 = +(CC(1, bp + 273.15, dH * 1000, T1 + 273.15)).toFixed(2); const T3 = Math.round(bp - R.int(40, 80)); // whole °C, as displayed
      const ratio = (1 / (T3 + 273.15) - 1 / (bp + 273.15)) / (1 / (T1 + 273.15) - 1 / (bp + 273.15)); const P = exp(ratio * ln(P1));
      return { prompt: `The vapour pressure of ${n} is ${P1} atm at ${T1.toFixed(0)} °C, and its normal boiling point is ${bp.toFixed(1)} °C. Assuming constant ΔH<sub>vap</sub>, at what pressure (atm) will it boil at ${T3.toFixed(0)} °C?`, answer: P, unit: 'atm', tol: 0.03,
        solution: `ln(P/1) / ln(${P1}/1) = (1/T<sub>3</sub> − 1/T<sub>b</sub>)/(1/T<sub>1</sub> − 1/T<sub>b</sub>) = ${sf(ratio, 4)} → P = ${P1}<sup>${sf(ratio, 4)}</sup> = <b>${sf(P)} atm</b>` };
    }},
    { id: 'u4l1q7', diff: 2, type: 'num', src: 'Practice 4.1 / Petrucci 14.30', gen: R => {
      const sub = R.pick([['Br2', 25.0, 0.486, 0.250], ['C3H6O', 32, 0.876, 1.00], ['C6H6', 25, 0.300, 1.00], ['CH4O', 25, 0.210, 1.00]]);
      const [f, T, m, V] = sub; const P = m / V * R_ * (T + 273.15) / M(f) * 760;
      return { prompt: `Liquid {${f}} and its vapour are in equilibrium at ${T} °C. A ${V * 1000} mL sample of the vapour has mass ${m} g. Vapour pressure (mmHg)?`, answer: P, unit: 'mmHg',
        solution: `P = ρRT/M = (${m}/${V})(0.08206)(${(T + 273.15).toFixed(2)})/${M(f).toFixed(2)} = ${sf(P / 760, 4)} atm = <b>${sf(P)} mmHg</b>` };
    }},
    { id: 'u4l1q8', diff: 3, type: 'num', src: 'Tutorial 6 P5 style', gen: R => {
      const [Th, Ph] = R.pick(WATER.slice(5, 9)); const [Tc, Pc] = R.pick(WATER.slice(1, 4)); const RH = R.pick([60, 70, 80, 90]); const V = R.pick([1.00, 2.00, 0.500]);
      const PH = RH / 100 * Ph / 760, Pck = Pc / 760; const mi = PH * V * 1000 * 18.02 / (R_ * (Th + 273.15)); const mf = Pck * V * 1000 * 18.02 / (R_ * (Tc + 273.15));
      return { prompt: `A rigid ${V.toFixed(2)} m<sup>3</sup> vessel holds air at ${Th} °C and ${RH}% relative humidity. It is cooled to ${Tc} °C. P<sup>vap</sup><sub>H2O</sub>: ${Ph} mmHg at ${Th} °C, ${Pc} mmHg at ${Tc} °C. Mass of water condensed (g)?`, answer: mi - mf, unit: 'g',
        solution: `Initial P<sub>H2O</sub> = ${RH / 100} × ${Ph} = ${sf(RH / 100 * Ph, 4)} mmHg → m = PVM/RT = ${sf(mi, 4)} g. At ${Tc} °C the vapour is capped at ${Pc} mmHg → ${sf(mf, 4)} g. Condensed = <b>${sf(mi - mf)} g</b>.` };
    }},
    { id: 'u4l1q9', diff: 2, type: 'num', gen: R => {
      const [T, Pv] = R.pick(WATER.slice(2, 6)); const RH = R.int(30, 95); const P = R.int(740, 770);
      return { prompt: `Air at ${T} °C and ${P} mmHg has ${RH}% relative humidity (P<sup>vap</sup><sub>H2O</sub> = ${Pv} mmHg). Mole fraction of water vapour?`, answer: RH / 100 * Pv / P,
        solution: `P<sub>H2O</sub> = ${RH / 100} × ${Pv} = ${sf(RH / 100 * Pv, 4)} mmHg → y = ${sf(RH / 100 * Pv, 4)}/${P} = <b>${sf(RH / 100 * Pv / P)}</b>` };
    }},
    { id: 'u4l1q10', diff: 1, type: 'mcq', gen: R => {
      const q = R.pick([['Which has the highest normal boiling point?', ['ethylene glycol, {C2H4(OH)2}', 'ethanol, {C2H5OH}', 'carbon disulfide, {CS2}', 'butane, {C4H10}'], 'Two –OH groups → extensive hydrogen bonding.'], ['Which has the lowest normal boiling point?', ['butane, {C4H10}', 'ethanol, {C2H5OH}', 'ethylene glycol, {C2H4(OH)2}', 'carbon disulfide, {CS2}'], 'Small nonpolar molecule, dispersion forces only.'], ['Which has the largest ΔH<sub>vap</sub>?', ['water', 'ethanol', 'methanol', 'diethyl ether'], 'Water forms up to four H-bonds per molecule.']]);
      return { prompt: q[0], choices: q[1], answer: 0, solution: q[2] };
    }},
    { id: 'u4l1q11', diff: 2, type: 'num', src: 'Petrucci 14.22', gen: R => {
      const sub = R.pick([['CH3CN', 81.6, 1.17, 1.00], ['C2H6O', 78.4, 1.50, 2.00], ['C6H6', 80.1, 2.00, 1.80]]);
      const [f, bp, V, q] = sub; const n = V / (R_ * (bp + 273.15));
      return { prompt: `At its normal boiling point (${bp} °C, 1 atm), liquid {${f}} absorbs ${q.toFixed(2)} kJ of heat and forms ${V} L of vapour. ΔH<sub>vap</sub> (kJ/mol)?`, answer: q / n, unit: 'kJ/mol',
        solution: `n = PV/RT = ${V}/(0.08206 × ${(bp + 273.15).toFixed(2)}) = ${sf(n, 4)} mol → ΔH = ${q}/${sf(n, 4)} = <b>${sf(q / n)} kJ/mol</b>` };
    }},
    { id: 'u4l1q12', diff: 1, type: 'mcq', fixed: true, gen: R => {
      const s = R.pick([['ΔH<sub>vap</sub> of a liquid increases as temperature increases.', 1, 'It decreases, reaching zero at the critical point.'], ['ΔH<sub>vap</sub> is larger than ΔH<sub>fus</sub> for the same substance.', 0, 'Vaporizing separates molecules completely; melting only loosens them.'], ['The vapour pressure of a liquid depends on the volume of the container.', 1, 'At equilibrium P<sup>vap</sup> depends only on the substance and T.'], ['A liquid boils when its vapour pressure equals the external pressure.', 0, 'Definition of boiling point.'], ['Evaporation only occurs at the boiling point.', 1, 'Evaporation occurs at the surface at any temperature.'], ['ΔH<sub>sub</sub> = ΔH<sub>fus</sub> + ΔH<sub>vap</sub>', 0, 'Hess\'s law: solid → liquid → gas.']]);
      return { prompt: `True or false: ${s[0]}`, choices: ['True', 'False'], answer: s[1], solution: s[2] };
    }},
    { id: 'u4l1q13', diff: 3, type: 'num', src: 'Example 4.3', gen: R => {
      const T = R.pick([-5, -10, -15, -20, -30]); const P = 4.597 * exp(-50020 / 8.314 * (1 / (T + 273.15) - 1 / 273.15));
      return { prompt: `Snow can sublime without melting. Using ΔH<sub>sub</sub> = 50.02 kJ/mol and P<sup>vap</sup>(ice, 0 °C) = 4.597 mmHg, find the vapour pressure of ice at ${T} °C (mmHg).`, answer: P, unit: 'mmHg',
        solution: `ln(P/4.597) = −(50020/8.314)(1/${(T + 273.15).toFixed(2)} − 1/273.15) = ${sf(ln(P / 4.597), 4)} → <b>P = ${sf(P)} mmHg</b>. (Use ΔH<sub>sub</sub> for solid–vapour equilibrium.)` };
    }},
    { id: 'u4l1q14', diff: 2, type: 'num', src: 'Tutorial 6 P4', hint: 'If liquid remains, the vapour is saturated: its pressure is P<sup>vap</sup>. Find the vapour mass with PV = (m/M)RT and subtract.', gen: R => {
      const lq = R.pick([['diethyl ether', 'C4H10O', 545], ['acetone', 'C3H6O', 230], ['methanol', 'CH4O', 127], ['hexane', 'C6H14', 151], ['benzene', 'C6H6', 95.1]]);
      const box = R.pick([['closed 5 US gal drum (1 US gal = 3.785 L)', 5 * 3.785], ['closed 20.0 L jerrycan', 20], ['closed 55 US gal drum (1 US gal = 3.785 L)', 55 * 3.785], ['sealed 4.00 L bottle', 4]]);
      const mv = lq[2] / 760 * box[1] * M(lq[1]) / (R_ * 298.15); const m = +(mv * R.num(1.15, 2.5, 2)).toPrecision(2);
      const ans = m - lq[2] / 760 * box[1] * M(lq[1]) / (R_ * 298.15);
      return { prompt: `A ${box[0]} contains ${m} g of ${lq[0]} ({${lq[1]}}) at 25 °C, where its vapour pressure is ${lq[2]} mmHg. Approximately how many grams are in the <b>liquid</b> phase? (Neglect the liquid's volume.)`, answer: ans, unit: 'g',
        solution: `m<sub>vap</sub> = PVM/RT = (${lq[2]}/760 atm)(${sf(box[1], 4)} L)(${M(lq[1]).toFixed(2)})/(0.08206 × 298.15) = ${sf(mv, 4)} g. Liquid = ${m} − ${sf(mv, 4)} = <b>${sf(ans)} g</b>. (Check: m<sub>vap</sub> &lt; total, so liquid really is present and the vapour is saturated.)` };
    }},
    { id: 'u4l1q15', diff: 2, type: 'multi', src: 'Tutorial 6 P1', gen: R => {
      const place = R.pick([['Denver (1609 m)', 630], ['Calgary (1045 m)', 670], ['Mexico City (2240 m)', 585], ['La Paz (3640 m)', 495], ['Banff (1383 m)', 645]]);
      const t0 = R.pick([3, 4, 6]), add = R.pick([20, 30, 40]);
      const T = 1 / (1 / 373.15 - 8.314 * ln(place[1] / 760) / 44000) - 273.15; const time = t0 + (100 - T) * add / 60;
      return { prompt: `At sea level it takes ${t0} min to soft-boil an egg. Guidelines say to add ${add} s per °C that the boiling point is below 100 °C. In ${place[0]} the air pressure is about ${place[1]} mmHg. (ΔH<sub>vap</sub>(water) = 44.0 kJ/mol)`, parts: [
        { label: '(a)', prompt: 'boiling point of water there', type: 'num', unit: '°C', answer: T, atol: 0.3 },
        { label: '(b)', prompt: 'cooking time', type: 'num', unit: 'min', answer: time, tol: 0.03 }],
        solution: `(a) Water boils when P<sup>vap</sup> = ${place[1]} mmHg. ln(${place[1]}/760) = −(44000/8.314)(1/T − 1/373.15) → T = <b>${sf(T + 273.15, 4)} K = ${sf(T, 3)} °C</b>. (b) ${sf(100 - T, 3)} °C below 100 → ${t0} + ${sf(100 - T, 3)} × ${add}/60 = <b>${sf(time, 2)} min</b>.` };
    }},
  ],
};

/* ---------------- 4.2 Phase diagrams ---------------- */
const PTS = { A: [95, 110, '1'], B: [250, 110, '2'], C: [300, 225, '3'], D: [170, 175, '4'], E: [340, 70, '5'], F: [385, 40, '6'], G: [254, 141, '7'] };
const L2 = {
  id: 'u4l2', title: '4.2 Phase diagrams',
  outcomes: ['Read phase regions, equilibrium curves, triple and critical points', 'Predict what happens along a path of changing T or P', 'Explain the special features of the water and CO<sub>2</sub> diagrams'],
  notes: `
<h2>A general phase diagram</h2>
${phaseDiagram({ caption: 'Lines = two phases in equilibrium. Triple point = three phases. Above the critical point there is no distinct liquid/gas boundary.' })}
<ul><li><b>Sublimation curve</b> (solid–gas), <b>vaporization curve</b> (liquid–gas, this <i>is</i> the vapour-pressure curve), <b>fusion curve</b> (solid–liquid).</li>
<li><b>Triple point</b>: the single T and P where solid, liquid and vapour coexist.</li>
<li><b>Critical point</b> (T<sub>c</sub>, P<sub>c</sub>): the end of the vaporization curve. Above T<sub>c</sub> the gas cannot be liquefied by any pressure; the liquid and vapour densities become equal and the meniscus disappears.</li>
<li><b>Supercritical fluid</b>: T &gt; T<sub>c</sub> and P &gt; P<sub>c</sub>. Gas-like viscosity and diffusivity, liquid-like density and solvent power (supercritical CO<sub>2</sub> decaffeinates coffee).</li>
<li><b>Reading a path</b> (T on the x-axis, P on the y-axis):
<ul><li><b>Horizontal path = heating or cooling at constant P.</b> Where it crosses a line, the phase change happens at that one temperature, and T stays there until the change is complete (the flat part of a heating curve). Example: at 1 atm, ice melts at 0 °C and water boils at 100 °C.</li>
<li><b>Vertical path = compressing or expanding at constant T.</b> Where it crosses a line, the phase change happens at that one pressure, and P stays there while the volume changes. Example: a gas at 25 °C condenses when it is compressed to its vapour pressure at 25 °C.</li>
<li>That temperature or pressure belongs to <b>the path you are on</b>, not to the substance: at a lower pressure (a lower horizontal line) water boils below 100 °C, e.g. ~70 °C on Everest.</li></ul></li></ul>
<h2>CO<sub>2</sub></h2>
<p>Triple point 5.1 atm, −56.6 °C. Because the triple-point pressure is above 1 atm, CO<sub>2</sub> has <b>no normal boiling point</b> and no liquid at 1 atm: dry ice <b>sublimes</b> at −78.5 °C. Same reason red phosphorus (triple point 43 atm) can't be melted in an open container.</p>
<h2>Water</h2>
${phaseDiagram({ water: true, oneAtm: 120, caption: 'Water: the fusion line slopes backwards (negative slope) because ice is less dense than liquid water.' })}
<p>Increasing pressure on ice at constant T can melt it (crossing the backwards fusion line). Most substances have a positive fusion slope (solid denser than liquid). Triple point 0.01 °C, 4.58 mmHg; critical point 374 °C, 218 atm.</p>
<h2>Carbon</h2>
<p>Graphite is stable at ordinary conditions; diamond is the stable form only at very high pressures — diamond at 1 atm is <i>metastable</i> (it converts infinitely slowly). Multiple solid phases → multiple triple points involving two solids.</p>
<h2>Sulfur: two solid phases (Tutorial 7)</h2>
${sulfurDiagram('Sulfur (schematic, pressure axis not to scale). Rhombic and monoclinic are two different solid phases, so there are four regions and three triple points.')}
<ul><li>Every point where <b>three</b> lines meet is a triple point. Sulfur has three: rhombic/monoclinic/gas (95.3 °C), monoclinic/liquid/gas (115.2 °C) and rhombic/monoclinic/liquid (153 °C, 1420 atm). Only the first two involve the gas.</li>
<li>Read along the <b>1 atm</b> line from left to right: rhombic → (95.4 °C) monoclinic → (115.21 °C) liquid → (444.6 °C) gas. So 444.6 °C is the <i>normal</i> boiling point, not the only one.</li>
<li>The monoclinic region is a wedge that closes at 1420 atm. Below 1420 atm, heating rhombic sulfur always turns it into monoclinic before it can melt. Above 1420 atm, rhombic melts directly.</li></ul>
${EX('Tutorial 7 P3 — sulfur true/false', 'Using the sulfur diagram: (A) At STP sulfur is rhombic solid. (B) There is only one triple point. (C) Two triple points have gas in equilibrium with two other phases. (D) Sulfur boils only at 444.6 °C. (E) Rhombic sulfur cannot be melted below 1420 atm.',
  '(A) <b>True</b>: 0 °C and 1 bar (≈ 1 atm) is left of 95.4 °C on the 1 atm line. (B) <b>False</b>: three triple points. (C) <b>True</b>: 95.3 °C (rhombic/monoclinic/gas) and 115.2 °C (monoclinic/liquid/gas). (D) <b>False</b>: 444.6 °C is the boiling point at 1 atm; at other pressures it boils at other temperatures along the vaporization curve. (E) <b>True</b>: below 1420 atm a horizontal heating line passes through the monoclinic region first. Answer: TFTFT.')}
<h2>Reading an unfamiliar diagram</h2>
<p>On an exam the diagram may be unlabelled. Identify the parts from the shape: the line that ends in open space is the vaporization curve, and its end is the <b>critical point</b>; the point where three lines meet is the <b>triple point</b>; the region at low T and high P is the solid, high T and low P is the gas, and the region in between (above the vaporization curve) is the liquid.</p>
${lettersDiagram(['A', 'B', 'C'], 'Tutorial 7 P4. The fusion line eg leans to the <b>left</b> (negative slope), like water.')}
${EX('Tutorial 7 P4 — labelled diagram', '(A) Region A is the solid. (B) Point e is the critical point. (C) Only a liquid phase exists to the right of point f. (D) Energy is absorbed going from region B to region C. (E) Solid and gas can coexist anywhere along line de.',
  '(A) <b>True</b>: low T, high P. (B) <b>False</b>: three phases meet at e, so it is the triple point (f, where the liquid–gas line ends, is the critical point). (C) <b>False</b>: beyond the critical point there is a supercritical fluid, not a liquid. (D) <b>True</b>: B → C is liquid → gas (vaporization), which is endothermic. (E) <b>True</b>: de is the sublimation curve. Answer: TFFTT.')}
${CHECK('u4l2q1')}
`,
  questions: [
    { id: 'u4l2q1', diff: 1, type: 'mcq', fixed: true, gen: R => {
      const k = R.pick(Object.keys(PTS)); const ans = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5, G: 6 }[k];
      return { prompt: `Which describes the state at point ${PTS[k][2]}?`, figure: phaseDiagram({ points: Object.values(PTS) }), choices: ['solid only', 'liquid only', 'gas only', 'solid, liquid and gas in equilibrium (triple point)', 'the critical point', 'supercritical fluid', 'liquid and gas in equilibrium'], answer: ans,
        solution: 'Regions = one phase; on a line = two phases; the triple point = three phases; beyond the critical point (upper right) = supercritical fluid.' };
    }},
    { id: 'u4l2q2', diff: 2, type: 'mcq', fixed: true, src: 'Concept 4.3', gen: R => {
      const s = R.pick([['A one-component phase diagram has a single triple point where solid, liquid and vapour coexist.', 0, 'Only one T,P satisfies all three equilibria (other triple points involve two solid phases).'], ['A one-component phase diagram has a single critical point above which a distinct liquid phase does not exist.', 0, 'The vaporization curve ends at one critical point.'], ['A liquid always boils at a single temperature, regardless of pressure.', 1, 'Boiling T depends on the external pressure (follow the vaporization curve).'], ['At a given pressure above the triple-point pressure, the solid melts at a single temperature.', 0, 'A horizontal line crosses the fusion curve once.'], ['At a given temperature between the triple point and the critical temperature, vapour begins to condense at a single pressure.', 0, 'A vertical line crosses the vaporization curve once.'], ['Above the critical temperature, a gas can be liquefied by applying enough pressure.', 1, 'Above T<sub>c</sub> no pressure produces a separate liquid.']]);
      return { prompt: `True or false: ${s[0]}`, choices: ['True', 'False'], answer: s[1], solution: s[2] };
    }},
    { id: 'u4l2q3', diff: 2, type: 'mcq', prompt: 'Solid CO<sub>2</sub> (triple point 5.1 atm, −56.6 °C) is warmed slowly in an open container at 1 atm. What happens?', choices: ['It sublimes directly to gas', 'It melts, then boils', 'It melts but never boils', 'It stays solid up to the critical temperature', 'It becomes a supercritical fluid'], answer: 0, solution: '1 atm is below the triple-point pressure, so a horizontal line at 1 atm passes from the solid region directly into the gas region.' },
    { id: 'u4l2q4', diff: 2, type: 'mcq', prompt: 'Why can ice be melted by applying pressure at a temperature slightly below 0 °C?', choices: ['The solid–liquid line of water has a negative slope because ice is less dense than liquid water', 'Pressure raises the temperature of the ice', 'The triple point of water is above 1 atm', 'Pressure lowers the vapour pressure of ice', 'Water has no critical point'], answer: 0, solution: 'Compressing at constant T moves straight up; with a backward-sloping fusion line you cross from solid into liquid. (Le Chatelier: pressure favours the denser phase — liquid water.)' },
    { id: 'u4l2q5', diff: 3, type: 'mcq', src: 'Petrucci 12.51', prompt: 'Red phosphorus has a triple point (solid red P / liquid / vapour) at about 43 atm and 590 °C. Why can\'t solid red phosphorus be melted by heating in a container open to the atmosphere?', choices: ['1 atm is below the triple-point pressure, so heating at 1 atm takes the solid directly to vapour (sublimation)', 'Red phosphorus decomposes before melting', 'Its melting point is above its critical temperature', 'Its fusion curve has a negative slope', 'The liquid is less dense than the solid'], answer: 0, solution: 'Same logic as dry ice: a liquid exists only above the triple-point pressure.' },
    { id: 'u4l2q6', diff: 2, type: 'mcq', fixed: true, gen: R => {
      const path = R.pick([['point 1 (solid), heated at constant pressure to point 2 (liquid)', 'melting'], ['point 3 (gas), compressed at constant temperature into the liquid region', 'condensation'], ['a liquid (like point 2), decompressed at constant temperature into the gas region', 'vaporization'], ['a gas below the triple-point pressure, cooled at constant pressure', 'deposition']]);
      const opts = ['melting', 'condensation', 'vaporization', 'deposition', 'sublimation'];
      return { prompt: `On a typical phase diagram, moving from ${path[0]} crosses a boundary. Which transition occurs?`, figure: phaseDiagram({ points: [PTS.A, PTS.B, PTS.C] }), choices: opts, answer: opts.indexOf(path[1]), solution: `The crossing corresponds to ${path[1]}.` };
    }},
    { id: 'u4l2q7', diff: 1, type: 'mcq', prompt: 'Which is a property of a supercritical fluid?', choices: ['Liquid-like density with gas-like viscosity and diffusivity', 'It exists only below the triple point', 'It has a visible meniscus', 'It can be condensed by further compression', 'It is always a solid'], answer: 0, solution: 'Above T<sub>c</sub> and P<sub>c</sub> there is one fluid phase with intermediate, tunable properties — useful as a solvent (e.g. supercritical CO<sub>2</sub>).' },
    { id: 'u4l2q8', diff: 2, type: 'mcq', fixed: true, src: 'Concept 4.4 style', gen: R => {
      const s = R.pick([['A substance whose triple-point pressure is above 1 atm has a normal boiling point.', 1, 'No liquid exists at 1 atm, so it can\'t boil at 1 atm.'], ['As pressure increases, the sublimation temperature increases.', 0, 'The sublimation curve slopes upward: higher P requires higher T.'], ['The vapour pressure at any temperature can be read from the liquid–vapour curve.', 0, 'The vaporization curve is the vapour-pressure curve.']]);
      return { prompt: `True or false: ${s[0]}`, choices: ['True', 'False'], answer: s[1], solution: s[2] };
    }},
    { id: 'u4l2q9', diff: 2, type: 'mcq', fixed: true, src: 'Tutorial 7 P3', gen: R => {
      const s = R.pick([
        ['At STP (0 °C, 1 bar), sulfur is rhombic solid.', 0, '0 °C at ≈ 1 atm is to the left of 95.4 °C on the 1 atm line → rhombic.'],
        ['There is only one triple point on the sulfur diagram.', 1, 'There are three points where three lines meet: 95.3 °C, 115.2 °C and 153 °C/1420 atm.'],
        ['Sulfur has exactly two triple points at which the gas is in equilibrium with two other phases.', 0, '95.3 °C (rhombic/monoclinic/gas) and 115.2 °C (monoclinic/liquid/gas). The third (153 °C) has no gas.'],
        ['Sulfur boils only at 444.6 °C.', 1, '444.6 °C is the <i>normal</i> boiling point (at 1 atm). At other pressures it boils at other temperatures along the vaporization curve.'],
        ['Rhombic sulfur cannot be melted at pressures below 1420 atm.', 0, 'Below 1420 atm, heating rhombic sulfur crosses into the monoclinic region before reaching the liquid.'],
        ['At 1 atm, heating rhombic sulfur converts it to monoclinic at 95.4 °C, which then melts at 115.21 °C.', 0, 'Follow the 1 atm line: rhombic → monoclinic (95.4 °C) → liquid (115.21 °C) → gas (444.6 °C).'],
        ['Monoclinic sulfur can be the stable phase at 1500 atm.', 1, 'The monoclinic wedge closes at the 153 °C, 1420 atm triple point; above 1420 atm there is no monoclinic region.'],
        ['Rhombic sulfur can sublime directly to the vapour.', 0, 'Below 5.1×10⁻⁶ atm, heating rhombic sulfur crosses the rhombic–gas line directly.'],
        ['Liquid sulfur can exist at 100 °C if the pressure is high enough.', 1, 'At 100 °C a vertical line goes from gas → monoclinic → rhombic as P rises; the liquid region starts above 115 °C (and the rhombic–liquid line runs to the right of 153 °C).']]);
      return { prompt: `Sulfur phase diagram (schematic). True or false: ${s[0]}`, figure: sulfurDiagram(), choices: ['True', 'False'], answer: s[1], solution: s[2] };
    }},
    { id: 'u4l2q10', diff: 2, type: 'mcq', fixed: true, src: 'Tutorial 7 P4', gen: R => {
      const s = R.pick([
        ['Region X is the solid phase.', 0, 'Low temperature, high pressure → solid.'],
        ['Point e is the critical point.', 1, 'Three phases meet at e → triple point. The critical point is f, where the liquid–gas line ends.'],
        ['Point f is the critical point.', 0, 'The liquid–gas (vaporization) curve ends at f.'],
        ['Only a liquid phase exists to the right of point f.', 1, 'Above the critical temperature and pressure there is a supercritical fluid, not a distinct liquid.'],
        ['Energy is absorbed by the system in the transition from region Y to region Z.', 0, 'Y → Z is liquid → gas (vaporization): endothermic.'],
        ['Energy is absorbed by the system in the transition from region Z directly to region X.', 1, 'Z → X is gas → solid (deposition): exothermic, energy is released.'],
        ['Solid and gas can coexist anywhere along line de.', 0, 'de is the sublimation curve: solid ⇌ gas.'],
        ['Solid and liquid are in equilibrium along line ef.', 1, 'ef is the vaporization curve: liquid ⇌ gas.'],
        ['For this substance the solid is denser than the liquid.', 1, 'The fusion line eg slopes to the left (negative slope), as for water: the solid is <i>less</i> dense, so pressure favours the liquid.'],
        ['Compressing the solid at a temperature slightly below that of point e can melt it.', 0, 'Because eg leans left, a vertical line just left of e goes Z → X → Y: compressing the solid crosses into the liquid region.']]);
      return { prompt: `Use the phase diagram (regions X, Y, Z; points d, e, f, g). True or false: ${s[0]}`, figure: lettersDiagram(['X', 'Y', 'Z']), choices: ['True', 'False'], answer: s[1], solution: s[2] };
    }},
  ],
};

/* ---------------- 4.3 Henry & Raoult ---------------- */
const PAIRS = [ // A (more volatile), B, PvapA, PvapB, units, T
  ['benzene', 'toluene', 'C6H6', 'C7H8', 86.35, 32.58, 'kPa', 75], ['benzene', 'toluene', 'C6H6', 'C7H8', 94.8, 28.4, 'mmHg', 25], ['benzene', 'toluene', 'C6H6', 'C7H8', 268, 92, 'mmHg', 50],
  ['hexane', 'heptane', 'C6H14', 'C7H16', 151, 46, 'mmHg', 25], ['acetone', 'water', 'C3H6O', 'H2O', 229, 23.8, 'mmHg', 25], ['methanol', 'ethanol', 'CH4O', 'C2H6O', 127, 59, 'mmHg', 25]];
const HENRY = { CO2: [0.0728, 0.104, 0.142, 0.186, 0.233], O2: [2.55, 3.27, 4.01, 4.75, 5.35], N2: [5.29, 6.68, 8.04, 9.24, 10.4], CH4: [2.24, 2.97, 3.76, 4.49, 5.20], CO: [3.52, 4.42, 5.36, 6.20, 6.96] };
const L3 = {
  id: 'u4l3', title: '4.3 Solutions: Henry\'s law & Raoult\'s law',
  outcomes: ['Convert between mole fraction, molality, molarity and mass %', 'Apply Henry\'s law to gas solubility', 'Apply Raoult\'s law to find vapour composition, bubble and dew points'],
  notes: `
<h2>Concentration units</h2>
${EQ('x<sub>i</sub> = [[n<sub>i</sub> || n<sub>total</sub>]] &nbsp; molarity = [[mol solute || L solution]] &nbsp; molality = [[mol solute || kg solvent]]', [["x<sub>i</sub>", "mole fraction of i"], ["molarity", "unit M " + NB("M also means molar mass")], ["molality", "unit m " + NB("m also means mass")]])}
<p>% (w/w) = g solute/100 g solution; % (v/v) = mL/100 mL; % (w/v) = g/100 mL. Molality doesn't change with temperature (masses don't), molarity does (volume expands).</p>
${EX('Example 4.5', 'Ethanol in water, x<sub>EtOH</sub> = 0.050, ρ = 0.997 g/mL. Molality and molarity?', 'Basis 1 mol: 0.050 mol EtOH (2.303 g) + 0.950 mol water (17.11 g). Molality = 0.050/0.01711 kg = <b>2.92 m</b>. Volume = 19.42 g/0.997 = 19.48 mL → molarity = <b>2.57 M</b>.')}
${EX('Tutorial 7 P1 — comparing concentration units', 'Aqueous acetone solutions at 25 °C (ρ ≈ 1.00 g/mL): (a) 0.100% by mass, (b) 0.100 M, (c) 0.100 m, (d) x = 0.100. Which has the highest partial pressure of water above it?',
  'P<sub>water</sub> = x<sub>water</sub>P<sup>vap</sup>, so the answer is the solution with the <b>smallest solute mole fraction</b>. Convert each: (a) 100 g: 0.100/58.08 = 0.00172 mol in 99.9/18.02 = 5.544 mol water → x = 3.1×10<sup>−4</sup>. (b) 1 L = 1000 g: 0.100 mol (5.8 g) with 994 g water (55.2 mol) → 1.8×10<sup>−3</sup>. (c) 0.100 mol with 55.5 mol water → 1.8×10<sup>−3</sup>. (d) 0.100. → <b>(a)</b> is the most dilute, so it has the highest P<sub>water</sub>.')}
<h2>Ideal and non-ideal solutions</h2>
<p>An <b>ideal solution</b> forms when A–B attractions equal the average of A–A and B–B (similar molecules: benzene/toluene). If A–B attractions are <b>weaker</b> (acetone/CS<sub>2</sub>), molecules escape more easily → vapour pressure above Raoult's prediction: <b>positive deviation</b> (can produce a minimum-boiling mixture). If A–B attractions are <b>stronger</b> → <b>negative deviation</b>.</p>
<h2>Henry's law — the dilute solute (usually a gas)</h2>
${EQ('P<sub>A</sub> = H<sub>A</sub>x<sub>A</sub> &nbsp;&nbsp; or &nbsp;&nbsp; C<sub>A</sub> = k<sub>H</sub>P<sub>A</sub>', [["P<sub>A</sub>", "partial pressure of gas A <b>above</b> the liquid (= y<sub>A</sub>P<sub>total</sub>)"], ["x<sub>A</sub>", "mole fraction of A <b>dissolved in</b> the liquid"], ["C<sub>A</sub>", "concentration of dissolved A (mol/L)"], ["H<sub>A</sub>", "Henry's constant in pressure units (atm, torr); bigger = less soluble"], ["k<sub>H</sub>", "Henry's constant in mol/(L·atm); bigger = more soluble " + NB("check the units to tell which form you have")]])}
<p>Solubility of a gas is proportional to its <b>partial pressure</b> above the liquid. x<sub>A</sub> is the mole fraction in the liquid; P<sub>A</sub> = y<sub>A</sub>P<sub>total</sub> relates to the gas. The Henry's constant is specific to <b>one gas in one solvent</b> and depends on <b>T</b>: most gases are <b>less</b> soluble at higher T (H increases with T) — warm soda goes flat. Opening a carbonated drink drops P<sub>CO2</sub>, so dissolved CO<sub>2</sub> comes out.</p>
<table><tr><th>T (°C)</th><th>CO<sub>2</sub></th><th>O<sub>2</sub></th><th>N<sub>2</sub></th><th>CH<sub>4</sub></th><th>CO</th></tr>${[0, 10, 20, 30, 40].map((t, i) => `<tr><td>${t}</td>${['CO2', 'O2', 'N2', 'CH4', 'CO'].map(g => `<td>${HENRY[g][i]}</td>`).join('')}</tr>`).join('')}</table>
<p class="small muted">Henry's constants H (10<sup>4</sup> atm) in water. Small H = more soluble → CO<sub>2</sub> is by far the most soluble. Even at 10 atm, x is tiny (≈10<sup>−4</sup>–10<sup>−2</sup>).</p>
${TRAP('Use the <b>partial</b> pressure of the gas, not the total. For air, P<sub>N2</sub> = 0.79P<sub>total</sub>, P<sub>O2</sub> = 0.21P<sub>total</sub>.', 'Henry')}
${KEY(`Henry's constant comes in two forms, and <b>the units tell you which one</b> you have:<ul>
<li><b>P<sub>A</sub> = Kx<sub>A</sub></b>, K in pressure units (atm, torr, kPa). x<sub>A</sub> = P<sub>A</sub>/K. A <b>bigger</b> K means a <b>less</b> soluble gas.</li>
<li><b>C<sub>A</sub> = k<sub>H</sub>P<sub>A</sub></b>, k<sub>H</sub> in mol·L<sup>−1</sup>·atm<sup>−1</sup>. A <b>bigger</b> k<sub>H</sub> means a <b>more</b> soluble gas.</li></ul>
With the mole-fraction form you need the moles of <i>water</i> too: n<sub>water</sub> = (mass of water)/18.02, then n<sub>gas</sub> = x·n<sub>water</sub>/(1 − x) ≈ x·n<sub>water</sub>.`, 'Two forms of Henry\'s law')}
${EX('Tutorial 7 P2 — Henry constant in torr', 'Volume of CH<sub>4</sub> (at STP = 1 bar, 0 °C) that dissolves in 1.0 L of water (ρ = 0.998 g/cm<sup>3</sup>) at P<sub>CH4</sub> = 1340 kPa? K = 3.46×10<sup>7</sup> torr.',
  'P = 1340 kPa × 760/101.325 = 10 051 torr → x = 10 051/3.46×10<sup>7</sup> = 2.905×10<sup>−4</sup>. n<sub>water</sub> = 998 g/18.02 = 55.4 mol → n<sub>CH4</sub> = x·n<sub>water</sub> = 0.0161 mol. V = nRT/P = 0.0161 × 0.08314 × 273.15/1 bar = <b>0.36 L</b>. Watch the unit conversions: kPa → torr for x, then bar for STP.')}
${EX('Tutorial 7 P7 — k<sub>H</sub> in mol/(L·atm)', 'An atmosphere is 18 mol% {O2}. 250 mL of water at 20 °C holds 12 mg dissolved {O2}; k<sub>H</sub> = 1.3×10<sup>−3</sup> mol·L<sup>−1</sup>·atm<sup>−1</sup>. Atmospheric pressure?',
  'C = (0.012 g ÷ <b>32.00</b> g/mol)/0.250 L = 1.5×10<sup>−3</sup> M → P<sub>O2</sub> = C/k<sub>H</sub> = 1.15 atm → P = P<sub>O2</sub>/y<sub>O2</sub> = 1.15/0.18 = <b>6.4 atm</b>. Two midterm traps in one: O<sub>2</sub> is diatomic (32, not 16), and Henry gives the <i>partial</i> pressure.')}
${CHECK('u4l3q20')}
${EX('Example 4.7 — the bends', 'N<sub>2</sub> solubility in blood 6.1×10<sup>−4</sup> mol/L at 1 atm N<sub>2</sub>; 5 L blood; air 79% N<sub>2</sub>. Diver rises from 3.0 atm to 1.0 atm. Volume of N<sub>2</sub> released at 1 atm, 25 °C?', 'ΔP<sub>N2</sub> = 0.79 × (3.0 − 1.0) = 1.58 atm → Δn = 6.1×10<sup>−4</sup> × 1.58 × 5 = 4.82×10<sup>−3</sup> mol → V = nRT/P = <b>0.118 L</b>.')}
<h2>Raoult's law — the solvent / ideal mixtures</h2>
${EQ('P<sub>A</sub> = x<sub>A</sub>P<sub>A</sub><sup>vap</sup> &nbsp;&nbsp; P<sub>total</sub> = ΣP<sub>i</sub> &nbsp;&nbsp; y<sub>A</sub> = [[x<sub>A</sub>P<sub>A</sub><sup>vap</sup> || P<sub>total</sub>]]', [["P<sub>A</sub>", "partial pressure of A in the vapour"], ["x<sub>A</sub>", "mole fraction of A in the <b>liquid</b>"], ["y<sub>A</sub>", "mole fraction of A in the <b>vapour</b>"], ["P<sub>A</sub><sup>vap</sup>", "vapour pressure of <b>pure</b> A at this T"], ["P<sub>total</sub>", "total pressure of the vapour"]])}
<p>When x<sub>A</sub> = 1 it reduces to the pure vapour pressure. For an <b>ideal</b> solution, Henry and Raoult coincide with H<sub>A</sub> = P<sub>A</sub><sup>vap</sup>. In a dilute non-ideal solution: <b>Henry for the solute, Raoult for the solvent</b>.</p>
${KEY('The vapour is always <b>richer in the more volatile component</b> than the liquid (y<sub>A</sub> &gt; x<sub>A</sub> if P<sub>A</sub><sup>vap</sup> &gt; P<sub>B</sub><sup>vap</sup>). That\'s why distillation works.', 'Vapour enrichment')}
${EX('Example 4.8 — bubble point', 'Benzene (86.35 kPa) / toluene (32.58 kPa) at 75 °C, x<sub>B</sub> = 0.400. Partial pressures, total, vapour composition?', 'P<sub>B</sub> = 0.400 × 86.35 = 34.54; P<sub>T</sub> = 0.600 × 32.58 = 19.55; <b>P<sub>total</sub> = 54.09 kPa</b>; <b>y<sub>B</sub> = 0.639</b>, y<sub>T</sub> = 0.361.')}
${plot({ x: [0, 1], y: [30, 90], xlabel: 'mole fraction benzene', ylabel: 'P (kPa)', xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [30, 50, 70, 90],
  series: [{ f: x => 32.58 + x * (86.35 - 32.58), label: 'bubble (liquid x)', labelAt: [0.55, 75] }, { f: y => 1 / (y / 86.35 + (1 - y) / 32.58), label: 'dew (vapour y)', labelAt: [0.6, 43] }],
  marks: [{ x: 0.4, y: 54.09, label: 'liquid' }, { x: 0.639, y: 54.09, label: 'vapour' }], caption: 'Benzene–toluene at 75 °C. A horizontal tie line at the system pressure joins the liquid (bubble curve) and vapour (dew curve) compositions.' })}
${EX('Example 4.9 — dew point', 'Vapour 60 mol% benzene, compressed at 75 °C. P at which condensation begins? Composition of the first drop?', 'Dew point: Σ y<sub>i</sub>P<sub>total</sub>/P<sub>i</sub><sup>vap</sup> = 1 → 1/P<sub>total</sub> = 0.6/86.35 + 0.4/32.58 → <b>P<sub>total</sub> = 52.0 kPa</b>. x<sub>B</sub> = y<sub>B</sub>P<sub>total</sub>/P<sub>B</sub><sup>vap</sup> = 0.6 × 52.0/86.35 = <b>0.361</b>.')}
<h2>Compressing a vapour mixture, step by step</h2>
<p>A vapour of <b>64 mol% benzene and 36 mol% toluene</b> is compressed at 25 °C (ideal; P<sup>vap</sup>: benzene 94.8 mmHg, toluene 28.4 mmHg). At what pressure does condensation begin? Three stages need to be kept apart: before any liquid exists, while liquid and vapour coexist, and after the last vapour is gone.</p>
${plot({ x: [0, 1], y: [20, 100], xlabel: 'mole fraction benzene', ylabel: 'P (mmHg)', xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [20, 40, 60, 80, 100],
  series: [{ f: x => 28.4 + x * (94.8 - 28.4), label: 'bubble (liquid x)', labelAt: [0.02, 53] }, { f: y => 1 / (y / 94.8 + (1 - y) / 28.4), label: 'dew (vapour y)', labelAt: [0.3, 26] }],
  vlines: [{ x: 0.64, label: 'y = 0.64' }],
  marks: [{ x: 0.64, y: 51.47, label: 'dew point 51.5', dx: 6, dy: 14 }, { x: 0.3475, y: 51.47, label: 'first drop', dx: 6, dy: 18 }, { x: 0.64, y: 70.9, label: 'bubble point 70.9', dx: 6, dy: -6 }],
  caption: 'Benzene–toluene at 25 °C. Compression moves straight up the line y = 0.64: vapour only below the dew curve, two phases between the curves, liquid only above the bubble curve. The first drop sits on the bubble curve at the same pressure (tie line).' })}
${steps([
  '<b>Vapour only (below 51.5 mmHg).</b> There is no liquid, so there is no x and Raoult\'s law does not apply yet. The vapour is just an ideal-gas mixture of fixed composition, so Dalton gives P<sub>A</sub> = y<sub>A</sub>P<sub>total</sub>: both partial pressures rise in proportion as P<sub>total</sub> rises.',
  '<b>Condensation begins (dew point).</b> The first drop of liquid is in equilibrium with the vapour, so for each component the vapour partial pressure (Dalton) must equal what the liquid supports (Raoult): y<sub>A</sub>P<sub>total</sub> = x<sub>A</sub>P<sub>A</sub><sup>vap</sup>. Solve each for x and use x<sub>B</sub> + x<sub>T</sub> = 1:' + EQ('[[ y<sub>B</sub>P<sub>total</sub> || P<sub>B</sub><sup>vap</sup> ]] + [[ y<sub>T</sub>P<sub>total</sub> || P<sub>T</sub><sup>vap</sup> ]] = 1 &nbsp;→&nbsp; [[1 || P<sub>total</sub>]] = [[0.64 || 94.8]] + [[0.36 || 28.4]] = 0.006751 + 0.012676 = 0.019427') + '<b>P<sub>total</sub> = 51.5 mmHg.</b> First drop: x<sub>B</sub> = 0.64 × 51.47/94.8 = <b>0.348</b>, x<sub>T</sub> = 0.36 × 51.47/28.4 = <b>0.652</b> (they add to 1, a good check). The first liquid is rich in toluene, the <i>less</i> volatile component.',
  '<b>Two phases (51.5 → 70.9 mmHg).</b> Now Raoult applies, but x is <b>not constant</b>: as more condenses, the liquid composition shifts toward the overall 64% benzene. So the partial pressures keep changing and P<sub>total</sub> keeps rising. (A <i>pure</i> substance is different: x = 1 always, so it condenses at one constant pressure, P<sup>vap</sup>.)',
  '<b>Last bubble disappears (bubble point).</b> All of the material is now liquid, so the liquid has the original composition, x<sub>B</sub> = 0.64: P<sub>total</sub> = 0.64(94.8) + 0.36(28.4) = 60.67 + 10.22 = <b>70.9 mmHg</b>. The last bubble has y<sub>B</sub> = 60.67/70.9 = 0.856.'])}
${DATA(['Stage', 'P<sub>total</sub> (mmHg)', 'Law for P<sub>A</sub>', 'P<sub>benzene</sub>', 'P<sub>toluene</sub>'], [
  ['vapour only', '&lt; 51.5', 'Dalton: y<sub>A</sub>P<sub>total</sub>', '0.64P<sub>total</sub>', '0.36P<sub>total</sub>'],
  ['dew point', '51.5', 'Dalton = Raoult', '32.9', '18.5'],
  ['bubble point', '70.9', 'Raoult: x<sub>A</sub>P<sub>A</sub><sup>vap</sup>', '60.7', '10.2']])}
<h3>Why doesn't condensation wait until P<sub>A</sub> = P<sub>A</sub><sup>vap</sup>?</h3>
<p>The tempting argument: "toluene condenses when its partial pressure reaches its vapour pressure, 28.4 mmHg, so 0.36P<sub>total</sub> = 28.4 and P<sub>total</sub> = 78.9 mmHg." That is the rule for a <b>pure</b> liquid, and it gives the wrong answer here: the real dew point, 51.5 mmHg, is much lower. Benzene's version (0.64P<sub>total</sub> = 94.8, P<sub>total</sub> = 148 mmHg) is further off still.</p>
<p>P<sub>A</sub><sup>vap</sup> is the partial pressure needed to keep a drop of <b>pure</b> A from evaporating. But the first drop is not pure: it is a <b>mixture</b> (35% benzene, 65% toluene). In a mixture each component's escaping tendency is diluted. Only the toluene molecules at the surface can leave, and they are 65% of it, so toluene evaporates from the drop at 65% of its pure rate. The vapour therefore only needs P<sub>T</sub> = x<sub>T</sub>P<sub>T</sub><sup>vap</sup> = 0.652 × 28.4 = <b>18.5 mmHg</b> to balance it, not 28.4. Likewise benzene needs only 0.348 × 94.8 = <b>32.9 mmHg</b>, not 94.8.</p>
<p>At 51.5 mmHg the vapour already supplies exactly these partial pressures (0.36 × 51.5 = 18.5 and 0.64 × 51.5 = 32.9), so a mixed drop of this composition can form and survive. Neither component is anywhere near its pure vapour pressure, yet both condense together. Mixing lowers each component's vapour pressure (the same effect behind vapour-pressure lowering in Lesson 4.4), so a mixture starts condensing sooner than either pure component would.</p>
${TRAP('Condensation of a mixture starts at the <b>dew point</b>: 1/P<sub>total</sub> = Σ y<sub>i</sub>/P<sub>i</sub><sup>vap</sup>. Do not set any single partial pressure equal to its pure P<sup>vap</sup>, because that only applies when the liquid formed is pure. Check: the x values you get must add to 1.', 'Dew point ≠ "P<sub>A</sub> reaches P<sub>A</sub><sup>vap</sup>"')}
${CHECK('u4l3q2')}
${EX('Example 4.10 — vapour given by mass (hard)', 'Vapour above benzene/toluene at 25 °C is 30.0% benzene by mass; P<sup>vap</sup> 94.8 and 28.4 mmHg. x<sub>toluene</sub> in the liquid?', 'Mass → mol: 30.0/78.11 = 0.3841, 70.0/92.14 = 0.7597 → y<sub>B</sub> = 0.3358. Dew-point formula: 1/P = 0.3358/94.8 + 0.6642/28.4 → P = 37.13 mmHg. x<sub>B</sub> = 0.3358 × 37.13/94.8 = 0.1315 → <b>x<sub>T</sub> = 0.868</b>.')}
${EX('Tutorial 7 P5 — liquid given by mass', 'A liquid is 38% styrene ({C8H8}) and 62% ethylbenzene ({C8H10}) by mass, at 90 °C. P<sup>vap</sup>: 134 and 182 mmHg. Vapour composition?',
  'Mass → mol: 38/104.15 = 0.3649, 62/106.17 = 0.5840 → x<sub>styrene</sub> = 0.3846. P<sub>S</sub> = 0.3846 × 134 = 51.5; P<sub>E</sub> = 0.6154 × 182 = 112.0; P = 163.5 mmHg → <b>y<sub>S</sub> = 0.31, y<sub>E</sub> = 0.69</b>. Raoult uses <i>mole</i> fractions — always convert a mass % first.')}
${EX('Tutorial 7 P6 — work backwards from P', 'Benzene–toluene at 25 °C has total vapour pressure 67.8 mmHg. P<sup>vap</sup>: benzene 94.1, toluene 28.4 mmHg. x<sub>benzene</sub>?',
  'P<sub>total</sub> = xP<sub>B</sub><sup>vap</sup> + (1 − x)P<sub>T</sub><sup>vap</sup> → x = (P<sub>total</sub> − P<sub>T</sub><sup>vap</sup>)/(P<sub>B</sub><sup>vap</sup> − P<sub>T</sub><sup>vap</sup>) = (67.8 − 28.4)/(94.1 − 28.4) = <b>0.600</b>.')}
${CHECK('u4l3q3')}
`,
  questions: [
    { id: 'u4l3q1', diff: 2, type: 'multi', src: 'Example 4.8 style', gen: R => {
      const [a, b, fa, fb, Pa, Pb, u, T] = R.pick(PAIRS); const x = R.int(10, 90) / 100; const P = x * Pa + (1 - x) * Pb;
      return { prompt: `An ideal ${a}–${b} solution at ${T} °C has x<sub>${a}</sub> = ${x.toFixed(2)}. P<sup>vap</sup>: ${a} ${Pa} ${u}, ${b} ${Pb} ${u}.`, parts: [
        { label: '(a)', prompt: 'total vapour pressure', type: 'num', unit: u, answer: P }, { label: '(b)', prompt: `y<sub>${a}</sub> in the vapour`, type: 'num', answer: x * Pa / P }],
        solution: `P<sub>A</sub> = ${x.toFixed(2)} × ${Pa} = ${sf(x * Pa, 4)}; P<sub>B</sub> = ${(1 - x).toFixed(2)} × ${Pb} = ${sf((1 - x) * Pb, 4)}; P = ${sf(P, 4)} ${u}; y<sub>A</sub> = ${sf(x * Pa, 4)}/${sf(P, 4)} = <b>${sf(x * Pa / P)}</b>` };
    }},
    { id: 'u4l3q2', diff: 3, type: 'multi', src: 'Example 4.9 style', gen: R => {
      const [a, b, fa, fb, Pa, Pb, u, T] = R.pick(PAIRS); const y = R.int(20, 80) / 100; const P = 1 / (y / Pa + (1 - y) / Pb);
      return { prompt: `A vapour of ${(y * 100).toFixed(0)} mol% ${a} and ${(100 - y * 100).toFixed(0)} mol% ${b} is compressed at ${T} °C (ideal; P<sup>vap</sup> ${Pa} and ${Pb} ${u}).`, parts: [
        { label: '(a)', prompt: 'pressure at which condensation begins', type: 'num', unit: u, answer: P }, { label: '(b)', prompt: `mole fraction of ${a} in the first drop`, type: 'num', answer: y * P / Pa }],
        solution: `Dew point: Σx<sub>i</sub> = 1 with x<sub>i</sub> = y<sub>i</sub>P/P<sub>i</sub><sup>vap</sup> → 1/P = ${y}/${Pa} + ${(1 - y).toFixed(2)}/${Pb} → P = <b>${sf(P)} ${u}</b>. x<sub>A</sub> = ${y} × ${sf(P, 4)}/${Pa} = <b>${sf(y * P / Pa)}</b>` };
    }},
    { id: 'u4l3q3', diff: 3, type: 'num', src: 'Example 4.10 style', hint: 'Convert the vapour mass % to mole fraction first, then use the dew-point relation.', gen: R => {
      const [a, b, fa, fb, Pa, Pb, u, T] = R.pick(PAIRS); const w = R.int(20, 70);
      const na = w / M(fa), nb = (100 - w) / M(fb); const y = na / (na + nb); const P = 1 / (y / Pa + (1 - y) / Pb); const xa = y * P / Pa;
      return { prompt: `The vapour above an ideal ${a}–${b} solution at ${T} °C is ${w}% ${a} <b>by mass</b>. P<sup>vap</sup>: ${a} ${Pa} ${u}, ${b} ${Pb} ${u}. Mole fraction of ${a} in the liquid?`, answer: xa,
        solution: `Vapour mol: ${w}/${M(fa).toFixed(2)} = ${sf(na, 4)}, ${100 - w}/${M(fb).toFixed(2)} = ${sf(nb, 4)} → y<sub>A</sub> = ${sf(y, 4)}. 1/P = ${sf(y, 4)}/${Pa} + ${sf(1 - y, 4)}/${Pb} → P = ${sf(P, 4)} ${u}. x<sub>A</sub> = y<sub>A</sub>P/P<sub>A</sub><sup>vap</sup> = <b>${sf(xa)}</b>` };
    }},
    { id: 'u4l3q4', diff: 2, type: 'num', src: 'Practice 4.3/4.5', gen: R => {
      const [a, b, fa, fb, Pa, Pb, u, T] = R.pick(PAIRS); const giv = R.pick(['x', 'y']); const v = R.int(15, 85) / 100;
      if (giv === 'x') { const P = (1 - v) * Pa + v * Pb; return { prompt: `An ideal ${a}–${b} liquid at ${T} °C has x<sub>${b}</sub> = ${v}. y<sub>${a}</sub> in the equilibrium vapour? (P<sup>vap</sup> ${Pa}, ${Pb} ${u})`, answer: (1 - v) * Pa / P, solution: `P = ${(1 - v).toFixed(2)}(${Pa}) + ${v}(${Pb}) = ${sf(P, 4)}; y<sub>A</sub> = ${sf((1 - v) * Pa, 4)}/${sf(P, 4)} = <b>${sf((1 - v) * Pa / P)}</b>` }; }
      const P = 1 / ((1 - v) / Pa + v / Pb); return { prompt: `The vapour above an ideal ${a}–${b} solution at ${T} °C has y<sub>${b}</sub> = ${v}. x<sub>${a}</sub> in the liquid? (P<sup>vap</sup> ${Pa}, ${Pb} ${u})`, answer: (1 - v) * P / Pa, solution: `1/P = ${(1 - v).toFixed(2)}/${Pa} + ${v}/${Pb} → P = ${sf(P, 4)}; x<sub>A</sub> = y<sub>A</sub>P/P<sub>A</sub><sup>vap</sup> = <b>${sf((1 - v) * P / Pa)}</b>` };
    }},
    { id: 'u4l3q5', diff: 2, type: 'num', src: 'Example 4.6 style', gen: R => {
      const s = R.sig(0.01, 0.05, 2), P = R.int(5, 30), kg = R.pick([100, 500, 1000]);
      return { prompt: `A gas dissolves in water to ${s} g per kg water at 20 °C under 1.00 atm of that gas. What mass (g) dissolves in ${kg} kg of water under ${P} atm of the gas at 20 °C?`, answer: s * P * kg, unit: 'g', solution: `Henry: solubility ∝ partial pressure → ${s} × ${P} = ${sf(s * P)} g/kg × ${kg} kg = <b>${sf(s * P * kg)} g</b>` };
    }},
    { id: 'u4l3q6', diff: 3, type: 'num', src: 'Example 4.7 style', gen: R => {
      const depth = R.pick([10, 20, 30, 40]); const Pd = 1 + depth / 10; const V = R.pick([5.0, 4.5, 6.0]);
      const dn = 6.1e-4 * 0.79 * (Pd - 1) * V; const vol = dn * R_ * 298.15;
      return { prompt: `N<sub>2</sub> solubility in blood ≈ 6.1×10<sup>−4</sup> mol/L at 1 atm N<sub>2</sub>. A diver with ${V} L of blood ascends rapidly from ${depth} m (air pressure ${Pd.toFixed(1)} atm) to the surface (1.0 atm). Air is 79% N<sub>2</sub>. Volume of N<sub>2</sub> (L, at 1.0 atm, 25 °C) released?`, answer: vol, unit: 'L',
        solution: `ΔP<sub>N2</sub> = 0.79 × (${Pd.toFixed(1)} − 1.0) = ${sf(0.79 * (Pd - 1), 3)} atm → Δn = 6.1×10<sup>−4</sup> × ${sf(0.79 * (Pd - 1), 3)} × ${V} = ${sf(dn)} mol → V = nRT/P = <b>${sf(vol)} L</b>` };
    }},
    { id: 'u4l3q7', diff: 3, type: 'num', src: 'Practice 4.4', gen: R => {
      const V = R.int(250, 1000); const c0 = 2.18e-3, c25 = 1.26e-3; const vol = (c0 - c25) * V / 1000 * R_ * 298.15 * 1000;
      return { prompt: `At 1.00 atm {O2}, the solubility of {O2} in water is 2.18×10<sup>−3</sup> M at 0 °C and 1.26×10<sup>−3</sup> M at 25 °C. What volume (mL, at 25 °C and 1.00 atm) of {O2} is expelled when ${V} mL of {O2}-saturated water is heated from 0 to 25 °C?`, answer: vol, unit: 'mL',
        solution: `Δn = (2.18 − 1.26)×10<sup>−3</sup> × ${V / 1000} L = ${sf((c0 - c25) * V / 1000)} mol → V = nRT/P = <b>${sf(vol)} mL</b>` };
    }},
    { id: 'u4l3q8', diff: 2, type: 'multi', src: 'Example 4.5 style', gen: R => {
      const solute = R.pick([['ethanol', 'C2H6O'], ['methanol', 'CH4O'], ['acetone', 'C3H6O'], ['glucose', 'C6H12O6']]); const x = R.pick([0.020, 0.050, 0.100, 0.030]); const rho = R.pick([0.997, 0.990, 0.985, 1.02]);
      const ms = x * M(solute[1]), mw = (1 - x) * M('H2O');
      return { prompt: `An aqueous solution of ${solute[0]} has mole fraction x = ${x} and density ${rho} g/mL.`, parts: [
        { label: '(a)', prompt: 'molality', type: 'num', unit: 'mol/kg', answer: x / (mw / 1000) }, { label: '(b)', prompt: 'molarity', type: 'num', unit: 'M', answer: x / ((ms + mw) / rho / 1000) }],
        solution: `Basis 1 mol total: ${x} mol solute (${sf(ms, 4)} g), ${1 - x} mol water (${sf(mw, 4)} g). Molality = ${x}/${sf(mw / 1000, 4)} kg = ${sf(x / (mw / 1000))} m. Volume = ${sf(ms + mw, 4)} g / ${rho} = ${sf((ms + mw) / rho, 4)} mL → molarity = ${sf(x / ((ms + mw) / rho / 1000))} M.` };
    }},
    { id: 'u4l3q9', diff: 2, type: 'mcq', src: 'Concept 4.6', prompt: 'Non-ideal mixture of A (P<sup>vap</sup> = 100 mmHg) and B (200 mmHg). The total vapour pressure above some mixture is 205 mmHg. Which is true?', choices: ['Positive deviation; the mixture\'s normal boiling point can be lower than either pure component\'s', 'Negative deviation; it boils higher than either component', 'Ideal behaviour', 'Positive deviation; it boils higher than either component', 'Cannot tell'], answer: 0,
      solution: 'An ideal mixture can\'t exceed 200 mmHg (the larger pure P<sup>vap</sup>), so 205 means positive deviation (weaker A–B attraction). Higher vapour pressure → reaches 1 atm at a lower T → minimum-boiling behaviour.' },
    { id: 'u4l3q10', diff: 1, type: 'mcq', fixed: true, src: 'Concept 4.5', prompt: 'An ideal solution is 50 mol% A and 50 mol% B; A is more volatile. In the equilibrium vapour:', choices: ['y<sub>A</sub> = y<sub>B</sub> = 0.50', 'y<sub>A</sub> &gt; y<sub>B</sub>', 'y<sub>A</sub> &lt; y<sub>B</sub>', 'not enough information'], answer: 1, solution: 'y<sub>A</sub>/y<sub>B</sub> = P<sub>A</sub><sup>vap</sup>/P<sub>B</sub><sup>vap</sup> &gt; 1 at equal liquid mole fractions.' },
    { id: 'u4l3q11', diff: 2, type: 'num', src: 'Petrucci 14.51', gen: R => {
      const mb = R.sig(20, 60, 3), mt = R.sig(20, 80, 3); const nb = mb / M('C6H6'), nt = mt / M('C7H8'); const x = nb / (nb + nt); const P = x * 95.1 + (1 - x) * 28.4;
      return { prompt: `${mb} g benzene ({C6H6}) and ${mt} g toluene ({C7H8}) are mixed at 25 °C (P<sup>vap</sup>: 95.1 and 28.4 mmHg). Total vapour pressure (mmHg)?`, answer: P, unit: 'mmHg',
        solution: `n<sub>B</sub> = ${sf(nb, 4)}, n<sub>T</sub> = ${sf(nt, 4)} → x<sub>B</sub> = ${sf(x, 4)}. P = ${sf(x, 4)}(95.1) + ${sf(1 - x, 4)}(28.4) = <b>${sf(P)} mmHg</b>` };
    }},
    { id: 'u4l3q12', diff: 3, type: 'num', src: 'Petrucci 14.105', prompt: 'At 25 °C and 1 atm of each pure gas, the solubility of {O2} in water is 28.31 mL/L and of {N2} is 14.34 mL/L. Air is 78.08% {N2}, 20.95% {O2}. What is the volume % of {O2} in the air dissolved in water (in equilibrium with air at 1 atm)?', answer: 28.31 * 0.2095 / (28.31 * 0.2095 + 14.34 * 0.7808) * 100, unit: '%',
      solution: 'Henry: dissolved amount ∝ partial pressure. O<sub>2</sub>: 28.31 × 0.2095 = 5.93 mL/L; N<sub>2</sub>: 14.34 × 0.7808 = 11.20 mL/L. O<sub>2</sub> share = 5.93/17.13 = <b>34.6%</b> — dissolved air is enriched in O<sub>2</sub>.' },
    { id: 'u4l3q13', diff: 2, type: 'num', gen: R => {
      const g = R.pick(Object.keys(HENRY)); const i = R.int(0, 4); const T = [0, 10, 20, 30, 40][i]; const P = R.sig(0.5, 10, 2); const H = HENRY[g][i] * 1e4;
      return { prompt: `Using Henry's law P = Hx with H({${g}}, ${T} °C) = ${HENRY[g][i]}×10<sup>4</sup> atm, what is the mole fraction of dissolved {${g}} in water under a {${g}} partial pressure of ${P} atm?`, answer: P / H, solution: `x = P/H = ${P}/${sf(H, 3)} = <b>${sf(P / H)}</b> (tiny, as expected)` };
    }},
    { id: 'u4l3q14', diff: 1, type: 'mcq', prompt: 'In a dilute solution of {O2} in water, which laws describe the vapour-phase partial pressures?', choices: ['Henry\'s law for {O2}; Raoult\'s law for water', 'Raoult\'s law for both', 'Henry\'s law for both', 'Raoult\'s law for {O2}; Henry\'s law for water', 'Dalton\'s law only'], answer: 0, solution: 'Henry\'s law applies to the dilute solute, Raoult\'s law to the nearly pure solvent.' },
    { id: 'u4l3q15', diff: 2, type: 'num', src: 'Petrucci 14.22', gen: R => {
      const acid = R.pick([['HNO3', 30.00, 1.18], ['H2SO4', 25.0, 1.18], ['HCl', 37.0, 1.19], ['NaOH', 20.0, 1.22]]);
      return { prompt: `A ${acid[1]}%-by-mass aqueous {${acid[0]}} solution has density ${acid[2]} g/mL. Molarity?`, answer: 1000 * acid[2] * acid[1] / 100 / M(acid[0]), unit: 'M',
        solution: `1 L = ${1000 * acid[2]} g solution × ${acid[1] / 100} = ${sf(1000 * acid[2] * acid[1] / 100, 4)} g / ${M(acid[0]).toFixed(2)} = <b>${sf(1000 * acid[2] * acid[1] / 100 / M(acid[0]))} M</b>` };
    }},
    { id: 'u4l3q16', diff: 2, type: 'mcq', src: 'Tutorial 7 P1', hint: 'P<sub>water</sub> = x<sub>water</sub>P<sup>vap</sup>. Convert all four to the solute mole fraction.', gen: R => {
      const sol = R.pick([['acetone', 'C3H6O'], ['ethanol', 'C2H6O'], ['methanol', 'CH4O'], ['urea', 'CH4N2O'], ['glucose', 'C6H12O6']]); const Ms = M(sol[1]), Mw = M('H2O');
      const hi = R.rand() < 0.5; let v, xs;
      for (let k = 0; k < 200; k++) {
        v = k === 0 && R.rand() < 0.3 ? [0.1, 0.1, 0.1, 0.1] : [R.pick([0.1, 0.5, 1, 2, 5]), R.pick([0.05, 0.1, 0.2, 0.5]), R.pick([0.05, 0.1, 0.2, 0.5]), R.pick([0.001, 0.002, 0.005, 0.01, 0.1])];
        const na = v[0] / Ms, nb = v[1], nc = v[2];
        xs = [na / (na + (100 - v[0]) / Mw), nb / (nb + (1000 - v[1] * Ms) / Mw), nc / (nc + 1000 / Mw), v[3]];
        const srt = xs.slice().sort((a, b) => a - b); const ok = hi ? srt[1] / srt[0] > 1.15 : srt[3] / srt[2] > 1.15;
        if (ok) break;
      }
      const ans = xs.indexOf(hi ? Math.min(...xs) : Math.max(...xs));
      const p3 = z => z.toPrecision(3); const lab = [`${p3(v[0])}% ${sol[0]} by mass`, `${p3(v[1])} M ${sol[0]}`, `${p3(v[2])} mol ${sol[0]} per kg water`, `x<sub>${sol[0]}</sub> = ${p3(v[3])}`];
      return { prompt: `Four aqueous ${sol[0]} ({${sol[1]}}) solutions at 25 °C (take ρ ≈ 1.00 g/mL for all). Which has the <b>${hi ? 'highest' : 'lowest'}</b> partial pressure of water in the vapour above it?`, choices: lab, answer: ans,
        solution: `P<sub>water</sub> = x<sub>water</sub>P<sup>vap</sup>, so ${hi ? 'highest' : 'lowest'} P<sub>water</sub> = ${hi ? 'smallest' : 'largest'} solute mole fraction. ${lab.map((l, i) => `${l}: x = ${sf(xs[i])}`).join('; ')}. (For the molarity, 1 L of solution ≈ 1000 g, minus the solute mass, is water.) → <b>${lab[ans]}</b>.` };
    }},
    { id: 'u4l3q17', diff: 3, type: 'num', src: 'Tutorial 7 P2', hint: 'x = P/K with P in the same units as K (torr). Then n<sub>gas</sub> ≈ x·n<sub>water</sub>, and V = nRT/P at STP (1 bar, 0 °C).', gen: R => {
      const g = R.pick([['CH4', 3.46e7], ['O2', 3.30e7], ['N2', 6.51e7], ['CO', 4.4e7], ['CO2', 1.24e6]]);
      const Pk = g[0] === 'CO2' ? R.int(10, 50) * 10 : R.int(50, 250) * 10; const L = R.pick([0.50, 1.0, 2.0, 5.0]); const rho = R.pick([0.998, 0.997]);
      const Pt = Pk * 760 / 101.325; const x = Pt / g[1]; const nw = L * 1000 * rho / M('H2O'); const ng = x / (1 - x) * nw; const V = ng * 0.08314 * 273.15;
      return { prompt: `Estimate the volume (L, at STP = 1 bar and 0 °C) of {${g[0]}} that dissolves in ${L.toFixed(1)} L of water (ρ = ${rho} g/cm<sup>3</sup>) when the {${g[0]}} partial pressure is ${Pk} kPa. Henry's law constant: P = Kx with K = ${sf(g[1], 3)} torr.`, answer: V, unit: 'L',
        solution: `P = ${Pk} kPa × 760/101.325 = ${sf(Pt, 4)} torr → x = ${sf(Pt, 4)}/${sf(g[1], 3)} = ${sf(x)}. n<sub>water</sub> = ${L * 1000 * rho} g/18.02 = ${sf(nw, 4)} mol → n<sub>gas</sub> = x·n<sub>water</sub>/(1 − x) = ${sf(ng)} mol. V = nRT/P = ${sf(ng)} × 0.08314 × 273.15/1 bar = <b>${sf(V)} L</b>.` };
    }},
    { id: 'u4l3q18', diff: 2, type: 'num', src: 'Tutorial 7 P5', hint: 'Raoult\'s law needs <i>mole</i> fractions — convert the mass % first.', gen: R => {
      const pr = R.pick([...PAIRS.filter(p => p[1] !== 'water'), ['styrene', 'ethylbenzene', 'C8H8', 'C8H10', 134, 182, 'mmHg', 90]]);
      const [a, b, fa, fb, Pa, Pb, u, T] = pr; const w = R.int(15, 85);
      const na = w / M(fa), nb = (100 - w) / M(fb); const x = na / (na + nb); const P = x * Pa + (1 - x) * Pb; const y = x * Pa / P;
      return { prompt: `An ideal liquid mixture is ${w}% ${a} ({${fa}}) and ${100 - w}% ${b} ({${fb}}) <b>by mass</b>, at ${T} °C. P<sup>vap</sup>: ${a} ${Pa} ${u}, ${b} ${Pb} ${u}. Mole fraction of ${a} in the equilibrium vapour?`, answer: y,
        solution: `n: ${w}/${M(fa).toFixed(2)} = ${sf(na, 4)}, ${100 - w}/${M(fb).toFixed(2)} = ${sf(nb, 4)} → x<sub>A</sub> = ${sf(x, 4)}. P<sub>A</sub> = ${sf(x * Pa, 4)}, P<sub>B</sub> = ${sf((1 - x) * Pb, 4)}, P = ${sf(P, 4)} ${u} → y<sub>A</sub> = <b>${sf(y)}</b>.${Pa < Pb ? ` (${a} is the <i>less</i> volatile one here, so y<sub>A</sub> &lt; x<sub>A</sub>.)` : ''}` };
    }},
    { id: 'u4l3q19', diff: 2, type: 'multi', src: 'Tutorial 7 P6', gen: R => {
      const [a, b, fa, fb, Pa, Pb, u, T] = R.pick(PAIRS); const P = +((R.int(15, 85) / 100) * (Pa - Pb) + Pb).toPrecision(3);
      const x = (P - Pb) / (Pa - Pb); const y = x * Pa / P;
      return { prompt: `The total vapour pressure above an ideal ${a}–${b} liquid at ${T} °C is ${P} ${u}. P<sup>vap</sup>: ${a} ${Pa} ${u}, ${b} ${Pb} ${u}.`, parts: [
        { label: '(a)', prompt: `mole fraction of ${a} in the liquid`, type: 'num', answer: x },
        { label: '(b)', prompt: `mole fraction of ${a} in the vapour`, type: 'num', answer: y }],
        solution: `(a) P = xP<sub>A</sub><sup>vap</sup> + (1 − x)P<sub>B</sub><sup>vap</sup> → x = (${P} − ${Pb})/(${Pa} − ${Pb}) = <b>${sf(x)}</b>. (b) y = xP<sub>A</sub><sup>vap</sup>/P = ${sf(x, 4)} × ${Pa}/${P} = <b>${sf(y)}</b>.` };
    }},
    { id: 'u4l3q20', diff: 3, type: 'num', src: 'Tutorial 7 P7', hint: 'C = k<sub>H</sub>P gives the <b>partial</b> pressure of the gas. Watch the molar mass of a diatomic gas.', gen: R => {
      const g = R.pick([['O2', 1.3e-3], ['N2', 6.1e-4], ['CH4', 1.4e-3], ['CO2', 3.4e-2]]);
      const y = R.pick([5, 10, 18, 25, 40, 60]) / 100, Pt = R.num(0.5, 9, 1), V = R.pick([100, 250, 500, 1000]);
      const mg = +(g[1] * Pt * y * V / 1000 * M(g[0]) * 1000).toPrecision(2); const C = mg / 1000 / M(g[0]) / (V / 1000); const ans = C / g[1] / y;
      return { prompt: `A planet's atmosphere is ${Math.round(y * 100)} mol% {${g[0]}}. A glass with ${V} mL of water at 20 °C holds ${mg} mg of dissolved {${g[0]}}. Henry's constant k<sub>H</sub> for {${g[0]}} is ${sf(g[1], 2)} mol·L<sup>−1</sup>·atm<sup>−1</sup>. What is the atmospheric pressure (atm)?`, answer: ans, unit: 'atm',
        solution: `C = (${mg}×10<sup>−3</sup> g ÷ ${M(g[0]).toFixed(2)} g/mol)/${V / 1000} L = ${sf(C)} M. P<sub>${g[0]}</sub> = C/k<sub>H</sub> = ${sf(C / g[1])} atm. P = P<sub>${g[0]}</sub>/y = ${sf(C / g[1])}/${y} = <b>${sf(ans)} atm</b>.` };
    }},
  ],
};

/* ---------------- 4.4 Colligative ---------------- */
const SALT_I = [['NaCl', 2], ['KI', 2], ['CaCl2', 3], ['MgBr2', 3], ['LaCl3', 4], ['NH4NO3', 2], ['K2SO4', 3], ['Al(NO3)3', 4], ['MgSO4', 2], ['CaF2', 3]];
const L4 = {
  id: 'u4l4', title: '4.4 Colligative properties',
  outcomes: ['Explain vapour-pressure lowering, boiling-point elevation and freezing-point depression', 'Find molar masses from colligative data', 'Use the van \'t Hoff factor and find % dissociation'],
  notes: `
<p><b>Colligative properties</b> depend only on the <i>number</i> of solute particles per solvent, not on <b>which solute</b> it is. They do depend on the <b>solvent</b>: K<sub>b</sub> and K<sub>f</sub> are properties of the solvent alone (water: 0.512 and 1.86), the same for every solute. The four properties are vapour-pressure lowering, boiling-point elevation, freezing-point depression (and osmotic pressure, not covered).</p>
<h2>Vapour-pressure lowering</h2>
<p>A non-volatile solute dilutes the solvent at the surface (Raoult): P<sub>solvent</sub> = x<sub>solvent</sub>P<sup>vap</sup><sub>solvent</sub>, so</p>
${EQ('ΔP<sub>solvent</sub> = P<sub>solvent</sub> − P<sup>vap</sup><sub>solvent</sub> = −x<sub>solute</sub>P<sup>vap</sup><sub>solvent</sub>', [["P<sub>solvent</sub>", "solvent's partial pressure above the solution"], ["P<sup>vap</sup><sub>solvent</sub>", "vapour pressure of the <b>pure</b> solvent at the same T"], ["x<sub>solute</sub>", "mole fraction of solute particles (count each ion separately)"], ["ΔP<sub>solvent</sub>", "negative: the vapour pressure goes <b>down</b> (some books quote the lowering as a positive number)"]])}
${KEY(`ΔP<sub>solvent</sub> is always the change in the <b>solvent's</b> partial pressure. Whether it is also the change in the <b>total</b> pressure depends on the solute:<ul>
<li><b>Non-volatile solute</b> (sugar, salt, urea, most solids): it contributes no vapour, P<sub>solute</sub> = 0. The solvent is the only thing above the liquid, so P<sub>total</sub> = P<sub>solvent</sub> and <b>ΔP<sub>total</sub> = ΔP<sub>solvent</sub></b>. This is the case the colligative formulas are built for.</li>
<li><b>Volatile solute</b> (benzene in toluene, ethanol in water): the solute has its own vapour pressure, so it adds a partial pressure of its own. ΔP<sub>solvent</sub> still equals −x<sub>solute</sub>P<sup>vap</sup><sub>solvent</sub>, but the total is <b>not</b> P<sup>vap</sup><sub>solvent</sub> + ΔP<sub>solvent</sub>. Apply Raoult to <b>each</b> component and add: P<sub>total</sub> = x<sub>A</sub>P<sub>A</sub><sup>vap</sup> + x<sub>B</sub>P<sub>B</sub><sup>vap</sup> (Lesson 4.3).</li></ul>
Example, x = 0.10 of solute in water (P<sup>vap</sup><sub>water</sub> = 23.8 mmHg at 25 °C): with glucose, P<sub>total</sub> = 0.90 × 23.8 = <b>21.4 mmHg</b>, lower than pure water. With a volatile solute of P<sup>vap</sup> = 300 mmHg, P<sub>water</sub> is still 21.4 mmHg, but P<sub>total</sub> = 21.4 + 0.10 × 300 = <b>51.4 mmHg</b>: the total pressure <b>rises</b>, even though the water's own partial pressure fell by the same 2.38 mmHg.`, 'Solvent pressure vs total pressure')}
${EX('Example 4.11', '10.44 g of a non-volatile compound in 100. g benzene at 22 °C; P = 74 mmHg (pure: 84.73). M?', 'x<sub>solute</sub> = 1 − 74/84.73 = 0.1266. n<sub>benzene</sub> = 1.280 mol → n<sub>solute</sub> = x/(1−x) × 1.280 = 0.1856 mol → <b>M = 56 g/mol</b>.')}
<h2>Boiling-point elevation and freezing-point depression</h2>
<p>At the pure solvent's normal bp the solution's vapour pressure is &lt; 1 atm, so it doesn't boil — you must heat it further. The solid–liquid line also shifts: the solution freezes lower (road salt).</p>
${EQ('ΔT<sub>b</sub> = T<sub>b,solution</sub> − T<sub>b,pure solvent</sub> = iK<sub>b</sub>m &nbsp;&nbsp;&nbsp; ΔT<sub>f</sub> = T<sub>f,solution</sub> − T<sub>f,pure solvent</sub> = −iK<sub>f</sub>m', [["ΔT<sub>b</sub>, ΔT<sub>f</sub>", "change in boiling / freezing point (K or °C, same size)"], ["i", "van 't Hoff factor = moles of particles per mole of solute dissolved: 1 for sugar, ≈2 for NaCl, ≈3 for CaCl<sub>2</sub> (more under <i>Electrolytes</i> below)"], ["K<sub>b</sub>, K<sub>f</sub>", "constants of the <b>solvent</b> (K·kg/mol); water 0.512 and 1.86"], ["m", "<b>molality</b> = mol solute / kg <b>solvent</b> " + NB("not mass, not molarity")]])}
<table><tr><th>Solvent</th><th>K<sub>b</sub> (K·kg/mol)</th><th>K<sub>f</sub> (K·kg/mol)</th></tr>${KB.map(k => `<tr><td>${k[0]}</td><td>${k[1]}</td><td>${k[2]}</td></tr>`).join('')}</table>
${KEY('Molar mass from colligative data: n<sub>solute</sub> = ΔT/(iK) × kg solvent, then M = mass/n. The solvent mass goes in <b>kg</b>.', 'Recipe')}
${EX('Example 4.12', '39.8 g sugar in 200. g water raises bp by 0.30 °C. M?', 'm = 0.30/0.512 = 0.586 mol/kg × 0.200 kg = 0.117 mol → <b>M = 340 g/mol</b>.')}
${EX('Example 4.13', 'K<sub>f</sub>(HgCl<sub>2</sub>) = 34.3. 0.849 g mercurous chloride (empirical HgCl) in 50. g HgCl<sub>2</sub> lowers fp by 1.24 °C. M and formula?', 'm = 1.24/34.3 = 0.03615 × 0.050 kg = 1.808×10<sup>−3</sup> mol → M = 470 g/mol. HgCl = 236 → <b>Hg<sub>2</sub>Cl<sub>2</sub></b>.')}
<h2>Electrolytes: van 't Hoff factor</h2>
<p>i = (moles of particles in solution)/(moles of solute dissolved). Ideal maximum = number of ions: NaCl 2, CaCl<sub>2</sub> 3, LaCl<sub>3</sub> 4. Real i is lower at higher concentration because ions pair up (NaCl: 1.81 at 1.0 m, 1.97 at 0.001 m).</p>
${EX('Example 4.14', '0.2453 g LaCl<sub>3</sub> in 100. g water, full dissociation. bp?', '1.000×10<sup>−3</sup> mol/0.100 kg = 0.01000 m; i = 4 → ΔT = 4 × 0.512 × 0.0100 = 0.0205 → <b>100.020 °C</b>.')}
<h3>Partial dissociation: the degree of dissociation α</h3>
<p>Not every salt splits up completely (weak electrolytes never do, and strong ones fall short at high concentration). The <b>degree of dissociation α</b> is the <b>fraction of the dissolved formula units that break into ions</b>: 0 ≤ α ≤ 1, and % dissociation = 100α. Your guided notes call it <b>x</b> ("the fraction that dissociates"); Tutorial 8 calls it the degree of dissociation. Same thing.</p>
<p><b>Deriving i from α</b>: count the particles from 1 mol of solute. For AB<sub>2</sub> ⇌ A<sup>2+</sup> + 2B<sup>−</sup>:</p>
<table><tr><th>Species</th><th>Before (mol)</th><th>After (mol)</th></tr>
<tr><td>AB<sub>2</sub> (intact)</td><td>1</td><td>1 − α</td></tr>
<tr><td>A<sup>2+</sup></td><td>0</td><td>α</td></tr>
<tr><td>B<sup>−</sup></td><td>0</td><td>2α</td></tr>
<tr><td><b>Total particles = i</b></td><td>1</td><td><b>1 + 2α</b></td></tr></table>
<p>In general, if each formula unit gives ν ions, the intact part contributes (1 − α) and the ions contribute να:</p>
${EQ('i = (1 − α) + να = 1 + (ν − 1)α &nbsp;&nbsp;⇔&nbsp;&nbsp; α = [[ i − 1 || ν − 1 ]]', [["i", "van 't Hoff factor (measured, from ΔT = iKm)"], ["ν", "ions per formula unit if fully dissociated: NaCl 2, AB<sub>2</sub> or CaCl<sub>2</sub> 3, LaCl<sub>3</sub> 4"], ["α", "degree of dissociation (fraction, 0–1) " + NB('the guided notes write x; not the mole fraction x')]])}
<table><tr><th>Salt</th><th>ν</th><th>i</th></tr>
<tr><td>AB (NaCl)</td><td>2</td><td>1 + α</td></tr>
<tr><td>AB<sub>2</sub> (CaCl<sub>2</sub>)</td><td>3</td><td>1 + 2α</td></tr>
<tr><td>AB<sub>3</sub> (LaCl<sub>3</sub>)</td><td>4</td><td>1 + 3α</td></tr></table>
${KEY('<ol><li>Measured ΔT → <b>i = ΔT/(K·m)</b>.</li><li>Count ν from the dissociation equation.</li><li><b>α = (i − 1)/(ν − 1)</b>.</li><li>Sanity check: 1 ≤ i ≤ ν, so 0 ≤ α ≤ 1. Outside that range means a wrong m (grams instead of kg, molarity instead of molality) or a wrong ν.</li></ol>', 'Recipe: degree of dissociation from a colligative measurement')}
${TRAP('Don\'t reuse "i = 1 + α" (the NaCl result) for every salt. It only holds for ν = 2. For AB<sub>2</sub> it\'s 1 + 2α: in Tutorial 8 P2, 1 + α gives 34% instead of the correct 17%.', 'Trap: count the ions for this salt')}
<p>The same α returns in Unit 5 for gases (e.g. N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub>), built from the same "1 − α left, products in proportion" bookkeeping.</p>
${EX('Example 4.15 — % dissociation (hard)', '15 g NaCl in 250 mL water raises bp by 0.852 °C. % dissociation?', 'm = 0.2567 mol/0.250 kg = 1.027 m → i = 0.852/(0.512 × 1.027) = 1.62. NaCl has ν = 2, so i = 1 + α → α = 1.62 − 1 = <b>62%</b>.')}
${CHECK('u4l4q4')}
${EX('Tutorial 8 P2 — AB<sub>2</sub>, partial dissociation', 'AB<sub>2</sub> ⇌ A<sup>2+</sup> + 2B<sup>−</sup>. A 0.10 molal solution freezes at −0.250 °C (K<sub>f</sub> = 1.86). Degree of dissociation?',
  'i = 0.250/(1.86 × 0.10) = 1.344. Per mole AB<sub>2</sub>: (1 − α) + α + 2α = 1 + 2α particles → α = 0.344/2 = <b>17%</b>. Using 1 + α (the NaCl formula) would give 34%: always count the ions for <i>this</i> salt, ν = 3.')}
${TIP('Concentration given as <b>mass %</b> (Tutorial 8 P1)? Take a 100 g basis: 15.0 % NaBr = 15.0 g NaBr in <b>85.0 g</b> water, not 100 g. Then m = (15.0/102.89)/0.0850 = 1.715 mol/kg, i = 2, ΔT<sub>b</sub> = 2(0.512)(1.715) = 1.76 → <b>101.76 °C</b>.', 'Mass percent → molality')}
<h2>Mixtures of solutes</h2>
<p>Particles from every solute add up: ΔT = K × Σ(i<sub>j</sub>m<sub>j</sub>). With two unknown masses, use two equations: the total mass, and the total moles of particles from ΔT (the same idea as the Mg–Al alloy and stearic/palmitic acid problems).</p>
${EX('Tutorial 8 P5 (advanced)', '4.0 g of sucrose ({C12H22O11}) + {Zn(NO3)2} dissolved in 150.0 g water freezes at −0.768 °C. Zn(NO<sub>3</sub>)<sub>2</sub> dissociates completely. Mass fraction of sucrose?',
  steps(['Particles: n = 0.768/1.86 × 0.1500 kg = 0.06194 mol.', 'Let s = g sucrose: s/342.30 + 3(4.0 − s)/189.40 = 0.06194 (i = 3 for {Zn^2+} + 2{NO3^-}).', '0.002921s + 0.06336 − 0.01584s = 0.06194 → s = 0.110 g → <b>2.8% sucrose</b>.']) +
  '<p class="small muted">This one is very sensitive to rounding: nearly all the particles come from the salt, so the sucrose is a small difference between two big numbers. Carry 4+ significant figures until the end.</p>')}
${CHECK('u4l4q15')}
`,
  questions: [
    { id: 'u4l4q1', diff: 2, type: 'num', src: 'Example 4.12 style', gen: R => {
      const Mt = R.int(120, 600); const ms = R.sig(5, 50, 3); const kg = R.pick([0.100, 0.200, 0.250, 0.500]); const [nm, Kb, Kf] = R.pick(KB.slice(0, 3)); const dT = +(Kb * ms / Mt / kg).toPrecision(2);
      const ans = ms / (dT / Kb * kg);
      return { prompt: `${ms} g of a non-volatile, non-dissociating solute dissolved in ${kg * 1000} g ${nm} raises the boiling point by ${dT} °C (K<sub>b</sub> = ${Kb} K·kg/mol). Molar mass?`, answer: ans, unit: 'g/mol',
        solution: `m = ${dT}/${Kb} = ${sf(dT / Kb, 4)} mol/kg × ${kg} kg = ${sf(dT / Kb * kg, 4)} mol → M = ${ms}/${sf(dT / Kb * kg, 4)} = <b>${sf(ans)} g/mol</b>` };
    }},
    { id: 'u4l4q2', diff: 3, type: 'mcq', src: 'Example 4.13 style', gen: R => {
      const c = R.pick([['HgCl', 2, 'HgCl2', 34.3], ['C2H5', 2, 'C6H6', 5.12], ['CH2O', 6, 'H2O', 1.86], ['C3H4O', 2, 'C6H12', 20.0], ['C4H5N2O', 2, 'C6H6', 5.12], ['CH', 6, 'C6H12', 20.0]]);
      const [ef, n, solv, Kf] = c; const Mf = M(ef) * n; const ms = R.sig(0.5, 3, 3); const g = R.pick([25, 50, 100]); const dT = +(Kf * ms / Mf / (g / 1000)).toPrecision(3);
      const a = atoms(ef); const mult = k => Object.entries(a).map(([e, q]) => e + (q * k === 1 ? '' : q * k)).join('');
      const opts = [...new Set([n, 1, n + 1, n * 2, Math.max(1, n - 1) === n ? n + 2 : n - 1, 3])].filter(k => k > 0).slice(0, 5);
      return { prompt: `A compound with empirical formula {${ef}}: ${ms} g in ${g} g {${solv}} (K<sub>f</sub> = ${Kf} K·kg/mol) lowers the freezing point by ${dT} °C. Molecular formula?`, choices: opts.map(k => `{${mult(k)}}`), answer: 0,
        solution: `n = (${dT}/${Kf}) × ${g / 1000} kg = ${sf(dT / Kf * g / 1000, 4)} mol → M = ${sf(ms / (dT / Kf * g / 1000), 4)} g/mol ÷ ${M(ef).toFixed(2)} = ${(ms / (dT / Kf * g / 1000) / M(ef)).toFixed(2)} → <b>{${mult(n)}}</b>` };
    }},
    { id: 'u4l4q3', diff: 2, type: 'num', src: 'Example 4.14 / Practice 4.7', gen: R => {
      const [s, i] = R.pick(SALT_I); const m = R.sig(0.5, 80, 3); const g = R.pick([100, 250, 500, 750, 1000]); const which = R.pick(['b', 'f']);
      const mol = m / M(s) / (g / 1000);
      const T = which === 'b' ? 100 + i * 0.512 * mol : -i * 1.86 * mol;
      return { prompt: `${m} g {${s}} is dissolved in ${g} g water. Assuming complete dissociation, what is the ${which === 'b' ? 'normal boiling point' : 'freezing point'} (°C)? (K<sub>b</sub> = 0.512, K<sub>f</sub> = 1.86 K·kg/mol)`, answer: T, unit: '°C', atol: Math.max(0.002, Math.abs(T - (which === 'b' ? 100 : 0)) * 0.02),
        solution: `m = ${m}/${M(s).toFixed(2)}/${g / 1000} = ${sf(mol, 4)} mol/kg; i = ${i}. ΔT = ${i} × ${which === 'b' ? 0.512 : 1.86} × ${sf(mol, 4)} = ${sf(Math.abs(T - (which === 'b' ? 100 : 0)), 4)} → <b>${which === 'b' ? sf(T, 6) : sf(T, 4)} °C</b>` };
    }},
    { id: 'u4l4q4', diff: 3, type: 'num', src: 'Example 4.15 style', hint: 'Find i from ΔT, then i = 1 + (ν − 1)α, α = fraction dissociated.', gen: R => {
      const [s, nu] = R.pick([['NaCl', 2], ['KCl', 2], ['MgSO4', 2], ['CaCl2', 3]]); const x = R.int(40, 90) / 100; const g = R.pick([15, 10, 20]); const kg = R.pick([0.250, 0.500]);
      const mol = g / M(s) / kg; const i = 1 + (nu - 1) * x; const dT = +(i * 0.512 * mol).toPrecision(3); const ir = dT / (0.512 * mol); const xr = (ir - 1) / (nu - 1);
      return { prompt: `${g} g {${s}} in ${kg * 1000} g water raises the boiling point by ${dT} °C (K<sub>b</sub> = 0.512 °C·kg/mol). Percent dissociation?`, answer: xr * 100, unit: '%', tol: 0.03,
        solution: `m = ${g}/${M(s).toFixed(2)}/${kg} = ${sf(mol, 4)} m. i = ${dT}/(0.512 × ${sf(mol, 4)}) = ${sf(ir, 4)}. Fully dissociated gives ${nu} ions: i = 1 + ${nu - 1}α → α = ${sf(xr)} = <b>${sf(xr * 100)}%</b>` };
    }},
    { id: 'u4l4q5', diff: 2, type: 'num', src: 'Practice 4.6', gen: R => {
      const Kf = R.pick([20.0, 5.12, 37.7, 8.1]); const solv = { 20: 'cyclohexane', 5.12: 'benzene', 37.7: 'camphor', 8.1: 'nitrobenzene' }[Kf];
      const sol = R.pick(['C6H6', 'C10H8', 'C6H12O6']); const ms = R.sig(0.5, 2, 3); const g = R.pick([50, 80, 100]); const dT = +(Kf * ms / M(sol) / (g / 1000)).toPrecision(2);
      return { prompt: `Adding ${ms} g {${sol}} to ${g} g ${solv} lowers its freezing point by ${dT} °C. K<sub>f</sub> of ${solv}?`, answer: dT / (ms / M(sol) / (g / 1000)), unit: 'K·kg/mol', tol: 0.04,
        solution: `m = ${ms}/${M(sol).toFixed(2)}/${g / 1000} = ${sf(ms / M(sol) / (g / 1000), 4)} m → K<sub>f</sub> = ${dT}/m = <b>${sf(dT / (ms / M(sol) / (g / 1000)))}</b>` };
    }},
    { id: 'u4l4q6', diff: 3, type: 'num', src: 'Example 4.11 style', gen: R => {
      const Mt = R.int(50, 300); const ms = R.sig(5, 20, 3); const gb = R.pick([100, 150, 200]); const P0 = 84.73;
      const nb = gb / M('C6H6'), ns = ms / Mt; const P = +(P0 * nb / (nb + ns)).toPrecision(3); const x = 1 - P / P0; const ans = ms / (x / (1 - x) * nb);
      return { prompt: `${ms} g of a non-volatile compound in ${gb} g benzene at 22 °C gives a solution with vapour pressure ${P} mmHg (pure benzene: ${P0} mmHg). Molar mass of the compound?`, answer: ans, unit: 'g/mol', tol: 0.03,
        solution: `x<sub>solute</sub> = 1 − ${P}/${P0} = ${sf(x, 4)}. n<sub>benzene</sub> = ${sf(nb, 4)} mol → n<sub>solute</sub> = [x/(1 − x)]n<sub>benzene</sub> = ${sf(x / (1 - x) * nb, 4)} mol → M = <b>${sf(ans)} g/mol</b>` };
    }},
    { id: 'u4l4q7', diff: 1, type: 'mcq', src: 'Concept 4.7', gen: R => {
      const set = R.sample(SALT_I.filter(s => s[0] !== 'MgSO4'), 4); const best = set.reduce((a, b) => b[1] > a[1] ? b : a);
      if (set.filter(s => s[1] === best[1]).length > 1) return { prompt: `1 mol each of ${set.map(s => `{${s[0]}}`).join(', ')} is dissolved in 1 kg water (complete dissociation). Which solution has the highest boiling point?`, choices: [...set.map(s => `{${s[0]}}`), 'two or more are tied'], answer: 4, fixed: true, solution: `i values: ${set.map(s => `{${s[0]}} ${s[1]}`).join(', ')} — tie at the top.` };
      return { prompt: `1 mol each of ${set.map(s => `{${s[0]}}`).join(', ')} is dissolved in 1 kg water (complete dissociation). Which solution has the highest boiling point?`, choices: set.map(s => `{${s[0]}}`), answer: set.indexOf(best), fixed: true, solution: `Most particles wins: i = ${set.map(s => `{${s[0]}} ${s[1]}`).join(', ')}.` };
    }},
    { id: 'u4l4q8', diff: 3, type: 'num', src: 'Petrucci 14.111', gen: R => {
      const T = R.pick([-5, -10, -15, -20]); const L = R.pick([10.0, 20.0, 5.0]);
      const mol = -T / 1.86 * L; const V = mol * M('C2H6O2') / 1.12 / 1000;
      return { prompt: `What volume (L) of ethylene glycol ({HOCH2CH2OH}, ρ = 1.12 g/mL) must be added to ${L} L of water (K<sub>f</sub> = 1.86 °C·kg/mol, take ρ<sub>water</sub> = 1.00 kg/L) to make a solution that freezes at ${T} °C?`, answer: V, unit: 'L',
        solution: `m = ${-T}/1.86 = ${sf(-T / 1.86, 4)} mol/kg × ${L} kg = ${sf(mol, 4)} mol × 62.07 g/mol = ${sf(mol * 62.07, 4)} g ÷ 1.12 g/mL = <b>${sf(V)} L</b>` };
    }},
    { id: 'u4l4q9', diff: 3, type: 'multi', src: 'Petrucci 14.96', hint: 'Each solution has a different solvent: one is nitrobenzene with dissolved benzene, the other benzene with dissolved nitrobenzene.', prompt: 'Nitrobenzene ({C6H5NO2}: fp 5.7 °C, K<sub>f</sub> = 8.1) and benzene ({C6H6}: fp 5.5 °C, K<sub>f</sub> = 5.12 °C·kg/mol) are miscible. Two different solutions both freeze at 0.0 °C. Give each composition as mass % nitrobenzene.',
      parts: [{ label: '(a)', prompt: 'nitrobenzene-rich solution', type: 'num', unit: '%', answer: 1000 / (1000 + 5.7 / 8.1 * M('C6H6')) * 100 }, { label: '(b)', prompt: 'benzene-rich solution', type: 'num', unit: '%', answer: 5.5 / 5.12 * M('C6H5NO2') / (1000 + 5.5 / 5.12 * M('C6H5NO2')) * 100 }],
      solution: '(a) Solvent nitrobenzene: m<sub>benzene</sub> = 5.7/8.1 = 0.704 mol/kg → 54.97 g benzene per 1000 g nitrobenzene → 1000/1055 = <b>94.8%</b>.<br>(b) Solvent benzene: m<sub>nitro</sub> = 5.5/5.12 = 1.074 mol/kg → 132.3 g per 1000 g benzene → 132.3/1132.3 = <b>11.7%</b>.' },
    { id: 'u4l4q10', diff: 3, type: 'num', src: 'Petrucci 14.95', hint: 'Two unknowns (g stearic, g palmitic): total mass and total moles (from ΔT<sub>f</sub>).', prompt: 'A 1.115 g sample of commercial stearic acid ({C18H36O2}) contains some palmitic acid ({C16H32O2}). It is dissolved in 50.00 mL benzene (ρ = 0.879 g/mL); the solution freezes at 5.072 °C (pure benzene 5.533 °C, K<sub>f</sub> = 5.12 °C·kg/mol). Mass % palmitic acid?', type: 'num',
      answer: (() => { const n = (5.533 - 5.072) / 5.12 * 0.04395; const Ms = M('C18H36O2'), Mp = M('C16H32O2'); const p = (n - 1.115 / Ms) / (1 / Mp - 1 / Ms); return p / 1.115 * 100; })(), unit: '%', tol: 0.12,
      solution: (() => { const n = (5.533 - 5.072) / 5.12 * 0.04395; const Ms = M('C18H36O2'), Mp = M('C16H32O2'); const p = (n - 1.115 / Ms) / (1 / Mp - 1 / Ms); return `Benzene = 43.95 g. n<sub>total</sub> = (0.461/5.12) × 0.04395 kg = ${sf(n, 4)} mol.<br>s + p = 1.115; s/${Ms.toFixed(2)} + p/${Mp.toFixed(2)} = ${sf(n, 4)} → p = ${sf(p, 3)} g → <b>${sf(p / 1.115 * 100, 2)}%</b>. (This answer is very sensitive to rounding — a typical "hard" exam twist; tolerance is wide.)`; })() },
    { id: 'u4l4q11', diff: 3, type: 'mcq', src: 'Petrucci 14.76', prompt: 'Coniferin (C, H, O): combustion of 1.205 g gives 0.698 g {H2O} and 2.479 g {CO2}. A 2.216 g sample in 48.68 g water boils at 100.068 °C (K<sub>b</sub> = 0.512). Molecular formula?', choices: ['{C16H22O8}', '{C8H11O4}', '{C12H18O6}', '{C16H24O8}', '{C14H20O7}'], answer: 0,
      solution: 'C: 2.479/44.01 = 0.05633 mol; H: 2 × 0.698/18.015 = 0.07749 mol; O: (1.205 − 0.6766 − 0.0781)/16.00 = 0.02815 mol → 2 : 2.75 : 1 → {C8H11O4} (171.2). Boiling: m = 0.068/0.512 = 0.1328 → n = 6.465×10<sup>−3</sup> → M = 343 → ×2 → {C16H22O8}.' },
    { id: 'u4l4q12', diff: 2, type: 'mcq', prompt: 'The measured van \'t Hoff factor for NaCl is 1.81 at 1.0 m but 1.97 at 0.001 m. Why?', choices: ['At higher concentration, oppositely charged ions associate into ion pairs, reducing the number of independent particles', 'NaCl is less soluble at low concentration', 'K<sub>b</sub> depends on concentration', 'NaCl dissociates into 3 ions at low concentration', 'Water evaporates more from dilute solutions'], answer: 0, solution: 'i approaches the ideal value (2) only at infinite dilution; ion pairing lowers it at higher concentration.' },
    { id: 'u4l4q13', diff: 2, type: 'num', src: 'Tutorial 8 P1', hint: 'Basis 100 g of solution: the water is (100 − w) g.', gen: R => {
      const [s, i] = R.pick(SALT_I.filter(x => x[0] !== 'CaF2')); const w = R.sig(2, 20, 3); const which = R.pick(['b', 'f']);
      const m = w / M(s) / ((100 - w) / 1000); const dT = i * (which === 'b' ? 0.512 : 1.86) * m; const T = which === 'b' ? 100 + dT : -dT;
      return { prompt: `An aqueous solution is ${w}% {${s}} by mass. Assuming ideal behaviour and complete dissociation, what is its ${which === 'b' ? 'boiling point at 1 atm' : 'freezing point'} (°C)? (K<sub>b</sub> = 0.512, K<sub>f</sub> = 1.86 kg·°C/mol)`, answer: T, unit: '°C', tol: 0, atol: Math.max(0.01, dT * 0.02),
        solution: `100 g basis: ${w} g {${s}} in ${sf(100 - w, 4)} g water. m = (${w}/${M(s).toFixed(2)})/${sf((100 - w) / 1000, 4)} kg = ${sf(m, 4)} mol/kg; i = ${i}. ΔT = ${i} × ${which === 'b' ? 0.512 : 1.86} × ${sf(m, 4)} = ${sf(dT, 4)} → <b>${which === 'b' ? (100 + dT).toFixed(2) : (-dT).toFixed(2)} °C</b>` };
    }},
    { id: 'u4l4q14', diff: 3, type: 'num', src: 'Tutorial 8 P2', hint: 'Count the particles from one formula unit: 1 − x + νx.', gen: R => {
      const [sym, nu, ions] = R.pick([['AB', 2, 'A<sup>+</sup> + B<sup>−</sup>'], ['AB<sub>2</sub>', 3, 'A<sup>2+</sup> + 2B<sup>−</sup>'], ['A<sub>2</sub>B', 3, '2A<sup>+</sup> + B<sup>2−</sup>'], ['AB<sub>3</sub>', 4, 'A<sup>3+</sup> + 3B<sup>−</sup>']]);
      const x = R.int(10, 85) / 100; const m = R.pick([0.050, 0.10, 0.15, 0.20, 0.25]); const which = R.pick(['f', 'b']); const K = which === 'f' ? 1.86 : 0.512;
      const dT = +(K * m * (1 + (nu - 1) * x)).toPrecision(3); const i = dT / (K * m); const xr = (i - 1) / (nu - 1);
      return { prompt: `A salt ${sym} dissociates partially in water: ${sym} ⇌ ${ions}. A ${sf(m, 2)} molal solution ${which === 'f' ? `freezes at −${dT} °C (K<sub>f</sub> = 1.86` : `boils at ${(100 + dT).toFixed(3)} °C (K<sub>b</sub> = 0.512`} kg·°C/mol). Degree of dissociation (%)?`, answer: xr * 100, unit: '%', tol: 0.04,
        solution: `i = ${dT}/(${K} × ${sf(m, 2)}) = ${sf(i, 4)}. Per formula unit: (1 − x) + ${nu}x = 1 + ${nu - 1}x → x = (${sf(i, 4)} − 1)/${nu - 1} = <b>${sf(xr * 100)}%</b>` };
    }},
    { id: 'u4l4q15', diff: 3, type: 'num', src: 'Tutorial 8 P5', hint: 'Two equations: total mass, and total moles of particles (from ΔT<sub>f</sub>). Remember i for the salt.', gen: R => {
      const [nf, nn, ef, i] = R.pick([['C12H22O11', 'sucrose', 'Zn(NO3)2', 3], ['C6H12O6', 'glucose', 'NaCl', 2], ['CH4N2O', 'urea', 'CaCl2', 3], ['C12H22O11', 'sucrose', 'KBr', 2], ['C3H8O3', 'glycerol', 'MgCl2', 3]]);
      const mt = R.sig(2, 8, 2); const g = R.pick([100.0, 150.0, 200.0, 250.0]); const f = R.int(20, 80) / 100;
      const Mn = M(nf), Me = M(ef); const np = f * mt / Mn + i * (1 - f) * mt / Me; const dT = +(1.86 * np / (g / 1000)).toPrecision(3);
      const n = dT / 1.86 * g / 1000; const s = (n - i * mt / Me) / (1 / Mn - i / Me);
      return { prompt: `A ${mt} g mixture of ${nn} ({${nf}}) and {${ef}} is dissolved in ${g.toFixed(1)} g water. The solution freezes at −${dT} °C. Assuming {${ef}} dissociates completely (K<sub>f</sub> = 1.86 kg·°C/mol), what is the mass percent of ${nn} in the mixture?`, answer: s / mt * 100, unit: '%', tol: 0.04,
        solution: `Particles: n = ${dT}/1.86 × ${g / 1000} kg = ${sf(n, 4)} mol. With s g ${nn}: s/${Mn.toFixed(2)} + ${i}(${mt} − s)/${Me.toFixed(2)} = ${sf(n, 4)} → s = (${sf(n, 4)} − ${sf(i * mt / Me, 4)})/(${sf(1 / Mn, 4)} − ${sf(i / Me, 4)}) = ${sf(s, 3)} g → <b>${sf(s / mt * 100)}%</b>` };
    }},
  ],
};

addUnit({ id: 'u4', num: 4, short: 'Unit 4 · Phase Equilibrium', title: 'Unit 4: Phase Equilibrium', isNew: true, examSize: 14,
  intro: 'New since the midterm. Vapour pressure and Clausius–Clapeyron, phase diagrams, then solutions (Henry vs Raoult) and colligative properties. The usual confusion is <b>when to use Henry vs Raoult</b>: Henry for a dilute solute (usually a dissolved gas), Raoult for the solvent or for ideal liquid mixtures.',
  lessons: [L1, L2, L3, L4] });
})();
