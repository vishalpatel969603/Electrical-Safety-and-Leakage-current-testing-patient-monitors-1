(function (global) {
  "use strict";

  const MODES = {
    earth: {
      id: "earth",
      name: "Earth Leakage Current Simulation",
      shortName: "Earth Leakage",
      pathLabel: "Power Supply -> Ground Wire (PE) -> Earth",
      intro: "Shows small unwanted current flowing from the Patient Monitor power circuit back to earth through the green Protective Earth (ground) wire.",
      focusBadge: "Path: Ground Wire (PE)",
      primaryLabel: "Simulated Earth Leakage",
      unit: "µA",
      defaultVoltage: 230,
      defaultLeakage: 65,
      highlightTarget: "ground"
    },
    enclosure: {
      id: "enclosure",
      name: "Enclosure Leakage Current Simulation",
      shortName: "Enclosure Leakage",
      pathLabel: "Monitor Body -> Test Probe -> Earth",
      intro: "Shows current on the outer metal body of the monitor. Watch how breaking the ground wire ('Open Earth') makes this current jump!",
      focusBadge: "Path: Outer Monitor Body",
      primaryLabel: "Simulated Enclosure Leakage",
      unit: "µA",
      defaultVoltage: 230,
      defaultLeakage: 45,
      highlightTarget: "monitor"
    },
    patient: {
      id: "patient",
      name: "Patient Leakage Current Simulation",
      shortName: "Patient Leakage",
      pathLabel: "ECG Leads -> Patient Body -> Earth",
      intro: "Shows tiny microampere current near the chest ECG pads. The monitor's isolation barrier keeps this current very low to protect the heart.",
      focusBadge: "Path: ECG Patient Pads",
      primaryLabel: "Simulated Patient Leakage",
      unit: "µA",
      defaultVoltage: 230,
      defaultLeakage: 18,
      highlightTarget: "electrodes"
    },
    isolation: {
      id: "isolation",
      name: "Electrical Isolation Simulation",
      shortName: "Electrical Isolation",
      pathLabel: "Wall Power -> Isolation Transformer -> Monitor",
      intro: "Shows how a medical isolation transformer separates the monitor power from direct earth, reducing dangerous fault loops.",
      focusBadge: "Path: Isolation Barrier",
      primaryLabel: "Simulated Isolated Leakage",
      unit: "µA",
      defaultVoltage: 230,
      defaultLeakage: 22,
      highlightTarget: "transformer"
    },
    grounding: {
      id: "grounding",
      name: "Grounding & Insulation Concept Simulation",
      shortName: "Grounding & Insulation",
      pathLabel: "Ground Wire Bond + Insulation Coating",
      intro: "Shows how a good ground wire and strong plastic/wire insulation work together to stop electrical shock.",
      focusBadge: "Path: Ground + Insulation",
      primaryLabel: "Simulated Residual Leakage",
      unit: "µA",
      defaultVoltage: 230,
      defaultLeakage: 35,
      highlightTarget: "analyzer"
    }
  };

  function validateInputs(params) {
    const errors = [];
    if (!MODES[params.mode]) {
      errors.push("Please select a valid test mode.");
    }
    if (Number.isNaN(params.voltage) || params.voltage < 100 || params.voltage > 250) {
      errors.push("Please enter a simulated voltage between 100 V and 250 V.");
    }
    if (params.frequency !== 50 && params.frequency !== 60) {
      errors.push("Please choose 50 Hz or 60 Hz frequency.");
    }
    if (Number.isNaN(params.leakageBaseline) || params.leakageBaseline < 5 || params.leakageBaseline > 1000) {
      errors.push("Baseline leakage must be between 5 µA and 1000 µA.");
    }
    if (Number.isNaN(params.insulationPct) || params.insulationPct < 15 || params.insulationPct > 100) {
      errors.push("Insulation health must be between 15% and 100%.");
    }
    return errors;
  }

  function computeSimulation(params, timeSec) {
    const mode = MODES[params.mode];
    const vScale = params.voltage / 230;
    const fScale = params.frequency / 50;
    const faultMult = params.condition === "single_fault" ? 1.45 : 1.0;
    const insFactor = 100 / Math.max(15, params.insulationPct);
    const insMegaOhms = Number((0.4 + Math.pow(params.insulationPct / 100, 2) * 49.6).toFixed(2));
    const peOhms = params.ground === "connected" ? 0.12 : 999.9;
    const ripple = 1 + 0.03 * Math.sin(timeSec * 3.1) + 0.015 * Math.cos(timeSec * 5.7);

    let simulatedCurrent = 0;
    let statusCategory = "normal";
    let statusText = "Normal Example Range";
    let explanation = "";
    let secondaryLabel = "Ground / Insulation Info";
    let secondaryValue = "";
    let secondarySub = "";

    if (params.mode === "earth") {
      if (params.ground === "open") {
        simulatedCurrent = 0.4 * vScale * ripple;
        statusCategory = "alert";
        statusText = "Ground Wire Broken (Open)";
        explanation = "The ground wire is broken (Open Earth), so current cannot flow back through the ground wire (reading drops near 0 µA). Warning: the stray charge stays on the metal body instead!";
      } else {
        simulatedCurrent = params.leakageBaseline * vScale * fScale * faultMult * (0.7 + 0.3 * insFactor) * ripple;
        statusCategory = simulatedCurrent > 220 ? "elevated" : "normal";
        statusText = simulatedCurrent > 220 ? "High Simulated Leakage" : "Normal Example Range";
        explanation = `At ${params.voltage} V and ${params.frequency} Hz with a good ground wire (${peOhms} Ω), ${simulatedCurrent.toFixed(1)} µA of simulated leakage flows safely into the ground wire.`;
      }
      secondaryLabel = "Ground Wire Resistance";
      secondaryValue = params.ground === "connected" ? "0.12 Ω" : "OPEN (Broken)";
      secondarySub = `Insulation: ${insMegaOhms} MΩ`;
    } else if (params.mode === "enclosure") {
      const openMult = params.ground === "open" ? 4.2 : 0.25;
      simulatedCurrent = params.leakageBaseline * openMult * vScale * fScale * faultMult * (0.65 + 0.35 * insFactor) * ripple;
      if (params.ground === "open") {
        statusCategory = "alert";
        statusText = "High Touch Current (Open Ground)";
        explanation = `Because the ground wire is broken (Open Earth), stray current cannot escape to ground and instead passes through anyone touching the monitor body (${simulatedCurrent.toFixed(1)} µA simulated).`;
      } else {
        statusCategory = simulatedCurrent > 120 ? "elevated" : "normal";
        statusText = simulatedCurrent > 120 ? "Slightly High Body Leakage" : "Safe via Ground Wire";
        explanation = `Because the ground wire is connected (0.12 Ω), almost all stray current goes safely into the ground wire, keeping body touch current low (${simulatedCurrent.toFixed(1)} µA).`;
      }
      secondaryLabel = "Body Touch Voltage (Sim)";
      const touchV = params.ground === "open" ? (simulatedCurrent * 0.001 * 1.0).toFixed(2) : (simulatedCurrent * 0.00012).toFixed(4);
      secondaryValue = `${touchV} V`;
      secondarySub = params.ground === "open" ? "Ground Broken Warning" : "Ground Shunt Working";
    } else if (params.mode === "patient") {
      const isoMult = params.isolation === "enabled" ? 0.45 : 3.6;
      const groundPenalty = params.ground === "open" ? 1.55 : 1.0;
      simulatedCurrent = params.leakageBaseline * isoMult * groundPenalty * vScale * fScale * faultMult * (0.75 + 0.25 * insFactor) * ripple;
      if (params.isolation === "bypassed") {
        statusCategory = "alert";
        statusText = "High Patient Current (No Isolation)";
        explanation = `Without the ECG isolation barrier, simulated patient current jumps to ${simulatedCurrent.toFixed(1)} µA. A floating isolation barrier is needed to keep the patient's heart safe from microshock.`;
      } else {
        statusCategory = simulatedCurrent > 45 ? "elevated" : "normal";
        statusText = simulatedCurrent > 45 ? "Elevated Patient Current" : "Isolation Barrier Active";
        explanation = `The floating ECG isolation barrier keeps simulated patient current low (${simulatedCurrent.toFixed(1)} µA at ${params.voltage} V / ${params.frequency} Hz), protecting the patient.`;
      }
      secondaryLabel = "Patient ECG Isolation";
      secondaryValue = params.isolation === "enabled" ? "Floating (Protected)" : "Not Isolated";
      secondarySub = `Insulation: ${insMegaOhms} MΩ`;
    } else if (params.mode === "isolation") {
      const isoReduction = params.isolation === "enabled" ? 0.22 : 2.9;
      simulatedCurrent = params.leakageBaseline * isoReduction * vScale * fScale * faultMult * ripple;
      if (params.isolation === "enabled") {
        statusCategory = "normal";
        statusText = "Isolation Transformer Active";
        explanation = `The Medical Isolation Transformer separates the monitor from direct wall ground, keeping simulated fault current very low (${simulatedCurrent.toFixed(1)} µA).`;
      } else {
        statusCategory = "alert";
        statusText = "Isolation Bypassed";
        explanation = `With isolation turned off, the monitor connects directly to wall ground reference, so simulated leakage current rises to ${simulatedCurrent.toFixed(1)} µA.`;
      }
      secondaryLabel = "Transformer Coupling";
      secondaryValue = params.isolation === "enabled" ? "1:1 Isolated" : "Direct Mains";
      secondarySub = `Frequency: ${params.frequency} Hz`;
    } else if (params.mode === "grounding") {
      const gFactor = params.ground === "connected" ? 0.35 : 3.2;
      simulatedCurrent = params.leakageBaseline * gFactor * vScale * fScale * insFactor * faultMult * ripple;
      if (params.ground === "open" || params.insulationPct < 45) {
        statusCategory = "alert";
        statusText = "Weak Grounding / Insulation";
        explanation = `Insulation health is ${params.insulationPct}% (~${insMegaOhms} MΩ) and Ground is ${params.ground === "connected" ? "Connected" : "Open"}. Weak insulation lets more current leak through (V / R_ins), raising current to ${simulatedCurrent.toFixed(1)} µA.`;
      } else {
        statusCategory = "normal";
        statusText = "Good Grounding & Insulation";
        explanation = `A connected ground wire (0.12 Ω) and strong ${params.insulationPct}% insulation (~${insMegaOhms} MΩ) keep simulated leakage low at ${simulatedCurrent.toFixed(1)} µA.`;
      }
      secondaryLabel = "Insulation Resistance";
      secondaryValue = `${insMegaOhms} MΩ`;
      secondarySub = `Ground Wire: ${params.ground === "connected" ? "0.12 Ω" : "OPEN"}`;
    }

    return {
      modeName: mode.name,
      unit: mode.unit,
      value: Number(simulatedCurrent.toFixed(1)),
      statusCategory,
      statusText,
      explanation,
      secondaryLabel,
      secondaryValue,
      secondarySub
    };
  }

  function createTelemetryChart(canvas) {
    if (!global.Chart || !canvas) return null;
    const ctx = canvas.getContext("2d");
    const labels = Array.from({ length: 24 }, (_, i) => `${i}s`);
    const data = Array(24).fill(0);

    return new global.Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Simulated Leakage Current (µA)",
            data,
            borderColor: "#00d4ff",
            backgroundColor: "rgba(0, 212, 255, 0.14)",
            borderWidth: 2.5,
            fill: true,
            tension: 0.32,
            pointRadius: 2.5,
            pointBackgroundColor: "#38bdf8"
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: {
            labels: { color: "#e2e8f0", font: { size: 13 } }
          }
        },
        scales: {
          x: {
            ticks: { color: "#cbd5e1", maxTicksLimit: 8, font: { size: 12 } },
            grid: { color: "rgba(56, 189, 248, 0.08)" }
          },
          y: {
            beginAtZero: true,
            ticks: { color: "#cbd5e1", font: { size: 12 } },
            grid: { color: "rgba(56, 189, 248, 0.12)" },
            title: {
              display: true,
              text: "Simulated Current (µA)",
              color: "#cbd5e1",
              font: { size: 12 }
            }
          }
        }
      }
    });
  }

  global.SimEngine = {
    MODES,
    validateInputs,
    computeSimulation,
    createTelemetryChart
  };
})(window);
