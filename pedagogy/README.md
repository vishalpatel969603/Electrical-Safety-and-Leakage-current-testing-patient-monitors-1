## Pedagogy
<p align="center">
<br>
<b>Experiment: Electrical Safety and Leakage Current Testing in Patient Monitors <a name="top"></a></b><br>
</p>

<b>Discipline | Biomedical Engineering</b>
:--|:--|
<b>Lab</b> | <b>Biomedical Instrumentation & Medical Equipment Safety Lab</b>
<b>Experiment</b> | <b>Electrical Safety and Leakage Current Testing in Patient Monitors</b>

<h4><a href="#LO">1. Focus Area</a></h4>
<h4><a href="#LO">2. Learning Objectives</a></h4>
<h4><a href="#IS">3. Instructional Strategy</a></h4>
<h4><a href="#AQ">4. Task & Assessment Questions</a></h4>
<h4><a href="#SI">5. Simulator Interactions</a></h4>
<hr>

<a name="LO"></a>
#### 1. Focus Area : Reinforce theoretical concepts and virtual biomedical safety testing workflow.

#### 2. Learning Objectives and Cognitive Level

Sr. No | Learning Objective | Cognitive Level | Action Verb
:--|:--|:--|:-:
1. | Identify major subsystems of a patient monitor electrical safety setup (isolation transformer, monitor chassis, protective earth, patient cable, ECG electrodes, and safety analyzer). | Remember / Understand | Identify
2. | Differentiate Earth, Enclosure, and Patient leakage current paths under normal and open-ground conditions. | Understand / Analyze | Differentiate
3. | Explain how medical-grade electrical isolation and protective earthing limit current flow across the patient interface. | Understand | Explain
4. | Configure and run simulated electrical safety tests by varying voltage, frequency, ground connection status, and test mode. | Apply | Configure / Simulate
5. | Interpret simulated leakage current measurements and record structured observations for educational comparison. | Analyze / Evaluate | Interpret

<br/>
<div align="right">
    <b><a href="#top">↥ back to top</a></b>
</div>
<br/>
<hr>

<a name="IS"></a>
#### 3. Instructional Strategy
###### Name of Instructional Strategy : Guided Discovery & Interactive 3D Virtual Laboratory Simulation
###### Assessment Method : Diagnostic Pretest, Observation Recording, and Summative Posttest MCQs

<u><b>Description:</b></u>
<br>
Students begin by reviewing the experiment aims and theoretical foundations covering macroshock, microshock, leakage current paths, and isolation strategies. After completing a 10-question diagnostic Pretest, learners follow the 10-step Procedure inside an interactive 3D biomedical laboratory built with Three.js. By inspecting 3D components, modifying simulated parameters, observing animated current flow paths, and comparing normal vs. open-ground fault conditions, students connect abstract circuit concepts to physical hospital equipment architecture before validating their understanding in the Posttest.

<br/>
<div align="right">
    <b><a href="#top">↥ back to top</a></b>
</div>
<br/>
<hr>

<a name="AQ"></a>
#### 4. Task & Assessment Questions

Sr. No | Learning Objective | Task to be performed by the student in the simulator | Assessment Questions as per LO & Task
:--|:--|:--|:-:
1. | Identify patient monitor safety components | Rotate/zoom the 3D scene and click the Patient Monitor, Isolation Transformer, Safety Analyzer, Ground Terminal, and ECG Electrodes to inspect their roles. | Which subsystem creates a floating isolated secondary supply to reduce earth-referenced fault currents?
2. | Differentiate leakage current types | Switch between Earth Leakage, Enclosure Leakage, and Patient Leakage modes and start the simulation to observe animated current paths. | How does an open protective earth conductor change the Enclosure Leakage path?
3. | Analyze parameter sensitivity | Adjust simulated voltage (110–240 V), frequency (50/60 Hz), and ground status, then compare simulated microampere readings on the live chart. | Why does higher mains frequency or higher stray capacitance increase capacitive leakage current?
4. | Evaluate electrical isolation and grounding | Run Electrical Isolation and Grounding & Insulation Concept modes and record readings into the Observation Table. | Why is floating patient-side isolation critical when invasive cardiac catheters or ECG leads are present?

<div align="right">
    <b><a href="#top">↥ back to top</a></b>
</div>
<br/>
<hr>

<a name="SI"></a>
#### 5. Simulator Interactions

Sr. No | What Students will do? | What Simulator will do? | Purpose of the task
:--|:--|:--|:--|
1. | Click 3D components (Patient Monitor, ECG Lead Cable, Isolation Transformer, Safety Analyzer, Ground Bus) | Highlights selected component, moves/focuses inspector card, and explains its electrical safety function. | Build spatial and functional familiarity with biomedical test setups.
2. | Select one of five testing modes from dropdown or mode cards | Updates required parameter presets, highlights active circuit nodes, and displays mode introduction. | Focus attention on one leakage mechanism at a time.
3. | Enter or adjust simulated voltage, frequency, ground connection, and condition, then click Start Simulation | Validates inputs, animates glowing electron/current pulses along the active 3D path, updates live ECG & Chart.js telemetry, and displays an educational result interpretation. | Demonstrate cause-and-effect between faults, insulation/isolation, and leakage current.
4. | Click "Add to Observation Table" | Appends test name, input parameters, simulated measurement, educational status, and student notes to the dynamic table. | Reinforce scientific documentation and comparative analysis.
