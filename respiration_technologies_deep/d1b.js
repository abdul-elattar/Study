/* extra items for the ventilator-systems topic */
(function(){
var m = M.find(function(x){return x.id==='mv'});
m.open.push(
{q:'A ventilator system has six components. Give them and say what fails if each one fails.',a:'<p>(1) <b>Pressurised O<sub>2</sub> and air</b>: wrong or lost gas, no FiO<sub>2</sub> control; different fittings prevent misconnection; water trap and filter protect the machine. (2) <b>Electrical supply</b>: AC primary with battery backup, tolerant to ±10% of nominal voltage. (3) <b>Ventilator</b>: mixing, flow and timing, monitoring, alarms, interface, connectivity. (4) <b>Breathing circuit</b>: leaks, condensation, added dead space and resistance. (5) <b>Airway</b>: obstruction, displacement, aspiration if the cuff fails, leak with a mask. (6) <b>Lungs or test lung</b>: must be elastic and sealed. The therapeutic tool is the whole system, not the ventilator alone.</p>'},
{q:'Name the redundancy and fail-safe features in the Dräger V500 schematic and say what each protects against.',a:'<ul><li><b>Two nonreturn valves</b> at the gas inlets: one gas cannot push back into the other supply.</li><li><b>Safety valve</b> (normally closed): opens to limit pressure.</li><li><b>Emergency breathing valve</b>: the patient can draw room air if gas supply or power fails.</li><li><b>Emergency expiratory valve</b>: a second way out if the main expiratory valve blocks.</li><li><b>Nonreturn valve in the expiratory limb</b>: prevents pendulum breathing (rebreathing back and forth) during spontaneous breaths.</li><li><b>Two pressure sensors with calibration valves</b>: cross-checking and zeroing to ambient.</li><li><b>Barometric sensor</b>: converts mass flow to BTPS volume.</li></ul>'},
{q:'Compare a rapidly manufactured ventilator with an ICU ventilator, and say what the differences mean clinically.',a:'<p>RMVs are built fast from off-the-shelf parts: microcontrollers, on/off solenoid valves, mechanical pop-off valves, basic pressure sensing. They offer controlled modes only (CMV/VCV), monitor little more than PIP, PEEP and FiO<sub>2</sub>, use threshold alarms, and have narrower VT and rate ranges. ICU ventilators add proportional valves, precise flow sensing, full waveform and compliance monitoring, assisted and synchronised modes, redundant safety and active humidification. Clinically, an RMV supports a deeply sedated or paralysed patient in a crisis but cannot synchronise with spontaneous effort or wean a patient, so patients need transfer to a full ventilator as supply allows. Regulatory: ventilators are Class IIb under EU MDR 2017/745, since they administer gases in a potentially hazardous way and support a vital function.</p>'},
{q:'Why does HFOV cause less lung injury than conventional ventilation, despite a very high rate?',a:'<p>VILI comes from large cyclic stretch (volutrauma), high pressures (barotrauma) and repeated opening and closing of alveoli (atelectrauma). HFOV holds a constant mean airway pressure that keeps the lung open, and superimposes tidal volumes smaller than the dead space, so cyclic stretch is tiny and the pressure swing at alveolar level is heavily damped. Gas transport happens by augmented dispersion, pendelluft and asymmetric velocity profiles rather than bulk convection. Both inspiration and expiration are active in HFOV, which prevents gas trapping; in jet ventilation expiration is passive.</p>'}
);
m.mcq.push(
{q:'PaO<sub>2</sub> 50 mmHg, PaCO<sub>2</sub> 38 mmHg in a patient with bilateral pneumonia. Classify and justify.',o:[
['Type I failure: oxygenation is impaired while CO<sub>2</sub> clearance is preserved','Correct. Low O<sub>2</sub> with normal CO<sub>2</sub> is lung (gas-exchange) failure.'],
['Type II failure, because PaO<sub>2</sub> is below 60 mmHg','Type II requires PaCO<sub>2</sub> above 45 mmHg as well.'],
['No respiratory failure, because CO<sub>2</sub> is normal','PaO<sub>2</sub> below 60 mmHg already defines failure.'],
['Type II, since pneumonia is an infectious disease of the lung','The classification is by blood gases and mechanism, not by diagnosis label.']],c:0},
{q:'Why does the V500 have a nonreturn valve (14) in the expiratory limb?',o:[
['To prevent pendulum breathing during spontaneous breaths','Correct. It stops gas moving back and forth and being rebreathed.'],
['To generate PEEP when the proportional valve fails','PEEP is made by the proportional expiratory valve (13).'],
['To stop oxygen entering the air supply line','That is the job of the inlet nonreturn valves (3, 4).'],
['To protect the expiratory flow sensor from condensation','A nonreturn valve does not manage humidity.']],c:0},
{q:'Which HFV type has passive expiration?',o:[
['High-frequency jet ventilation','Correct. A gas jet is delivered through a cannula in the ETT; expiration is passive.'],
['High-frequency oscillatory ventilation','HFOV has active inspiration and active expiration.'],
['High-frequency percussive ventilation','HFPV combines pressure-controlled breaths with oscillations between two pressure levels.'],
['High-frequency positive pressure ventilation','HFPPV is a conventional ventilator at maximum rate; it is rarely used.']],c:0},
{q:'A Type D breathing circuit is chosen. What follows?',o:[
['No humidifier, so an HME is used and it suits short-term ventilation','Correct. Type D has no humidifier.'],
['A heated wire keeps condensation out of the limbs','That belongs to the Type C single-use circuit.'],
['It must be a true single-limb circuit','Limb count and humidification are separate choices.'],
['It is the newest circuit in the evolution','Type C is described as the newest.']],c:0},
{q:'Which statement about INPV is correct?',o:[
['The mouth stays open to atmosphere and the chest wall is pulled outwards','Correct. That is the iron lung and cuirass principle, and it follows the physiological pressure direction.'],
['Positive pressure is applied to the airway to inflate the lung','That is IPPV.'],
['It avoids the need for any pressure difference across the lung','A pressure gradient is always needed for flow; INPV just creates it differently.'],
['It is the standard technique in modern intensive care','IPPV dominates; INPV is historic or niche.']],c:0}
);
m.sketch.push(
{q:'Sketch alveolar pressure during one breath for spontaneous breathing and for IPPV, with atmospheric pressure as zero.',a:'<p>Spontaneous: dips to about −1 cmH<sub>2</sub>O during inspiration, returns through zero and rises to about +1 during expiration. IPPV: rises to about +13 during inspiration (airway pressure above alveolar pressure, so flow goes in), then falls back to 0 (or to PEEP) during passive expiration. The key difference is the sign of the pressure during inspiration and the fact that IPPV raises mean intrathoracic pressure.</p>'},
{q:'Draw the ventilator system as a block diagram, from wall supply to lung, and mark where FiO<sub>2</sub>, flow, PEEP and volume are controlled or measured.',a:'<p>Gas supplies (O<sub>2</sub>, air, different fittings) → water trap/filter → nonreturn valves → metering valves and mixing tank (<b>FiO<sub>2</sub> set here</b>) → inspiratory flow valve (<b>flow, pressure, timing</b>) and safety/emergency valves → inspiratory limb → humidifier or HME → Y-piece → airway (ETT or mask) → lungs; back through the expiratory limb → nonreturn valve → proportional expiratory valve (<b>PEEP</b>) → expiratory flow sensor (<b>volume</b>, with barometric sensor for BTPS) → exhaust. Pressure sensors sit on the patient circuit, with calibration valves to ambient; an O<sub>2</sub> sensor and nebuliser connection complete the picture. Electrical supply (AC + battery) powers the whole unit.</p>'}
);
})();
