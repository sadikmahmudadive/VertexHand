"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* Photorealistic Studio Hardware & Architectural Dioramas for Section 02 (Services)
   - Zero satellite: pure high-precision industrial product & system maquettes
   - Light-studio softbox PMREM environment for crisp brushed aluminum, titanium & glass reflections
   - Procedural OLED screen UI textures (mobile app, web studio display, POS checkout, ERP dashboard)
   - Animated burnt-terracotta (#d6492a) data arcs with gliding telemetry packets */

function parseHex(hex, fallback) {
  if (typeof hex !== "string") return fallback;
  const n = Number.parseInt(hex.replace("#", "").trim(), 16);
  return Number.isFinite(n) ? n : fallback;
}

/* ── Rounded Rectangle Extrude Helper ── */
function makeRoundedBox(w, h, d, r = 0.08, bevel = 0.025) {
  const hw = w / 2;
  const hh = h / 2;
  const cr = Math.min(r, hw * 0.45, hh * 0.45);
  const s = new THREE.Shape();
  s.moveTo(-hw + cr, -hh);
  s.lineTo(hw - cr, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  s.lineTo(hw, hh - cr);
  s.quadraticCurveTo(hw, hh, hw - cr, hh);
  s.lineTo(-hw + cr, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  s.lineTo(-hw, -hh + cr);
  s.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.01, d - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

/* ── Bright Architectural Studio Softbox PMREM Environment ── */
function createLightStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xd8d5ce);

  const overhead = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 16),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
  );
  overhead.position.set(0, 12, 2);
  overhead.rotation.x = Math.PI / 2;
  envScene.add(overhead);

  const warmSide = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: 0xfff3e6, side: THREE.DoubleSide }),
  );
  warmSide.position.set(14, 4, 6);
  warmSide.rotation.y = -Math.PI / 2.2;
  envScene.add(warmSide);

  const coolSide = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: 0xcbd9e8, side: THREE.DoubleSide }),
  );
  coolSide.position.set(-14, 5, -4);
  coolSide.rotation.y = Math.PI / 2.2;
  envScene.add(coolSide);

  const darkFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshBasicMaterial({ color: 0x5c6068, side: THREE.DoubleSide }),
  );
  darkFloor.position.set(0, -10, 0);
  darkFloor.rotation.x = -Math.PI / 2;
  envScene.add(darkFloor);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  envScene.traverse((o) => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  return rt;
}

/* ── Procedural High-Contrast Screen UI CanvasTextures ── */
function makeScreenTexture(kind, accentHex) {
  const c = document.createElement("canvas");
  const isPhone = kind === "phone";
  c.width = isPhone ? 256 : 512;
  c.height = isPhone ? 512 : 320;
  const g = c.getContext("2d");

  // Deep obsidian UI background
  g.fillStyle = "#11151c";
  g.fillRect(0, 0, c.width, c.height);

  // Subtle grid lines
  g.strokeStyle = "rgba(244,243,239,0.06)";
  g.lineWidth = 1;
  for (let x = 0; x < c.width; x += 32) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, c.height); g.stroke();
  }
  for (let y = 0; y < c.height; y += 32) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(c.width, y); g.stroke();
  }

  if (kind === "phone") {
    // Dynamic island pill
    g.fillStyle = "#07090d";
    g.fillRect(92, 16, 72, 16);
    // Header bar
    g.fillStyle = "#f4f3ef";
    g.fillRect(24, 56, 110, 12);
    g.fillStyle = accentHex;
    g.fillRect(198, 54, 34, 16);
    // Hero metric card
    g.fillStyle = "#1b212c";
    g.fillRect(24, 92, 208, 124);
    g.strokeStyle = accentHex;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(40, 186);
    g.lineTo(84, 154);
    g.lineTo(126, 168);
    g.lineTo(172, 124);
    g.lineTo(212, 136);
    g.stroke();
    // Action cards
    g.fillStyle = "#1b212c";
    g.fillRect(24, 234, 96, 84);
    g.fillRect(136, 234, 96, 84);
    g.fillStyle = accentHex;
    g.fillRect(36, 248, 28, 8);
    g.fillStyle = "#7b8e9d";
    g.fillRect(148, 248, 28, 8);
    // List rows
    for (let r = 0; r < 3; r++) {
      g.fillStyle = "#1a202b";
      g.fillRect(24, 336 + r * 44, 208, 32);
      g.fillStyle = r === 0 ? accentHex : "#7b8e9d";
      g.fillRect(34, 348 + r * 44, 10, 8);
      g.fillStyle = "rgba(244,243,239,0.55)";
      g.fillRect(54, 348 + r * 44, 112, 8);
    }
  } else if (kind === "web") {
    // Top browser bar
    g.fillStyle = "#1a202a";
    g.fillRect(0, 0, 512, 34);
    g.fillStyle = accentHex;
    g.fillRect(410, 8, 80, 18);
    g.fillStyle = "#f4f3ef";
    g.fillRect(24, 12, 74, 10);
    // Split hero
    g.fillStyle = "#f4f3ef";
    g.fillRect(28, 66, 200, 22);
    g.fillRect(28, 98, 150, 22);
    g.fillStyle = "rgba(244,243,239,0.35)";
    g.fillRect(28, 134, 180, 10);
    g.fillRect(28, 152, 140, 10);
    g.fillStyle = accentHex;
    g.fillRect(28, 178, 92, 24);
    // Right preview frame
    g.fillStyle = "#1c2330";
    g.fillRect(262, 62, 222, 146);
    g.strokeStyle = accentHex;
    g.lineWidth = 2.5;
    g.strokeRect(278, 80, 190, 110);
    // Bottom 3 metric tiles
    for (let i = 0; i < 3; i++) {
      g.fillStyle = "#181e28";
      g.fillRect(28 + i * 156, 228, 142, 66);
      g.fillStyle = i === 0 ? accentHex : "#7b8e9d";
      g.fillRect(42 + i * 156, 244, 42, 8);
      g.fillStyle = "#f4f3ef";
      g.fillRect(42 + i * 156, 264, 88, 14);
    }
  } else if (kind === "pos") {
    // POS item grid left + cart receipt right
    g.fillStyle = "#19202b";
    g.fillRect(0, 0, 512, 30);
    g.fillStyle = accentHex;
    g.fillRect(18, 9, 64, 12);
    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 3; col++) {
        const x = 18 + col * 102;
        const y = 46 + r * 84;
        g.fillStyle = r === 0 && col === 1 ? "#242c3b" : "#1a202a";
        g.fillRect(x, y, 90, 72);
        g.fillStyle = r === 0 && col === 1 ? accentHex : "#7b8e9d";
        g.fillRect(x + 10, y + 12, 34, 8);
        g.fillStyle = "rgba(244,243,239,0.5)";
        g.fillRect(x + 10, y + 48, 60, 10);
      }
    }
    // Right cart panel
    g.fillStyle = "#181d27";
    g.fillRect(334, 46, 160, 256);
    for (let i = 0; i < 4; i++) {
      g.fillStyle = "rgba(244,243,239,0.45)";
      g.fillRect(348, 66 + i * 34, 82, 8);
      g.fillStyle = "#f4f3ef";
      g.fillRect(444, 66 + i * 34, 34, 8);
    }
    g.fillStyle = accentHex;
    g.fillRect(348, 248, 132, 38);
  } else {
    // ERP Analytics Dashboard
    g.fillStyle = "#171d27";
    g.fillRect(0, 0, 82, 320);
    for (let i = 0; i < 5; i++) {
      g.fillStyle = i === 1 ? accentHex : "rgba(244,243,239,0.28)";
      g.fillRect(18, 36 + i * 38, 46, 10);
    }
    // KPI row
    for (let i = 0; i < 3; i++) {
      g.fillStyle = "#1b222e";
      g.fillRect(102 + i * 132, 24, 118, 64);
      g.fillStyle = i === 0 ? accentHex : "#7b8e9d";
      g.fillRect(114 + i * 132, 38, 36, 7);
      g.fillStyle = "#f4f3ef";
      g.fillRect(114 + i * 132, 58, 76, 16);
    }
    // Chart panel
    g.fillStyle = "#19202b";
    g.fillRect(102, 106, 382, 190);
    const bars = [58, 92, 74, 128, 106, 148, 118, 158];
    bars.forEach((bh, idx) => {
      g.fillStyle = idx === 5 || idx === 7 ? accentHex : "#5e7288";
      g.fillRect(126 + idx * 42, 274 - bh, 24, bh);
    });
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ── Procedural PCB Trace Texture for IoT Model ── */
function makePcbTexture(accentHex) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#1c222b";
  g.fillRect(0, 0, 256, 256);

  g.strokeStyle = "rgba(197, 141, 88, 0.42)";
  g.lineWidth = 2;
  for (let i = 16; i < 240; i += 20) {
    g.beginPath();
    g.moveTo(i, 16);
    g.lineTo(i, 96);
    g.lineTo(i + 12, 108);
    g.lineTo(i + 12, 240);
    g.stroke();
  }
  g.strokeStyle = accentHex;
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(40, 128);
  g.lineTo(128, 128);
  g.lineTo(156, 100);
  g.lineTo(220, 100);
  g.stroke();

  g.fillStyle = "#c99b61";
  for (let x = 24; x < 240; x += 48) {
    for (let y = 24; y < 240; y += 48) {
      g.beginPath();
      g.arc(x, y, 3.5, 0, Math.PI * 2);
      g.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const MODEL_LABELS = [
  "MODEL 01 · MOBILE & WEB HARDWARE",
  "MODEL 02 · COMMERCE & POS SYSTEM",
  "MODEL 03 · ENTERPRISE SERVER CORE",
  "MODEL 04 · IOT GATEWAY & SENSORS",
];

export default function MaquetteCanvas({ activeIndex = 0, theme }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const activeRef = useRef(activeIndex);
  activeRef.current = activeIndex;

  const paperHex = theme?.paper || "#eceae4";
  const accentHex = theme?.accent || "#d6492a";
  const enabled = theme?.sceneEnabled !== false;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!enabled || !wrap || !canvas) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bgCol = parseHex(paperHex, 0xeceae4);
    const accentCol = parseHex(accentHex, 0xd6492a);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bgCol);
    scene.fog = new THREE.Fog(bgCol, 28, 50);

    const envRT = createLightStudioEnv(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(26, 4 / 3, 0.5, 100);
    camera.position.set(11.8, 9.8, 12.2);
    camera.lookAt(0, 1.05, 0);

    /* Crisp Architectural Product Studio Lighting */
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd4cfc4, 0.95));

    const sun = new THREE.DirectionalLight(0xfffaf2, 1.85);
    sun.position.set(10, 18, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, {
      left: -8,
      right: 8,
      top: 8,
      bottom: -8,
      near: 1,
      far: 42,
    });
    sun.shadow.bias = -0.0003;
    sun.shadow.normalBias = 0.025;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0xd7e4f2, 0.9);
    rim.position.set(-10, 9, -9);
    scene.add(rim);

    /* Shadow-catching seamless alabaster studio floor */
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.ShadowMaterial({ color: 0x3b3831, opacity: 0.18 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(13, 13, 0xc9c4ba, 0xdcd8d0);
    grid.position.y = 0.006;
    scene.add(grid);

    /* Shared Photorealistic Studio Materials */
    const ceramicPlinth = new THREE.MeshPhysicalMaterial({
      color: 0xe6e3dc,
      roughness: 0.72,
      metalness: 0.05,
      clearcoat: 0.12,
    });
    const anodizedSilver = new THREE.MeshPhysicalMaterial({
      color: 0xd7dbe2,
      metalness: 0.84,
      roughness: 0.26,
      clearcoat: 0.2,
    });
    const brushedTitanium = new THREE.MeshPhysicalMaterial({
      color: 0x9aa3b0,
      metalness: 0.88,
      roughness: 0.28,
    });
    const darkAnodized = new THREE.MeshPhysicalMaterial({
      color: 0x20252f,
      metalness: 0.72,
      roughness: 0.34,
      clearcoat: 0.3,
    });
    const matteWhiteShell = new THREE.MeshPhysicalMaterial({
      color: 0xf6f4ef,
      roughness: 0.45,
      metalness: 0.04,
      clearcoat: 0.25,
    });
    const copperMat = new THREE.MeshPhysicalMaterial({
      color: 0xc58d58,
      metalness: 0.9,
      roughness: 0.22,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x11151d,
      metalness: 0.1,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    const accentGlowMat = new THREE.MeshStandardMaterial({
      color: accentCol,
      emissive: accentCol,
      emissiveIntensity: 1.35,
      roughness: 0.25,
    });
    const accentLineMat = new THREE.LineBasicMaterial({
      color: accentCol,
      transparent: true,
      opacity: 0.86,
    });
    const accentRingMat = new THREE.LineBasicMaterial({
      color: accentCol,
      transparent: true,
      opacity: 0.38,
    });

    /* Screen UI Textures */
    const phoneTex = makeScreenTexture("phone", accentHex);
    const webTex = makeScreenTexture("web", accentHex);
    const posTex = makeScreenTexture("pos", accentHex);
    const erpTex = makeScreenTexture("erp", accentHex);
    const pcbTex = makePcbTexture(accentHex);

    const makeScreenMat = (tex) =>
      new THREE.MeshPhysicalMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: 0.55,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      });

    const phoneScreenMat = makeScreenMat(phoneTex);
    const webScreenMat = makeScreenMat(webTex);
    const posScreenMat = makeScreenMat(posTex);
    const erpScreenMat = makeScreenMat(erpTex);
    const pcbMat = new THREE.MeshStandardMaterial({
      map: pcbTex,
      roughness: 0.42,
      metalness: 0.28,
    });

    const cast = (m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    };

    const plinth = (w, d, h = 0.22) => {
      const m = cast(new THREE.Mesh(makeRoundedBox(w, h, d, 0.2, 0.03), ceramicPlinth));
      m.position.y = h / 2;
      return m;
    };

    const pin = (x, y, z) => {
      const g = new THREE.Group();
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), accentGlowMat);
      dot.position.set(x, y, z);
      g.add(dot);
      const rGeo = new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 33 }, (_, i) => {
          const a = (i / 32) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22);
        }),
      );
      const r = new THREE.Line(rGeo, accentRingMat);
      r.position.set(x, y + 0.015, z);
      g.add(r);
      return g;
    };

    /* Animated data-packet curves per model */
    const animatedPackets = [[], [], [], []];
    const addArc = (modelGroup, modelIdx, p0, p1, lift = 1.35) => {
      const mid = new THREE.Vector3()
        .addVectors(p0, p1)
        .multiplyScalar(0.5)
        .add(new THREE.Vector3(0, lift, 0));
      const curve = new THREE.QuadraticBezierCurve3(p0, mid, p1);
      modelGroup.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
          accentLineMat,
        ),
      );
      const pkt = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), accentGlowMat);
      modelGroup.add(pkt);
      animatedPackets[modelIdx].push({
        curve,
        mesh: pkt,
        offset: animatedPackets[modelIdx].length * 0.33,
      });
    };

    const models = [];

    /* ── MODEL 0: Mobile & Web Platforms (Flagship Phone + Studio Display + Laptop) ── */
    {
      const g = new THREE.Group();
      g.add(plinth(7.2, 5.8));

      // 1. Sculpted Flagship Smartphone standing on machined charging dock
      const phoneGrp = new THREE.Group();
      phoneGrp.position.set(-1.65, 0.22, 0.7);
      phoneGrp.rotation.y = 0.28;
      g.add(phoneGrp);

      const dock = cast(new THREE.Mesh(makeRoundedBox(1.5, 0.16, 0.9, 0.14, 0.02), anodizedSilver));
      dock.position.y = 0.08;
      phoneGrp.add(dock);

      const phoneBody = cast(new THREE.Mesh(makeRoundedBox(1.36, 2.78, 0.16, 0.2, 0.03), brushedTitanium));
      phoneBody.position.y = 1.54;
      phoneGrp.add(phoneBody);

      const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.22, 2.6), phoneScreenMat);
      phoneScreen.position.set(0, 1.54, 0.085);
      phoneGrp.add(phoneScreen);

      // Raised camera island on rear
      const camBump = cast(new THREE.Mesh(makeRoundedBox(0.48, 0.52, 0.06, 0.1, 0.015), darkAnodized));
      camBump.position.set(-0.32, 2.48, -0.095);
      phoneGrp.add(camBump);

      // 2. Sculpted Studio Display Monitor on L-stand
      const monGrp = new THREE.Group();
      monGrp.position.set(1.15, 0.22, -0.85);
      monGrp.rotation.y = -0.18;
      g.add(monGrp);

      const standBase = cast(new THREE.Mesh(makeRoundedBox(1.5, 0.08, 1.1, 0.08, 0.015), anodizedSilver));
      standBase.position.y = 0.04;
      monGrp.add(standBase);

      const standNeck = cast(new THREE.Mesh(makeRoundedBox(0.48, 1.05, 0.1, 0.04, 0.01), anodizedSilver));
      standNeck.position.set(0, 0.56, -0.2);
      standNeck.rotation.x = -0.12;
      monGrp.add(standNeck);

      const monBody = cast(new THREE.Mesh(makeRoundedBox(3.55, 2.25, 0.16, 0.12, 0.025), anodizedSilver));
      monBody.position.set(0, 1.88, 0);
      monGrp.add(monBody);

      const monBezel = new THREE.Mesh(makeRoundedBox(3.42, 2.12, 0.03, 0.08, 0.005), darkAnodized);
      monBezel.position.set(0, 1.88, 0.078);
      monGrp.add(monBezel);

      const monScreen = new THREE.Mesh(new THREE.PlaneGeometry(3.26, 1.96), webScreenMat);
      monScreen.position.set(0, 1.88, 0.098);
      monGrp.add(monScreen);

      // 3. Sleek Open Aluminum Laptop in front-right
      const lapGrp = new THREE.Group();
      lapGrp.position.set(1.15, 0.22, 1.45);
      lapGrp.rotation.y = -0.32;
      g.add(lapGrp);

      const lapBase = cast(new THREE.Mesh(makeRoundedBox(1.85, 0.08, 1.28, 0.08, 0.015), anodizedSilver));
      lapBase.position.y = 0.04;
      lapGrp.add(lapBase);

      const kbWell = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.015, 0.62), darkAnodized);
      kbWell.position.set(0, 0.084, -0.14);
      lapGrp.add(kbWell);

      const trackpad = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.01, 0.34), brushedTitanium);
      trackpad.position.set(0, 0.082, 0.38);
      lapGrp.add(trackpad);

      const lapLid = new THREE.Group();
      lapLid.position.set(0, 0.08, -0.6);
      lapLid.rotation.x = -0.3;
      lapGrp.add(lapLid);

      const lidShell = cast(new THREE.Mesh(makeRoundedBox(1.85, 1.22, 0.05, 0.08, 0.01), anodizedSilver));
      lidShell.position.set(0, 0.61, 0);
      lapLid.add(lidShell);

      const lidScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.08), webScreenMat);
      lidScreen.position.set(0, 0.61, 0.032);
      lapLid.add(lidScreen);

      // Clean live terracotta data arcs (NO satellite!)
      const pPhone = new THREE.Vector3(-1.65, 3.16, 0.7);
      const pMon = new THREE.Vector3(1.15, 3.24, -0.85);
      const pLap = new THREE.Vector3(1.15, 1.52, 1.15);
      g.add(pin(pPhone.x, pPhone.y, pPhone.z));
      g.add(pin(pMon.x, pMon.y, pMon.z));
      g.add(pin(pLap.x, pLap.y, pLap.z));
      addArc(g, 0, pPhone, pMon, 1.05);
      addArc(g, 0, pMon, pLap, 0.9);
      addArc(g, 0, pLap, pPhone, 0.85);

      models.push(g);
    }

    /* ── MODEL 1: E-Commerce & POS Systems (Countertop POS + NFC Terminal + Inventory) ── */
    {
      const g = new THREE.Group();
      g.add(plinth(7.4, 5.8));

      // 1. Sleek Countertop POS Terminal
      const posGrp = new THREE.Group();
      posGrp.position.set(-1.3, 0.22, 0.85);
      posGrp.rotation.y = 0.25;
      g.add(posGrp);

      const posBase = cast(new THREE.Mesh(makeRoundedBox(1.4, 0.14, 1.1, 0.12, 0.02), darkAnodized));
      posBase.position.y = 0.07;
      posGrp.add(posBase);

      const posArm = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.0, 20), brushedTitanium));
      posArm.position.set(0, 0.56, -0.15);
      posArm.rotation.x = 0.22;
      posGrp.add(posArm);

      const posHead = new THREE.Group();
      posHead.position.set(0, 1.25, 0);
      posHead.rotation.x = -0.35;
      posGrp.add(posHead);

      const posChassis = cast(new THREE.Mesh(makeRoundedBox(2.45, 1.62, 0.16, 0.12, 0.025), darkAnodized));
      posHead.add(posChassis);

      const posScreen = new THREE.Mesh(new THREE.PlaneGeometry(2.26, 1.44), posScreenMat);
      posScreen.position.z = 0.088;
      posHead.add(posScreen);

      // 2. Contactless NFC Card Reader + Receipt Printer beside POS
      const nfcGrp = new THREE.Group();
      nfcGrp.position.set(0.45, 0.22, 1.55);
      nfcGrp.rotation.y = -0.2;
      g.add(nfcGrp);

      const printerBody = cast(new THREE.Mesh(makeRoundedBox(0.95, 0.68, 1.05, 0.1, 0.02), matteWhiteShell));
      printerBody.position.y = 0.34;
      nfcGrp.add(printerBody);

      const receipt = cast(new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.42, 0.02), matteWhiteShell));
      receipt.position.set(0, 0.84, -0.12);
      receipt.rotation.x = -0.25;
      nfcGrp.add(receipt);

      const tapRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.02, 10, 28), accentGlowMat);
      tapRing.rotation.x = Math.PI / 2;
      tapRing.position.set(0, 0.69, 0.22);
      nfcGrp.add(tapRing);

      // 3. Precision Architectural Warehouse / Fulfillment Inventory Rack
      const rackGrp = new THREE.Group();
      rackGrp.position.set(1.45, 0.22, -0.85);
      rackGrp.rotation.y = -0.15;
      g.add(rackGrp);

      // Brushed steel frame uprights
      [-1.35, 0, 1.35].forEach((rx) => {
        [-0.58, 0.58].forEach((rz) => {
          const post = cast(new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.35, 0.08), brushedTitanium));
          post.position.set(rx, 1.175, rz);
          rackGrp.add(post);
        });
      });
      // 3 shelf decks + neatly boxed fulfillment inventory with terracotta tracking tags
      [0.08, 1.02, 1.96].forEach((sy, sIdx) => {
        const shelf = cast(new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.06, 1.24), anodizedSilver));
        shelf.position.y = sy;
        rackGrp.add(shelf);

        for (let b = 0; b < 4; b++) {
          const bh = 0.48 + ((sIdx + b) % 2) * 0.16;
          const boxM = cast(
            new THREE.Mesh(
              makeRoundedBox(0.56, bh, 0.78, 0.04, 0.012),
              (sIdx + b) % 3 === 0 ? anodizedSilver : matteWhiteShell,
            ),
          );
          boxM.position.set(-1.0 + b * 0.67, sy + 0.03 + bh / 2, 0);
          rackGrp.add(boxM);

          const label = new THREE.Mesh(
            new THREE.BoxGeometry(0.22, 0.08, 0.015),
            (sIdx + b) % 2 === 0 ? accentGlowMat : darkAnodized,
          );
          label.position.set(-1.0 + b * 0.67, sy + 0.03 + bh * 0.65, 0.4);
          rackGrp.add(label);
        }
      });

      const pPos = new THREE.Vector3(-1.3, 2.28, 0.75);
      const pNfc = new THREE.Vector3(0.45, 1.12, 1.55);
      const pRack = new THREE.Vector3(1.45, 2.68, -0.85);
      g.add(pin(pPos.x, pPos.y, pPos.z));
      g.add(pin(pNfc.x, pNfc.y, pNfc.z));
      g.add(pin(pRack.x, pRack.y, pRack.z));
      addArc(g, 1, pPos, pRack, 1.1);
      addArc(g, 1, pNfc, pPos, 0.75);
      addArc(g, 1, pRack, pNfc, 1.25);

      models.push(g);
    }

    /* ── MODEL 2: ERP, CRM, HRM & Enterprise Core (Blade Server Tower + Curved Command Console) ── */
    {
      const g = new THREE.Group();
      g.add(plinth(7.6, 6.2));

      // 1. Central Precision Enterprise Blade Server Core
      const srvGrp = new THREE.Group();
      srvGrp.position.set(-1.65, 0.22, -0.85);
      srvGrp.rotation.y = 0.22;
      g.add(srvGrp);

      const srvTower = cast(new THREE.Mesh(makeRoundedBox(1.55, 3.1, 1.45, 0.1, 0.025), darkAnodized));
      srvTower.position.y = 1.55;
      srvGrp.add(srvTower);

      // Machined aluminum blade trays + terracotta/white status LEDs
      for (let i = 0; i < 6; i++) {
        const y = 0.46 + i * 0.44;
        const blade = cast(new THREE.Mesh(makeRoundedBox(1.36, 0.3, 0.08, 0.03, 0.01), anodizedSilver));
        blade.position.set(0, y, 0.72);
        srvGrp.add(blade);

        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.035, 0.03),
          i === 4 || i === 1 ? accentGlowMat : copperMat,
        );
        led.position.set(0.44, y, 0.76);
        srvGrp.add(led);
      }

      // 2. Ultrawide Enterprise Analytics Console
      const conGrp = new THREE.Group();
      conGrp.position.set(1.25, 0.22, 0.45);
      conGrp.rotation.y = -0.32;
      g.add(conGrp);

      const conDesk = cast(new THREE.Mesh(makeRoundedBox(3.4, 0.16, 1.65, 0.08, 0.02), matteWhiteShell));
      conDesk.position.y = 0.82;
      conGrp.add(conDesk);

      [-1.45, 1.45].forEach((lx) => {
        const leg = cast(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.82, 1.35), brushedTitanium));
        leg.position.set(lx, 0.41, 0);
        conGrp.add(leg);
      });

      const conStand = cast(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.56, 0.12), anodizedSilver));
      conStand.position.set(0, 1.15, -0.35);
      conGrp.add(conStand);

      const conFrame = cast(new THREE.Mesh(makeRoundedBox(3.15, 1.65, 0.12, 0.08, 0.02), darkAnodized));
      conFrame.position.set(0, 2.02, -0.25);
      conGrp.add(conFrame);

      const conScreen = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.5), erpScreenMat);
      conScreen.position.set(0, 2.02, -0.18);
      conGrp.add(conScreen);

      // 3. Modular Department Micro-Nodes (Finance, HRM, CRM)
      const deptCoords = [
        [-1.8, 1.45],
        [-0.55, 1.95],
        [1.55, -1.75],
      ];
      const deptPins = [];
      deptCoords.forEach(([dx, dz], idx) => {
        const pod = cast(
          new THREE.Mesh(
            makeRoundedBox(0.95, 0.52 + idx * 0.12, 0.95, 0.08, 0.02),
            idx === 1 ? anodizedSilver : matteWhiteShell,
          ),
        );
        pod.position.set(dx, 0.22 + (0.52 + idx * 0.12) / 2, dz);
        g.add(pod);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.03, 0.68), darkAnodized);
        cap.position.set(dx, 0.22 + 0.52 + idx * 0.12 + 0.015, dz);
        g.add(cap);

        const pt = new THREE.Vector3(dx, 0.22 + 0.52 + idx * 0.12 + 0.06, dz);
        deptPins.push(pt);
        g.add(pin(pt.x, pt.y, pt.z));
      });

      const pSrv = new THREE.Vector3(-1.65, 3.36, -0.85);
      const pCon = new THREE.Vector3(1.25, 3.08, 0.25);
      g.add(pin(pSrv.x, pSrv.y, pSrv.z));
      g.add(pin(pCon.x, pCon.y, pCon.z));
      addArc(g, 2, pSrv, pCon, 0.95);
      deptPins.forEach((dp) => addArc(g, 2, pSrv, dp, 0.95));

      models.push(g);
    }

    /* ── MODEL 3: IoT, Embedded & Cloud Infrastructure (Machined PCB Gateway + Edge Sensors + Cloud Rack) ── */
    {
      const g = new THREE.Group();
      g.add(plinth(7.6, 6.2));

      // 1. Machined Embedded IoT Gateway Board with Heatsink + Twin Dipole Antennas
      const pcbGrp = new THREE.Group();
      pcbGrp.position.set(-0.6, 0.22, 0.45);
      pcbGrp.rotation.y = 0.18;
      g.add(pcbGrp);

      // Stand-off risers
      [[-1.35, -1.0], [1.35, -1.0], [-1.35, 1.0], [1.35, 1.0]].forEach(([sx, sz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 12), copperMat);
        post.position.set(sx, 0.11, sz);
        pcbGrp.add(post);
      });

      const board = cast(new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.1, 2.35), pcbMat));
      board.position.y = 0.27;
      pcbGrp.add(board);

      // Central Finned Aluminum SoC Heatsink
      const chipBase = cast(new THREE.Mesh(makeRoundedBox(1.05, 0.18, 1.05, 0.05, 0.015), darkAnodized));
      chipBase.position.set(0, 0.41, 0);
      pcbGrp.add(chipBase);

      for (let f = -3; f <= 3; f++) {
        const fin = cast(new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.34, 0.045), anodizedSilver));
        fin.position.set(0, 0.65, f * 0.14);
        pcbGrp.add(fin);
      }

      // Twin Industrial SMA Dipole Antennas
      [-0.85, 0.85].forEach((ax) => {
        const sma = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 14), copperMat);
        sma.position.set(ax, 0.41, -0.96);
        pcbGrp.add(sma);

        const ant = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.058, 1.95, 16), darkAnodized));
        ant.position.set(ax, 1.46, -0.96);
        pcbGrp.add(ant);

        const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), accentGlowMat);
        antTip.position.set(ax, 2.45, -0.96);
        pcbGrp.add(antTip);
      });

      // Micro capacitors & status LED bar
      for (let c = 0; c < 4; c++) {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.24, 14), anodizedSilver);
        cap.position.set(-1.15, 0.44, -0.45 + c * 0.32);
        pcbGrp.add(cap);
      }
      const statusLed = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.08), accentGlowMat);
      statusLed.position.set(1.05, 0.36, 0.85);
      pcbGrp.add(statusLed);

      // 2. Compact Cloud Edge Tower
      const cloudGrp = new THREE.Group();
      cloudGrp.position.set(2.15, 0.22, -1.15);
      cloudGrp.rotation.y = -0.25;
      g.add(cloudGrp);

      const rack = cast(new THREE.Mesh(makeRoundedBox(1.35, 2.45, 1.25, 0.1, 0.025), anodizedSilver));
      rack.position.y = 1.225;
      cloudGrp.add(rack);

      const rackFace = new THREE.Mesh(new THREE.BoxGeometry(1.05, 2.05, 0.06), darkAnodized);
      rackFace.position.set(0, 1.22, 0.62);
      cloudGrp.add(rackFace);

      for (let i = 0; i < 4; i++) {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 0.05, 0.03),
          i === 0 ? accentGlowMat : copperMat,
        );
        bar.position.set(0, 0.65 + i * 0.4, 0.66);
        cloudGrp.add(bar);
      }

      // 3. Industrial Edge Sensor Pods
      const sensorPos = [
        [-2.55, -1.35],
        [1.95, 1.55],
      ];
      const sensorPins = [];
      sensorPos.forEach(([sx, sz]) => {
        const pod = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.56, 28), matteWhiteShell));
        pod.position.set(sx, 0.5, sz);
        g.add(pod);

        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
          glassMat,
        );
        dome.position.set(sx, 0.78, sz);
        g.add(dome);

        const pt = new THREE.Vector3(sx, 1.12, sz);
        sensorPins.push(pt);
        g.add(pin(pt.x, pt.y, pt.z));
      });

      const pAnt = new THREE.Vector3(0.22, 2.68, -0.52);
      const pCloud = new THREE.Vector3(2.15, 2.72, -1.15);
      g.add(pin(pCloud.x, pCloud.y, pCloud.z));
      addArc(g, 3, pAnt, pCloud, 0.9);
      sensorPins.forEach((sp) => addArc(g, 3, pAnt, sp, 0.95));

      models.push(g);
    }

    const stageRoot = new THREE.Group();
    models.forEach((m, i) => {
      m.visible = i === activeRef.current;
      stageRoot.add(m);
    });
    scene.add(stageRoot);

    const resize = () => {
      const w = wrap.clientWidth || 520;
      const h = wrap.clientHeight || 390;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let inView = true;
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
    });
    io.observe(wrap);

    let currentIdx = activeRef.current;
    let rafId = 0;
    const start = performance.now();

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      if (!inView) return;

      const targetIdx = Math.max(0, Math.min(models.length - 1, activeRef.current));
      if (targetIdx !== currentIdx) {
        models[currentIdx].visible = false;
        models[targetIdx].visible = true;
        currentIdx = targetIdx;
      }

      const t = reduce ? 0 : (now - start) / 1000;
      stageRoot.rotation.y = Math.sin(t * 0.28) * 0.24 - 0.14;

      // Animate glowing terracotta telemetry packets along active model's arcs
      const pkts = animatedPackets[currentIdx] || [];
      pkts.forEach(({ curve, mesh, offset }) => {
        const u = reduce ? 0.5 : (t * 0.38 + offset) % 1;
        curve.getPoint(u, mesh.position);
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      phoneTex.dispose();
      webTex.dispose();
      posTex.dispose();
      erpTex.dispose();
      pcbTex.dispose();
      envRT.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) {
          [].concat(o.material).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
    };
  }, [enabled, paperHex, accentHex]);

  return (
    <div className="maquette-stage" ref={wrapRef} aria-hidden="true">
      {enabled && <canvas ref={canvasRef} />}
      <span className="maquette-tag">
        {MODEL_LABELS[activeIndex] || MODEL_LABELS[0]}
      </span>
      <span className="maquette-coords">STUDIO PBR · 1:12</span>
    </div>
  );
}
