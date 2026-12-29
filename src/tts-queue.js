/* ============================================================================
   VidyaKosh — Continuous Offline TTS Study Queue
   - Topic/chapter playlist using Device TTS (window.speechSynthesis)
   - Speed control (0.8x to 1.75x), queue reordering, and resume-from-exact-line
   ============================================================================ */

const TTS_STATE_KEY = "vk_tts_state_v1";

export function initTtsQueue({
  disciplines,
  getLang,
  getDepth,
  getActiveShard
}) {
  let state = {
    queueIds: ["human-mind", "quantum", "siddhanta"],
    currentQueueIdx: 0,
    lineIdx: 0,
    rate: 1.0,
    playing: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(TTS_STATE_KEY) || "null");
    if (saved && Array.isArray(saved.queueIds) && saved.queueIds.length) {
      state = { ...state, ...saved, playing: false };
    }
  } catch {}

  function persist() {
    try {
      localStorage.setItem(TTS_STATE_KEY, JSON.stringify({
        queueIds: state.queueIds,
        currentQueueIdx: state.currentQueueIdx,
        lineIdx: state.lineIdx,
        rate: state.rate
      }));
    } catch {}
  }

  const miniBar = document.getElementById("tts-mini-bar");
  const statusEl = document.getElementById("tts-mini-status");
  const playBtn = document.getElementById("tts-play-btn");
  const nextBtn = document.getElementById("tts-next-btn");
  const prevBtn = document.getElementById("tts-prev-btn");
  const speedBtn = document.getElementById("tts-speed-btn");
  const drawerDlg = document.getElementById("tts-drawer-dialog");
  const queueListEl = document.getElementById("tts-queue-list");
  const addSelectEl = document.getElementById("tts-add-select");

  function buildLinesForTopic(topicId) {
    const lang = getLang();
    const depth = getDepth();
    const pick = o => !o ? "" : (typeof o === "string" ? o : (lang === "hi" ? o.hi : o.en));

    if (topicId === "__shard__") {
      const shard = getActiveShard ? getActiveShard() : null;
      if (!shard) return [];
      return shard.sections.flatMap(s => [s.heading, ...s.body.split(/(?<=[.।?!])\s+/).filter(Boolean)]);
    }

    const d = disciplines.find(x => x.id === topicId);
    if (!d) return [];
    const lv = d.levels[depth] || d.levels.phd;
    const raw = [
      pick(d.title),
      pick(lv.thesis),
      ...(lv.pillars || []).flatMap(p => [pick(p.title), pick(p.body)])
    ].join(" ");
    return raw.split(/(?<=[.।?!])\s+/).map(s => s.trim()).filter(Boolean);
  }

  function updateUI() {
    const curId = state.queueIds[state.currentQueueIdx] || state.queueIds[0];
    const d = disciplines.find(x => x.id === curId);
    const lines = buildLinesForTopic(curId);
    const label = curId === "__shard__" ? "Local Shard" : (d ? d.title[getLang() === "hi" ? "hi" : "en"] : curId);

    if (statusEl) {
      const preview = lines[state.lineIdx] ? lines[state.lineIdx].slice(0, 44) + "…" : "Ready";
      statusEl.textContent = `${label} · L${state.lineIdx + 1}/${Math.max(1, lines.length)} · ${preview}`;
    }
    if (playBtn) playBtn.textContent = state.playing ? "⏸ Pause" : "▶ Play";
    if (speedBtn) speedBtn.textContent = `${state.rate.toFixed(2).replace(/\.00$/, "")}×`;
    if (miniBar) miniBar.classList.toggle("hidden", !state.playing && state.lineIdx === 0 && !drawerDlg?.open);

    if (queueListEl) {
      queueListEl.innerHTML = state.queueIds.map((id, idx) => {
        const itemD = disciplines.find(x => x.id === id);
        const title = id === "__shard__" ? "Loaded UTF-8 Shard" : (itemD ? `${itemD.glyph} ${itemD.title[getLang() === "hi" ? "hi" : "en"]}` : id);
        const isCur = idx === state.currentQueueIdx;
        return `
          <div class="queue-item ${isCur ? "is-playing" : ""}">
            <button type="button" data-qplay="${idx}" style="flex:1;text-align:left;font-size:0.8rem;font-weight:${isCur ? 700 : 500};cursor:pointer;">
              ${isCur ? "▶ " : ""}${title}
            </button>
            <div style="display:flex;gap:0.25rem;">
              <button type="button" data-qup="${idx}" class="chip-pill" style="padding:0.2rem 0.45rem;" aria-label="Move up">↑</button>
              <button type="button" data-qdown="${idx}" class="chip-pill" style="padding:0.2rem 0.45rem;" aria-label="Move down">↓</button>
              <button type="button" data-qdel="${idx}" class="chip-pill" style="padding:0.2rem 0.45rem;" aria-label="Remove">✕</button>
            </div>
          </div>
        `;
      }).join("");

      queueListEl.querySelectorAll("[data-qplay]").forEach(b => {
        b.onclick = () => {
          state.currentQueueIdx = Number(b.dataset.qplay);
          state.lineIdx = 0;
          persist();
          speakCurrentLine();
        };
      });
      queueListEl.querySelectorAll("[data-qup]").forEach(b => {
        b.onclick = () => {
          const i = Number(b.dataset.qup);
          if (i > 0) {
            [state.queueIds[i - 1], state.queueIds[i]] = [state.queueIds[i], state.queueIds[i - 1]];
            if (state.currentQueueIdx === i) state.currentQueueIdx = i - 1;
            else if (state.currentQueueIdx === i - 1) state.currentQueueIdx = i;
            persist(); updateUI();
          }
        };
      });
      queueListEl.querySelectorAll("[data-qdown]").forEach(b => {
        b.onclick = () => {
          const i = Number(b.dataset.qdown);
          if (i < state.queueIds.length - 1) {
            [state.queueIds[i + 1], state.queueIds[i]] = [state.queueIds[i], state.queueIds[i + 1]];
            if (state.currentQueueIdx === i) state.currentQueueIdx = i + 1;
            else if (state.currentQueueIdx === i + 1) state.currentQueueIdx = i;
            persist(); updateUI();
          }
        };
      });
      queueListEl.querySelectorAll("[data-qdel]").forEach(b => {
        b.onclick = () => {
          if (state.queueIds.length <= 1) return;
          const i = Number(b.dataset.qdel);
          state.queueIds.splice(i, 1);
          if (state.currentQueueIdx >= state.queueIds.length) state.currentQueueIdx = 0;
          state.lineIdx = 0;
          persist(); updateUI();
        };
      });
    }
  }

  function speakCurrentLine() {
    if (!("speechSynthesis" in window)) {
      state.playing = false;
      if (statusEl) statusEl.textContent = "Device TTS unavailable in this WebView";
      updateUI();
      return;
    }
    window.speechSynthesis.cancel();
    const curId = state.queueIds[state.currentQueueIdx] || state.queueIds[0];
    const lines = buildLinesForTopic(curId);
    if (!lines.length) {
      state.playing = false;
      updateUI();
      return;
    }
    if (state.lineIdx >= lines.length) {
      if (state.currentQueueIdx < state.queueIds.length - 1) {
        state.currentQueueIdx += 1;
        state.lineIdx = 0;
        persist();
        speakCurrentLine();
      } else {
        state.playing = false;
        state.lineIdx = 0;
        persist();
        updateUI();
      }
      return;
    }

    state.playing = true;
    persist();
    updateUI();

    const utter = new SpeechSynthesisUtterance(lines[state.lineIdx]);
    utter.rate = state.rate;
    utter.lang = getLang() === "hi" ? "hi-IN" : "en-US";
    utter.onend = () => {
      if (!state.playing) return;
      state.lineIdx += 1;
      persist();
      speakCurrentLine();
    };
    utter.onerror = () => {
      state.playing = false;
      updateUI();
    };
    window.speechSynthesis.speak(utter);
  }

  function togglePlay() {
    if (state.playing) {
      state.playing = false;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      persist();
      updateUI();
    } else {
      speakCurrentLine();
    }
  }

  if (playBtn) playBtn.onclick = togglePlay;
  if (nextBtn) nextBtn.onclick = () => { state.lineIdx += 1; persist(); if (state.playing) speakCurrentLine(); else updateUI(); };
  if (prevBtn) prevBtn.onclick = () => { state.lineIdx = Math.max(0, state.lineIdx - 1); persist(); if (state.playing) speakCurrentLine(); else updateUI(); };
  if (speedBtn) {
    const speeds = [0.8, 1.0, 1.25, 1.5, 1.75];
    speedBtn.onclick = () => {
      const idx = speeds.indexOf(state.rate);
      state.rate = speeds[(idx + 1) % speeds.length];
      persist();
      if (state.playing) speakCurrentLine();
      else updateUI();
    };
  }

  if (addSelectEl) {
    addSelectEl.innerHTML = disciplines.map(d => `<option value="${d.id}">${d.glyph} ${d.title.en}</option>`).join("")
      + `<option value="__shard__">Loaded Local Shard</option>`;
  }
  const addBtn = document.getElementById("tts-add-btn");
  if (addBtn && addSelectEl) {
    addBtn.onclick = () => {
      const val = addSelectEl.value;
      if (val && !state.queueIds.includes(val)) {
        state.queueIds.push(val);
        persist();
        updateUI();
      }
    };
  }

  const openQueueBtn = document.getElementById("open-tts-queue-btn");
  const closeQueueBtn = document.getElementById("close-tts-drawer");
  if (openQueueBtn && drawerDlg) {
    openQueueBtn.onclick = () => {
      updateUI();
      drawerDlg.showModal();
    };
  }
  if (closeQueueBtn && drawerDlg) {
    closeQueueBtn.onclick = () => drawerDlg.close();
  }

  updateUI();
  return {
    enqueueAndPlay: topicId => {
      if (!state.queueIds.includes(topicId)) state.queueIds.unshift(topicId);
      state.currentQueueIdx = state.queueIds.indexOf(topicId);
      state.lineIdx = 0;
      persist();
      speakCurrentLine();
    },
    updateUI
  };
}
