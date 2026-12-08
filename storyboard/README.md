## Storyboard

Experiment: Electrical Safety and Leakage Current Testing in Patient Monitors

### 1. Story Outline

In modern intensive care units and operating rooms, patient monitors continuously acquire physiological signals such as electrocardiograms (ECG) through conductive electrodes placed directly on the patient's skin. Because these monitors are powered by AC mains electricity, tiny unintended leakage currents can arise through capacitive coupling, transformer windings, or degraded insulation. While healthy skin offers moderate resistance against macroshock, compromised protective earthing or direct cardiac pathways can expose vulnerable patients to microshock hazards.

This virtual laboratory places the student inside a clean, dark-navy and medical-blue biomedical engineering test bench. The student acts as a biomedical engineering trainee learning how an Electrical Safety Analyzer interacts with a Patient Monitor, a Medical-Grade Isolation Transformer, protective earth wiring, and simulated ECG applied parts.

By interactively switching between five educational simulation modes, tuning simulated parameters, triggering fault scenarios (such as a broken protective earth wire), and watching real-time 3D animated current paths alongside telemetry graphs, the learner builds an intuitive and rigorous mental model of medical electrical safety without any exposure to live mains voltage.

### 2. Story

#### 2.1 Set the Visual Stage Description
When the learner enters the Simulation section, they see a spacious 3D biomedical engineering test bench rendered with soft studio lighting, subtle grid benchtop reflections, and dark-navy ambient framing. At the center stands a realistic multi-parameter 3D Patient Monitor displaying a live animated green/cyan ECG waveform. To its left sits a Medical-Grade Isolation Transformer connected via an AC mains cord; to its right sits a digital Electrical Safety Analyzer with test leads connected to the monitor chassis, protective earth terminal, and ECG patient cable/electrodes resting on an insulated patient phantom pad. Adjacent control cards allow parameter entry, mode switching, live telemetry graphing, and observation recording.

#### 2.2 Set User Objectives & Goals
The student's goal is to explore all five electrical safety concepts—Earth Leakage, Enclosure Leakage, Patient Leakage, Electrical Isolation, and Grounding & Insulation—under both Normal Condition and simulated Single-Fault (Open Ground / Degraded Insulation) scenarios, interpret the simulated microampere readings, and record structured observations before completing the Posttest.

#### 2.3 Set the Pathway Activities
1. Review Aim and Theory to grasp macroshock vs. microshock and leakage formulas.
2. Complete the 10-question Pretest to establish a baseline score.
3. Read the 10-step Procedure.
4. Enter the 3D Simulation, click 3D equipment models to inspect their roles, select each of the 5 test modes, adjust voltage/frequency/ground parameters, run animations, and log entries in the Observation Table.
5. Complete the 10-question Posttest and submit the Feedback form.

#### 2.4 Set Challenges and Questions/Complexity/Variations in Questions
Learners test how switching from "Normal Grounded" to "Open Earth (Single Fault)" drastically elevates simulated Enclosure Leakage Current, and how enabling or bypassing the Isolation Transformer / Patient Front-End Isolation Barrier changes simulated Patient Leakage Current.

#### 2.5 Allow Pitfalls
If a student enters out-of-range parameters (for example, negative voltage, extreme non-physiological frequency, or invalid leakage override), the input validator blocks the run and displays a clear corrective message explaining valid educational ranges. Selecting an open-ground fault during an enclosure test triggers an amber/red educational alert badge showing why intact earthing is critical.

#### 2.6 Conclusion
Upon testing multiple modes, recording observations, and finishing the Posttest, the progress tracker reaches 100%, presenting a performance summary and reinforcing the safety disclaimer that real-world medical device testing requires calibrated analyzers, formal standards, and qualified personnel.

#### 2.7 Equations/formulas
1. Capacitive Leakage Current: $I_C = 2 \pi f C V$
2. Total Simulated Leakage Current: $I_{\text{leak}} = \sqrt{(2\pi f C V)^2 + (V / R_{\text{ins}})^2}$
3. Ohm's Law for Protective Earth Voltage Drop: $V_{\text{touch}} = I_{\text{fault}} \cdot R_{\text{PE}}$
