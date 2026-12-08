(function () {
  "use strict";

  const SECTIONS = ["aim", "theory", "pretest", "procedure", "simulation", "posttest", "references", "feedback"];

  const progressState = {
    visited: new Set(["aim"]),
    pretestScore: null,
    posttestDone: false,
    simModesRun: new Set(),
    observationAdded: false,
    feedbackDone: false
  };

  let lab3d = null;
  let telemetryChart = null;
  let simInterval = null;
  let simRunning = false;
  let simElapsedSec = 0;
  let latestOutput = null;
  const observations = [];

  // DOM Elements
  const appShell = document.getElementById("appShell");
  const sidebar = document.getElementById("sidebar");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const rateMeBtn = document.getElementById("rateMeBtn");
  const topStarsBtn = document.getElementById("topStarsBtn");
  const reportBugBtn = document.getElementById("reportBugBtn");
  const bugModal = document.getElementById("bugModal");
  const closeBugBtn = document.getElementById("closeBugBtn");
  const bugReportForm = document.getElementById("bugReportForm");
  const bugSuccessMsg = document.getElementById("bugSuccessMsg");
  const navButtons = document.querySelectorAll(".nav-item");
  const sectionPanels = document.querySelectorAll(".section-panel");
  const progressFill = document.getElementById("progressFill");
  const progressPercent = document.getElementById("progressPercent");

  // Simulation Controls
  const modeTabs = document.querySelectorAll(".mode-tab");
  const testTypeSelect = document.getElementById("testTypeSelect");
  const modeIntroTitle = document.getElementById("modeIntroTitle");
  const modeIntroText = document.getElementById("modeIntroText");
  const modeRequiredBadge = document.getElementById("modeRequiredBadge");
  const hudPathLabel = document.getElementById("hudPathLabel");

  const voltageInput = document.getElementById("voltageInput");
  const voltageSlider = document.getElementById("voltageSlider");
  const voltageTag = document.getElementById("voltageTag");
  const frequencySelect = document.getElementById("frequencySelect");
  const conditionSelect = document.getElementById("conditionSelect");
  const groundSelect = document.getElementById("groundSelect");
  const isolationSelect = document.getElementById("isolationSelect");
  const leakageOverrideInput = document.getElementById("leakageOverrideInput");
  const leakageOverrideSlider = document.getElementById("leakageOverrideSlider");
  const leakageOverrideTag = document.getElementById("leakageOverrideTag");
  const insulationSlider = document.getElementById("insulationSlider");
  const insulationTag = document.getElementById("insulationTag");
  const validationBox = document.getElementById("validationBox");

  const startSimBtn = document.getElementById("startSimBtn");
  const stopSimBtn = document.getElementById("stopSimBtn");
  const resetSimBtn = document.getElementById("resetSimBtn");

  const simStatusDot = document.getElementById("simStatusDot");
  const simStatusText = document.getElementById("simStatusText");
  const metricPrimaryLabel = document.getElementById("metricPrimaryLabel");
  const metricPrimaryValue = document.getElementById("metricPrimaryValue");
  const metricSecondaryLabel = document.getElementById("metricSecondaryLabel");
  const metricSecondaryValue = document.getElementById("metricSecondaryValue");
  const metricSecondarySub = document.getElementById("metricSecondarySub");
  const resultBadge = document.getElementById("resultBadge");
  const resultInterpretation = document.getElementById("resultInterpretation");

  const inspectorTitle = document.getElementById("inspectorTitle");
  const inspectorDesc = document.getElementById("inspectorDesc");
  const inspectorTag = document.getElementById("inspectorTag");

  // Observation Elements
  const studentNoteInput = document.getElementById("studentNoteInput");
  const addObservationBtn = document.getElementById("addObservationBtn");
  const clearObsBtn = document.getElementById("clearObsBtn");
  const exportObsBtn = document.getElementById("exportObsBtn");
  const observationTbody = document.getElementById("observationTbody");

  // Modal Elements
  const disclaimerModal = document.getElementById("disclaimerModal");
  const openDisclaimerBtn = document.getElementById("openDisclaimerBtn");
  const closeDisclaimerBtn = document.getElementById("closeDisclaimerBtn");

  function updateProgressUI() {
    let points = progressState.visited.size; // max 8
    if (progressState.pretestScore !== null) points += 1;
    if (progressState.simModesRun.size >= 1) points += 1;
    if (progressState.observationAdded) points += 1;
    if (progressState.posttestDone) points += 1;
    if (progressState.feedbackDone) points += 1;

    const totalPoints = 13;
    const pct = Math.min(100, Math.round((points / totalPoints) * 100));
    progressFill.style.width = `${pct}%`;
    progressPercent.textContent = `${pct}%`;

    navButtons.forEach((btn) => {
      const sec = btn.dataset.section;
      if (progressState.visited.has(sec)) {
        btn.classList.add("done");
      }
    });
  }

  function switchSection(sectionId) {
    if (!SECTIONS.includes(sectionId)) return;
    progressState.visited.add(sectionId);

    navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionId);
    });
    sectionPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `sec-${sectionId}`);
    });

    if (sidebar.classList.contains("open")) {
      sidebar.classList.remove("open");
    }

    if (sectionId === "simulation" && lab3d) {
      setTimeout(() => lab3d.resize(), 60);
    }

    updateProgressUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.jump));
  });

  mobileMenuBtn.addEventListener("click", () => {
    if (window.innerWidth <= 860) {
      sidebar.classList.toggle("open");
    } else if (appShell) {
      appShell.classList.toggle("sidebar-collapsed");
      if (lab3d) setTimeout(() => lab3d.resize(), 220);
    }
  });

  if (rateMeBtn) {
    rateMeBtn.addEventListener("click", () => switchSection("feedback"));
  }
  if (topStarsBtn) {
    topStarsBtn.addEventListener("click", () => switchSection("feedback"));
  }
  if (reportBugBtn && bugModal) {
    reportBugBtn.addEventListener("click", () => {
      bugSuccessMsg.classList.remove("show");
      bugModal.classList.add("open");
    });
    closeBugBtn.addEventListener("click", () => bugModal.classList.remove("open"));
    bugModal.addEventListener("click", (e) => {
      if (e.target === bugModal) bugModal.classList.remove("open");
    });
    bugReportForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!document.getElementById("bugDescInput").value.trim()) return;
      bugSuccessMsg.classList.add("show");
      document.getElementById("bugDescInput").value = "";
    });
  }

  // Disclaimer Modal
  openDisclaimerBtn.addEventListener("click", () => disclaimerModal.classList.add("open"));
  closeDisclaimerBtn.addEventListener("click", () => disclaimerModal.classList.remove("open"));
  disclaimerModal.addEventListener("click", (e) => {
    if (e.target === disclaimerModal) disclaimerModal.classList.remove("open");
  });

  // Read Current Form Parameters
  function getParams() {
    return {
      mode: testTypeSelect.value,
      voltage: Number(voltageInput.value),
      frequency: Number(frequencySelect.value),
      condition: conditionSelect.value,
      ground: groundSelect.value,
      isolation: isolationSelect.value,
      leakageBaseline: Number(leakageOverrideInput.value),
      insulationPct: Number(insulationSlider.value)
    };
  }

  function applyModeMetadata(modeKey, resetDefaults) {
    const mode = window.SimEngine.MODES[modeKey];
    if (!mode) return;

    testTypeSelect.value = modeKey;
    modeTabs.forEach((t) => t.classList.toggle("active", t.dataset.mode === modeKey));

    modeIntroTitle.textContent = mode.name;
    modeIntroText.textContent = mode.intro;
    modeRequiredBadge.textContent = mode.focusBadge;
    hudPathLabel.textContent = mode.pathLabel;
    metricPrimaryLabel.textContent = mode.primaryLabel;

    if (resetDefaults) {
      voltageInput.value = mode.defaultVoltage;
      voltageSlider.value = mode.defaultVoltage;
      voltageTag.textContent = `${mode.defaultVoltage} V`;
      leakageOverrideInput.value = mode.defaultLeakage;
      leakageOverrideSlider.value = mode.defaultLeakage;
      leakageOverrideTag.textContent = `${mode.defaultLeakage} µA`;
    }

    if (lab3d) {
      lab3d.updateState({
        mode: modeKey,
        selectedKey: null,
        ground: groundSelect.value,
        isolation: isolationSelect.value,
        voltage: Number(voltageInput.value),
        frequency: Number(frequencySelect.value)
      });
    }
  }

  function validateAndShowErrors() {
    const params = getParams();
    const errors = window.SimEngine.validateInputs(params);
    if (errors.length > 0) {
      validationBox.innerHTML = errors.map((e) => `<div>&bull; ${e}</div>`).join("");
      validationBox.classList.add("show");
      return null;
    }
    validationBox.classList.remove("show");
    validationBox.innerHTML = "";
    return params;
  }

  function pushChartPoint(val) {
    if (!telemetryChart) return;
    const ds = telemetryChart.data.datasets[0].data;
    const labels = telemetryChart.data.labels;
    ds.shift();
    ds.push(val);
    labels.shift();
    labels.push(`${simElapsedSec}s`);
    telemetryChart.update();
  }

  function renderSimulationTick() {
    const params = validateAndShowErrors();
    if (!params) {
      stopSimulation();
      return;
    }
    simElapsedSec += 1;
    const out = window.SimEngine.computeSimulation(params, simElapsedSec);
    latestOutput = { params, out };

    metricPrimaryValue.textContent = `${out.value.toFixed(1)} ${out.unit}`;
    metricSecondaryLabel.textContent = out.secondaryLabel;
    metricSecondaryValue.textContent = out.secondaryValue;
    metricSecondarySub.textContent = out.secondarySub;

    resultBadge.className = `result-badge ${out.statusCategory}`;
    resultBadge.textContent = out.statusText;
    resultInterpretation.textContent = out.explanation;

    pushChartPoint(out.value);

    if (lab3d) {
      lab3d.updateState({
        mode: params.mode,
        running: true,
        ground: params.ground,
        isolation: params.isolation,
        voltage: params.voltage,
        frequency: params.frequency,
        reading: out.value,
        unit: out.unit,
        statusCategory: out.statusCategory
      });
    }
  }

  function startSimulation() {
    const params = validateAndShowErrors();
    if (!params) return;

    if (simInterval) clearInterval(simInterval);
    simRunning = true;
    progressState.simModesRun.add(params.mode);
    updateProgressUI();

    simStatusDot.classList.add("running");
    simStatusText.textContent = `Running — ${window.SimEngine.MODES[params.mode].shortName}`;

    renderSimulationTick();
    simInterval = setInterval(renderSimulationTick, 900);
  }

  function stopSimulation() {
    simRunning = false;
    if (simInterval) {
      clearInterval(simInterval);
      simInterval = null;
    }
    simStatusDot.classList.remove("running");
    simStatusText.textContent = "Stopped";
    if (lab3d) {
      lab3d.updateState({ running: false });
    }
  }

  function resetSimulation() {
    stopSimulation();
    simElapsedSec = 0;
    latestOutput = null;
    validationBox.classList.remove("show");

    const modeKey = testTypeSelect.value;
    conditionSelect.value = "normal";
    groundSelect.value = "connected";
    isolationSelect.value = "enabled";
    frequencySelect.value = "50";
    insulationSlider.value = 96;
    insulationTag.textContent = "96%";
    applyModeMetadata(modeKey, true);

    simStatusText.textContent = "Ready — Idle";
    metricPrimaryValue.textContent = "0.0 µA";
    metricSecondaryValue.textContent = "0.0";
    metricSecondarySub.textContent = "Awaiting run";
    resultBadge.className = "result-badge normal";
    resultBadge.textContent = "Awaiting Simulation";
    resultInterpretation.textContent = "Select a test mode, verify the simulated input parameters, and click Start Simulation to observe animated current paths and interpret the simulated educational reading.";

    if (telemetryChart) {
      telemetryChart.data.datasets[0].data = Array(24).fill(0);
      telemetryChart.data.labels = Array.from({ length: 24 }, (_, i) => `${i}s`);
      telemetryChart.update();
    }

    if (lab3d) {
      lab3d.updateState({
        mode: modeKey,
        running: false,
        ground: "connected",
        isolation: "enabled",
        voltage: Number(voltageInput.value),
        frequency: Number(frequencySelect.value),
        reading: 0,
        statusCategory: "normal",
        selectedKey: null
      });
      lab3d.focusPreset("reset");
    }
  }

  // Sync Inputs & Sliders
  voltageSlider.addEventListener("input", () => {
    voltageInput.value = voltageSlider.value;
    voltageTag.textContent = `${voltageSlider.value} V`;
    if (simRunning) renderSimulationTick();
    else validateAndShowErrors();
  });

  voltageInput.addEventListener("input", () => {
    const v = Number(voltageInput.value);
    if (!Number.isNaN(v) && v >= 100 && v <= 250) {
      voltageSlider.value = v;
      voltageTag.textContent = `${v} V`;
    }
    if (simRunning) renderSimulationTick();
    else validateAndShowErrors();
  });

  leakageOverrideSlider.addEventListener("input", () => {
    leakageOverrideInput.value = leakageOverrideSlider.value;
    leakageOverrideTag.textContent = `${leakageOverrideSlider.value} µA`;
    if (simRunning) renderSimulationTick();
    else validateAndShowErrors();
  });

  leakageOverrideInput.addEventListener("input", () => {
    const v = Number(leakageOverrideInput.value);
    if (!Number.isNaN(v) && v >= 5 && v <= 1000) {
      leakageOverrideSlider.value = v;
      leakageOverrideTag.textContent = `${v} µA`;
    }
    if (simRunning) renderSimulationTick();
    else validateAndShowErrors();
  });

  insulationSlider.addEventListener("input", () => {
    insulationTag.textContent = `${insulationSlider.value}%`;
    if (simRunning) renderSimulationTick();
  });

  [frequencySelect, conditionSelect, groundSelect, isolationSelect].forEach((el) => {
    el.addEventListener("change", () => {
      if (simRunning) renderSimulationTick();
      else if (lab3d) {
        lab3d.updateState({
          ground: groundSelect.value,
          isolation: isolationSelect.value,
          frequency: Number(frequencySelect.value)
        });
      }
    });
  });

  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      applyModeMetadata(tab.dataset.mode, true);
      if (simRunning) renderSimulationTick();
    });
  });

  testTypeSelect.addEventListener("change", () => {
    applyModeMetadata(testTypeSelect.value, true);
    if (simRunning) renderSimulationTick();
  });

  startSimBtn.addEventListener("click", startSimulation);
  stopSimBtn.addEventListener("click", stopSimulation);
  resetSimBtn.addEventListener("click", resetSimulation);

  // Camera buttons
  document.getElementById("camZoomInBtn").addEventListener("click", () => lab3d && lab3d.zoomIn());
  document.getElementById("camZoomOutBtn").addEventListener("click", () => lab3d && lab3d.zoomOut());
  document.getElementById("camResetBtn").addEventListener("click", () => lab3d && lab3d.focusPreset("reset"));
  document.getElementById("camFocusPatientBtn").addEventListener("click", () => lab3d && lab3d.focusPreset("patient"));
  document.getElementById("camFocusAnalyzerBtn").addEventListener("click", () => lab3d && lab3d.focusPreset("analyzer"));

  // Observation Table Logic
  function renderObservations() {
    if (observations.length === 0) {
      observationTbody.innerHTML = `
        <tr id="obsEmptyRow">
          <td colspan="7" style="text-align:center;color:var(--slate-400);padding:20px;">
            No observations recorded yet. Run a simulation and click "Add to Observation Table".
          </td>
        </tr>`;
      return;
    }

    observationTbody.innerHTML = observations.map((row, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${row.testName}</strong></td>
        <td>${row.inputSummary}</td>
        <td style="font-family:Consolas,monospace;color:var(--cyan);font-weight:700;">${row.measurement}</td>
        <td><span class="result-badge ${row.statusCategory}">${row.resultText}</span></td>
        <td>${row.note}</td>
        <td><button type="button" class="btn btn-danger btn-sm" data-del-obs="${idx}">Delete</button></td>
      </tr>
    `).join("");

    observationTbody.querySelectorAll("[data-del-obs]").forEach((btn) => {
      btn.addEventListener("click", () => {
        observations.splice(Number(btn.dataset.delObs), 1);
        renderObservations();
      });
    });
  }

  addObservationBtn.addEventListener("click", () => {
    const params = validateAndShowErrors();
    if (!params) return;

    const current = latestOutput && latestOutput.params.mode === params.mode
      ? latestOutput.out
      : window.SimEngine.computeSimulation(params, simElapsedSec || 1);

    const note = studentNoteInput.value.trim() || "Observed simulated current path and telemetry reading.";
    observations.push({
      testName: current.modeName,
      inputSummary: `${params.voltage} V, ${params.frequency} Hz, ${params.condition === "single_fault" ? "Single Fault" : "Normal"}, Ground: ${params.ground}, Iso: ${params.isolation}`,
      measurement: `${current.value.toFixed(1)} ${current.unit}`,
      resultText: current.statusText,
      statusCategory: current.statusCategory,
      note
    });

    studentNoteInput.value = "";
    progressState.observationAdded = true;
    updateProgressUI();
    renderObservations();
  });

  clearObsBtn.addEventListener("click", () => {
    observations.length = 0;
    renderObservations();
  });

  exportObsBtn.addEventListener("click", () => {
    if (observations.length === 0) return;
    const header = ["#", "Test Name", "Input Parameters", "Simulated Measurement", "Result", "Student Observation"];
    const lines = [header.join(",")];
    observations.forEach((r, i) => {
      const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
      lines.push([i + 1, esc(r.testName), esc(r.inputSummary), esc(r.measurement), esc(r.resultText), esc(r.note)].join(","));
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "electrical-safety-observations.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  // Feedback Form
  const feedbackForm = document.getElementById("feedbackForm");
  const feedbackErrorBox = document.getElementById("feedbackErrorBox");
  const feedbackSuccessBox = document.getElementById("feedbackSuccessBox");
  const feedbackSummaryText = document.getElementById("feedbackSummaryText");

  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fbName").value.trim();
    const email = document.getElementById("fbEmail").value.trim();
    const rating = document.getElementById("fbRating").value;
    const content = document.getElementById("fbContent").value;
    const simExp = document.getElementById("fbSimExp").value;

    const errs = [];
    if (!name) errs.push("Please enter your Student Name.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push("Please enter a valid Email address or leave it blank.");
    if (!rating) errs.push("Please select an Experiment Rating.");
    if (!content) errs.push("Please select Content Quality.");
    if (!simExp) errs.push("Please select 3D Simulation Experience.");

    if (errs.length > 0) {
      feedbackErrorBox.innerHTML = errs.map((x) => `<div>&bull; ${x}</div>`).join("");
      feedbackErrorBox.classList.add("show");
      feedbackSuccessBox.classList.remove("show");
      return;
    }

    feedbackErrorBox.classList.remove("show");
    feedbackSummaryText.textContent = `Submitted by ${name} | Rating: ${rating}/5 | Content: ${content} | Simulation: ${simExp}.`;
    feedbackSuccessBox.classList.add("show");
    progressState.feedbackDone = true;
    updateProgressUI();
  });

  // Initialize Quizzes, Chart, and 3D Lab
  function initApp() {
    window.QuizModule.createQuizWidget({
      container: document.getElementById("pretestContainer"),
      title: "Pretest Evaluation",
      jsonPath: "../pretest.json",
      fallbackData: window.QuizModule.FALLBACK_PRETEST,
      isPosttest: false,
      onComplete: (res) => {
        progressState.pretestScore = res;
        updateProgressUI();
      }
    });

    window.QuizModule.createQuizWidget({
      container: document.getElementById("posttestContainer"),
      title: "Posttest Evaluation",
      jsonPath: "../posttest.json",
      fallbackData: window.QuizModule.FALLBACK_POSTTEST,
      isPosttest: true,
      getPretestScore: () => progressState.pretestScore,
      onComplete: () => {
        progressState.posttestDone = true;
        updateProgressUI();
      }
    });

    telemetryChart = window.SimEngine.createTelemetryChart(document.getElementById("telemetryChart"));

    lab3d = window.Lab3D.createLab3D({
      canvas: document.getElementById("lab3dCanvas"),
      onInspectComponent: (info) => {
        inspectorTitle.textContent = info.title;
        inspectorDesc.textContent = info.desc;
        inspectorTag.textContent = info.tag;
      }
    });

    applyModeMetadata("earth", true);
    updateProgressUI();
  }

  document.addEventListener("DOMContentLoaded", initApp);
})();
