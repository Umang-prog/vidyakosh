/* ============================================================================
   VidyaKosh — Interactive Concept Constellation (Sculpted Graph Relief)
   - Zoomable, pan-friendly semantic node map (topics, thinkers, timelines, cross-links)
   - Depth Haze (subtle drifting mist bands), Telemetry Drift (auto-paused on swipe/scroll)
   - Node Dossier: Prerequisites, Linked Debates, and "Read Next" routes
   ============================================================================ */

export const THINKER_NODES = [
  {
    id: "tk-patanjali",
    kind: "thinker",
    era: "~200 BCE",
    glyph: "◈",
    x: -240, y: -155,
    realm: "mind",
    title: { en: "Patañjali · Yoga Sūtras", hi: "पतंजलि · योगसूत्र" },
    summary: { en: "8-fold attentional phenomenology (citta-vṛtti-nirodha).", hi: "चित्त-वृत्ति-निरोध एवं अष्टांग ध्यान विज्ञान।" },
    prereqs: ["human-mind"],
    debate: { en: "Is pure witness awareness (Puruṣa) irreducible to neural correlates?", hi: "क्या साक्षी-चेतना को केवल तंत्रिका-संबंधों तक सीमित किया जा सकता है?" },
    readNext: ["human-mind", "psychology"]
  },
  {
    id: "tk-shankara",
    kind: "thinker",
    era: "788–820 CE",
    glyph: "ॐ",
    x: -310, y: 85,
    realm: "mind",
    title: { en: "Ādi Śaṅkara · Advaita", hi: "आदि शंकराचार्य · अद्वैत" },
    summary: { en: "Non-dual epistemic critique of subject–object duality.", hi: "अद्वैत वेदांत एवं द्रष्टा-दृश्य विवेक।" },
    prereqs: ["philosophy", "ancient"],
    debate: { en: "Vivarta-vāda (appearance) vs. emergent physicalism in philosophy of mind.", hi: "विवर्तवाद बनाम आधुनिक भौतिकवादी चेतना सिद्धांत।" },
    readNext: ["philosophy", "human-mind"]
  },
  {
    id: "tk-aryabhata",
    kind: "thinker",
    era: "476–550 CE",
    glyph: "☉",
    x: 245, y: -165,
    realm: "cosmos",
    title: { en: "Āryabhaṭa · Āryabhaṭīya", hi: "आर्यभट · आर्यभटीय" },
    summary: { en: "Diurnal Earth rotation, Kuṭṭaka Diophantine solver & Ardha-jyā tables.", hi: "पृथ्वी का घूर्णन, कुट्टक समीकरण और अर्ध-ज्या त्रिकोणमिति।" },
    prereqs: ["mathematics", "khagolshastra"],
    debate: { en: "Heliocentric/rotational hints vs. geocentric observational epicycles.", hi: "पृथ्वी-भ्रमण सिद्धांत बनाम पारंपरिक भूकेंद्रित मॉडल।" },
    readNext: ["siddhanta", "khagolshastra"]
  },
  {
    id: "tk-bhaskara",
    kind: "thinker",
    era: "1114–1185 CE",
    glyph: "∫",
    x: 295, y: 95,
    realm: "cosmos",
    title: { en: "Bhāskara II · Siddhānta Śiromaṇi", hi: "भास्कराचार्य द्वितीय · सिद्धांत शिरोमणि" },
    summary: { en: "Tātkālika instantaneous motion (proto-calculus) & Cakravāla Pell solver.", hi: "तात्कालिक गति (कलन का आदि रूप) व चक्रवाल विधि।" },
    prereqs: ["mathematics", "siddhanta"],
    debate: { en: "Infinitesimal difference quotients vs. rigorous Cauchy–Weierstrass limits.", hi: "तात्कालिक अंतर विधि बनाम आधुनिक सीमा-सिद्धांत।" },
    readNext: ["mathematics", "siddhanta"]
  },
  {
    id: "tk-dirac",
    kind: "thinker",
    era: "1928–1948 CE",
    glyph: "ψ",
    x: 10, y: -230,
    realm: "law",
    title: { en: "Dirac & Feynman · QFT", hi: "डिराक व फाइनमैन · क्वांटम क्षेत्र" },
    summary: { en: "Relativistic spinors, path integrals & gauge symmetry.", hi: "सापेक्षिक स्पिनर, पाथ-इंटीग्रल व गेज सममिति।" },
    prereqs: ["physics", "mathematics"],
    debate: { en: "Renormalization as effective field theory vs. UV-complete quantum gravity.", hi: "प्रभावी क्षेत्र सिद्धांत बनाम पूर्ण क्वांटम गुरुत्व।" },
    readNext: ["quantum", "physics"]
  },
  {
    id: "tk-friston",
    kind: "thinker",
    era: "2010–Present",
    glyph: "Ψ",
    x: -75, y: 215,
    realm: "mind",
    title: { en: "Friston & Tononi · FEP / IIT", hi: "फ्रिस्टन व टोनोनी · चेतना मॉडल" },
    summary: { en: "Free Energy Principle, Markov blankets & Integrated Information (Φ).", hi: "मुक्त-ऊर्जा सिद्धांत, मार्कोव ब्लैंकेट व एकीकृत सूचना (Φ)।" },
    prereqs: ["psychology", "biology"],
    debate: { en: "Does high Φ suffice for phenomenal consciousness or only functional integration?", hi: "क्या उच्च Φ मात्र से अनुभूति उत्पन्न होती है या केवल कार्यात्मक एकीकरण?" },
    readNext: ["human-mind", "psychology"]
  }
];

export const NODE_ROUTES = {
  "human-mind": { prereqs: ["psychology", "biology"], debate: { en: "Hard Problem of qualia vs. predictive-processing illusionism.", hi: "क्वालिया की कठिन समस्या बनाम प्रिडिक्टिव-प्रोसेसिंग।" }, next: ["psychology", "philosophy", "quantum"] },
  "psychology": { prereqs: ["human-mind", "biology"], debate: { en: "Dual-process heuristics vs. Bayesian rational-actor priors.", hi: "द्वैत-प्रक्रिया अनुमान बनाम बेज़ियन तर्क-मॉडल।" }, next: ["human-mind", "philosophy"] },
  "philosophy": { prereqs: ["ancient", "human-mind"], debate: { en: "Ontic structural realism vs. Advaita non-dual ground.", hi: "संरचनात्मक यथार्थवाद बनाम अद्वैत अधिष्ठान।" }, next: ["quantum", "mathematics"] },
  "ancient": { prereqs: ["siddhanta"], debate: { en: "Oral mnemonic transmission fidelity vs. manuscript recensions.", hi: "मौखिक स्मृति परंपरा की सटीकता बनाम पांडुलिपि पाठभेद।" }, next: ["siddhanta", "khagolshastra", "philosophy"] },
  "science": { prereqs: ["mathematics"], debate: { en: "Popperian falsification vs. Kuhnian paradigm shifts.", hi: "पॉपर का असत्यता-परीक्षण बनाम कुहन का प्रतिमान परिवर्तन।" }, next: ["physics", "chemistry", "biology"] },
  "quantum": { prereqs: ["physics", "mathematics"], debate: { en: "Many-Worlds unitary branching vs. objective collapse / QBism.", hi: "बहु-ब्रह्माण्ड शाखाएँ बनाम वस्तुनिष्ठ पतन / क्यूबिज़्म।" }, next: ["physics", "philosophy"] },
  "mathematics": { prereqs: ["science"], debate: { en: "Mathematical Platonism vs. constructivist intuitionism.", hi: "गणितीय प्लेटोवाद बनाम रचनात्मक अंतर्ज्ञानवाद।" }, next: ["quantum", "siddhanta"] },
  "physics": { prereqs: ["mathematics"], debate: { en: "Background-independent loop gravity vs. holographic AdS/CFT.", hi: "लूप क्वांटम गुरुत्व बनाम होलोग्राफिक AdS/CFT।" }, next: ["quantum", "khagolshastra"] },
  "biology": { prereqs: ["chemistry"], debate: { en: "Gene-centric selection vs. multi-level evo-devo plasticity.", hi: "जीन-केंद्रित चयन बनाम बहु-स्तरीय ईवो-डेवो।" }, next: ["human-mind", "chemistry"] },
  "chemistry": { prereqs: ["quantum", "physics"], debate: { en: "Reduction of chemical bonding to Dirac–Fock orbitals vs. emergent kinetics.", hi: "रासायनिक बंधन का क्वांटम न्यूनीकरण बनाम उभरती गतिकी।" }, next: ["biology", "geology"] },
  "khagolshastra": { prereqs: ["siddhanta", "physics"], debate: { en: "Sidereal Nakṣatra anchoring vs. tropical vernal-equinox precession.", hi: "निरयण नक्षत्र आधार बनाम सायन अयनांश गणना।" }, next: ["siddhanta", "physics"] },
  "siddhanta": { prereqs: ["mathematics", "ancient"], debate: { en: "Geometric epicycle parameters vs. Keplerian elliptical perturbations.", hi: "ज्यामितीय अधिचक्र बनाम केप्लर दीर्घवृत्तीय गति।" }, next: ["khagolshastra", "mathematics"] },
  "geology": { prereqs: ["chemistry", "physics"], debate: { en: "Gradualist uniformitarianism vs. punctuated bolide/LIP catastrophes.", hi: "क्रमिक एकरूपतावाद बनाम आकस्मिक महा-प्रलय।" }, next: ["biology", "science"] },
  "cosmos": { prereqs: ["physics", "khagolshastra"], debate: { en: "ΛCDM dark energy vs. Hubble tension & early JWST galaxies.", hi: "ΛCDM डार्क एनर्जी बनाम हबल तनाव।" }, next: ["quantum", "khagolshastra"] }
};

export function initConceptConstellation({
  canvas,
  disciplines,
  getLang,
  getTheme,
  getSelectedId,
  onSelectDiscipline,
  onOpenChamber
}) {
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Build unified semantic graph (14 topic nodes + 6 thinker nodes)
  const topicNodes = disciplines.map((d, i) => {
    const ring = d.realm === "mind" ? 130 : d.realm === "law" ? 215 : 295;
    const angle = (i / disciplines.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id: d.id,
      kind: "topic",
      era: d.realm.toUpperCase(),
      glyph: d.glyph,
      colorVar: d.colorVar,
      realm: d.realm,
      x: Math.cos(angle) * ring,
      y: Math.sin(angle) * ring,
      title: d.title,
      summary: d.essence,
      connections: d.connections || [],
      raw: d
    };
  });

  const allNodes = [...topicNodes, ...THINKER_NODES];
  const nodeMap = Object.fromEntries(allNodes.map(n => [n.id, n]));

  // Sparse telemetry drift particles (auto-paused when swiping/reading/scrolling)
  const streaks = Array.from({ length: 22 }, (_, i) => ({
    x: (Math.sin(i * 19.3) * 0.5 + 0.5),
    y: (Math.cos(i * 7.7) * 0.5 + 0.5),
    len: 14 + (i % 4) * 8,
    speed: 0.012 + (i % 5) * 0.004,
    alpha: 0.06 + (i % 3) * 0.03
  }));

  const cam = { x: 0, y: 0, zoom: 0.72, dragging: false, moved: false, lx: 0, ly: 0 };
  let activeNodeId = getSelectedId() || "quantum";
  let pauseUntil = 0;
  let lastFrame = performance.now();
  let fpsLow = false;
  let rafId = 0;

  // Auto-pause ambient motion during active reading, scrolling, or swiping
  function pauseAmbient(ms = 900) {
    pauseUntil = Math.max(pauseUntil, performance.now() + ms);
  }
  window.addEventListener("scroll", () => pauseAmbient(900), { passive: true, capture: true });
  window.addEventListener("touchmove", () => pauseAmbient(900), { passive: true });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, fpsLow ? 1.25 : 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(260, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function toScreen(nx, ny, w, h) {
    return {
      x: w * 0.5 + (nx - cam.x) * cam.zoom,
      y: h * 0.45 + (ny - cam.y) * cam.zoom
    };
  }

  function drawTopographicContours(w, h, theme) {
    // Sculpted Graph Relief: crisp topographic elevation contours around the 3 realm clusters
    const clusters = [
      { cx: 0, cy: 0, radii: [110, 185, 265, 345] },
      { cx: -245, cy: -35, radii: [70, 115] },
      { cx: 255, cy: -25, radii: [75, 125] }
    ];
    ctx.save();
    clusters.forEach((cl, idx) => {
      const p = toScreen(cl.cx, cl.cy, w, h);
      cl.radii.forEach((r, ri) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * cam.zoom, 0, Math.PI * 2);
        ctx.strokeStyle = theme.isLight
          ? `rgba(138, 88, 0, ${0.07 - ri * 0.012})`
          : `rgba(214, 170, 86, ${idx === 0 ? 0.085 - ri * 0.014 : 0.06})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    });
    ctx.restore();
  }

  function drawDepthHaze(w, h, now, theme) {
    if (reducedMotion || fpsLow || cam.zoom < 0.45) return;
    // Ultra-soft slow-drifting volumetric mist bands separating foreground/background
    const drift = Math.sin(now * 0.00028) * 28;
    const g = ctx.createRadialGradient(w * 0.5 + drift, h * 0.44, 24, w * 0.5 + drift, h * 0.44, Math.max(w, h) * 0.58);
    if (theme.isLight) {
      g.addColorStop(0, "rgba(138, 88, 0, 0.035)");
      g.addColorStop(1, "rgba(243, 237, 224, 0)");
    } else {
      g.addColorStop(0, "rgba(56, 189, 248, 0.04)");
      g.addColorStop(0.55, "rgba(223, 178, 91, 0.025)");
      g.addColorStop(1, "rgba(3, 4, 8, 0)");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function drawTelemetryDrift(w, h, dt, now, theme) {
    if (reducedMotion || fpsLow || now < pauseUntil) return;
    ctx.save();
    ctx.strokeStyle = theme.isLight ? "rgba(138, 88, 0, 0.14)" : "rgba(223, 178, 91, 0.16)";
    ctx.lineWidth = 1;
    streaks.forEach(s => {
      s.y = (s.y + s.speed * dt * 0.04) % 1.1;
      const sx = s.x * w;
      const sy = s.y * h;
      ctx.globalAlpha = s.alpha;
      ctx.beginPath();
      ctx.moveTo(sx, sy - s.len);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    });
    ctx.restore();
  }

  function draw(now = performance.now()) {
    const dt = Math.min(48, now - lastFrame);
    lastFrame = now;
    if (dt > 38) fpsLow = true;

    const { w, h } = resize();
    const theme = getTheme();
    const lang = getLang();
    ctx.clearRect(0, 0, w, h);

    drawDepthHaze(w, h, now, theme);
    drawTopographicContours(w, h, theme);
    drawTelemetryDrift(w, h, dt, now, theme);

    // Draw edges (prerequisites & cross-links)
    const activeNode = nodeMap[activeNodeId];
    allNodes.forEach(n => {
      const p1 = toScreen(n.x, n.y, w, h);
      const targets = n.kind === "topic"
        ? (n.connections || []).map(c => c.targetId)
        : (n.prereqs || []);
      targets.forEach(tid => {
        const tNode = nodeMap[tid];
        if (!tNode) return;
        const p2 = toScreen(tNode.x, tNode.y, w, h);
        const isLit = n.id === activeNodeId || tid === activeNodeId;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        // Subtle curved relief arc
        const mx = (p1.x + p2.x) * 0.5 + (p2.y - p1.y) * 0.08;
        const my = (p1.y + p2.y) * 0.5 - (p2.x - p1.x) * 0.08;
        ctx.quadraticCurveTo(mx, my, p2.x, p2.y);
        ctx.strokeStyle = isLit ? theme.primary : (theme.isLight ? "rgba(90,81,67,0.22)" : "rgba(157,164,180,0.16)");
        ctx.lineWidth = isLit ? 1.7 : 0.9;
        ctx.stroke();
      });
    });

    // Draw sculpted geometric nodes (hex/diamond for thinkers, double-bezel disc for topics)
    allNodes.forEach(n => {
      const p = toScreen(n.x, n.y, w, h);
      if (p.x < -60 || p.x > w + 60 || p.y < -60 || p.y > h + 60) return;

      const isAct = n.id === activeNodeId;
      const r = (n.kind === "thinker" ? 13 : 17) * Math.max(0.75, Math.min(1.25, cam.zoom));

      ctx.save();
      if (isAct) {
        // Practical Light micro-bloom restricted strictly to active node
        const bloom = ctx.createRadialGradient(p.x, p.y, r * 0.4, p.x, p.y, r * 2.2);
        bloom.addColorStop(0, "rgba(223, 178, 91, 0.34)");
        bloom.addColorStop(1, "transparent");
        ctx.fillStyle = bloom;
        ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.2, 0, Math.PI * 2); ctx.fill();
      }

      if (n.kind === "thinker") {
        // Crisp diamond/octagonal relief for Thinkers & Timelines
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - r);
        ctx.lineTo(p.x + r, p.y);
        ctx.lineTo(p.x, p.y + r);
        ctx.lineTo(p.x - r, p.y);
        ctx.closePath();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      }

      ctx.fillStyle = theme.isLight ? "#fcf9f1" : "#0b0f1a";
      ctx.fill();
      ctx.lineWidth = isAct ? 2.1 : 1.1;
      ctx.strokeStyle = isAct ? theme.primary : (theme.isLight ? "rgba(132,86,12,0.42)" : "rgba(214,170,86,0.34)");
      ctx.stroke();

      // Inner glyph
      ctx.fillStyle = isAct ? theme.primary : theme.fg;
      ctx.font = `700 ${Math.round(r * 0.85)}px 'Segoe UI Symbol', Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n.glyph, p.x, p.y + 0.5);

      // Label at comfortable zoom or when active
      if (cam.zoom >= 0.58 || isAct) {
        const lbl = (n.title[lang === "hi" ? "hi" : "en"] || "").split(/[:·]/)[0].trim();
        ctx.font = `${isAct ? "700" : "500"} 10.5px 'Inter', sans-serif`;
        ctx.fillStyle = isAct ? theme.primary : theme.muted;
        ctx.fillText(lbl, p.x, p.y + r + 11);
      }
      ctx.restore();
    });
  }

  function renderDossier(nodeId) {
    activeNodeId = nodeId;
    const node = nodeMap[nodeId];
    if (!node) return;
    const lang = getLang();
    const tFn = o => !o ? "" : (typeof o === "string" ? o : (lang === "hi" ? o.hi : lang === "en" ? o.en : `${o.en} · ${o.hi}`));

    const titleEl = document.getElementById("constellation-node-title");
    const eraEl = document.getElementById("constellation-node-era");
    const sumEl = document.getElementById("constellation-node-summary");
    const prereqEl = document.getElementById("constellation-prereqs");
    const debateEl = document.getElementById("constellation-debate");
    const nextEl = document.getElementById("constellation-next");

    if (titleEl) titleEl.textContent = `${node.glyph} ${tFn(node.title)}`;
    if (eraEl) eraEl.textContent = node.kind === "thinker" ? `THINKER · ${node.era}` : `REALM · ${node.era}`;
    if (sumEl) sumEl.textContent = tFn(node.summary);

    const route = node.kind === "topic" ? (NODE_ROUTES[node.id] || { prereqs: [], debate: { en: "", hi: "" }, next: [] }) : {
      prereqs: node.prereqs || [],
      debate: node.debate,
      next: node.readNext || []
    };

    if (prereqEl) {
      prereqEl.innerHTML = (route.prereqs || []).map(pid => {
        const pn = nodeMap[pid];
        if (!pn) return "";
        const lbl = (pn.title[lang === "hi" ? "hi" : "en"] || "").split(/[:·]/)[0].trim();
        return `<button type="button" data-cjump="${pid}" class="dossier-tag">${pn.glyph} ${lbl}</button>`;
      }).join("");
      prereqEl.querySelectorAll("[data-cjump]").forEach(btn => {
        btn.onclick = () => {
          renderDossier(btn.dataset.cjump);
          onSelectDiscipline(btn.dataset.cjump);
        };
      });
    }

    if (debateEl) {
      debateEl.textContent = tFn(route.debate);
    }

    if (nextEl) {
      nextEl.innerHTML = (route.next || []).map(nid => {
        const nn = nodeMap[nid];
        if (!nn) return "";
        const lbl = (nn.title[lang === "hi" ? "hi" : "en"] || "").split(/[:·]/)[0].trim();
        return `<button type="button" data-cread="${nid}" class="chip-pill" style="font-size:0.68rem;padding:0.26rem 0.58rem;">Read: ${nn.glyph} ${lbl} →</button>`;
      }).join("");
      nextEl.querySelectorAll("[data-cread]").forEach(btn => {
        btn.onclick = () => onOpenChamber(btn.dataset.cread);
      });
    }
  }

  // Pointer pan & node tap
  canvas.addEventListener("pointerdown", e => {
    cam.dragging = true;
    cam.moved = false;
    cam.lx = e.clientX;
    cam.ly = e.clientY;
    pauseAmbient(1200);
  });
  window.addEventListener("pointermove", e => {
    if (!cam.dragging) return;
    const dx = e.clientX - cam.lx;
    const dy = e.clientY - cam.ly;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) cam.moved = true;
    cam.x -= dx / cam.zoom;
    cam.y -= dy / cam.zoom;
    cam.lx = e.clientX;
    cam.ly = e.clientY;
    pauseAmbient(900);
    draw();
  });
  window.addEventListener("pointerup", e => {
    if (!cam.dragging) return;
    cam.dragging = false;
    if (!cam.moved) {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      let hit = null;
      let minD = 28;
      allNodes.forEach(n => {
        const s = toScreen(n.x, n.y, rect.width, rect.height);
        const dist = Math.hypot(s.x - px, s.y - py);
        if (dist < minD) { minD = dist; hit = n; }
      });
      if (hit) {
        renderDossier(hit.id);
        if (hit.kind === "topic") onSelectDiscipline(hit.id);
        draw();
      }
    }
  });
  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    cam.zoom = Math.max(0.42, Math.min(1.9, cam.zoom * (e.deltaY > 0 ? 0.92 : 1.08)));
    pauseAmbient(900);
    draw();
  }, { passive: false });

  function startLoop() {
    if (rafId) return;
    const tick = now => {
      if (!canvas.closest("#world-cosmos")?.classList.contains("hidden")) {
        draw(now);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  return {
    draw,
    startLoop,
    zoomIn: () => { cam.zoom = Math.min(1.9, cam.zoom * 1.18); draw(); },
    zoomOut: () => { cam.zoom = Math.max(0.42, cam.zoom * 0.85); draw(); },
    reset: () => { cam.x = 0; cam.y = 0; cam.zoom = 0.72; draw(); },
    selectNode: id => { renderDossier(id); draw(); }
  };
}
