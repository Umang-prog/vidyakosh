/* ============================================================================
   VidyaKosh — Innovations Orchestrator (ES Module)
   Wires: Visual Craft Fresnel Sheen, Concept Constellation, Dual-Lens Workspace,
   Continuous Offline TTS Study Queue, and Ask the Corpus Revision Mode.
   ============================================================================ */

import { initConceptConstellation } from "./constellation.js";
import { initDualLensWorkspace } from "./workspace.js";
import { initTtsQueue } from "./tts-queue.js";
import { initAskCorpus } from "./ask-corpus.js";

function bootstrapInnovations() {
  const vk = window.__VIDYAKOSH__;
  if (!vk) return;

  // 1. Pointer / Scroll-reactive subtle Fresnel sheen (throttled via rAF)
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let sheenPending = false;
    let sx = 50, sy = 15;
    const commitSheen = () => {
      sheenPending = false;
      document.documentElement.style.setProperty("--vk-sheen-x", `${sx}%`);
      document.documentElement.style.setProperty("--vk-sheen-y", `${sy}%`);
    };
    window.addEventListener("pointermove", e => {
      sx = Math.round((e.clientX / Math.max(1, window.innerWidth)) * 100);
      sy = Math.round((e.clientY / Math.max(1, window.innerHeight)) * 100);
      if (!sheenPending) {
        sheenPending = true;
        requestAnimationFrame(commitSheen);
      }
    }, { passive: true });
  }

  // 2. Dual-Lens Workspace
  const workspace = initDualLensWorkspace({
    getDiscipline: () => vk.getActiveDiscipline(),
    getDepth: () => vk.state.depth,
    getLang: () => vk.state.lang,
    onShardLoaded: () => { if (tts) tts.updateUI(); }
  });

  // 3. Offline TTS Study Queue
  const tts = initTtsQueue({
    disciplines: vk.DISCIPLINES,
    getLang: () => vk.state.lang,
    getDepth: () => vk.state.depth,
    getActiveShard: () => workspace.getActiveShard()
  });

  // 4. Ask the Corpus Local Revision Mode
  const askCorpus = initAskCorpus({
    getDiscipline: () => vk.getActiveDiscipline(),
    getDepth: () => vk.state.depth,
    getLang: () => vk.state.lang,
    getActiveShard: () => workspace.getActiveShard()
  });

  // 5. Concept Constellation (Sculpted Graph Relief replacing basic Mind Map)
  const constellation = initConceptConstellation({
    canvas: document.getElementById("constellation-canvas"),
    disciplines: vk.DISCIPLINES,
    getLang: () => vk.state.lang,
    getTheme: () => vk.getThemeColors(),
    getSelectedId: () => vk.state.selectedId,
    onSelectDiscipline: id => { vk.state.selectedId = id; },
    onOpenChamber: id => vk.enterChamber(id)
  });

  if (constellation) {
    constellation.startLoop();
    constellation.selectNode(vk.state.selectedId);
    const zIn = document.getElementById("constellation-zoom-in");
    const zOut = document.getElementById("constellation-zoom-out");
    const zReset = document.getElementById("constellation-reset");
    if (zIn) zIn.onclick = () => constellation.zoomIn();
    if (zOut) zOut.onclick = () => constellation.zoomOut();
    if (zReset) zReset.onclick = () => constellation.reset();
  }

  // Listen to Chamber renders from core index.html
  window.addEventListener("vk:chamber-rendered", () => {
    workspace.refresh();
  });

  const listenChapterBtn = document.getElementById("chamber-listen-btn");
  if (listenChapterBtn) {
    listenChapterBtn.onclick = () => tts.enqueueAndPlay(vk.state.selectedId);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrapInnovations);
} else {
  bootstrapInnovations();
}
