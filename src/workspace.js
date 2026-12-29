/* ============================================================================
   VidyaKosh — Dual-Lens Reading Workspace & Strict UTF-8 Shard Loader
   - Split / Drawer mode: Primary Lens + Secondary Lens (Source Note / Compare / Local Shard)
   - Bookmarks & Highlight Tags per paragraph/pillar persisted in localStorage
   - Strict UTF-8 .txt / .json shard loading (zero invented or hallucinated text)
   ============================================================================ */

const TAG_KEY = "vk_highlights_v1";
const SHARD_KEY = "vk_active_shard_v1";

export const HIGHLIGHT_TAGS = ["Key Axiom", "Debate", "Formula", "Revise"];

export function loadHighlights() {
  try { return JSON.parse(localStorage.getItem(TAG_KEY) || "{}"); }
  catch { return {}; }
}

export function saveHighlights(map) {
  try { localStorage.setItem(TAG_KEY, JSON.stringify(map)); } catch {}
}

export function parseStrictUtf8Shard(bufferOrText, filename) {
  let text = "";
  if (typeof bufferOrText === "string") {
    text = bufferOrText;
  } else {
    // Strict UTF-8 decoding with fatal: true so invalid encodings are rejected
    const decoder = new TextDecoder("utf-8", { fatal: true });
    text = decoder.decode(bufferOrText);
  }

  const lower = filename.toLowerCase();
  if (lower.endsWith(".json")) {
    const data = JSON.parse(text);
    const sections = Array.isArray(data.sections)
      ? data.sections.map((s, i) => ({
          heading: String(s.heading || `Section ${i + 1}`),
          body: String(s.body || "")
        }))
      : Array.isArray(data.paragraphs)
        ? data.paragraphs.map((p, i) => ({ heading: `Paragraph ${i + 1}`, body: String(p) }))
        : [{ heading: String(data.title || filename), body: JSON.stringify(data, null, 2) }];

    return {
      filename,
      title: String(data.title || filename),
      source: String(data.source || "Local UTF-8 JSON Shard"),
      sections
    };
  }

  // Plain .txt: split strictly on blank lines, zero text synthesis
  const blocks = text.replace(/\r\n/g, "\n").split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
  return {
    filename,
    title: filename.replace(/\.txt$/i, ""),
    source: "Local UTF-8 Text Shard",
    sections: blocks.map((b, i) => {
      const lines = b.split("\n");
      if (lines.length > 1 && lines[0].length < 88) {
        return { heading: lines[0], body: lines.slice(1).join(" ") };
      }
      return { heading: `Passage ${i + 1}`, body: b };
    })
  };
}

export function initDualLensWorkspace({
  getDiscipline,
  getDepth,
  getLang,
  onShardLoaded
}) {
  let splitOpen = false;
  let secondaryMode = "source"; // "source" | "compare" | "shard"
  let activeShard = null;
  let highlights = loadHighlights();

  try {
    const savedShard = localStorage.getItem(SHARD_KEY);
    if (savedShard) activeShard = JSON.parse(savedShard);
  } catch {}

  const gridEl = document.getElementById("dual-lens-grid");
  const secondaryPane = document.getElementById("secondary-lens-pane");
  const toggleBtn = document.getElementById("toggle-dual-lens-btn");
  const modeBtns = document.querySelectorAll("[data-lens-mode]");
  const fileInput = document.getElementById("shard-file-input");

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function renderSecondary() {
    if (!secondaryPane || !gridEl) return;
    gridEl.classList.toggle("is-split", splitOpen);
    secondaryPane.classList.toggle("hidden", !splitOpen);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(splitOpen));
      toggleBtn.classList.toggle("practical-active", splitOpen);
    }

    modeBtns.forEach(b => {
      const act = b.dataset.lensMode === secondaryMode;
      b.setAttribute("aria-pressed", String(act));
    });

    const d = getDiscipline();
    const depth = getDepth();
    const lang = getLang();
    const tFn = o => !o ? "" : (typeof o === "string" ? o : (lang === "hi" ? o.hi : lang === "en" ? o.en : `${o.en} · ${o.hi}`));
    const bodyEl = document.getElementById("secondary-lens-body");
    if (!bodyEl || !d) return;

    if (secondaryMode === "source") {
      const lex = (d.lexicon || []).map(item => `
        <div style="padding:0.45rem 0;border-bottom:1px solid var(--vk-etched);">
          <div class="font-scholar" style="font-weight:700;color:var(--primary);font-size:0.84rem;">${escapeHtml(item.term)}</div>
          <div style="font-size:0.78rem;line-height:1.5;">${escapeHtml(tFn(item.def))}</div>
        </div>
      `).join("");
      const srcs = (d.sources || []).map((s, i) => `
        <div style="font-size:0.76rem;display:flex;gap:0.45rem;">
          <span class="font-mono-tech" style="color:var(--primary);">0${i + 1}</span>
          <span>${escapeHtml(s)}</span>
        </div>
      `).join("");
      bodyEl.innerHTML = `
        <div class="font-mono-tech" style="font-size:0.66rem;color:var(--primary);text-transform:uppercase;">Source Note &amp; Lexicon</div>
        ${lex || '<p class="muted-sm">No lexicon entries in this chamber.</p>'}
        <div class="font-mono-tech" style="font-size:0.66rem;color:var(--primary);text-transform:uppercase;margin-top:0.4rem;">Primary Sources</div>
        ${srcs}
      `;
    } else if (secondaryMode === "compare") {
      const otherDepth = depth === "phd" ? "student" : "phd";
      const otherData = d.levels[otherDepth];
      bodyEl.innerHTML = `
        <div class="font-mono-tech" style="font-size:0.66rem;color:var(--primary);text-transform:uppercase;">
          Comparative Lens (${otherDepth.toUpperCase()})
        </div>
        <div style="font-size:0.82rem;line-height:1.62;">${escapeHtml(tFn(otherData.thesis))}</div>
        <div class="etched-rule"></div>
        <div class="font-mono-tech" style="font-size:0.74rem;color:var(--primary);">${escapeHtml(otherData.formula?.expr || "")}</div>
        <div style="font-size:0.76rem;color:var(--muted-foreground);">${escapeHtml(tFn(otherData.formula?.note))}</div>
      `;
    } else if (secondaryMode === "shard") {
      if (!activeShard) {
        bodyEl.innerHTML = `
          <div class="font-mono-tech" style="font-size:0.66rem;color:var(--primary);text-transform:uppercase;">Strict UTF-8 Local Shard</div>
          <p class="muted-sm">Load a local <code>.txt</code> / <code>.json</code> shard or open a built-in archival shard below (rendered verbatim, zero invented text).</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.35rem;">
            <button type="button" data-builtin-shard="./shards/vedanta-consciousness.txt" class="chip-pill">Māṇḍūkya (.txt)</button>
            <button type="button" data-builtin-shard="./shards/siddhanta-astronomy.json" class="chip-pill">Sūrya Siddhānta (.json)</button>
          </div>
        `;
      } else {
        bodyEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;">
            <div>
              <div class="font-mono-tech" style="font-size:0.64rem;color:var(--primary);text-transform:uppercase;">${escapeHtml(activeShard.source)}</div>
              <div class="font-scholar" style="font-weight:700;font-size:0.92rem;">${escapeHtml(activeShard.title)}</div>
            </div>
            <button type="button" id="clear-shard-btn" class="chip-pill" style="font-size:0.66rem;">Unload</button>
          </div>
          ${activeShard.sections.map(sec => `
            <div style="padding:0.55rem 0.65rem;border-radius:0.7rem;border:1px solid var(--vk-etched);background:rgba(0,0,0,0.18);">
              <div class="font-scholar" style="font-weight:700;font-size:0.82rem;color:var(--primary);margin-bottom:0.2rem;">${escapeHtml(sec.heading)}</div>
              <div style="font-size:0.79rem;line-height:1.58;">${escapeHtml(sec.body)}</div>
            </div>
          `).join("")}
        `;
        const clr = document.getElementById("clear-shard-btn");
        if (clr) clr.onclick = () => {
          activeShard = null;
          try { localStorage.removeItem(SHARD_KEY); } catch {}
          if (onShardLoaded) onShardLoaded(null);
          renderSecondary();
        };
      }
      bodyEl.querySelectorAll("[data-builtin-shard]").forEach(btn => {
        btn.onclick = async () => {
          try {
            const res = await fetch(btn.dataset.builtinShard);
            const buf = await res.arrayBuffer();
            activeShard = parseStrictUtf8Shard(buf, btn.dataset.builtinShard.split("/").pop());
            try { localStorage.setItem(SHARD_KEY, JSON.stringify(activeShard)); } catch {}
            if (onShardLoaded) onShardLoaded(activeShard);
            renderSecondary();
          } catch (err) {
            bodyEl.innerHTML += `<p class="muted-sm" style="color:var(--error);">Failed to load UTF-8 shard: ${escapeHtml(err.message)}</p>`;
          }
        };
      });
    }
  }

  function decorateHighlightBlocks() {
    const d = getDiscipline();
    const depth = getDepth();
    if (!d) return;
    const blocks = document.querySelectorAll("#chamber-pillars > section");
    blocks.forEach((sec, idx) => {
      const key = `${d.id}:${depth}:pillar:${idx}`;
      const currentTag = highlights[key] || "";
      sec.classList.add("highlightable-block");
      sec.classList.toggle("is-tagged", Boolean(currentTag));

      let bar = sec.querySelector(".tag-bar");
      if (!bar) {
        bar = document.createElement("div");
        bar.className = "tag-bar";
        sec.appendChild(bar);
      }
      bar.innerHTML = HIGHLIGHT_TAGS.map(tag => `
        <button type="button" data-htag="${tag}" class="tag-chip ${currentTag === tag ? "is-active" : ""}">
          ${currentTag === tag ? "✦ " : ""}${tag}
        </button>
      `).join("");
      bar.querySelectorAll("[data-htag]").forEach(btn => {
        btn.onclick = () => {
          if (highlights[key] === btn.dataset.htag) delete highlights[key];
          else highlights[key] = btn.dataset.htag;
          saveHighlights(highlights);
          decorateHighlightBlocks();
        };
      });
    });
  }

  if (toggleBtn) {
    toggleBtn.onclick = () => {
      splitOpen = !splitOpen;
      renderSecondary();
    };
  }
  modeBtns.forEach(btn => {
    btn.onclick = () => {
      secondaryMode = btn.dataset.lensMode;
      splitOpen = true;
      renderSecondary();
    };
  });
  if (fileInput) {
    fileInput.onchange = async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const buf = await file.arrayBuffer();
        activeShard = parseStrictUtf8Shard(buf, file.name);
        try { localStorage.setItem(SHARD_KEY, JSON.stringify(activeShard)); } catch {}
        if (onShardLoaded) onShardLoaded(activeShard);
        secondaryMode = "shard";
        splitOpen = true;
        renderSecondary();
      } catch (err) {
        alert(`Strict UTF-8 / JSON parse error: ${err.message}`);
      }
    };
  }

  return {
    refresh: () => {
      renderSecondary();
      decorateHighlightBlocks();
    },
    getActiveShard: () => activeShard,
    getHighlights: () => highlights,
    openShardTab: () => {
      secondaryMode = "shard";
      splitOpen = true;
      renderSecondary();
    }
  };
}
