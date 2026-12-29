/* ============================================================================
   VidyaKosh — Cinema-Atlas Editorial Sheet & Spatial Overlay Controller
   - Zero cards, zero boxes, zero standard headers or nav bars
   - Translucent editorial overlay sheet directly over live 3D camera plane
   - Dual-Lens mode (Primary + Secondary Source / Compare / Strict UTF-8 Shard)
   - Bookmarks & Paragraph Highlight Tags, Continuous Offline TTS Queue,
     and Grounded "Ask the Corpus" Local Revision Drawer
   ============================================================================ */

import { DEPTH_META, REALM_LABELS } from "../corpus-data.js";
import { parseStrictUtf8Shard, loadHighlights, saveHighlights, HIGHLIGHT_TAGS } from "../workspace.js";
import { initTtsQueue } from "../tts-queue.js";
import { initAskCorpus } from "../ask-corpus.js";

const SAVED_KEY = "vk_saved";
const SEALED_KEY = "vk_sealed";
const EXPLORED_KEY = "vk_explored";
const SHARD_KEY = "vk_active_shard_v1";

export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

export function createEditorialController({ atlas, disciplines, thinkers }) {
  const state = {
    lang: localStorage.getItem("vk_lang") || "dual",
    depth: localStorage.getItem("vk_depth") || "phd",
    selectedId: atlas.getSelectedId() || "quantum",
    editorialOpen: false,
    dualLensOpen: false,
    secondaryMode: "source", // "source" | "compare" | "shard"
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

  function tRich(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return `<p>${escapeHtml(obj)}</p>`;
    if (state.lang === "en") return `<p>${escapeHtml(obj.en)}</p>`;
    if (state.lang === "hi") return `<p lang="hi">${escapeHtml(obj.hi)}</p>`;
    return `<p>${escapeHtml(obj.en)}</p><p lang="hi" class="ed-hi-para">${escapeHtml(obj.hi)}</p>`;
  }

  // DOM References
  const hudCoord = document.getElementById("hud-coord-label");
  const hudLod = document.getElementById("hud-lod-badge");
  const cmdTitle = document.getElementById("cmd-sector-title");
  const cmdGlyph = document.getElementById("cmd-sector-glyph");
  const cmdRealm = document.getElementById("cmd-sector-realm");

  const sheetEl = document.getElementById("editorial-sheet");
  const sheetScroll = document.getElementById("editorial-scroll");
  const progressBar = document.getElementById("editorial-progress");
  const indexDlg = document.getElementById("index-overlay");
  const settingsDlg = document.getElementById("settings-overlay");

  function syncCommandPill() {
    const d = disciplines.find(x => x.id === state.selectedId) || disciplines[0];
    if (!d) return;
    if (cmdGlyph) cmdGlyph.textContent = d.glyph;
    if (cmdTitle) cmdTitle.textContent = d.title[state.lang === "hi" ? "hi" : "en"].split(":")[0];
    if (cmdRealm) cmdRealm.textContent = REALM_LABELS[d.realm][state.lang === "hi" ? "hi" : "en"].split("·")[0].trim();
    if (hudCoord) hudCoord.textContent = `${d.glyph} ${d.id.toUpperCase()} · ${state.depth.toUpperCase()}`;
  }

  function renderSecondaryLens(d) {
    const grid = document.getElementById("editorial-lens-grid");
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
        <div class="ed-eyebrow">LEXICON &amp; PRIMARY SOURCES</div>
        ${(d.lexicon || []).map(item => `
          <div class="ed-lex-row">
            <div class="ed-lex-term">${escapeHtml(item.term)}</div>
            <div class="ed-lex-def">${tRich(item.def)}</div>
          </div>
        `).join("")}
        <div class="ed-hairline"></div>
        <div class="ed-eyebrow">CANONICAL TEXTS</div>
        ${(d.sources || []).map((s, i) => `
          <div class="ed-source-line"><span class="ed-num">0${i + 1}</span><span>${escapeHtml(s)}</span></div>
        `).join("")}
      `;
    } else if (state.secondaryMode === "compare") {
      const other = state.depth === "phd" ? "student" : "phd";
      const od = d.levels[other];
      body.innerHTML = `
        <div class="ed-eyebrow">COMPARATIVE LENS · ${other.toUpperCase()}</div>
        <div class="ed-prose">${tRich(od.thesis)}</div>
        <div class="ed-hairline"></div>
        <div class="ed-formula">${escapeHtml(od.formula?.expr || "")}</div>
        <div class="ed-muted">${tRich(od.formula?.note)}</div>
      `;
    } else {
      if (!state.activeShard) {
        body.innerHTML = `
          <div class="ed-eyebrow">STRICT UTF-8 ARCHIVAL SHARD</div>
          <p class="ed-muted">Load a local <code>.txt</code> or <code>.json</code> file verbatim, or mount a built-in manuscript shard:</p>
          <div class="ed-inline-actions">
            <button type="button" data-builtin-shard="./shards/vedanta-consciousness.txt" class="ed-pill">Māṇḍūkya (.txt)</button>
            <button type="button" data-builtin-shard="./shards/siddhanta-astronomy.json" class="ed-pill">Sūrya Siddhānta (.json)</button>
          </div>
        `;
      } else {
        body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <div>
              <div class="ed-eyebrow">${escapeHtml(state.activeShard.source)}</div>
              <div class="ed-subhead">${escapeHtml(state.activeShard.title)}</div>
            </div>
            <button type="button" id="unload-shard-btn" class="ed-pill">Unload</button>
          </div>
          ${state.activeShard.sections.map(sec => `
            <div class="ed-shard-sec">
              <div class="ed-lex-term">${escapeHtml(sec.heading)}</div>
              <div class="ed-prose">${escapeHtml(sec.body)}</div>
            </div>
          `).join("")}
        `;
        const unBtn = document.getElementById("unload-shard-btn");
        if (unBtn) unBtn.onclick = () => {
          state.activeShard = null;
          persist();
          tts.updateUI();
          renderSecondaryLens(d);
        };
      }
      body.querySelectorAll("[data-builtin-shard]").forEach(b => {
        b.onclick = async () => {
          const res = await fetch(b.dataset.builtinShard);
          const buf = await res.arrayBuffer();
          state.activeShard = parseStrictUtf8Shard(buf, b.dataset.builtinShard.split("/").pop());
          persist();
          tts.updateUI();
          renderSecondaryLens(d);
        };
      });
    }
  }

  function renderEditorial() {
    const d = disciplines.find(x => x.id === state.selectedId);
    if (!d) return;
    state.explored.add(`${d.id}:${state.depth}`);
    persist();

    const lv = d.levels[state.depth];
    document.getElementById("ed-glyph").textContent = d.glyph;
    document.getElementById("ed-realm").textContent = t(REALM_LABELS[d.realm]);
    document.getElementById("ed-title").textContent = t(d.title);
    document.getElementById("ed-essence").textContent = t(d.essence);

    const isSaved = state.saved.has(d.id);
    const saveBtn = document.getElementById("ed-save-btn");
    if (saveBtn) {
      saveBtn.setAttribute("aria-pressed", String(isSaved));
      saveBtn.textContent = isSaved ? "✦ Saved" : "✦ Save";
    }

    const sealed = state.sealed.has(`${d.id}:${state.depth}`);
    document.getElementById("ed-seal-badge").textContent = sealed ? "Sealed" : t(DEPTH_META[state.depth]).split("·")[0].trim();

    document.querySelectorAll("[data-depth-btn]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.depthBtn === state.depth));
    });

    document.getElementById("ed-thesis").innerHTML = tRich(lv.thesis);
    document.getElementById("ed-monograph").innerHTML = lv.monograph ? tMultiPara(lv.monograph) : "";
    document.getElementById("ed-formula-expr").textContent = lv.formula.expr;
    document.getElementById("ed-formula-note").innerHTML = tRich(lv.formula.note);

    // Pillars rendered as clean editorial typography with hairline separators (zero boxy cards!)
    const pillarsEl = document.getElementById("ed-pillars");
    pillarsEl.innerHTML = lv.pillars.map((p, idx) => {
      const hKey = `${d.id}:${state.depth}:pillar:${idx}`;
      const curTag = state.highlights[hKey] || "";
      return `
        <section class="ed-pillar highlightable-block ${curTag ? "is-tagged" : ""}">
          <h3 class="ed-pillar-title">${escapeHtml(t(p.title))}</h3>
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

    pillarsEl.querySelectorAll("[data-htag]").forEach(btn => {
      btn.onclick = () => {
        const k = btn.dataset.hkey;
        const tg = btn.dataset.htag;
        if (state.highlights[k] === tg) delete state.highlights[k];
        else state.highlights[k] = tg;
        saveHighlights(state.highlights);
        renderEditorial();
      };
    });

    // Open Frontier
    document.getElementById("ed-frontier").innerHTML = d.frontier ? tRich(d.frontier) : "";

    // Inquiry
    document.getElementById("ed-inquiry-q").innerHTML = tRich(lv.inquiry.q);
    const rat = document.getElementById("ed-inquiry-rationale");
    rat.classList.add("hidden");
    const opts = document.getElementById("ed-inquiry-opts");
    opts.innerHTML = lv.inquiry.options.map((o, i) => `
      <button type="button" data-opt-idx="${i}" class="ed-choice">${escapeHtml(t(o))}</button>
    `).join("");
    opts.querySelectorAll("[data-opt-idx]").forEach(b => {
      b.onclick = () => {
        const ok = Number(b.dataset.optIdx) === lv.inquiry.answer;
        opts.querySelectorAll("[data-opt-idx]").forEach((x, xi) => {
          x.setAttribute("data-state", xi === lv.inquiry.answer ? "correct" : (x === b && !ok ? "wrong" : ""));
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

    // Spatial Route Bridges (fly camera directly to target sector!)
    const bridgesEl = document.getElementById("ed-bridges");
    bridgesEl.innerHTML = (d.connections || []).map(c => {
      const tgt = disciplines.find(x => x.id === c.targetId);
      if (!tgt) return "";
      return `
        <button type="button" data-fly-to="${tgt.id}" class="ed-route-link">
          <span class="ed-route-glyph">${tgt.glyph}</span>
          <span style="flex:1;min-width:0;text-align:left;">
            <span class="ed-route-title">${escapeHtml(t(tgt.title))}</span>
            <span class="ed-route-desc">${escapeHtml(t(c.bridge))}</span>
          </span>
          <span class="ed-num">→</span>
        </button>
      `;
    }).join("");
    bridgesEl.querySelectorAll("[data-fly-to]").forEach(b => {
      b.onclick = () => {
        const targetId = b.dataset.flyTo;
        atlas.flyToSector(targetId);
        state.selectedId = targetId;
        renderEditorial();
        if (sheetScroll) sheetScroll.scrollTop = 0;
      };
    });

    renderSecondaryLens(d);
    syncCommandPill();
  }

  function openEditorial(id) {
    if (id) state.selectedId = id;
    state.editorialOpen = true;
    atlas.setReadingActive(true);
    sheetEl.classList.remove("hidden");
    sheetEl.setAttribute("aria-hidden", "false");
    if (sheetScroll) sheetScroll.scrollTop = 0;
    if (progressBar) progressBar.style.width = "0%";
    renderEditorial();
  }

  function closeEditorial() {
    state.editorialOpen = false;
    atlas.setReadingActive(false);
    sheetEl.classList.add("hidden");
    sheetEl.setAttribute("aria-hidden", "true");
  }

  // Render clean typographic Index Overlay (zero card boxes!)
  function renderIndexList(query = "") {
    const q = query.trim().toLowerCase();
    const listEl = document.getElementById("index-list");
    const items = disciplines.filter(d => {
      if (!q) return true;
      return [d.title.en, d.title.hi, d.essence.en, d.id].join(" ").toLowerCase().includes(q);
    });
    listEl.innerHTML = items.map(d => `
      <button type="button" data-idx-jump="${d.id}" class="ed-index-row ${d.id === state.selectedId ? "is-current" : ""}">
        <span class="ed-route-glyph">${d.glyph}</span>
        <span style="flex:1;min-width:0;text-align:left;">
          <span class="ed-route-title">${escapeHtml(t(d.title))}</span>
          <span class="ed-route-desc">${escapeHtml(t(d.essence))}</span>
        </span>
        <span class="ed-num">${state.saved.has(d.id) ? "✦" : d.realm.toUpperCase()}</span>
      </button>
    `).join("") + thinkers.map(tk => {
      if (q && ![tk.title.en, tk.title.hi, tk.summary.en].join(" ").toLowerCase().includes(q)) return "";
      return `
        <button type="button" data-idx-jump="${tk.anchorId}" class="ed-index-row">
          <span class="ed-route-glyph">${tk.glyph}</span>
          <span style="flex:1;min-width:0;text-align:left;">
            <span class="ed-route-title">${escapeHtml(t(tk.title))} · ${escapeHtml(tk.era)}</span>
            <span class="ed-route-desc">${escapeHtml(t(tk.summary))}</span>
          </span>
          <span class="ed-num">THINKER</span>
        </button>
      `;
    }).join("");

    listEl.querySelectorAll("[data-idx-jump]").forEach(btn => {
      btn.onclick = () => {
        const sid = btn.dataset.idxJump;
        indexDlg.close();
        atlas.flyToSector(sid);
        state.selectedId = sid;
        syncCommandPill();
        openEditorial(sid);
      };
    });
  }

  // Initialize Offline TTS Queue & Ask the Corpus rewired to camera/editorial state
  const tts = initTtsQueue({
    disciplines,
    getLang: () => state.lang,
    getDepth: () => state.depth,
    getActiveShard: () => state.activeShard
  });

  const askCorpus = initAskCorpus({
    getDiscipline: () => disciplines.find(x => x.id === state.selectedId),
    getDepth: () => state.depth,
    getLang: () => state.lang,
    getActiveShard: () => state.activeShard
  });

  // Wire Command Pill & Controls
  document.getElementById("cmd-prev-btn").onclick = () => {
    const nid = atlas.stepSector(-1);
    state.selectedId = nid;
    syncCommandPill();
  };
  document.getElementById("cmd-next-btn").onclick = () => {
    const nid = atlas.stepSector(1);
    state.selectedId = nid;
    syncCommandPill();
  };
  document.getElementById("cmd-open-btn").onclick = () => openEditorial(state.selectedId);
  document.getElementById("ed-close-btn").onclick = closeEditorial;
  document.getElementById("cmd-overview-btn").onclick = () => atlas.flyOverview();

  document.getElementById("cmd-index-btn").onclick = () => {
    renderIndexList("");
    indexDlg.showModal();
    document.getElementById("index-search-input").focus();
  };
  document.getElementById("close-index-overlay").onclick = () => indexDlg.close();
  document.getElementById("index-search-input").oninput = e => renderIndexList(e.target.value);

  document.getElementById("cmd-settings-btn").onclick = () => settingsDlg.showModal();
  document.getElementById("close-settings-overlay").onclick = () => settingsDlg.close();

  // Quality / LOD Buttons
  document.querySelectorAll("[data-quality-btn]").forEach(btn => {
    btn.onclick = () => {
      atlas.setQuality(btn.dataset.qualityBtn);
    };
  });

  // Language Buttons
  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    btn.onclick = () => {
      state.lang = btn.dataset.langBtn;
      persist();
      document.querySelectorAll("[data-lang-btn]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      syncCommandPill();
      if (state.editorialOpen) renderEditorial();
    };
  });

  // Depth Lens Buttons inside Editorial Sheet
  document.querySelectorAll("[data-depth-btn]").forEach(btn => {
    btn.onclick = () => {
      state.depth = btn.dataset.depthBtn;
      persist();
      renderEditorial();
    };
  });

  // Dual-Lens & Shard Upload
  document.getElementById("toggle-dual-lens-btn").onclick = () => {
    state.dualLensOpen = !state.dualLensOpen;
    renderSecondaryLens(disciplines.find(x => x.id === state.selectedId));
  };
  document.querySelectorAll("[data-lens-mode]").forEach(btn => {
    btn.onclick = () => {
      state.secondaryMode = btn.dataset.lensMode;
      state.dualLensOpen = true;
      renderSecondaryLens(disciplines.find(x => x.id === state.selectedId));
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
      renderSecondaryLens(disciplines.find(x => x.id === state.selectedId));
    } catch (err) {
      alert(`Strict UTF-8 / JSON parse error: ${err.message}`);
    }
  };

  document.getElementById("ed-save-btn").onclick = () => {
    if (state.saved.has(state.selectedId)) state.saved.delete(state.selectedId);
    else state.saved.add(state.selectedId);
    persist();
    renderEditorial();
  };

  document.getElementById("chamber-listen-btn").onclick = () => tts.enqueueAndPlay(state.selectedId);

  if (sheetScroll && progressBar) {
    sheetScroll.addEventListener("scroll", () => {
      const max = sheetScroll.scrollHeight - sheetScroll.clientHeight;
      progressBar.style.width = max > 0 ? `${Math.min(100, (sheetScroll.scrollTop / max) * 100)}%` : "0%";
    }, { passive: true });
  }

  // Sync initial button states
  document.querySelectorAll("[data-lang-btn]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.langBtn === state.lang)));
  syncCommandPill();

  return {
    openEditorial,
    closeEditorial,
    syncSelection: id => {
      state.selectedId = id;
      syncCommandPill();
      if (state.editorialOpen) renderEditorial();
    },
    syncQualityBadge: (mode, auto) => {
      if (hudLod) hudLod.textContent = `${mode.toUpperCase()}${auto ? " (AUTO)" : ""}`;
      document.querySelectorAll("[data-quality-btn]").forEach(b => {
        b.setAttribute("aria-pressed", String(b.dataset.qualityBtn === mode));
      });
    },
    syncTelemetry: ({ fps, quality }) => {
      if (hudLod) hudLod.textContent = `${quality.toUpperCase()} · ${fps} FPS`;
    }
  };
}
