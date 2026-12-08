(function (global) {
  "use strict";

  const COMPONENT_INFO = {
    monitor: {
      title: "3D Patient Monitor (Hospital Unit)",
      tag: "Main Device",
      desc: "Shows heart beat (ECG), oxygen (SpO2), and blood pressure. Plugs into AC power and has an outer metal body and internal safety insulation."
    },
    ecgScreen: {
      title: "Live Simulated ECG Display",
      tag: "Vital Signs Screen",
      desc: "Shows the moving green ECG heart wave, heart rate (72 BPM), and the active leakage test reading at the bottom."
    },
    electrodes: {
      title: "Patient Cable & ECG Pads (RA, LA, LL)",
      tag: "Patient Wires",
      desc: "Wires and pads that stick onto the patient's chest. Checked during the Patient Leakage Current test."
    },
    transformer: {
      title: "Medical Isolation Transformer",
      tag: "Power Isolation",
      desc: "Passes AC power safely using magnetic coils without a direct wire to wall ground, helping stop electric shock loops."
    },
    analyzer: {
      title: "Electrical Safety Analyzer",
      tag: "Test Meter",
      desc: "A special biomedical meter that checks earth, body, and patient leakage currents using a safe built-in human body model."
    },
    ground: {
      title: "Ground Wire & Earth Box (PE)",
      tag: "Safety Ground",
      desc: "Connects the monitor's metal body safely to earth. Switch Ground to 'Open Earth' to see what happens when this wire breaks."
    }
  };

  function createLab3D(options) {
    const { canvas, onInspectComponent } = options;
    if (!global.THREE || !canvas) return null;
    const THREE = global.THREE;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x061022);
    scene.fog = new THREE.Fog(0x061022, 16, 36);

    const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 100);
    camera.position.set(0.2, 5.2, 8.8);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0, 1.05, 0.2);
    controls.minDistance = 4.0;
    controls.maxDistance = 16.0;
    controls.maxPolarAngle = Math.PI * 0.48;

    // Biomedical Lab Lighting
    const hemiLight = new THREE.HemisphereLight(0x88ccff, 0x0b162c, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
    keyLight.position.set(6, 10, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x00d4ff, 0.75, 16);
    cyanRim.position.set(-4.5, 4.2, -3.5);
    scene.add(cyanRim);

    const blueFill = new THREE.PointLight(0x2563eb, 0.55, 16);
    blueFill.position.set(4.5, 3.0, 4.0);
    scene.add(blueFill);

    // Workbench & Grid
    const benchGroup = new THREE.Group();
    const benchTop = new THREE.Mesh(
      new THREE.BoxGeometry(11.6, 0.28, 6.2),
      new THREE.MeshStandardMaterial({ color: 0x0f1f3d, roughness: 0.45, metalness: 0.25 })
    );
    benchTop.position.set(0, -0.14, 0.2);
    benchTop.receiveShadow = true;
    benchGroup.add(benchTop);

    const benchTrim = new THREE.Mesh(
      new THREE.BoxGeometry(11.72, 0.08, 6.32),
      new THREE.MeshStandardMaterial({ color: 0x1e6fd9, roughness: 0.3, metalness: 0.65 })
    );
    benchTrim.position.set(0, -0.02, 0.2);
    benchGroup.add(benchTrim);

    const grid = new THREE.GridHelper(11.4, 22, 0x00d4ff, 0x16325c);
    grid.position.set(0, 0.01, 0.2);
    grid.material.opacity = 0.28;
    grid.material.transparent = true;
    benchGroup.add(grid);
    scene.add(benchGroup);

    // Interactive Object Registry
    const clickableRoots = [];
    const componentMeshes = {};

    function registerComponent(key, meshOrGroup) {
      meshOrGroup.userData.componentKey = key;
      meshOrGroup.traverse((child) => {
        if (child.isMesh) {
          child.userData.componentKey = key;
          child.castShadow = true;
          child.receiveShadow = true;
          clickableRoots.push(child);
        }
      });
      componentMeshes[key] = meshOrGroup;
    }

    // 1. PATIENT MONITOR (Center)
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(0, 0, -0.4);

    const monitorBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.14, 1.15),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 })
    );
    monitorBase.position.y = 0.07;
    monitorGroup.add(monitorBase);

    const monitorBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 1.85, 0.95),
      new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.35, metalness: 0.15 })
    );
    monitorBody.position.set(0, 1.08, 0);
    monitorGroup.add(monitorBody);

    const monitorBezel = new THREE.Mesh(
      new THREE.BoxGeometry(2.34, 1.54, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x0b1324, roughness: 0.3, metalness: 0.4 })
    );
    monitorBezel.position.set(0, 1.12, 0.47);
    monitorGroup.add(monitorBezel);

    // Handle on top
    const handleBar = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.1, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x1e6fd9, roughness: 0.3, metalness: 0.5 })
    );
    handleBar.position.set(0, 2.12, 0);
    monitorGroup.add(handleBar);

    // Live ECG Canvas Texture
    const ecgCanvas = document.createElement("canvas");
    ecgCanvas.width = 512;
    ecgCanvas.height = 340;
    const ecgCtx = ecgCanvas.getContext("2d");
    const ecgTexture = new THREE.CanvasTexture(ecgCanvas);
    const ecgScreenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.14, 1.36),
      new THREE.MeshBasicMaterial({ map: ecgTexture })
    );
    ecgScreenMesh.position.set(0, 1.12, 0.515);
    monitorGroup.add(ecgScreenMesh);

    // Applied-part port block on front-right of monitor
    const ecgPort = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.24, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x00d4ff, emissive: 0x004466, roughness: 0.3 })
    );
    ecgPort.position.set(0.92, 0.38, 0.48);
    monitorGroup.add(ecgPort);

    // Chassis Ground Lug on left side of monitor
    const chassisLug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.16, 16),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.8, roughness: 0.2 })
    );
    chassisLug.rotation.z = Math.PI / 2;
    chassisLug.position.set(-1.32, 0.42, 0);
    monitorGroup.add(chassisLug);

    scene.add(monitorGroup);
    registerComponent("monitor", monitorGroup);
    ecgScreenMesh.userData.componentKey = "ecgScreen";
    componentMeshes.ecgScreen = ecgScreenMesh;

    // 2. ISOLATION TRANSFORMER (Left)
    const transformerGroup = new THREE.Group();
    transformerGroup.position.set(-3.4, 0, -0.3);

    const txBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 1.15, 1.25),
      new THREE.MeshStandardMaterial({ color: 0x16325c, roughness: 0.35, metalness: 0.45 })
    );
    txBox.position.y = 0.58;
    transformerGroup.add(txBox);

    const txWindow = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.55, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x071124, roughness: 0.2 })
    );
    txWindow.position.set(0, 0.66, 0.62);
    transformerGroup.add(txWindow);

    const txCoilPrimary = new THREE.Mesh(
      new THREE.TorusGeometry(0.18, 0.055, 12, 24),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.25 })
    );
    txCoilPrimary.position.set(-0.24, 0.66, 0.65);
    transformerGroup.add(txCoilPrimary);

    const txCoilSecondary = new THREE.Mesh(
      new THREE.TorusGeometry(0.18, 0.055, 12, 24),
      new THREE.MeshStandardMaterial({ color: 0x00d4ff, emissive: 0x004c66, metalness: 0.7, roughness: 0.25 })
    );
    txCoilSecondary.position.set(0.24, 0.66, 0.65);
    transformerGroup.add(txCoilSecondary);

    const txLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.9 })
    );
    txLed.position.set(0.55, 1.0, 0.63);
    transformerGroup.add(txLed);

    scene.add(transformerGroup);
    registerComponent("transformer", transformerGroup);

    // 3. ELECTRICAL SAFETY ANALYZER (Right)
    const analyzerGroup = new THREE.Group();
    analyzerGroup.position.set(3.4, 0, -0.2);

    const anBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 1.05, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.4 })
    );
    anBox.position.y = 0.53;
    analyzerGroup.add(anBox);

    const anCanvas = document.createElement("canvas");
    anCanvas.width = 360;
    anCanvas.height = 180;
    const anCtx = anCanvas.getContext("2d");
    const anTexture = new THREE.CanvasTexture(anCanvas);

    const anScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.35, 0.58),
      new THREE.MeshBasicMaterial({ map: anTexture })
    );
    anScreen.position.set(0, 0.7, 0.66);
    analyzerGroup.add(anScreen);

    // Analyzer test jacks (Ground, Enclosure, Patient)
    [
      { x: -0.45, color: 0x10b981 },
      { x: 0.0, color: 0xf59e0b },
      { x: 0.45, color: 0xf43f5e }
    ].forEach((jack) => {
      const jMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.09, 16),
        new THREE.MeshStandardMaterial({ color: jack.color, metalness: 0.6, roughness: 0.3 })
      );
      jMesh.rotation.x = Math.PI / 2;
      jMesh.position.set(jack.x, 0.24, 0.66);
      analyzerGroup.add(jMesh);
    });

    scene.add(analyzerGroup);
    registerComponent("analyzer", analyzerGroup);

    // 4. PROTECTIVE EARTH GROUND BUS & WALL OUTLET (Rear Left)
    const groundGroup = new THREE.Group();
    groundGroup.position.set(-3.4, 0, 1.65);

    const busBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.32, 0.65),
      new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.4, metalness: 0.35 })
    );
    busBlock.position.y = 0.16;
    groundGroup.add(busBlock);

    const groundLug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16),
      new THREE.MeshStandardMaterial({ color: 0x34d399, metalness: 0.75, roughness: 0.2 })
    );
    groundLug.position.set(0, 0.38, 0);
    groundGroup.add(groundLug);

    // Open-Earth Indicator Ring (glows red/amber when Ground is Open)
    const openEarthAlertMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.035, 10, 24),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.9 })
    );
    openEarthAlertMesh.rotation.x = Math.PI / 2;
    openEarthAlertMesh.position.set(0, 0.42, 0);
    openEarthAlertMesh.visible = false;
    groundGroup.add(openEarthAlertMesh);

    scene.add(groundGroup);
    registerComponent("ground", groundGroup);

    // 5. PATIENT PHANTOM PAD & ECG ELECTRODES (Front Center-Right)
    const electrodesGroup = new THREE.Group();
    electrodesGroup.position.set(0.95, 0, 1.75);

    const patientPad = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.22, 1.18),
      new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.55, metalness: 0.1 })
    );
    patientPad.position.y = 0.11;
    electrodesGroup.add(patientPad);

    const phantomSilhouette = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.46, 0.14, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 })
    );
    phantomSilhouette.scale.set(1.5, 1, 1.0);
    phantomSilhouette.position.set(0, 0.26, 0);
    electrodesGroup.add(phantomSilhouette);

    [
      { x: -0.35, z: -0.15, color: 0xf8fafc },
      { x: 0.35, z: -0.15, color: 0xfacc15 },
      { x: 0.0, z: 0.24, color: 0xef4444 }
    ].forEach((el) => {
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.12, 0.08, 18),
        new THREE.MeshStandardMaterial({ color: el.color, metalness: 0.4, roughness: 0.3 })
      );
      disc.position.set(el.x, 0.35, el.z);
      electrodesGroup.add(disc);
    });

    scene.add(electrodesGroup);
    registerComponent("electrodes", electrodesGroup);

    // STATIC CABLES (Mains, ECG Trunk, Ground Wire)
    function makeCable(points, color, radius) {
      const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
      const geo = new THREE.TubeGeometry(curve, 36, radius || 0.035, 10, false);
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.25 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      scene.add(mesh);
      return { mesh, curve };
    }

    // Transformer -> Monitor Power Cord
    makeCable([[-2.62, 0.5, -0.3], [-1.95, 0.15, -0.35], [-1.28, 0.35, -0.4]], 0x3b82f6, 0.04);
    // Monitor -> Patient Electrodes ECG Trunk
    makeCable([[0.92, 0.38, 0.14], [1.05, 0.24, 0.95], [0.95, 0.36, 1.6]], 0x22d3ee, 0.038);
    // Monitor Chassis -> Ground Bus PE Wire
    const peCableObj = makeCable([[-1.32, 0.42, -0.4], [-2.2, 0.12, 0.65], [-3.4, 0.38, 1.65]], 0x10b981, 0.032);
    // Analyzer -> Ground Bus
    makeCable([[2.95, 0.24, 0.46], [1.1, 0.08, 1.35], [-3.4, 0.35, 1.65]], 0x10b981, 0.025);

    // ANIMATED CURRENT FLOW PATHS PER MODE
    const pathDefinitions = {
      earth: {
        color: 0x00d4ff,
        points: [[-3.4, 0.55, -0.3], [-1.32, 0.42, -0.4], [-2.2, 0.14, 0.65], [-3.4, 0.4, 1.65], [2.95, 0.24, 0.46]]
      },
      enclosure: {
        color: 0xf59e0b,
        points: [[0, 0.85, -0.35], [1.3, 0.55, -0.35], [2.4, 0.38, 0.1], [3.4, 0.24, 0.46], [2.95, 0.24, 0.46]]
      },
      patient: {
        color: 0xf43f5e,
        points: [[0.92, 0.38, 0.14], [1.05, 0.26, 0.95], [0.95, 0.38, 1.75], [2.4, 0.25, 1.2], [3.85, 0.24, 0.46]]
      },
      isolation: {
        color: 0x38bdf8,
        points: [[-3.4, 0.66, 0.32], [-2.2, 0.25, -0.35], [-0.4, 0.65, -0.4], [0.92, 0.38, 0.14]]
      },
      grounding: {
        color: 0x34d399,
        points: [[-1.32, 0.42, -0.4], [-2.2, 0.14, 0.65], [-3.4, 0.4, 1.65], [1.1, 0.1, 1.35], [2.95, 0.24, 0.46]]
      }
    };

    const flowGroup = new THREE.Group();
    scene.add(flowGroup);

    const pulseSpheres = [];
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x00d4ff })
      );
      s.visible = false;
      flowGroup.add(s);
      pulseSpheres.push(s);
    }

    let activeGlowTube = null;
    let activeCurve = null;

    function rebuildActivePath(modeKey, isRunning, isAlert) {
      if (activeGlowTube) {
        flowGroup.remove(activeGlowTube);
        activeGlowTube.geometry.dispose();
        activeGlowTube.material.dispose();
        activeGlowTube = null;
      }
      const def = pathDefinitions[modeKey] || pathDefinitions.earth;
      activeCurve = new THREE.CatmullRomCurve3(def.points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
      const tubeColor = isAlert ? 0xef4444 : def.color;
      const tubeGeo = new THREE.TubeGeometry(activeCurve, 48, 0.048, 10, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: tubeColor,
        transparent: true,
        opacity: isRunning ? 0.85 : 0.25
      });
      activeGlowTube = new THREE.Mesh(tubeGeo, tubeMat);
      flowGroup.add(activeGlowTube);

      pulseSpheres.forEach((s) => {
        s.material.color.setHex(tubeColor);
        s.visible = isRunning;
      });
    }

    // State synced from app
    const simState = {
      mode: "earth",
      running: false,
      ground: "connected",
      isolation: "enabled",
      voltage: 230,
      frequency: 50,
      reading: 0,
      unit: "µA",
      statusCategory: "normal",
      selectedKey: null
    };

    function applyVisualHighlights() {
      const targetKey = simState.selectedKey || (global.SimEngine && global.SimEngine.MODES[simState.mode]?.highlightTarget);
      Object.keys(componentMeshes).forEach((key) => {
        const obj = componentMeshes[key];
        const isHighlighted = key === targetKey;
        obj.traverse((child) => {
          if (child.isMesh && child.material && child.material.emissive && child !== txLed && child !== openEarthAlertMesh) {
            child.material.emissive.setHex(isHighlighted ? 0x0b4f75 : 0x000000);
            child.material.emissiveIntensity = isHighlighted ? 0.65 : 0;
          }
        });
      });

      // Visual state for Open Earth & Isolation
      const groundOpen = simState.ground === "open";
      openEarthAlertMesh.visible = groundOpen;
      peCableObj.mesh.material.color.setHex(groundOpen ? 0xef4444 : 0x10b981);
      txLed.material.color.setHex(simState.isolation === "enabled" ? 0x10b981 : 0xef4444);
      txLed.material.emissive.setHex(simState.isolation === "enabled" ? 0x10b981 : 0xef4444);
    }

    function updateState(patch) {
      Object.assign(simState, patch);
      const isAlert = simState.statusCategory === "alert";
      rebuildActivePath(simState.mode, simState.running, isAlert);
      applyVisualHighlights();
    }

    // Raycasting for clicking 3D objects
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    canvas.addEventListener("pointerdown", (e) => {
      downPos = { x: e.clientX, y: e.clientY };
    });

    canvas.addEventListener("pointerup", (e) => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist > 6) return; // Ignore drag orbits
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableRoots, false);
      if (hits.length > 0) {
        const key = hits[0].object.userData.componentKey;
        if (key && COMPONENT_INFO[key]) {
          simState.selectedKey = key;
          applyVisualHighlights();
          if (typeof onInspectComponent === "function") {
            onInspectComponent(COMPONENT_INFO[key], key);
          }
        }
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableRoots, false);
      canvas.style.cursor = hits.length > 0 ? "pointer" : "grab";
    });

    // ECG Waveform Drawing on 3D Monitor Screen
    let ecgPhase = 0;
    const ecgSamples = Array(180).fill(0);

    function ecgWaveValue(phase) {
      const p = phase % 1;
      if (p > 0.1 && p < 0.18) return -0.14 * Math.sin(((p - 0.1) / 0.08) * Math.PI);
      if (p >= 0.22 && p < 0.25) return 0.12;
      if (p >= 0.25 && p < 0.29) return -0.92 * Math.sin(((p - 0.25) / 0.04) * Math.PI);
      if (p >= 0.29 && p < 0.33) return 0.22;
      if (p >= 0.44 && p < 0.58) return -0.24 * Math.sin(((p - 0.44) / 0.14) * Math.PI);
      return 0;
    }

    function drawMonitorScreen(dt) {
      ecgPhase += dt * 1.15;
      ecgSamples.shift();
      const noise = simState.running && simState.statusCategory === "alert" ? (Math.random() - 0.5) * 0.12 : 0;
      ecgSamples.push(ecgWaveValue(ecgPhase) + noise);

      ecgCtx.fillStyle = "#040d1c";
      ecgCtx.fillRect(0, 0, ecgCanvas.width, ecgCanvas.height);

      // Subtle grid
      ecgCtx.strokeStyle = "rgba(0, 212, 255, 0.12)";
      ecgCtx.lineWidth = 1;
      for (let x = 0; x < ecgCanvas.width; x += 32) {
        ecgCtx.beginPath();
        ecgCtx.moveTo(x, 0);
        ecgCtx.lineTo(x, ecgCanvas.height);
        ecgCtx.stroke();
      }
      for (let y = 0; y < ecgCanvas.height; y += 32) {
        ecgCtx.beginPath();
        ecgCtx.moveTo(0, y);
        ecgCtx.lineTo(ecgCanvas.width, y);
        ecgCtx.stroke();
      }

      // Header text
      ecgCtx.fillStyle = "#38bdf8";
      ecgCtx.font = "bold 18px Consolas, monospace";
      ecgCtx.fillText("ECG II   HR: 72 BPM", 18, 28);
      ecgCtx.fillStyle = "#34d399";
      ecgCtx.fillText("SpO2: 98%   NIBP: 120/80", 265, 28);

      // ECG waveform
      ecgCtx.strokeStyle = "#22c55e";
      ecgCtx.lineWidth = 3.2;
      ecgCtx.beginPath();
      const stepX = ecgCanvas.width / (ecgSamples.length - 1);
      ecgSamples.forEach((val, idx) => {
        const px = idx * stepX;
        const py = 165 + val * 85;
        if (idx === 0) ecgCtx.moveTo(px, py);
        else ecgCtx.lineTo(px, py);
      });
      ecgCtx.stroke();

      // Bottom safety simulation readout bar
      ecgCtx.fillStyle = simState.statusCategory === "alert" ? "#7f1d1d" : "#0b2447";
      ecgCtx.fillRect(14, 272, 484, 52);
      ecgCtx.fillStyle = "#f8fafc";
      ecgCtx.font = "bold 17px Segoe UI, sans-serif";
      const label = simState.running
        ? `SIM: ${simState.mode.toUpperCase()} | ${simState.reading.toFixed(1)} ${simState.unit}`
        : `IDLE — ${simState.voltage}V / ${simState.frequency}Hz | GROUND: ${simState.ground.toUpperCase()}`;
      ecgCtx.fillText(label, 26, 304);
      ecgTexture.needsUpdate = true;
    }

    function drawAnalyzerScreen() {
      anCtx.fillStyle = "#041122";
      anCtx.fillRect(0, 0, anCanvas.width, anCanvas.height);
      anCtx.strokeStyle = "#00d4ff";
      anCtx.lineWidth = 3;
      anCtx.strokeRect(4, 4, anCanvas.width - 8, anCanvas.height - 8);

      anCtx.fillStyle = "#93c5fd";
      anCtx.font = "bold 20px Segoe UI, sans-serif";
      anCtx.fillText("SAFETY ANALYZER (SIM)", 18, 36);

      anCtx.fillStyle = simState.statusCategory === "alert" ? "#fca5a5" : "#00d4ff";
      anCtx.font = "bold 46px Consolas, monospace";
      anCtx.fillText(`${simState.reading.toFixed(1)} ${simState.unit}`, 18, 102);

      anCtx.fillStyle = "#cbd5e1";
      anCtx.font = "18px Consolas, monospace";
      anCtx.fillText(`MODE: ${simState.mode.toUpperCase()} | PE: ${simState.ground.toUpperCase()}`, 18, 148);
      anTexture.needsUpdate = true;
    }

    // Resize handling
    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    }
    window.addEventListener("resize", resize);
    if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
      new ResizeObserver(resize).observe(canvas.parentElement);
    }

    // Camera helpers
    function zoomBy(factor) {
      const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
      dir.multiplyScalar(factor);
      const len = dir.length();
      if (len >= controls.minDistance && len <= controls.maxDistance) {
        camera.position.copy(controls.target).add(dir);
      }
    }

    function focusPreset(preset) {
      if (preset === "reset") {
        camera.position.set(0.2, 5.2, 8.8);
        controls.target.set(0, 1.05, 0.2);
      } else if (preset === "patient") {
        camera.position.set(1.2, 2.7, 4.6);
        controls.target.set(0.95, 0.35, 1.6);
      } else if (preset === "analyzer") {
        camera.position.set(4.1, 2.8, 3.6);
        controls.target.set(3.2, 0.65, -0.1);
      }
      controls.update();
    }

    // Animation loop
    let lastTime = performance.now();
    let animPhase = 0;

    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      drawMonitorScreen(dt);
      drawAnalyzerScreen();

      if (simState.running && activeCurve) {
        animPhase = (animPhase + dt * 0.42) % 1;
        pulseSpheres.forEach((sphere, idx) => {
          const t = (animPhase + idx / pulseSpheres.length) % 1;
          const pt = activeCurve.getPointAt(t);
          sphere.position.copy(pt);
        });
      }

      controls.update();
      renderer.render(scene, camera);
    }

    rebuildActivePath("earth", false, false);
    applyVisualHighlights();
    requestAnimationFrame(animate);

    return {
      updateState,
      zoomIn: () => zoomBy(0.84),
      zoomOut: () => zoomBy(1.18),
      focusPreset,
      resize
    };
  }

  global.Lab3D = {
    createLab3D,
    COMPONENT_INFO
  };
})(window);
