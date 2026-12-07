/* Tutorials 1–8 — every tutorial problem with its worked solution, plus a "new numbers" version.
   The practice questions are aliases of generators that live in the topic lessons (unit1–5.js),
   so each tutorial problem is also part of its unit's practice pool and unit exam. */
'use strict';
(function () {
const find = id => {
  for (const u of COURSE.units) for (const l of u.lessons) for (const q of l.questions) if (q.id === id) return [q, l];
  throw new Error('tutorials.js: unknown question ' + id);
};
/** alias a topic-lesson question into a tutorial lesson under a new id */
const A = (id, qid, src) => { const [q, l] = find(qid); return Object.assign({}, q, { id, src, home: l.id }); };
const TIER = { B: 'Beginner tier (below exam level)', I: 'Intermediate tier (exam multiple-choice level)', A: 'Advanced tier (exam long-answer level)' };
/** one tutorial problem: statement + worked solution + inline check (alias `${tid}p${n}`) with new numbers */
const S = (tid, n, tier, qid, title, prompt, sol) => {
  const [, l] = find(qid);
  return `<h2>Problem ${n} · ${title}</h2><p class="small muted">${TIER[tier]} · topic lesson: <a href="#/l/${l.id}">${l.title}</a></p>
${EX('As set in the tutorial', prompt, sol)}${CHECK(`${tid}p${n}`)}`;
};

/* ---------------- Tutorial 1 ---------------- */
const T1 = {
  id: 't1', title: 'Tutorial 1 · Units, isotopes & formulas',
  outcomes: ['Chain unit conversions, including temperature <i>differences</i>', 'Count protons, neutrons and electrons; back out isotope abundances', 'Go from empirical formula + molar mass to molecular formula'],
  notes: `
<p>Unit 1.1–1.2 material. Problem 6 is long but every step is a conversion factor, so write the units on every factor.</p>
${S('t1', 1, 'B', 'u1l1q10', 'Thermal conductivity', 'He at 100 K: 0.730 mW·cm<sup>−1</sup>·K<sup>−1</sup>. Convert to Btu·h<sup>−1</sup>·ft<sup>−1</sup>·°F<sup>−1</sup>.',
  '0.730 [[mW || cm·K]] × [[1 W || 1000 mW]] × [[3.4121 Btu/h || 1 W]] × [[100 cm || 3.28084 ft]] × [[1 K || 1 °C]] × [[1 °C || 1.8 °F]] = <b>0.0422 Btu/(h·ft·°F)</b>. "Per K" is a temperature <i>difference</i>, so it converts with the factor 1.8 only.')}
${S('t1', 2, 'B', 'u1l2q1', 'Subatomic particles', 'Protons, electrons, neutrons in (a) <sup>108</sup>Pd and (b) <sup>228</sup>Ra<sup>2+</sup>.',
  '(a) Z = 46 → 46 p, 46 e, 108 − 46 = <b>62 n</b>. (b) Z = 88 → 88 p; charge +2 means 2 electrons lost → <b>86 e</b>; 228 − 88 = <b>140 n</b>.')}
${S('t1', 3, 'I', 'u1l1q11', 'Solar panels (SDG 7)', 'A 20 kW system of 15%-efficient PV cells, 6 h full sun per day; efficiency (%) = [(panel kW/area m²)/(1 kW/m²)] × 100%. (a) Panel area? (b) Households powered at 2501 kWh/yr each?',
  '(a) 0.15 = 20/A → <b>A = 130 m²</b> (about 15 dorm rooms). (b) 20 kW × 6 h/day × 365 day = 43 800 kWh/yr; 43 800/2501 = 17.5 → <b>17 households</b>.')}
${S('t1', 4, 'I', 'u1l2q2', 'Isotope abundance', 'Potassium has two stable isotopes with 20 and 22 neutrons. Using the periodic table (39.0983), % with 20 neutrons?',
  'Z = 19, so the isotopes are <sup>39</sup>K and <sup>41</sup>K. 39.0983 = 39x + 41(1 − x) → 2x = 1.9017 → x = 0.95 → <b>95% <sup>39</sup>K</b>, 5% <sup>41</sup>K.')}
${S('t1', 5, 'I', 'u1l2q9', 'Sorbic acid', 'Empirical formula {C3H4O}, M = 112.13. (a) Molecular formula? (b) Atoms per molecule? (c) T/F: the C:H:O mass ratio is 3:4:1. (d) T/F: aspidinol, {C12H16O4}, has the same empirical formula.',
  '(a) M({C3H4O}) = 56.06 → n = 2 → <b>{C6H8O2}</b>. (b) <b>16</b>. (c) <b>False</b>: 3:4:1 is the atom ratio; the elements have different masses. (d) <b>True</b>: {C12H16O4} ÷ 4 = {C3H4O}.')}
${S('t1', 6, 'A', 'u1l1q12', 'Gold nugget to Timbits', '12.2 grains of gold; $3405 USD/troy oz; 1 USD = 1.37 CAD; 31.1 g = 1 troy oz; 1 g = 15.43 grains. Timbits: 10-pack 3.72 CAD, 20-pack 5.98 CAD. How many Timbits?',
  '12.2/15.43 g × (1/31.1) troy oz × 3405 × 1.37 = <b>118.60 CAD</b>. The 20-pack is cheaper per Timbit (29.9¢ vs 37.2¢): 118.60/5.98 → 19 boxes = 113.62 CAD, leaving 4.98 CAD → one 10-pack. Total = <b>390 Timbits</b> with 1.26 CAD left.')}
`,
  questions: [A('t1p1', 'u1l1q10', 'Tutorial 1 P1'), A('t1p2', 'u1l2q1', 'Tutorial 1 P2'), A('t1p3', 'u1l1q11', 'Tutorial 1 P3'), A('t1p4', 'u1l2q2', 'Tutorial 1 P4'), A('t1p5', 'u1l2q9', 'Tutorial 1 P5'), A('t1p6', 'u1l1q12', 'Tutorial 1 P6')],
};

/* ---------------- Tutorial 2 ---------------- */
const T2 = {
  id: 't2', title: 'Tutorial 2 · Stoichiometry, yield & solutions',
  outcomes: ['Mass-to-mass stoichiometry with diatomic reactants', 'Molecular formula from mass % and molar mass', 'Limiting reactant and % yield from an unbalanced equation', 'Two-reaction (back-titration) and dilution problems'],
  notes: `
<p>Unit 1.3–1.5 material. Problems 1 and 3 are where the midterm traps live: {Cl2} is 70.9 g/mol, and an unbalanced equation must be balanced before anything else.</p>
${S('t2', 1, 'B', 'u1l3q9', 'PCl<sub>3</sub> from Cl<sub>2</sub>', `${RXN('6 {Cl2}(g) + {P4}(s) → 4 {PCl3}(l)')}If 75.3 g {PCl3} is produced, how many grams of {Cl2} are consumed?`,
  '75.3/137.32 = 0.5484 mol {PCl3} × 6/4 = 0.8225 mol {Cl2} × <b>70.9</b> g/mol = <b>58.3 g</b>.')}
${S('t2', 2, 'I', 'u1l4q10', 'Cortisol', 'Cortisol (M = 362.47) is 69.6% C, 8.34% H, 22.1% O. Molecular formula?',
  'Basis 1 mol = 362.47 g. C: 0.696 × 362.47 = 252.3 g ÷ 12.011 = 21.0; H: 30.23 g ÷ 1.008 = 30.0; O: 80.11 g ÷ 15.999 = 5.00 → <b>{C21H30O5}</b>.')}
${S('t2', 3, 'I', 'u1l5q13', 'Percent yield, unbalanced equation', `${RXN('{NH3} + {O2} → NO + {H2O}', '(unbalanced)')}80.0 g {NH3} and 200. g {O2} give 40.0 g NO. % yield?`,
  'Balance: 4 {NH3} + 5 {O2} → 4 NO + 6 {H2O}. {NH3}: 4.698 mol needs 5.873 mol {O2}; 6.250 mol available → <b>{NH3} limits</b>. Theoretical NO = 4.698 × 30.01 = 141.0 g. Yield = 40.0/141.0 = <b>28.4%</b>.')}
${S('t2', 4, 'I', 'u1l5q9', 'Two reactions share the HCl', `${RXLIST([['(1)', '{CaCO3}(s) + 2 HCl(aq) → {CaCl2}(aq) + {H2O}(l) + {CO2}(g)'], ['(2)', '2 HCl(aq) + {Ba(OH)2}(aq) → {BaCl2}(aq) + 2 {H2O}(l)']])}50 mL HCl(aq) is added to 0.2000 g {CaCO3}; all the {CaCO3} reacts by (1). The excess HCl then reacts completely with {Ba(OH)2} by (2), producing 62 mL of 0.025 M {BaCl2}. Original [HCl]?`,
  'Reaction 1: 0.2000/100.09 × 2 = 0.003996 mol HCl. Reaction 2: 0.062 L × 0.025 × 2 = 0.003100 mol HCl. Total 0.007096 mol / 0.050 L = <b>0.14 M</b>.')}
${S('t2', 5, 'I', 'u1l4q7', 'Topping up a solution', 'Need 100.0 mL of 0.0750 M {AgNO3}; have 0.0500 M. Pipette 50.0 mL into a 100.0 mL flask, add solid {AgNO3}, dilute to the mark. Mass of {AgNO3}?',
  'Need 0.1000 × 0.0750 = 0.00750 mol; pipetted 0.0500 × 0.0500 = 0.00250 mol. Add 0.00500 mol × 169.87 = <b>0.850 g</b>.')}
${S('t2', 6, 'A', 'u1l4q8', 'Hydrocarbon from CO<sub>2</sub> only', '25 g of a hydrocarbon burns to give 75.7 g {CO2}. Empirical formula?',
  'C: 75.7/44.01 = 1.720 mol → 20.66 g. H by difference: 25 − 20.66 = 4.34 g → 4.306 mol. H/C = 2.50 → ×2 → <b>{C2H5}</b>. Only C can be traced from {CO2}; the rest of the mass is H.')}
`,
  questions: [A('t2p1', 'u1l3q9', 'Tutorial 2 P1'), A('t2p2', 'u1l4q10', 'Tutorial 2 P2'), A('t2p3', 'u1l5q13', 'Tutorial 2 P3'), A('t2p4', 'u1l5q9', 'Tutorial 2 P4'), A('t2p5', 'u1l4q7', 'Tutorial 2 P5'), A('t2p6', 'u1l4q8', 'Tutorial 2 P6')],
};

/* ---------------- Tutorial 3 ---------------- */
const T3 = {
  id: 't3', title: 'Tutorial 3 · Gases meet stoichiometry',
  outcomes: ['Use PV = nRT to get moles for stoichiometry', 'Find molar mass from vapour data, then the molecular formula', 'Atom economy of a multi-step process', 'Two-unknown problems (alloys, connected vessels)'],
  notes: `
<p>Mixes Unit 1 (stoichiometry, atom economy) with Unit 2.2 (ideal gas law). Problem 3 is the atom-economy trap: add the steps into one balanced overall equation and count every reactant.</p>
${S('t3', 1, 'B', 'u2l2q13', 'Acetylene from calcium carbide', `${RXN('{CaC2}(s) + 2 {H2O}(l) → {C2H2}(g) + {Ca(OH)2}(aq)')}750 cm<sup>3</sup> of {C2H2} is collected at 750 mmHg and 23 °C. Mass of {CaC2}?`,
  'n = (750/760 atm)(0.750 L)/(0.08206 × 296.15) = 0.0305 mol {C2H2} = mol {CaC2} × 64.10 = <b>2.0 g</b>.')}
${S('t3', 2, 'I', 'u1l4q11', 'Molar mass from vapour, then formula', '59.94% C, 13.44% H, 26.62% O. 5.00 g gives 3.31 L of vapour at 200 °C and 98.93 kPa. (a) M? (b) Molecular formula? (c) Empirical formula?',
  '(a) M = mRT/PV = 5.00(8.314)(473.15)/(98.93 × 3.31) = <b>60.1 g/mol</b>. (b) Basis 60.1 g: C 36.0 g → 3, H 8.08 g → 8, O 16.0 g → 1 → <b>{C3H8O}</b>. (c) Same, <b>{C3H8O}</b> (the ratio 3:8:1 doesn\'t reduce).')}
${S('t3', 3, 'I', 'u1l5q14', 'Atom economy: cellulose → ethanol', `${RXLIST([['Step 1', '({C6H10O5})<sub>n</sub> + n{H2O} → n{C6H12O6}'], ['Step 2', '{C6H12O6} → 2{C2H5OH} + 2{CO2}']])}Atom economy for ethanol?`,
  'Overall: ({C6H10O5})<sub>n</sub> + n{H2O} → 2n{C2H5OH} + 2n{CO2}. Reactants: 162.14n + 18.02n = 180.16n g. Ethanol: 2n × 46.07 = 92.14n g. AE = 92.14/180.16 = <b>51.1%</b>. The water consumed in step 1 counts.')}
${S('t3', 4, 'I', 'u2l2q14', 'Vinyl chloride in one breath', 'Limit 5 ppm by volume; a breath is 0.30 L at 743 mmHg and 20 °C. Molecules of vinyl chloride per breath?',
  'V = 0.30 × 5×10<sup>−6</sup> = 1.5×10<sup>−6</sup> L. n = (743/760)(1.5×10<sup>−6</sup>)/(0.08206 × 293.15) = 6.1×10<sup>−8</sup> mol × 6.022×10<sup>23</sup> = <b>3.7×10<sup>16</sup> molecules</b>.')}
${S('t3', 5, 'I', 'u2l2q10', 'Mass vs pressure plot', 'A rigid evacuated vessel at fixed T is filled with {O2}, then with unknown gas X; mass vs pressure is linear, and X\'s slope is twice {O2}\'s. Which could be X: {CO2}, {SO2}, {H2O}, {CH4}, {SO3}?',
  'm = (VM/RT)P, so the slope ∝ M. M<sub>X</sub> = 2 × 32 = 64 g/mol → <b>{SO2}</b>.')}
${S('t3', 6, 'A', 'u2l2q8', 'Connected vessels at different T', 'V<sub>1</sub> and V<sub>2</sub> hold {H2} at 0 °C and 1 atm. V<sub>2</sub> is heated to 100 °C (V<sub>1</sub> stays at 0 °C); P becomes 1.2176 atm. V<sub>1</sub>/V<sub>2</sub>?',
  'Total moles constant: P<sub>i</sub>(V<sub>1</sub> + V<sub>2</sub>)/T<sub>i</sub> = P<sub>f</sub>V<sub>1</sub>/T<sub>1</sub> + P<sub>f</sub>V<sub>2</sub>/T<sub>2</sub> → V<sub>1</sub>/V<sub>2</sub> = (P<sub>i</sub>/T<sub>i</sub> − P<sub>f</sub>/T<sub>2</sub>)/(P<sub>f</sub>/T<sub>1</sub> − P<sub>i</sub>/T<sub>i</sub>) = (1/273.15 − 1.2176/373.15)/(1.2176/273.15 − 1/273.15) = <b>0.5</b>.')}
${S('t3', 7, 'A', 'u1l5q7', 'Mg–Al alloy', '0.263 g Mg–Al alloy + excess {O2} → 0.483 g of MgO + {Al2O3}. Mass fraction of Mg?',
  'x g Mg → 1.658x g MgO; y g Al → 1.890y g {Al2O3}. x + y = 0.263 and 1.658x + 1.890y = 0.483 → 0.232x = 0.01407 → x = 0.0606 g → <b>0.23</b>.')}
`,
  questions: [A('t3p1', 'u2l2q13', 'Tutorial 3 P1'), A('t3p2', 'u1l4q11', 'Tutorial 3 P2'), A('t3p3', 'u1l5q14', 'Tutorial 3 P3'), A('t3p4', 'u2l2q14', 'Tutorial 3 P4'), A('t3p5', 'u2l2q10', 'Tutorial 3 P5'), A('t3p6', 'u2l2q8', 'Tutorial 3 P6'), A('t3p7', 'u1l5q7', 'Tutorial 3 P7')],
};

/* ---------------- Tutorial 4 ---------------- */
const T4 = {
  id: 't4', title: 'Tutorial 4 · Gas mixtures & real gases',
  outcomes: ['Partial pressure, mole fraction and volume fraction', 'Density of a gas mixture', 'Reacting gas mixtures at constant V and T', 'van der Waals and speed distributions'],
  notes: `
<p>Unit 2.1–2.4 material, and the closest match to the midterm's Dalton's-law questions. Problems 3 and 7 use the same trick: at constant V and T, partial pressure is proportional to moles, so you can do the stoichiometry directly in pressures.</p>
${S('t4', 1, 'B', 'u2l3q15', 'Partial pressures', 'Rigid vessel: P<sub>ethane</sub> = 0.80 atm, P<sub>methane</sub> = 2.3 atm. (a) P<sub>total</sub>? (b) Mole fraction of ethane? (c) Volume fraction of ethane?',
  '(a) <b>3.1 atm</b>. (b) 0.80/3.1 = <b>0.26</b>. (c) V<sub>i</sub>/V = n<sub>i</sub>/n = <b>0.26</b> (same as the mole fraction for ideal gases).')}
${S('t4', 2, 'I', 'u2l3q4', 'Heliox density', '79% He / 21% {O2} by volume. (a) Density at 25 °C and 1.00 atm? (b) At what pressure does it have the density of air (25 °C, 1.00 atm)?',
  '(a) M = 0.79(4.00) + 0.21(32.00) = 9.88 g/mol → ρ = PM/RT = <b>0.40 g/L</b>. (b) M<sub>air</sub> = 28.96 → ρ<sub>air</sub> = 1.18 g/L. P = ρRT/M<sub>mix</sub> = 1.18(0.08206)(298.15)/9.88 = <b>2.9 atm</b>.')}
${S('t4', 3, 'I', 'u2l3q9', 'Acetone decomposes in argon', `${RXN('{CH3COCH3}(g) → {C2H4}(g) + CO(g) + {H2}(g)', 'goes to completion')}Ar + acetone at 15 kPa, 298 K in 1.0 L. P<sub>final</sub> = 17.1 kPa. Original mole fraction of acetone?`,
  'Each acetone gives 3 gas molecules: net +2 per acetone. ΔP = 2P<sub>acetone</sub> = 2.1 kPa → P<sub>acetone</sub> = 1.05 kPa → y = 1.05/15 = <b>0.070</b>.')}
${S('t4', 4, 'I', 'u2l3q13', 'Calcium oxalate', `${RXLIST([['(1)', '{CaC2O4}(s) → {CaCO3}(s) + CO(g)'], ['(2)', '{CaCO3}(s) → CaO(s) + {CO2}(g)']])}0.50 L evacuated vessel with {CaC2O4}, heated to 1200 K; both reactions go to completion. Gas density 0.37501 g/L. Mass of {CaC2O4}?`,
  'n<sub>CO</sub> = n<sub>CO2</sub> = n. ρV = 0.1875 g = n(28.01 + 44.01) → n = 2.604×10<sup>−3</sup> mol × 128.10 = <b>0.33 g</b>. The 1200 K is a distractor.')}
${S('t4', 5, 'I', 'u2l4q6', 'van der Waals CO<sub>2</sub>', 'a = 3.59 atm·L²/mol², b = 0.0427 L/mol, 1 mol {CO2}. T/F: (A) 100. L, 273 K: ideal. (B) 1.00 L, 273 K: repulsions dominate. (C) 100. L: ideal from 273 to 1000 K.',
  '(A) P<sub>ideal</sub> = P<sub>vdW</sub> = 0.224 atm → <b>True</b>. (B) P<sub>ideal</sub> = 22.4, P<sub>vdW</sub> = 22.40/(1 − 0.0427) − 3.59 = 19.8 atm &lt; ideal → attractions dominate → <b>False</b>. (C) Higher T only makes it more ideal → <b>True</b>.')}
${S('t4', 6, 'A', 'u2l1q6', 'Speed distributions', 'Equal volumes of X, Y, Z. T<sub>X</sub> = T<sub>Y</sub> ≠ T<sub>Z</sub>; P<sub>X</sub> = P<sub>Z</sub> ≠ P<sub>Y</sub>; n<sub>Y</sub> = n<sub>Z</sub>. Y and Z have identical speed distributions; X\'s differs. Which could be the same gas?',
  'X, Y: same T, different distributions → different M. Y, Z: different T, same distribution → different M. X, Z: different T and different distributions — consistent with the same M. → <b>X and Z only</b>.')}
${S('t4', 7, 'A', 'u2l3q10', 'CO/CO<sub>2</sub> split (tough)', '5.00 mol graphite + 5.00 mol {O2} burn completely to CO, {CO2} and leftover {O2}. Cooled back to the original T, P has risen 17%. Mole fraction of CO?',
  'Only C + ½{O2} → CO changes gas moles (+½ per CO). n<sub>final</sub> = 1.17 × 5 = 5.85 → +0.85 mol = ½n<sub>CO</sub> → n<sub>CO</sub> = 1.70 → y = 1.70/5.85 = <b>0.29</b>.')}
`,
  questions: [A('t4p1', 'u2l3q15', 'Tutorial 4 P1'), A('t4p2', 'u2l3q4', 'Tutorial 4 P2'), A('t4p3', 'u2l3q9', 'Tutorial 4 P3'), A('t4p4', 'u2l3q13', 'Tutorial 4 P4'), A('t4p5', 'u2l4q6', 'Tutorial 4 P5'), A('t4p5b', 'u2l4q1', 'Tutorial 4 P5 (numbers)'), A('t4p6', 'u2l1q6', 'Tutorial 4 P6'), A('t4p7', 'u2l3q10', 'Tutorial 4 P7')],
};

/* ---------------- Tutorial 5 ---------------- */
const T5 = {
  id: 't5', title: 'Tutorial 5 · Rate laws & integrated rate laws',
  outcomes: ['Find orders and k from initial-rate data', 'Use integrated rate laws with the course convention (ak)', 'Convert total-pressure data to reactant pressure', 'Read the reaction order from the units of k'],
  notes: `
<p>Unit 3.2–3.3 material (post-midterm). Course convention: R = −(1/a)d[A]/dt = k[A]<sup>n</sup>, so for 2 HI the integrated law has 2k.</p>
${S('t5', 1, 'B', 'u3l3q2', 'Iodine-131', 't<sub>½</sub> = 8.0 days regardless of concentration. Fraction left after 24 days?',
  'A half-life independent of concentration means first order. 24/8 = 3 half-lives → (½)<sup>3</sup> = <b>0.125</b>.')}
${S('t5', 2, 'I', 'u3l2q2', 'Initial rates', `${RXN('2{ClO2}(aq) + 2{OH^-}(aq) → {ClO3^-}(aq) + {ClO2^-}(aq) + {H2O}(l)')}${DATA(['Expt', '[{ClO2}]<sub>0</sub> (M)', '[{OH^-}]<sub>0</sub> (M)', 'Initial rate (M/s)'], [[1, '0.0500', '0.1000', '5.75×10<sup>−2</sup>'], [2, '0.1000', '0.1000', '2.30×10<sup>−1</sup>'], [3, '0.1000', '0.0500', '1.15×10<sup>−1</sup>']])}What is the initial rate when [{ClO2}]<sub>0</sub> = 0.1750 M and [{OH^-}]<sub>0</sub> = 0.0844 M?`,
  '[{ClO2}] ×2 → R ×4: order 2. [{OH^-}] ×½ → R ×½: order 1. k = 0.230/(0.1<sup>2</sup> × 0.1) = 230 M<sup>−2</sup>s<sup>−1</sup>. R = 230(0.175)<sup>2</sup>(0.0844) = <b>0.594 M/s</b>.')}
${S('t5', 3, 'I', 'u3l3q3', 'HI, second order with a = 2', `${RXN('2 HI(g) → {H2}(g) + {I2}(g)', 'second order in HI')}5.0% decomposes in 5.0 min. Time for 20%?`,
  '1/[HI] − 1/[HI]<sub>0</sub> = 2kt. At 5%: (1/0.95 − 1)/[HI]<sub>0</sub> = 2k(5) → 2k[HI]<sub>0</sub> = 1/95 min<sup>−1</sup>. At 20%: (1/0.80 − 1) = 0.25 = t/95 → <b>t = 24 min</b>.')}
${S('t5', 4, 'I', 'u3l3q7', 'PCl<sub>5</sub> from total pressure', `${RXN('{PCl5}(g) → {PCl3}(g) + {Cl2}(g)', 'starting from pure {PCl5}')}${SERIES([['t (min)', [0, 15, 30, 45, 60]], ['P<sub>total</sub> (atm)', ['10.00', '12.00', '13.58', '14.84', '15.86']]])}ln P<sub>PCl5</sub> vs t is linear. Find k.`,
  'P<sub>tot</sub> = P<sub>0</sub> + x, so P<sub>PCl5</sub> = 2P<sub>0</sub> − P<sub>tot</sub> = 10.00, 8.00, 6.42, 5.16, 4.14. First order: k = ln(10.00/6.42)/30 = <b>0.0148 min<sup>−1</sup></b>.')}
${S('t5', 5, 'A', 'u3l3q8', 'Order from the units of k', `${RXN('{N2H6}(g) → {N2}(g) + 3{H2}(g)')}k = 4.25×10<sup>−5</sup> s<sup>−1</sup>atm<sup>−1</sup>. Starting at 4.00 atm, when does P reach 5.20 atm?`,
  'k in atm<sup>−1</sup>s<sup>−1</sup> → second order. P = (4 − x) + x + 3x = 4 + 3x = 5.20 → x = 0.40, P<sub>N2H6</sub> = 3.60 atm. 1/3.60 − 1/4.00 = 4.25×10<sup>−5</sup>t → <b>t = 653 s = 10.9 min</b>.')}
`,
  questions: [A('t5p1', 'u3l3q2', 'Tutorial 5 P1'), A('t5p2', 'u3l2q2', 'Tutorial 5 P2'), A('t5p3', 'u3l3q3', 'Tutorial 5 P3'), A('t5p4', 'u3l3q7', 'Tutorial 5 P4'), A('t5p5', 'u3l3q8', 'Tutorial 5 P5')],
};

/* ---------------- Tutorial 6 ---------------- */
const T6 = {
  id: 't6', title: 'Tutorial 6 · Arrhenius & vapour pressure',
  outcomes: ['Arrhenius with a half-life given instead of k', 'Clausius–Clapeyron, including without ΔH<sub>vap</sub>', 'Liquid–vapour split in a closed container', 'Condensation from humid air'],
  notes: `
<p>Unit 3.4 and 4.1 material (post-midterm).</p>
${S('t6', 1, 'B', 'u4l1q15', 'Boiling an egg in Denver', 'Sea level: 3 min soft-boiled egg, plus 30 s per °C below the normal boiling point. Denver: 630 mmHg. ΔH<sub>vap</sub> = 44.0 kJ/mol. Cooking time?',
  'ln(630/760) = −(44000/8.314)(1/T − 1/373.15) → T = 368.3 K = 95 °C. 5 °C lower → +2.5 min → <b>5.5 min</b>.')}
${S('t6', 2, 'I', 'u3l4q4', 'Benzoyl peroxide', 'First order: t<sub>½</sub> = 10 h at 70 °C; k = 5.00×10<sup>−4</sup> s<sup>−1</sup> at 100 °C. E<sub>a</sub>?',
  'k(70 °C) = ln 2/(10 × 3600 s) = 1.925×10<sup>−5</sup> s<sup>−1</sup> (same time units as the other k!). E<sub>a</sub> = 8.314 ln(5.00×10<sup>−4</sup>/1.925×10<sup>−5</sup>)/(1/343.15 − 1/373.15) = <b>116 kJ/mol</b>.')}
${S('t6', 3, 'I', 'u4l1q6', 'Clausius–Clapeyron twice', 'Benzene: P<sup>vap</sup> = 1.34 atm at 90 °C; normal bp 80 °C. At what pressure does it boil at 0 °C?',
  'Write C–C for (80 → 90 °C) and (80 → 0 °C), divide to cancel ΔH/R: ln P = ln(1.34) × (1/273.15 − 1/353.15)/(1/363.15 − 1/353.15) → <b>P = 0.0445 atm</b>.')}
${S('t6', 4, 'I', 'u4l1q14', 'Ether in a drum', 'Closed 5 US gal drum (3.786 L/gal), 50. g diethyl ether, 25 °C, P<sup>vap</sup> = 545 mmHg. Grams of liquid?',
  'm<sub>vap</sub> = PVM/RT = (0.7171)(18.93)(74.12)/(0.08206 × 298.15) = 41 g → <b>9 g liquid</b>.')}
${S('t6', 5, 'A', 'u4l1q8', 'Condensation on cooling', 'Rigid 1.00 m<sup>3</sup> at 50 °C, 80% RH, cooled to 20 °C (now saturated). P<sup>vap</sup>: 12.35 kPa (50 °C), 2.34 kPa (20 °C). Mass condensed?',
  'P<sub>H2O</sub> = 0.80 × 12.35 = 9.88 kPa → m = PVM/RT = 9.88(1000 L)(18.02)/(8.314 × 323) = 66.3 g. At 20 °C saturated: 2.34 kPa → 17.3 g. Condensed = <b>49 g</b>.')}
`,
  questions: [A('t6p1', 'u4l1q15', 'Tutorial 6 P1'), A('t6p2', 'u3l4q4', 'Tutorial 6 P2'), A('t6p3', 'u4l1q6', 'Tutorial 6 P3'), A('t6p4', 'u4l1q14', 'Tutorial 6 P4'), A('t6p5', 'u4l1q8', 'Tutorial 6 P5')],
};

/* ---------------- Tutorial 7 ---------------- */
const F = window.U4FIG;
const T7 = {
  id: 't7', title: 'Tutorial 7 · Solutions & phase diagrams',
  outcomes: ['Compare solutions given in different concentration units', 'Use both forms of Henry\'s law (P = Kx and C = k<sub>H</sub>P)', 'Read a phase diagram with two solid phases, and an unlabelled one', 'Raoult\'s law forwards and backwards'],
  notes: `
<p>Unit 4.2–4.3 material (post-midterm). The tutorial handout has an answer key but no worked solutions, so the solutions below were worked out here and checked against that key.</p>
${S('t7', 1, 'B', 'u4l3q16', 'Which solution has the highest P<sub>water</sub>?', 'Aqueous acetone at 25 °C (ρ ≈ 1.00 g/mL): (a) 0.100% by mass, (b) 0.100 M, (c) 0.100 mol/kg water, (d) x<sub>acetone</sub> = 0.100. Which has the highest partial pressure of water above it?',
  'P<sub>water</sub> = x<sub>water</sub>P<sup>vap</sup>, so you want the smallest solute mole fraction. x: (a) 3.1×10<sup>−4</sup>, (b) 1.8×10<sup>−3</sup>, (c) 1.8×10<sup>−3</sup>, (d) 0.100 → <b>(a)</b>, the most dilute.')}
${S('t7', 2, 'I', 'u4l3q17', 'Methane dissolving (K in torr)', 'Volume of CH<sub>4</sub> at STP (1 bar, 0 °C) that dissolves in 1.0 L of water (ρ = 0.998 g/cm<sup>3</sup>) at P<sub>CH4</sub> = 1340 kPa. K = 3.46×10<sup>7</sup> torr.',
  '1340 kPa = 10 051 torr → x = 10 051/3.46×10<sup>7</sup> = 2.90×10<sup>−4</sup>. n<sub>water</sub> = 998/18.02 = 55.4 mol → n<sub>CH4</sub> = 0.0161 mol. V = nRT/P = 0.0161(0.08314)(273.15)/1 = <b>0.36 L</b>.')}
${S('t7', 3, 'I', 'u4l2q9', 'Sulfur phase diagram', `${F.sulfurDiagram()}True or false: (A) At STP sulfur is rhombic solid. (B) There is only one triple point. (C) There are two triple points where gas is in equilibrium with two other phases. (D) Sulfur boils only at 444.6 °C. (E) Rhombic sulfur cannot be melted below 1420 atm.`,
  '(A) <b>T</b>: 0 °C at ≈ 1 atm is left of 95.4 °C. (B) <b>F</b>: three. (C) <b>T</b>: 95.3 °C and 115.2 °C. (D) <b>F</b>: 444.6 °C is the <i>normal</i> boiling point; boiling T depends on P. (E) <b>T</b>: below 1420 atm rhombic becomes monoclinic before it can melt. <b>TFTFT</b>.')}
${S('t7', 4, 'I', 'u4l2q10', 'Unlabelled phase diagram', `${F.lettersDiagram(['A', 'B', 'C'])}True or false: (A) Region A is the solid. (B) Point e is the critical point. (C) Only a liquid exists to the right of point f. (D) Energy is absorbed going from region B to region C. (E) Solid and gas can coexist anywhere along line de.`,
  '(A) <b>T</b>. (B) <b>F</b>: e is the triple point; f is the critical point. (C) <b>F</b>: beyond f it is a supercritical fluid. (D) <b>T</b>: liquid → gas is endothermic. (E) <b>T</b>: de is the sublimation curve. <b>TFFTT</b>.')}
${S('t7', 5, 'I', 'u4l3q18', 'Styrene / ethylbenzene vapour', 'Liquid: 38% styrene ({C8H8}), 62% ethylbenzene ({C8H10}) by mass, 90 °C. P<sup>vap</sup>: 134 and 182 mmHg. Vapour composition?',
  'Mol: 0.3649 and 0.5840 → x<sub>S</sub> = 0.385. P<sub>S</sub> = 51.5, P<sub>E</sub> = 112.0 mmHg → <b>y<sub>S</sub> = 0.31, y<sub>E</sub> = 0.69</b>.')}
${S('t7', 6, 'A', 'u4l3q19', 'Benzene–toluene backwards', 'Total vapour pressure 67.8 mmHg at 25 °C; P<sup>vap</sup>: toluene 28.4, benzene 94.1 mmHg. x<sub>benzene</sub>?',
  'x = (67.8 − 28.4)/(94.1 − 28.4) = <b>0.600</b>.')}
${S('t7', 7, 'A', 'u4l3q20', 'A new planet (k<sub>H</sub> in mol/(L·atm))', 'Atmosphere 18 mol% {O2}. 250 mL of water at 20 °C holds 12 mg {O2}; k<sub>H</sub> = 1.3×10<sup>−3</sup> mol·L<sup>−1</sup>·atm<sup>−1</sup>. Atmospheric pressure?',
  'C = (0.012/32.00)/0.250 = 1.5×10<sup>−3</sup> M → P<sub>O2</sub> = C/k<sub>H</sub> = 1.15 atm → P = 1.15/0.18 = <b>6.41 atm</b>.')}
`,
  questions: [A('t7p1', 'u4l3q16', 'Tutorial 7 P1'), A('t7p2', 'u4l3q17', 'Tutorial 7 P2'), A('t7p3', 'u4l2q9', 'Tutorial 7 P3'), A('t7p4', 'u4l2q10', 'Tutorial 7 P4'), A('t7p5', 'u4l3q18', 'Tutorial 7 P5'), A('t7p6', 'u4l3q19', 'Tutorial 7 P6'), A('t7p7', 'u4l3q20', 'Tutorial 7 P7')],
};

/* ---------------- Tutorial 8 ---------------- */
const T8 = {
  id: 't8', title: 'Tutorial 8 · Colligative properties & equilibrium constants',
  outcomes: ['Boiling/freezing point from a mass-percent solution', 'Degree of dissociation for a salt with more than two ions', 'Combine reactions when one K is K<sub>p</sub> and the other K<sub>c</sub>', 'K<sub>c</sub> from one measured equilibrium amount (ICE table)', 'Two-solute mixtures from a freezing point'],
  notes: `
<p>Unit 4.4 (colligative properties) and the start of Unit 5 (chemical equilibrium). The handout has an answer key but no worked solutions, so the solutions below were worked out here and checked against that key. As in the Unit 5 guided notes, K<sub>p</sub> is in bar with <b>R = 0.08314 L·bar·mol<sup>−1</sup>K<sup>−1</sup></b>; P3's key only works with that value.</p>
${S('t8', 1, 'B', 'u4l4q13', 'Boiling point of 15% NaBr', 'An aqueous solution is 15.0% NaBr by mass. Assuming ideal behaviour and complete dissociation, boiling point at 1 atm? K<sub>b</sub> = 0.512 kg·°C/mol.',
  '100 g basis: 15.0 g NaBr (0.1458 mol) in <b>85.0 g</b> water → m = 1.715 mol/kg. i = 2 → ΔT<sub>b</sub> = 2(0.512)(1.715) = 1.756 → <b>101.76 °C</b>.')}
${S('t8', 2, 'I', 'u4l4q14', 'Partial dissociation of AB<sub>2</sub>', `${RXN('AB<sub>2</sub> ⇌ A<sup>2+</sup> + 2B<sup>−</sup>')}A 0.10 molal solution freezes at −0.250 °C. K<sub>f</sub> = 1.86. Degree of dissociation?`,
  'i = 0.250/(1.86 × 0.10) = 1.344. Particles per formula unit: (1 − x) + x + 2x = 1 + 2x → x = 0.172 → <b>17%</b>.')}
${S('t8', 3, 'I', 'u5l2q2', 'Successive gas reactions: K<sub>c</sub> and K<sub>p</sub>', `${RXLIST([['(1)', '3A(g) ⇌ 2B(g)', 'K<sub>p,1</sub> = 6.0932'], ['(2)', 'B(g) + C(g) ⇌ D(g)', 'K<sub>c,2</sub> = 10.0']], ['', 'Reaction (both at 500. K)', 'K'])}(a) K<sub>c</sub> for the overall reaction? (b) K<sub>p</sub> overall?`,
  'Overall = (1) + 2×(2): 3A + 2C ⇌ 2D. RT = 0.08314 × 500 = 41.57. Convert first: reaction 1 has Δn = −1, so K<sub>c,1</sub> = 6.0932 × 41.57 = 253.3. (a) K<sub>c</sub> = 253.3 × 10.0<sup>2</sup> = <b>2.53×10<sup>4</sup></b>. (b) Overall Δn = 2 − 5 = −3 → K<sub>p</sub> = 2.53×10<sup>4</sup>/41.57<sup>3</sup> = <b>0.353</b>.')}
${S('t8', 4, 'I', 'u5l2q5', 'K<sub>c</sub> for HI decomposition', `${RXN('2HI(g) ⇌ {H2}(g) + {I2}(g)')}4.00 mol HI in a 5.00 L vessel at 458 °C. The equilibrium mixture contains 0.442 mol {I2}. K<sub>c</sub>?`,
  '[HI]<sub>0</sub> = 0.800 M; x = [{I2}] = [{H2}] = 0.0884 M; [HI] = 0.800 − 2(0.0884) = 0.6232 M. K<sub>c</sub> = 0.0884<sup>2</sup>/0.6232<sup>2</sup> = <b>0.0201</b>.')}
${S('t8', 5, 'A', 'u4l4q15', 'Sucrose + zinc nitrate mixture', '4.0 g of sucrose ({C12H22O11}) + {Zn(NO3)2} in 150.0 g water freezes at −0.768 °C; {Zn(NO3)2} dissociates completely. K<sub>f</sub> = 1.86. Mass fraction of sucrose?',
  'n<sub>particles</sub> = (0.768/1.86)(0.1500) = 0.06194 mol. s/342.30 + 3(4.0 − s)/189.40 = 0.06194 → s = 0.110 g → <b>2.8% sucrose</b>. Keep 4+ s.f.: the answer is a small difference of two large numbers.')}
`,
  questions: [A('t8p1', 'u4l4q13', 'Tutorial 8 P1'), A('t8p2', 'u4l4q14', 'Tutorial 8 P2'), A('t8p3', 'u5l2q2', 'Tutorial 8 P3'), A('t8p4', 'u5l2q5', 'Tutorial 8 P4'), A('t8p5', 'u4l4q15', 'Tutorial 8 P5')],
};

addUnit({ id: 'tut', num: 'T', short: 'Tutorials 1–8', title: 'Tutorial problem sets', tag: 'all tutorials', examName: 'Mixed tutorial test', examSize: 14, noFinal: true,
  intro: 'Every tutorial problem, as set, with a worked solution, followed by a "quick check" version with new numbers. Each problem also links to the lesson that teaches it, and its generator is part of that lesson\'s practice and unit exam. Tutorials 5–8 are post-midterm material; Tutorial 8 (colligative properties and equilibrium constants) was added most recently.',
  lessons: [T1, T2, T3, T4, T5, T6, T7, T8] });
})();
