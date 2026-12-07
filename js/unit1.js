/* Unit 1 — Stoichiometry */
'use strict';
(function () {
const M = mm;

/* ---------------- 1.1 ---------------- */
const L1 = {
  id: 'u1l1', title: '1.1 Units, conversions & sig figs',
  outcomes: ['Convert between units of length, mass, volume, energy, pressure and temperature with line calculations', 'Tell a temperature <i>value</i> conversion apart from a temperature <i>difference</i> conversion', 'Count and report significant digits correctly'],
  notes: `
<h2>Line calculations</h2>
<p>Every conversion is "multiply by 1": write the quantity, then chain factors so units cancel diagonally. Write units on <b>every</b> number — it is the cheapest error check you have.</p>
${EQ('14000 km × [[0.621371 mi || 1 km]] × [[1 gal || 28 mi]] × [[3.785 L || 1 gal]] = 1176 L gasoline')}
${KEY(`The course conversion table (given on exams): 1 m = 3.28084 ft = 39.370 in · 1 m<sup>3</sup> = 1000 L = 264.172 US gal · 1 kg = 2.20462 lb<sub>m</sub> · 1 atm = 101325 Pa = 1.01325 bar = 14.6959 psi = 760 mmHg · 1 J = 9.4782×10<sup>−4</sup> Btu = 0.239006 cal · 1 W = 1 J/s = 3.4121 Btu/h.`, 'Conversion table')}
<h3>Formatting conventions</h3>
<ul><li>Space between number and unit (9.8 m/s<sup>2</sup>); no space for % and angle °, but there is one for 30 °C.</li>
<li>Never pluralise SI symbols: 10 kg, 10 mol (not kgs, mols). Kelvin has no degree sign: 10 K.</li>
<li>Avoid ambiguous chains like 9.8 m/s/s; write m/s<sup>2</sup> or m s<sup>−2</sup> or m·s<sup>−2</sup>. "ms<sup>−2</sup>" is wrong — it reads as <i>milliseconds</i><sup>−2</sup>.</li></ul>
${EX('Example 1.1 — EV vs gasoline CO<sub>2</sub>', 'You drive 14000 km/yr in a car that gets 28 mi/gal (US). An EV uses 157 Wh/km. CO<sub>2</sub>: 25 g/kWh (Ontario grid), 2.3 kg/L gasoline. Annual reduction?',
 `Gas car: 14000 km × 0.621371 mi/km ÷ 28 mi/gal × 3.7854 L/gal = 1176 L → × 2.3 kg/L = <b>2705 kg</b>.<br>EV: 14000 km × 0.157 kWh/km = 2198 kWh × 0.025 kg/kWh = <b>55 kg</b>.<br>Reduction ≈ <b>2650 kg CO<sub>2</sub> per year</b>.`)}
<h2>Temperature: values vs. differences</h2>
${EQ('T(°F) = 1.8·T(°C) + 32 &nbsp;&nbsp; T(K) = T(°C) + 273.15 &nbsp;&nbsp; T(°R) = T(°F) + 459.67 = 1.8·T(K)')}
<p>For a <b>change</b> in temperature only the size of the degree matters: ΔT of 1 K = 1 °C = 1.8 °F = 1.8 °R. The +32 and +273.15 offsets cancel in a difference.</p>
${TRAP('A rise of 12 °C is 21.6 °F, <b>not</b> 53.6 °F. Any unit with "per degree" in it (heat capacity, thermal conductivity) uses the <i>difference</i> factor: 1 Btu/(lb·°F) → multiply by 1.8 to get "per K".', 'Classic trap')}
${EX('Example 1.2', 'Waterloo low 15 °C, high 27 °C. (a) In °F? (b) Change in °F?', '(a) 1.8(15)+32 = <b>59 °F</b>; 1.8(27)+32 = <b>80.6 °F</b>. (b) ΔT = 12 °C × 1.8 °F/°C = <b>21.6 °F</b> (check: 80.6 − 59 = 21.6 ✓).')}
${EX('Example 1.3', 'Express 7.20 Btu/(lb<sub>m</sub>·°F) in J g<sup>−1</sup> K<sup>−1</sup>.',
 `7.20 [[Btu || lb<sub>m</sub>·°F]] × [[1 J || 9.4782×10<sup>−4</sup> Btu]] × [[2.20462 lb<sub>m</sub> || 1000 g]] × [[1.8 °F || 1 K]] = <b>30.1 J/(g·K)</b><br>Note the 1.8 °F per K (a temperature <i>difference</i>). Sanity check: 1 Btu/(lb·°F) = 4.187 J/(g·K), the heat capacity of water — and 7.2 × 4.187 = 30.1 ✓`)}
${CHECK('u1l1q2')}
<h2>Significant digits</h2>
<p>Significant digits are the digits known with certainty plus one estimated digit. Leading zeros never count; trailing zeros count only if there's a decimal point.</p>
<table><tr><th>Number</th><th>Sig. digits</th></tr><tr><td>27</td><td>2</td></tr><tr><td>0.0582</td><td>3</td></tr><tr><td>4.36</td><td>3</td></tr><tr><td>400</td><td>ambiguous (1) — write 4.00×10<sup>2</sup> for 3, 4.0×10<sup>2</sup> for 2</td></tr><tr><td>400.</td><td>3</td></tr></table>
<ul><li><b>× and ÷:</b> keep the fewest <i>significant digits</i> of any input.</li><li><b>+ and −:</b> keep the fewest <i>decimal places</i>.</li><li>Keep every digit in your calculator memory through intermediate steps; round once at the end. (Rounding early is a big source of "silly" errors on multi-step problems.)</li></ul>
${CHECK('u1l1q3')}
${EX('Practice 1.2 — wire length (hard)', 'A 16-gauge wire has diameter 0.05082 in. What length (m) is in a 1.00 lb spool of copper wire? ρ<sub>Cu</sub> = 8.92 g/cm<sup>3</sup>, V = πr<sup>2</sup>L.',
 `${steps(['Mass: 1.00 lb × 453.59 g/lb = 453.59 g → V = 453.59/8.92 = 50.85 cm<sup>3</sup>', 'r = 0.05082/2 in × 2.54 cm/in = 0.06454 cm → πr<sup>2</sup> = 0.01309 cm<sup>2</sup>', 'L = V/(πr<sup>2</sup>) = 3886 cm = <b>38.9 m</b>'])}`)}
`,
  questions: [
    { id: 'u1l1q1', diff: 1, type: 'num', gen: R => {
      const kind = R.pick(['F', 'K', 'R', 'CfromF']);
      const c = R.int(-40, 300);
      if (kind === 'F') return { prompt: `Convert ${c} °C to °F.`, answer: 1.8 * c + 32, unit: '°F', atol: 0.15, sig: 4, solution: `T(°F) = 1.8(${c}) + 32 = ${(1.8 * c + 32).toFixed(1)} °F` };
      if (kind === 'K') return { prompt: `Convert ${c} °C to K.`, answer: c + 273.15, unit: 'K', atol: 0.2, sig: 5, solution: `T(K) = ${c} + 273.15 = ${(c + 273.15).toFixed(2)} K` };
      if (kind === 'R') return { prompt: `Convert ${c} °C to degrees Rankine.`, answer: 1.8 * (c + 273.15), unit: '°R', atol: 0.3, sig: 5, solution: `T(K) = ${(c + 273.15).toFixed(2)} K; T(°R) = 1.8 × T(K) = ${(1.8 * (c + 273.15)).toFixed(1)} °R` };
      const f = R.int(-40, 500);
      return { prompt: `Convert ${f} °F to °C.`, answer: (f - 32) / 1.8, unit: '°C', atol: 0.15, sig: 4, solution: `T(°C) = (${f} − 32)/1.8 = ${((f - 32) / 1.8).toFixed(2)} °C` };
    }},
    { id: 'u1l1q2', diff: 2, type: 'num', hint: 'Is this a temperature <i>value</i> or a temperature <i>change</i>? Offsets cancel in changes.', gen: R => {
      const dt = R.int(5, 80); const to = R.pick(['°F', '°R', 'K']);
      const ans = to === 'K' ? dt : dt * 1.8;
      return { prompt: `A reactor's temperature rises by ${dt} °C. What is this temperature <b>change</b> in ${to}?`, answer: ans, unit: to, sig: 4,
        solution: `A difference uses only the degree size: 1 °C = ${to === 'K' ? '1 K' : '1.8 ' + to}. Δ = ${dt} × ${to === 'K' ? 1 : 1.8} = ${sf(ans, 4)} ${to}. (No +32 or +273.15 — offsets cancel in a difference.)` };
    }},
    { id: 'u1l1q3', diff: 1, type: 'mcq', fixed: true, gen: R => {
      const items = [['0.004070', 4], ['27', 2], ['0.0582', 3], ['4.360', 4], ['1.20×10^(5)', 3], ['400.', 3], ['6.022×10^(23)', 4], ['0.10', 2], ['105.0', 4], ['3.0050', 5]];
      const [n, a] = R.pick(items);
      return { prompt: `How many significant digits are in ${n}?`, choices: ['1', '2', '3', '4', '5'], answer: a - 1, solution: 'Leading zeros never count; zeros between digits count; trailing zeros count only when there is a decimal point.' };
    }},
    { id: 'u1l1q4', diff: 2, type: 'num', gen: R => {
      const d = R.sig(0.03, 0.40, 3);
      const ans = d * 453.59 / 16.387;
      return { prompt: `A handbook lists the density of a metal as ${d} lb/in<sup>3</sup>. What is it in g/cm<sup>3</sup>? (1 in = 2.54 cm, 1 kg = 2.20462 lb)`, answer: ans, unit: 'g/cm^3',
        solution: `${d} [[lb || in^3]] × [[453.59 g || 1 lb]] × [[1 in^3 || (2.54 cm)^3]] = ${d} × 453.59 / 16.387 = ${sf(ans)} g/cm<sup>3</sup>. Remember to cube the length factor.` };
    }},
    { id: 'u1l1q5', diff: 2, type: 'num', hint: 'Btu → J, lb → g, and per °F → per K uses the factor 1.8 (a temperature <i>difference</i>).', gen: R => {
      const v = R.sig(0.1, 1.2, 3);
      const ans = v / 9.4782e-4 / 453.59 * 1.8;
      return { prompt: `The heat capacity of a polymer is ${v} Btu/(lb<sub>m</sub>·°F). Express it in J/(g·K).`, answer: ans, unit: 'J/(g·K)',
        solution: `${v} × (1 J / 9.4782×10<sup>−4</sup> Btu) × (1 lb / 453.59 g) × (1.8 °F / 1 K) = ${sf(ans)} J/(g·K). Quick check: 1 Btu/(lb·°F) = 4.187 J/(g·K).` };
    }},
    { id: 'u1l1q6', diff: 3, type: 'num', src: 'Petrucci 1.78', prompt: 'A pycnometer weighs 25.601 g empty, 35.552 g filled with water at 20 °C (ρ = 0.99821 g/mL), and 33.490 g filled with methanol at 20 °C. Density of methanol?', answer: 7.889 / (9.951 / 0.99821), unit: 'g/mL', sig: 4, tol: 0.003,
      solution: 'Volume of the flask from water: (35.552 − 25.601) g / 0.99821 g/mL = 9.969 mL. Methanol mass = 33.490 − 25.601 = 7.889 g. ρ = 7.889/9.969 = <b>0.7914 g/mL</b>.' },
    { id: 'u1l1q7', diff: 3, type: 'num', gen: R => {
      const dia = R.pick([0.05082, 0.04030, 0.03196, 0.06408]), lb = R.pick([0.500, 1.00, 2.00, 5.00]);
      const metal = R.pick([['copper', 8.92], ['aluminum', 2.70], ['silver', 10.49]]);
      const V = lb * 453.59 / metal[1]; const r = dia / 2 * 2.54; const L = V / (Math.PI * r * r) / 100;
      return { prompt: `A wire of diameter ${dia} in is made of ${metal[0]} (ρ = ${metal[1]} g/cm<sup>3</sup>). What length of wire, in metres, is on a ${lb.toFixed(2)} lb spool?`, answer: L, unit: 'm',
        solution: `V = ${lb} × 453.59 g / ${metal[1]} = ${sf(V, 4)} cm<sup>3</sup>; r = ${dia}/2 in × 2.54 = ${sf(r, 4)} cm; L = V/(πr<sup>2</sup>) = ${sf(L * 100, 4)} cm = <b>${sf(L)} m</b>.` };
    }},
    { id: 'u1l1q8', diff: 3, type: 'num', gen: R => {
      const g = R.sig(1.0, 1.6, 2), tons = R.pick([1.0e5, 1.5e5, 2.0e5, 5.0e4]);
      const V = tons * 2000 * 453.59 / g / 1.025 / 1000; // L -> m3
      return { prompt: `Magnesium occurs in seawater at ${g} g Mg per kg seawater. What volume of seawater (m<sup>3</sup>) must be processed to produce ${sf(tons, 2)} tons of Mg? (1 ton = 2000 lb; seawater ρ = 1.025 g/mL)`, answer: V, unit: 'm^3',
        solution: `Mg mass = ${sf(tons, 2)} × 2000 lb × 453.59 g/lb = ${sf(tons * 2000 * 453.59)} g → seawater mass = that / ${g} g/kg = ${sf(tons * 2000 * 453.59 / g)} kg → volume = mass/1.025 kg/L = ${sf(V * 1000)} L = <b>${sf(V)} m<sup>3</sup></b>.` };
    }},
    { id: 'u1l1q9', diff: 2, type: 'num', gen: R => {
      const km = R.pick([12000, 14000, 16000, 20000]), mpg = R.int(22, 40), wh = R.int(140, 210);
      const gas = km * 0.621371 / mpg * 3.78541 * 2.3, ev = km * wh / 1000 * 0.025;
      return { prompt: `You drive ${km} km/yr. Your gas car gets ${mpg} mi/US gal; an EV uses ${wh} Wh/km. CO<sub>2</sub> factors: 2.3 kg/L gasoline, 25 g/kWh electricity. Annual CO<sub>2</sub> reduction (kg) from switching?`, answer: gas - ev, unit: 'kg',
        solution: `Gas: ${km} × 0.621371 / ${mpg} × 3.7854 L/gal × 2.3 = ${sf(gas)} kg. EV: ${km} × ${wh / 1000} kWh × 0.025 kg/kWh = ${sf(ev)} kg. Reduction = <b>${sf(gas - ev)} kg</b>.` };
    }},
    { id: 'u1l1q10', diff: 2, type: 'num', src: 'Tutorial 1 P1', hint: 'mW → W → Btu/h; "per cm" → "per ft" multiplies by 30.48; "per K" → "per °F" divides by 1.8 (a temperature <i>difference</i>).', gen: R => {
      const g = R.pick([['helium at 100 K', 0.730], ['hydrogen at 300 K', 1.82], ['nitrogen at 300 K', 0.260], ['argon at 300 K', 0.177], ['water vapour at 400 K', 0.261], ['carbon dioxide at 300 K', 0.168]]);
      const v = R.rand() < 0.5 ? g[1] : +(g[1] * R.num(0.85, 1.15, 2)).toPrecision(3);
      const ans = v / 1000 * 3.4121 * 30.48 / 1.8;
      return { prompt: `The thermal conductivity of ${g[0]} is ${v.toPrecision(3)} mW·cm<sup>−1</sup>·K<sup>−1</sup>. Express it in Btu·h<sup>−1</sup>·ft<sup>−1</sup>·°F<sup>−1</sup>. (1 W = 3.4121 Btu/h; 1 ft = 30.48 cm)`, answer: ans, unit: 'Btu/(h·ft·°F)',
        solution: `${v.toPrecision(3)} [[mW || cm·K]] × [[1 W || 1000 mW]] × [[3.4121 Btu/h || 1 W]] × [[30.48 cm || 1 ft]] × [[1 K || 1.8 °F]] = <b>${sf(ans)} Btu/(h·ft·°F)</b>. A 1 K <i>change</i> equals a 1.8 °F change, so "per K" → "per °F" just divides by 1.8 (no +32 or +273 offset for a difference).` };
    }},
    { id: 'u1l1q11', diff: 2, type: 'multi', src: 'Tutorial 1 P3', gen: R => {
      const P = R.pick([10, 15, 20, 25, 30, 40]), eff = R.pick([12, 15, 18, 20, 22]), h = R.pick([4, 5, 5.5, 6, 6.5]), use = R.int(1800, 3500);
      const A = P / (eff / 100), E = P * h * 365, N = Math.floor(E / use);
      return { prompt: `A village installs a ${P} kW solar-panel system. Its PV cells are ${eff}% efficient, where efficiency (%) = [(panel power in kW ÷ area in m²) ÷ (1 kW/m²)] × 100%. The panels get ${h} h of full sunlight per day, and one household uses ${use} kWh per year. Assume the system runs at full capacity in sunlight with no losses.`, parts: [
        { label: '(a)', prompt: 'total panel area', type: 'num', unit: 'm²', answer: A },
        { label: '(b)', prompt: 'number of households that can be fully powered', type: 'num', answer: N, tol: 0, atol: 0.01 }],
        solution: `(a) ${eff / 100} = (${P}/A) ÷ 1 → A = ${P}/${eff / 100} = <b>${sf(A)} m²</b>. (b) Energy per year = ${P} kW × ${h} h/day × 365 day = ${sf(E, 5)} kWh. ${sf(E, 5)} ÷ ${use} = ${(E / use).toFixed(2)} → <b>${N} households</b> (round <i>down</i>: a partly powered household doesn't count).` };
    }},
    { id: 'u1l1q12', diff: 3, type: 'num', src: 'Tutorial 1 P6', hint: 'Chain grains → g → troy oz → USD → CAD. Then compare cost per Timbit: buy the cheaper pack first, and spend the leftover on the other.', gen: R => {
      const gr = R.sig(8, 20, 3), price = R.int(3000, 3600), fx = R.pick([1.32, 1.35, 1.37, 1.39]), c10 = R.pick([3.49, 3.72, 3.99]), c20 = R.pick([5.79, 5.98, 6.49]);
      const cad = Math.round(gr / 15.43 / 31.1 * price * fx * 100) / 100;
      const a = Math.floor(cad / c20 + 1e-9), left = Math.round((cad - a * c20) * 100) / 100, b = Math.floor(left / c10 + 1e-9), N = 20 * a + 10 * b;
      return { prompt: `You inherit a gold nugget weighing ${gr} grains. Gold sells for $${price} USD per troy ounce; 1 USD = ${fx} CAD; 31.1 g = 1 troy oz; 1 g = 15.43 grains. Timbits cost ${c10.toFixed(2)} CAD per 10-pack or ${c20.toFixed(2)} CAD per 20-pack (tax included). What is the greatest number of Timbits you can buy?`, answer: N, tol: 0, atol: 0.5,
        solution: `${gr} grains × [[1 g || 15.43 grains]] × [[1 troy oz || 31.1 g]] × [[$${price} || troy oz]] × [[${fx} CAD || $1]] = ${cad.toFixed(2)} CAD. Per Timbit: 20-pack ${(c20 / 20 * 100).toFixed(1)}¢, 10-pack ${(c10 / 10 * 100).toFixed(1)}¢ → buy 20-packs first: ${a} × ${c20.toFixed(2)} = ${(a * c20).toFixed(2)} CAD, leaving ${left.toFixed(2)} CAD → ${b} ten-pack${b === 1 ? '' : 's'}. Total = 20(${a}) + 10(${b}) = <b>${N} Timbits</b>.` };
    }},
  ],
};

/* ---------------- 1.2 ---------------- */
const ISO = [
  // el, Z, [A_major, abundance%], A_minor, periodic mass
  ['Cu', 29, 63, 69.2, 65, 63.546], ['Cl', 17, 35, 75.8, 37, 35.45], ['Br', 35, 79, 50.7, 81, 79.904], ['Ga', 31, 69, 60.1, 71, 69.723],
  ['B', 5, 11, 80.1, 10, 10.81], ['Li', 3, 7, 92.4, 6, 6.941], ['K', 19, 39, 93.3, 41, 39.098], ['Ag', 47, 107, 51.8, 109, 107.868], ['Ni', 28, 58, 68.1, 60, 58.693],
];
const L2 = {
  id: 'u1l2', title: '1.2 Atoms, isotopes & formulas',
  outcomes: ['Count protons, neutrons and electrons in atoms and ions', 'Use average atomic mass to find isotope abundances', 'Distinguish empirical and molecular formulas'],
  notes: `
<h2>Classifying matter</h2>
<ul><li><b>Pure substance</b> — cannot be separated by physical processes (filtering, distilling, evaporating, magnets). Element (can't be decomposed chemically) or compound (can).</li>
<li><b>Mixture</b> — can be separated physically. <b>Homogeneous</b> (uniform: salt water, air, filtered coffee) or <b>heterogeneous</b> (oil on water).</li></ul>
${TIP('Distilled-water ice cubes in distilled water: one substance, two phases → still a <b>pure substance</b>. "A piece of metal": could be an element or an alloy → cannot say.')}
<h2>The atom</h2>
<p>A dense nucleus of positive <b>protons</b> and neutral <b>neutrons</b>, surrounded by negative <b>electrons</b>. Atomic number Z = number of protons (defines the element). Mass number A = protons + neutrons. Isotopes have the same Z, different numbers of neutrons.</p>
${EQ('neutrons = A − Z &nbsp;&nbsp;&nbsp; electrons = Z − (charge)', [["A", "mass number = protons + neutrons " + NB("not the Arrhenius A")], ["Z", "atomic number = number of protons"], ["charge", "the ion's charge with sign (+2 for Ra<sup>2+</sup>, −1 for Cl<sup>−</sup>)"]])}
<p>For <sup>228</sup>Ra<sup>2+</sup>: Z = 88 → 88 protons, 140 neutrons, 86 electrons (it lost two).</p>
<h2>Average atomic mass</h2>
<p>The periodic-table mass is the abundance-weighted mean of the isotopes. In this course take each isotope's mass ≈ its mass number.</p>
${EQ('M̄ = x<sub>1</sub>·m<sub>isotope 1</sub> + (1 − x<sub>1</sub>)·m<sub>isotope 2</sub>', [["M̄", "average atomic mass (g/mol), the periodic-table value"], ["x<sub>1</sub>", "fractional abundance of isotope 1 (0 to 1); isotope 2 has 1 − x<sub>1</sub>"], ["m<sub>isotope</sub>", "mass of that isotope ≈ its mass number A " + NB("m is a mass here, not molality")]])}
${EX('Example 1.4 — copper', 'Cu has isotopes with 34 and 36 neutrons. Using M̄ = 63.546, find the abundance of the 34-neutron isotope.', 'Z = 29 → masses 63 and 65. 63x + 65(1−x) = 63.546 → 2x = 1.454 → x = <b>72.7%</b>.')}
${TRAP('Midterm Q1 asked for the <i>less abundant</i> isotope of Ni. Ni has Z = 28, so <b>28 electrons</b> no matter the isotope. The more abundant one has 30 n (mass 58). The average mass 58.69 &gt; 58, so the other isotope must be <i>heavier</i> → 32 neutrons. Use the periodic-table mass to decide heavier/lighter.', 'Isotope reasoning')}
${CHECK('u1l2q3')}
<h2>Bonding (brief)</h2>
<p>Electronegativity increases up and to the right (F highest). Large electronegativity difference → electron transfer → <b>ionic</b> bond (metal + non-metal). Small difference → shared electrons → <b>covalent</b> bond.</p>
<h2>Empirical vs molecular formula</h2>
<p>The <b>molecular</b> formula gives the actual atoms in a molecule; the <b>empirical</b> formula is the smallest whole-number ratio. Glucose C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> → CH<sub>2</sub>O.</p>
${EQ('molecular formula = n × (empirical) , &nbsp; n = [[M<sub>molecular</sub> || M<sub>empirical</sub>]]', [["n", "a whole-number multiplier (1, 2, 3, …) " + NB("not moles")], ["M<sub>molecular</sub>", "molar mass of the actual compound (g/mol), given in the problem"], ["M<sub>empirical</sub>", "mass of one empirical formula unit (g/mol)"]])}
${EX('Example 1.5', 'Empirical formula CH<sub>2</sub>O, M = 150.13 g/mol. Molecular formula?', 'M(CH<sub>2</sub>O) = 30.03 → n = 150.13/30.03 = 5 → <b>C<sub>5</sub>H<sub>10</sub>O<sub>5</sub></b>.')}
${TIP('True/False traps: the <i>mass</i> ratio of C:H:O in C<sub>3</sub>H<sub>4</sub>O is <b>not</b> 3:4:1 — that is the atom ratio. Masses differ per element.')}
`,
  questions: [
    { id: 'u1l2q1', diff: 1, type: 'multi', gen: R => {
      const pool = [['Pd', 46, 108], ['Ra', 88, 228], ['Fe', 26, 56], ['S', 16, 34], ['Br', 35, 81], ['Ca', 20, 40], ['O', 8, 18], ['Ag', 47, 109], ['Cl', 17, 37], ['Al', 13, 27]];
      const [el, z, a] = R.pick(pool); const ch = R.pick([0, 0, 1, 2, 3, -1, -2]);
      const cs = ch === 0 ? '' : (Math.abs(ch) > 1 ? Math.abs(ch) : '') + (ch > 0 ? '+' : '−');
      return { prompt: `For <sup>${a}</sup>${el}${cs ? '<sup>' + cs + '</sup>' : ''} (Z = ${z}):`, parts: [
        { label: '(a)', prompt: 'protons', type: 'num', answer: z, atol: 0 }, { label: '(b)', prompt: 'neutrons', type: 'num', answer: a - z, atol: 0 }, { label: '(c)', prompt: 'electrons', type: 'num', answer: z - ch, atol: 0 }],
        solution: `Protons = Z = ${z}; neutrons = A − Z = ${a - z}; electrons = Z − charge = ${z} − (${ch}) = ${z - ch}.` };
    }},
    { id: 'u1l2q2', diff: 2, type: 'num', gen: R => {
      const [el, z, A1, ab, A2, Mbar] = R.pick(ISO);
      const x = (Mbar - A2) / (A1 - A2);
      return { prompt: `${el} (Z = ${z}) has two stable isotopes with ${A1 - z} and ${A2 - z} neutrons. Using the periodic-table mass ${Mbar} u (take isotope masses ≈ mass numbers), what percentage of ${el} atoms have ${A1 - z} neutrons?`, answer: x * 100, unit: '%', tol: 0.03,
        solution: `Masses ≈ ${A1} and ${A2}. ${A1}x + ${A2}(1 − x) = ${Mbar} → x = (${Mbar} − ${A2})/(${A1} − ${A2}) = ${sf(x)} → <b>${sf(x * 100)}%</b>.` };
    }},
    { id: 'u1l2q3', diff: 2, type: 'mcq', src: 'like Midterm Q1', gen: R => {
      const [el, z, A1, ab, A2] = R.pick(ISO);
      const n1 = A1 - z, n2 = A2 - z;
      const ch = [`${z} electrons and ${n2} neutrons`, `${z} electrons and ${n1} neutrons`, `${n1} electrons and ${n2} neutrons`, `${z} electrons and ${A2} neutrons`, `${z} electrons and ${2 * n1 - n2} neutrons`];
      return { prompt: `${el} has two common isotopes. The more abundant isotope has ${n1} neutrons and makes up ${ab}% of atoms; the other makes up ${(100 - ab).toFixed(1)}%. How many electrons and neutrons does the <b>less</b> abundant (neutral) isotope have? (Use the periodic table.)`, choices: ch, answer: 0,
        solution: `Z(${el}) = ${z} → ${z} electrons in any neutral isotope. More abundant mass = ${z} + ${n1} = ${A1}. Periodic mass ${AM[el]} is ${AM[el] > A1 ? 'greater' : 'less'} than ${A1}, so the minor isotope is ${AM[el] > A1 ? 'heavier' : 'lighter'}: mass ${A2} → ${n2} neutrons.` };
    }},
    { id: 'u1l2q4', diff: 1, type: 'mcq', prompt: 'Which compound has a different empirical formula from the others?', choices: ['Sorbitol, {C6H14O6}', 'Glucose, {C6H12O6}', 'Formaldehyde, {CH2O}', 'Ribose, {C5H10O5}', 'Acetic acid, {C2H4O2}'], answer: 0, solution: 'All the others reduce to {CH2O}. Sorbitol reduces to {C3H7O3}.' },
    { id: 'u1l2q5', diff: 1, type: 'mcq', gen: R => {
      const pool = [['C3H4O', 2], ['CH2O', 5], ['CH', 6], ['C2H5', 2], ['CH2', 4], ['C4H5', 2], ['NO2', 2], ['BH3', 2], ['C2H3O', 4], ['HgCl', 2]];
      const [ef, n] = R.pick(pool); const Me = M(ef);
      const a = atoms(ef); const mult = k => Object.entries(a).map(([e, c]) => e + (c * k === 1 ? '' : c * k)).join('');
      const ch = [mult(n), mult(n + 1), mult(Math.max(1, n - 1) === n ? n + 2 : n - 1), mult(2 * n), ef].filter((v, i, s) => s.indexOf(v) === i).map(f => `{${f}}`);
      while (ch.length < 4) ch.push(`{${mult(3 * n + ch.length)}}`);
      return { prompt: `A compound has empirical formula {${ef}} and molar mass ${(Me * n).toFixed(2)} g/mol. Its molecular formula is:`, choices: ch, answer: 0,
        solution: `M({${ef}}) = ${Me.toFixed(2)} g/mol. n = ${(Me * n).toFixed(2)}/${Me.toFixed(2)} = ${n} → {${mult(n)}}.` };
    }},
    { id: 'u1l2q6', diff: 2, type: 'mcq', src: 'Petrucci 3.40', prompt: 'An element X forms the compound {XOCl2}, which is 59.6% Cl by mass. X is:', choices: ['S', 'C', 'Se', 'P', 'Si'], answer: 0,
      solution: 'M(compound) = 2(35.45)/0.596 = 119.0 g/mol. X = 119.0 − 70.90 − 16.00 = 32.1 g/mol → <b>sulfur</b> ({SOCl2}, thionyl chloride).' },
    { id: 'u1l2q7', diff: 1, type: 'mcq', fixed: true, gen: R => {
      const it = R.pick([['ice cubes made of distilled water floating in distilled water', 2, 'One chemical substance (H<sub>2</sub>O) in two phases is still a pure substance.'], ['oil floating on water', 0, 'Two visibly distinct regions → heterogeneous mixture.'], ['air (filtered, dry)', 1, 'Uniform mixture of N<sub>2</sub>, O<sub>2</sub>, Ar … → homogeneous mixture.'], ['distilled water', 2, 'A single compound → pure substance.'], ['a piece of metal', 3, 'It could be a pure element or an alloy (a homogeneous mixture) — not enough information.'], ['salt water', 1, 'Dissolved salt is uniformly distributed → homogeneous mixture (separable by evaporation).']]);
      return { prompt: `Classify: <b>${it[0]}</b>`, choices: ['heterogeneous mixture', 'homogeneous mixture', 'pure substance', 'cannot say'], answer: it[1], solution: it[2] };
    }},
    { id: 'u1l2q8', diff: 3, type: 'multi', src: 'Petrucci 2.85 style', gen: R => {
      const sets = [[['Ag', 5], ['Cu', 4], ['Zn', 1]], [['Bi', 10], ['Pb', 6], ['Sn', 5]], [['Sn', 3], ['Pb', 2], ['Ag', 1]], [['Cu', 7], ['Zn', 3], ['Ni', 1]]];
      const s = R.pick(sets); const tot = R.pick([500, 1000, 250]);
      const unit = s.reduce((a, [e, n]) => a + n * AM[e], 0);
      return { prompt: `An alloy must have the <i>atom</i> ratio ${s.map(x => x[1]).join(' : ')} of ${s.map(x => x[0]).join(' : ')}. What mass (g) of each metal is needed for ${tot} g of alloy?`,
        parts: s.map(([e, n], i) => ({ label: `(${'abc'[i]})`, prompt: `mass of ${e}`, type: 'num', unit: 'g', answer: tot * n * AM[e] / unit })),
        solution: `Mass of one "formula unit" = ${s.map(([e, n]) => `${n}(${AM[e]})`).join(' + ')} = ${unit.toFixed(2)} g. Each metal's share = n·M/${unit.toFixed(2)} × ${tot} g: ${s.map(([e, n]) => `${e} ${sf(tot * n * AM[e] / unit)} g`).join(', ')}.` };
    }},
    { id: 'u1l2q9', diff: 2, type: 'multi', src: 'Tutorial 1 P5', gen: R => {
      const c = R.pick([['sorbic acid', 'C3H4O', 2], ['glucose', 'CH2O', 6], ['benzene', 'CH', 6], ['butane', 'C2H5', 2], ['caffeine', 'C4H5N2O', 2], ['nicotine', 'C5H7N', 2], ['styrene', 'CH', 8], ['ethyl acetate', 'C2H4O', 2], ['fructose', 'CH2O', 6]]);
      const [name, ef, n] = c; const ea = atoms(ef);
      const mult = k => Object.entries(ea).map(([e, v]) => e + (v * k > 1 ? v * k : '')).join('');
      const mf = mult(n); const Mm = M(mf); const tot = Object.values(ea).reduce((s, v) => s + v, 0) * n;
      const ks = [...new Set([n, n - 1, n + 1, 2 * n, n + 2].filter(k => k >= 1))].slice(0, 4);
      const st = R.pick([
        [`The mass ratio of the elements in ${name} is ${Object.values(ea).join(' : ')} (same order as the empirical formula).`, 1, 'False — that is the <i>atom</i> ratio. Each element has a different atomic mass, so the mass ratio is different.'],
        [`A compound with formula {${mult(n + 1)}} has the same empirical formula as ${name}.`, 0, `True — dividing {${mult(n + 1)}} by ${n + 1} gives {${ef}}.`],
        [`${name[0].toUpperCase() + name.slice(1)} and {${Object.entries(ea).map(([e, v]) => e + (e === 'H' ? v * n + 2 : v * n > 1 ? v * n : '')).join('')}} have the same empirical formula.`, 1, 'False — the extra H changes the ratio, so it no longer reduces to the same empirical formula.']]);
      return { prompt: `${name[0].toUpperCase() + name.slice(1)} has empirical formula {${ef}} and a molar mass of ${Mm.toFixed(2)} g/mol.`, parts: [
        { label: '(a)', prompt: 'Molecular formula?', type: 'mcq', choices: ks.map(k => `{${mult(k)}}`), answer: 0 },
        { label: '(b)', prompt: 'total number of atoms in one molecule', type: 'num', answer: tot, tol: 0, atol: 0.01 },
        { label: '(c)', prompt: `True or false: ${st[0]}`, type: 'mcq', fixed: true, choices: ['True', 'False'], answer: st[1] }],
        solution: `(a) M({${ef}}) = ${M(ef).toFixed(2)} g/mol → n = ${Mm.toFixed(2)}/${M(ef).toFixed(2)} = ${n} → <b>{${mf}}</b>. (b) ${tot} atoms. (c) ${st[2]}` };
    }},
  ],
};

/* ---------------- 1.3 ---------------- */
const RXNS = [ // balanced reactions [coef, formula] lists for mass-mass stoich
  { r: [[2, 'Fe'], [3, 'Cl2']], p: [[2, 'FeCl3']], txt: '2 Fe + 3 {Cl2} → 2 {FeCl3}' },
  { r: [[6, 'Cl2'], [1, 'P4']], p: [[4, 'PCl3']], txt: '6 {Cl2} + {P4} → 4 {PCl3}' },
  { r: [[2, 'KClO3']], p: [[2, 'KCl'], [3, 'O2']], txt: '2 {KClO3} → 2 KCl + 3 {O2}' },
  { r: [[1, 'CaH2'], [2, 'H2O']], p: [[1, 'Ca(OH)2'], [2, 'H2']], txt: '{CaH2} + 2 {H2O} → {Ca(OH)2} + 2 {H2}' },
  { r: [[1, 'C3H8'], [5, 'O2']], p: [[3, 'CO2'], [4, 'H2O']], txt: '{C3H8} + 5 {O2} → 3 {CO2} + 4 {H2O}' },
  { r: [[4, 'NH3'], [5, 'O2']], p: [[4, 'NO'], [6, 'H2O']], txt: '4 {NH3} + 5 {O2} → 4 NO + 6 {H2O}' },
  { r: [[2, 'LiOH'], [1, 'CO2']], p: [[1, 'Li2CO3'], [1, 'H2O']], txt: '2 LiOH + {CO2} → {Li2CO3} + {H2O}' },
  { r: [[1, 'Fe2O3'], [3, 'CO']], p: [[2, 'Fe'], [3, 'CO2']], txt: '{Fe2O3} + 3 CO → 2 Fe + 3 {CO2}' },
  { r: [[2, 'Al'], [3, 'Cl2']], p: [[2, 'AlCl3']], txt: '2 Al + 3 {Cl2} → 2 {AlCl3}' },
  { r: [[2, 'NH3'], [3, 'CuO']], p: [[1, 'N2'], [3, 'Cu'], [3, 'H2O']], txt: '2 {NH3} + 3 CuO → {N2} + 3 Cu + 3 {H2O}' },
  { r: [[2, 'NH4Cl'], [1, 'Ca(OH)2']], p: [[1, 'CaCl2'], [2, 'NH3'], [2, 'H2O']], txt: '2 {NH4Cl} + {Ca(OH)2} → {CaCl2} + 2 {NH3} + 2 {H2O}' },
  { r: [[1, 'Mg2SiO4'], [2, 'CO2']], p: [[1, 'SiO2'], [2, 'MgCO3']], txt: '{Mg2SiO4} + 2 {CO2} → {SiO2} + 2 {MgCO3}' },
];
const L3 = {
  id: 'u1l3', title: '1.3 Reactions & the mole',
  outcomes: ['Balance chemical equations by atom conservation', 'Convert between mass, moles and number of particles', 'Use mole ratios — including across sequential reactions'],
  notes: `
<h2>Balancing</h2>
<p>A reaction rearranges atoms; atoms are conserved, so each element must have the same count on both sides. Adjust <b>coefficients</b>, never subscripts.</p>
${steps(['Balance the element that appears in the fewest species first (often metals, then C, then H).', 'Balance O (or whatever appears as a free element) last — fractional coefficients like 7/2 {O2} are fine while working.', 'Clear fractions by multiplying through.'])}
${EX('Example 1.6', 'Balance (a) {FeS} + {O2} → {Fe2O3} + {SO2} (b) {Na2CO3} + {Mg(NO3)2} → {MgCO3} + {NaNO3}', '(a) Fe: 2 FeS → {Fe2O3} + 2 {SO2}; O on right = 3 + 4 = 7 → 7/2 {O2}; ×2: <b>4 FeS + 7 {O2} → 2 {Fe2O3} + 4 {SO2}</b>.<br>(b) Treat {NO3} and {CO3} as units: <b>{Na2CO3} + {Mg(NO3)2} → {MgCO3} + 2 {NaNO3}</b>.')}
<h2>Sequential vs simultaneous reactions</h2>
<p><b>Sequential</b>: the product of one step feeds the next (A + B → C + D, then C + E → F). You may add them to get an overall equation — but only after scaling so the intermediate cancels.</p>
<p><b>Simultaneous</b>: independent reactions running side by side (methane and ethane both burning). Adding them assumes they occur in a fixed ratio — which is generally <b>not</b> true, so keep them separate and use one unknown per reaction.</p>
${TRAP('Midterm Q2: 2A + B → 2C then C + 3D → E with 4.0 mol A, 3.0 mol B, 15.0 mol D. You used B (3 mol) → 6 mol C → 5 mol E. But A is limiting in step 1: 4.0/2 = 2.0 vs 3.0/1 = 3.0 → only <b>4.0 mol C</b>. Step 2: C allows 4.0 mol E, D allows 15/3 = 5.0 → <b>4.0 mol E</b>. <b>Check the limiting reactant at every step.</b>', 'Limiting reactant in each step')}
${CHECK('u1l5q3')}
<h2>The mole</h2>
<p>1 mol = the amount of substance with as many entities as there are atoms in exactly 12 g of <sup>12</sup>C = N<sub>A</sub> = 6.022×10<sup>23</sup> entities. The periodic-table mass in u is numerically the molar mass in g/mol.</p>
${EQ('n = [[m || M]] &nbsp;&nbsp;&nbsp; N = n·N<sub>A</sub>', [["n", "amount (mol)"], ["m", "mass (g) " + NB("not molality m")], ["M", "molar mass (g/mol) " + NB("not molarity M (mol/L)")], ["N", "number of particles (atoms, molecules, ions)"], ["N<sub>A</sub>", "Avogadro's number, 6.022×10<sup>23</sup> mol<sup>−1</sup>"]])}
${TRAP('Diatomic elements: {H2}, {N2}, {O2}, {F2}, {Cl2}, {Br2}, {I2}. M({O2}) = 32.00, not 16; M({Cl2}) = 70.90, not 35.45. Midterm Q7 and Q10 were both lost to this.', 'Diatomics')}
${EX('Example 1.8 — bee sting', 'A bee releases 1.0 µg of isopentyl acetate {C7H14O2}. (a) Molar mass? (b) Molecules? (c) C atoms?', `(a) 7(12.011) + 14(1.008) + 2(15.999) = <b>130.19 g/mol</b><br>(b) 1.0×10<sup>−6</sup> g / 130.19 = 7.68×10<sup>−9</sup> mol × 6.022×10<sup>23</sup> = <b>4.6×10<sup>15</sup> molecules</b><br>(c) × 7 C per molecule = <b>3.2×10<sup>16</sup> C atoms</b>`)}
<h2>Stoichiometric calculations</h2>
<p>Mass A → mol A → (mole ratio) → mol B → mass B. The ratio comes only from the <b>balanced</b> equation.</p>
${EQ('m<sub>B</sub> = [[m<sub>A</sub> || M<sub>A</sub>]] × [[ν<sub>B</sub> || ν<sub>A</sub>]] × M<sub>B</sub>', [["m<sub>A</sub>, m<sub>B</sub>", "masses (g) of the known substance A and the wanted substance B"], ["M<sub>A</sub>, M<sub>B</sub>", "their molar masses (g/mol)"], ["ν<sub>A</sub>, ν<sub>B</sub>", "their coefficients in the <b>balanced</b> equation"]])}
${EX('Concept 1.5 — two-step', 'How many mol {NaClO3} make 6.00 mol {SO2}? 2 {NaClO3} → 2 NaCl + 3 {O2}; S + {O2} → {SO2}', '6.00 mol {SO2} needs 6.00 mol {O2} → × (2/3) = <b>4.00 mol {NaClO3}</b>.')}
${EX('Example 1.10 — carbon capture', '{Mg2SiO4} + {CO2} → {SiO2} + {MgCO3} (unbalanced). (a) Mass {CO2} stored per tonne {Mg2SiO4}? (b) {MgCO3} formed? (c) Canada emits 17.7 t {CO2}/person/yr × 40 million people. Tonnes of {Mg2SiO4} needed?',
 `Balance: {Mg2SiO4} + 2 {CO2} → {SiO2} + 2 {MgCO3}.<br>(a) 10<sup>6</sup> g / 140.69 = 7108 mol → 14216 mol {CO2} × 44.01 = <b>6.26×10<sup>5</sup> g</b><br>(b) 14216 × 84.31 = <b>1.20×10<sup>6</sup> g</b><br>(c) 17.7 × 4.0×10<sup>7</sup> = 7.08×10<sup>8</sup> t {CO2} ÷ 0.626 t {CO2}/t = <b>1.13×10<sup>9</sup> t</b>`)}
`,
  questions: [
    { id: 'u1l3q1', diff: 1, type: 'mcq', gen: R => {
      const pool = [['{FeS} + {O2} → {Fe2O3} + {SO2}', '{O2}', 7, [4, 7, 2, 4]], ['{C2H6} + {O2} → {CO2} + {H2O}', '{O2}', 7, [2, 7, 4, 6]], ['{N2O5} → {NO2} + {O2}', '{NO2}', 4, [2, 4, 1]], ['{C4H10} + {O2} → {CO2} + {H2O}', '{O2}', 13, [2, 13, 8, 10]], ['{Fe3O4} + HCl + {Cl2} → {FeCl3} + {H2O} + {O2}', 'HCl', 8, [2, 8, 2, 6, 4, 1]], ['{C6H5CH2SSCH2C6H5} + {O2} → {CO2} + {SO2} + {H2O}', '{O2}', 21, [1, 21, 14, 2, 7]]];
      const [eq, sp, c, all] = R.pick(pool);
      const wrong = [c + 1, c - 1, c * 2, Math.ceil(c / 2), c + 3].filter(v => v > 0 && v !== c);
      return { prompt: `Balance with the smallest whole numbers: ${eq}. What is the coefficient of ${sp}?`, choices: [String(c), ...[...new Set(wrong)].slice(0, 4).map(String)], answer: 0, solution: `Balanced coefficients (in order): ${all.join(', ')}.` };
    }},
    { id: 'u1l3q2', diff: 1, type: 'multi', gen: R => {
      const f = R.pick(['C7H14O2', 'C6H12O6', 'CH3C6H2(NO2)3', 'Zn', 'C12H22O11', 'Ca(H2PO4)2', 'Cu2(OH)2CO3']);
      const m = R.sig(0.5, 500, 3); const Mf = M(f); const n = m / Mf; const a = atoms(f); const el = Object.keys(a)[0];
      return { prompt: `For a ${m} g sample of {${f}}:`, parts: [
        { label: '(a)', prompt: 'molar mass', type: 'num', unit: 'g/mol', answer: Mf, tol: 0.005, sig: 5 },
        { label: '(b)', prompt: 'number of formula units', type: 'num', answer: n * NA },
        { label: '(c)', prompt: `number of ${el} atoms`, type: 'num', answer: n * NA * a[el] }],
        solution: `M = ${Object.entries(a).map(([e, c]) => `${c}(${AM[e]})`).join(' + ')} = ${Mf.toFixed(2)} g/mol. n = ${m}/${Mf.toFixed(2)} = ${sf(n, 4)} mol → ×N<sub>A</sub> = ${sf(n * NA)} units → ×${a[el]} = ${sf(n * NA * a[el])} ${el} atoms.` };
    }},
    { id: 'u1l3q3', diff: 2, type: 'num', gen: R => {
      const rx = R.pick(RXNS); const all = [...rx.r, ...rx.p];
      const [ci, fi] = R.pick(rx.r); let target = R.pick(all.filter(s => s[1] !== fi));
      const m = R.sig(5, 600, 3); const n = m / M(fi); const ans = n * target[0] / ci * M(target[1]);
      return { prompt: `For ${rx.txt}: what mass of {${target[1]}} is ${rx.p.some(p => p[1] === target[1]) ? 'produced' : 'consumed'} when ${m} g of {${fi}} reacts completely (other reactants in excess)?`, answer: ans, unit: 'g',
        solution: `${m} g ÷ ${M(fi).toFixed(2)} g/mol = ${sf(n, 4)} mol {${fi}} × (${target[0]}/${ci}) = ${sf(n * target[0] / ci, 4)} mol {${target[1]}} × ${M(target[1]).toFixed(2)} g/mol = <b>${sf(ans)} g</b>` };
    }},
    { id: 'u1l3q4', diff: 2, type: 'num', gen: R => {
      const n = R.sig(1.5, 12, 3);
      return { prompt: `How many moles of {NaClO3} are needed to produce ${n} mol {SO2} by this two-step process?${RXLIST([['Step 1', '2 {NaClO3} → 2 NaCl + 3 {O2}'], ['Step 2', 'S + {O2} → {SO2}']])}`, answer: n * 2 / 3, unit: 'mol',
        solution: `${n} mol {SO2} needs ${n} mol {O2} (1:1). {NaClO3} = ${n} × 2/3 = <b>${sf(n * 2 / 3)} mol</b>.` };
    }},
    { id: 'u1l3q5', diff: 3, type: 'num', hint: 'The equation is unbalanced. Balance {Mg} first.', gen: R => {
      const t = R.sig(0.5, 5, 3);
      const ans = t * 1e6 / M('Mg2SiO4') * 2 * M('CO2');
      return { prompt: `Carbon capture:${RXN('{Mg2SiO4} + {CO2} → {SiO2} + {MgCO3}', '(<b>unbalanced</b>)')}What mass of {CO2} (in kg) can be stored by ${t} tonne of {Mg2SiO4}?`, answer: ans / 1000, unit: 'kg',
        solution: `Balanced: {Mg2SiO4} + 2 {CO2} → {SiO2} + 2 {MgCO3}. ${t}×10<sup>6</sup> g / ${M('Mg2SiO4').toFixed(2)} = ${sf(t * 1e6 / M('Mg2SiO4'), 4)} mol × 2 × 44.01 g/mol = ${sf(ans)} g = <b>${sf(ans / 1000)} kg</b>.` };
    }},
    { id: 'u1l3q6', diff: 2, type: 'num', src: 'Practice 1.7', prompt: `${RXN('{Ca3(PO4)2} + {HNO3} → {Ca(H2PO4)2} + {Ca(NO3)2}', '(unbalanced)')}How many kg of {HNO3} are consumed to produce 125 kg of {Ca(H2PO4)2}?`, answer: 125 / M('Ca(H2PO4)2') * 4 * M('HNO3'), unit: 'kg',
      solution: 'Balance Ca and P first: {Ca3(PO4)2} + 4 {HNO3} → {Ca(H2PO4)2} + 2 {Ca(NO3)2}. 125 kg / 234.05 = 0.5341 kmol × 4 × 63.01 = <b>135 kg</b>.' },
    { id: 'u1l3q7', diff: 3, type: 'num', src: 'Petrucci 4.88', hint: 'Balance each step, then track Fe atoms through to NaBr.', gen: R => {
      const t = R.pick([1.00e3, 2.50e3, 5.00e3]);
      const ans = t * 1000 / M('NaBr') * 3 / 8 * AM.Fe / 1000;
      return { prompt: `Sodium bromide is made by:${RXLIST([['Step 1', 'Fe + {Br2} → {FeBr2}', ''], ['Step 2', '{FeBr2} + {Br2} → {Fe3Br8}', 'not balanced'], ['Step 3', '{Fe3Br8} + {Na2CO3} → NaBr + {CO2} + {Fe3O4}', 'not balanced']])}How many kg of Fe are consumed to produce ${sf(t, 3)} kg NaBr?`, answer: ans, unit: 'kg',
        solution: `Balanced: 3 {FeBr2} + {Br2} → {Fe3Br8}; {Fe3Br8} + 4 {Na2CO3} → 8 NaBr + 4 {CO2} + {Fe3O4}. So 3 Fe → 3 {FeBr2} → 1 {Fe3Br8} → 8 NaBr. Fe = ${sf(t)} kg / 102.89 × 3/8 × 55.845 = <b>${sf(ans)} kg</b>.` };
    }},
    { id: 'u1l3q8', diff: 2, type: 'mcq', prompt: 'Methane and ethane in natural gas burn simultaneously. If you add the two combustion equations into one overall equation, what incorrect assumption are you making?', choices: ['That the two reactions occur in a fixed 1:1 (or some fixed) ratio', 'That oxygen is in excess', 'That water is a liquid', 'That mass is conserved', 'That both fuels are ideal gases'], answer: 0,
      solution: 'Adding simultaneous reactions locks them into the ratio implied by the coefficients. The actual extent of each depends on the feed composition, so treat each with its own unknown.' },
    { id: 'u1l3q9', diff: 1, type: 'num', src: 'Tutorial 2 P1', hint: 'Chlorine gas is {Cl2}: 70.90 g/mol, not 35.45. Same for {H2}, {O2}, {Br2}.', gen: R => {
      const rx = R.pick([
        { txt: '6 {Cl2}(g) + {P4}(s) → 4 {PCl3}(l)', P: 'PCl3', p: 4, A: 'Cl2', a: 6, verb: 'produced' },
        { txt: '2 Fe(s) + 3 {Cl2}(g) → 2 {FeCl3}(s)', P: 'FeCl3', p: 2, A: 'Cl2', a: 3, verb: 'produced' },
        { txt: '{N2}(g) + 3 {H2}(g) → 2 {NH3}(g)', P: 'NH3', p: 2, A: 'H2', a: 3, verb: 'produced' },
        { txt: '4 Al(s) + 3 {O2}(g) → 2 {Al2O3}(s)', P: 'Al2O3', p: 2, A: 'O2', a: 3, verb: 'produced' },
        { txt: '{H2}(g) + {Br2}(l) → 2 HBr(g)', P: 'HBr', p: 2, A: 'Br2', a: 1, verb: 'produced' }]);
      const m = R.sig(20, 150, 3); const ans = m / M(rx.P) * rx.a / rx.p * M(rx.A);
      return { prompt: `${rx.txt}<br>If ${m} g of {${rx.P}} is ${rx.verb}, what mass of {${rx.A}} is consumed?`, answer: ans, unit: 'g',
        solution: `${m} g ÷ ${M(rx.P).toFixed(2)} g/mol = ${sf(m / M(rx.P), 4)} mol {${rx.P}} × [[${rx.a} {${rx.A}} || ${rx.p} {${rx.P}}]] = ${sf(m / M(rx.P) * rx.a / rx.p, 4)} mol × ${M(rx.A).toFixed(2)} g/mol = <b>${sf(ans)} g</b>. ({${rx.A}} is diatomic — use ${M(rx.A).toFixed(2)}, not ${(M(rx.A) / 2).toFixed(2)}.)` };
    }},
  ],
};

/* ---------------- 1.4 ---------------- */
const CHO = ['C2H6O', 'C3H8O', 'C6H12O6', 'C4H8O2', 'C5H10O5', 'C7H6O2', 'C8H10', 'C2H4O2', 'C3H6O', 'C9H8O4', 'C5H5O2', 'C10H8', 'C6H6O', 'C16H22O8', 'C3H4O'];
function empirical(f) {
  const a = atoms(f); const g = Object.values(a).reduce((x, y) => { while (y) [x, y] = [y, x % y]; return x; });
  return Object.entries(a).map(([e, c]) => e + (c / g === 1 ? '' : c / g)).join('');
}
const L4 = {
  id: 'u1l4', title: '1.4 Composition, combustion analysis & solutions',
  outcomes: ['Convert between mole % and mass %', 'Find empirical formulas from combustion analysis', 'Use molarity and mass-% solution data in stoichiometry'],
  notes: `
<h2>Composition measures</h2>
${EQ('x<sub>A</sub> = [[n<sub>A</sub> || n<sub>total</sub>]] &nbsp;&nbsp;&nbsp; w<sub>A</sub> = [[m<sub>A</sub> || m<sub>total</sub>]] &nbsp;&nbsp;&nbsp; Σx = Σw = 1 (or 100%)', [["x<sub>A</sub>", "mole fraction of A"], ["w<sub>A</sub>", "mass fraction of A"], ["n<sub>A</sub>, n<sub>total</sub>", "moles of A, moles of everything"], ["m<sub>A</sub>, m<sub>total</sub>", "mass of A, mass of everything"]])}
<p>Mass % of an element in a compound: w = (atoms × M<sub>element</sub>)/M<sub>compound</sub>. For Penicillin F {C14H20N2SO4} (312.4 g/mol): C 53.8%, H 6.45%, N 8.97%, S 10.3%, O 20.5%.</p>
<h2>Average molar mass of a mixture</h2>
${EQ('M̄ = Σ x<sub>i</sub>M<sub>i</sub> &nbsp;&nbsp;&nbsp; (mole fractions!)', [["M̄", "average molar mass of the mixture (g/mol)"], ["x<sub>i</sub>", "mole fraction of component i (not mass fraction)"], ["M<sub>i</sub>", "molar mass of component i"]])}
${EX('Example 1.12 — mol% → mass%', 'Natural gas: 70.0 mol% {CH4}, 30.0 mol% {C2H6}. (a) M̄? (b) mass %?', `Basis 100 mol: 70.0 mol × 16.04 = 1122.8 g; 30.0 × 30.07 = 902.1 g; total 2024.9 g.<br>(a) M̄ = 2024.9/100 = <b>20.25 g/mol</b> (b) {CH4} = 1122.8/2024.9 = <b>55.4%</b>, {C2H6} <b>44.6%</b>.`)}
${KEY('Pick a convenient <b>basis</b>: 100 mol if you are given mol %, 100 g if you are given mass %. Converting is then just multiply or divide by M for each species.', 'Converting compositions')}
${CHECK('u1l4q2')}
${EX('Example 1.13 — mixed fuel', 'How many g {CO2} come from burning 406 g of bottled gas that is 72.7% propane and 27.3% butane by mass?', `{C3H8}: 0.727 × 406 = 295.2 g / 44.10 = 6.693 mol → ×3 = 20.08 mol {CO2}<br>{C4H10}: 110.8 g / 58.12 = 1.907 mol → ×4 = 7.627 mol {CO2}<br>Total 27.71 mol × 44.01 = <b>1.22×10<sup>3</sup> g</b>`)}
<h2>Combustion analysis</h2>
<p>A C/H/O compound burns completely: every C ends up in {CO2} and every H in {H2O}. O can't be traced (it also comes from the {O2}), so get it <b>by difference</b>.</p>
${steps(['mol C = mol {CO2}; mass C = mol × 12.011', 'mol H = 2 × mol {H2O}; mass H = mol × 1.008', 'mass O = sample − mass C − mass H; mol O = mass/15.999', 'Divide by the smallest; multiply to clear fractions (×2 for .5, ×3 for .33/.67, ×4 for .25/.75)'])}
${EX('Example 1.14', '10.20 g of a C/H/O compound gives 23.10 g {CO2} and 4.72 g {H2O}. Empirical formula?', `C: 23.10/44.01 = 0.5249 mol (6.304 g). H: 2 × 4.72/18.015 = 0.5240 mol (0.528 g). O: 10.20 − 6.304 − 0.528 = 3.368 g → 0.2105 mol.<br>Ratio 2.49 : 2.49 : 1 → ×2 → <b>{C5H5O2}</b>.`)}
${TRAP('Midterm Q9 (you got it, but by a long route): when a compound converts into products with no other reactant, all atoms of the products came from it. Count atoms in the products directly: n<sub>C</sub> = 2n<sub>EtOH</sub> + n<sub>CO2</sub>, etc.', 'Shortcut')}
<h2>Solutions</h2>
${EQ('Molarity c = [[n<sub>solute</sub> || V<sub>solution</sub> (L)]] &nbsp;&nbsp; molality b = [[n<sub>solute</sub> || kg solvent]] &nbsp;&nbsp; ppm (mass) = [[m<sub>solute</sub> || m<sub>solution</sub>]] × 10^6', [["c", "molarity, mol/L of <b>solution</b> (written M as a unit, e.g. 0.10 M) " + NB("M also means molar mass")], ["b", "molality, mol/kg of <b>solvent</b> (written m as a unit, e.g. 0.10 m) " + NB("m also means mass")], ["n<sub>solute</sub>", "moles of solute"], ["V<sub>solution</sub>", "volume of the whole solution (L)"], ["m<sub>solute</sub>, m<sub>solution</sub>", "masses of the solute and of the whole solution"]])}
${EX('Example 1.16', 'Excess Al reacts with 225 mL of HCl solution (ρ = 1.088 g/mL, 18% HCl by mass): 2 Al + 6 HCl → 2 {AlCl3} + 3 {H2}. Mass {H2}?', `Solution mass 225 × 1.088 = 244.8 g → HCl 0.18 × 244.8 = 44.06 g / 36.46 = 1.208 mol → {H2} = 1.208 × 3/6 = 0.604 mol × 2.016 = <b>1.22 g</b>.`)}
${TIP('Solution density converts volume of <i>solution</i> to mass of <i>solution</i>. Then mass % gives mass of solute. Don\'t multiply the volume by the mass % directly.')}
`,
  questions: [
    { id: 'u1l4q1', diff: 1, type: 'num', gen: R => {
      const pool = ['C14H20N2SO4', 'Cu2(OH)2CO3', 'Pb(C2H5)4', 'C55H72MgN4O5', 'CH3C6H2(NO2)3', 'Ca(H2PO4)2', 'C9H8O4', 'KClO3'];
      const f = R.pick(pool); const a = atoms(f); const el = R.pick(Object.keys(a)); const w = a[el] * AM[el] / M(f);
      return { prompt: `What is the mass percent of ${el} in {${f}}?`, answer: w * 100, unit: '%', solution: `${a[el]} × ${AM[el]} / ${M(f).toFixed(2)} × 100% = <b>${sf(w * 100)}%</b>` };
    }},
    { id: 'u1l4q2', diff: 2, type: 'multi', gen: R => {
      const pair = R.pick([['CH4', 'C2H6'], ['N2', 'CO2'], ['H2', 'CO'], ['C3H8', 'C4H10'], ['He', 'O2'], ['NH3', 'N2']]);
      const x = R.int(15, 85) / 100; const m1 = x * M(pair[0]), m2 = (1 - x) * M(pair[1]); const Mb = m1 + m2;
      return { prompt: `A gas mixture is ${(x * 100).toFixed(0)} mol% {${pair[0]}} and the rest {${pair[1]}}.`, parts: [
        { label: '(a)', prompt: 'average molar mass', type: 'num', unit: 'g/mol', answer: Mb },
        { label: '(b)', prompt: `mass % {${pair[0]}}`, type: 'num', unit: '%', answer: m1 / Mb * 100 }],
        solution: `Basis 1 mol: ${x} × ${M(pair[0]).toFixed(2)} = ${m1.toFixed(3)} g; ${(1 - x).toFixed(2)} × ${M(pair[1]).toFixed(2)} = ${m2.toFixed(3)} g. M̄ = ${Mb.toFixed(2)} g/mol. Mass % = ${m1.toFixed(3)}/${Mb.toFixed(3)} = ${sf(m1 / Mb * 100)}%.` };
    }},
    { id: 'u1l4q3', diff: 3, type: 'mcq', hint: 'C → {CO2}, H → {H2O}, O by difference. Watch for ratios like 2.5 or 1.33.', gen: R => {
      const f = R.pick(CHO); const a = atoms(f); const ms = R.sig(0.15, 12, 4); const n = ms / M(f);
      const mCO2 = n * a.C * M('CO2'), mH2O = n * a.H / 2 * M('H2O');
      const ef = empirical(f);
      const distract = new Set([ef]);
      const cand = ['CH2O', 'C2H5O', 'CH3O', 'C2H3O', 'C3H4O', 'C2H6O', 'C5H5O2', 'C4H5', 'C3H8O', 'C7H6O2', 'C2H4O', 'C3H4O2', 'CH2', 'C2H5', 'CHO', 'C4H5O2', 'C9H8O4', 'C5H4'];
      for (const c of R.shuffle(cand)) { if (distract.size >= 5) break; distract.add(c); }
      const nC = mCO2 / M('CO2'), nH = 2 * mH2O / M('H2O'), mO = ms - nC * AM.C - nH * AM.H, nO = mO / AM.O;
      const mn = Math.min(nC, nH, a.O ? nO : Infinity);
      return { prompt: `A ${ms} g sample of a compound containing only ${a.O ? 'C, H and O' : 'C and H'} burns completely to give ${sf(mCO2, 4)} g {CO2} and ${sf(mH2O, 4)} g {H2O}. Empirical formula?`, choices: [...distract].map(c => `{${c}}`), answer: 0,
        solution: `n<sub>C</sub> = ${sf(mCO2, 4)}/44.01 = ${sf(nC, 4)} mol; n<sub>H</sub> = 2 × ${sf(mH2O, 4)}/18.015 = ${sf(nH, 4)} mol.${a.O ? ` m<sub>O</sub> = ${ms} − ${sf(nC * AM.C, 4)} − ${sf(nH * AM.H, 4)} = ${sf(mO, 4)} g → ${sf(nO, 4)} mol.` : ''} Divide by smallest: C ${(nC / mn).toFixed(2)}, H ${(nH / mn).toFixed(2)}${a.O ? `, O ${(nO / mn).toFixed(2)}` : ''} → <b>{${ef}}</b>.` };
    }},
    { id: 'u1l4q4', diff: 1, type: 'num', gen: R => {
      const s = R.pick(['C12H22O11', 'NaCl', 'C6H12O6', 'KF', 'AgNO3', 'K2SO4']); const m = R.sig(1, 200, 3); const V = R.pick([100.0, 250.0, 500.0, 1000.0]);
      return { prompt: `${m} g of {${s}} is dissolved to make ${V} mL of solution. Molarity?`, answer: m / M(s) / (V / 1000), unit: 'M', solution: `${m}/${M(s).toFixed(2)} = ${sf(m / M(s), 4)} mol ÷ ${V / 1000} L = <b>${sf(m / M(s) / (V / 1000))} M</b>` };
    }},
    { id: 'u1l4q5', diff: 3, type: 'num', gen: R => {
      const pair = R.pick([['C3H8', 3, 'C4H10', 4], ['CH4', 1, 'C2H6', 2], ['C2H6', 2, 'C3H8', 3]]);
      const w = R.int(20, 80) / 100; const m = R.sig(100, 900, 3);
      const n1 = w * m / M(pair[0]), n2 = (1 - w) * m / M(pair[2]); const ans = (n1 * pair[1] + n2 * pair[3]) * M('CO2');
      return { prompt: `How many grams of {CO2} are produced by complete combustion of ${m} g of a fuel that is ${(w * 100).toFixed(0)}% {${pair[0]}} and ${(100 - w * 100).toFixed(0)}% {${pair[2]}} <b>by mass</b>?`, answer: ans, unit: 'g',
        solution: `{${pair[0]}}: ${sf(w * m, 4)} g / ${M(pair[0]).toFixed(2)} = ${sf(n1, 4)} mol × ${pair[1]} C = ${sf(n1 * pair[1], 4)} mol {CO2}. {${pair[2]}}: ${sf((1 - w) * m, 4)} g / ${M(pair[2]).toFixed(2)} = ${sf(n2, 4)} mol × ${pair[3]} = ${sf(n2 * pair[3], 4)} mol. Total × 44.01 = <b>${sf(ans)} g</b>.` };
    }},
    { id: 'u1l4q6', diff: 3, type: 'num', gen: R => {
      const V = R.int(100, 400), rho = R.pick([1.050, 1.088, 1.100, 1.140]), w = R.pick([10, 12, 18, 20, 28]);
      const nHCl = V * rho * w / 100 / M('HCl'); const ans = nHCl / 2 * M('H2');
      return { prompt: `${RXN('2 Al + 6 HCl → 2 {AlCl3} + 3 {H2}')}Excess aluminum reacts with ${V} mL of hydrochloric acid (density ${rho} g/mL, ${w}% HCl by mass). Mass of {H2} produced?`, answer: ans, unit: 'g',
        solution: `Solution mass = ${V} × ${rho} = ${sf(V * rho, 4)} g; HCl = ${w}% → ${sf(V * rho * w / 100, 4)} g / 36.46 = ${sf(nHCl, 4)} mol; {H2} = × 3/6 = ${sf(nHCl / 2, 4)} mol × 2.016 = <b>${sf(ans)} g</b>.` };
    }},
    { id: 'u1l4q7', diff: 2, type: 'num', src: 'Tutorial 2 P5 style', gen: R => {
      const Vf = 100.0, cf = R.pick([0.0750, 0.100, 0.0600]), ci = R.pick([0.0500, 0.0250, 0.0400]), Vi = R.pick([50.0, 25.0, 40.0]);
      const need = Vf / 1000 * cf - Vi / 1000 * ci;
      return { prompt: `You need ${Vf} mL of ${cf} M {AgNO3}. You pipette ${Vi} mL of ${ci} M {AgNO3} into a 100.0 mL flask, add solid {AgNO3}, and dilute to the mark. Mass of solid to add?`, answer: need * M('AgNO3'), unit: 'g',
        solution: `Needed: 0.1000 L × ${cf} = ${sf(Vf / 1000 * cf, 4)} mol. Already present: ${Vi / 1000} L × ${ci} = ${sf(Vi / 1000 * ci, 4)} mol. Add ${sf(need, 4)} mol × 169.87 = <b>${sf(need * M('AgNO3'))} g</b>.` };
    }},
    { id: 'u1l4q8', diff: 3, type: 'mcq', src: 'Tutorial 2 P6 style', hint: 'Only C is traceable from {CO2}; H is the remaining mass.', gen: R => {
      const f = R.pick(['C2H6', 'C4H10', 'C3H8', 'C8H18', 'C6H14', 'C5H12', 'C7H16']); const m = R.sig(10, 50, 3);
      const a = atoms(f); const nC = m / M(f) * a.C; const mCO2 = nC * M('CO2');
      const ef = empirical(f); const opts = new Set([ef]);
      for (const c of R.shuffle(['CH2', 'CH3', 'C2H5', 'C3H8', 'C3H7', 'C4H9', 'CH4', 'C5H12', 'C2H6', 'C4H5', 'C7H16', 'C6H13'])) { if (opts.size >= 5) break; opts.add(c); }
      return { prompt: `When ${m} g of a hydrocarbon burns completely, ${sf(mCO2, 4)} g {CO2} is produced. Empirical formula?`, choices: [...opts].map(x => `{${x}}`), answer: 0,
        solution: `n<sub>C</sub> = ${sf(mCO2, 4)}/44.01 = ${sf(nC, 4)} mol → ${sf(nC * AM.C, 4)} g C. H = ${m} − ${sf(nC * AM.C, 4)} = ${sf(m - nC * AM.C, 4)} g → ${sf((m - nC * AM.C) / AM.H, 4)} mol. H/C = ${((m - nC * AM.C) / AM.H / nC).toFixed(3)} → <b>{${ef}}</b>.` };
    }},
    { id: 'u1l4q9', diff: 3, type: 'num', src: 'Petrucci 4.109', prompt: `${RXN('{Pb(NO3)2} + 2 KI → {PbI2} + 2 {KNO3}')}A 99.8 mL sample of 12.0% KI by mass (d = 1.093 g/mL) is added to 96.7 mL of 14.0% {Pb(NO3)2} by mass (d = 1.134 g/mL). How many grams of {PbI2} form?`,
      answer: (99.8 * 1.093 * 0.12 / M('KI')) / 2 * M('PbI2'), unit: 'g',
      solution: `KI: 99.8 × 1.093 × 0.120 = 13.09 g / 166.0 = 0.07886 mol. {Pb(NO3)2}: 96.7 × 1.134 × 0.140 = 15.35 g / 331.2 = 0.04635 mol. KI needed for all Pb = 0.0927 &gt; 0.0789 → <b>KI limits</b>. {PbI2} = 0.07886/2 × 461.0 = <b>18.2 g</b>.` },
    { id: 'u1l4q10', diff: 2, type: 'mcq', src: 'Tutorial 2 P2', hint: 'Basis: 1 mol of compound. Mass of each element = (mass % / 100) × M, then divide by its atomic mass.', gen: R => {
      const c = R.pick([['Cortisol', 'C21H30O5'], ['Testosterone', 'C19H28O2'], ['Ibuprofen', 'C13H18O2'], ['Aspirin', 'C9H8O4'], ['Vanillin', 'C8H8O3'], ['Caffeine', 'C8H10N4O2'], ['Nicotine', 'C10H14N2'], ['Citric acid', 'C6H8O7']]);
      const a = atoms(c[1]); const Mc = M(c[1]);
      const toF = o => ['C', 'H', 'N', 'O'].filter(e => o[e]).map(e => e + (o[e] > 1 ? o[e] : '')).join('');
      const tweak = d => { const o = Object.assign({}, a); for (const e in d) o[e] = (o[e] || 0) + d[e]; return o; };
      const g = Object.values(a).reduce((x, y) => { while (y) [x, y] = [y, x % y]; return x; });
      const cands = [a, tweak({ H: 2 }), tweak({ H: -2 }), tweak({ C: 1 }), tweak({ C: -1 }), tweak({ O: 1 })];
      if (g > 1) cands.splice(1, 0, Object.fromEntries(Object.entries(a).map(([e, v]) => [e, v / g])));
      const choices = [...new Set(cands.filter(o => Object.values(o).every(v => v >= 1)).map(toF))].slice(0, 5);
      const pcs = Object.keys(a).map(e => `${sf(a[e] * AM[e] / Mc * 100, 3)}% ${e}`).join(', ');
      return { prompt: `${c[0]} (M = ${Mc.toFixed(2)} g/mol) is ${pcs} by mass. What is its molecular formula?`, choices: choices.map(f => `{${f}}`), answer: 0,
        solution: `Basis 1 mol = ${Mc.toFixed(2)} g. ${Object.keys(a).map(e => `${e}: ${sf(a[e] * AM[e] / Mc * 100, 3)}% × ${Mc.toFixed(2)} = ${sf(a[e] * AM[e], 4)} g ÷ ${AM[e]} = ${a[e]}`).join('; ')} → <b>{${c[1]}}</b>. Using 1 mol of compound as the basis gives the <i>molecular</i> formula directly.` };
    }},
    { id: 'u1l4q11', diff: 3, type: 'multi', src: 'Tutorial 3 P2', hint: 'M = mRT/(PV). Then use 1 mol (= M grams) as the basis for the mass percentages.', gen: R => {
      const f = R.pick(['C3H8O', 'C4H10O', 'C2H4O2', 'C3H6O', 'C4H8O2', 'C3H6O2', 'C5H12O']); const a = atoms(f); const Mc = M(f);
      const m = R.sig(2, 6, 3), T = R.int(150, 250), P = R.sig(95, 105, 4);
      const V = +(m / Mc * 8.314 * (T + 273.15) / P).toPrecision(3); const Mx = m * 8.314 * (T + 273.15) / (P * V);
      const toF = o => ['C', 'H', 'O'].filter(e => o[e]).map(e => e + (o[e] > 1 ? o[e] : '')).join('');
      const sc = k => Object.fromEntries(Object.entries(a).map(([e, v]) => [e, v * k]));
      const g = Object.values(a).reduce((x, y) => { while (y) [x, y] = [y, x % y]; return x; });
      const cands = [a, sc(2), Object.assign({}, a, { H: a.H + 2 }), Object.assign({}, a, { O: a.O + 1 }), Object.assign({}, a, { C: a.C + 1 })];
      if (g > 1) cands.splice(1, 0, sc(1 / g));
      const choices = [...new Set(cands.map(toF))].slice(0, 5);
      return { prompt: `A volatile organic liquid is ${['C', 'H', 'O'].map(e => `${sf(a[e] * AM[e] / Mc * 100, 4)} wt% ${e}`).join(', ')}. A ${m} g sample is evaporated and gives ${V} L of vapour at ${T} °C and ${P} kPa.`, parts: [
        { label: '(a)', prompt: 'molar mass', type: 'num', unit: 'g/mol', answer: Mx },
        { label: '(b)', prompt: 'molecular formula', type: 'mcq', choices: choices.map(x => `{${x}}`), answer: 0 }],
        solution: `(a) M = mRT/(PV) = ${m}(8.314)(${(T + 273.15).toFixed(2)})/(${P} × ${V}) = <b>${sf(Mx)} g/mol</b>. (b) Basis 1 mol = ${sf(Mx, 4)} g: ${['C', 'H', 'O'].map(e => `${e} ${sf(a[e] * AM[e] / Mc * Mx, 3)} g ÷ ${AM[e]} ≈ ${a[e]}`).join('; ')} → <b>{${f}}</b>.${g > 1 ? '' : ` Here the empirical formula is the same as the molecular formula.`} (A multiple like {${toF(sc(2))}} has the same mass % but the wrong molar mass.)` };
    }},
  ],
};

/* ---------------- 1.5 ---------------- */
const AE = [
  { u: 'N2 + H2O → NH3 + O2', c: [2, 6, 4, 3], sp: ['N2', 'H2O', 'NH3', 'O2'], nr: 2, d: 2 },
  { u: 'Fe2O3 + CO → Fe + CO2', c: [1, 3, 2, 3], sp: ['Fe2O3', 'CO', 'Fe', 'CO2'], nr: 2, d: 2 },
  { u: 'NaCl + H2SO4 → Na2SO4 + HCl', c: [2, 1, 1, 2], sp: ['NaCl', 'H2SO4', 'Na2SO4', 'HCl'], nr: 2, d: 3 },
  { u: 'KClO3 → KCl + O2', c: [2, 2, 3], sp: ['KClO3', 'KCl', 'O2'], nr: 1, d: 2 },
  { u: 'CH4 + H2O → CO + H2', c: [1, 1, 1, 3], sp: ['CH4', 'H2O', 'CO', 'H2'], nr: 2, d: 3 },
  { u: 'C6H12O6 → C2H5OH + CO2', c: [1, 2, 2], sp: ['C6H12O6', 'C2H5OH', 'CO2'], nr: 1, d: 1 },
  { u: 'C6H5SO3H + NaOH → C6H5OH + Na2SO3 + H2O', c: [1, 2, 1, 1, 1], sp: ['C6H5SO3H', 'NaOH', 'C6H5OH', 'Na2SO3', 'H2O'], nr: 2, d: 2 },
  { u: 'Ca3(PO4)2 + HNO3 → Ca(H2PO4)2 + Ca(NO3)2', c: [1, 4, 1, 2], sp: ['Ca3(PO4)2', 'HNO3', 'Ca(H2PO4)2', 'Ca(NO3)2'], nr: 2, d: 2 },
];
const SALTS = [ // [salt1, Cl per, salt2, Cl per]
  ['NaCl', 1, 'BaCl2', 2], ['KCl', 1, 'CaCl2', 2], ['CuCl2', 2, 'FeCl3', 3], ['NaCl', 1, 'MgCl2', 2], ['KCl', 1, 'AlCl3', 3]];
const L5 = {
  id: 'u1l5', title: '1.5 Limiting reactant, yield & atom economy',
  outcomes: ['Identify the limiting reactant and compute theoretical, actual and % yield', 'Compute % excess', 'Solve two-unknown mixture problems', 'Calculate atom economy (from a balanced equation)'],
  notes: `
<h2>Yields</h2>
<p><b>Theoretical yield</b>: the amount of product if the limiting reactant reacts completely. <b>Actual yield</b>: what you really get (lower because of side reactions, incomplete reaction, losses in separation).</p>
${EQ('% yield = [[actual || theoretical]] × 100%')}
${EX('Example 1.17 — consecutive yields', '{CH4} + {Cl2} → {CH3Cl} + HCl, then {CH3Cl} + {Cl2} → {CH2Cl2} + HCl, each 84% yield. From 112 g {CH4} (excess {Cl2}), mass of {CH2Cl2}?', '112/16.04 = 6.983 mol × 0.84 × 0.84 = 4.927 mol × 84.93 g/mol = <b>418 g</b>. Yields multiply.')}
<h2>Limiting reactant</h2>
${KEY(`Divide each reactant's moles by its coefficient (= "moles of reaction" it could support, ξ). The <b>smallest</b> ξ is the limiting reactant, and <b>every</b> product amount is based on it.<br>${EQ('ξ<sub>i</sub> = [[n<sub>i</sub> || ν<sub>i</sub>]] &nbsp;&nbsp; → &nbsp;&nbsp; n<sub>product</sub> = ν<sub>product</sub> · ξ<sub>min</sub>', [["ξ<sub>i</sub>", "moles of reaction that reactant i alone could support (\"extent\")"], ["n<sub>i</sub>", "moles of reactant i available"], ["ν<sub>i</sub>", "its coefficient in the balanced equation"], ["ξ<sub>min</sub>", "the smallest ξ: belongs to the limiting reactant"]])}`, 'Method')}
${TRAP(`Midterm Q10: 2 Al + 3 {Cl2} → 2 {AlCl3}, 5.40 g Al + 17.7 g {Cl2}.<br>You wrote 17.7 g Cl = 0.5 mol (atomic Cl) and then used Al anyway. Correct: {Cl2} = 17.7/70.90 = 0.2496 mol → ξ = 0.0832; Al = 0.2001 mol → ξ = 0.100. <b>{Cl2} limits</b>: {AlCl3} = 2 × 0.0832 = 0.1664 mol × 133.33 = <b>22.2 g</b>. Two separate habits: diatomic molar mass, and actually <i>use</i> the smaller ξ.`, 'Diatomic + limiting reactant')}
${CHECK('u1l5q11')}
<h2>Percent excess</h2>
${EQ('% excess = [[n<sub>supplied</sub> − n<sub>stoich</sub> || n<sub>stoich</sub>]] × 100%', [["n<sub>supplied</sub>", "moles of the excess reactant actually fed"], ["n<sub>stoich</sub>", "moles needed to react exactly with the <b>limiting</b> reactant (or with all of it, if the problem says so)"]])}
<p>where n<sub>stoich</sub> is the amount needed to react exactly with the limiting reactant. "125% excess" means supply 2.25 × the stoichiometric amount. "50% excess air" means 1.5 × the stoichiometric {O2} (and the {N2} that comes with it).</p>
${EX('Concept 1.8/1.9', '2 mol each of A, B, C react: 2A + 4B + C → 2D + 4E. Limiting reactant? % excess of A?', 'ξ: A 2/2 = 1, B 2/4 = 0.5, C 2/1 = 2 → <b>B</b>. A needed for 2 mol B = 1 mol; supplied 2 → (2−1)/1 = <b>100% excess</b>.')}
${EX('Example 1.18', '2 {NH3} + 3 CuO → {N2} + 3 Cu + 3 {H2O}; 18.1 g {NH3} + 90.4 g CuO. Limiting reactant and theoretical yield of {N2}?', '{NH3}: 1.063 mol / 2 = 0.531. CuO: 1.137 mol / 3 = 0.379 → <b>CuO limits</b>. {N2} = 0.379 mol × 28.01 = <b>10.6 g</b>.')}
<h2>Two-unknown mixture problems</h2>
<p>When a sample is a mixture of two substances that both react, write <b>two equations</b>: one from total mass, one from a measured product (precipitate, gas, titrant).</p>
${EX('Midterm Q13 (you got 10/10 — keep doing this)', '5.00 g NaCl + {BaCl2} mixture → all Cl<sup>−</sup> precipitated as 11.85 g AgCl. Mass % NaCl? If 250 mL {AgNO3} was added (all reacted), its molarity?',
 `Let x = mol NaCl, y = mol {BaCl2}.<br>Cl balance: x + 2y = 11.85/143.32 = 0.08268<br>Mass: 58.44x + 208.23y = 5.00<br>→ y = 0.001841, x = 0.07900 → 4.617 g NaCl → <b>92.3%</b>. {AgNO3}: 0.08268 mol / 0.250 L = <b>0.331 M</b>.<br><small>Tip: n(AgCl) = n(Cl) = n({AgNO3}) directly — no need to go through each salt for part (b).</small>`)}
${EX('Tutorial 3 P7 — alloy oxidation', '0.263 g Mg–Al alloy → 0.483 g of MgO + {Al2O3}. Mass fraction Mg?', 'x g Mg → (40.30/24.305)x = 1.658x g MgO; y g Al → (101.96/(2×26.98))y = 1.890y g {Al2O3}. x + y = 0.263; 1.658x + 1.890y = 0.483 → x = 0.0606 g → <b>0.23</b>.')}
<h2>Back-titration</h2>
<p>Excess reagent is added, then the leftover is measured by a second reaction. Total = consumed in reaction 1 + consumed in reaction 2.</p>
<h2>Atom economy</h2>
${EQ('atom economy = [[mass of desired product(s) || mass of all reactants]] × 100% &nbsp; (balanced, stoichiometric, 100% yield)')}
${TRAP('Midterm Q4 said the equation was <b>unbalanced</b> — that was a cue to balance it, not to use it as written. 2 {N2} + 6 {H2O} → 4 {NH3} + 3 {O2}: AE = 4(17.03)/(2(28.01) + 6(18.02)) = <b>41.5%</b>. Atom economy is defined on the balanced equation, always.', 'Always balance first')}
${EX('Example 1.20 — phenol', 'Route 1: {C6H5SO3H} + 2 NaOH → {C6H5OH} + {Na2SO3} + {H2O}. Route 2: cumene {C6H5CH(CH3)2} + {O2} → {C6H5OH} + {(CH3)2CO}.', 'Route 1: 94.11/(158.17 + 80.00) = <b>39.5%</b>. Route 2: 94.11/(120.19 + 32.00) = <b>61.8%</b> (100% if acetone also counts as desired). Route 2 is greener.')}
`,
  questions: [
    { id: 'u1l5q1', diff: 2, type: 'num', gen: R => {
      const rx = R.pick(RXNS.filter(r => r.r.length === 2)); const [[a, A], [b, B]] = rx.r; const [p, P] = R.pick(rx.p);
      const mA = R.sig(5, 150, 3), mB = R.sig(5, 150, 3); const nA = mA / M(A), nB = mB / M(B);
      const xi = Math.min(nA / a, nB / b); const lim = nA / a < nB / b ? A : B; const ans = xi * p * M(P);
      return { prompt: `${rx.txt}<br>${mA} g {${A}} reacts with ${mB} g {${B}}. Theoretical mass of {${P}}?`, answer: ans, unit: 'g', hint: 'Compute n/ν for each reactant. Diatomic molar masses!',
        solution: `ξ({${A}}) = ${sf(nA, 4)}/${a} = ${sf(nA / a, 4)}; ξ({${B}}) = ${sf(nB, 4)}/${b} = ${sf(nB / b, 4)} → <b>{${lim}}</b> limits. {${P}} = ${p} × ${sf(xi, 4)} = ${sf(xi * p, 4)} mol × ${M(P).toFixed(2)} = <b>${sf(ans)} g</b>.` };
    }},
    { id: 'u1l5q2', diff: 2, type: 'multi', src: 'Practice 1.12 style', gen: R => {
      const mA = R.sig(150, 350, 3), mB = R.sig(30, 70, 3); // CCl4 + 2HF -> CCl2F2 + 2HCl
      const nA = mA / M('CCl4'), nB = mB / M('HF'); const xi = Math.min(nA, nB / 2);
      const theo = xi * M('CCl2F2'); const y = R.int(55, 90) / 100; const act = +(theo * y).toPrecision(3);
      const limA = nA < nB / 2; const exc = limA ? (nB - 2 * nA) / (2 * nA) : (nA - nB / 2) / (nB / 2);
      return { prompt: `${RXN('{CCl4} + 2 HF → {CCl2F2} + 2 HCl')}${mA} g {CCl4} and ${mB} g HF react to give ${act} g {CCl2F2}.`, parts: [
        { label: '(a)', prompt: '% yield', type: 'num', unit: '%', answer: act / theo * 100 },
        { label: '(b)', prompt: '% excess of the excess reactant', type: 'num', unit: '%', answer: exc * 100 }],
        solution: `{CCl4}: ${sf(nA, 4)} mol (ξ = ${sf(nA, 4)}); HF: ${sf(nB, 4)} mol (ξ = ${sf(nB / 2, 4)}) → ${limA ? '{CCl4}' : 'HF'} limits. Theoretical = ${sf(xi, 4)} × 120.91 = ${sf(theo, 4)} g → yield ${sf(act / theo * 100)}%. Excess ${limA ? 'HF' : '{CCl4}'}: supplied ${sf(limA ? nB : nA, 4)} vs needed ${sf(limA ? 2 * nA : nB / 2, 4)} mol → ${sf(exc * 100)}% excess.` };
    }},
    { id: 'u1l5q3', diff: 3, type: 'mcq', src: 'like Midterm Q2', hint: 'Find the limiting reactant in step 1, then again in step 2.', gen: R => {
      let a, b, c, d, nA, nB, nD, C, E, tries = 0;
      do {
        a = R.pick([1, 2, 3]); b = R.pick([1, 2]); c = R.pick([1, 2, 3]); d = R.pick([1, 2, 3]);
        nA = R.int(2, 12); nB = R.int(2, 12); nD = R.int(3, 20);
        C = c * Math.min(nA / a, nB / b); E = Math.min(C, nD / d); tries++;
      } while ((Math.abs(nA / a - nB / b) < 0.3 || Math.abs(C - nD / d) < 0.3 || E % 0.5 !== 0) && tries < 200);
      const fmtc = k => k === 1 ? '' : k + ' ';
      const naive1 = Math.min(c * nB / b, nD / d), naive2 = C, naive3 = Math.min(c * nA / a, nD / d) === E ? c * nB / b : Math.min(c * nA / a, nD / d);
      const seen = new Set(), ch = [];
      for (const v of [E, naive1, naive2, naive3, nD / d, E * 2, E + 1, E - 0.5, E + 1.5, E + 2.5]) {
        const s = v.toFixed(1) + ' mol'; if (v > 0 && !seen.has(s) && ch.length < 5) { seen.add(s); ch.push(s); }
      }
      return { prompt: `Product E forms by the balanced equations${RXLIST([['Step 1', `${fmtc(a)}A + ${fmtc(b)}B → ${fmtc(c)}C`], ['Step 2', `C + ${fmtc(d)}D → E`]])}A reactor is charged with ${nA}.0 mol A, ${nB}.0 mol B and ${nD}.0 mol D. Both reactions go to completion. How many moles of E form?`,
        choices: ch, answer: 0,
        solution: `Step 1: ξ(A) = ${nA}/${a} = ${(nA / a).toFixed(2)}, ξ(B) = ${nB}/${b} = ${(nB / b).toFixed(2)} → ${nA / a < nB / b ? 'A' : 'B'} limits → C = ${c} × ${Math.min(nA / a, nB / b).toFixed(2)} = ${C.toFixed(2)} mol.<br>Step 2: ξ(C) = ${C.toFixed(2)}, ξ(D) = ${nD}/${d} = ${(nD / d).toFixed(2)} → ${C < nD / d ? 'C' : 'D'} limits → <b>E = ${E.toFixed(1)} mol</b>.` };
    }},
    { id: 'u1l5q4', diff: 2, type: 'num', src: 'Concept 1.10 style', gen: R => {
      const ex = R.pick([25, 50, 75, 100, 125, 150]); const nH = R.pick([3, 6, 9, 12]);
      return { prompt: `${RXN('2 Al + 6 HCl → 2 {AlCl3} + 3 {H2}')}HCl is to react with ${ex}% excess aluminum. How many mol Al should be supplied for ${nH} mol HCl?`, answer: nH / 3 * (1 + ex / 100), unit: 'mol',
        solution: `Stoichiometric Al = ${nH} × 2/6 = ${nH / 3} mol. ${ex}% excess → × ${1 + ex / 100} = <b>${sf(nH / 3 * (1 + ex / 100))} mol</b>.` };
    }},
    { id: 'u1l5q5', diff: 2, type: 'mcq', src: 'like Midterm Q4', hint: 'The word "unbalanced" means: balance it first.', gen: R => {
      const r = R.pick(AE); const desired = r.d;
      const tot = r.sp.slice(0, r.nr).reduce((s, f, i) => s + r.c[i] * M(f), 0);
      const ae = r.c[desired] * M(r.sp[desired]) / tot;
      const totU = r.sp.slice(0, r.nr).reduce((s, f) => s + M(f), 0); const aeU = M(r.sp[desired]) / totU;
      const ch = [ae, aeU, ae * 0.75, Math.min(0.99, ae * 1.3), r.c[desired] * M(r.sp[desired]) / (tot + 30)];
      return { prompt: `What is the atom economy for producing {${r.sp[desired]}} by the following <b>unbalanced</b> equation?<br>${r.u.replace(/([A-Z][A-Za-z0-9()]*)/g, '{$1}')}`, choices: ch.map(v => pct(v, 3)), answer: 0,
        solution: `Balanced: ${r.sp.map((s, i) => `${r.c[i] > 1 ? r.c[i] + ' ' : ''}{${s}}`).slice(0, r.nr).join(' + ')} → ${r.sp.map((s, i) => `${r.c[i] > 1 ? r.c[i] + ' ' : ''}{${s}}`).slice(r.nr).join(' + ')}.<br>AE = ${r.c[desired]}(${M(r.sp[desired]).toFixed(2)}) / ${tot.toFixed(2)} = <b>${pct(ae)}</b>. (Using the unbalanced equation gives ${pct(aeU)} — the trap.)` };
    }},
    { id: 'u1l5q6', diff: 3, type: 'multi', src: 'like Midterm Q13', gen: R => {
      const [s1, k1, s2, k2] = R.pick(SALTS); const mt = R.sig(2, 8, 3); const w = R.int(30, 92) / 100;
      const n1 = w * mt / M(s1), n2 = (1 - w) * mt / M(s2); const nCl = k1 * n1 + k2 * n2; const mAg = +(nCl * M('AgCl')).toPrecision(4);
      const V = R.pick([100, 150, 200, 250]);
      const nClr = mAg / M('AgCl'); // solve from rounded data
      const y = (mt - nClr / k1 * M(s1)) / (M(s2) - k2 / k1 * M(s1)); const x = (nClr - k2 * y) / k1;
      return { prompt: `A ${mt} g solid mixture contains only {${s1}} and {${s2}}. It is dissolved in water and {AgNO3}(aq) is added to precipitate all the chloride as AgCl. The dry AgCl weighs ${mAg} g.`, parts: [
        { label: '(a)', prompt: `mass % {${s1}} in the mixture`, type: 'num', unit: '%', answer: x * M(s1) / mt * 100 },
        { label: '(b)', prompt: `if the {AgNO3} added was ${V} mL and all of it reacted, its molarity`, type: 'num', unit: 'M', answer: nClr / (V / 1000) }],
        solution: `Let x = mol {${s1}}, y = mol {${s2}}.<br>Cl: ${k1 === 1 ? '' : k1}x + ${k2}y = ${mAg}/143.32 = ${sf(nClr, 4)} mol<br>Mass: ${M(s1).toFixed(2)}x + ${M(s2).toFixed(2)}y = ${mt}<br>→ y = ${sf(y, 4)}, x = ${sf(x, 4)} mol → ${sf(x * M(s1), 4)} g → <b>${sf(x * M(s1) / mt * 100)}%</b>.<br>(b) mol {AgNO3} = mol Cl = ${sf(nClr, 4)} → ÷ ${V / 1000} L = <b>${sf(nClr / (V / 1000))} M</b>.` };
    }},
    { id: 'u1l5q7', diff: 3, type: 'num', src: 'Tutorial 3 P7 style', gen: R => {
      const m = R.sig(0.15, 0.6, 3); const w = R.int(10, 90) / 100;
      const fMg = M('MgO') / AM.Mg, fAl = M('Al2O3') / (2 * AM.Al);
      const ox = +(w * m * fMg + (1 - w) * m * fAl).toPrecision(3);
      const x = (ox - fAl * m) / (fMg - fAl);
      return { prompt: `A ${m} g Mg–Al alloy reacts with excess {O2}:${RXLIST([['Mg', '2 Mg + {O2} → 2 MgO'], ['Al', '4 Al + 3 {O2} → 2 {Al2O3}']])}The oxides weigh ${ox} g. Mass fraction of Mg in the alloy?`, answer: x / m, tol: 0.06, hint: 'Two unknowns (g Mg, g Al): one equation from alloy mass, one from oxide mass.',
        solution: `g MgO per g Mg = 40.30/24.305 = ${fMg.toFixed(4)}; g {Al2O3} per g Al = 101.96/53.96 = ${fAl.toFixed(4)}.<br>x + y = ${m}; ${fMg.toFixed(4)}x + ${fAl.toFixed(4)}y = ${ox} → x = (${ox} − ${fAl.toFixed(4)}×${m})/(${fMg.toFixed(4)} − ${fAl.toFixed(4)}) = ${sf(x, 3)} g → <b>${sf(x / m, 2)}</b>. (Small differences in the data swing this answer a lot — that's why the tolerance is wide.)` };
    }},
    { id: 'u1l5q8', diff: 2, type: 'num', gen: R => {
      const m = R.sig(50, 300, 3), y1 = R.int(60, 95), y2 = R.int(60, 95);
      const ans = m / M('CH4') * y1 / 100 * y2 / 100 * M('CH2Cl2');
      return { prompt: `${RXLIST([['Step 1', '{CH4} + {Cl2} → {CH3Cl} + HCl', `${y1}% yield`], ['Step 2', '{CH3Cl} + {Cl2} → {CH2Cl2} + HCl', `${y2}% yield`]], ['', 'Reaction', 'Yield'])}Starting from ${m} g {CH4} with excess {Cl2}, how many g {CH2Cl2} form?`, answer: ans, unit: 'g',
        solution: `${m}/16.04 = ${sf(m / M('CH4'), 4)} mol × ${y1 / 100} × ${y2 / 100} = ${sf(m / M('CH4') * y1 * y2 / 1e4, 4)} mol × 84.93 = <b>${sf(ans)} g</b>` };
    }},
    { id: 'u1l5q9', diff: 3, type: 'num', src: 'Tutorial 2 P4 / Petrucci 4.62', gen: R => {
      const mC = R.sig(0.1, 0.3, 4), VH = R.pick([25.00, 50.00]), VB = R.sig(20, 60, 4), cB = R.pick([0.01185, 0.0250, 0.0150]);
      const n1 = mC / M('CaCO3') * 2, n2 = VB / 1000 * cB * 2;
      return { prompt: `${RXLIST([['(1)', '{CaCO3} + 2 HCl → {CaCl2} + {H2O} + {CO2}'], ['(2)', '2 HCl + {Ba(OH)2} → {BaCl2} + 2 {H2O}']])}${VH} mL of HCl(aq) is added to ${mC} g {CaCO3}; all the {CaCO3} reacts by (1). The leftover HCl needs ${VB} mL of ${cB} M {Ba(OH)2} by (2). Original molarity of the HCl?`, answer: (n1 + n2) / (VH / 1000), unit: 'M',
        solution: `HCl used by {CaCO3}: ${mC}/100.09 × 2 = ${sf(n1, 4)} mol. HCl left over: ${VB / 1000} L × ${cB} × 2 = ${sf(n2, 4)} mol. Total ${sf(n1 + n2, 4)} mol / ${VH / 1000} L = <b>${sf((n1 + n2) / (VH / 1000))} M</b>.` };
    }},
    { id: 'u1l5q10', diff: 1, type: 'mcq', fixed: true, prompt: 'A mixture contains equal moles of Ca and S. If the % yield of Ca + S → CaS is 80.0%, the mass of CaS produced is:', choices: ['the sum of the masses of Ca and S', '80.0% of the sum of the masses of Ca and S', '20.0% of the sum of the masses of Ca and S', 'none of the above'], answer: 1,
      solution: 'Equal moles in a 1:1 reaction → stoichiometric, so the theoretical mass of CaS equals the total reactant mass (mass conservation). 80% yield → 80% of that.' },
    { id: 'u1l5q11', diff: 2, type: 'mcq', src: 'like Midterm Q10', gen: R => {
      const mAl = R.sig(3, 9, 3), mCl = R.sig(10, 30, 3);
      const nAl = mAl / AM.Al, nCl = mCl / M('Cl2'); const xi = Math.min(nAl / 2, nCl / 3); const ans = 2 * xi * M('AlCl3');
      const trapAtomic = 2 * Math.min(nAl / 2, mCl / AM.Cl / 3) * M('AlCl3'); const trapAl = nAl * M('AlCl3'); const trapCl = 2 * nCl / 3 * M('AlCl3');
      const vals = [ans, trapAtomic, trapAl, trapCl, ans / 2, ans * 1.5].filter((v, i, s) => s.findIndex(w => Math.abs(w - v) / v < 0.03) === i).slice(0, 5);
      return { prompt: `${RXN('2 Al(s) + 3 {Cl2}(g) → 2 {AlCl3}(s)')}If ${mAl} g Al reacts with ${mCl} g {Cl2}, what mass of {AlCl3} can theoretically form?`, choices: vals.map(v => sf(v, 3) + ' g'), answer: 0,
        solution: `Al: ${sf(nAl, 4)} mol → ξ = ${sf(nAl / 2, 4)}. {Cl2}: ${mCl}/70.90 = ${sf(nCl, 4)} mol → ξ = ${sf(nCl / 3, 4)}. ${nAl / 2 < nCl / 3 ? 'Al' : '{Cl2}'} limits → {AlCl3} = ${sf(2 * xi, 4)} mol × 133.33 = <b>${sf(ans)} g</b>.` };
    }},
    { id: 'u1l5q12', diff: 3, type: 'multi', src: 'Petrucci 4.69', prompt: 'Ammonia is made by heating {NH4Cl} with {Ca(OH)2}; {CaCl2} and {H2O} also form. A mixture of 33.0 g of each reactant is heated.', parts: [
      { label: '(a)', prompt: 'mass of {NH3} formed', type: 'num', unit: 'g', answer: 33 / M('NH4Cl') * M('NH3') },
      { label: '(b)', prompt: 'mass of the excess reactant remaining', type: 'num', unit: 'g', answer: (33 / M('Ca(OH)2') - 33 / M('NH4Cl') / 2) * M('Ca(OH)2') }],
      solution: 'Balance: 2 {NH4Cl} + {Ca(OH)2} → {CaCl2} + 2 {NH3} + 2 {H2O}. {NH4Cl}: 0.6169 mol (ξ = 0.3085); {Ca(OH)2}: 0.4454 mol (ξ = 0.4454) → {NH4Cl} limits. (a) {NH3} = 0.6169 × 17.03 = <b>10.5 g</b>. (b) {Ca(OH)2} left = 0.4454 − 0.3085 = 0.1369 mol × 74.09 = <b>10.1 g</b>.' },
    { id: 'u1l5q13', diff: 2, type: 'num', src: 'Tutorial 2 P3', hint: 'The equation is unbalanced: balance it, then compare (mol available ÷ coefficient) to find the limiting reactant.', gen: R => {
      const rx = R.pick([
        { un: '{NH3}(g) + {O2}(g) → NO(g) + {H2O}(l)', bal: '4 {NH3} + 5 {O2} → 4 NO + 6 {H2O}', A: 'NH3', a: 4, B: 'O2', b: 5, P: 'NO', p: 4 },
        { un: '{C3H8}(g) + {O2}(g) → {CO2}(g) + {H2O}(l)', bal: '{C3H8} + 5 {O2} → 3 {CO2} + 4 {H2O}', A: 'C3H8', a: 1, B: 'O2', b: 5, P: 'CO2', p: 3 },
        { un: '{Fe2O3}(s) + CO(g) → Fe(s) + {CO2}(g)', bal: '{Fe2O3} + 3 CO → 2 Fe + 3 {CO2}', A: 'Fe2O3', a: 1, B: 'CO', b: 3, P: 'Fe', p: 2 },
        { un: '{N2H4}(l) + {N2O4}(l) → {N2}(g) + {H2O}(g)', bal: '2 {N2H4} + {N2O4} → 3 {N2} + 4 {H2O}', A: 'N2H4', a: 2, B: 'N2O4', b: 1, P: 'N2', p: 3 }]);
      const mA = R.sig(20, 100, 3); const ratio = R.pick([0.7, 0.85, 1.25, 1.6]);
      const mB = +(mA / M(rx.A) / rx.a * rx.b * ratio * M(rx.B)).toPrecision(3);
      const nA = mA / M(rx.A), nB = mB / M(rx.B); const lim = nA / rx.a < nB / rx.b ? 'A' : 'B'; const ext = Math.min(nA / rx.a, nB / rx.b);
      const theo = ext * rx.p * M(rx.P); const act = +(theo * R.int(35, 92) / 100).toPrecision(3);
      return { prompt: `${rx.un} (unbalanced)<br>${mA} g {${rx.A}} reacts with ${mB} g {${rx.B}}, and ${act} g {${rx.P}} is formed. Percent yield?`, answer: act / theo * 100, unit: '%',
        solution: `Balance: ${rx.bal}. {${rx.A}}: ${sf(nA, 4)} mol ÷ ${rx.a} = ${sf(nA / rx.a, 4)}; {${rx.B}}: ${sf(nB, 4)} mol ÷ ${rx.b} = ${sf(nB / rx.b, 4)} → <b>{${lim === 'A' ? rx.A : rx.B}}</b> limits. Theoretical {${rx.P}} = ${sf(ext, 4)} × ${rx.p} × ${M(rx.P).toFixed(2)} = ${sf(theo, 4)} g. % yield = ${act}/${sf(theo, 4)} = <b>${sf(act / theo * 100)}%</b>.` };
    }},
    { id: 'u1l5q14', diff: 3, type: 'num', src: 'Tutorial 3 P3', hint: 'Add the steps into one overall equation (scale step 2 so the glucose cancels). Every reactant in the overall equation counts — including the water.', gen: R => {
      const feed = R.pick([
        { name: 'cellulose, a polymer of {C6H10O5}', s1: '({C6H10O5})<sub>n</sub> + n {H2O} → n {C6H12O6}', perG: M('C6H10O5') + M('H2O'), basis: `per glucose unit: ${M('C6H10O5').toFixed(2)} + ${M('H2O').toFixed(2)}` },
        { name: 'starch, a polymer of {C6H10O5}', s1: '({C6H10O5})<sub>n</sub> + n {H2O} → n {C6H12O6}', perG: M('C6H10O5') + M('H2O'), basis: `per glucose unit: ${M('C6H10O5').toFixed(2)} + ${M('H2O').toFixed(2)}` },
        { name: 'sucrose ({C12H22O11})', s1: '{C12H22O11} + {H2O} → 2 {C6H12O6}', perG: (M('C12H22O11') + M('H2O')) / 2, basis: `per glucose: (${M('C12H22O11').toFixed(2)} + ${M('H2O').toFixed(2)})/2` }]);
      const pr = R.pick([
        { name: 'ethanol', f: 'C2H6O', s2: '{C6H12O6} → 2 {C2H5OH} + 2 {CO2}', k: 2 },
        { name: 'n-butanol', f: 'C4H10O', s2: '{C6H12O6} → {C4H9OH} + 2 {CO2} + {H2O}', k: 1 },
        { name: 'ethanol', f: 'C2H6O', s2: '{C6H12O6} → 2 {C2H5OH} + 2 {CO2}', k: 2 },
        { name: 'lactic acid', f: 'C3H6O3', s2: '{C6H12O6} → 2 {C3H6O3}', k: 2 }]);
      const ae = pr.k * M(pr.f) / feed.perG * 100;
      return { prompt: `Biofuel route from ${feed.name}:<br>Step 1 (hydrolysis): ${feed.s1}<br>Step 2 (fermentation): ${pr.s2}<br>What is the atom economy of the overall process for making ${pr.name}?`, answer: ae, unit: '%',
        solution: `Overall (per glucose formed), reactant mass = ${feed.basis} = ${sf(feed.perG, 5)} g. Desired product = ${pr.k} × ${M(pr.f).toFixed(2)} = ${sf(pr.k * M(pr.f), 5)} g. Atom economy = ${sf(pr.k * M(pr.f), 5)}/${sf(feed.perG, 5)} = <b>${sf(ae)}%</b>. The n's (or the factor 2 for sucrose) cancel; the water consumed in step 1 must be counted as a reactant.` };
    }},
  ],
};

addUnit({ id: 'u1', num: 1, short: 'Unit 1 · Stoichiometry', title: 'Unit 1: Stoichiometry', isNew: false, examSize: 14,
  intro: 'Mostly review, but this is where your midterm lost the most marks — limiting reactant across sequential reactions, diatomic molar masses, and atom economy from unbalanced equations. Don\'t skip the trap boxes.',
  lessons: [L1, L2, L3, L4, L5] });
})();
