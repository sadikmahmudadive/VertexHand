"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* Stylized Retro-CRT Companion Robot Trio on Deep Obsidian Hero Stage
   - Maintains the existing dark obsidian (#111419) studio background, polar calibration
     floor rings, and floating telemetry particles
   - Three sculpted PBR robots (Weathered Teal, Ceramic White, Burnt Orange with teal left arm)
   - Rounded CRT monitor heads, glossy glass screens, live animated blinking CanvasTexture eyes,
     brass ear hubs, mechanical dark-steel joints, tapered enamel gauntlets, and interactive
     cursor-following head articulation */

function parseHex(hex, fallback) {
  if (typeof hex !== "string") return fallback;
  const n = Number.parseInt(hex.replace("#", "").trim(), 16);
  return Number.isFinite(n) ? n : fallback;
}

/* ── Rounded Box Extrude Helper ── */
function makeRoundedBox(w, h, d, r = 0.14, bevel = 0.04) {
  const hw = w / 2;
  const hh = h / 2;
  const cr = Math.min(r, hw * 0.48, hh * 0.48);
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
    depth: Math.max(0.02, d - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

/* ── Procedural Subtly Weathered Painted Enamel Bump/Roughness Map ── */
function createEnamelMaps() {
  const size = 256;
  const roughC = document.createElement("canvas");
  const bumpC = document.createElement("canvas");
  roughC.width = roughC.height = bumpC.width = bumpC.height = size;
  const rg = roughC.getContext("2d");
  const bg = bumpC.getContext("2d");

  rg.fillStyle = "#525252";
  rg.fillRect(0, 0, size, size);
  bg.fillStyle = "#808080";
  bg.fillRect(0, 0, size, size);

  // Subtle organic wear mottling & micro-scratches
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 3 + rand() * 14;
    const v = Math.floor(68 + rand() * 58);
    rg.fillStyle = `rgba(${v},${v},${v},0.16)`;
    rg.beginPath();
    rg.arc(x, y, r, 0, Math.PI * 2);
    rg.fill();

    const bv = Math.floor(110 + rand() * 36);
    bg.fillStyle = `rgba(${bv},${bv},${bv},0.18)`;
    bg.beginPath();
    bg.arc(x, y, r * 0.7, 0, Math.PI * 2);
    bg.fill();
  }
  for (let i = 0; i < 120; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const dx = (rand() - 0.5) * 26;
    const dy = (rand() - 0.5) * 26;
    rg.strokeStyle = "rgba(175,175,175,0.22)";
    rg.lineWidth = 0.8;
    rg.beginPath();
    rg.moveTo(x, y);
    rg.lineTo(x + dx, y + dy);
    rg.stroke();
  }

  const roughnessMap = new THREE.CanvasTexture(roughC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  [roughnessMap, bumpMap].forEach((t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
  });
  return { roughnessMap, bumpMap };
}

/* ── Dark Studio Softbox PMREM Environment (Matches Obsidian Hero) ── */
function createStudioEnvironment(renderer, accentColor) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c0f15);

  const overhead = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 10),
    new THREE.MeshBasicMaterial({ color: 0xf0f6ff, side: THREE.DoubleSide }),
  );
  overhead.position.set(0, 11, 3);
  overhead.rotation.x = Math.PI / 2;
  envScene.add(overhead);

  const leftKey = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 16),
    new THREE.MeshBasicMaterial({ color: 0xa7c5db, side: THREE.DoubleSide }),
  );
  leftKey.position.set(-12, 3, 4);
  leftKey.rotation.y = Math.PI / 2.2;
  envScene.add(leftKey);

  const rightWarm = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 15),
    new THREE.MeshBasicMaterial({ color: 0xffe8d2, side: THREE.DoubleSide }),
  );
  rightWarm.position.set(12, 3, 5);
  rightWarm.rotation.y = -Math.PI / 2.3;
  envScene.add(rightWarm);

  const lowerRim = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 4),
    new THREE.MeshBasicMaterial({ color: accentColor, side: THREE.DoubleSide }),
  );
  lowerRim.position.set(0, -6, 6);
  lowerRim.rotation.x = -Math.PI / 3;
  envScene.add(lowerRim);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  envScene.traverse((o) => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  return rt;
}

/* ── Live Animated CRT Face CanvasTexture (Blinks & Glances) ── */
function createRobotFace(style) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const g = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  function draw(blink = 0, lookX = 0, lookY = 0) {
    // Deep CRT screen backdrop with subtle vignette & scanlines
    const bgGrad = g.createRadialGradient(256, 160, 20, 256, 160, 280);
    bgGrad.addColorStop(0, "#191e26");
    bgGrad.addColorStop(1, "#07090d");
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, 512, 320);

    // Subtle CRT horizontal scanlines
    g.fillStyle = "rgba(255,255,255,0.022)";
    for (let y = 0; y < 320; y += 6) g.fillRect(0, y, 512, 2);

    const ox = lookX * 36;
    const oy = lookY * 22;
    const openScale = Math.max(0.08, 1 - blink);

    g.save();
    g.translate(256 + ox, 166 + oy);

    if (style === "slit") {
      // Left Teal Bot: Glowing amber-orange focused slit eyes
      g.shadowColor = "#ff7c3a";
      g.shadowBlur = 24;
      g.fillStyle = "#ff9955";
      const h = 14 * openScale;
      [-74, 74].forEach((ex) => {
        g.beginPath();
        g.roundRect(ex - 44, -h / 2, 88, h, h / 2);
        g.fill();
      });
      // Bright white-orange hot core
      g.fillStyle = "#ffe0c2";
      const hc = 5 * openScale;
      [-74, 74].forEach((ex) => {
        g.beginPath();
        g.roundRect(ex - 36, -hc / 2, 72, hc, hc / 2);
        g.fill();
      });
    } else if (style === "happy") {
      // Center White Bot: Cheerful glowing ice-blue curved arc eyes (◠ ◠)
      g.shadowColor = "#58c4ff";
      g.shadowBlur = 30;
      g.fillStyle = "#8ce0ff";
      [-78, 78].forEach((ex, i) => {
        g.save();
        g.translate(ex, 0);
        g.scale(1, openScale);
        g.rotate(i === 0 ? -0.06 : 0.06);
        g.beginPath();
        g.moveTo(-48, 22);
        g.quadraticCurveTo(0, -56, 48, 22);
        g.quadraticCurveTo(0, -6, -48, 22);
        g.closePath();
        g.fill();

        g.fillStyle = "#dff6ff";
        g.beginPath();
        g.moveTo(-34, 10);
        g.quadraticCurveTo(0, -38, 34, 10);
        g.quadraticCurveTo(0, -10, -34, 10);
        g.closePath();
        g.fill();
        g.restore();
      });
    } else {
      // Right Orange Bot: Expressive slightly-tilted curious sky-blue half-moon eyes
      g.shadowColor = "#4db8ff";
      g.shadowBlur = 30;
      [-78, 78].forEach((ex, i) => {
        g.save();
        g.translate(ex, 6);
        g.scale(1, openScale);
        g.rotate(i === 0 ? -0.18 : 0.18);
        g.fillStyle = "#7ed5ff";
        g.beginPath();
        g.moveTo(-48, -4);
        g.quadraticCurveTo(0, 44, 48, -4);
        g.quadraticCurveTo(0, -24, -48, -4);
        g.closePath();
        g.fill();

        g.fillStyle = "#d9f4ff";
        g.beginPath();
        g.moveTo(-34, -4);
        g.quadraticCurveTo(0, 26, 34, -4);
        g.quadraticCurveTo(0, -14, -34, -4);
        g.closePath();
        g.fill();
        g.restore();
      });
    }

    g.restore();

    // Soft glass glare reflection sweep across upper-left corner
    const glare = g.createLinearGradient(0, 0, 260, 220);
    glare.addColorStop(0, "rgba(255,255,255,0.14)");
    glare.addColorStop(0.45, "rgba(255,255,255,0.03)");
    glare.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = glare;
    g.fillRect(0, 0, 512, 320);

    tex.needsUpdate = true;
  }

  draw(0, 0, 0);
  return { tex, draw };
}

export default function HeroCanvas({ theme }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const enabled = theme?.sceneEnabled !== false;
  const bgHex = theme?.bg || "#111419";
  const accentHex = theme?.accent || "#d6492a";
  const slateHex = theme?.gold || "#7b8e9d";

  useEffect(() => {
    const finishLoader = () => {
      const bar = document.getElementById("loadbar");
      const loader = document.getElementById("loader");
      if (bar) bar.style.width = "100%";
      document.fonts?.ready.then(() => {
        setTimeout(() => {
          loader?.classList.add("done");
          document.body.classList.add("ready");
        }, 220);
      });
    };

    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!enabled || !canvas || !wrap) {
      finishLoader();
      return;
    }

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bgColor = parseHex(bgHex, 0x111419);
    const accentColor = parseHex(accentHex, 0xd6492a);
    const slateColor = parseHex(slateHex, 0x7b8e9d);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      finishLoader();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.FogExp2(bgColor, 0.022);

    const envRT = createStudioEnvironment(renderer, accentColor);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 120);
    camera.position.set(0, 1.85, 11.4);
    camera.lookAt(0, 1.15, 0);

    /* Crisp Three-Point Studio Lighting */
    scene.add(new THREE.HemisphereLight(0xdce8f8, 0x171b24, 0.85));

    const keyLight = new THREE.DirectionalLight(0xfff7ee, 2.35);
    keyLight.position.set(6, 11, 10);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    Object.assign(keyLight.shadow.camera, {
      left: -8,
      right: 8,
      top: 7,
      bottom: -4,
      near: 1,
      far: 32,
    });
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const coolRim = new THREE.DirectionalLight(0x9fc2e6, 1.85);
    coolRim.position.set(-9, 7, -6);
    scene.add(coolRim);

    const backRim = new THREE.DirectionalLight(0xffcfb3, 1.1);
    backRim.position.set(4, 6, -9);
    scene.add(backRim);

    /* Shared PBR Materials */
    const enamelMaps = createEnamelMaps();

    const makeEnamelMat = (colorHex, extra = {}) =>
      new THREE.MeshPhysicalMaterial({
        color: colorHex,
        roughnessMap: enamelMaps.roughnessMap,
        bumpMap: enamelMaps.bumpMap,
        bumpScale: 0.012,
        metalness: 0.22,
        roughness: 0.42,
        clearcoat: 0.55,
        clearcoatRoughness: 0.24,
        ...extra,
      });

    const tealMat = makeEnamelMat(0x52b6c2, { roughness: 0.5, clearcoat: 0.35 });
    const whiteMat = makeEnamelMat(0xf0f2f6, { metalness: 0.12, roughness: 0.24, clearcoat: 0.82, clearcoatRoughness: 0.14 });
    const orangeMat = makeEnamelMat(accentColor === 0xd6492a ? 0xe35f2c : accentColor, { roughness: 0.46, clearcoat: 0.42 });

    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x20252f,
      metalness: 0.82,
      roughness: 0.36,
    });
    const steelMat = new THREE.MeshPhysicalMaterial({
      color: 0x5c6573,
      metalness: 0.88,
      roughness: 0.28,
    });
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xa8925b,
      bumpMap: enamelMaps.bumpMap,
      bumpScale: 0.014,
      metalness: 0.84,
      roughness: 0.4,
    });
    const bezelDarkMat = new THREE.MeshStandardMaterial({
      color: 0x0d1016,
      roughness: 0.5,
      metalness: 0.3,
    });
    const wireSlateMat = new THREE.LineBasicMaterial({
      color: slateColor,
      transparent: true,
      opacity: 0.22,
    });
    const accentLineMat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.36,
    });

    const cast = (m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    };

    const ringGeo = (r, segs = 112) =>
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: segs + 1 }, (_, i) => {
          const a = (i / segs) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
        }),
      );

    /* ── Preserved Deep Obsidian Stage Floor + Polar Calibration Rings ── */
    const stageY = 0.28;
    const floorShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.48 }),
    );
    floorShadow.rotation.x = -Math.PI / 2;
    floorShadow.position.y = stageY;
    floorShadow.receiveShadow = true;
    scene.add(floorShadow);

    const floorRings = new THREE.Group();
    floorRings.position.set(0, stageY + 0.008, 0);
    scene.add(floorRings);

    [2.6, 3.85, 5.2].forEach((r, idx) => {
      floorRings.add(new THREE.Line(ringGeo(r), idx === 1 ? accentLineMat : wireSlateMat));
    });
    const tickPts = [];
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const rIn = i % 4 === 0 ? 4.75 : 5.0;
      tickPts.push(
        new THREE.Vector3(Math.cos(a) * rIn, 0, Math.sin(a) * rIn),
        new THREE.Vector3(Math.cos(a) * 5.2, 0, Math.sin(a) * 5.2),
      );
    }
    floorRings.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tickPts), wireSlateMat));

    /* ── Sculpted Companion Robot Factory ── */
    const faces = [];

    function buildCompanionBot({
      bodyMat,
      leftArmMat = bodyMat,
      rightArmMat = bodyMat,
      faceStyle = "happy",
      x = 0,
      z = 0,
      rotY = 0,
      scale = 1,
      waveRight = false,
      headTilt = 0,
    }) {
      const root = new THREE.Group();
      root.position.set(x, stageY, z);
      root.rotation.y = rotY;
      root.scale.setScalar(scale);

      /* ── Legs & Chunky Boots (height from y=0 to y=1.36) ── */
      const makeLeg = (side) => {
        const leg = new THREE.Group();
        leg.position.set(side * 0.34, 1.28, 0);

        // Hip joint socket
        leg.add(cast(new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), chassisMat)));

        // Upper thigh armor shell + dark inner rod
        const thighCore = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.44, 16), chassisMat));
        thighCore.position.y = -0.24;
        leg.add(thighCore);

        const thighShell = cast(new THREE.Mesh(makeRoundedBox(0.24, 0.42, 0.25, 0.08, 0.03), bodyMat));
        thighShell.position.set(side * 0.02, -0.25, 0.03);
        leg.add(thighShell);

        // Exposed mechanical knee cylinder + side rivets
        const knee = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.26, 20), chassisMat));
        knee.rotation.z = Math.PI / 2;
        knee.position.set(0, -0.52, 0.02);
        leg.add(knee);

        const kneeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.29, 16), steelMat);
        kneeCap.rotation.z = Math.PI / 2;
        kneeCap.position.set(0, -0.52, 0.02);
        leg.add(kneeCap);

        // Shin mechanical twin struts + sculpted shin armor guard
        const shinCore = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.095, 0.5, 16), chassisMat));
        shinCore.position.y = -0.82;
        leg.add(shinCore);

        const shinArmor = cast(new THREE.Mesh(makeRoundedBox(0.27, 0.46, 0.28, 0.09, 0.03), bodyMat));
        shinArmor.position.set(side * 0.02, -0.82, 0.04);
        leg.add(shinArmor);

        // Ankle hub + side disc
        const ankle = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.34, 20), chassisMat));
        ankle.rotation.z = Math.PI / 2;
        ankle.position.set(0, -1.1, 0.0);
        leg.add(ankle);

        const ankleDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.37, 18), bodyMat);
        ankleDisc.rotation.z = Math.PI / 2;
        ankleDisc.position.set(0, -1.1, 0.0);
        leg.add(ankleDisc);

        // Chunky rounded robot boot planted cleanly at y = -1.28 (floor y=0)
        const bootSole = cast(new THREE.Mesh(makeRoundedBox(0.38, 0.12, 0.56, 0.08, 0.02), chassisMat));
        bootSole.position.set(0, -1.22, 0.08);
        leg.add(bootSole);

        const bootUpper = cast(new THREE.Mesh(makeRoundedBox(0.35, 0.2, 0.48, 0.11, 0.04), bodyMat));
        bootUpper.position.set(0, -1.12, 0.1);
        leg.add(bootUpper);

        return leg;
      };

      root.add(makeLeg(-1));
      root.add(makeLeg(1));

      /* ── Pelvis + Mechanical Waist Spine + Upper Body Group ── */
      const pelvis = cast(new THREE.Mesh(makeRoundedBox(0.62, 0.34, 0.44, 0.14, 0.05), bodyMat));
      pelvis.position.set(0, 1.32, 0);
      root.add(pelvis);

      const upperBody = new THREE.Group();
      upperBody.position.set(0, 1.48, 0);
      root.add(upperBody);

      // Segmented dark mechanical waist piston
      const waistCol = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.36, 22), chassisMat));
      waistCol.position.y = 0.16;
      upperBody.add(waistCol);

      const waistRing = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.024, 10, 28), steelMat);
      waistRing.rotation.x = Math.PI / 2;
      waistRing.position.y = 0.16;
      upperBody.add(waistRing);

      // Rounded Sculpted Enamel Chest Torso
      const chest = cast(new THREE.Mesh(makeRoundedBox(0.96, 0.66, 0.62, 0.22, 0.075), bodyMat));
      chest.position.set(0, 0.62, 0);
      upperBody.add(chest);

      // Subtle front chest collar accent plate
      const chestCollar = cast(new THREE.Mesh(makeRoundedBox(0.56, 0.18, 0.1, 0.05, 0.015), bodyMat));
      chestCollar.position.set(0, 0.72, 0.31);
      upperBody.add(chestCollar);

      // Exposed mechanical neck stack
      const neckBase = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.12, 24), chassisMat));
      neckBase.position.y = 0.98;
      upperBody.add(neckBase);

      const neckRod = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.26, 20), steelMat));
      neckRod.position.y = 1.14;
      upperBody.add(neckRod);

      /* ── Arms + Rounded Teardrop Forearm Gauntlets + Mechanical Claws ── */
      const makeArm = (side, armMat) => {
        const shoulder = new THREE.Group();
        shoulder.position.set(side * 0.56, 0.68, 0);
        upperBody.add(shoulder);

        // Exposed rotary shoulder servo drum
        const sDrum = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.24, 22), chassisMat));
        sDrum.rotation.z = Math.PI / 2;
        shoulder.add(sDrum);

        const sRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 10, 24), brassMat);
        sRing.rotation.y = Math.PI / 2;
        sRing.position.x = side * 0.12;
        shoulder.add(sRing);

        // Upper arm sculpted pauldron + mechanical strut
        const upperArm = new THREE.Group();
        upperArm.position.set(side * 0.14, 0, 0);
        shoulder.add(upperArm);

        const pauldron = cast(new THREE.Mesh(makeRoundedBox(0.24, 0.42, 0.26, 0.09, 0.035), armMat));
        pauldron.position.set(side * 0.05, -0.14, 0);
        upperArm.add(pauldron);

        const humerus = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.07, 0.44, 16), chassisMat));
        humerus.position.y = -0.26;
        upperArm.add(humerus);

        // Elbow hinge joint
        const elbow = new THREE.Group();
        elbow.position.set(0, -0.48, 0);
        upperArm.add(elbow);

        const eJoint = cast(new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 14), chassisMat));
        elbow.add(eJoint);

        // Sculpted Rounded Teardrop Forearm Gauntlet (LatheGeometry matching reference silhouette!)
        const gauntletProfile = [
          new THREE.Vector2(0.12, 0.0),
          new THREE.Vector2(0.24, 0.14),
          new THREE.Vector2(0.27, 0.34),
          new THREE.Vector2(0.25, 0.52),
          new THREE.Vector2(0.19, 0.62),
          new THREE.Vector2(0.14, 0.64),
        ];
        const gauntlet = cast(new THREE.Mesh(new THREE.LatheGeometry(gauntletProfile, 28), armMat));
        gauntlet.rotation.x = Math.PI;
        gauntlet.position.y = -0.02;
        elbow.add(gauntlet);

        // Mechanical dark-steel wrist + 3 articulated gripper fingers + thumb
        const wristGrp = new THREE.Group();
        wristGrp.position.set(0, -0.68, 0);
        elbow.add(wristGrp);

        const palm = cast(new THREE.Mesh(makeRoundedBox(0.24, 0.18, 0.2, 0.05, 0.02), chassisMat));
        palm.position.y = -0.06;
        wristGrp.add(palm);

        // 3 curled mechanical fingers
        [-0.075, 0, 0.075].forEach((fz) => {
          const f1 = cast(new THREE.Mesh(makeRoundedBox(0.07, 0.16, 0.065, 0.02, 0.01), steelMat));
          f1.position.set(side * 0.08, -0.18, fz);
          f1.rotation.z = -side * 0.25;
          wristGrp.add(f1);

          const f2 = cast(new THREE.Mesh(makeRoundedBox(0.06, 0.14, 0.058, 0.02, 0.01), chassisMat));
          f2.position.set(side * 0.04, -0.31, fz);
          f2.rotation.z = -side * 0.68;
          wristGrp.add(f2);
        });

        // Opposing thumb claw
        const thumb = cast(new THREE.Mesh(makeRoundedBox(0.075, 0.16, 0.07, 0.02, 0.01), steelMat));
        thumb.position.set(-side * 0.09, -0.17, 0.07);
        thumb.rotation.z = side * 0.52;
        wristGrp.add(thumb);

        return { shoulder, elbow };
      };

      const leftArm = makeArm(-1, leftArmMat);
      const rightArm = makeArm(1, rightArmMat);

      /* ── Iconic Retro-CRT Rounded TV Monitor Head ── */
      const head = new THREE.Group();
      head.position.set(0, 1.32, 0.02);
      head.rotation.z = headTilt;
      upperBody.add(head);

      // Outer rounded CRT monitor body (smoothly beveled wide rounded rectangle)
      const headW = 1.62;
      const headH = 1.18;
      const headD = 1.02;
      const headShell = cast(
        new THREE.Mesh(makeRoundedBox(headW, headH, headD, 0.28, 0.09), bodyMat),
      );
      headShell.position.set(0, 0.58, -0.02);
      head.add(headShell);

      // Sculpted rounded CRT rear dome (adds that authentic vintage TV depth)
      const rearDome = cast(new THREE.Mesh(makeRoundedBox(1.32, 0.94, 0.42, 0.26, 0.1), bodyMat));
      rearDome.position.set(0, 0.58, -0.5);
      head.add(rearDome);

      // Recessed dark monitor inner bezel frame around screen
      const bezel = cast(new THREE.Mesh(makeRoundedBox(1.36, 0.92, 0.16, 0.22, 0.04), bezelDarkMat));
      bezel.position.set(0, 0.58, 0.46);
      head.add(bezel);

      // Live glowing curved-feel OLED CRT Screen
      const face = createRobotFace(faceStyle);
      faces.push(face);
      const screenMat = new THREE.MeshPhysicalMaterial({
        map: face.tex,
        emissiveMap: face.tex,
        emissive: 0xffffff,
        emissiveIntensity: 0.95,
        roughness: 0.06,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      });
      const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.22, 0.78), screenMat);
      screenPlane.position.set(0, 0.58, 0.545);
      head.add(screenPlane);

      // Twin Brushed-Brass & Gunmetal Ear-Cup Hubs (signature detail from reference!)
      [-1, 1].forEach((side) => {
        const earCollar = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.27, 0.14, 28), chassisMat));
        earCollar.rotation.z = Math.PI / 2;
        earCollar.position.set(side * (headW / 2 + 0.03), 0.56, -0.02);
        head.add(earCollar);

        const earCap = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.08, 28), brassMat));
        earCap.rotation.z = Math.PI / 2;
        earCap.position.set(side * (headW / 2 + 0.09), 0.56, -0.02);
        head.add(earCap);
      });

      scene.add(root);

      return {
        root,
        upperBody,
        head,
        leftArm,
        rightArm,
        face,
        waveRight,
        headTilt,
        baseRotY: rotY,
      };
    }

    /* ── Assemble the Signature Trio (Teal · Ceramic White · Burnt Orange) ── */
    const bots = [
      // Left: Weathered Teal Bot (chill amber-orange slit eyes)
      buildCompanionBot({
        bodyMat: tealMat,
        faceStyle: "slit",
        x: -2.45,
        z: 0.15,
        rotY: 0.24,
        scale: 0.96,
        headTilt: 0.03,
      }),
      // Center: Glossy Ceramic White Bot (happy ice-blue curved eyes, raised greeting right arm!)
      buildCompanionBot({
        bodyMat: whiteMat,
        faceStyle: "happy",
        x: 0.0,
        z: 0.45,
        rotY: -0.08,
        scale: 1.02,
        waveRight: true,
        headTilt: -0.05,
      }),
      // Right: Burnt Terracotta-Orange Bot (mismatched teal left arm, curious sky-blue eyes)
      buildCompanionBot({
        bodyMat: orangeMat,
        leftArmMat: tealMat,
        rightArmMat: orangeMat,
        faceStyle: "curious",
        x: 2.45,
        z: 0.15,
        rotY: -0.26,
        scale: 0.96,
        headTilt: 0.04,
      }),
    ];

    /* Subtle floating spatial particles in dark obsidian background */
    const ptCount = 150;
    const ptPos = new Float32Array(ptCount * 3);
    for (let i = 0; i < ptCount; i++) {
      ptPos[i * 3] = (Math.random() - 0.5) * 26;
      ptPos[i * 3 + 1] = Math.random() * 11 - 2;
      ptPos[i * 3 + 2] = -3 - Math.random() * 14;
    }
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute("position", new THREE.BufferAttribute(ptPos, 3));
    const dust = new THREE.Points(
      ptGeo,
      new THREE.PointsMaterial({
        color: 0xb7c4d6,
        size: 0.04,
        transparent: true,
        opacity: 0.34,
      }),
    );
    scene.add(dust);

    /* Pointer tracking */
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    const onPointer = (e) => {
      tmx = e.clientX / window.innerWidth - 0.5;
      tmy = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = wrap.clientWidth || window.innerWidth;
      const h = wrap.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const isNarrow = w <= 900;
      if (isNarrow) {
        // Fit all 3 robots cleanly inside narrow/portrait viewports and park them in the upper half
        const fit = Math.max(1.18, 1.18 / Math.max(camera.aspect, 0.42));
        camera.position.set(0, 2.25, 12.1 * fit);
        camera.lookAt(0, 1.45, 0);
        camera.setViewOffset(w, h, 0, Math.round(h * 0.145), w, h);
      } else {
        camera.clearViewOffset();
        camera.position.set(0, 2.15, 13.0);
        camera.lookAt(0, 1.02, 0);
      }
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "15% 0px" },
    );
    io.observe(wrap);

    // Independent blink timers for each robot
    const blinkState = bots.map((_, i) => ({
      next: 1.8 + i * 1.4,
      dur: 0.16,
      lastDrawn: -1,
    }));

    let rafId = 0;
    let firstFrame = false;
    const start = performance.now();

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      if (!visible && firstFrame) return;

      const t = reduce ? 0 : (now - start) / 1000;
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;

      bots.forEach((bot, i) => {
        const phase = t * 1.35 + i * 1.4;

        // Subtle living idle torso bob & sway
        bot.upperBody.position.y = 1.48 + Math.sin(phase) * 0.025;
        bot.upperBody.rotation.z = Math.sin(t * 0.65 + i * 1.7) * 0.025;

        // Expressive head cursor-tracking + friendly curiosity tilt
        bot.head.rotation.y = mx * 0.58 + Math.sin(t * 0.55 + i * 2.1) * 0.1;
        bot.head.rotation.x = my * 0.3 + Math.sin(t * 0.8 + i) * 0.04;
        bot.head.rotation.z = bot.headTilt + Math.cos(t * 0.7 + i * 1.3) * 0.045;

        // Arms choreography
        if (bot.waveRight) {
          // Center white bot: friendly raised waving arm angled cleanly outward clear of the CRT bezel
          bot.leftArm.shoulder.rotation.x = -1.35 + Math.sin(t * 2.4) * 0.12;
          bot.leftArm.shoulder.rotation.z = 0.62 + Math.sin(t * 3.2) * 0.16;
          bot.leftArm.elbow.rotation.x = -0.42 + Math.sin(t * 3.2) * 0.16;
          bot.leftArm.elbow.rotation.z = -0.26 + Math.sin(t * 3.2) * 0.12;

          bot.rightArm.shoulder.rotation.x = 0.12 + Math.sin(phase) * 0.06;
          bot.rightArm.shoulder.rotation.z = -0.14;
          bot.rightArm.elbow.rotation.x = -0.35;
        } else if (i === 0) {
          // Left teal bot: relaxed poised stance
          bot.leftArm.shoulder.rotation.x = 0.08 + Math.sin(phase) * 0.05;
          bot.leftArm.shoulder.rotation.z = 0.1;
          bot.leftArm.elbow.rotation.x = -0.22;

          bot.rightArm.shoulder.rotation.x = 0.08 - Math.sin(phase) * 0.05;
          bot.rightArm.shoulder.rotation.z = -0.1;
          bot.rightArm.elbow.rotation.x = -0.22;
        } else {
          // Right orange bot: slight curious arm bend
          bot.leftArm.shoulder.rotation.x = -0.28 + Math.sin(phase) * 0.07;
          bot.leftArm.shoulder.rotation.z = 0.14;
          bot.leftArm.elbow.rotation.x = -0.45;

          bot.rightArm.shoulder.rotation.x = 0.14 - Math.sin(phase) * 0.05;
          bot.rightArm.shoulder.rotation.z = -0.12;
          bot.rightArm.elbow.rotation.x = -0.28;
        }

        // Periodic blinking + eye gaze redraw
        const bs = blinkState[i];
        let blink = 0;
        if (!reduce) {
          const dt = t - bs.next;
          if (dt >= 0 && dt < bs.dur) {
            blink = Math.sin((dt / bs.dur) * Math.PI);
          } else if (dt >= bs.dur) {
            bs.next = t + 2.6 + ((i * 1.37 + Math.sin(t) * 0.8 + 1.5) % 2.8);
          }
        }
        const lookX = mx * 0.9 + Math.sin(t * 0.45 + i * 2) * 0.16;
        const lookY = my * 0.7;
        // Redraw face at ~24fps or during blinks to stay silky fast
        if (blink > 0.01 || now - bs.lastDrawn > 42) {
          bot.face.draw(blink, lookX, lookY);
          bs.lastDrawn = now;
        }
      });

      floorRings.rotation.y = t * 0.03;
      dust.rotation.y = t * 0.01;

      renderer.render(scene, camera);
      if (!firstFrame) {
        firstFrame = true;
        finishLoader();
      }
    };

    rafId = requestAnimationFrame(tick);
    const fallbackTimer = setTimeout(finishLoader, 2400);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(fallbackTimer);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      io.disconnect();
      enamelMaps.roughnessMap.dispose();
      enamelMaps.bumpMap.dispose();
      faces.forEach((f) => f.tex.dispose());
      envRT.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) {
          [].concat(o.material).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
    };
  }, [enabled, bgHex, accentHex, slateHex]);

  return (
    <div className="hero-canvas-wrap" ref={wrapRef} aria-hidden="true">
      {enabled && <canvas ref={canvasRef} />}
    </div>
  );
}
