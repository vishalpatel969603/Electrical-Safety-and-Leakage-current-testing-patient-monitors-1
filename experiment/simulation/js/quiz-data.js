(function (global) {
  "use strict";

  const FALLBACK_PRETEST = {
  "version": 2.0,
  "questions": [
    {
      "question": "Why is electrical safety extra important for hospital patient monitors compared to normal computers?",
      "answers": {
        "a": "Patient monitors always use higher wall voltage than office computers",
        "b": "Patient monitors connect wires and sticky ECG pads directly to patients with low skin resistance",
        "c": "Patient monitors have no plastic insulation inside",
        "d": "Patient monitors only run on small batteries and never plug into wall power"
      },
      "explanations": {
        "a": "No. Patient monitors use normal AC wall power (110-240 V), just like office computers.",
        "b": "Correct! Wet ECG gel and hospital tubes lower skin resistance, making the patient more sensitive to small currents.",
        "c": "No. Medical monitors use strong safety insulation layers inside.",
        "d": "No. Monitors often have backup batteries, but they normally plug into AC wall power."
      },
      "correctAnswer": "b",
      "difficulty": "beginner"
    },
    {
      "question": "What is 'leakage current' in a patient monitor?",
      "answers": {
        "a": "Normal current used to charge the monitor battery",
        "b": "High energy shock sent by a defibrillator",
        "c": "Small unwanted current leaking across insulation or stray capacitance to ground, body, or patient leads",
        "d": "Current that lights up the display screen"
      },
      "explanations": {
        "a": "No. Battery charging current is normal working current.",
        "b": "No. A defibrillator shock is an intentional medical pulse.",
        "c": "Correct! Leakage current is small unwanted current that leaks through insulation or capacitance even without a short circuit.",
        "d": "No. Screen backlight current is normal load current."
      },
      "correctAnswer": "c",
      "difficulty": "beginner"
    },
    {
      "question": "Which shock happens when tiny microampere (uA) current reaches the heart directly through an internal hospital tube or wire?",
      "answers": {
        "a": "Macroshock",
        "b": "Microshock",
        "c": "Static spark",
        "d": "Voltage surge"
      },
      "explanations": {
        "a": "No. Macroshock enters from outside the skin.",
        "b": "Correct! Microshock skips the skin and goes straight to the heart, so even tiny microampere currents are dangerous.",
        "c": "No. Static discharge is a quick surface spark.",
        "d": "No. A voltage surge is a sudden power-line spike."
      },
      "correctAnswer": "b",
      "difficulty": "beginner"
    },
    {
      "question": "In the formula Ic = 2 * pi * f * C * V, what happens to capacitive leakage current if wall voltage V doubles?",
      "answers": {
        "a": "It becomes half",
        "b": "It stays the same",
        "c": "It doubles too",
        "d": "It becomes zero"
      },
      "explanations": {
        "a": "No. Current increases when voltage increases.",
        "b": "No. Higher voltage pushes more capacitive leakage current.",
        "c": "Correct! Ic is directly proportional to V, so doubling V doubles the leakage current.",
        "d": "No. Current is zero only when V = 0 or C = 0."
      },
      "correctAnswer": "c",
      "difficulty": "beginner"
    },
    {
      "question": "Which wire safely carries leakage current from a metal monitor body back to earth?",
      "answers": {
        "a": "Neutral wire only",
        "b": "Protective Earth (Ground / PE) wire",
        "c": "ECG chest lead wire",
        "d": "Screen video cable"
      },
      "explanations": {
        "a": "No. Neutral carries normal circuit return current, not safety ground.",
        "b": "Correct! The Protective Earth (ground) wire gives stray current a safe low-resistance path to earth.",
        "c": "No. Patient ECG wires must never be used as ground wires.",
        "d": "No. Video cables only carry display signals."
      },
      "correctAnswer": "b",
      "difficulty": "beginner"
    },
    {
      "question": "What does 'Earth Leakage Current' mean?",
      "answers": {
        "a": "Current flowing from the monitor's power circuit down the ground (PE) wire to earth",
        "b": "Current flowing between two ECG stickers on the chest",
        "c": "Wi-Fi signal inside the ICU room",
        "d": "Battery current inside a small digital thermometer"
      },
      "explanations": {
        "a": "Correct! Earth leakage current flows down the protective earth (ground) wire.",
        "b": "No. Current between patient pads is patient auxiliary current.",
        "c": "No. Wireless radio waves are not AC earth leakage.",
        "d": "No. An unplugged battery thermometer has no AC ground wire."
      },
      "correctAnswer": "a",
      "difficulty": "intermediate"
    },
    {
      "question": "Why does breaking the ground wire ('Open Earth') make Enclosure Leakage Current risky?",
      "answers": {
        "a": "Because the monitor screen becomes too bright",
        "b": "Because stray current can no longer escape through the ground wire and instead flows through a person touching the monitor",
        "c": "Because wall frequency changes to 500 Hz",
        "d": "Because ECG pads turn AC power into high voltage"
      },
      "explanations": {
        "a": "No. Screen brightness does not cause enclosure shock.",
        "b": "Correct! Without a ground wire, stray current on the metal body flows through anyone who touches it to earth.",
        "c": "No. Wall frequency stays 50 Hz or 60 Hz.",
        "d": "No. ECG pads only read tiny heart signals."
      },
      "correctAnswer": "b",
      "difficulty": "intermediate"
    },
    {
      "question": "What does a Medical Isolation Transformer do?",
      "answers": {
        "a": "Raises wall voltage to 1000 V",
        "b": "Passes AC power using magnetic coils while separating the output from direct earth ground",
        "c": "Changes smooth AC into a square wave",
        "d": "Removes the need for wire insulation"
      },
      "explanations": {
        "a": "No. It usually keeps the same 1:1 voltage level.",
        "b": "Correct! Magnetic coupling removes direct connection to wall earth, helping prevent shock loops.",
        "c": "No. It passes normal sine-wave AC power.",
        "d": "No. Good cable insulation is still needed."
      },
      "correctAnswer": "b",
      "difficulty": "intermediate"
    },
    {
      "question": "Which patient lead type has the highest floating isolation for direct heart connections?",
      "answers": {
        "a": "Type B (non-floating)",
        "b": "Type BF (Body Floating)",
        "c": "Type CF (Cardiac Floating)",
        "d": "Uninsulated Type"
      },
      "explanations": {
        "a": "No. Type B is not made for direct heart connections.",
        "b": "No. Type BF is floating for body surface contact.",
        "c": "Correct! Type CF ('Cardiac Floating') provides the highest isolation for direct heart safety.",
        "d": "No. Uninsulated connections are unsafe."
      },
      "correctAnswer": "c",
      "difficulty": "intermediate"
    },
    {
      "question": "What keeps resistive leakage current (I_R = V / R_ins) very small?",
      "answers": {
        "a": "Water or moisture inside the circuit board",
        "b": "Clean, strong insulation with very high resistance (R_ins)",
        "c": "Cracked plastic on the power cord",
        "d": "Raising the wall voltage"
      },
      "explanations": {
        "a": "No. Moisture lowers resistance and increases leakage.",
        "b": "Correct! High insulation resistance R_ins stops current from leaking through.",
        "c": "No. Cracked plastic makes leakage worse.",
        "d": "No. Higher voltage increases current."
      },
      "correctAnswer": "b",
      "difficulty": "beginner"
    },
    {
      "question": "In an Electrical Safety Analyzer, what does the measuring network represent?",
      "answers": {
        "a": "A safe electronic model of human body resistance",
        "b": "A defibrillator capacitor",
        "c": "An air pump for blood pressure cuffs",
        "d": "A wireless ECG antenna"
      },
      "explanations": {
        "a": "Correct! The analyzer uses a standard body-impedance model to measure leakage current safely.",
        "b": "No. That belongs to a defibrillator.",
        "c": "No. Blood pressure cuffs use an air pump inside the monitor.",
        "d": "No. Analyzers measure electrical safety, not radio signals."
      },
      "correctAnswer": "a",
      "difficulty": "intermediate"
    },
    {
      "question": "What important safety rule must you remember about this 3D Virtual Lab?",
      "answers": {
        "a": "This website can certify real hospital monitors as safe",
        "b": "All numbers here are learning examples only—never connect real mains power or test real devices with it",
        "c": "You should plug bare 230 V wires into your laptop",
        "d": "Real hospitals do not need calibrated test meters anymore"
      },
      "explanations": {
        "a": "No. Software simulations cannot test or certify real medical machines.",
        "b": "Correct! This is an educational 3D simulation only; real testing needs calibrated tools and trained engineers.",
        "c": "No! That is very dangerous—never touch or connect live mains wires.",
        "d": "No. Trained staff and calibrated analyzers are always required in real hospitals."
      },
      "correctAnswer": "b",
      "difficulty": "beginner"
    }
  ]
};

  const FALLBACK_POSTTEST = {
  "version": 2.0,
  "questions": [
    {
      "question": "In the Enclosure Leakage test, what happened when you changed Ground Connection to 'Open Earth'?",
      "answers": {
        "a": "Enclosure leakage dropped to zero",
        "b": "Enclosure leakage jumped much higher because current could no longer escape through the ground wire",
        "c": "The patient heart rate doubled",
        "d": "The isolation transformer raised voltage to 400 V"
      },
      "explanations": {
        "a": "No. When the ground wire breaks, stray current stays on the metal body and flows through the test probe.",
        "b": "Correct! Without a connected ground wire, chassis current has no safe escape path and passes through anyone touching it.",
        "c": "No. Ground wire status does not change the patient's heart rate.",
        "d": "No. An isolation transformer does not boost voltage to 400 V."
      },
      "correctAnswer": "b",
      "difficulty": "beginner"
    },
    {
      "question": "Which formula gives the capacitive leakage current at voltage V, frequency f, and stray capacitance C_stray?",
      "answers": {
        "a": "I_C = V / (2 * pi * f * C_stray)",
        "b": "I_C = 2 * pi * f * C_stray * V",
        "c": "I_C = C_stray / (f * V)",
        "d": "I_C = 2 * pi * C_stray / V"
      },
      "explanations": {
        "a": "No. Capacitive current increases with f, C, and V.",
        "b": "Correct! Capacitive current equals 2 * pi * f * C_stray * V.",
        "c": "No. That formula does not give current in amperes.",
        "d": "No. Voltage V and frequency f belong in the numerator."
      },
      "correctAnswer": "b",
      "difficulty": "intermediate"
    },
    {
      "question": "If you switch frequency from 50 Hz to 60 Hz at the same voltage, what happens to capacitive leakage current?",
      "answers": {
        "a": "60 Hz gives slightly higher capacitive leakage than 50 Hz",
        "b": "50 Hz is twice as large as 60 Hz",
        "c": "Frequency makes no difference",
        "d": "60 Hz makes leakage zero"
      },
      "explanations": {
        "a": "Correct! Since Ic = 2 * pi * f * C * V, raising frequency from 50 Hz to 60 Hz increases capacitive current.",
        "b": "No. Higher frequency increases capacitive current.",
        "c": "No. Frequency directly affects capacitive coupling.",
        "d": "No. 60 Hz AC still causes capacitive leakage."
      },
      "correctAnswer": "a",
      "difficulty": "intermediate"
    },
    {
      "question": "What keeps the ECG chest wires 'floating' (isolated from wall ground) inside a patient monitor?",
      "answers": {
        "a": "Connecting ECG wires directly to the wall live pin",
        "b": "An isolated power converter plus optical or magnetic signal isolators",
        "c": "A regular fuse between two ECG pads",
        "d": "A metal cooling fan"
      },
      "explanations": {
        "a": "No! That would be extremely dangerous.",
        "b": "Correct! Isolated power and optical/magnetic barriers separate the patient circuit from wall power.",
        "c": "No. Fuses only stop large overloads, not tiny microampere leakage.",
        "d": "No. Fans cool the device and do not isolate ECG signals."
      },
      "correctAnswer": "b",
      "difficulty": "intermediate"
    },
    {
      "question": "Why does turning ON the Medical Isolation Transformer reduce fault current to ground?",
      "answers": {
        "a": "It turns the monitor screen off",
        "b": "It removes the direct wire link to wall earth so a single touch cannot complete a strong ground loop",
        "c": "It makes the patient's skin infinitely thick",
        "d": "It shorts live and neutral wires together"
      },
      "explanations": {
        "a": "No. The monitor stays powered and works normally.",
        "b": "Correct! Without a direct earth reference, single-point contact cannot drive a large earth-referenced fault current.",
        "c": "No. Isolation works inside the power unit, not on the skin.",
        "d": "No. Shorting live and neutral would blow a fuse."
      },
      "correctAnswer": "b",
      "difficulty": "intermediate"
    },
    {
      "question": "What path is tested in the Patient Leakage Current simulation?",
      "answers": {
        "a": "Current flowing from the ECG patient pads through a simulated patient body to earth",
        "b": "Current inside the building wall switch only",
        "c": "Air blowing out of the monitor fan",
        "d": "Battery current when the power cord is unplugged"
      },
      "explanations": {
        "a": "Correct! Patient leakage checks how much unwanted current could flow from ECG leads through the patient to ground.",
        "b": "No. Wall switch current is building wiring, not patient leakage.",
        "c": "No. Fan airflow is for cooling.",
        "d": "No. An unplugged monitor has no AC mains leakage."
      },
      "correctAnswer": "a",
      "difficulty": "beginner"
    },
    {
      "question": "How does Double Insulation (Class II) protect users differently from Class I grounding?",
      "answers": {
        "a": "Class II uses a thicker metal ground pin",
        "b": "Class II uses two separate layers of insulation instead of relying on a ground wire",
        "c": "Class II leaves metal parts bare",
        "d": "Class II never uses plastic covers"
      },
      "explanations": {
        "a": "No. Class II protects through two insulation layers rather than a protective earth wire.",
        "b": "Correct! Double or reinforced insulation gives two independent safety barriers.",
        "c": "No. Bare live metal is unsafe.",
        "d": "No. Strong plastic cases often provide part of double insulation."
      },
      "correctAnswer": "b",
      "difficulty": "intermediate"
    },
    {
      "question": "If a ground wire becomes loose or rusty (high ground resistance R_PE), what happens during a fault?",
      "answers": {
        "a": "Touch voltage (V_touch = I_fault * R_PE) on the monitor body increases",
        "b": "Touch voltage drops to zero",
        "c": "Wire insulation automatically becomes stronger",
        "d": "Capacitive leakage disappears"
      },
      "explanations": {
        "a": "Correct! By Ohm's law, higher ground resistance R_PE creates a higher voltage on the metal enclosure during a fault.",
        "b": "No. Only very low ground resistance keeps touch voltage near zero.",
        "c": "No. A rusty ground wire does not improve insulation.",
        "d": "No. Capacitive leakage still exists whenever AC voltage is on."
      },
      "correctAnswer": "a",
      "difficulty": "advanced"
    },
    {
      "question": "Why do hospitals use a Medical Electrical Safety Analyzer instead of only a normal home multimeter?",
      "answers": {
        "a": "Home multimeters cannot read AC volts",
        "b": "Safety analyzers have a built-in human-body impedance circuit and safe fault switches (like Open Earth)",
        "c": "Safety analyzers automatically repair broken ECG cables",
        "d": "Home multimeters always show zero"
      },
      "explanations": {
        "a": "No. Multimeters read AC volts, but lack the body-impedance test network.",
        "b": "Correct! Analyzers safely simulate human body impedance and test conditions like Open Earth.",
        "c": "No. Technicians must repair or replace damaged cables.",
        "d": "No. Ordinary multimeters do not match human tissue frequency response."
      },
      "correctAnswer": "b",
      "difficulty": "intermediate"
    },
    {
      "question": "What happens to total leakage current if the monitor's insulation gets weak or wet (low R_ins)?",
      "answers": {
        "a": "Resistive leakage (V / R_ins) goes up, so total leakage increases",
        "b": "Resistive leakage drops to zero",
        "c": "Only the screen color changes",
        "d": "Leakage current becomes negative"
      },
      "explanations": {
        "a": "Correct! Lower insulation resistance R_ins lets more resistive current leak through.",
        "b": "No. Lower resistance increases current.",
        "c": "No. Weak insulation increases electrical leakage, not screen colors.",
        "d": "No. RMS current size is always zero or positive."
      },
      "correctAnswer": "a",
      "difficulty": "beginner"
    },
    {
      "question": "Why should you write down input settings in the Observation Table alongside each reading?",
      "answers": {
        "a": "Because leakage values depend on voltage, frequency, ground, and isolation settings—without them the number has no context",
        "b": "Because engineers never write units like uA",
        "c": "So you don't have to learn the theory",
        "d": "Because voltage and ground never change leakage readings"
      },
      "explanations": {
        "a": "Correct! Recording all settings lets you compare Normal vs. Fault conditions clearly.",
        "b": "No. Units like uA and MOhm are always required in engineering.",
        "c": "No. Observations support and confirm theory.",
        "d": "No. Voltage and ground status strongly change leakage values."
      },
      "correctAnswer": "a",
      "difficulty": "beginner"
    },
    {
      "question": "If a real hospital patient monitor has a damaged plug or suspected leakage problem, what is the right action?",
      "answers": {
        "a": "Use this online simulator to approve it for patients",
        "b": "Take it out of use right away and have trained biomedical staff test it with calibrated safety tools",
        "c": "Cut off the ground pin from the plug",
        "d": "Test it by touching the metal box while a patient is connected"
      },
      "explanations": {
        "a": "No. A web simulator can never approve real hospital equipment.",
        "b": "Correct! Remove faulty devices from service and let trained engineers test them with calibrated analyzers.",
        "c": "No! Removing the ground pin is very dangerous.",
        "d": "No! Never put a patient or person at shock risk."
      },
      "correctAnswer": "b",
      "difficulty": "beginner"
    }
  ]
};

  async function loadQuizJson(jsonPath, fallbackObj) {
    try {
      const response = await fetch(jsonPath, { cache: "no-store" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      if (data && Array.isArray(data.questions) && data.questions.length > 0) {
        return data;
      }
    } catch (err) {
      // Fallback ensures full functionality when opened directly via file://
    }
    return fallbackObj;
  }

  function createQuizWidget(options) {
    const { container, title, jsonPath, fallbackData, isPosttest, onComplete, getPretestScore } = options;
    let quizData = null;
    let submitted = false;
    const selections = {};

    async function init() {
      quizData = await loadQuizJson(jsonPath, fallbackData);
      render();
    }

    function getLiveScore() {
      if (!quizData) return 0;
      let s = 0;
      quizData.questions.forEach((q, idx) => {
        if (selections[idx] === q.correctAnswer) s += 1;
      });
      return s;
    }

    function updateSummaryCounts() {
      if (!quizData) return;
      const total = quizData.questions.length;
      const answered = Object.keys(selections).length;
      const liveScore = getLiveScore();
      const summaryMeta = document.getElementById(`${container.id}-meta`);
      if (summaryMeta) {
        summaryMeta.innerHTML = `Answered: <strong>${answered}</strong> / ${total} questions &nbsp;|&nbsp; Current Score: <strong>${liveScore}</strong> / ${answered}`;
      }
    }

    function applyQuestionFeedback(card, q, chosen) {
      const idx = Number(card.dataset.qindex);
      const isCorrect = chosen === q.correctAnswer;

      card.querySelectorAll(".quiz-option").forEach((label) => {
        const input = label.querySelector('input[type="radio"]');
        const key = input.value;
        label.classList.remove("correct", "incorrect");
        if (key === q.correctAnswer) {
          label.classList.add("correct");
        } else if (chosen === key && !isCorrect) {
          label.classList.add("incorrect");
        }
        input.disabled = true;
      });

      const expBox = card.querySelector(".quiz-explanation");
      if (expBox) {
        const chosenText = (q.answers[chosen] || "");
        const chosenExp = (q.explanations[chosen] || "");
        const correctOpt = q.correctAnswer.toUpperCase();
        const correctText = (q.answers[q.correctAnswer] || "");
        const correctExp = (q.explanations[q.correctAnswer] || "");

        expBox.className = `quiz-explanation show ${isCorrect ? "pass" : "fail"}`;
        if (isCorrect) {
          expBox.innerHTML = `<strong>Correct! (${correctOpt}):</strong> ${correctExp}`;
        } else {
          expBox.innerHTML = `
            <div><strong>Wrong Answer (${chosen.toUpperCase()}):</strong> ${chosenText} &mdash; ${chosenExp}</div>
            <div style="margin-top:6px;"><strong>Correct Answer is (${correctOpt}):</strong> ${correctText}</div>
            <div style="margin-top:4px;"><strong>Explanation:</strong> ${correctExp}</div>
          `;
        }
      }

      // Clear any pending warning once user answers
      if (Object.keys(selections).length === quizData.questions.length) {
        const resEl = document.getElementById(`${container.id}-result`);
        if (resEl && resEl.querySelector(".validation-box")) {
          resEl.innerHTML = "";
        }
      }
    }

    function render() {
      if (!quizData) return;
      const total = quizData.questions.length;
      const answeredCount = Object.keys(selections).length;
      const liveScore = getLiveScore();

      let html = `
        <div class="quiz-summary-bar">
          <div>
            <strong style="color:var(--vl-navy);font-size:1.12rem;">${title}</strong>
            <div id="${container.id}-meta" style="font-size:0.95rem;color:#334155;margin-top:3px;">
              Answered: <strong>${answeredCount}</strong> / ${total} questions &nbsp;|&nbsp; Current Score: <strong>${liveScore}</strong> / ${answeredCount}
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-cyan" id="${container.id}-submit">Submit Quiz</button>
            <button type="button" class="btn btn-outline" id="${container.id}-retry">Retry Quiz</button>
          </div>
        </div>
        <div id="${container.id}-result"></div>
      `;

      quizData.questions.forEach((q, idx) => {
        const chosen = selections[idx] || "";
        const hasAnswered = Boolean(chosen);
        const isCorrect = hasAnswered && chosen === q.correctAnswer;

        html += `<div class="quiz-card" data-qindex="${idx}">
          <div class="quiz-question">Q${idx + 1}. ${q.question}</div>
          <div class="quiz-options">`;

        ["a", "b", "c", "d"].forEach((key) => {
          let cls = "quiz-option";
          if (hasAnswered) {
            if (key === q.correctAnswer) cls += " correct";
            else if (chosen === key && chosen !== q.correctAnswer) cls += " incorrect";
          }
          html += `
            <label class="${cls}">
              <input type="radio" name="${container.id}-q${idx}" value="${key}" ${chosen === key ? "checked" : ""} ${hasAnswered ? "disabled" : ""}>
              <span><strong>${key.toUpperCase()}.</strong> ${q.answers[key]}</span>
            </label>
          `;
        });

        html += `</div><div class="quiz-explanation"></div></div>`;
      });

      container.innerHTML = html;

      container.querySelectorAll(".quiz-card").forEach((card) => {
        const qIdx = Number(card.dataset.qindex);
        if (selections[qIdx]) {
          applyQuestionFeedback(card, quizData.questions[qIdx], selections[qIdx]);
        }
      });

      container.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.addEventListener("change", (e) => {
          const card = e.target.closest(".quiz-card");
          const qIdx = Number(card.dataset.qindex);
          const chosen = e.target.value;
          selections[qIdx] = chosen;
          applyQuestionFeedback(card, quizData.questions[qIdx], chosen);
          updateSummaryCounts();
        });
      });

      const submitBtn = document.getElementById(`${container.id}-submit`);
      const retryBtn = document.getElementById(`${container.id}-retry`);

      submitBtn.addEventListener("click", () => {
        if (Object.keys(selections).length < total) {
          const resEl = document.getElementById(`${container.id}-result`);
          resEl.innerHTML = `<div class="validation-box show">Please answer all ${total} questions before submitting (${total - Object.keys(selections).length} remaining).</div>`;
          resEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          return;
        }
        submitted = true;
        showResult();
      });

      retryBtn.addEventListener("click", () => {
        submitted = false;
        Object.keys(selections).forEach((k) => delete selections[k]);
        render();
      });

      if (submitted) {
        showResult();
      }
    }

    function showResult() {
      const total = quizData.questions.length;
      const score = getLiveScore();
      const pct = Math.round((score / total) * 100);
      let tier = "Needs Review";
      let badgeCls = "alert";
      if (pct >= 80) {
        tier = "Excellent Mastery";
        badgeCls = "normal";
      } else if (pct >= 60) {
        tier = "Good Understanding";
        badgeCls = "elevated";
      }

      let comparisonHtml = "";
      if (isPosttest && typeof getPretestScore === "function") {
        const pre = getPretestScore();
        if (pre !== null) {
          const diff = pct - pre.pct;
          comparisonHtml = `<div style="margin-top:6px;font-size:0.95rem;color:#334155;">
            Pretest Score: <strong>${pre.score}/${pre.total} (${pre.pct}%)</strong> &rarr; Posttest Score: <strong>${score}/${total} (${pct}%)</strong>
            (${diff >= 0 ? "+" + diff : diff}% change)
          </div>`;
        }
      }

      const resEl = document.getElementById(`${container.id}-result`);
      resEl.innerHTML = `
        <div class="card" style="border-color:var(--vl-blue);margin-bottom:18px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <h3 style="margin:0 0 4px;">Final Score: ${score} / ${total} (${pct}%)</h3>
              <p style="margin:0;color:#475569;font-size:0.96rem;">Review each question's answer and explanation below, or click Retry Quiz to practice again.</p>
              ${comparisonHtml}
            </div>
            <span class="result-badge ${badgeCls}">${tier}</span>
          </div>
        </div>
      `;

      if (typeof onComplete === "function") {
        onComplete({ score, total, pct });
      }
    }

    init();
  }

  global.QuizModule = {
    FALLBACK_PRETEST,
    FALLBACK_POSTTEST,
    createQuizWidget
  };
})(window);
