/* Midterm post-mortem + formula sheet */
'use strict';
window.MIDTERM = {
  intro: `
<div class="card"><div class="t">Fall 2026 midterm: MCQ 23/36 · written 13/20 (Q13 10/10, Q14 3/10)</div>
<p>You lost 25 marks on six questions. Sorting them by cause:</p>
<table><tr><th>Q</th><th>Marks lost</th><th>Cause</th><th>Type</th></tr>
<tr><td>Q7</td><td>2</td><td>Used M({O2}) = 16 instead of 32</td><td>silly — diatomic</td></tr>
<tr><td>Q10</td><td>5</td><td>Used atomic Cl (35.45) for {Cl2}, then ignored your own limiting-reactant work</td><td>silly — diatomic + follow-through</td></tr>
<tr><td>Q5</td><td>2</td><td>Computed the new <i>mole fraction</i> and reported it as a <i>partial pressure</i></td><td>silly — answered a different question</td></tr>
<tr><td>Q2</td><td>2</td><td>Didn't check the limiting reactant in step 1 of a two-step sequence</td><td>method gap</td></tr>
<tr><td>Q4</td><td>2</td><td>Wasn't sure atom economy needs the balanced equation (it always does)</td><td>concept gap</td></tr>
<tr><td>Q14</td><td>7</td><td>Right first equation (2.5x + 3y = 0.74) but never used the N<sub>2</sub> mole fraction to fix the amount of air</td><td>method gap — Dalton + air</td></tr></table>
<p><b>12 of the 25 marks were "silly", and every one of them would have been caught by a 10-second habit.</b> The other 13 come from two specific methods: limiting reactant in each step, and the N<sub>2</sub> tracer in combustion-with-air problems. Each item below has a drill that generates new numbers every time — do each until you get three in a row.</p></div>`,
  items: [
    { title: 'Q7 — identify the unknown gas', lesson: 'u2l2', drill: 'u2l2q5',
      q: 'A rigid vessel holds 1 g {O2} at 0 °C and 1 atm. Adding 2.62 g of an unknown ideal gas raises P to 2 atm at 0 °C. Candidate: {SO2}, Ar, Kr, {CH4}, {CO2}?',
      what: 'You wrote "1 g / 16 g/mol = 0.0625 mol", got M = 41.9 g/mol and picked {CO2}. Oxygen gas is {O2}: 32.00 g/mol.',
      fix: 'n({O2}) = 1/32.00 = 0.03125 mol. P doubles at fixed V, T → the unknown adds another 0.03125 mol. M = 2.62/0.03125 = 83.8 g/mol → <b>Kr</b>.',
      habit: 'Before every molar mass, <b>write the formula with its subscript</b> ({O2}, {Cl2}, {N2}, {H2}) and then compute. The seven diatomic elements: H, N, O, F, Cl, Br, I.' },
    { title: 'Q10 — limiting reactant with Cl₂', lesson: 'u1l5', drill: 'u1l5q11',
      q: '2 Al + 3 {Cl2} → 2 {AlCl3}. 5.40 g Al + 17.7 g {Cl2}. Theoretical mass {AlCl3}?',
      what: 'You computed "17.7 g Cl = 0.5 mol" (atomic mass) → 0.167 mol reaction, compared with Al\'s 0.1, then based the answer on Al anyway (26.7 g). Two separate errors that happened to point the same way.',
      fix: '{Cl2}: 17.7/70.90 = 0.2496 mol → ξ = 0.0832. Al: 0.2001 mol → ξ = 0.100. <b>{Cl2} limits</b>: {AlCl3} = 2 × 0.0832 × 133.33 = <b>22.2 g</b>.',
      habit: 'Make a 3-row ξ table (n, ν, n/ν) for <b>every</b> problem that gives two reactant amounts, circle the smallest, and base every product on it. If the numbers you wrote say one reactant limits, the final line must use that reactant.' },
    { title: 'Q5 — adding helium at constant V and T', lesson: 'u2l3', drill: 'u2l3q3',
      q: '{N2}/{O2} at 2.00 atm, y<sub>O2</sub> = 0.250. He is added at constant V, T until P = 3.00 atm. P<sub>O2</sub> afterwards?',
      what: 'You computed 0.25/1.5 = 0.167. That is the new mole fraction of {O2}, not its partial pressure.',
      fix: 'P<sub>O2</sub> = n<sub>O2</sub>RT/V: nothing in that expression changed → P<sub>O2</sub> = 0.250 × 2.00 = <b>0.500 atm</b>.',
      habit: 'Before you circle an answer, <b>re-read the last line of the question</b> and check that your number has the asked-for units. A mole fraction has no units; a pressure has atm.' },
    { title: 'Q2 — sequential reactions', lesson: 'u1l5', drill: 'u1l5q3',
      q: '2A + B → 2C; C + 3D → E. 4.0 mol A, 3.0 mol B, 15.0 mol D. Moles of E?',
      what: 'You used B (3 mol) → 6 mol C → 5 mol E (limited by D). You never checked A in step 1.',
      fix: 'Step 1: ξ(A) = 4/2 = 2.0, ξ(B) = 3/1 = 3.0 → A limits → C = 4.0 mol. Step 2: ξ(C) = 4.0, ξ(D) = 15/3 = 5.0 → C limits → <b>E = 4.0 mol</b>.',
      habit: 'In multi-step problems, do a limiting-reactant check at <b>every</b> step. The output of step 1 is just another reactant amount for step 2.' },
    { title: 'Q4 — atom economy from an "unbalanced" equation', lesson: 'u1l5', drill: 'u1l5q5',
      q: 'Atom economy for {NH3} from {N2} + {H2O} → {NH3} + {O2} (unbalanced)?',
      what: 'You computed both 41.5% (balanced) and 37.0% (as written), then picked the unbalanced one.',
      fix: 'Atom economy is defined on the balanced equation with stoichiometric reactants: 2 {N2} + 6 {H2O} → 4 {NH3} + 3 {O2}; AE = 4(17.03)/(2(28.01) + 6(18.02)) = <b>41.5%</b>.',
      habit: 'The word "unbalanced" in a question is an instruction: <b>balance first</b>, whatever the calculation is (stoichiometry, atom economy, yield).' },
    { title: 'Q14 — fuel mixture burned in air (written, 3/10)', lesson: 'u2l3', drill: 'u2l3q11',
      q: 'Ethane + propane + air in a rigid vessel at 25 °C, 8.74 atm. After combustion, cooling and removing water: {CO2}, {N2}, {O2} at 8.00 atm, y<sub>N2</sub> = 0.835. Air 79/21. Mole fraction of ethane originally?',
      what: 'Good start: both reactions balanced, P ∝ n identified, and 2.5x + 3y = 0.74 was correct. Then you introduced s and t (final O<sub>2</sub>, CO<sub>2</sub>) without an equation linking them to the air, and the 0.835 was never used. You needed one more equation.',
      fix: `${steps(['P<sub>N2</sub> = 0.835 × 8.00 = 6.68 atm (unchanged by combustion).', 'Air O<sub>2</sub> = 6.68 × 21/79 = 1.776 atm.', 'Fuel: a + b = 8.74 − 6.68 − 1.776 = 0.284 atm.', '2.5a + 3b = 0.74 → b = 0.0585, a = 0.2258 atm.', 'y<sub>ethane</sub> = 0.2258/8.74 = <b>0.0258</b> (0.794 of the fuel alone).'])}`,
      habit: 'With air, <b>find N<sub>2</sub> first</b> — it is the only species whose amount you know both before and after. Then count unknowns vs equations before solving: two fuels = two unknowns = two equations (total P, ΔP).' },
  ],
  outro: `
<div class="card"><div class="t">A 60-second exam checklist</div>
<ol><li>Diatomic? Write {O2}/{Cl2}/{N2} before the molar mass.</li>
<li>Two or more reactant amounts given? ξ table, circle the smallest, use it.</li>
<li>Multi-step? Check the limiting reactant at each step.</li>
<li>"Unbalanced"? Balance first.</li>
<li>Gas mixture in a rigid vessel at fixed T? Work in pressures. Inert gas added → partial pressures unchanged.</li>
<li>Air involved? Find P<sub>N2</sub> first; O<sub>2</sub> = 21/79 of it.</li>
<li>Unknowns = equations? Count them before you start.</li>
<li>Re-read the last line: am I giving a pressure, fraction, mass or moles?</li></ol></div>`,
};

window.FORMULAS = `
<h1>Formula sheet</h1>
<p class="muted">Everything used in the lessons in one place. Your exam provides the conversion table; the equations you should know cold.</p>
<h2>What each "constant" depends on</h2>
<p class="small">"Depends only on T" always means <b>for one given reaction or system</b>. Different reactions or substances have different values at the same T.</p>
<table><tr><th>Quantity</th><th>Specific to</th><th>Changes with</th><th>Does <b>not</b> change with</th></tr>
<tr><td>Rate constant k</td><td>the reaction (and how its rate is defined)</td><td>T; a catalyst; solvent</td><td>concentrations, time</td></tr>
<tr><td>A, E<sub>a</sub> (Arrhenius)</td><td>the reaction and its pathway</td><td>a catalyst (lowers E<sub>a</sub>)</td><td>T (assumed), concentrations</td></tr>
<tr><td>Equilibrium constant K</td><td>the reaction <i>as written</i> (reverse → 1/K, ×n → K<sup>n</sup>); K<sub>c</sub> vs K<sub>p</sub></td><td>T</td><td>concentrations, P, V, catalyst, starting mixture</td></tr>
<tr><td>Vapour pressure P<sup>vap</sup></td><td>the substance</td><td>T</td><td>amount of liquid, container volume</td></tr>
<tr><td>Henry's constant</td><td>the gas–solvent pair</td><td>T</td><td>pressure, amount of liquid</td></tr>
<tr><td>K<sub>b</sub>, K<sub>f</sub></td><td>the solvent only</td><td>(the solvent)</td><td>which solute, how much</td></tr>
<tr><td>E° (half-reaction)</td><td>the couple</td><td>T</td><td>coefficients (×2 keeps E°), amounts</td></tr>
<tr><td>R, F, N<sub>A</sub></td><td colspan="3">universal: same for everything (only the units change)</td></tr></table>
<h2>Same letter, different meaning</h2>
<p class="small">Chemistry reuses letters constantly. When a formula uses one of these, check which one it means.</p>
<table><tr><th>Symbol</th><th>Meanings in this course</th></tr>
<tr><td>R</td><td>gas constant (8.314 J/(mol·K), 0.08206 L·atm/(mol·K), …) <b>or</b> rate of reaction (M/s, Unit 3)</td></tr>
<tr><td>k, K</td><td>k = rate constant; k<sub>B</sub> = Boltzmann; k<sub>H</sub> = Henry (mol/(L·atm)); K = equilibrium constant (K<sub>c</sub>, K<sub>p</sub>); K<sub>b</sub>, K<sub>f</sub> = solvent constants; K = kelvin</td></tr>
<tr><td>M</td><td>molar mass (g/mol) <b>or</b> molarity unit (mol/L, "0.10 M")</td></tr>
<tr><td>m</td><td>mass <b>or</b> molality (mol/kg solvent, "0.10 m") <b>or</b> reaction order in A</td></tr>
<tr><td>n</td><td>moles; reaction order; electrons per reaction (Nernst); multiplier in molecular = n × empirical. n<sub>e</sub> = moles of electrons passed</td></tr>
<tr><td>A</td><td>reactant A; mass number; Arrhenius pre-exponential factor</td></tr>
<tr><td>a</td><td>coefficient of reactant A; van der Waals attraction constant</td></tr>
<tr><td>Q</td><td>reaction quotient (Units 5–6) <b>or</b> charge in coulombs (written Q<sub>charge</sub> here)</td></tr>
<tr><td>P</td><td>P<sub>total</sub> = whole mixture; P<sub>A</sub> = partial pressure of A; P<sub>A</sub><sup>vap</sup> = vapour pressure of <b>pure</b> A</td></tr>
<tr><td>x, y</td><td>x = mole fraction (in the liquid, for solutions); y = mole fraction in the gas / vapour; x is also the ICE-table change</td></tr>
<tr><td>α</td><td>degree of dissociation (fraction that has split)</td></tr>
<tr><td>i</td><td>van 't Hoff factor (particles per formula unit dissolved); i as a subscript = "component i"</td></tr>
<tr><td>E, E°</td><td>E<sub>cell</sub> = actual cell potential; E° = standard; E<sub>a</sub> = activation energy (J/mol)</td></tr>
<tr><td>F</td><td>Faraday's constant, 96 485 C/mol (not force)</td></tr></table>
<h2>Constants &amp; conversions</h2>
<table><tr><td>N<sub>A</sub></td><td>6.022×10<sup>23</sup> mol<sup>−1</sup></td><td>k<sub>B</sub></td><td>1.3806×10<sup>−23</sup> J/K</td></tr>
<tr><td>R</td><td>8.314 J/(mol·K) = 8.314 L·kPa/(mol·K)</td><td>R</td><td>0.08206 L·atm/(mol·K) = 62.36 L·mmHg/(mol·K)</td></tr>
<tr><td>1 atm</td><td>101.325 kPa = 760 mmHg = 1.01325 bar = 14.696 psi</td><td>1 m<sup>3</sup></td><td>1000 L = 264.172 US gal</td></tr>
<tr><td>1 kg</td><td>2.20462 lb<sub>m</sub></td><td>1 J</td><td>9.4782×10<sup>−4</sup> Btu = 0.239006 cal</td></tr>
<tr><td>T(K)</td><td>T(°C) + 273.15</td><td>T(°F)</td><td>1.8T(°C) + 32 ; ΔT: 1 K = 1 °C = 1.8 °F = 1.8 °R</td></tr></table>
<h2>Unit 1 — Stoichiometry</h2>
<ul><li>n = m/M; N = nN<sub>A</sub>; M̄<sub>mix</sub> = Σx<sub>i</sub>M<sub>i</sub></li>
<li>Average atomic mass: M̄ = Σx<sub>i</sub>m<sub>isotope i</sub> (x<sub>i</sub> = fractional abundance)</li>
<li>Limiting reactant: smallest ξ = n<sub>i</sub>/ν<sub>i</sub>; % excess = (n<sub>supplied</sub> − n<sub>stoich</sub>)/n<sub>stoich</sub> × 100%</li>
<li>% yield = actual/theoretical × 100%; consecutive yields multiply</li>
<li>Atom economy = mass desired products / mass all reactants (balanced equation)</li>
<li>Molarity = n<sub>solute</sub>/L <b>solution</b>; molality = n<sub>solute</sub>/kg <b>solvent</b>; ppm = 10<sup>6</sup> × m<sub>solute</sub>/m<sub>solution</sub></li></ul>
<h2>Unit 2 — Gases</h2>
<ul><li>PV = nRT; ρ<sub>gas</sub> = PM/RT; M = m<sub>gas</sub>RT/PV</li>
<li>PV = ⅓nMū<sup>2</sup>; u<sub>rms</sub> = √(3RT/M), u<sub>av</sub> = √(8RT/πM), u<sub>mp</sub> = √(2RT/M) (M in kg/mol)</li>
<li>KE per mol = (3/2)RT; per molecule = (3/2)k<sub>B</sub>T</li>
<li>Dalton: P<sub>total</sub> = ΣP<sub>i</sub>; y<sub>i</sub> = n<sub>i</sub>/n<sub>total</sub> = P<sub>i</sub>/P<sub>total</sub> = V<sub>i</sub>/V<sub>total</sub></li>
<li>Rigid vessel, fixed T: P<sub>i</sub> ∝ n<sub>i</sub> → do stoichiometry in pressure units. Air: {N2}/{O2} = 79/21 = 3.76</li>
<li>van der Waals: P = nRT/(V − nb) − an<sup>2</sup>/V<sup>2</sup>; Z = PV/nRT (&lt; 1 attraction, &gt; 1 repulsion)</li>
<li>Liquid column: P<sub>at depth h</sub> = P<sub>surface</sub> + ρ<sub>liquid</sub>gh; open manometer: P<sub>gas</sub> = P<sub>bar</sub> ± Δh (+ if higher on the open side)</li></ul>
<h2>Unit 3 — Kinetics (R = −(1/a)d[A]/dt)</h2>
<table><tr><th>n</th><th>integrated</th><th>t<sub>½</sub></th><th>k units</th></tr>
<tr><td>0</td><td>[A]<sub>t</sub> = [A]<sub>0</sub> − akt</td><td>[A]<sub>0</sub>/(2ak)</td><td>M/s</td></tr>
<tr><td>1</td><td>ln([A]<sub>0</sub>/[A]<sub>t</sub>) = akt</td><td>ln 2/(ak)</td><td>1/s</td></tr>
<tr><td>2</td><td>1/[A]<sub>t</sub> − 1/[A]<sub>0</sub> = akt</td><td>1/(ak[A]<sub>0</sub>)</td><td>1/(M·s)</td></tr></table>
<ul><li>a = coefficient of the <b>reactant</b> A; [A]<sub>t</sub> = [A] at time t (for gases, the reactant's partial pressure P<sub>A,t</sub>, never P<sub>total</sub>)</li>
<li>Rate law R = k[A]<sup>m</sup>[B]<sup>n</sup>; order from initial rates: m = ln(R<sub>expt 2</sub>/R<sub>expt 1</sub>)/ln([A]<sub>expt 2</sub>/[A]<sub>expt 1</sub>) (only [A] changes between the two)</li>
<li>k is specific to each reaction; for a given reaction it changes with T (and with a catalyst), not with concentration</li>
<li>Arrhenius: k = A e<sup>−Ea/RT</sup>; ln(k<sub>2</sub>/k<sub>1</sub>) = −(E<sub>a</sub>/R)(1/T<sub>2</sub> − 1/T<sub>1</sub>)</li>
<li>Gas-phase: use a pressure ICE table to turn P<sub>total</sub> into P<sub>reactant</sub></li></ul>
<h2>Unit 4 — Phase equilibrium</h2>
<ul><li>Clausius–Clapeyron: ln(P<sup>vap</sup><sub>2</sub>/P<sup>vap</sup><sub>1</sub>) = −(ΔH<sub>vap</sub>/R)(1/T<sub>2</sub> − 1/T<sub>1</sub>) (ΔH<sub>sub</sub> for solid–vapour)</li>
<li>Closed container: m<sub>vap,max</sub> = P<sup>vap</sup>VM/RT; RH = P<sub>H2O</sub>/P<sup>vap</sup>(T)</li>
<li>Henry (dilute solute): P<sub>A</sub> = H<sub>A</sub>x<sub>A</sub> or C<sub>A</sub> = k<sub>H</sub>P<sub>A</sub> (P<sub>A</sub> = y<sub>A</sub>P<sub>total</sub> above; x<sub>A</sub>, C<sub>A</sub> dissolved)</li>
<li>Raoult (solvent / ideal): P<sub>A</sub> = x<sub>A</sub>P<sub>A</sub><sup>vap</sup>; y<sub>A</sub> = x<sub>A</sub>P<sub>A</sub><sup>vap</sup>/P<sub>total</sub> (x = liquid, y = vapour)</li>
<li>Bubble point: P<sub>total</sub> = Σx<sub>i</sub>P<sub>i</sub><sup>vap</sup>; dew point: 1/P<sub>total</sub> = Σy<sub>i</sub>/P<sub>i</sub><sup>vap</sup></li>
<li>ΔP<sub>solvent</sub> = P<sub>solvent</sub> − P<sup>vap</sup><sub>solvent</sub> = −x<sub>solute</sub>P<sup>vap</sup><sub>solvent</sub>; equals ΔP<sub>total</sub> <b>only</b> for a non-volatile solute (volatile: Raoult on each component, then add)</li>
<li>ΔT<sub>b</sub> = T<sub>b,solution</sub> − T<sub>b,solvent</sub> = iK<sub>b</sub>m; ΔT<sub>f</sub> = −iK<sub>f</sub>m (m = molality); i = 1 + (ν − 1)α, α = fraction dissociated</li>
<li>Water: K<sub>b</sub> = 0.512, K<sub>f</sub> = 1.86 K·kg/mol; ΔH<sub>vap</sub> = 44.0 kJ/mol</li></ul>
<h2>Unit 5 — Chemical equilibrium</h2>
<ul><li>K<sub>c</sub> = [C]<sub>eq</sub><sup>c</sup>[D]<sub>eq</sub><sup>d</sup>/([A]<sub>eq</sub><sup>a</sup>[B]<sub>eq</sub><sup>b</sup>); leave out pure solids and liquids</li>
<li>K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn<sub>gas</sub></sup>, R = 0.08314 L·bar/(mol·K), T in K</li>
<li>Reverse → 1/K; ×n → K<sup>n</sup>; add reactions → K<sub>1</sub>K<sub>2</sub> (convert to the same kind of K <i>first</i>)</li>
<li>Q &lt; K → forward; Q &gt; K → reverse (Q = same expression as K, with the <b>current</b> amounts)</li>
<li>ICE table in mol/L (K<sub>c</sub>) or bar (K<sub>p</sub>); rigid vessel: P<sub>total</sub> = P<sub>total,0</sub> + (Δn<sub>gas</sub>)x</li>
<li>{N2O4} ⇌ 2{NO2} at total pressure P<sub>total</sub>: K<sub>p</sub> = 4α<sup>2</sup>P<sub>total</sub>/(1 − α<sup>2</sup>); very small K → c<sub>0</sub> − x ≈ c<sub>0</sub> (check &lt; 5%)</li>
<li>K &gt; 10<sup>10</sup>: essentially complete; K &lt; 10<sup>−10</sup>: hardly proceeds</li>
<li>Le Chatelier: for a given reaction, only T changes K; compress → fewer gas moles; inert gas at constant V → no shift; catalyst → no shift</li>
<li>van 't Hoff: ln(K<sub>2</sub>/K<sub>1</sub>) = −(ΔH°/R)(1/T<sub>2</sub> − 1/T<sub>1</sub>), R = 8.314 J/(mol·K)</li></ul>
<h2>Unit 6 — Electrochemistry</h2>
<ul><li>OS rules: element 0; ion = charge; sum = charge; then group 1 +1, group 2 +2, F −1, H +1, O −2 (higher rule wins: NaH, {H2O2}, {OF2})</li>
<li>LEO says GER; oxidizing agent is reduced, reducing agent is oxidized</li>
<li>Balancing: atoms ≠ H,O → O with {H2O} → H with {H^+} → charge with e<sup>−</sup> → equalize e<sup>−</sup>; basic: add {OH^-} to both sides</li>
<li>An Ox, Red Cat (every cell). Galvanic: anode (−), cathode (+); electrolytic: anode (+), cathode (−). Notation: anode | ion || ion | cathode</li>
<li>I = Q<sub>charge</sub>/t; Q<sub>charge</sub> = n<sub>e</sub>F; F = 96485 C/mol; n<sub>e</sub> = It/F (mol e<sup>−</sup> passed); η = actual/theoretical × 100%</li>
<li>E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> (both reduction potentials; never scale E°); spontaneous if &gt; 0</li>
<li>Nernst: E<sub>cell</sub> = E°<sub>cell</sub> − (RT/nF) ln Q = E°<sub>cell</sub> − (0.05916/n) log Q at 25 °C; n = e<sup>−</sup> per reaction as written, Q = reaction quotient; RT/F = 0.025693 V</li>
<li>Concentration cell: E°<sub>cell</sub> = 0, E<sub>cell</sub> = (RT/nF) ln(c<sub>cathode</sub>/c<sub>anode</sub>); concentrated side is the cathode</li>
<li>Equilibrium (dead cell): E<sub>cell</sub> = 0, K = exp(nFE°<sub>cell</sub>/RT); log K = nE°<sub>cell</sub>/0.05916</li></ul>
`;
