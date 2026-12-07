/* Unit 2 — States of Matter */
'use strict';
(function () {
const M = mm;
const R_ = 0.08206;
const MB = (Mkg, T) => u => 4 * Math.PI * Math.pow(Mkg / (2 * Math.PI * 8.314 * T), 1.5) * u * u * Math.exp(-Mkg * u * u / (2 * 8.314 * T)) * 1000;
const urms = (Mg, T) => Math.sqrt(3 * 8.314 * T / (Mg / 1000));
const VDW = { He: [0.0346, 0.0238], H2: [0.244, 0.0266], N2: [1.39, 0.0391], O2: [1.36, 0.0318], CO2: [3.59, 0.0427], Cl2: [6.49, 0.0562], SO2: [6.71, 0.0564], CH4: [2.25, 0.0428], NH3: [4.17, 0.0371], Ar: [1.34, 0.0322] };
const GASES = ['He', 'Ne', 'Ar', 'Kr', 'Xe', 'H2', 'N2', 'O2', 'Cl2', 'CO2', 'CH4', 'NH3', 'SO2', 'CO', 'C2H6', 'C3H8'];
/** O2 needed, CO2 formed, H2O formed per mol fuel CxHyOz */
const comb = f => { const a = atoms(f); return { o2: (a.C || 0) + (a.H || 0) / 4 - (a.O || 0) / 2, co2: a.C || 0, h2o: (a.H || 0) / 2 }; };

/* ---------------- 2.1 ---------------- */
const L1 = {
  id: 'u2l1', title: '2.1 Kinetic molecular theory & molecular speeds',
  outcomes: ['State the postulates of the kinetic-molecular theory', 'Derive PV = ⅓Nmū² and connect it to PV = nRT', 'Calculate and compare u<sub>mp</sub>, u<sub>av</sub>, u<sub>rms</sub>; read Maxwell–Boltzmann plots'],
  notes: `
<h2>Why gases are mostly empty space</h2>
<p>Liquid {N2} (ρ = 0.807 g/cm<sup>3</sup>) has a molar volume of 28.0/0.807 = 34.7 cm<sup>3</sup>/mol. At 1 atm and room temperature a gas has ≈ 24 000 cm<sup>3</sup>/mol — about <b>700×</b> more space per molecule. That observation justifies the postulates.</p>
<h2>Postulates of the KMT</h2>
<ol><li>A gas is a very large number of molecules in ceaseless, random, straight-line motion.</li><li>Molecules are far apart relative to their size (their own volume is negligible).</li><li>Collisions (with each other and with the walls) are perfectly elastic — hard spheres.</li><li>No attractive or repulsive forces between molecules.</li></ol>
<p>Postulates 2 and 4 are exactly what fails for real gases (Lesson 2.4).</p>
<h2>Pressure from molecular collisions</h2>
<p>For N molecules of mass m in a cube of side L: each collision with a wall transfers momentum 2mv<sub>x</sub>; a molecule hits the same wall every 2L/v<sub>x</sub>. Force = Σ 2mv<sub>x</sub>·v<sub>x</sub>/(2L), pressure = force/L<sup>2</sup>. Averaging over all molecules and using v̄<sub>x</sub><sup>2</sup> = ū<sup>2</sup>/3:</p>
${EQ('P = [[1 || 3]] [[N || V]] m<sub>molecule</sub> ū^2 &nbsp;&nbsp; ⇔ &nbsp;&nbsp; PV = [[1 || 3]] n M ū^2', [["P", "pressure (Pa)"], ["N", "number of molecules"], ["V", "volume (m<sup>3</sup>)"], ["m<sub>molecule</sub>", "mass of one molecule (kg)"], ["ū<sup>2</sup>", "mean of the squared speeds (m<sup>2</sup>/s<sup>2</sup>)"], ["n", "moles"], ["M", "molar mass (<b>kg</b>/mol)"]])}
<p>Comparing with PV = nRT gives the two most important results of the unit:</p>
${EQ('u<sub>rms</sub> = √(ū^2) = √([[3RT || M]]) &nbsp;&nbsp;&nbsp;&nbsp; ē<sub>k</sub> (per mol) = [[3 || 2]]RT &nbsp;&nbsp; (per molecule: [[3 || 2]]k<sub>B</sub>T)', [["u<sub>rms</sub>", "root-mean-square speed (m/s)"], ["R", "gas constant, 8.314 J/(mol·K) " + NB("not the reaction rate R of Unit 3")], ["T", "absolute temperature, in <b>K</b>"], ["M", "molar mass in <b>kg/mol</b> (0.028 for N<sub>2</sub>)"], ["ē<sub>k</sub>", "average translational kinetic energy"], ["k<sub>B</sub>", "Boltzmann constant, R/N<sub>A</sub> = 1.381×10<sup>−23</sup> J/K " + NB("not a rate constant k")]])}
${KEY('Temperature <i>is</i> average translational kinetic energy. At the same T, every ideal gas has the same average KE — lighter molecules simply move faster. M must be in <b>kg/mol</b> when R = 8.314 J/(mol·K), so the answer comes out in m/s.', 'Key results')}
<h2>Maxwell–Boltzmann distribution</h2>
<p>Collisions constantly redistribute energy, so molecules have a spread of speeds:</p>
${EQ('f(u) = 4π ([[M || 2πRT]])^(3/2) u^2 e^(−Mu²/2RT)', [["f(u)", "fraction of molecules per unit speed, at speed u"], ["u", "molecular speed (m/s)"], ["M", "molar mass (kg/mol)"], ["R", "gas constant, 8.314 J/(mol·K) " + NB("not the reaction rate R of Unit 3")], ["T", "absolute temperature, in <b>K</b>"]])}
${plot({ x: [0, 2000], y: [0, 4.4], xlabel: 'u (m/s)', ylabel: 'f(u) × 10³ (s/m)', xticks: [0, 500, 1000, 1500, 2000], yticks: [0, 1, 2, 3, 4],
  series: [{ f: MB(0.028, 300), label: 'N₂, 300 K' }, { f: MB(0.028, 1000), label: 'N₂, 1000 K', labelAt: [900, 1.6] }, { f: MB(0.004, 300), label: 'He, 300 K', labelAt: [1500, 1.05] }],
  caption: 'Raising T or lowering M shifts the curve right and flattens it. Area under each curve = 1.' })}
${EQ('u<sub>mp</sub> = √([[2RT || M]]) &nbsp; &lt; &nbsp; u<sub>av</sub> = √([[8RT || πM]]) &nbsp; &lt; &nbsp; u<sub>rms</sub> = √([[3RT || M]])', [["u<sub>mp</sub>", "most probable speed (peak of the curve)"], ["u<sub>av</sub>", "mean speed"], ["u<sub>rms</sub>", "root-mean-square speed"], ["M", "molar mass (kg/mol)"]])}
<p>Ratio u<sub>mp</sub> : u<sub>av</sub> : u<sub>rms</sub> = 1 : 1.128 : 1.225. Speeds depend only on T/M, so two different gases have the same distribution when T/M is the same.</p>
${EX('Midterm Q6 (correct)', 'Ratio of u<sub>rms</sub> of He to {CH4} at the same T?', 'u ∝ 1/√M → √(16.04/4.003) = <b>2.0</b>.')}
${EX('Practice 2.1', 'At what T does Ne have the same u<sub>rms</sub> as He at 300 K?', 'Same u<sub>rms</sub> ⇔ same T/M: T = 300 × 20.18/4.003 = <b>1512 K</b> — higher, because heavier atoms need more energy to move as fast.')}
${CHECK('u2l1q2')}
<h2>Concept checks — two containers, same n and T, different V</h2>
<ul><li>u<sub>rms</sub> the same? <b>True</b> (depends only on T and M).</li><li>Wall collision frequency the same? <b>False</b> — the smaller box has more collisions per unit area per second (higher P).</li><li>Average force per collision the same? <b>True</b> (same momentum change).</li><li>Every atom has the same KE? <b>False</b> — it's a distribution; only the <i>average</i> is fixed by T.</li></ul>
${EX('Tutorial 4 P6 — reading distributions (hard)', 'Gases X, Y, Z in equal volumes. T<sub>X</sub> = T<sub>Y</sub> ≠ T<sub>Z</sub>; P<sub>X</sub> = P<sub>Z</sub> ≠ P<sub>Y</sub>; n<sub>Y</sub> = n<sub>Z</sub>. Y and Z have identical speed distributions; X\'s is different. Which could be the same gas?',
 'X vs Y: same T but different distributions → different M → different gases. Y vs Z: same distribution means same T/M, but T differs → M differs → different gases. X vs Z: different T and different distribution — consistent with the same M. <b>Only X and Z could be the same.</b>')}
`,
  questions: [
    { id: 'u2l1q1', diff: 1, type: 'num', hint: 'Use M in kg/mol.', gen: R => {
      const g = R.pick(GASES); const T = R.pick([250, 273, 298, 300, 350, 400, 500, 1000]);
      return { prompt: `Calculate u<sub>rms</sub> of {${g}} at ${T} K.`, answer: urms(M(g), T), unit: 'm/s',
        solution: `u<sub>rms</sub> = √(3RT/M) = √(3 × 8.314 × ${T} / ${(M(g) / 1000).toFixed(5)}) = <b>${sf(urms(M(g), T))} m/s</b>. (M = ${M(g).toFixed(2)} g/mol = ${(M(g) / 1000).toFixed(5)} kg/mol.)` };
    }},
    { id: 'u2l1q2', diff: 1, type: 'num', src: 'like Midterm Q6', gen: R => {
      const [a, b] = R.sample(GASES, 2);
      return { prompt: `Equal moles of {${a}} and {${b}} are in separate containers at the same temperature. What is u<sub>rms</sub>({${a}}) / u<sub>rms</sub>({${b}})?`, answer: Math.sqrt(M(b) / M(a)), sig: 3,
        solution: `u ∝ 1/√M → ratio = √(M<sub>${b}</sub>/M<sub>${a}</sub>) = √(${M(b).toFixed(2)}/${M(a).toFixed(2)}) = <b>${sf(Math.sqrt(M(b) / M(a)))}</b>. The amount of gas is irrelevant.` };
    }},
    { id: 'u2l1q3', diff: 2, type: 'num', gen: R => {
      const [a, b] = R.sample(GASES, 2); const T = R.pick([200, 250, 300, 350, 400]);
      return { prompt: `At what temperature does {${a}} have the same u<sub>rms</sub> as {${b}} at ${T} K?`, answer: T * M(a) / M(b), unit: 'K',
        solution: `Equal u<sub>rms</sub> ⇔ equal T/M: T = ${T} × ${M(a).toFixed(2)}/${M(b).toFixed(2)} = <b>${sf(T * M(a) / M(b))} K</b>.` };
    }},
    { id: 'u2l1q4', diff: 2, type: 'num', gen: R => {
      const g = R.pick(GASES); const T = R.pick([273, 298, 300, 500]); const k = R.pick(['most probable', 'average']);
      const v = k === 'average' ? Math.sqrt(8 * 8.314 * T / (Math.PI * M(g) / 1000)) : Math.sqrt(2 * 8.314 * T / (M(g) / 1000));
      return { prompt: `What is the <b>${k}</b> speed of {${g}} molecules at ${T} K?`, answer: v, unit: 'm/s',
        solution: k === 'average' ? `u<sub>av</sub> = √(8RT/πM) = <b>${sf(v)} m/s</b>` : `u<sub>mp</sub> = √(2RT/M) = <b>${sf(v)} m/s</b>` };
    }},
    { id: 'u2l1q5', diff: 1, type: 'mcq', fixed: true, gen: R => {
      const s = R.pick([['The root-mean-square speed is the same in both containers.', 0, 'u<sub>rms</sub> depends only on T and M.'], ['The frequency of collisions with the walls is the same in both containers.', 1, 'The smaller container has a higher number density → more wall collisions per area per time → higher P.'], ['The average force of each collision with the wall is the same in both containers.', 0, 'Force per collision depends on momentum change 2mv, which depends on speed — same in both.'], ['Every argon atom has the same kinetic energy in both containers.', 1, 'Speeds follow a distribution; only the average KE is set by T.'], ['The average kinetic energy per atom is the same in both containers.', 0, 'Same T → same average KE.']]);
      return { prompt: `Two containers of different volume hold the same number of moles of argon at the same temperature. True or false: ${s[0]}`, choices: ['True', 'False'], answer: s[1], solution: s[2] };
    }},
    { id: 'u2l1q6', diff: 3, type: 'mcq', src: 'Tutorial 4 P6', prompt: 'Ideal gases X, Y and Z are in equal volumes. T<sub>X</sub> = T<sub>Y</sub> ≠ T<sub>Z</sub>, P<sub>X</sub> = P<sub>Z</sub> ≠ P<sub>Y</sub>, n<sub>Y</sub> = n<sub>Z</sub>. The speed distributions of Y and Z are identical; X\'s is different. Which samples could be the same chemical species?', choices: ['X and Z only', 'X, Y and Z could all be the same', 'X and Y only', 'Y and Z only', 'None'], answer: 0,
      solution: 'Distribution depends on T/M. X, Y: same T, different distribution → different M. Y, Z: same distribution → same T/M, but different T → different M. X and Z have different T and different distributions — consistent with the same M.' },
    { id: 'u2l1q7', diff: 2, type: 'mcq', gen: R => {
      const f = R.pick([2, 3, 4, 9]); const what = R.pick(['T', 'M']);
      const ans = what === 'T' ? Math.sqrt(f) : 1 / Math.sqrt(f);
      const ch = [ans, f, 1 / f, what === 'T' ? 1 / Math.sqrt(f) : Math.sqrt(f), 1];
      return { prompt: what === 'T' ? `The absolute temperature of a gas is multiplied by ${f}. By what factor does u<sub>rms</sub> change?` : `Gas B has ${f}× the molar mass of gas A, at the same T. u<sub>rms,B</sub>/u<sub>rms,A</sub> = ?`,
        choices: ch.map(v => sf(v, 3)), answer: 0, solution: `u<sub>rms</sub> ∝ √(T/M) → factor ${what === 'T' ? '√' + f : '1/√' + f} = ${sf(ans)}.` };
    }},
    { id: 'u2l1q8', diff: 2, type: 'num', gen: R => {
      const T = R.pick([273, 298, 350, 500, 1000]); const per = R.pick(['mole', 'molecule']);
      const v = per === 'mole' ? 1.5 * 8.314 * T : 1.5 * 1.3806e-23 * T;
      return { prompt: `Average translational kinetic energy per <b>${per}</b> of {${R.pick(GASES)}} at ${T} K?`, answer: v, unit: 'J',
        solution: per === 'mole' ? `ē = (3/2)RT = 1.5 × 8.314 × ${T} = <b>${sf(v)} J/mol</b> — independent of which gas.` : `ē = (3/2)k<sub>B</sub>T = 1.5 × 1.3806×10<sup>−23</sup> × ${T} = <b>${sf(v)} J</b> — independent of which gas.` };
    }},
  ],
};

/* ---------------- 2.2 ---------------- */
const L2 = {
  id: 'u2l2', title: '2.2 Ideal gas law & applications',
  outcomes: ['Apply PV = nRT with consistent units', 'Find molar mass and density of a gas', 'Do stoichiometry with gases, including gas–solid reactions in rigid vessels'],
  notes: `
<h2>The ideal gas law</h2>
${EQ('PV = nRT', [["P", "pressure of the gas"], ["V", "volume of the container"], ["n", "moles of gas"], ["R", "gas constant; pick the value that matches your units: 0.08206 L·atm, 8.314 L·kPa (= J), 62.36 L·mmHg, 0.08314 L·bar, all per mol·K " + NB("not the reaction rate R")], ["T", "absolute temperature, in <b>K</b>"]])}
<p>Boyle (P ∝ 1/V at fixed n, T), Charles (V ∝ T at fixed n, P) and Avogadro (V ∝ n at fixed T, P) are special cases — just use PV = nRT and cancel what is constant:</p>
${EQ('[[P<sub>1</sub>V<sub>1</sub> || n<sub>1</sub>T<sub>1</sub>]] = [[P<sub>2</sub>V<sub>2</sub> || n<sub>2</sub>T<sub>2</sub>]]', [["1, 2", "the same gas sample <b>before</b> (1) and <b>after</b> (2) a change; cancel whatever stays constant"]])}
<table><tr><th>R</th><th>use with</th></tr><tr><td>0.08206 L·atm/(mol·K)</td><td>L, atm</td></tr><tr><td>8.314 J/(mol·K) = 8.314 L·kPa/(mol·K) = 8.314 m<sup>3</sup>·Pa/(mol·K)</td><td>SI, kPa with L</td></tr><tr><td>62.36 L·mmHg/(mol·K)</td><td>L, mmHg</td></tr><tr><td>0.08314 L·bar/(mol·K)</td><td>L, bar</td></tr></table>
${TRAP('T in <b>kelvin</b>, always. 1 atm = 760 mmHg = 101.325 kPa. 1 L = 1000 cm<sup>3</sup>.', 'Units')}
<h2>Molar mass and density</h2>
${EQ('n = [[m<sub>gas</sub> || M]] &nbsp; ⇒ &nbsp; M = [[m<sub>gas</sub>RT || PV]] &nbsp;&nbsp;&nbsp; ρ<sub>gas</sub> = [[m<sub>gas</sub> || V]] = [[PM || RT]]', [["m<sub>gas</sub>", "mass of the gas sample (g)"], ["M", "molar mass (g/mol) " + NB("not molarity")], ["ρ<sub>gas</sub>", "gas density (g/L when V is in L)"], ["P, V, n, R, T", "as in PV = nRT"]])}
<p>At fixed T and P, gas density is proportional to M. For a vessel of fixed V and T, the slope of mass vs pressure is VM/RT — proportional to M (Tutorial 3 P5).</p>
${TRAP(`Midterm Q7: 1 g {O2} at 0 °C fills a rigid vessel to 1 atm; adding 2.62 g of an unknown raises P to 2 atm. You used M({O2}) = 16 → 0.0625 mol → M = 41.9 → picked {CO2}. With M({O2}) = 32.00: n = 0.03125 mol; P doubled at fixed V, T → unknown is also 0.03125 mol → M = 2.62/0.03125 = <b>83.8 g/mol → Kr</b>.`, 'Midterm Q7')}
${CHECK('u2l2q5')}
${EX('Example 2.1 — liquid O<sub>2</sub>', 'A 0.50 mL drop of liquid {O2} (ρ = 1.149 g/mL) vaporises at 37 °C, 1 atm. Gas volume?', '0.5745 g / 32.00 = 0.01795 mol; V = nRT/P = 0.01795 × 0.08206 × 310.15 = <b>0.457 L</b> — ~900× expansion.')}
${EX('Example 2.2 — bulbs at different T (hard)', 'Two equal evacuated bulbs connected by a thin tube; one at 225 K, the other at 350 K. 1.00 mol gas injected. Moles in each?', 'Connected → same P and V: n<sub>1</sub>T<sub>1</sub> = n<sub>2</sub>T<sub>2</sub> → n<sub>cold</sub>/n<sub>hot</sub> = 350/225. With n<sub>cold</sub> + n<sub>hot</sub> = 1: n<sub>cold</sub> = 350/575 = <b>0.609 mol</b>, n<sub>hot</sub> = <b>0.391 mol</b>. The colder bulb holds more gas.')}
${EX('Tutorial 3 P6 — volume ratio (hard)', 'Two connected vessels hold {H2} at 0 °C and 1 atm. V<sub>2</sub> is heated to 100 °C (V<sub>1</sub> stays at 0 °C); P becomes 1.2176 atm. V<sub>1</sub>/V<sub>2</sub>?',
 `Total moles are conserved: P<sub>i</sub>(V<sub>1</sub> + V<sub>2</sub>)/T<sub>i</sub> = P<sub>f</sub>V<sub>1</sub>/T<sub>1</sub> + P<sub>f</sub>V<sub>2</sub>/T<sub>2</sub>.<br>Group: V<sub>1</sub>(P<sub>f</sub>/T<sub>1</sub> − P<sub>i</sub>/T<sub>i</sub>) = V<sub>2</sub>(P<sub>i</sub>/T<sub>i</sub> − P<sub>f</sub>/T<sub>2</sub>) → V<sub>1</sub>/V<sub>2</sub> = (1/273.15 − 1.2176/373.15)/(1.2176/273.15 − 1/273.15) = <b>0.50</b>.`)}
<h2>Gases in reactions</h2>
<p>Convert gas data to moles with PV = nRT, then do normal stoichiometry. For a reaction in a <b>rigid vessel at fixed T</b>, P is proportional to total gas moles — solids and liquids don't count.</p>
${EX('Midterm Q11 (correct)', '20.0 L rigid vessel, {CO2} at 4.00 atm and 400 K. 84.0 g CaO added: CaO(s) + {CO2}(g) → {CaCO3}(s). Final P at 400 K?', 'n<sub>CO2</sub> = 4.00 × 20.0/(0.08206 × 400) = 2.437 mol; CaO = 84.0/56.08 = 1.498 mol (limits). Left: 0.939 mol → P = 0.939 × 0.08206 × 400/20.0 = <b>1.54 atm</b>.')}
${EX('Example 2.3', '3.57 g KCl–{KClO3} mixture heated: 2 {KClO3} → 2 KCl + 3 {O2}. 119 mL {O2} at 22.4 °C, 738 mmHg. Mass % {KClO3}?', 'n<sub>O2</sub> = (738/760)(0.119)/(0.08206 × 295.55) = 4.765×10<sup>−3</sup> mol → {KClO3} = ×2/3 = 3.176×10<sup>−3</sup> mol × 122.55 = 0.389 g → <b>10.9%</b>.')}
${EX('Example 2.4 — boron hydride (hard)', '0.596 g of a B–H gas occupies 484 cm<sup>3</sup> at 0 °C, 1 atm. Burned: H → 1.17 g {H2O}; B → {B2O3}. Empirical and molecular formula; mass {B2O3}?',
 `n = 0.484/(0.08206 × 273.15) = 0.02159 mol → M = 27.6 g/mol.<br>H: 2 × 1.17/18.015 = 0.1299 mol (0.1309 g); B: 0.596 − 0.131 = 0.465 g / 10.81 = 0.0430 mol. H/B = 3.02 → {BH3} (13.8) → ×2 = <b>{B2H6}</b>.<br>{B2O3} = 0.0430/2 × 69.62 = <b>1.50 g</b>.`)}
`,
  questions: [
    { id: 'u2l2q1', diff: 1, type: 'num', gen: R => {
      const g = R.pick(['CO2', 'N2', 'Ne', 'Ar', 'CH4', 'He']); const n = R.sig(0.2, 5, 3); const T = R.int(-20, 150); const Pk = R.sig(80, 300, 3);
      const V = n * 8.314 * (T + 273.15) / Pk;
      return { prompt: `What volume (L) do ${n} mol of {${g}} occupy at ${T} °C and ${Pk} kPa?`, answer: V, unit: 'L', solution: `V = nRT/P = ${n} × 8.314 L·kPa/(mol·K) × ${(T + 273.15).toFixed(2)} K / ${Pk} kPa = <b>${sf(V)} L</b>` };
    }},
    { id: 'u2l2q2', diff: 1, type: 'num', gen: R => {
      const V1 = R.int(200, 900), T1 = R.int(10, 40), T2 = R.int(50, 200);
      return { prompt: `A ${V1} mL gas sample at ${T1} °C is heated to ${T2} °C at constant pressure and amount. New volume (mL)?`, answer: V1 * (T2 + 273.15) / (T1 + 273.15), unit: 'mL',
        solution: `V<sub>2</sub> = V<sub>1</sub>T<sub>2</sub>/T<sub>1</sub> = ${V1} × ${(T2 + 273.15).toFixed(2)}/${(T1 + 273.15).toFixed(2)} = <b>${sf(V1 * (T2 + 273.15) / (T1 + 273.15))} mL</b> (kelvin!)` };
    }},
    { id: 'u2l2q3', diff: 2, type: 'num', gen: R => {
      const f = R.pick(['C3H8O', 'C2H6O', 'C4H10O', 'C6H6', 'C3H6O', 'C5H12']); const T = R.int(120, 220); const P = R.sig(90, 110, 4); const m = R.sig(1, 6, 3);
      const V = m / M(f) * 8.314 * (T + 273.15) / P;
      return { prompt: `${m} g of a volatile liquid is vaporised and gives ${sf(V, 3)} L of vapour at ${T} °C and ${P} kPa. Molar mass?`, answer: m * 8.314 * (T + 273.15) / (P * +sf(V, 3)), unit: 'g/mol',
        solution: `M = mRT/(PV) = ${m} × 8.314 × ${(T + 273.15).toFixed(2)} / (${P} × ${sf(V, 3)}) = <b>${sf(m * 8.314 * (T + 273.15) / (P * +sf(V, 3)))} g/mol</b>` };
    }},
    { id: 'u2l2q4', diff: 1, type: 'num', gen: R => {
      const g = R.pick(GASES); const T = R.int(0, 100); const P = R.sig(0.5, 3, 3);
      return { prompt: `Density of {${g}} at ${T} °C and ${P} atm (g/L)?`, answer: P * M(g) / (R_ * (T + 273.15)), unit: 'g/L', solution: `ρ = PM/RT = ${P} × ${M(g).toFixed(2)} / (0.08206 × ${(T + 273.15).toFixed(2)}) = <b>${sf(P * M(g) / (R_ * (T + 273.15)))} g/L</b>` };
    }},
    { id: 'u2l2q5', diff: 2, type: 'mcq', src: 'like Midterm Q7', hint: 'P ∝ n at fixed V and T. And M({O2}) is 32, not 16.', gen: R => {
      const g1 = R.pick(['O2', 'N2', 'Cl2', 'H2']); const unk = R.pick(['Kr', 'SO2', 'CO2', 'Ar', 'CH4', 'Xe', 'Cl2', 'NO2'].filter(x => x !== g1));
      const m1 = R.pick([1.00, 2.00, 0.500]); const r = R.pick([1, 2, 0.5]); // P2 = P1 (1 + r)
      const n1 = m1 / M(g1); const m2 = +(n1 * r * M(unk)).toPrecision(3);
      const P1 = 1.00, P2 = P1 * (1 + r);
      const others = ['SO2', 'Ar', 'Kr', 'CH4', 'CO2', 'Xe', 'NO2', 'Ne', 'Cl2'].filter(x => x !== unk && x !== g1);
      const ch = [unk, ...R.sample(others, 4)];
      return { prompt: `A rigid vessel holds ${m1.toFixed(2)} g of {${g1}} at 0 °C and ${P1.toFixed(2)} atm. After ${m2} g of an unknown ideal gas is added, the pressure is ${P2.toFixed(2)} atm at 0 °C. Which could the unknown be?`, choices: ch.map(x => `{${x}}`), answer: 0,
        solution: `n({${g1}}) = ${m1}/${M(g1).toFixed(2)} = ${sf(n1, 4)} mol. At fixed V and T, P ∝ n: the unknown adds ${P2 - P1} atm → n = ${sf(n1, 4)} × ${r} = ${sf(n1 * r, 4)} mol. M = ${m2}/${sf(n1 * r, 4)} = <b>${sf(m2 / (n1 * r))} g/mol → {${unk}}</b>.` };
    }},
    { id: 'u2l2q6', diff: 2, type: 'num', src: 'Example 2.3 style', gen: R => {
      const mt = R.sig(2, 5, 3); const w = R.int(8, 60) / 100; const T = R.sig(18, 30, 3); const P = R.int(720, 770);
      const nO2 = w * mt / M('KClO3') * 1.5; const V = +(nO2 * R_ * (T + 273.15) / (P / 760) * 1000).toPrecision(3);
      const nO2r = (P / 760) * (V / 1000) / (R_ * (T + 273.15));
      return { prompt: `${RXN('2 {KClO3}(s) → 2 KCl(s) + 3 {O2}(g)')}A ${mt} g KCl–{KClO3} mixture is heated. ${V} mL {O2} is collected at ${T} °C and ${P} mmHg. Mass % {KClO3} in the mixture?`, answer: nO2r * 2 / 3 * M('KClO3') / mt * 100, unit: '%',
        solution: `n<sub>O2</sub> = (${P}/760 atm)(${V / 1000} L)/(0.08206 × ${(T + 273.15).toFixed(2)}) = ${sf(nO2r, 4)} mol → {KClO3} = × 2/3 = ${sf(nO2r * 2 / 3, 4)} mol × 122.55 = ${sf(nO2r * 2 / 3 * M('KClO3'), 4)} g → <b>${sf(nO2r * 2 / 3 * M('KClO3') / mt * 100)}%</b>` };
    }},
    { id: 'u2l2q7', diff: 3, type: 'num', src: 'Example 2.2 style', gen: R => {
      const T1 = R.pick([200, 225, 250, 273]), T2 = R.pick([350, 373, 400, 450]), n = R.pick([1.00, 2.00, 0.500]);
      return { prompt: `Two equal-volume evacuated bulbs are joined by a thin tube. One bulb is held at ${T1} K and the other at ${T2} K. ${n.toFixed(2)} mol of ideal gas is injected. How many moles end up in the <b>${T1} K</b> bulb?`, answer: n * T2 / (T1 + T2), unit: 'mol',
        solution: `Same P and V in both bulbs → n<sub>1</sub>T<sub>1</sub> = n<sub>2</sub>T<sub>2</sub>. n<sub>cold</sub> = n·T<sub>hot</sub>/(T<sub>cold</sub> + T<sub>hot</sub>) = ${n} × ${T2}/${T1 + T2} = <b>${sf(n * T2 / (T1 + T2))} mol</b>.` };
    }},
    { id: 'u2l2q8', diff: 3, type: 'num', src: 'Tutorial 3 P6 style', gen: R => {
      const ratio = R.pick([0.5, 1, 2, 3, 0.25]); const Ti = 273.15, T2 = R.pick([348.15, 373.15, 423.15]); const Pi = 1;
      // V1 = ratio * V2 ; Pf from conservation: Pi(V1+V2)/Ti = Pf(V1/Ti + V2/T2)
      const Pf = Pi * (ratio + 1) / Ti / (ratio / Ti + 1 / T2); const Pfr = +Pf.toPrecision(5);
      const ans = (Pi / Ti - Pfr / T2) / (Pfr / Ti - Pi / Ti);
      return { prompt: `Vessels V<sub>1</sub> and V<sub>2</sub> are connected by a capillary and contain {H2} at 0 °C and 1.0000 atm. V<sub>2</sub> is heated to ${(T2 - 273.15).toFixed(0)} °C while V<sub>1</sub> stays at 0 °C; the final pressure is ${Pfr} atm. What is V<sub>1</sub>/V<sub>2</sub>?`, answer: ans, tol: 0.03,
        solution: `Moles conserved: P<sub>i</sub>(V<sub>1</sub>+V<sub>2</sub>)/T<sub>i</sub> = P<sub>f</sub>V<sub>1</sub>/T<sub>1</sub> + P<sub>f</sub>V<sub>2</sub>/T<sub>2</sub> → V<sub>1</sub>/V<sub>2</sub> = (P<sub>i</sub>/T<sub>i</sub> − P<sub>f</sub>/T<sub>2</sub>)/(P<sub>f</sub>/T<sub>1</sub> − P<sub>i</sub>/T<sub>i</sub>) = <b>${sf(ans, 3)}</b>` };
    }},
    { id: 'u2l2q9', diff: 2, type: 'num', src: 'like Midterm Q11', gen: R => {
      const V = R.pick([10.0, 20.0, 15.0]), P = R.sig(2, 5, 3), T = R.pick([400, 500, 600]); const nC = P * V / (R_ * T);
      const mCaO = +(nC * R.pick([0.3, 0.5, 0.7, 1.4]) * M('CaO')).toPrecision(3); const nCaO = mCaO / M('CaO');
      const left = Math.max(0, nC - nCaO);
      return { prompt: `A ${V} L rigid vessel holds {CO2} at ${P} atm and ${T} K. ${mCaO} g of CaO(s) is added and the reaction below goes to completion.${RXN('CaO(s) + {CO2}(g) → {CaCO3}(s)')}Final pressure at ${T} K? (neglect solid volume)`, answer: left * R_ * T / V, atol: 0.01, unit: 'atm',
        solution: `n<sub>CO2</sub> = ${P} × ${V}/(0.08206 × ${T}) = ${sf(nC, 4)} mol; n<sub>CaO</sub> = ${mCaO}/56.08 = ${sf(nCaO, 4)} mol. ${nCaO < nC ? `CaO limits → ${sf(left, 4)} mol {CO2} left → P = <b>${sf(left * R_ * T / V)} atm</b>` : '{CO2} limits → all gas consumed → <b>0 atm</b>'}.` };
    }},
    { id: 'u2l2q10', diff: 2, type: 'mcq', src: 'Tutorial 3 P5 style', gen: R => {
      const ref = R.pick(['O2', 'N2', 'CH4']); const k = R.pick([2, 1.375, 0.5625, 2.5, 0.5]);
      const target = M(ref) * k; const cands = ['SO2', 'CO2', 'H2O', 'CH4', 'SO3', 'N2', 'He', 'Ar', 'O2', 'NH3', 'Cl2', 'Kr'];
      let best = cands.reduce((a, b) => Math.abs(M(a) - target) < Math.abs(M(b) - target) ? a : b);
      const ch = [best, ...R.sample(cands.filter(x => x !== best && Math.abs(M(x) - target) / target > 0.15), 4)];
      return { prompt: `An evacuated rigid vessel at fixed T is filled with {${ref}}, recording mass vs pressure; it is repeated with gas X. Both plots are straight lines through the origin, and X's slope is ${k}× that of {${ref}}. Which could X be?`, choices: ch.map(x => `{${x}}`), answer: 0,
        solution: `m = (VM/RT)·P → slope ∝ M. M<sub>X</sub> = ${k} × ${M(ref).toFixed(2)} = ${target.toFixed(1)} g/mol → {${best}} (${M(best).toFixed(1)}).` };
    }},
    { id: 'u2l2q11', diff: 3, type: 'mcq', src: 'Example 2.4', prompt: 'A 0.596 g sample of a gaseous boron hydride occupies 484 cm<sup>3</sup> at 0 °C and 1.00 atm. Burning it converts all H into 1.17 g {H2O}. Molecular formula?', choices: ['{B2H6}', '{BH3}', '{B4H10}', '{B2H4}', '{B3H9}'], answer: 0,
      solution: 'M = 0.596/(0.484/(0.08206 × 273.15)) = 27.6 g/mol. H = 0.131 g (0.130 mol), B = 0.465 g (0.0430 mol) → BH<sub>3</sub> (13.8 g/mol) × 2 = {B2H6}.' },
    { id: 'u2l2q12', diff: 2, type: 'num', src: 'Petrucci 6.54', gen: R => {
      const VN = R.int(100, 200), VH = R.int(200, 400);
      const lim = VH / 3 < VN; const VNH3 = lim ? VH * 2 / 3 : VN * 2;
      return { prompt: `${RXN('{N2}(g) + 3 {H2}(g) → 2 {NH3}(g)')}What volume of {NH3} can be made from ${VN} L {N2} and ${VH} L {H2}, all measured at the same T and P?`, answer: VNH3, unit: 'L',
        solution: `At the same T and P, volume ∝ moles, so use volumes directly as "moles". ξ: {N2} ${VN}, {H2} ${VH}/3 = ${sf(VH / 3, 4)} → ${lim ? '{H2}' : '{N2}'} limits → {NH3} = <b>${sf(VNH3)} L</b>.` };
    }},
    { id: 'u2l2q13', diff: 2, type: 'num', src: 'Tutorial 3 P1', gen: R => {
      const rx = R.pick([
        { txt: '{CaC2}(s) + 2 {H2O}(l) → {C2H2}(g) + {Ca(OH)2}(aq)', g: 'C2H2', s: 'CaC2', r: 1, rt: '1/1', gn: 'acetylene' },
        { txt: 'Zn(s) + 2 HCl(aq) → {ZnCl2}(aq) + {H2}(g)', g: 'H2', s: 'Zn', r: 1, rt: '1/1', gn: 'hydrogen' },
        { txt: '2 {NaN3}(s) → 2 Na(s) + 3 {N2}(g)', g: 'N2', s: 'NaN3', r: 2 / 3, rt: '2/3', gn: 'nitrogen' },
        { txt: '2 {KClO3}(s) → 2 KCl(s) + 3 {O2}(g)', g: 'O2', s: 'KClO3', r: 2 / 3, rt: '2/3', gn: 'oxygen' }]);
      const P = R.int(720, 780), V = R.int(25, 150) * 10, T = R.int(18, 30);
      const n = P / 760 * V / 1000 / (R_ * (T + 273.15)); const ans = n * rx.r * M(rx.s);
      return { prompt: `${rx.txt}<br>${V} cm<sup>3</sup> of dry ${rx.gn} is collected at ${P} mmHg and ${T} °C. What mass of {${rx.s}} reacted?`, answer: ans, unit: 'g',
        solution: `n = PV/RT = (${P}/760 atm)(${V / 1000} L)/(0.08206 × ${(T + 273.15).toFixed(2)}) = ${sf(n, 4)} mol {${rx.g}} × ${rx.rt} = ${sf(n * rx.r, 4)} mol {${rx.s}} × ${M(rx.s).toFixed(2)} = <b>${sf(ans)} g</b>. (cm<sup>3</sup> = mL → divide by 1000 for L.)` };
    }},
    { id: 'u2l2q14', diff: 2, type: 'num', src: 'Tutorial 3 P4', hint: 'ppm by volume = (volume of pollutant / volume of air) × 10⁶ = mole fraction × 10⁶.', gen: R => {
      const sp = R.pick(['vinyl chloride', 'benzene', 'carbon monoxide', 'formaldehyde', 'hydrogen sulfide']);
      const ppm = R.pick([0.5, 1, 2, 5, 10, 25, 50]), V = R.pick([0.25, 0.30, 0.40, 0.50]), P = R.int(735, 770), T = R.int(15, 30);
      const Vp = ppm * 1e-6 * V; const n = P / 760 * Vp / (R_ * (T + 273.15)); const N = n * NA;
      return { prompt: `The exposure limit for ${sp} is ${ppm} ppm by volume. A breath is about ${V.toFixed(2)} L. How many ${sp} molecules are inhaled in one breath at the limit, at ${P} mmHg and ${T} °C?`, answer: N, unit: 'molecules',
        solution: `V<sub>pollutant</sub> = ${V.toFixed(2)} L × ${ppm}/10<sup>6</sup> = ${sf(Vp)} L. n = PV/RT = (${P}/760)(${sf(Vp)})/(0.08206 × ${(T + 273.15).toFixed(2)}) = ${sf(n)} mol × 6.022×10<sup>23</sup> = <b>${sf(N)} molecules</b>.` };
    }},
  ],
};

/* ---------------- 2.3 Dalton ---------------- */
const L3 = {
  id: 'u2l3', title: '2.3 Gas mixtures & Dalton\'s law',
  outcomes: ['Compute partial pressures, mole fractions and total pressure', 'Track a reacting gas mixture using pressures as stand-ins for moles', 'Solve combustion-in-air problems using N<sub>2</sub> as a tracer'],
  notes: `
${box('trap', 'The course notes call this "the most difficult concept of the midterm content"', 'It cost you Q5 and most of Q14. This lesson is long on purpose — work every example.')}
<h2>Dalton's law of partial pressures</h2>
<p>In an ideal mixture each gas behaves as if it were alone in the container. Its <b>partial pressure</b> is the pressure it would exert alone in the full volume at the same T:</p>
${EQ('P<sub>A</sub> = [[n<sub>A</sub>RT || V]] &nbsp;&nbsp;&nbsp; P<sub>total</sub> = ΣP<sub>i</sub> &nbsp;&nbsp;&nbsp; y<sub>A</sub> = [[n<sub>A</sub> || n<sub>tot</sub>]] = [[P<sub>A</sub> || P<sub>tot</sub>]] = [[V<sub>A</sub> || V<sub>tot</sub>]]', [["P<sub>A</sub>", "partial pressure of A: the pressure A would exert alone in the whole volume"], ["P<sub>total</sub>", "pressure of the whole mixture (P<sub>tot</sub>)"], ["y<sub>A</sub>", "mole fraction of A in the gas"], ["n<sub>A</sub>, n<sub>tot</sub>", "moles of A, moles of all gases"], ["V<sub>A</sub>", "partial volume of A: its volume alone at the mixture's total P and T"]])}
<p>The <b>partial volume</b> V<sub>A</sub> is the volume the gas would occupy alone at the mixture's total P and T. That's why "% by volume" for gases is the same as mol %.</p>
${KEY('At fixed V and T, <b>P<sub>i</sub> ∝ n<sub>i</sub></b>. So in a rigid vessel at constant T you can do all the stoichiometry directly in atm (or mmHg, kPa) as if they were moles. This is the single biggest simplification in the unit.', 'The workhorse')}
${TRAP(`Midterm Q5: {N2}/{O2} at 2.00 atm, y<sub>O2</sub> = 0.250. He is added at constant V and T until P = 3.00 atm. You divided 0.25 by 1.5. But adding He doesn't change n<sub>O2</sub>, V or T, so <b>P<sub>O2</sub> = 0.250 × 2.00 = 0.500 atm</b> — unchanged. What does change is the <i>mole fraction</i>: y<sub>O2</sub> = 0.500/3.00 = 0.167. You computed the new mole fraction and called it a pressure.`, 'Adding an inert gas')}
${CHECK('u2l3q3')}
${EX('Example 2.5', '2.00 g He and 2.00 g {H2} in 15.0 L at 30.0 °C. Partial and total pressures?', 'RT/V = 0.08206 × 303.15/15.0 = 1.658 atm/mol. He: 0.4996 mol → <b>0.829 atm</b>; {H2}: 0.9921 mol → <b>1.645 atm</b>; total <b>2.47 atm</b>.')}
<h2>Mixing containers</h2>
<p>Each gas expands into the total volume: P<sub>i,new</sub> = P<sub>i</sub>V<sub>i</sub>/V<sub>total</sub> (Boyle). Then add.</p>
${EX('Example 2.6', '2 L {H2} at 0.5 atm connected to 1 L {N2} at 2 atm. Final P?', 'P<sub>H2</sub> = 0.5 × 2/3 = 0.333 atm; P<sub>N2</sub> = 2 × 1/3 = 0.667 atm; total <b>1.00 atm</b>.')}
<h2>Reacting mixtures: the pressure ICE table</h2>
<p>For reactions in a rigid vessel where the initial and final T are the same, write an initial/change/final table in pressure units. Liquids/solids (e.g. condensed water) drop out.</p>
${EX('Example 2.8 — two fuels', 'A {C2H2}/CO mixture at 1.2 atm and 100 °C burns in excess {O2}. The {CO2} + {H2O} produced exert 2.88 atm in the same vessel at 100 °C. Mole fraction of CO in the original mixture?',
 `{C2H2} + 5/2 {O2} → 2 {CO2} + {H2O}(g) &nbsp;&nbsp; CO + ½ {O2} → {CO2}<br>Let x = P<sub>C2H2</sub>, y = P<sub>CO</sub>: x + y = 1.2; products: (2x + x) + y = 2.88 → 2x = 1.68 → x = 0.84, y = 0.36 → <b>y<sub>CO</sub> = 0.30</b>.`)}
${EX('Example 2.9 — oxygen fully consumed', '10 L: {C2H4} + {C2H6} + {O2} at 2.0 atm, 25 °C. Ignited; all reactants completely consumed; water removed; only {CO2} remains at 0.95 atm (25 °C). Mole fraction of {O2} originally?',
 `{C2H4} + 3 {O2} → 2 {CO2} + 2 {H2O}(l); {C2H6} + 7/2 {O2} → 2 {CO2} + 3 {H2O}(l)<br>a + b + o = 2.0; 2a + 2b = 0.95 → a + b = 0.475 → o = 1.525; since all {O2} is used: 3a + 3.5b = 1.525 → b = 0.20, a = 0.275. <b>y<sub>O2</sub> = 1.525/2.0 = 0.763</b>.`)}
${EX('Tutorial 4 P7 — CO/CO<sub>2</sub> split (very hard)', '5.00 mol graphite + 5.00 mol {O2} burn completely to CO, {CO2} and leftover {O2}. Cooled to the original T, P is 17% higher. Mole fraction of CO?',
 `C + ½{O2} → CO raises gas moles by ½ per CO; C + {O2} → {CO2} doesn't change them. So the 17% rise (0.17 × 5 = 0.85 mol) all comes from CO formation: n<sub>CO</sub>/2 = 0.85 → n<sub>CO</sub> = 1.70 mol. Final total = 5.85 mol → <b>y<sub>CO</sub> = 0.29</b>.`)}
<h2>Combustion in air: N<sub>2</sub> is the tracer</h2>
<p>Air is 79% {N2} / 21% {O2} by volume, so n<sub>N2</sub> = (79/21)·n<sub>O2,air</sub> = 3.76·n<sub>O2,air</sub>. {N2} doesn't react, so its partial pressure is the same before and after (rigid vessel, same T). If you're told the final mole fraction of {N2}, you immediately know P<sub>N2</sub> — and from it, all the air.</p>
${box('ex', 'Midterm Q14 — full solution (you scored 3/10)', `<p>Ethane + propane mixed with air in a rigid vessel at 25 °C: P = 8.74 atm. After complete combustion, cooling to 25 °C and removing water: {CO2}, {N2}, {O2} at 8.00 atm, y<sub>N2</sub> = 0.835. Mole fraction of ethane in the original mixture?</p>
${steps([
  'Reactions: {C2H6} + 7/2 {O2} → 2 {CO2} + 3 {H2O}(l) (gas change −2.5 per ethane: −1 −3.5 +2); {C3H8} + 5 {O2} → 3 {CO2} + 4 {H2O}(l) (gas change −3).',
  'Pressure drop: 2.5a + 3b = 8.74 − 8.00 = 0.74. ✔ You had this.',
  '<b>The missing step — N<sub>2</sub> tracer:</b> P<sub>N2</sub> = 0.835 × 8.00 = 6.68 atm (same before and after).',
  'Air O<sub>2</sub> initially: 6.68 × 21/79 = 1.776 atm.',
  'Fuel: a + b = 8.74 − 6.68 − 1.776 = 0.284 atm.',
  'Solve: 2.5(a + b) + 0.5b = 0.74 → 0.5b = 0.74 − 0.710 = 0.0293 → b = 0.0585, a = 0.2258 atm.',
  'Mole fraction of ethane in the whole original mixture: 0.2258/8.74 = <b>0.0258</b> (in the fuel alone: 0.2258/0.2843 = <b>0.794</b>).'])}
<p>Your unknowns s and t (final {O2} and {CO2}) were reasonable but you never used the N<sub>2</sub> fraction to pin down the air. When there's air, find the N<sub>2</sub> first.</p>`)}
${CHECK('u2l3q11')}
${TIP('Midterm Q12 (marked correct): diesel {C12H26} needs 18.5 {O2}; at 50% excess air the vessel gets 27.75 {O2} + 104.39 {N2} per atm of fuel. After burning and removing water: P<sub>1</sub> ∝ 12 {CO2} + 9.25 {O2} + 104.39 {N2} = 125.64. Biodiesel with the same air: P<sub>2</sub> ∝ 19 {CO2} + (27.75 − ν<sub>O2</sub>) + 104.39. Note the printed biodiesel equation (26 {O2}) doesn\'t balance oxygen — it needs 27. Always check a "balanced" equation before trusting it.', 'Midterm Q12 note')}
`,
  questions: [
    { id: 'u2l3q1', diff: 1, type: 'multi', gen: R => {
      const [g1, g2] = R.sample(['He', 'H2', 'Ne', 'Ar', 'N2', 'O2', 'CO2', 'CH4'], 2); const m1 = R.sig(1, 10, 3), m2 = R.sig(1, 10, 3); const V = R.pick([5.00, 10.0, 15.0, 20.0]); const T = R.int(0, 60);
      const k = R_ * (T + 273.15) / V; const p1 = m1 / M(g1) * k, p2 = m2 / M(g2) * k;
      return { prompt: `${m1} g {${g1}} and ${m2} g {${g2}} are placed in a ${V} L container at ${T} °C.`, parts: [
        { label: '(a)', prompt: `P<sub>${g1}</sub>`, type: 'num', unit: 'atm', answer: p1 }, { label: '(b)', prompt: 'P<sub>total</sub>', type: 'num', unit: 'atm', answer: p1 + p2 }, { label: '(c)', prompt: `mole fraction of {${g1}}`, type: 'num', answer: p1 / (p1 + p2) }],
        solution: `RT/V = ${sf(k, 4)} atm/mol. n<sub>1</sub> = ${sf(m1 / M(g1), 4)} → ${sf(p1)} atm; n<sub>2</sub> = ${sf(m2 / M(g2), 4)} → ${sf(p2)} atm. Total ${sf(p1 + p2)} atm; y = ${sf(p1 / (p1 + p2))}.` };
    }},
    { id: 'u2l3q2', diff: 2, type: 'num', gen: R => {
      const n = R.pick([2, 3]); const gs = R.sample(['O2', 'N2', 'Ar', 'He', 'H2'], n); const Vs = gs.map(() => R.int(1, 6)); const Ps = gs.map(() => R.sig(0.4, 3, 3));
      const Vt = Vs.reduce((a, b) => a + b, 0); const P = gs.reduce((s, _, i) => s + Ps[i] * Vs[i], 0) / Vt;
      return { prompt: `Cylinders are connected by tubes of negligible volume: ${gs.map((g, i) => `${Vs[i]} L of {${g}} at ${Ps[i]} atm`).join(', ')}. The valves are opened at constant T. Total pressure after mixing?`, answer: P, unit: 'atm',
        solution: `Each gas expands into ${Vt} L: ${gs.map((g, i) => `P<sub>${g}</sub> = ${Ps[i]}×${Vs[i]}/${Vt} = ${sf(Ps[i] * Vs[i] / Vt)}`).join('; ')}. Total = <b>${sf(P)} atm</b>.` };
    }},
    { id: 'u2l3q3', diff: 2, type: 'mcq', src: 'like Midterm Q5', gen: R => {
      const P1 = R.pick([1.00, 2.00, 1.50, 4.00]), y = R.pick([0.250, 0.200, 0.400, 0.600, 0.300]), P2 = P1 + R.pick([0.5, 1.0, 1.5, 2.0]);
      const g = R.pick(['oxygen', 'nitrogen', 'carbon dioxide']); const ad = R.pick(['helium', 'argon', 'neon']);
      const ans = y * P1; const vals = [ans, y * P1 / P2, y * P2, y, y * P1 * P2 / P1 / (P2 / P1) / (P2 / P1)];
      const seen = new Set(); const ch = [];
      for (const v of [...vals, ans * 1.5, ans * 0.5, y / 2]) { const s = sf(v, 3) + ' atm'; if (!seen.has(s) && ch.length < 5) { seen.add(s); ch.push(s); } }
      return { prompt: `A rigid vessel at constant temperature contains a mixture with ${g} at a total pressure of ${P1.toFixed(2)} atm; the mole fraction of ${g} is ${y.toFixed(3)}. ${ad[0].toUpperCase() + ad.slice(1)} is added at constant temperature until the total pressure is ${P2.toFixed(2)} atm. Partial pressure of ${g} afterwards?`,
        choices: ch, answer: 0, solution: `P<sub>i</sub> = n<sub>i</sub>RT/V — none of n<sub>i</sub>, V, T changed, so P = ${y} × ${P1} = <b>${sf(ans)} atm</b>, same as before. (Its mole fraction drops to ${sf(ans / P2)}.)` };
    }},
    { id: 'u2l3q4', diff: 2, type: 'multi', src: 'Tutorial 4 P2', gen: R => {
      const yHe = R.pick([0.79, 0.80, 0.70, 0.85]); const T = R.pick([25, 20, 37]);
      const Mmix = yHe * 4.003 + (1 - yHe) * 32.00; const rho = Mmix / (R_ * (T + 273.15)); const rhoAir = 28.96 / (R_ * (T + 273.15));
      return { prompt: `A breathing mixture is ${Math.round(yHe * 100)}% He and ${Math.round(100 - yHe * 100)}% {O2} by volume. Air has M̄ = 28.96 g/mol.`, parts: [
        { label: '(a)', prompt: `density of the mixture at ${T} °C and 1.00 atm`, type: 'num', unit: 'g/L', answer: rho },
        { label: '(b)', prompt: `pressure at which the mixture has the same density as air at ${T} °C and 1.00 atm`, type: 'num', unit: 'atm', answer: rhoAir / rho }],
        solution: `M̄ = ${yHe}(4.003) + ${(1 - yHe).toFixed(2)}(32.00) = ${Mmix.toFixed(2)} g/mol. ρ = PM̄/RT = ${sf(rho)} g/L. Air: ρ = 28.96/(0.08206 × ${(T + 273.15).toFixed(2)}) = ${sf(rhoAir)} g/L. Same density needs P = ρRT/M̄ = 28.96/${Mmix.toFixed(2)} = <b>${sf(rhoAir / rho)} atm</b>.` };
    }},
    { id: 'u2l3q5', diff: 3, type: 'num', src: 'Example 2.8 style', hint: 'Let x and y be the partial pressures of the two fuels. One equation from the initial P, one from the product P.', gen: R => {
      const pair = R.pick([['C2H2', 'CO'], ['CH4', 'CO'], ['C2H4', 'H2'], ['C2H6', 'CO'], ['C3H8', 'CH4']]);
      const P0 = R.sig(0.8, 2, 2); const y = R.int(15, 85) / 100; const x1 = (1 - y) * P0, x2 = y * P0;
      const c1 = comb(pair[0]), c2 = comb(pair[1]); const k1 = c1.co2 + c1.h2o, k2 = c2.co2 + c2.h2o;
      const Pp = +(x1 * k1 + x2 * k2).toPrecision(3);
      const yr = (k1 * P0 - Pp) / (k1 - k2) / P0;
      return { prompt: `A gaseous mixture of {${pair[0]}} and {${pair[1]}} is in a rigid vessel at ${P0} atm and 150 °C. It burns completely in excess {O2}. The {CO2} and {H2O} produced exert ${Pp} atm in the same vessel at 150 °C. Mole fraction of {${pair[1]}} in the original fuel?`, answer: yr, tol: 0.03,
        solution: `Per mol: {${pair[0]}} → ${c1.co2} {CO2} + ${c1.h2o} {H2O} (${k1} mol gas); {${pair[1]}} → ${c2.co2} {CO2} + ${c2.h2o} {H2O} (${k2} mol gas). (Water is a gas at 150 °C.)<br>x + y = ${P0}; ${k1}x + ${k2}y = ${Pp} → y = (${k1}·${P0} − ${Pp})/(${k1} − ${k2}) = ${sf(yr * P0)} atm → <b>${sf(yr)}</b>.` };
    }},
    { id: 'u2l3q6', diff: 3, type: 'num', src: 'Example 2.9 style', gen: R => {
      const a = R.sig(0.1, 0.4, 3), b = R.sig(0.1, 0.4, 3); const o = 3 * a + 3.5 * b; const P0 = +(a + b + o).toPrecision(3); const Pc = +(2 * a + 2 * b).toPrecision(3);
      const ab = Pc / 2, orr = P0 - ab;
      return { prompt: `A 10 L vessel holds {C2H4}, {C2H6} and {O2} at a total of ${P0} atm and 25 °C. It is ignited and <b>all</b> reactants are completely consumed. After cooling to 25 °C and removing the water, only {CO2} remains, at ${Pc} atm. Mole fraction of {O2} in the original mixture?`, answer: orr / P0,
        solution: `Both fuels have 2 C → P<sub>CO2</sub> = 2(a + b) → a + b = ${sf(ab, 4)} atm. Everything else was {O2}: o = ${P0} − ${sf(ab, 4)} = ${sf(orr, 4)} atm → <b>y = ${sf(orr / P0)}</b>. (You don't even need the split between the fuels.)` };
    }},
    { id: 'u2l3q7', diff: 3, type: 'num', src: 'Online Lesson 3 Ex 5', gen: R => {
      const P0 = R.int(40, 120); const x = R.int(Math.round(P0 * 0.15), Math.round(P0 * 0.45));
      return { prompt: `A mixture of {C2H4} and {H2} (more {H2} than {C2H4}) has a pressure of ${P0} mmHg. Over a Pt catalyst this reaction goes to completion:${RXN('{C2H4}(g) + {H2}(g) → {C2H6}(g)')}The pressure becomes ${P0 - x} mmHg at the same V and T. Mole fraction of {C2H4} originally?`, answer: x / P0,
        solution: `Each reaction event turns 2 gas molecules into 1, so ΔP = −P<sub>C2H4</sub> ({C2H4} is limiting). P<sub>C2H4</sub> = ${x} mmHg → y = ${x}/${P0} = <b>${sf(x / P0)}</b>.` };
    }},
    { id: 'u2l3q8', diff: 3, type: 'num', src: 'Online Lesson 3 Ex 6', gen: R => {
      const a = R.int(10, 50), b = R.int(10, 50);
      return { prompt: `A {CH4}/{C2H2} mixture is at ${a + b} mmHg. It is completely combusted, and the {CO2} alone, collected in the same volume at the same T, exerts ${a + 2 * b} mmHg. Mole fraction of {CH4} before combustion?`, answer: a / (a + b),
        solution: `a + b = ${a + b}; {CO2}: a + 2b = ${a + 2 * b} → b = ${b}, a = ${a} → y<sub>CH4</sub> = <b>${sf(a / (a + b))}</b>.` };
    }},
    { id: 'u2l3q9', diff: 3, type: 'num', src: 'Tutorial 4 P3', gen: R => {
      const P0 = R.sig(10, 30, 3); const y = R.int(3, 25) / 100; const Pf = +(P0 + 2 * y * P0).toPrecision(3);
      return { prompt: `Argon and acetone vapour are in a 1.0 L flask at 298 K and ${P0} kPa. The acetone decomposes completely:${RXN('{CH3COCH3}(g) → {C2H4}(g) + CO(g) + {H2}(g)')}Final pressure ${Pf} kPa at 298 K (Ar inert). Mole fraction of acetone originally?`, answer: (Pf - P0) / 2 / P0,
        solution: `Each acetone → 3 gas molecules: ΔP = +2P<sub>acetone</sub> = ${sf(Pf - P0, 3)} kPa → P<sub>acetone</sub> = ${sf((Pf - P0) / 2, 3)} kPa → y = <b>${sf((Pf - P0) / 2 / P0)}</b>.` };
    }},
    { id: 'u2l3q10', diff: 3, type: 'num', src: 'Tutorial 4 P7', hint: 'Which reaction changes the number of gas moles?', gen: R => {
      const nC = R.pick([3, 4, 5, 6]); const nO = nC * R.pick([1.0, 1.2, 1.5]); const nCO = R.sig(0.5, nC * 0.9, 2); const inc = nCO / 2 / nO;
      const incr = +(inc * 100).toPrecision(2);
      const nCOr = 2 * incr / 100 * nO; const tot = nO * (1 + incr / 100);
      return { prompt: `A steel cylinder holds ${nC}.00 mol graphite and ${nO.toFixed(2)} mol {O2}. All the graphite burns, giving CO, {CO2} and leftover {O2}. After cooling to the original T, the pressure is ${incr}% higher. Mole fraction of CO in the final gas?`, answer: nCOr / tot, tol: 0.03,
        solution: `C + ½{O2} → CO: +½ mol gas per CO. C + {O2} → {CO2}: no change. Increase = ${incr / 100} × ${nO.toFixed(2)} = ${sf(incr / 100 * nO, 3)} mol = n<sub>CO</sub>/2 → n<sub>CO</sub> = ${sf(nCOr, 3)} mol. Final total = ${sf(tot, 4)} mol → <b>y<sub>CO</sub> = ${sf(nCOr / tot)}</b>.` };
    }},
    { id: 'u2l3q11', diff: 3, type: 'multi', src: 'Midterm Q14 (new numbers)', hint: 'Find P<sub>N2</sub> from the final mole fraction first. N<sub>2</sub> doesn\'t react, and air is 79:21.', gen: R => {
      let a, b, o, n, P0, P1, yN, ok = false, t = 0, res;
      while (!ok && t++ < 100) {
        a = R.sig(0.1, 0.5, 3); b = R.sig(0.05, 0.4, 3); const ex = R.pick([1.1, 1.2, 1.3, 1.5, 1.8, 2.0]);
        o = (3.5 * a + 5 * b) * ex; n = o * 79 / 21;
        P0 = +(a + b + o + n).toPrecision(4); const after = (2 * a + 3 * b) + (o - 3.5 * a - 5 * b) + n; P1 = +after.toPrecision(4); yN = +(n / after).toPrecision(4);
        const PN = yN * P1, Po = PN * 21 / 79, F = P0 - PN - Po, d = P0 - P1; const bb = (d - 2.5 * F) / 0.5, aa = F - bb;
        ok = aa > 0 && bb > 0 && Math.abs(aa - a) / a < 0.15; res = { PN, Po, F, aa, bb };
      }
      const { PN, F, aa } = res;
      return { prompt: `A fuel mixture of ethane ({C2H6}) and propane ({C3H8}) is mixed with air in a rigid vessel at 25 °C; total pressure ${P0} atm. After complete combustion, cooling to 25 °C and removing the liquid water, the vessel holds {CO2}, {N2} and {O2} at ${P1} atm, with a {N2} mole fraction of ${yN}. Air is 79% {N2}, 21% {O2} by volume.`,
        parts: [{ label: '(a)', prompt: 'P<sub>N2</sub>', type: 'num', unit: 'atm', answer: PN, tol: 0.01 },
          { label: '(b)', prompt: 'initial total fuel partial pressure (ethane + propane)', type: 'num', unit: 'atm', answer: F, tol: 0.03 },
          { label: '(c)', prompt: 'mole fraction of ethane in the original (fuel + air) mixture', type: 'num', answer: aa / P0, tol: 0.05 },
          { label: '(d)', prompt: 'mole fraction of ethane in the fuel alone', type: 'num', answer: aa / F, tol: 0.05 }],
        solution: `(a) P<sub>N2</sub> = ${yN} × ${P1} = ${sf(PN, 4)} atm (unchanged by combustion).<br>(b) Air {O2} = ${sf(PN, 4)} × 21/79 = ${sf(PN * 21 / 79, 4)} atm. Fuel = ${P0} − ${sf(PN, 4)} − ${sf(PN * 21 / 79, 4)} = ${sf(F, 4)} atm.<br>Gas change per ethane: −1 − 3.5 + 2 = −2.5; per propane: −1 − 5 + 3 = −3. So 2.5a + 3b = ${P0} − ${P1} = ${sf(P0 - P1, 3)}.<br>With a + b = ${sf(F, 4)}: 0.5b = ${sf(P0 - P1, 3)} − 2.5(${sf(F, 4)}) → b = ${sf(res.bb, 3)}, a = ${sf(aa, 3)} atm.<br>(c) ${sf(aa, 3)}/${P0} = <b>${sf(aa / P0)}</b> (d) ${sf(aa, 3)}/${sf(F, 4)} = <b>${sf(aa / F)}</b>` };
    }},
    { id: 'u2l3q12', diff: 3, type: 'mcq', src: 'like Midterm Q12', hint: 'Work per 1 atm of fuel. Write total gas after combustion (water removed) for each case; the air is identical.', gen: R => {
      const fuels = [['C12H26', 'diesel'], ['C19H36O2', 'biodiesel'], ['C8H18', 'octane'], ['C7H16', 'heptane'], ['C16H34', 'cetane'], ['C3H8', 'propane'], ['C4H10', 'butane']];
      let [f1, f2] = R.sample(fuels, 2); if (comb(f1[0]).o2 < comb(f2[0]).o2) [f1, f2] = [f2, f1];
      const ex = R.pick([20, 50, 100]); const c1 = comb(f1[0]), c2 = comb(f2[0]);
      const O = c1.o2 * (1 + ex / 100), N = O * 79 / 21;
      const P1 = c1.co2 + (O - c1.o2) + N, P2 = c2.co2 + (O - c2.o2) + N; const r = P2 / P1;
      const opts = [r, r + 0.004, r - 0.004, r + 0.008, r - 0.008, 1.000].map(v => v.toFixed(3));
      const ch = [...new Set(opts)].slice(0, 5);
      return { prompt: `${f1[1]} ({${f1[0]}}) is burned completely with dry air at ${ex}% excess; initial fuel pressure 1 atm. Water is condensed and removed; remaining gas pressure P<sub>1</sub>. Then ${f2[1]} ({${f2[0]}}) at 1 atm is burned with the <b>same amount of air</b>; after removing water the pressure is P<sub>2</sub> (same V, T). Air: 79% {N2}, 21% {O2}. P<sub>2</sub>/P<sub>1</sub> = ?`, choices: ch, answer: 0,
        solution: `{O2} needed: ${f1[0]} ${c1.o2}, ${f2[0]} ${c2.o2} per mol. Air: {O2} = ${c1.o2} × ${1 + ex / 100} = ${sf(O, 4)}, {N2} = ${sf(N, 5)}.<br>P<sub>1</sub> = ${c1.co2} {CO2} + ${sf(O - c1.o2, 4)} {O2} + ${sf(N, 5)} {N2} = ${sf(P1, 5)}<br>P<sub>2</sub> = ${c2.co2} + ${sf(O - c2.o2, 4)} + ${sf(N, 5)} = ${sf(P2, 5)}<br>Ratio = <b>${r.toFixed(3)}</b>` };
    }},
    { id: 'u2l3q13', diff: 2, type: 'num', src: 'Tutorial 4 P4', gen: R => {
      const V = R.pick([0.50, 1.00, 0.25]); const m = R.sig(0.2, 1.5, 3); const n = m / M('CaC2O4'); const rho = n * (M('CO') + M('CO2')) / V;
      return { prompt: `A ${V.toFixed(2)} L vessel with pure {CaC2O4} is evacuated and heated to 1200 K; it fully decomposes in two steps:${RXLIST([['Step 1', '{CaC2O4}(s) → {CaCO3}(s) + CO(g)'], ['Step 2', '{CaCO3}(s) → CaO(s) + {CO2}(g)']])}The gas density is ${sf(rho, 5)} g/L. Initial mass of {CaC2O4}?`, answer: m, unit: 'g',
        solution: `n<sub>CO</sub> = n<sub>CO2</sub> = n<sub>CaC2O4</sub>. Gas mass = ρV = ${sf(rho * V, 4)} g = n(28.01 + 44.01) → n = ${sf(n, 4)} mol × 128.10 = <b>${sf(m)} g</b>. (Temperature is a distractor.)` };
    }},
    { id: 'u2l3q14', diff: 3, type: 'num', src: 'Petrucci 6.107(c)', gen: R => {
      const co = R.sig(15, 30, 3), h2 = R.sig(10, 25, 3), ch4 = R.sig(0.5, 3, 2), co2 = 8.0; const V = 1000;
      const O2 = (co / 2 + h2 / 2 + 2 * ch4) / 100 * V;
      return { prompt: `A producer gas is ${co2.toFixed(1)}% {CO2}, ${co}% CO, ${h2}% {H2}, ${ch4}% {CH4}, rest {N2} (by volume). What volume of air (20.95% {O2}), at the same T and P, is needed to burn 1.00×10<sup>3</sup> L of it completely?`, answer: O2 / 0.2095, unit: 'L',
        solution: `{O2} needed per 100 L: CO ½ × ${co} + {H2} ½ × ${h2} + {CH4} 2 × ${ch4} = ${sf(O2 / 10, 4)} L → ${sf(O2, 4)} L per 1000 L. Air = ${sf(O2, 4)}/0.2095 = <b>${sf(O2 / 0.2095)} L</b>.` };
    }},
    { id: 'u2l3q15', diff: 2, type: 'multi', src: 'Tutorial 4 P1', hint: 'Volume fraction = mole fraction for ideal gases. Mass fraction is different — it needs molar masses.', gen: R => {
      const pr = R.pick([['C2H6', 'CH4', 'ethane', 'methane'], ['CO2', 'N2', 'carbon dioxide', 'nitrogen'], ['C3H8', 'C2H6', 'propane', 'ethane'], ['Ar', 'He', 'argon', 'helium'], ['H2', 'CO', 'hydrogen', 'carbon monoxide']]);
      const p1 = R.num(0.3, 2.5, 2), p2 = R.num(0.5, 3.5, 2); const P = p1 + p2; const y = p1 / P; const w = p1 * M(pr[0]) / (p1 * M(pr[0]) + p2 * M(pr[1]));
      return { prompt: `A rigid vessel holds ${pr[2]} (partial pressure ${p1.toFixed(2)} atm) and ${pr[3]} (${p2.toFixed(2)} atm).`, parts: [
        { label: '(a)', prompt: 'total pressure', type: 'num', unit: 'atm', answer: P },
        { label: '(b)', prompt: `mole fraction of ${pr[2]}`, type: 'num', answer: y },
        { label: '(c)', prompt: `volume fraction of ${pr[2]}`, type: 'num', answer: y },
        { label: '(d)', prompt: `mass fraction of ${pr[2]}`, type: 'num', answer: w }],
        solution: `(a) P = ${p1.toFixed(2)} + ${p2.toFixed(2)} = <b>${sf(P)} atm</b>. (b) y = ${p1.toFixed(2)}/${P.toFixed(2)} = <b>${sf(y)}</b>. (c) V<sub>i</sub>/V = (n<sub>i</sub>RT/P)/(nRT/P) = y → <b>${sf(y)}</b>. (d) mass ∝ P<sub>i</sub>M<sub>i</sub>: ${p1.toFixed(2)}(${M(pr[0]).toFixed(2)}) / [${p1.toFixed(2)}(${M(pr[0]).toFixed(2)}) + ${p2.toFixed(2)}(${M(pr[1]).toFixed(2)})] = <b>${sf(w)}</b>.` };
    }},
  ],
};

/* ---------------- 2.4 Real gases ---------------- */
const L4 = {
  id: 'u2l4', title: '2.4 Intermolecular forces & real gases',
  outcomes: ['Identify and rank dispersion, dipole–dipole and hydrogen-bonding forces', 'Explain when and why real gases deviate from ideal behaviour', 'Use the van der Waals equation'],
  notes: `
<h2>Intermolecular forces (IMFs)</h2>
<ul><li><b>London dispersion</b> — present in <i>all</i> molecules. A momentary uneven electron distribution (instantaneous dipole) induces a dipole in a neighbour. Stronger for larger, more <b>polarizable</b> molecules (more electrons, larger size, elongated shape).</li>
<li><b>Dipole–dipole</b> — between polar molecules with permanent dipoles.</li>
<li><b>Hydrogen bonding</b> — H bonded to N, O or F, attracted to a lone pair on N/O/F of a neighbour. Much stronger than other van der Waals forces, much weaker than covalent bonds.</li></ul>
<p>Typical strength: <b>H-bond &gt; dipole–dipole &gt; dispersion</b> for molecules of similar size — but a big enough molecule's dispersion forces can beat a small molecule's H-bonds (octane {C8H18} boils at 126 °C, above water at 100 °C).</p>
<p><b>Repulsive forces</b> act only at very short range when electron clouds overlap — they matter when molecules are squeezed together (high P).</p>
<h2>Fixing the ideal gas law</h2>
<p><b>Problem 1 — molecules have volume.</b> The free volume is V − nb. This raises P above ideal (repulsion effect).<br><b>Problem 2 — molecules attract.</b> Attraction reduces wall impacts by a factor ∝ (n/V)<sup>2</sup>. This lowers P below ideal.</p>
${EQ('P = [[nRT || V − nb]] − [[an^2 || V^2]]', [["a", "attraction constant of the gas (L<sup>2</sup>·atm/mol<sup>2</sup>) " + NB("not a stoichiometric coefficient")], ["b", "volume excluded by the molecules (L/mol)"], ["n, V, R, T", "as in PV = nRT"]])}
<p>Compressibility factor Z = PV/(nRT): Z = 1 ideal; <b>Z &lt; 1 → attractions dominate</b>; <b>Z &gt; 1 → repulsions (molecular volume) dominate</b>.</p>
${KEY('Most ideal: <b>high T, low P</b>, small nonpolar molecules (He, {H2}). At low T, molecules move slowly and attractions matter. At high P, molecules are close: first attractions matter, then at very high P their own volume dominates.', 'When is a gas ideal?')}
${TRAP('Midterm Q8 (correct): compressing to very high P → "the volume occupied by gas molecules becomes significant". R does not change, collisions stay elastic in the model, molar mass is fixed, and at constant T the molecules don\'t slow down.', 'Real-gas reasoning')}
${EX('Example 2.10 — ranking at 273 K (best → worst)', 'N<sub>2</sub> 10 atm, N<sub>2</sub> 1 atm, He 1000 atm, He 10 atm, He 1 atm', '<b>He 1 atm &gt; N<sub>2</sub> 1 atm &gt; He 10 atm &gt; N<sub>2</sub> 10 atm &gt; He 1000 atm.</b> Pressure dominates; He has the weakest IMFs.')}
${EX('Example 2.11 — ranking at 10 atm', 'N<sub>2</sub> 273 K, N<sub>2</sub> 150 K, He 273 K, He 150 K', '<b>He 273 K &gt; He 150 K &gt; N<sub>2</sub> 273 K &gt; N<sub>2</sub> 150 K.</b>')}
${EX('Example 2.12', '1 mol {SO2} occupies 1.85 L at 0 °C and 10 atm. True/false: ideal? less dense than ideal? attracting?', 'Ideal V = 0.08206 × 273.15/10 = 2.24 L. Real V is smaller → Z = 0.83 &lt; 1 → not ideal (F); <i>more</i> dense than ideal (F); molecules attract (<b>T</b>).')}
${EX('Tutorial 4 P5 — CO<sub>2</sub> van der Waals', 'a = 3.59 atm·L²/mol², b = 0.0427 L/mol, 1 mol at 273 K. (A) 100 L: ideal? (B) 1.00 L: repulsions dominate?', '(A) P<sub>ideal</sub> = 0.224 atm, P<sub>vdW</sub> = 0.224 atm → <b>ideal</b>. (B) P<sub>ideal</sub> = 22.4 atm, P<sub>vdW</sub> = 22.40/(1 − 0.0427) − 3.59 = 23.40 − 3.59 = 19.8 atm &lt; ideal → <b>attractions</b> dominate (statement false).')}
${CHECK('u2l4q1')}
`,
  questions: [
    { id: 'u2l4q1', diff: 2, type: 'multi', gen: R => {
      const g = R.pick(Object.keys(VDW)); const [a, b] = VDW[g]; const n = R.sig(0.5, 4, 3); const V = R.pick([0.50, 1.00, 2.00, 5.00, 10.0, 100.]); const T = R.pick([200, 273, 300, 400]);
      const Pi = n * R_ * T / V, Pv = n * R_ * T / (V - n * b) - a * n * n / (V * V);
      if (V - n * b <= 0.05 || Pv <= 0) return L4.questions[0].gen(R);
      return { prompt: `${n} mol {${g}} in ${V.toFixed(2)} L at ${T} K. (a = ${a} atm·L²/mol², b = ${b} L/mol)`, parts: [
        { label: '(a)', prompt: 'ideal-gas pressure', type: 'num', unit: 'atm', answer: Pi },
        { label: '(b)', prompt: 'van der Waals pressure', type: 'num', unit: 'atm', answer: Pv, tol: 0.015 },
        { label: '(c)', prompt: 'Which dominates?', type: 'mcq', fixed: true, choices: ['attractive forces (P<sub>vdW</sub> &lt; P<sub>ideal</sub>)', 'repulsive forces / molecular volume (P<sub>vdW</sub> &gt; P<sub>ideal</sub>)', 'essentially ideal (within 1%)'], answer: Math.abs(Pv - Pi) / Pi < 0.01 ? 2 : (Pv < Pi ? 0 : 1) }],
        solution: `P<sub>ideal</sub> = nRT/V = ${sf(Pi, 4)} atm. P<sub>vdW</sub> = ${n}(0.08206)(${T})/(${V} − ${sf(n * b, 3)}) − ${a}(${n})²/(${V})² = ${sf(n * R_ * T / (V - n * b), 4)} − ${sf(a * n * n / V / V, 4)} = ${sf(Pv, 4)} atm. ${Math.abs(Pv - Pi) / Pi < 0.01 ? 'Within 1% → ideal.' : Pv < Pi ? 'Lower than ideal → attractions dominate.' : 'Higher than ideal → repulsions dominate.'}` };
    }},
    { id: 'u2l4q2', diff: 1, type: 'mcq', gen: R => {
      const pool = [['He at 1 atm and 273 K', ['N<sub>2</sub> at 1 atm and 273 K', 'He at 10 atm and 273 K', 'N<sub>2</sub> at 10 atm and 150 K', 'He at 1000 atm and 273 K']], ['He at 273 K and 10 atm', ['He at 150 K and 10 atm', 'N<sub>2</sub> at 273 K and 10 atm', 'N<sub>2</sub> at 150 K and 10 atm', 'NH<sub>3</sub> at 273 K and 10 atm']], ['H<sub>2</sub> at 500 K and 0.5 atm', ['H<sub>2</sub> at 100 K and 0.5 atm', 'CO<sub>2</sub> at 500 K and 0.5 atm', 'H<sub>2</sub>O vapour at 500 K and 0.5 atm', 'H<sub>2</sub> at 500 K and 500 atm']]];
      const [c, w] = R.pick(pool);
      return { prompt: 'Which is best described by the ideal gas law?', choices: [c, ...w], answer: 0, solution: 'High T, low P, and weak IMFs (small nonpolar molecules like He, H<sub>2</sub>) favour ideal behaviour.' };
    }},
    { id: 'u2l4q3', diff: 2, type: 'mcq', fixed: true, gen: R => {
      const g = R.pick([['SO2', 1.85], ['NH3', 2.00], ['CO2', 2.05]]); const Vi = R_ * 273.15 / 10;
      const st = R.pick([['the gas behaves ideally', 1], ['its density is less than the ideal-gas prediction', 1], ['its molecules attract each other (attractive forces dominate)', 0], ['its compressibility factor Z is less than 1', 0]]);
      return { prompt: `One mole of {${g[0]}} occupies ${g[1]} L at 0 °C and 10 atm. True or false: ${st[0]}.`, choices: ['True', 'False'], answer: st[1],
        solution: `Ideal V = 0.08206 × 273.15/10 = ${Vi.toFixed(2)} L. Real V (${g[1]} L) is smaller → Z = ${(g[1] / Vi).toFixed(2)} &lt; 1 → attractions dominate, density higher than ideal, not ideal.` };
    }},
    { id: 'u2l4q4', diff: 1, type: 'mcq', src: 'Midterm Q8', prompt: 'A gas at constant temperature is compressed to very high pressure. Which best explains why it deviates from the ideal gas law?', choices: ['The volume occupied by the gas molecules becomes significant.', 'R depends on pressure and decreases as P increases.', 'The molar mass increases as molecules are pushed together.', 'Collisions become inelastic, losing energy each time.', 'Molecules move more slowly as the pressure increases.'], answer: 0,
      solution: 'At very high P the molecules\' own volume is no longer negligible (the b term). T is constant, so speeds don\'t change; R and M are constants.' },
    { id: 'u2l4q5', diff: 2, type: 'mcq', gen: R => {
      const sets = [[['H2O', 'H-bonding'], ['H2S', 'dipole'], ['CH4', 'dispersion'], ['Ne', 'dispersion']], [['C2H5OH', 'H-bonding'], ['CH3OCH3', 'dipole'], ['C3H8', 'dispersion'], ['N2', 'dispersion']], [['HF', 'H-bonding'], ['HCl', 'dipole'], ['F2', 'dispersion'], ['Ar', 'dispersion']], [['C2H4(OH)2', 'H-bonding (two OH)'], ['C2H5OH', 'H-bonding'], ['CS2', 'dispersion'], ['C4H10', 'dispersion']]];
      const s = R.pick(sets);
      return { prompt: 'Which has the strongest intermolecular forces (highest normal boiling point)?', choices: s.map(x => `{${x[0]}}`), answer: 0, solution: `{${s[0][0]}}: ${s[0][1]}. The others: ${s.slice(1).map(x => `{${x[0]}} (${x[1]})`).join(', ')}.` };
    }},
    { id: 'u2l4q6', diff: 2, type: 'mcq', fixed: true, gen: R => {
      const s = R.pick([['If V = 100 L at 273 K, 1 mol {CO2} behaves essentially ideally.', 0, 'P<sub>ideal</sub> = 0.224 atm; vdW gives 0.224 atm.'], ['If V = 1.00 L at 273 K, repulsive forces dominate for 1 mol {CO2}.', 1, 'P<sub>vdW</sub> = 19.8 atm &lt; P<sub>ideal</sub> = 22.4 atm → attractions dominate.'], ['If V = 100 L, 1 mol {CO2} behaves ideally at every T from 273 K to 1000 K.', 0, 'It is already ideal at 273 K, and higher T only makes it more ideal.']]);
      return { prompt: `For {CO2}, a = 3.59 atm·L²/mol², b = 0.0427 L/mol. True or false: ${s[0]}`, choices: ['True', 'False'], answer: s[1], solution: s[2] };
    }},
    { id: 'u2l4q7', diff: 1, type: 'mcq', prompt: 'In the van der Waals equation, the "−an²/V²" term accounts for … and makes the pressure … than ideal.', choices: ['intermolecular attractions; lower', 'molecular volume; higher', 'intermolecular attractions; higher', 'molecular volume; lower', 'elastic collisions; equal'], answer: 0, solution: 'Attractions pull molecules back from the wall, reducing the impact force → lower P. The b term (molecular volume) raises P.' },
  ],
};

/* ---------------- 2.5 Condensed states / manometers ---------------- */
const L5 = {
  id: 'u2l5', title: '2.5 Liquids & manometers',
  outcomes: ['Explain how a liquid column exerts pressure', 'Solve open-end manometer and barometer problems'],
  notes: `
<h2>Liquids</h2>
<p>Liquids are dense, nearly incompressible, and have definite volume but no fixed shape. For gases we think of pressure as molecular kinetic energy (wall impacts); for liquids, the dominant contribution is gravitational — the weight of the liquid above:</p>
${EQ('P<sub>at depth h</sub> = P<sub>surface</sub> + ρ<sub>liquid</sub>gh', [["P<sub>surface</sub>", "pressure pushing on the liquid's top surface (often atmospheric)"], ["ρ<sub>liquid</sub>", "density of the liquid (kg/m<sup>3</sup>)"], ["g", "9.81 m/s<sup>2</sup>"], ["h", "depth below the surface (m); ρgh comes out in Pa"]])}
<h2>Barometers</h2>
<p>An inverted tube of mercury stands h = 760 mm at 1 atm: the column's weight per area balances atmospheric pressure. Mercury is used because it is dense (13.6 g/cm<sup>3</sup>): a water barometer would be 760 mm × 13.6 = 10.3 m tall. Heights scale inversely with density: h<sub>1</sub>ρ<sub>1</sub> = h<sub>2</sub>ρ<sub>2</sub>.</p>
<h2>Open-end manometer</h2>
<p>A U-tube with one arm connected to the gas and the other open to the atmosphere (P<sub>bar</sub>). Equal heights in the same continuous liquid are at equal pressure, so:</p>
${KEY('<b>Liquid higher on the open side</b> → the gas pushes harder: P<sub>gas</sub> = P<sub>bar</sub> + Δh.<br><b>Liquid higher on the gas side</b> → the atmosphere pushes harder: P<sub>gas</sub> = P<sub>bar</sub> − Δh.<br>(Δh in mmHg when the liquid is mercury.)', 'The one rule')}
${box('ex', 'Picture it', `<svg class="diag" viewBox="0 0 420 200"><path class="ln" d="M60 40 v120 a30 30 0 0 0 60 0 v-140"/><path class="ln" d="M80 40 v120 a10 10 0 0 0 20 0 v-140"/>
<rect x="20" y="20" width="70" height="30" rx="6" class="ln"/><text x="30" y="40" class="txt">gas</text><text x="104" y="16" class="txt">open → P<tspan dy="4" font-size="9">bar</tspan></text>
<path d="M60 120 v40 a30 30 0 0 0 60 0 v-80 h-20 v80 a10 10 0 0 1 -20 0 v-40 z" fill="var(--c1)" opacity=".35"/><line x1="130" y1="80" x2="150" y2="80" class="guide"/><line x1="130" y1="120" x2="150" y2="120" class="guide"/><text x="154" y="104" class="txt">Δh</text>
<text x="200" y="80" class="txt">Mercury higher on the open arm:</text><text x="200" y="100" class="txt">P<tspan dy="4" font-size="9">gas</tspan><tspan dy="-4"> = P</tspan><tspan dy="4" font-size="9">bar</tspan><tspan dy="-4"> + Δh</tspan></text></svg>`)}
${EX('Concept check', 'P<sub>bar</sub> = 740 mmHg; the mercury in the open arm is 30 mm higher than in the gas arm. P<sub>gas</sub>?', '770 mmHg (open side higher → add).')}
${CHECK('u2l5q1')}
`,
  questions: [
    { id: 'u2l5q1', diff: 1, type: 'num', gen: R => {
      const Pb = R.int(720, 775), h = R.int(5, 120); const side = R.pick(['open', 'gas']);
      const P = side === 'open' ? Pb + h : Pb - h;
      return { prompt: `An open-end mercury manometer: P<sub>bar</sub> = ${Pb} mmHg. The mercury level in the arm ${side === 'open' ? 'open to the atmosphere' : 'connected to the gas'} is ${h} mm higher than in the other arm. P<sub>gas</sub> (mmHg)?`, answer: P, atol: 0.5, unit: 'mmHg',
        solution: side === 'open' ? `Higher on the open side → the gas pushes harder: ${Pb} + ${h} = <b>${P} mmHg</b>.` : `Higher on the gas side → the atmosphere pushes harder: ${Pb} − ${h} = <b>${P} mmHg</b>.` };
    }},
    { id: 'u2l5q2', diff: 2, type: 'num', gen: R => {
      const liq = R.pick([['water', 1.00], ['glycerol', 1.26], ['ethanol', 0.789], ['oil', 0.88]]); const Pmm = R.int(600, 780);
      return { prompt: `What height (m) of ${liq[0]} (ρ = ${liq[1]} g/cm<sup>3</sup>) would a barometer need at ${Pmm} mmHg? (ρ<sub>Hg</sub> = 13.6 g/cm<sup>3</sup>)`, answer: Pmm * 13.6 / liq[1] / 1000, unit: 'm',
        solution: `h<sub>liq</sub> = h<sub>Hg</sub> × ρ<sub>Hg</sub>/ρ<sub>liq</sub> = ${Pmm} mm × 13.6/${liq[1]} = ${sf(Pmm * 13.6 / liq[1])} mm = <b>${sf(Pmm * 13.6 / liq[1] / 1000)} m</b>` };
    }},
    { id: 'u2l5q3', diff: 2, type: 'num', gen: R => {
      const d = R.int(5, 60);
      const P = 1 + 1025 * 9.81 * d / 101325;
      return { prompt: `What is the absolute pressure (atm) on a diver ${d} m below the surface of seawater (ρ = 1025 kg/m<sup>3</sup>, g = 9.81 m/s<sup>2</sup>, P<sub>surface</sub> = 1.00 atm)?`, answer: P, unit: 'atm',
        solution: `ρgh = 1025 × 9.81 × ${d} = ${sf(1025 * 9.81 * d)} Pa = ${sf(1025 * 9.81 * d / 101325)} atm. Total = <b>${sf(P)} atm</b> (≈ +1 atm per 10 m).` };
    }},
    { id: 'u2l5q4', diff: 1, type: 'mcq', prompt: 'Why are barometers made with mercury rather than water?', choices: ['Mercury is much denser, so the column is a manageable ~0.76 m instead of ~10 m', 'Water evaporates completely in the tube', 'Mercury is more compressible', 'Water does not exert pressure', 'Mercury has a lower vapour pressure than air'], answer: 0, solution: 'h = P/(ρg): 13.6× denser → 13.6× shorter column. (Low vapour pressure helps too, but density is the main reason.)' },
  ],
};

addUnit({ id: 'u2', num: 2, short: 'Unit 2 · States of Matter', title: 'Unit 2: States of Matter (gases)', isNew: false, examSize: 14,
  intro: 'Kinetic theory, ideal gases, Dalton\'s law and real gases. The Dalton\'s-law lesson (2.3) is the hardest in the midterm material and is where Q5 and Q14 went wrong — give it the most time.',
  lessons: [L1, L2, L3, L4, L5] });
})();
