import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { createNightHDRI, createPBRMaterialMaps } from "./textures.js";
import { VolumetricSteamShader, RainShader, CinemaGradeShader } from "./shaders.js";

/**
 * Analytical height function for the sculpted canyon & caldera topography.
 * Leaves a sunken central basin (r < 11) for the Planar Reflection Obsidian Pool,
 * sculpted stepped canyon ridges around the 3 rings (mind=12, law=21, cosmos=31),
 * and rising outer perimeter mountains.
 */
function sampleTerrainHeight(x, z) {
  const r = Math.hypot(x, z);
  const a = Math.atan2(z, x);

  // Sunken obsidian basin in the inner caldera
  if (r < 9.5) return -1.35;

  const ridgeWave = Math.sin(r * 0.24) * 1.15 + Math.cos(a * 5.0 + r * 0.08) * 0.85;
  const canyon = Math.abs(Math.sin(a * 3.0 - r * 0.04)) * 1.4;
  const shelf = Math.max(0, (r - 9.5) * 0.08);
  const outerPeak = r > 36 ? Math.pow((r - 36) * 0.14, 1.35) : 0;

  return -1.2 + shelf + ridgeWave * 0.55 + canyon * 0.45 + outerPeak;
}

export function createCinemaAtlas({
  container,
  disciplines,
  thinkers,
  onSelectSector,
  onOpenEditorial,
  onQualityChange,
  onTelemetryUpdate
}) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let requestedQuality = localStorage.getItem("vk_quality_mode") || (reducedMotion ? "balanced" : "ultra");
  let activeQuality = requestedQuality;
  let readingActive = false;
  let selectedId = "quantum";

  // Spatial Sector Layout (3 concentric architectural rings in 3D space)
  const sectorMap = new Map();
  const sectorList = [];
  const ringOrder = { mind: 0, law: 1, cosmos: 2 };
  const realmGroups = { mind: [], law: [], cosmos: [] };
  disciplines.forEach(d => realmGroups[d.realm].push(d));

  Object.entries(realmGroups).forEach(([realm, list]) => {
    const ringIdx = ringOrder[realm];
    const radius = ringIdx === 0 ? 11.5 : ringIdx === 1 ? 20.5 : 30.5;
    list.forEach((d, idx) => {
      const angle = (idx / list.length) * Math.PI * 2 + ringIdx * 0.52;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const groundY = Math.max(-0.9, sampleTerrainHeight(x, z));
      const height = 3.2 + (2 - ringIdx) * 0.9;
      const node = {
        id: d.id,
        kind: "discipline",
        discipline: d,
        x, y: groundY, z,
        height,
        topY: groundY + height,
        ringIdx,
        angle
      };
      sectorMap.set(d.id, node);
      sectorList.push(node);
    });
  });

  // Anchor thinkers near their disciplines
  const thinkerNodes = thinkers.map(tk => {
    const anchor = sectorMap.get(tk.anchorId) || sectorList[0];
    const x = anchor.x + tk.offset[0] * 0.55;
    const z = anchor.z + tk.offset[2] * 0.55;
    const groundY = Math.max(-0.9, sampleTerrainHeight(x, z));
    return { ...tk, x, y: groundY, z, height: 2.3, topY: groundY + 2.3 };
  });

  // Camera Rig State (Spatial Travel)
  const camRig = {
    yaw: 0.58,
    pitch: 0.42,
    dist: 34,
    tx: 0, ty: 1.5, tz: 0,
    targetYaw: 0.58,
    targetPitch: 0.42,
    targetDist: 34,
    targetTx: 0, targetTy: 1.5, targetTz: 0,
    dragging: false,
    moved: false,
    lx: 0, ly: 0,
    pinchDist: 0
  };

  // Overlay Pin DOM Layer (projects 3D beacons cleanly into viewport space)
  const pinLayer = document.createElement("div");
  pinLayer.className = "atlas-pin-layer";
  container.appendChild(pinLayer);

  const pinElements = new Map();
  sectorList.forEach(s => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "atlas-pin";
    btn.dataset.sectorId = s.id;
    btn.innerHTML = `<span class="atlas-pin-glyph">${s.discipline.glyph}</span><span class="atlas-pin-name">${s.discipline.title.en.split(":")[0]}</span>`;
    btn.onclick = ev => {
      ev.stopPropagation();
      if (selectedId === s.id) {
        onOpenEditorial(s.id);
      } else {
        flyToSector(s.id);
      }
    };
    pinLayer.appendChild(btn);
    pinElements.set(s.id, btn);
  });

  // =========================================================================
  // SAFE-2D CANVAS ENGINE (Hardware-friendly Fallback & Safe-2D Mode)
  // =========================================================================
  const canvas2d = document.createElement("canvas");
  canvas2d.className = "atlas-canvas hidden";
  container.appendChild(canvas2d);
  const ctx2d = canvas2d.getContext("2d");
  const rain2d = Array.from({ length: 75 }, (_, i) => ({
    x: (Math.sin(i * 37.1) * 0.5 + 0.5),
    y: (Math.cos(i * 19.7) * 0.5 + 0.5),
    len: 18 + (i % 4) * 9,
    spd: 0.45 + (i % 5) * 0.12
  }));

  function renderSafe2D(timeSec, dt) {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (canvas2d.width !== Math.round(w * dpr) || canvas2d.height !== Math.round(h * dpr)) {
      canvas2d.width = Math.round(w * dpr);
      canvas2d.height = Math.round(h * dpr);
    }
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Night HDRI obsidian + teal/amber atmospheric sky gradient
    const sky = ctx2d.createRadialGradient(w * 0.5, h * 0.42, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    sky.addColorStop(0, "#101828");
    sky.addColorStop(0.45, "#070b14");
    sky.addColorStop(1, "#020307");
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle elevation topography contours
    const fov = 440 * (34 / camRig.dist);
    const cosY = Math.cos(camRig.yaw), sinY = Math.sin(camRig.yaw);
    const cosP = Math.cos(camRig.pitch), sinP = Math.sin(camRig.pitch);

    const projectPt = (wx, wy, wz) => {
      const dx = wx - camRig.tx;
      const dy = wy - camRig.ty;
      const dz = wz - camRig.tz;
      const rx = dx * cosY - dz * sinY;
      const rz = dx * sinY + dz * cosY;
      const ry = dy * cosP - rz * sinP;
      const tz = dy * sinP + rz * cosP + camRig.dist;
      if (tz < 1.5) return null;
      const scale = fov / tz;
      return { x: w * 0.5 + rx * scale, y: h * 0.52 - ry * scale, z: tz, scale };
    };

    // Contours on basin
    [11.5, 20.5, 30.5].forEach((rad, ri) => {
      ctx2d.beginPath();
      let started = false;
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const p = projectPt(Math.cos(a) * rad, -0.8, Math.sin(a) * rad);
        if (!p) continue;
        if (!started) { ctx2d.moveTo(p.x, p.y); started = true; }
        else ctx2d.lineTo(p.x, p.y);
      }
      ctx2d.strokeStyle = ri === 0 ? "rgba(223,178,91,0.22)" : "rgba(95,155,180,0.14)";
      ctx2d.lineWidth = 1;
      ctx2d.stroke();
    });

    // Architectural connection ribbons
    sectorList.forEach(s => {
      const p1 = projectPt(s.x, s.topY * 0.7, s.z);
      if (!p1) return;
      (s.discipline.connections || []).forEach(c => {
        const tgt = sectorMap.get(c.targetId);
        if (!tgt) return;
        const p2 = projectPt(tgt.x, tgt.topY * 0.7, tgt.z);
        if (!p2) return;
        const isLit = s.id === selectedId || tgt.id === selectedId;
        ctx2d.beginPath();
        ctx2d.moveTo(p1.x, p1.y);
        ctx2d.quadraticCurveTo((p1.x + p2.x) * 0.5, Math.min(p1.y, p2.y) - 24, p2.x, p2.y);
        ctx2d.strokeStyle = isLit ? "rgba(223,178,91,0.52)" : "rgba(100,130,155,0.15)";
        ctx2d.lineWidth = isLit ? 1.5 : 0.8;
        ctx2d.stroke();
      });
    });

    // Monoliths & Planar reflections
    const sorted = sectorList
      .map(s => ({ s, base: projectPt(s.x, s.y, s.z), top: projectPt(s.x, s.topY, s.z), refl: projectPt(s.x, s.y - s.height * 0.65, s.z) }))
      .filter(o => o.base && o.top)
      .sort((a, b) => b.base.z - a.base.z);

    sorted.forEach(({ s, base, top, refl }) => {
      const isAct = s.id === selectedId;
      const bw = Math.max(4, base.scale * 0.55);

      // Planar inverted reflection silhouette
      if (refl) {
        ctx2d.fillStyle = isAct ? "rgba(223,178,91,0.12)" : "rgba(40,60,82,0.12)";
        ctx2d.fillRect(base.x - bw * 0.5, base.y, bw, Math.abs(refl.y - base.y));
      }

      // Monolith column
      ctx2d.fillStyle = isAct ? "#1e2432" : "#0e131e";
      ctx2d.strokeStyle = isAct ? "#dfb25b" : "rgba(155,170,190,0.28)";
      ctx2d.lineWidth = isAct ? 1.6 : 0.9;
      ctx2d.beginPath();
      ctx2d.rect(top.x - bw * 0.5, top.y, bw, Math.max(6, base.y - top.y));
      ctx2d.fill();
      ctx2d.stroke();

      // Practical beacon light
      if (isAct) {
        const g = ctx2d.createRadialGradient(top.x, top.y, 1, top.x, top.y, 34);
        g.addColorStop(0, "rgba(223,178,91,0.65)");
        g.addColorStop(1, "transparent");
        ctx2d.fillStyle = g;
        ctx2d.beginPath(); ctx2d.arc(top.x, top.y, 34, 0, Math.PI * 2); ctx2d.fill();
      }

      const pin = pinElements.get(s.id);
      if (pin) {
        pin.style.transform = `translate3d(${top.x}px, ${top.y - 16}px, 0) translate(-50%, -100%)`;
        pin.classList.toggle("is-active", isAct);
        pin.style.opacity = top.z < 58 ? "1" : "0.4";
      }
    });

    // Subtle rain streaks (paused during active reading or reducedMotion)
    if (!reducedMotion && !readingActive) {
      ctx2d.strokeStyle = "rgba(175,210,235,0.14)";
      ctx2d.lineWidth = 1;
      rain2d.forEach(r => {
        r.y = (r.y + r.spd * dt) % 1.1;
        const rx = r.x * w;
        const ry = r.y * h;
        ctx2d.beginPath();
        ctx2d.moveTo(rx, ry - r.len);
        ctx2d.lineTo(rx - 2.5, ry);
        ctx2d.stroke();
      });
    }
  }

  // =========================================================================
  // THREE.JS WEBGL 8-KEYWORD ENGINE
  // =========================================================================
  let gl = null;
  function initWebGL() {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: activeQuality === "ultra",
        powerPreference: "high-performance",
        alpha: false
      });
    } catch (err) {
      return null;
    }

    renderer.toneMapping = THREE.NoToneMapping; // Handled cleanly by CinemaGradeShader + OutputPass
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "atlas-canvas";
    container.insertBefore(renderer.domElement, pinLayer);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03050a);
    scene.fog = new THREE.FogExp2(0x04070e, 0.0145);

    const camera = new THREE.PerspectiveCamera(48, 1, 0.4, 240);

    // 3. Night HDRI Environment Map
    const hdri = createNightHDRI(renderer);
    scene.environment = hdri.envMap;
    scene.environmentIntensity = 0.85;

    // 2. PBR Material Maps
    const pbr = createPBRMaterialMaps(activeQuality === "ultra" ? 256 : 128);

    // 1. High-Poly Mesh — Sculpted Relief Canyon Terrain
    const terrainSeg = activeQuality === "ultra" ? 132 : 76;
    const terrainGeo = new THREE.PlaneGeometry(156, 156, terrainSeg, terrainSeg);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      posAttr.setY(i, sampleTerrainHeight(x, z));
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      map: pbr.terrainMaps.map,
      normalMap: pbr.terrainMaps.normalMap,
      normalScale: new THREE.Vector2(1.25, 1.25),
      roughnessMap: pbr.terrainMaps.roughnessMap,
      metalnessMap: pbr.terrainMaps.metalnessMap,
      roughness: 0.92,
      metalness: 0.18
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrainMesh);

    // 5. Planar Reflections — True Planar Reflective Obsidian Basin
    let reflector = null;
    try {
      const reflGeo = new THREE.CircleGeometry(10.2, 64);
      const reflTexSize = activeQuality === "ultra" ? 768 : 384;
      reflector = new Reflector(reflGeo, {
        clipBias: 0.003,
        textureWidth: reflTexSize,
        textureHeight: reflTexSize,
        color: 0x0b1018
      });
      reflector.rotation.x = -Math.PI / 2;
      reflector.position.y = -1.08;
      scene.add(reflector);
    } catch {
      // Fallback smoked glass floor if Reflector unsupported
      const basin = new THREE.Mesh(
        new THREE.CircleGeometry(10.2, 48),
        new THREE.MeshPhysicalMaterial({ color: 0x090e18, roughness: 0.08, metalness: 0.88, clearcoat: 1.0 })
      );
      basin.rotation.x = -Math.PI / 2;
      basin.position.y = -1.08;
      scene.add(basin);
    }

    // Brushed Titanium Concentric Instrument Rings & Celestial Calibration Arcs
    const titaniumMat = new THREE.MeshStandardMaterial({
      map: pbr.titaniumMaps.map,
      normalMap: pbr.titaniumMaps.normalMap,
      roughnessMap: pbr.titaniumMaps.roughnessMap,
      metalness: 0.9,
      roughness: 0.36
    });

    [11.5, 20.5, 30.5].forEach((rad, i) => {
      const ringGeo = new THREE.TorusGeometry(rad, 0.09 + i * 0.02, 18, 128);
      ringGeo.rotateX(Math.PI / 2);
      const ring = new THREE.Mesh(ringGeo, titaniumMat);
      ring.position.y = -0.82 + i * 0.16;
      scene.add(ring);
    });

    // Overhead high-poly Meridian Calibration Arcs framing the dark-room sky
    const arcGeo = new THREE.TorusGeometry(39, 0.12, 16, 120, Math.PI * 0.85);
    const arc1 = new THREE.Mesh(arcGeo, titaniumMat);
    arc1.rotation.set(0.35, 0.4, 0.45);
    arc1.position.y = -4;
    scene.add(arc1);

    // 1 + 2 + 4: Sculpted Bevelled Monoliths & Practical Beacon Lights
    const slabMat = new THREE.MeshStandardMaterial({
      map: pbr.slabMaps.map,
      normalMap: pbr.slabMaps.normalMap,
      roughnessMap: pbr.slabMaps.roughnessMap,
      metalness: 0.45,
      roughness: 0.62
    });

    // Chamfered architectural obelisk profile (6-sided bevelled column)
    const monolithMeshes = new Map();
    const hitTargets = [];

    sectorList.forEach(s => {
      const grp = new THREE.Group();
      grp.position.set(s.x, s.y, s.z);

      // Base stepped architectural plinth
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.45, 0.42, 6), slabMat);
      plinth.position.y = 0.21;
      grp.add(plinth);

      // Primary chamfered basalt monolith obelisk
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.76, s.height, 6), slabMat);
      col.position.y = s.height * 0.5 + 0.3;
      col.userData = { sectorId: s.id };
      grp.add(col);
      hitTargets.push(col);

      // Flanking architectural fin & smoked glass spine
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, s.height * 0.86, 1.24), slabMat);
      fin.position.y = s.height * 0.48 + 0.3;
      fin.rotation.y = s.angle;
      grp.add(fin);

      // Brushed titanium instrument collar
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.048, 12, 32), titaniumMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = s.height * 0.72;
      grp.add(collar);

      // Practical Light emitter crown (selective HDR bloom when active)
      const beaconMat = new THREE.MeshStandardMaterial({
        color: 0x1e2430,
        emissive: new THREE.Color(0xdfb25b),
        emissiveIntensity: s.id === selectedId ? 2.4 : 0.28,
        roughness: 0.25,
        metalness: 0.6
      });
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.22, 6), beaconMat);
      crown.position.y = s.height + 0.38;
      crown.userData = { sectorId: s.id };
      grp.add(crown);
      hitTargets.push(crown);

      scene.add(grp);
      monolithMeshes.set(s.id, { grp, crown, beaconMat, node: s });
    });

    // Thinker Pylons (slender smoked obsidian architectural markers)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b121e,
      roughness: 0.14,
      metalness: 0.35,
      clearcoat: 0.9,
      clearcoatRoughness: 0.18
    });
    thinkerNodes.forEach(tk => {
      const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, tk.height, 4), glassMat);
      pylon.position.set(tk.x, tk.y + tk.height * 0.5, tk.z);
      scene.add(pylon);
    });

    // Curved Parametric Architectural Ribbons connecting related knowledge nodes
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0x2a3b4e,
      emissive: new THREE.Color(0x3a647c),
      emissiveIntensity: 0.28,
      metalness: 0.78,
      roughness: 0.34,
      transparent: true,
      opacity: 0.75
    });
    const activeRibbonMat = new THREE.MeshStandardMaterial({
      color: 0xdfb25b,
      emissive: new THREE.Color(0xdfb25b),
      emissiveIntensity: 1.15,
      metalness: 0.8,
      roughness: 0.24
    });

    const ribbonEntries = [];
    const seenPairs = new Set();
    sectorList.forEach(s => {
      (s.discipline.connections || []).forEach(c => {
        const tgt = sectorMap.get(c.targetId);
        if (!tgt) return;
        const pairKey = [s.id, tgt.id].sort().join("::");
        if (seenPairs.has(pairKey)) return;
        seenPairs.add(pairKey);

        const p1 = new THREE.Vector3(s.x, s.topY + 0.25, s.z);
        const p2 = new THREE.Vector3(tgt.x, tgt.topY + 0.25, tgt.z);
        const mid = p1.clone().add(p2).multiplyScalar(0.5);
        mid.y = Math.max(p1.y, p2.y) + 2.8 + p1.distanceTo(p2) * 0.08;
        const curve = new THREE.CatmullRomCurve3([p1, mid, p2]);
        const tubeGeo = new THREE.TubeGeometry(curve, activeQuality === "ultra" ? 48 : 28, 0.055, 8, false);
        const mesh = new THREE.Mesh(tubeGeo, ribbonMat);
        scene.add(mesh);
        ribbonEntries.push({ a: s.id, b: tgt.id, mesh });
      });
    });

    // 4. Practical Lights inside 3D Space
    const focalLight = new THREE.PointLight(0xffcb74, 28, 34, 1.55);
    focalLight.position.set(0, 6, 0);
    scene.add(focalLight);

    // Subtle canyon bounce & horizon rim practical lights
    const skyBounce = new THREE.HemisphereLight(0x28435e, 0x05070c, 0.72);
    scene.add(skyBounce);

    const rimDir = new THREE.DirectionalLight(0x7fb4d6, 0.9);
    rimDir.position.set(-28, 22, -26);
    scene.add(rimDir);

    const amberRim = new THREE.DirectionalLight(0xdfb25b, 0.55);
    amberRim.position.set(24, 12, 22);
    scene.add(amberRim);

    // 6. Volumetric Steam (Layered Mist Planes drifting between topic sectors)
    const steamUniforms = THREE.UniformsUtils.clone(VolumetricSteamShader.uniforms);
    const steamMat = new THREE.ShaderMaterial({
      uniforms: steamUniforms,
      vertexShader: VolumetricSteamShader.vertexShader,
      fragmentShader: VolumetricSteamShader.fragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const steamLayers = [0.15].map((sy, idx) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(78, 78), steamMat);
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = idx * 0.7;
      m.position.y = sy;
      scene.add(m);
      return m;
    });

    if (reflector) {
      const origBefore = reflector.onBeforeRender;
      const origAfter = reflector.onAfterRender;
      reflector.onBeforeRender = function (...args) {
        steamLayers.forEach(s => { s.visible = false; });
        if (rainLines) rainLines.visible = false;
        if (origBefore) origBefore.apply(this, args);
      };
      reflector.onAfterRender = function (...args) {
        if (origAfter) origAfter.apply(this, args);
        steamLayers.forEach(s => { s.visible = true; });
      };
    }

    // 7. Rain Particles + Ground Ripples on Planar Reflective Basin
    const rainCount = activeQuality === "ultra" ? 950 : 420;
    const rainPos = new Float32Array(rainCount * 6);
    const rainPhase = new Float32Array(rainCount * 2);
    const rainEnd = new Float32Array(rainCount * 2);
    for (let i = 0; i < rainCount; i++) {
      const rx = (Math.random() - 0.5) * 76;
      const ry = Math.random() * 36;
      const rz = (Math.random() - 0.5) * 76;
      const ph = Math.random();
      const idx6 = i * 6;
      rainPos[idx6] = rx; rainPos[idx6 + 1] = ry; rainPos[idx6 + 2] = rz;
      rainPos[idx6 + 3] = rx; rainPos[idx6 + 4] = ry; rainPos[idx6 + 5] = rz;
      rainPhase[i * 2] = ph; rainPhase[i * 2 + 1] = ph;
      rainEnd[i * 2] = 0.0; rainEnd[i * 2 + 1] = 1.0;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
    rainGeo.setAttribute("aPhase", new THREE.BufferAttribute(rainPhase, 1));
    rainGeo.setAttribute("aEnd", new THREE.BufferAttribute(rainEnd, 1));

    const rainUniforms = THREE.UniformsUtils.clone(RainShader.uniforms);
    const rainMat = new THREE.ShaderMaterial({
      uniforms: rainUniforms,
      vertexShader: RainShader.vertexShader,
      fragmentShader: RainShader.fragmentShader,
      transparent: true,
      depthWrite: false
    });
    const rainLines = new THREE.LineSegments(rainGeo, rainMat);
    scene.add(rainLines);

    // Ground impact ripples on the obsidian mirror basin
    const ripples = Array.from({ length: 8 }, (_, i) => {
      const rm = new THREE.Mesh(
        new THREE.RingGeometry(0.18, 0.23, 28),
        new THREE.MeshBasicMaterial({ color: 0x7cb4cf, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })
      );
      rm.rotation.x = -Math.PI / 2;
      rm.position.set(Math.cos(i * 1.9) * (2 + (i % 4) * 1.8), -1.05, Math.sin(i * 1.9) * (2 + (i % 4) * 1.8));
      rm.userData.phase = i / 8;
      scene.add(rm);
      return rm;
    });

    // 8. Bloom + Cinema Color Grade Post-Processing Pipeline
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(new THREE.Vector2(360, 800), 0.38, 0.36, 0.88);
    composer.addPass(bloomPass);

    const gradePass = new ShaderPass(CinemaGradeShader);
    composer.addPass(gradePass);

    const outputPass = new OutputPass();
    composer.addPass(outputPass);

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();

    function syncSelectionVisuals() {
      const selNode = sectorMap.get(selectedId) || sectorList[0];
      focalLight.position.set(selNode.x, selNode.topY + 2.4, selNode.z);
      steamUniforms.uFocusPos.value = [selNode.x, selNode.topY, selNode.z];

      monolithMeshes.forEach(({ beaconMat }, id) => {
        beaconMat.emissiveIntensity = id === selectedId ? 2.55 : 0.28;
      });
      ribbonEntries.forEach(r => {
        r.mesh.material = (r.a === selectedId || r.b === selectedId) ? activeRibbonMat : ribbonMat;
      });
    }
    syncSelectionVisuals();

    let lastW = 0, lastH = 0, lastQuality = "";
    function resize() {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (w === lastW && h === lastH && activeQuality === lastQuality) {
        return { w, h };
      }
      lastW = w; lastH = h; lastQuality = activeQuality;
      const maxDpr = activeQuality === "ultra" ? 1.5 : 1.15;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      composer.setSize(w, h);
      bloomPass.resolution.set(w, h);
      bloomPass.enabled = activeQuality === "ultra";
      return { w, h };
    }

    function pickAt(clientX, clientY) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length) {
        const sid = hits[0].object.userData.sectorId;
        if (sid) {
          if (sid === selectedId) onOpenEditorial(sid);
          else flyToSector(sid);
        }
      }
    }

    const tmpVec = new THREE.Vector3();
    function render(timeSec, dt) {
      const { w, h } = resize();

      const camX = camRig.tx + Math.sin(camRig.yaw) * Math.cos(camRig.pitch) * camRig.dist;
      const camY = camRig.ty + Math.sin(camRig.pitch) * camRig.dist;
      const camZ = camRig.tz + Math.cos(camRig.yaw) * Math.cos(camRig.pitch) * camRig.dist;
      camera.position.set(camX, Math.max(1.2, camY), camZ);
      camera.lookAt(camRig.tx, camRig.ty, camRig.tz);

      if (!reducedMotion && !readingActive) {
        steamUniforms.uTime.value = timeSec;
        rainUniforms.uTime.value = timeSec;
        rainLines.visible = true;
        ripples.forEach(rm => {
          rm.visible = true;
          const p = (timeSec * 0.42 + rm.userData.phase) % 1;
          const sc = 0.6 + p * 4.2;
          rm.scale.set(sc, sc, 1);
          rm.material.opacity = (1 - p) * 0.22;
        });
      } else {
        rainLines.visible = false;
        ripples.forEach(rm => { rm.visible = false; });
      }

      if (activeQuality === "ultra" || activeQuality === "balanced") {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }

      // Project floating 3D sector pins cleanly into screen space
      sectorList.forEach(s => {
        const pin = pinElements.get(s.id);
        if (!pin) return;
        tmpVec.set(s.x, s.topY + 0.85, s.z);
        tmpVec.project(camera);
        if (tmpVec.z > 1) {
          pin.style.opacity = "0";
          pin.style.pointerEvents = "none";
          return;
        }
        const sx = (tmpVec.x * 0.5 + 0.5) * w;
        const sy = (-tmpVec.y * 0.5 + 0.5) * h;
        const dist = camera.position.distanceTo(new THREE.Vector3(s.x, s.topY, s.z));
        const isAct = s.id === selectedId;
        pin.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
        pin.classList.toggle("is-active", isAct);
        pin.style.opacity = isAct ? "1" : dist < 44 ? "0.78" : "0.35";
        pin.style.pointerEvents = "auto";
      });
    }

    function dispose() {
      renderer.dispose();
      hdri.envRT.dispose();
      hdri.equirect.dispose();
      renderer.domElement.remove();
    }

    return { render, pickAt, syncSelectionVisuals, dispose, domElement: renderer.domElement };
  }

  // Runtime Auto-LOD FPS Monitor
  let lastT = performance.now();
  let slowFrames = 0;
  let fpsAvg = 60;
  let rafId = 0;

  function applyQualityMode(mode, autoTriggered = false) {
    activeQuality = mode;
    if (!autoTriggered) {
      requestedQuality = mode;
      try { localStorage.setItem("vk_quality_mode", mode); } catch {}
    }

    if (mode === "safe2d") {
      if (gl) { gl.dispose(); gl = null; }
      canvas2d.classList.remove("hidden");
    } else {
      canvas2d.classList.add("hidden");
      if (gl) { gl.dispose(); gl = null; }
      gl = initWebGL();
      if (!gl) {
        activeQuality = "safe2d";
        canvas2d.classList.remove("hidden");
      }
    }
    lastT = performance.now();
    slowFrames = 0;
    fpsAvg = 60;
    if (onQualityChange) onQualityChange(activeQuality, autoTriggered);
  }

  // Initialize requested mode (falls back cleanly to safe2d if WebGL unsupported)
  applyQualityMode(activeQuality, false);

  function flyToSector(id) {
    const node = sectorMap.get(id);
    if (!node) return;
    selectedId = id;
    camRig.targetTx = node.x;
    camRig.targetTy = node.topY * 0.65;
    camRig.targetTz = node.z;
    camRig.targetYaw = node.angle + Math.PI * 0.5;
    camRig.targetPitch = 0.34;
    camRig.targetDist = 17.5;
    if (gl) gl.syncSelectionVisuals();
    if (onSelectSector) onSelectSector(id);
  }

  function flyOverview() {
    camRig.targetTx = 0;
    camRig.targetTy = 1.2;
    camRig.targetTz = 0;
    camRig.targetPitch = 0.48;
    camRig.targetDist = 38;
  }

  function stepSector(dir) {
    const idx = sectorList.findIndex(s => s.id === selectedId);
    const next = sectorList[(idx + dir + sectorList.length) % sectorList.length];
    flyToSector(next.id);
    return next.id;
  }

  // Unified Spatial Camera Controls (Orbit / Tilt / Zoom / Sector Tap)
  container.addEventListener("pointerdown", e => {
    if (e.target.closest(".atlas-pin")) return;
    camRig.dragging = true;
    camRig.moved = false;
    camRig.lx = e.clientX;
    camRig.ly = e.clientY;
  });
  window.addEventListener("pointermove", e => {
    if (!camRig.dragging) return;
    const dx = e.clientX - camRig.lx;
    const dy = e.clientY - camRig.ly;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) camRig.moved = true;
    camRig.targetYaw -= dx * 0.0065;
    camRig.targetPitch = Math.max(0.14, Math.min(1.18, camRig.targetPitch + dy * 0.0055));
    camRig.lx = e.clientX;
    camRig.ly = e.clientY;
  });
  window.addEventListener("pointerup", e => {
    if (!camRig.dragging) return;
    camRig.dragging = false;
    if (!camRig.moved && gl) gl.pickAt(e.clientX, e.clientY);
  });
  container.addEventListener("wheel", e => {
    e.preventDefault();
    camRig.targetDist = Math.max(10, Math.min(58, camRig.targetDist * (e.deltaY > 0 ? 1.07 : 0.93)));
  }, { passive: false });

  // Pinch-to-zoom for mobile WebView
  container.addEventListener("touchstart", e => {
    if (e.touches.length === 2) {
      camRig.pinchDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  }, { passive: true });
  container.addEventListener("touchmove", e => {
    if (e.touches.length === 2 && camRig.pinchDist > 0) {
      const nd = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      camRig.targetDist = Math.max(10, Math.min(58, camRig.targetDist * (camRig.pinchDist / nd)));
      camRig.pinchDist = nd;
    }
  }, { passive: true });

  function frame(now) {
    const dt = Math.min(0.08, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;

    // Smooth camera flight & damped inertia
    const damp = 1 - Math.exp(-dt * 6.5);
    camRig.yaw += (camRig.targetYaw - camRig.yaw) * damp;
    camRig.pitch += (camRig.targetPitch - camRig.pitch) * damp;
    camRig.dist += (camRig.targetDist - camRig.dist) * damp;
    camRig.tx += (camRig.targetTx - camRig.tx) * damp;
    camRig.ty += (camRig.targetTy - camRig.ty) * damp;
    camRig.tz += (camRig.targetTz - camRig.tz) * damp;

    if (!camRig.dragging && !readingActive && !reducedMotion) {
      camRig.targetYaw += dt * 0.032; // Gentle cinematic camera drift
    }

    const timeSec = now * 0.001;
    if (gl && activeQuality !== "safe2d") {
      gl.render(timeSec, dt);
    } else {
      renderSafe2D(timeSec, dt);
    }

    // Check sustained frame-rate drop when actively orbiting/rendering
    const instFps = 1 / dt;
    fpsAvg = fpsAvg * 0.92 + instFps * 0.08;
    if (!readingActive && instFps < 18) {
      slowFrames++;
      if (slowFrames > 90) {
        slowFrames = 0;
        if (activeQuality === "ultra") applyQualityMode("balanced", true);
        else if (activeQuality === "balanced") applyQualityMode("safe2d", true);
      }
    } else {
      slowFrames = Math.max(0, slowFrames - 1);
    }

    if (onTelemetryUpdate && Math.floor(now / 600) !== Math.floor((now - dt * 1000) / 600)) {
      onTelemetryUpdate({ fps: Math.round(fpsAvg), quality: activeQuality });
    }

    rafId = requestAnimationFrame(frame);
  }
  rafId = requestAnimationFrame(frame);

  return {
    flyToSector,
    flyOverview,
    stepSector,
    setReadingActive: v => { readingActive = v; },
    setQuality: m => applyQualityMode(m, false),
    getQuality: () => activeQuality,
    getSelectedId: () => selectedId,
    destroy: () => {
      cancelAnimationFrame(rafId);
      if (gl) gl.dispose();
    }
  };
}
