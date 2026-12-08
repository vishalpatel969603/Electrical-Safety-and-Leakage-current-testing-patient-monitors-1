### Procedure

Follow these step-by-step instructions to complete the **Electrical Safety and Leakage Current Testing in Patient Monitors** virtual laboratory experiment:

1. **Open the virtual laboratory:** Launch the experiment portal (`experiment/simulation/index.html`) and review the **Safety Disclaimer**, **Aim**, and **Theory** sections. Complete the **Pretest** before starting the simulator.
2. **Identify the patient monitor components:** In the **Simulation** tab, rotate and zoom the 3D biomedical test bench using your mouse or touch controls. Click on each 3D component—the **Patient Monitor**, **ECG Display & Leads**, **Patient Cable & Electrodes**, **Medical-Grade Isolation Transformer**, **Electrical Safety Analyzer**, and **Protective Ground Bus**—to read its function.
3. **Understand the electrical safety setup:** Observe how AC mains enters through the isolation stage into the Patient Monitor, how the protective earth (PE) conductor bonds the chassis to ground, and how the Electrical Safety Analyzer probes connect to earth, enclosure, and patient applied-part terminals.
4. **Select a simulated leakage current test:** Use the **Test Mode** dropdown menu (or quick-mode selector pills) to choose one of the five educational modes:
   - *Earth Leakage Current Simulation*
   - *Enclosure Leakage Current Simulation*
   - *Patient Leakage Current Simulation*
   - *Electrical Isolation Simulation*
   - *Grounding and Insulation Concept Simulation*
5. **Enter the required simulation parameters:** Adjust the simulated input voltage ($100\text{–}250\text{ V}$), frequency ($50\text{ Hz}$ or $60\text{ Hz}$), test condition (*Normal Condition* or *Simulated Single Fault*), ground connection status (*Connected* or *Open Earth*), and optional simulated leakage/insulation parameters. Verify that all inputs pass validation without errors.
6. **Start the simulation:** Click the **Start Simulation** button.
7. **Observe the animated measurement:** Watch the 3D scene highlight the active component, animate glowing current flow pulses along the active electrical path, update the live ECG monitor trace, and plot real-time simulated microampere ($\mu\text{A}$) readings on the measurement panel and Chart.js graph.
8. **Analyze the displayed results:** Read the simulated measurement value, units ($\mu\text{A}$ / $\text{m}\Omega$ / $\text{M}\Omega$), educational status badge (*Normal Educational Range*, *Elevated — Fault Simulated*, or *Critical Isolation/Ground Alert*), and the plain-language explanation of *why* that reading occurred.
9. **Record observations:** Enter a concise student observation note and click **Record Observation** to append the test name, input parameters, simulated measurement, educational result, and your note to the **Observation Table**. Repeat steps 4–9 across multiple modes (including both *Connected* and *Open Earth* ground conditions) to compare results.
10. **Complete the experiment:** Review your Observation Table, navigate to the **Posttest** section to answer all 10+ evaluation questions, verify your score summary, and submit the **Feedback** form to complete the virtual laboratory.

> **Educational Safety Disclaimer:** This application is an educational 3D simulation. It does not measure real electrical leakage current, connect to medical equipment, certify patient monitors, or establish compliance with medical electrical safety standards. Actual testing requires appropriate calibrated test equipment, applicable standards, and trained personnel. Never connect experimental or non-certified circuits directly to mains power or a human subject.
