/* ============================================================================
   VidyaKosh — Radial Cosmic Sanctuary App Controller
   - Preserves all 14 disciplines, 35 Shiv / 25 Shakti & UTF-8 shards,
     Dual-Lens Workspace, Highlights/Bookmarks, Offline TTS Queue, Ask Corpus
   - Zero rain/weather particles, zero towers; auto-pauses animations on scroll/reader
   ============================================================================ */

import { DISCIPLINES, DEPTH_META, REALM_LABELS, SYNTHESIS_THREADS } from "../corpus-data.js";
import { parseStrictUtf8Shard, loadHighlights, saveHighlights, HIGHLIGHT_TAGS } from "../workspace.js";
import { initTtsQueue } from "../tts-queue.js";
import { initAskCorpus } from "../ask-corpus.js";

const SAVED_KEY = "vk_saved";
const SEALED_KEY = "vk_sealed";
const EXPLORED_KEY = "vk_explored";
const SHARD_KEY = "vk_active_shard_v1";

export const ORBIT_DISCIPLINE_NODES = [
  { id: "science", glyph: "⚛", left: "50%", top: "9%", label: { hi: "विज्ञान", en: "Science" } },
  { id: "khagolshastra", glyph: "☉", left: "71%", top: "13%", label: { hi: "ब्रह्मांड एवं खगोलशास्त्र", en: "Astronomy" } },
  { id: "physics", glyph: "∇", left: "87%", top: "27%", label: { hi: "भौतिकी", en: "Physics" } },
  { id: "chemistry", glyph: "⬡", left: "89%", top: "47%", label: { hi: "रसायन विज्ञान", en: "Chemistry" } },
  { id: "biology", glyph: "✺", left: "87%", top: "67%", label: { hi: "जीव विज्ञान", en: "Biology" } },
  { id: "mathematics", glyph: "∫", left: "72%", top: "84%", label: { hi: "गणित", en: "Mathematics" } },
  { id: "siddhanta", glyph: "☸", left: "50%", top: "91%", label: { hi: "तत्व एवं सिद्धांत", en: "Principles & Siddhanta" } },
  { id: "geology", glyph: "△", left: "28%", top: "84%", label: { hi: "भूविज्ञान", en: "Geology" } },
  { id: "philosophy", glyph: "Φ", left: "13%", top: "67%", label: { hi: "दर्शन शास्त्र", en: "Philosophy" } },
  { id: "ancient", glyph: "◈", left: "11%", top: "47%", label: { hi: "वेद एवं प्राचीन ज्ञान", en: "Vedas & Antiquity" } },
  { id: "human-mind", glyph: "ॐ", left: "13%", top: "27%", label: { hi: "योग एवं चेतना विज्ञान", en: "Yoga & Consciousness" } },
  { id: "psychology", glyph: "Ψ", left: "29%", top: "13%", label: { hi: "मनोविज्ञान", en: "Psychology" } }
];

export const FEATURED_CATEGORIES = [
  { id: "human-mind", glyph: "ॐ", title: { hi: "मानव मन की गहराइयाँ", en: "Depths of Human Mind" }, sub: "Consciousness" },
  { id: "quantum", glyph: "ψ", title: { hi: "क्वांटम विज्ञान", en: "Quantum Science" }, sub: "Quantum Field" },
  { id: "ancient", glyph: "◈", title: { hi: "तंत्र मंत्र एवं रहस्य विज्ञान", en: "Tantra, Mantra & Mystery" }, sub: "Vedic & Agama" },
  { id: "geology", glyph: "△", title: { hi: "पृथ्वी एवं भूगोल", en: "Earth & Geography" }, sub: "Deep Geology" },
  { id: "biology", glyph: "✺", title: { hi: "चिकित्सा एवं स्वास्थ्य विज्ञान", en: "Medicine & Health Science" }, sub: "Bio-Systems" },
  { id: "science", glyph: "⚛", title: { hi: "प्रौद्योगिकी एवं भविष्य का विश्व", en: "Technology & Future World" }, sub: "Frontier Tech" }
];

export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

export function initSanctuaryApp() {
  const state = {
    tab: "home", // "home" | "library" | "explore" | "studylist" | "settings"
    lang: localStorage.getItem("vk_lang") || "dual",
    depth: localStorage.getItem("vk_depth") || "phd",
    realmFilter: "all",
    selectedId: localStorage.getItem("vk_selected") || "human-mind",
    motionPaused: window.matchMedia("(prefers-reduced-motion: reduce)").matches || localStorage.getItem("vk_motion_paused") === "1",
    dualLensOpen: false,
    secondaryMode: "source",
    saved: new Set(),
    sealed: new Set(),
    explored: new Set(),
    highlights: loadHighlights(),
    activeShard: null
  };

  try {
    JSON.parse(localStorage.getItem(SAVED_KEY) || "[]").forEach(k => state.saved.add(k));
    JSON.parse(localStorage.getItem(SEALED_KEY) || "[]").forEach(k => state.sealed.add(k));
    JSON.parse(localStorage.getItem(EXPLORED_KEY) || "[]").forEach(k => state.explored.add(k));
    const sh = localStorage.getItem(SHARD_KEY);
    if (sh) state.activeShard = JSON.parse(sh);
  } catch {}

  function persist() {
    try {
      localStorage.setItem("vk_lang", state.lang);
      localStorage.setItem("vk_depth", state.depth);
      localStorage.setItem("vk_selected", state.selectedId);
      localStorage.setItem("vk_motion_paused", state.motionPaused ? "1" : "0");
      localStorage.setItem(SAVED_KEY, JSON.stringify([...state.saved]));
      localStorage.setItem(SEALED_KEY, JSON.stringify([...state.sealed]));
      localStorage.setItem(EXPLORED_KEY, JSON.stringify([...state.explored]));
      if (state.activeShard) localStorage.setItem(SHARD_KEY, JSON.stringify(state.activeShard));
      else localStorage.removeItem(SHARD_KEY);
    } catch {}
  }

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    if (state.lang === "en") return obj.en;
    if (state.lang === "hi") return obj.hi;
    return `${obj.en} · ${obj.hi}`;
  }

  function tRich(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return `<p>${escapeHtml(obj)}</p>`;
    if (state.lang === "en") return `<p>${escapeHtml(obj.en)}</p>`;
    if (state.lang === "hi") return `<p lang="hi">${escapeHtml(obj.hi)}</p>`;
    return `<p>${escapeHtml(obj.en)}</p><p lang="hi" class="ed-hi-para">${escapeHtml(obj.hi)}</p>`;
  }

  function tMultiPara(obj) {
    if (!obj) return "";
    const enParts = String(obj.en || "").split(/\n+/).filter(Boolean);
    const hiParts = String(obj.hi || "").split(/\n+/).filter(Boolean);
    if (state.lang === "en") return enParts.map(p => `<p>${escapeHtml(p)}</p>`).join("");
    if (state.lang === "hi") return hiParts.map(p => `<p lang="hi">${escapeHtml(p)}</p>`).join("");
    const len = Math.max(enParts.length, hiParts.length);
    let out = "";
    for (let i = 0; i < len; i++) {
      if (enParts[i]) out += `<p>${escapeHtml(enParts[i])}</p>`;
      if (hiParts[i]) out += `<p lang="hi" class="ed-hi-para">${escapeHtml(hiParts[i])}</p>`;
    }
    return out;
  }

  const shellEl = document.getElementById("vk-shell");
  const scrollViewEl = document.getElementById("vk-scroll-view");
  const artworkWrap = document.getElementById("sanctuary-artwork-wrap");
  const orbitLayer = document.getElementById("sanctuary-orbit-layer");
  const catGridEl = document.getElementById("category-grid");
  const readerEl = document.getElementById("reader-overlay");
  const readerScroll = document.getElementById("reader-scroll");
  const readerBar = document.getElementById("reader-progress");

  // Auto-pause CSS orbital & parallax animations during scrolling or reader mode
  let scrollTimer = 0;
  function syncMotionState(scrollingNow = false) {
    const paused = state.motionPaused || scrollingNow || !readerEl.classList.contains("hidden");
    shellEl.classList.toggle("is-paused", paused);
    shellEl.classList.toggle("is-reading", !readerEl.classList.contains("hidden"));
  }

  scrollViewEl.addEventListener("scroll", () => {
    syncMotionState(true);
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => syncMotionState(false), 320);

    // Lightweight CSS parallax shift on hero artwork (auto-disabled under reduced motion)
    if (!state.motionPaused && artworkWrap && state.tab === "home") {
      const y = Math.min(28, scrollViewEl.scrollTop * 0.14);
      artworkWrap.style.transform = `translate(-50%, calc(-50% + ${y}px))`;
    }
  }, { passive: true });

  // Render 12 Orbiting Glass-Sphere Discipline Nodes
  function renderOrbitNodes() {
    if (!orbitLayer) return;
    orbitLayer.innerHTML = ORBIT_DISCIPLINE_NODES.map(n => {
      const lbl = state.lang === "en" ? n.label.en : n.label.hi;
      return `
        <button type="button" class="orbit-node" data-open-id="${n.id}" style="left:${n.left};top:${n.top};" aria-label="${escapeHtml(n.label.hi)} ${escapeHtml(n.label.en)}">
          <span class="orbit-orb font-scholar">${n.glyph}</span>
          <span class="orbit-lbl">${escapeHtml(lbl)}</span>
        </button>
      `;
    }).join("");
    orbitLayer.querySelectorAll("[data-open-id]").forEach(b => {
      b.onclick = () => openReader(b.dataset.openId);
    });
  }

  // Render 2-row, 3-column Gold-Bordered Category Grid
  function renderCategoryGrid() {
    if (!catGridEl) return;
    catGridEl.innerHTML = FEATURED_CATEGORIES.map(c => {
      const title = state.lang === "en" ? c.title.en : c.title.hi;
      return `
        <button type="button" class="cat-card" data-open-id="${c.id}">
          <span class="cat-card-icon font-scholar">${c.glyph}</span>
          <span class="cat-card-title">${escapeHtml(title)}</span>
          <span class="cat-card-foot">
            <span>${escapeHtml(c.sub)}</span>
            <span aria-hidden="true">→</span>
          </span>
        </button>
      `;
    }).join("");
    catGridEl.querySelectorAll("[data-open-id]").forEach(b => {
      b.onclick = () => openReader(b.dataset.openId);
    });
  }

  // Render Library Tab (ग्रंथालय) — All 14 Disciplines + Shiv/Shakti & UTF-8 Shards
  function renderLibraryTab() {
    const el = document.getElementById("tab-library");
    el.innerHTML = `
      <div>
        <h2 class="panel-heading">ग्रंथालय · Sacred Codex Library</h2>
        <p class="panel-sub">All 14 disciplines calibrated from Student to Master &amp; PhD frontier.</p>
      </div>
      <div class="manuscript-plate" style="display:flex;flex-direction:column;gap:0.55rem;">
        <div class="ed-eyebrow">Modular Corpus Shards (35 Śiva / 25 Śakti &amp; Classics)</div>
        <div class="chip-strip">
          <button type="button" data-mount-shard="./shards/shiv-shakti-tattvas.json" class="chip-pill">35 शिव / 25 शक्ति तत्व Shard</button>
          <button type="button" data-mount-shard="./shards/vedanta-consciousness.txt" class="chip-pill">Māṇḍūkya (.txt)</button>
          <button type="button" data-mount-shard="./shards/siddhanta-astronomy.json" class="chip-pill">Sūrya Siddhānta (.json)</button>
        </div>
      </div>
      <div class="codex-list">
        ${DISCIPLINES.map(d => {
          const isSaved = state.saved.has(d.id);
          return `
            <button type="button" class="codex-card" data-open-id="${d.id}">
              <span class="codex-glyph font-scholar">${d.glyph}</span>
              <span style="flex:1;min-width:0;">
                <span style="display:block;font-weight:700;font-size:0.86rem;color:var(--vk-fg);">${escapeHtml(t(d.title))}</span>
                <span style="display:block;font-size:0.72rem;color:var(--vk-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(t(d.essence))}</span>
              </span>
              <span style="color:var(--vk-gold);font-size:0.85rem;">${isSaved ? "✦ " : ""}→</span>
            </button>
          `;
        }).join("")}
      </div>
    `;
    el.querySelectorAll("[data-open-id]").forEach(b => { b.onclick = () => openReader(b.dataset.openId); });
    el.querySelectorAll("[data-mount-shard]").forEach(b => {
      b.onclick = async () => {
        await loadBuiltinShard(b.dataset.mountShard);
        state.dualLensOpen = true;
        state.secondaryMode = "shard";
        openReader(state.selectedId);
      };
    });
  }

  // Render Explore Tab (अन्वेषण) — Realm Filters, Synthesis Threads & Ask Corpus
  function renderExploreTab() {
    const el = document.getElementById("tab-explore");
    const filtered = DISCIPLINES.filter(d => state.realmFilter === "all" || d.realm === state.realmFilter);
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <div>
          <h2 class="panel-heading">अन्वेषण · Knowledge Exploration</h2>
          <p class="panel-sub">Filter by Cosmic Ring or inspect Grand Synthesis Threads.</p>
        </div>
        <button type="button" id="explore-ask-btn" class="cta-btn">✦ Ask Corpus</button>
      </div>
      <div class="chip-strip">
        <button type="button" data-rfilter="all" class="chip-pill" aria-pressed="${state.realmFilter === "all"}">All 14</button>
        <button type="button" data-rfilter="mind" class="chip-pill" aria-pressed="${state.realmFilter === "mind"}">मन व चेतना</button>
        <button type="button" data-rfilter="law" class="chip-pill" aria-pressed="${state.realmFilter === "law"}">विज्ञान व गणित</button>
        <button type="button" data-rfilter="cosmos" class="chip-pill" aria-pressed="${state.realmFilter === "cosmos"}">ब्रह्माण्ड व सिद्धांत</button>
      </div>
      <div class="codex-list">
        ${filtered.map(d => `
          <button type="button" class="codex-card" data-open-id="${d.id}">
            <span class="codex-glyph font-scholar">${d.glyph}</span>
            <span style="flex:1;min-width:0;">
              <span style="display:block;font-weight:700;font-size:0.84rem;">${escapeHtml(t(d.title))}</span>
              <span style="display:block;font-size:0.71rem;color:var(--vk-muted);">${escapeHtml(REALM_LABELS[d.realm].hi)}</span>
            </span>
            <span style="color:var(--vk-gold);">→</span>
          </button>
        `).join("")}
      </div>
      <div class="ed-eyebrow" style="margin-top:0.4rem;">Grand Synthesis Threads · महा-समन्वय</div>
      ${SYNTHESIS_THREADS.map((th, i) => `
        <div class="manuscript-plate">
          <div class="ed-eyebrow">THREAD 0${i + 1}</div>
          <div style="font-weight:700;font-size:0.9rem;margin:0.2rem 0;">${escapeHtml(t(th.title))}</div>
          <div class="muted-sm">${escapeHtml(t(th.summary))}</div>
          <div class="chip-strip" style="margin-top:0.55rem;">
            ${th.domains.map(id => {
              const disc = DISCIPLINES.find(x => x.id === id);
              return disc ? `<button type="button" class="chip-pill" data-open-id="${disc.id}">${disc.glyph} ${escapeHtml(disc.title[state.lang === "en" ? "en" : "hi"].split(":")[0])}</button>` : "";
            }).join("")}
          </div>
        </div>
      `).join("")}
    `;
    el.querySelectorAll("[data-rfilter]").forEach(b => {
      b.onclick = () => { state.realmFilter = b.dataset.rfilter; renderExploreTab(); };
    });
    el.querySelectorAll("[data-open-id]").forEach(b => { b.onclick = () => openReader(b.dataset.openId); });
    const askBtn = document.getElementById("explore-ask-btn");
    if (askBtn) askBtn.onclick = () => document.getElementById("open-ask-corpus-btn").click();
  }

  // Render My Study List Tab (मेरी अध्ययन सूची) — Bookmarks, Highlight Tags & Offline TTS Queue
  function renderStudyListTab() {
    const el = document.getElementById("tab-studylist");
    const savedList = [...state.saved].map(id => DISCIPLINES.find(d => d.id === id)).filter(Boolean);
    const hlEntries = Object.entries(state.highlights);

    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <div>
          <h2 class="panel-heading">मेरी अध्ययन सूची · My Study List</h2>
          <p class="panel-sub">${state.sealed.size} / 42 Tattva Seals · ${savedList.length} Saved Tomes · ${hlEntries.length} Highlights</p>
        </div>
        <button type="button" id="study-open-tts" class="cta-btn">≡ Offline TTS Queue</button>
      </div>
      <div class="manuscript-plate">
        <div class="ed-eyebrow" style="margin-bottom:0.45rem;">Bookmarked Disciplines · सहेजे गए विषय</div>
        ${savedList.length ? `
          <div class="codex-list">
            ${savedList.map(d => `
              <button type="button" class="codex-card" data-open-id="${d.id}">
                <span class="codex-glyph font-scholar">${d.glyph}</span>
                <span style="flex:1;min-width:0;">
                  <span style="display:block;font-weight:700;font-size:0.84rem;">${escapeHtml(t(d.title))}</span>
                  <span style="display:block;font-size:0.71rem;color:var(--vk-muted);">${escapeHtml(t(d.essence))}</span>
                </span>
                <span style="color:var(--vk-gold);">→</span>
              </button>
            `).join("")}
          </div>
        ` : `<p class="muted-sm">No bookmarked disciplines yet. Open any topic and tap "✦ Save" to pin it here.</p>`}
      </div>
      <div class="manuscript-plate">
        <div class="ed-eyebrow" style="margin-bottom:0.45rem;">Tagged Study Highlights (${hlEntries.length})</div>
        ${hlEntries.length ? hlEntries.map(([k, tag]) => {
          const [did, lv, , pIdx] = k.split(":");
          const disc = DISCIPLINES.find(x => x.id === did);
          return disc ? `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:0.4rem 0;border-bottom:1px solid rgba(255,255,255,0.08);">
              <button type="button" data-open-id="${did}" style="text-align:left;">
                <span style="font-weight:700;font-size:0.8rem;">${disc.glyph} ${escapeHtml(disc.title.hi)} (${lv.toUpperCase()} · Pillar ${Number(pIdx) + 1})</span>
              </button>
              <span class="tag-chip is-active">✦ ${escapeHtml(tag)}</span>
            </div>
          ` : "";
        }).join("") : `<p class="muted-sm">No highlight tags yet. Tag any pillar inside the Reader Workspace.</p>`}
      </div>
    `;
    el.querySelectorAll("[data-open-id]").forEach(b => { b.onclick = () => openReader(b.dataset.openId); });
    const ttsBtn = document.getElementById("study-open-tts");
    if (ttsBtn) ttsBtn.onclick = () => document.getElementById("open-tts-queue-btn").click();
  }

  // Render Settings Tab (सेटिंग्स)
  function renderSettingsTab() {
    const el = document.getElementById("tab-settings");
    el.innerHTML = `
      <div>
        <h2 class="panel-heading">सेटिंग्स · Settings &amp; Preferences</h2>
        <p class="panel-sub">Bilingual presentation, orbital motion, and offline storage.</p>
      </div>
      <div class="manuscript-plate" style="display:flex;flex-direction:column;gap:0.65rem;">
        <div class="ed-eyebrow">Language Mode · भाषा चुनें</div>
        <div class="chip-strip">
          <button type="button" data-set-lang="hi" class="chip-pill" aria-pressed="${state.lang === "hi"}">हिन्दी (Hindi)</button>
          <button type="button" data-set-lang="en" class="chip-pill" aria-pressed="${state.lang === "en"}">English</button>
          <button type="button" data-set-lang="dual" class="chip-pill" aria-pressed="${state.lang === "dual"}">EN + हिं Dual</button>
        </div>
      </div>
      <div class="manuscript-plate" style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;">
        <div>
          <div style="font-weight:700;font-size:0.86rem;">Orbital Halo &amp; Parallax Motion</div>
          <div class="muted-sm">Auto-pauses on scroll and while reading</div>
        </div>
        <button type="button" id="toggle-motion-setting" class="chip-pill" aria-pressed="${!state.motionPaused}">
          ${state.motionPaused ? "Paused" : "Active"}
        </button>
      </div>
      <div class="manuscript-plate" style="display:flex;flex-direction:column;gap:0.5rem;">
        <div class="ed-eyebrow">Default Study Depth · ज्ञान स्तर</div>
        <div class="chip-strip">
          <button type="button" data-set-depth="student" class="chip-pill" aria-pressed="${state.depth === "student"}">Student · स्नातक</button>
          <button type="button" data-set-depth="master" class="chip-pill" aria-pressed="${state.depth === "master"}">Master · गहन</button>
          <button type="button" data-set-depth="phd" class="chip-pill" aria-pressed="${state.depth === "phd"}">PhD · तत्व</button>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-set-lang]").forEach(b => {
      b.onclick = () => {
        state.lang = b.dataset.setLang;
        persist();
        renderOrbitNodes();
        renderCategoryGrid();
        renderSettingsTab();
      };
    });
    el.querySelectorAll("[data-set-depth]").forEach(b => {
      b.onclick = () => { state.depth = b.dataset.setDepth; persist(); renderSettingsTab(); };
    });
    const mBtn = document.getElementById("toggle-motion-setting");
    if (mBtn) mBtn.onclick = () => {
      state.motionPaused = !state.motionPaused;
      persist();
      syncMotionState(false);
      renderSettingsTab();
    };
  }

  function switchTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".vk-nav-tab").forEach(btn => {
      btn.setAttribute("aria-selected", String(btn.dataset.navTab === tab));
    });
    ["home", "library", "explore", "studylist", "settings"].forEach(k => {
      const panel = document.getElementById(`tab-${k}`);
      if (panel) panel.classList.toggle("hidden", k !== tab);
    });
    scrollViewEl.scrollTop = 0;
    if (tab === "library") renderLibraryTab();
    else if (tab === "explore") renderExploreTab();
    else if (tab === "studylist") renderStudyListTab();
    else if (tab === "settings") renderSettingsTab();
  }

  // Strict UTF-8 Built-in Shard Loader
  async function loadBuiltinShard(url) {
    const res = await fetch(url);
    const buf = await res.arrayBuffer();
    state.activeShard = parseStrictUtf8Shard(buf, url.split("/").pop());
    persist();
    tts.updateUI();
  }

  // Dual-Lens & Reader Workspace
  function renderSecondaryLens(d) {
    const grid = document.getElementById("reader-lens-grid");
    const pane = document.getElementById("secondary-lens-pane");
    const toggleBtn = document.getElementById("toggle-dual-lens-btn");
    const body = document.getElementById("secondary-lens-body");

    if (grid) grid.classList.toggle("is-split", state.dualLensOpen);
    if (pane) pane.classList.toggle("hidden", !state.dualLensOpen);
    if (toggleBtn) toggleBtn.setAttribute("aria-pressed", String(state.dualLensOpen));

    document.querySelectorAll("[data-lens-mode]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lensMode === state.secondaryMode));
    });
    if (!body || !d) return;

    if (state.secondaryMode === "source") {
      body.innerHTML = `
        <div class="ed-eyebrow">Lexicon &amp; Primary Sources</div>
        ${(d.lexicon || []).map(item => `
          <div style="padding:0.35rem 0;border-bottom:1px solid rgba(255,255,255,0.08);">
            <div style="font-weight:700;color:var(--vk-gold-bright);font-size:0.84rem;">${escapeHtml(item.term)}</div>
            <div class="ed-prose" style="font-size:0.8rem;">${tRich(item.def)}</div>
          </div>
        `).join("")}
        <div class="ed-eyebrow" style="margin-top:0.35rem;">Canonical Texts</div>
        ${(d.sources || []).map((s, i) => `<div class="muted-sm"><strong style="color:var(--vk-gold);">0${i + 1}</strong> ${escapeHtml(s)}</div>`).join("")}
      `;
    } else if (state.secondaryMode === "compare") {
      const other = state.depth === "phd" ? "student" : "phd";
      const od = d.levels[other];
      body.innerHTML = `
        <div class="ed-eyebrow">Comparative Lens (${other.toUpperCase()})</div>
        <div class="ed-prose">${tRich(od.thesis)}</div>
        <div class="ed-formula">${escapeHtml(od.formula?.expr || "")}</div>
        <div class="muted-sm">${tRich(od.formula?.note)}</div>
      `;
    } else {
      if (!state.activeShard) {
        body.innerHTML = `
          <div class="ed-eyebrow">Strict UTF-8 Local Shard</div>
          <p class="muted-sm">Mount a canonical corpus shard (35 Śiva / 25 Śakti, Māṇḍūkya, or Sūrya Siddhānta) or upload any local <code>.txt</code> / <code>.json</code> file verbatim:</p>
          <div class="chip-strip">
            <button type="button" data-builtin-shard="./shards/shiv-shakti-tattvas.json" class="chip-pill">35 शिव / 25 शक्ति</button>
            <button type="button" data-builtin-shard="./shards/vedanta-consciousness.txt" class="chip-pill">Māṇḍūkya (.txt)</button>
            <button type="button" data-builtin-shard="./shards/siddhanta-astronomy.json" class="chip-pill">Sūrya Siddhānta (.json)</button>
          </div>
        `;
      } else {
        body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.45rem;">
            <div>
              <div class="ed-eyebrow">${escapeHtml(state.activeShard.source)}</div>
              <div style="font-weight:700;font-size:0.88rem;">${escapeHtml(state.activeShard.title)}</div>
            </div>
            <button type="button" id="unload-shard-btn" class="chip-pill">Unload</button>
          </div>
          ${state.activeShard.sections.map(sec => `
            <div style="padding:0.45rem 0;border-bottom:1px solid rgba(255,255,255,0.08);">
              <div style="font-weight:700;font-size:0.82rem;color:var(--vk-gold-bright);">${escapeHtml(sec.heading)}</div>
              <div style="font-size:0.8rem;line-height:1.58;">${escapeHtml(sec.body)}</div>
            </div>
          `).join("")}
        `;
        const un = document.getElementById("unload-shard-btn");
        if (un) un.onclick = () => { state.activeShard = null; persist(); tts.updateUI(); renderSecondaryLens(d); };
      }
      body.querySelectorAll("[data-builtin-shard]").forEach(b => {
        b.onclick = async () => { await loadBuiltinShard(b.dataset.builtinShard); renderSecondaryLens(d); };
      });
    }
  }

  function renderReader() {
    const d = DISCIPLINES.find(x => x.id === state.selectedId) || DISCIPLINES[0];
    state.explored.add(`${d.id}:${state.depth}`);
    persist();

    const lv = d.levels[state.depth];
    document.getElementById("ed-glyph").textContent = d.glyph;
    document.getElementById("ed-realm").textContent = t(REALM_LABELS[d.realm]);
    document.getElementById("ed-title").textContent = t(d.title);
    document.getElementById("ed-essence").textContent = t(d.essence);

    const isSaved = state.saved.has(d.id);
    const saveBtn = document.getElementById("ed-save-btn");
    saveBtn.setAttribute("aria-pressed", String(isSaved));
    saveBtn.textContent = isSaved ? "✦ Saved" : "✦ Save";

    const sealed = state.sealed.has(`${d.id}:${state.depth}`);
    document.getElementById("ed-seal-badge").textContent = sealed ? "Sealed" : t(DEPTH_META[state.depth]).split("·")[0].trim();

    document.querySelectorAll("[data-depth-btn]").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.depthBtn === state.depth));
    });

    document.getElementById("ed-thesis").innerHTML = tRich(lv.thesis);
    document.getElementById("ed-monograph").innerHTML = lv.monograph ? tMultiPara(lv.monograph) : "";
    document.getElementById("ed-formula-expr").textContent = lv.formula.expr;
    document.getElementById("ed-formula-note").innerHTML = tRich(lv.formula.note);

    const pillarsEl = document.getElementById("ed-pillars");
    pillarsEl.innerHTML = lv.pillars.map((p, idx) => {
      const hKey = `${d.id}:${state.depth}:pillar:${idx}`;
      const curTag = state.highlights[hKey] || "";
      return `
        <section class="manuscript-plate highlightable-block ${curTag ? "is-tagged" : ""}">
          <h3 class="font-scholar" style="margin:0 0 0.35rem;font-size:0.96rem;color:#f8edd6;">${escapeHtml(t(p.title))}</h3>
          <div class="ed-prose">${tRich(p.body)}</div>
          <div class="tag-bar">
            ${HIGHLIGHT_TAGS.map(tg => `
              <button type="button" data-hkey="${hKey}" data-htag="${tg}" class="tag-chip ${curTag === tg ? "is-active" : ""}">
                ${curTag === tg ? "✦ " : ""}${tg}
              </button>
            `).join("")}
          </div>
        </section>
      `;
    }).join("");
    pillarsEl.querySelectorAll("[data-htag]").forEach(b => {
      b.onclick = () => {
        const k = b.dataset.hkey, tg = b.dataset.htag;
        if (state.highlights[k] === tg) delete state.highlights[k];
        else state.highlights[k] = tg;
        saveHighlights(state.highlights);
        renderReader();
      };
    });

    document.getElementById("ed-frontier").innerHTML = d.frontier ? tRich(d.frontier) : "";

    document.getElementById("ed-inquiry-q").innerHTML = tRich(lv.inquiry.q);
    const rat = document.getElementById("ed-inquiry-rationale");
    rat.classList.add("hidden");
    const opts = document.getElementById("ed-inquiry-opts");
    opts.innerHTML = lv.inquiry.options.map((o, i) => `
      <button type="button" data-opt-idx="${i}" class="manuscript-plate" style="text-align:left;padding:0.6rem 0.78rem;font-size:0.84rem;">${escapeHtml(t(o))}</button>
    `).join("");
    opts.querySelectorAll("[data-opt-idx]").forEach(b => {
      b.onclick = () => {
        const ok = Number(b.dataset.optIdx) === lv.inquiry.answer;
        opts.querySelectorAll("[data-opt-idx]").forEach((x, xi) => {
          x.style.borderColor = xi === lv.inquiry.answer ? "#34d399" : (x === b && !ok ? "#fb7185" : "");
        });
        if (ok) {
          state.sealed.add(`${d.id}:${state.depth}`);
          persist();
          document.getElementById("ed-seal-badge").textContent = "Sealed";
        }
        rat.classList.remove("hidden");
        rat.innerHTML = `<strong style="color:${ok ? "#34d399" : "#dfb25b"}">${ok ? "Verified — Tattva Seal Unlocked" : "Re-examine Principle"}</strong>${tRich(lv.inquiry.rationale)}`;
      };
    });

    const bridgesEl = document.getElementById("ed-bridges");
    bridgesEl.innerHTML = (d.connections || []).map(c => {
      const tgt = DISCIPLINES.find(x => x.id === c.targetId);
      return tgt ? `
        <button type="button" data-open-id="${tgt.id}" class="codex-card">
          <span class="codex-glyph font-scholar">${tgt.glyph}</span>
          <span style="flex:1;min-width:0;">
            <span style="display:block;font-weight:700;font-size:0.84rem;">${escapeHtml(t(tgt.title))}</span>
            <span style="display:block;font-size:0.72rem;color:var(--vk-muted);">${escapeHtml(t(c.bridge))}</span>
          </span>
          <span style="color:var(--vk-gold);">→</span>
        </button>
      ` : "";
    }).join("");
    bridgesEl.querySelectorAll("[data-open-id]").forEach(b => { b.onclick = () => openReader(b.dataset.openId); });

    renderSecondaryLens(d);
  }

  function openReader(id) {
    if (id) state.selectedId = id;
    readerEl.classList.remove("hidden");
    readerEl.setAttribute("aria-hidden", "false");
    readerScroll.scrollTop = 0;
    if (readerBar) readerBar.style.width = "0%";
    syncMotionState(false);
    renderReader();
  }

  function closeReader() {
    readerEl.classList.add("hidden");
    readerEl.setAttribute("aria-hidden", "true");
    syncMotionState(false);
    if (state.tab === "studylist") renderStudyListTab();
    else if (state.tab === "library") renderLibraryTab();
  }

  // Search Dialog
  const searchDlg = document.getElementById("search-dialog");
  const searchInput = document.getElementById("search-input");
  function renderSearch(q = "") {
    const query = q.trim().toLowerCase();
    const hits = DISCIPLINES.filter(d => !query || [d.title.en, d.title.hi, d.essence.en, d.essence.hi, d.id].join(" ").toLowerCase().includes(query));
    const resEl = document.getElementById("search-results");
    resEl.innerHTML = hits.map(d => `
      <button type="button" class="codex-card" data-search-open="${d.id}">
        <span class="codex-glyph font-scholar">${d.glyph}</span>
        <span style="flex:1;min-width:0;">
          <span style="display:block;font-weight:700;font-size:0.84rem;">${escapeHtml(t(d.title))}</span>
          <span style="display:block;font-size:0.72rem;color:var(--vk-muted);">${escapeHtml(t(d.essence))}</span>
        </span>
        <span style="color:var(--vk-gold);">→</span>
      </button>
    `).join("");
    resEl.querySelectorAll("[data-search-open]").forEach(b => {
      b.onclick = () => { searchDlg.close(); openReader(b.dataset.searchOpen); };
    });
  }

  // Offline TTS Queue & Ask Corpus Modules
  const tts = initTtsQueue({
    disciplines: DISCIPLINES,
    getLang: () => state.lang,
    getDepth: () => state.depth,
    getActiveShard: () => state.activeShard
  });

  initAskCorpus({
    getDiscipline: () => DISCIPLINES.find(x => x.id === state.selectedId) || DISCIPLINES[0],
    getDepth: () => state.depth,
    getLang: () => state.lang,
    getActiveShard: () => state.activeShard
  });

  // Wire UI Events
  renderOrbitNodes();
  renderCategoryGrid();
  syncMotionState(false);

  document.querySelectorAll(".vk-nav-tab").forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.navTab);
  });

  document.getElementById("hdr-menu-btn").onclick = () => document.getElementById("menu-dialog").showModal();
  document.getElementById("close-menu-dialog").onclick = () => document.getElementById("menu-dialog").close();
  document.querySelectorAll("[data-menu-tab]").forEach(b => {
    b.onclick = () => { document.getElementById("menu-dialog").close(); switchTab(b.dataset.menuTab); };
  });

  document.getElementById("hdr-search-btn").onclick = () => { renderSearch(""); searchDlg.showModal(); searchInput.focus(); };
  document.getElementById("close-search-dialog").onclick = () => searchDlg.close();
  searchInput.oninput = e => renderSearch(e.target.value);

  document.getElementById("hdr-bell-btn").onclick = () => document.getElementById("notif-dialog").showModal();
  document.getElementById("close-notif-dialog").onclick = () => document.getElementById("notif-dialog").close();

  document.getElementById("lotus-prompt-btn").onclick = () => document.getElementById("open-ask-corpus-btn").click();
  document.getElementById("ed-close-btn").onclick = closeReader;

  document.getElementById("ed-save-btn").onclick = () => {
    if (state.saved.has(state.selectedId)) state.saved.delete(state.selectedId);
    else state.saved.add(state.selectedId);
    persist();
    renderReader();
  };

  document.querySelectorAll("[data-depth-btn]").forEach(b => {
    b.onclick = () => { state.depth = b.dataset.depthBtn; persist(); renderReader(); };
  });

  document.getElementById("toggle-dual-lens-btn").onclick = () => {
    state.dualLensOpen = !state.dualLensOpen;
    renderSecondaryLens(DISCIPLINES.find(x => x.id === state.selectedId));
  };
  document.querySelectorAll("[data-lens-mode]").forEach(b => {
    b.onclick = () => {
      state.secondaryMode = b.dataset.lensMode;
      state.dualLensOpen = true;
      renderSecondaryLens(DISCIPLINES.find(x => x.id === state.selectedId));
    };
  });

  document.getElementById("shard-file-input").onchange = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      state.activeShard = parseStrictUtf8Shard(buf, file.name);
      state.secondaryMode = "shard";
      state.dualLensOpen = true;
      persist();
      tts.updateUI();
      renderSecondaryLens(DISCIPLINES.find(x => x.id === state.selectedId));
    } catch (err) {
      alert(`Strict UTF-8 / JSON parse error: ${err.message}`);
    }
  };

  document.getElementById("chamber-listen-btn").onclick = () => tts.enqueueAndPlay(state.selectedId);

  if (readerScroll && readerBar) {
    readerScroll.addEventListener("scroll", () => {
      const max = readerScroll.scrollHeight - readerScroll.clientHeight;
      readerBar.style.width = max > 0 ? `${Math.min(100, (readerScroll.scrollTop / max) * 100)}%` : "0%";
    }, { passive: true });
  }
}
