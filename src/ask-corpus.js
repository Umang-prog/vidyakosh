/* ============================================================================
   VidyaKosh — "Ask the Corpus" Local Revision Mode
   - Study drawer with recall prompts, comparison tables, and grounded synthesis
   - Strictly extractive from loaded discipline text & UTF-8 shards (zero hallucination)
   ============================================================================ */

export function initAskCorpus({
  getDiscipline,
  getDepth,
  getLang,
  getActiveShard
}) {
  const dlg = document.getElementById("ask-corpus-dialog");
  const openBtn = document.getElementById("open-ask-corpus-btn");
  const closeBtn = document.getElementById("close-ask-corpus-dialog");
  const queryInput = document.getElementById("corpus-query-input");
  const queryBtn = document.getElementById("corpus-query-btn");
  const answerBox = document.getElementById("corpus-answer-box");
  const recallBox = document.getElementById("corpus-recall-box");
  const tableBox = document.getElementById("corpus-table-box");

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function collectCorpusChunks() {
    const d = getDiscipline();
    const lang = getLang();
    const tFn = o => !o ? "" : (typeof o === "string" ? o : (lang === "hi" ? o.hi : lang === "en" ? o.en : `${o.en} ${o.hi}`));
    const chunks = [];
    if (d) {
      ["student", "master", "phd"].forEach(lv => {
        const lData = d.levels[lv];
        if (!lData) return;
        chunks.push({ source: `${d.title.en} (${lv.toUpperCase()} Thesis)`, text: tFn(lData.thesis) });
        if (lData.monograph) chunks.push({ source: `${d.title.en} (${lv.toUpperCase()} Monograph)`, text: tFn(lData.monograph) });
        (lData.pillars || []).forEach(p => {
          chunks.push({ source: `${d.title.en} · ${tFn(p.title)}`, text: tFn(p.body) });
        });
      });
      (d.lexicon || []).forEach(item => {
        chunks.push({ source: `Lexicon · ${item.term}`, text: tFn(item.def) });
      });
    }
    const shard = getActiveShard ? getActiveShard() : null;
    if (shard) {
      shard.sections.forEach(s => {
        chunks.push({ source: `Shard: ${shard.title} · ${s.heading}`, text: s.body });
      });
    }
    return chunks;
  }

  function runGroundedQuery(q) {
    const terms = q.toLowerCase().split(/\s+/).filter(w => w.length > 2);
    if (!terms.length) {
      answerBox.innerHTML = `<p class="muted-sm">Enter keywords from the active topic or loaded shard to synthesize grounded citations.</p>`;
      return;
    }
    const chunks = collectCorpusChunks();
    const scored = chunks.map(c => {
      const hay = c.text.toLowerCase();
      let score = 0;
      terms.forEach(t => { if (hay.includes(t)) score += 1; });
      return { ...c, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

    if (!scored.length) {
      answerBox.innerHTML = `<div class="manuscript-plate" style="font-size:0.8rem;">No matching passage found in the currently loaded corpus or shard.</div>`;
      return;
    }

    answerBox.innerHTML = scored.map(hit => {
      const snippet = hit.text.split(/(?<=[.।?!])\s+/).slice(0, 2).join(" ");
      return `
        <div class="manuscript-plate" style="padding:0.75rem;">
          <div class="font-mono-tech" style="font-size:0.65rem;color:var(--primary);margin-bottom:0.25rem;">GROUNDED CITATION · ${escapeHtml(hit.source)}</div>
          <div style="font-size:0.8rem;line-height:1.58;">“${escapeHtml(snippet)}”</div>
        </div>
      `;
    }).join("");
  }

  function renderRevisionPanels() {
    const d = getDiscipline();
    const depth = getDepth();
    const lang = getLang();
    const tFn = o => !o ? "" : (typeof o === "string" ? o : (lang === "hi" ? o.hi : lang === "en" ? o.en : `${o.en} · ${o.hi}`));
    if (!d) return;

    const lv = d.levels[depth] || d.levels.phd;
    const prompts = [
      { q: tFn(lv.inquiry?.q), a: tFn(lv.inquiry?.rationale) },
      ...(d.lexicon || []).slice(0, 2).map(l => ({ q: `Define ${l.term}`, a: tFn(l.def) }))
    ].filter(p => p.q);

    if (recallBox) {
      recallBox.innerHTML = prompts.map((p, i) => `
        <details class="scholar-details">
          <summary><span>Prompt ${i + 1}: ${escapeHtml(p.q)}</span><span class="font-mono-tech">▾</span></summary>
          <div class="scholar-details-body" style="font-size:0.78rem;">${escapeHtml(p.a)}</div>
        </details>
      `).join("");
    }

    if (tableBox) {
      tableBox.innerHTML = `
        <table class="corpus-table">
          <thead>
            <tr>
              <th>Stratum</th>
              <th>Core Formulation</th>
              <th>Primary Pillar</th>
            </tr>
          </thead>
          <tbody>
            ${["student", "master", "phd"].map(k => {
              const row = d.levels[k];
              return `
                <tr>
                  <td class="font-mono-tech" style="color:var(--primary);">${k.toUpperCase()}</td>
                  <td>${escapeHtml(row.formula?.expr || "—")}</td>
                  <td>${escapeHtml(tFn(row.pillars?.[0]?.title))}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      `;
    }
  }

  if (openBtn && dlg) {
    openBtn.onclick = () => {
      renderRevisionPanels();
      runGroundedQuery(queryInput?.value || "");
      dlg.showModal();
    };
  }
  if (closeBtn && dlg) closeBtn.onclick = () => dlg.close();
  if (queryBtn && queryInput) queryBtn.onclick = () => runGroundedQuery(queryInput.value);
  if (queryInput) queryInput.addEventListener("keydown", e => { if (e.key === "Enter") runGroundedQuery(queryInput.value); });

  return { renderRevisionPanels };
}
