window.CHEAT = [
{id:'pft', t:'1 · Pulmonary function testing', h:`
<h4>Volumes and capacities</h4>
<table class="t"><tr><th>Symbol</th><th>Meaning</th><th>Typical</th></tr>
<tr><td>IRV</td><td>inspiratory reserve volume</td><td>2.5–3.0 L</td></tr>
<tr><td>V<sub>T</sub></td><td>tidal volume</td><td>0.5 L</td></tr>
<tr><td>ERV</td><td>expiratory reserve volume</td><td>1.5 L</td></tr>
<tr><td>RV</td><td>residual volume — <b>not</b> by spirometry</td><td>1.5 L</td></tr>
<tr><td>IC</td><td>IRV + V<sub>T</sub></td><td>3.5 L</td></tr>
<tr><td>FRC</td><td>ERV + RV</td><td>3.0 L</td></tr>
<tr><td>VC</td><td>IRV + V<sub>T</sub> + ERV</td><td>4.5–5.0 L</td></tr>
<tr><td>TLC</td><td>VC + RV</td><td>6.0–6.5 L</td></tr></table>
<p><b>Needs plethysmography or gas dilution:</b> RV, FRC, TLC.</p>
<h4>Patterns</h4>
<table class="t"><tr><th></th><th>FEV<sub>1</sub>/FVC</th><th>FVC</th><th>Loop</th></tr>
<tr><td>Obstructive</td><td>↓</td><td>normal or ↓</td><td>scooped, low PEF</td></tr>
<tr><td>Restrictive</td><td>normal or ↑</td><td>↓</td><td>narrow, small</td></tr>
<tr><td>Fixed upper airway</td><td>variable</td><td>variable</td><td>both limbs flattened</td></tr></table>
<h4>Interpretation</h4>
<p>LLN = 5th centile, z = <b>−1.645</b> · z = 0 is 100% predicted · 90% within ±1.64 z · 95% within ±1.96 z</p>
<p>GLI: z = [(meas/M)<sup>L</sup> − 1]/(L·S) &nbsp;·&nbsp; LLN = M(1 − 1.645·L·S)<sup>1/L</sup> &nbsp;·&nbsp; M median, S spread, L skew</p>
<p><b>ATS severity, FEV<sub>1</sub> % predicted:</b> mild &gt;70 · moderate 60–69 · moderately severe 50–59 · severe 35–49 · very severe &lt;35</p>
<h4>Flow sensors</h4>
<p><b>Fleisch / Lilly:</b> ΔP = R·V̇, R = S = 8μL/(nπr⁴), laminar Re &lt; 2000, V = ∫V̇ dt. Condensation is the enemy; r⁴ dominates sensitivity.</p>
<p><b>Turbine:</b> ω/V̇ = tanβ/(r·A); IR counting; inertia → late start and over-run; immune to condensation.</p>
<p><b>Ultrasonic ToF:</b> V̇ ≅ D/(2cosC)·Δt/t<sub>avg</sub>²; 40–200 kHz (below audible, above absorbed); S ∝ duct radius; depends on gas composition, T, humidity, P.</p>
<p><b>Hot wire:</b> a + b·v<sup>c</sup> = I²R<sub>w</sub>/(A<sub>w</sub>(T<sub>w</sub>−T<sub>f</sub>)); constant-temperature mode common; fragile, needs extra wires for direction.</p>
<p><b>Air:</b> inhaled 20.9% O<sub>2</sub>, 0.04% CO<sub>2</sub> · exhaled 16% O<sub>2</sub>, 4.5% CO<sub>2</sub> · uptake ≈300 mL O<sub>2</sub>/min, output ≈250 mL CO<sub>2</sub>/min</p>`},

{id:'mv', t:'2 · Medical ventilator systems', h:`
<h4>Respiratory failure</h4>
<table class="t"><tr><th></th><th>PaO<sub>2</sub></th><th>PaCO<sub>2</sub></th><th>Cause</th></tr>
<tr><td>Type I (lung)</td><td>&lt;8 kPa / 60 mmHg</td><td>normal or ↓</td><td>gas exchange: atelectasis, embolism, oedema, pneumonia, fibrosis</td></tr>
<tr><td>Type II (pump)</td><td>↓</td><td>&gt;6 kPa / 45 mmHg</td><td>drive, nerves, muscles, thorax; also obstruction / restriction</td></tr></table>
<p>1 kPa ≈ 7.5 mmHg</p>
<h4>Operating principles</h4>
<p><b>Spontaneous:</b> alveolar −1 / +1 cmH<sub>2</sub>O · <b>IPPV:</b> +13 cmH<sub>2</sub>O inspiration, passive expiration · <b>INPV:</b> negative pressure on chest wall (iron lung, cuirass)</p>
<p><b>HFV:</b> ≥150 /min, V<sub>T</sub> 1.5 mL/kg @15 Hz to 3.5 mL/kg @5 Hz, below dead space.
HFOV (active in + out, around set MAP) · HPPV (conventional at max rate) · HFJV (passive expiration) · HFPV (two pressure levels)</p>
<h4>Six system components</h4>
<p>1 pressurised O<sub>2</sub> + air (FiO<sub>2</sub> 21–100%, different fittings) · 2 electrical supply (AC + accumulator, ±10% of nominal) · 3 ventilator · 4 breathing circuit · 5 airway · 6 lungs or test lung</p>
<p><b>Pressure cascade (Galileo, PEEP 5):</b> source 2000–6000 → tank 280–340 → circuit and lung 5–40 → ambient 0 cmH<sub>2</sub>O</p>
<h4>Circuits and airways</h4>
<p>Types A–C humidified (C newest: single use, heated wire) · Type D no humidifier, HME, short term · double-limb usual; pseudo single-limb common</p>
<p>Invasive: ETT, tracheostomy with cuff · Non-invasive: oral, nasal, full face, total face, helmet — <b>leakage is the main issue</b></p>
<h4>Dräger V500 key parts</h4>
<p>3,4 inlet nonreturn valves · 5,6 metering · 7 mixing tank · 8 inspiratory flow valve · 9 safety valve · 10 emergency expiratory · 11 emergency breathing · 13 proportional expiratory valve (PEEP) · 14 nonreturn, stops pendulum breathing · D expiratory flow sensor · E barometric sensor (BTPS) · 17–20 pressure sensors + calibration valves · H O<sub>2</sub> sensor · I nebuliser</p>
<p><b>Class IIb</b> under EU MDR 2017/745.</p>`},

{id:'modes', t:'3 · Ventilation modes', h:`
<h4>The one equation</h4>
<p><b>P<sub>aw</sub> = PEEP + V/C + R·V̇</b> &nbsp;·&nbsp; peak − plateau = R·V̇ &nbsp;·&nbsp; plateau − PEEP = V<sub>T</sub>/C = driving pressure &nbsp;·&nbsp; τ = R·C (63% at 1τ, 95% at 3τ)</p>
<p>C = ΔV/ΔP &nbsp;·&nbsp; MV = V<sub>T</sub>·f &nbsp;·&nbsp; ΔP = P<sub>insp</sub> − PEEP</p>
<h4>VC vs PC</h4>
<table class="t"><tr><th></th><th>VC-CMV</th><th>PC-CMV</th></tr>
<tr><td>Set</td><td>V<sub>T</sub>, flow</td><td>P<sub>insp</sub>, slope</td></tr>
<tr><td>Result</td><td>pressure</td><td>V<sub>T</sub></td></tr>
<tr><td>Flow</td><td>square</td><td>decelerating</td></tr>
<tr><td>Pressure</td><td>ramp + plateau</td><td>square</td></tr>
<tr><td>Guard</td><td>P<sub>high</sub> alarm</td><td>V<sub>T</sub> limits</td></tr>
<tr><td>Risk</td><td>barotrauma</td><td>volutrauma / hypoventilation</td></tr></table>
<h4>Triggers</h4>
<p>Inspiration: patient (flow trigger, threshold set) or machine (timer: f, I:E, T<sub>i</sub>) · Expiration: <b>time cycled</b> (set T<sub>i</sub>) or <b>flow cycled</b> (share of peak flow, patient decides)</p>
<h4>Parameters</h4>
<p>f: adult 10–15, neonate 30–60 /min · V<sub>T</sub>: adult 6–8, neonate 5–7 mL/kg · P<sub>insp</sub>: adult 12–15, neonate 20–25 hPa · PEEP: prophylactic 5–10, therapeutic 10–20 hPa · flow (VC) 30–40 L/min · slope ≈0.2 s · FiO<sub>2</sub> 21–100%, &gt;60% toxic beyond 24 h · plateau limit 30 cmH<sub>2</sub>O</p>
<h4>Mode names</h4>
<p>SPN-CPAP (stable spontaneous) · SPN-CPAP/PS (patient-triggered, flow-cycled support) · VC-SIMV/PS (one trigger window) · PC-BIPAP/PS (two trigger windows) · VC/PC-AC (every breath mandatory + backup rate) · MMV (guaranteed minute volume) · VG (neonatal, pressure adjusted to target V<sub>T</sub>) · NIV (leak compensation)</p>
<h4>Forms</h4>
<p>Controlled (no drive, paralysed) → Mixed (weak muscles, unstable drive) → Supported spontaneous (weak muscles, intact drive) → Spontaneous. Moving down = weaning.</p>
<h4>P–V loops</h4>
<p>Static (zero flow, super syringe): lower inflection point = opening pressure, upper = maximum stretch. Dynamic: shifted and widened by R·V̇, worse at higher flow.</p>
<p><b>ARDSnet:</b> PBW = 45.5 + 0.91(height − 152.4) female, 50 + 0.91(...) male · V<sub>T</sub> 6 mL/kg PBW · plateau ≤30 · FiO<sub>2</sub> 1.0 → PEEP 18–24 · prone positioning improves oxygenation · pleural effusion in up to 80%</p>`},

{id:'aer', t:'4 · Aerosol production and delivery', h:`
<h4>Formulas</h4>
<p><b>Stokes number</b> Stk = ρ<sub>p</sub>d<sub>p</sub>²u/(18μd) — Stk ≪ 1 follows streamlines, Stk ≫ 1 leaves them</p>
<p><b>Settling velocity</b> v<sub>s</sub> = ρ<sub>p</sub>d<sub>p</sub>²g/(18μ) — terminal within 1 ms for d &lt; 10 µm</p>
<p><b>Diffusion</b> D<sub>B</sub> = c·kT/(3πμd<sub>p</sub>) — c = Cunningham correction</p>
<p><b>Aerodynamic diameter</b>: unit-density (1000 kg/m³) sphere with the same settling velocity; d<sub>a</sub> ≈ d√(ρ/1000)</p>
<p>Example: d<sub>v</sub> 5 µm, ρ 4000, χ 1.36 → Stokes 4.3 µm, aerodynamic 8.6 µm, all settling at 2.2 mm/s</p>
<h4>Five mechanisms</h4>
<table class="t"><tr><th>Mechanism</th><th>Size</th><th>Where</th></tr>
<tr><td>Inertial impaction</td><td>2–5 µm and up</td><td>upper airways, bends</td></tr>
<tr><td>Sedimentation</td><td>0.5–5 µm</td><td>small airways, alveoli</td></tr>
<tr><td>Brownian diffusion</td><td>&lt;0.5 µm</td><td>acinus (&lt;0.01 µm also nose/mouth)</td></tr>
<tr><td>Electrostatic</td><td>charged</td><td>&lt;10% of deposition</td></tr>
<tr><td>Interception</td><td>fibres</td><td>near walls</td></tr></table>
<h4>Size → site</h4>
<p>&gt;5 µm oropharynx · 1–5 µm conducting airways (therapeutic band) · 1–2 µm optimal alveolar · &lt;1 µm periphery or exhaled · <b>minimum deposition 0.4–0.7 µm</b> · 100% humidity → hygroscopic growth</p>
<h4>VDI 3491 generators</h4>
<p><b>Dispersion of solids:</b> brush, belt, fluidised bed, Wright dust feed<br>
<b>Dispersion of liquids:</b> one-component nozzle, two-component nozzle, Laskin, ultrasonic, vibrating orifice (5–50 µm, monodisperse), oscillating needle, DeVilbiss<br>
<b>Controlled condensation:</b> Sinclair-La Mer, Rapaport-Weinstock<br>
<b>Uncontrolled condensation:</b> soot generator, exploding wire (0.05–0.5 µm, unstable)<br>
<b>Condensation after reaction:</b> photochemical, burning (polydisperse)</p>
<p>Size limiting: cyclones and baffles remove high-inertia particles.</p>
<h4>Devices</h4>
<p><b>pMDI</b> metering valve 25–100 µL, 50 µg–5 mg per actuation, ~80% propellant, one-component nozzle · <b>SMI</b> propellant-free spring, mist 1.5 s · <b>DPI</b> driven by the patient's forced inhalation, drug on excipients · <b>SVN</b> jet / ultrasonic / mesh, continuous, minimal cooperation · <b>Spacer</b> adds dead space, slows aerosol, same dose, wall charge matters</p>`},

{id:'meas', t:'5 · Aerosol measurement and filtration', h:`
<h4>PM and EN 481</h4>
<p>PM1 &lt;1 µm · PM2.5 &lt;2.5 µm · PM10 &lt;10 µm (aerodynamic) · PM + gas = aerosol</p>
<p>EN 481 fractions: <b>inhalable</b> (anywhere in the tract) · <b>thoracic</b> (beyond the larynx) · <b>respirable</b> (deepest lung)</p>
<h4>Instrument matrix</h4>
<table class="t"><tr><th></th><th>Size integrating</th><th>Size resolving</th></tr>
<tr><td><b>Time integrating</b></td><td>filter sampler</td><td>cascade impactor</td></tr>
<tr><td><b>Time resolving</b></td><td>CPC</td><td>OPC, OAS, TOF</td></tr></table>
<p>Ranges: OPC 0.1–10 µm · OAS 0.1–100 µm · TOF 0.5–10 µm · CPC 0.005–1 µm</p>
<p>Andersen impactor: first stage &gt;7 µm, stages ≈7 / 4.7 / 3.3 / 2.1 / 1.1 / 0.65 µm, each given by its <b>D50</b></p>
<h4>Light scattering</h4>
<p><b>Rayleigh</b> d ≪ λ, intensity ∝ 1/λ⁴ (blue sky) · <b>Mie</b> d ≈ λ, gives size and refractive index</p>
<p><b>Coincidence</b>: more than one particle in the measuring volume reads as one larger particle → T-aperture (amplitude + duration), smaller volume, dilution</p>
<p><b>CPC</b>: cool below the dew point of butanol / isopropanol, condense onto particles, grow them, count optically</p>
<h4>Sampling</h4>
<p>Risks: segregation, agglomeration, hygroscopic growth · suction velocity must not exceed stream velocity (<b>isokinetic</b>) · avoid bends · calibrate with latex spheres</p>
<p>USEPA QA: state the problem → goals → information inputs → boundaries → analytical approach → acceptance criteria → data plan</p>
<h4>Masks</h4>
<p><b>FFP2 (EN 149)</b>: ≥94% at 0.3 µm, total inward leakage ≤8%, whole-mask test<br>
<b>Surgical (EN 14683)</b>: tested ≈3 µm, no 0.1 µm requirement, <b>no inward leakage requirement</b></p>
<p>Filter efficiency minimum (MPPS) ≈0.1–0.3 µm — same physics as the lung's 0.4–0.7 µm minimum</p>
<p>WHO ultrafine: &gt;10 000 P/cm³ (24 h) or &gt;20 000 P/cm³ (1 h) is high</p>`},

{id:'sim', t:'6 · Lung simulation', h:`
<h4>Four families</h4>
<table class="t"><tr><th>Family</th><th>For</th><th>Against</th></tr>
<tr><td>In vivo</td><td>whole-organism response, dose–response</td><td>ethics (3Rs), species differences</td></tr>
<tr><td>In vitro</td><td>realistic breathing, equipment testing, validation</td><td>inner structure hard, hardware-limited, ages</td></tr>
<tr><td>Ex vivo</td><td>real structure, realistic C and R, intact organ</td><td>explantation, keeping it alive, organ-level only</td></tr>
<tr><td>In silico</td><td>adaptable, size-dependent aerosol dynamics</td><td>assumptions, boundary conditions, computation, needs validation</td></tr></table>
<h4>Polymer models, increasing sophistication</h4>
<p>Breathing bag (volume + compliance, no structure) → test lung (adjustable R, C, leak) → lung simulator (+ simplified airway, residual volume, calibrated, measures P, V, V̇)</p>
<p><b>Passive</b> = inflated by an external device · <b>Active</b> = simulates spontaneous breathing (ASL 5000, xPULM)</p>
<h4>In silico</h4>
<p><b>Weibel 1963</b>: symmetric bifurcating tree, 23 generations, usually only 3–5 modelled, often planar · later: 3D bifurcations, rough surfaces, asymmetry, cartilage rings · current: true geometry from CT/MRI/US segmentation</p>
<p><b>CFD</b>: Navier–Stokes on a mesh; accuracy depends on numerical model, resolution and boundary conditions → <b>validate against PIV</b></p>
<h4>xPULM</h4>
<p>"Brain" = PC + LabVIEW + real-time cRIO/FPGA · "Heart" = motor, servo driver, 1.2 L bellows in a 350×350×500 mm thoracic chamber · sensors: barometric, differential pressure, airflow, humidity, temperature, limit switches, Hall reference, vacuum pump and valve · upper airway 3D-printed from CT across age groups · lung equivalent: latex bags or organs</p>
<p><b>FOT:</b> reactance X<sub>rs</sub> is the out-of-phase part of impedance; at low frequency elastance dominates, so more negative X<sub>rs</sub> = stiffer. Maximum X<sub>rs</sub> during a pressure trial = optimal mean airway pressure; hysteresis between inflation and deflation = recruitable.</p>
<p>&gt;10% of EU population 15+ has a severe respiratory disease; COPD deaths 3.0 → 3.2 million (2000–2019)</p>`},

{id:'eit', t:'7 · Electrical impedance tomography', h:`
<h4>Measurement</h4>
<p><b>3 mA, 198 kHz</b>, injected through adjacent electrode pairs in rotation; all other pairs measure voltage; <b>scan rate 48 Hz</b>; projection-based reconstruction like CT</p>
<p>Air is a poor conductor → impedance rises as the lung fills → ΔZ tracks regional volume change</p>
<h4>Properties</h4>
<p>Low spatial resolution (more electrodes do not help: ill-posed) · good temporal resolution · <b>functional</b>, not anatomical · 3D current propagation means the heart and liver contribute · belt position matters, skin irritation after long wear</p>
<h4>Signals</h4>
<p><b>EELI</b> end-expiratory lung impedance ≈ FRC/EELV · <b>EILI</b> end-inspiratory · tidal image = EILI − EELI · cardiac component superimposed · EELI trend = recruitment or derecruitment</p>
<p>C<sub>pixel</sub> = ΔZ<sub>pixel</sub>/(P<sub>plateau</sub> − PEEP)</p>
<h4>Costa PEEP titration</h4>
<p>Decremental trial; per pixel, compliance better at lower PEEP = <b>overdistension</b>, better at higher PEEP = <b>collapse</b>; plot %OD and %CL against PEEP; the <b>crossing point</b> is the compromise PEEP</p>
<h4>Scaramuzzo 2024, four steps</h4>
<p>1 <b>Preparations</b>: mattress off, check signal stability and interference, avoid fluid bolus and diuretics, stabilise haemodynamics<br>
2 <b>PEEP increase</b>: max 4 cmH<sub>2</sub>O/min, watch MAP and HR, stabilise 2 min at the top<br>
3 <b>Decremental trial</b>: 30 s or 10 breaths per step, PCV (constant DP) or VCV if DP assessable, steps of 2–3 cmH<sub>2</sub>O, range 24–6 cmH<sub>2</sub>O (lower if poorly recruitable)<br>
4 <b>Analysis</b>: EELI stability per step, confirm steps, read crossing point with OD and CL</p>
<h4>Perfusion</h4>
<p><b>Contrast</b>: ~10 mL hypertonic (5–10%) saline via central line, breath-hold ≥8 s, intubated sedated patients<br>
<b>Cardiac pulsatility</b>: respiratory pause, ECG gating, frequency-domain filtering, PCA; no contrast, conscious patients too</p>
<p><b>Intubation sequence:</b> spontaneous → sedation → ineffective mask → effective two-handed mask → intubation (loss of EELV) → ETT in place, both lungs, EELV restored</p>`}
];
