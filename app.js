const groups = window.WORD_GROUPS || [];
const hasExamples = groups.some((group) => group.words.some((word) => word.example));
const storageKey = "classified-vocab-progress-v2";
const legacyStorageKey = "classified-vocab-progress-v1";

let state = {
  groupId: groups[0]?.id || 1,
  cardIndex: 0,
  flipped: false,
  mode: "cards",
  quizAnswer: null,
  quizOptions: [],
  order: {},
  progress: loadProgress(),
};

const els = {
  libraryMeta: document.querySelector("#libraryMeta"),
  overallProgress: document.querySelector("#overallProgress"),
  overallBar: document.querySelector("#overallBar"),
  groupSearch: document.querySelector("#groupSearch"),
  groupList: document.querySelector("#groupList"),
  currentGroupIndex: document.querySelector("#currentGroupIndex"),
  groupTitle: document.querySelector("#groupTitle"),
  shuffleBtn: document.querySelector("#shuffleBtn"),
  copySyncBtn: document.querySelector("#copySyncBtn"),
  importSyncBtn: document.querySelector("#importSyncBtn"),
  resetGroupBtn: document.querySelector("#resetGroupBtn"),
  tabs: document.querySelectorAll(".tab"),
  modes: {
    cards: document.querySelector("#cardsMode"),
    quiz: document.querySelector("#quizMode"),
    overview: document.querySelector("#overviewMode"),
  },
  flashcard: document.querySelector("#flashcard"),
  cardWord: document.querySelector("#cardWord"),
  cardMeaning: document.querySelector("#cardMeaning"),
  cardExample: document.querySelector("#cardExample"),
  cardRaw: document.querySelector("#cardRaw"),
  cardCounter: document.querySelector("#cardCounter"),
  groupBar: document.querySelector("#groupBar"),
  prevBtn: document.querySelector("#prevBtn"),
  flipBtn: document.querySelector("#flipBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  unknownBtn: document.querySelector("#unknownBtn"),
  knownBtn: document.querySelector("#knownBtn"),
  quizWord: document.querySelector("#quizWord"),
  quizOptions: document.querySelector("#quizOptions"),
  quizFeedback: document.querySelector("#quizFeedback"),
  exampleHeader: document.querySelector("#exampleHeader"),
  wordTable: document.querySelector("#wordTable"),
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.knownWords) return saved;
  } catch {
    // Fall through to legacy migration.
  }

  const migrated = migrateLegacyProgress();
  saveProgressValue(migrated);
  return migrated;
}

function saveProgress() {
  saveProgressValue(state.progress);
}

function saveProgressValue(progress) {
  localStorage.setItem(storageKey, JSON.stringify(normalizeProgress(progress)));
}

function normalizeProgress(progress) {
  return {
    knownWords: Array.from(new Set(progress?.knownWords || [])).sort(),
  };
}

function migrateLegacyProgress() {
  try {
    const legacy = JSON.parse(localStorage.getItem(legacyStorageKey)) || {};
    const knownWords = Object.values(legacy)
      .flat()
      .map((key) => String(key).split(":")[1])
      .filter(Boolean)
      .map((word) => word.toLowerCase());
    return normalizeProgress({ knownWords });
  } catch {
    return { knownWords: [] };
  }
}

function currentGroup() {
  return groups.find((group) => group.id === state.groupId) || groups[0];
}

function groupOrder(group) {
  if (!state.order[group.id]) {
    state.order[group.id] = group.words.map((_, index) => index);
  }
  return state.order[group.id];
}

function currentWord() {
  const group = currentGroup();
  const order = groupOrder(group);
  return group.words[order[state.cardIndex]] || group.words[0];
}

function wordKey(group, word) {
  return word.word.toLowerCase();
}

function knownSet() {
  return new Set(state.progress.knownWords || []);
}

function isKnown(group, word) {
  return knownSet().has(wordKey(group, word));
}

function setKnown(word, known, shouldRender = true) {
  const group = currentGroup();
  const set = knownSet();
  const key = wordKey(group, word);
  if (known) {
    set.add(key);
  } else {
    set.delete(key);
  }
  state.progress.knownWords = Array.from(set).sort();
  saveProgress();
  if (shouldRender) render();
}

function percentForGroup(group) {
  if (!group?.words.length) return 0;
  const set = knownSet();
  const known = group.words.filter((word) => set.has(wordKey(group, word))).length;
  return Math.round((known / group.words.length) * 100);
}

function overallPercent() {
  const total = groups.reduce((sum, group) => sum + group.words.length, 0);
  const set = knownSet();
  const known = groups.reduce(
    (sum, group) => sum + group.words.filter((word) => set.has(wordKey(group, word))).length,
    0,
  );
  return total ? Math.round((known / total) * 100) : 0;
}

function renderGroupList() {
  const query = els.groupSearch.value.trim().toLowerCase();
  const filtered = groups.filter((group) => {
    const haystack = `${group.id} ${group.title} ${group.words.map((word) => `${word.word} ${word.meaning}`).join(" ")}`.toLowerCase();
    return haystack.includes(query);
  });

  els.groupList.innerHTML = filtered
    .map((group) => {
      const active = group.id === state.groupId ? " active" : "";
      const count = group.words.length;
      return `
        <button class="group-button${active}" type="button" data-group="${group.id}">
          <span>
            <strong>${escapeHtml(group.title)}</strong>
            <span>${count} 个词</span>
          </span>
          <span class="group-percent">${percentForGroup(group)}%</span>
        </button>
      `;
    })
    .join("");
}

function renderCards() {
  const group = currentGroup();
  const order = groupOrder(group);
  const word = currentWord();
  const known = isKnown(group, word);

  els.currentGroupIndex.textContent = `第 ${group.id} 组`;
  els.groupTitle.textContent = group.title.replace(/^第 \d+ 组：/, "");
  els.cardWord.textContent = word.word;
  els.cardMeaning.textContent = word.meaning || "暂无释义";
  els.cardExample.hidden = !word.example;
  els.cardExample.textContent = word.example || "";
  els.cardRaw.textContent = word.raw;
  els.cardCounter.textContent = `${state.cardIndex + 1} / ${order.length}`;
  els.groupBar.style.width = `${percentForGroup(group)}%`;
  els.flashcard.classList.toggle("flipped", state.flipped);
  els.knownBtn.textContent = known ? "已记住 ✓" : "已记住";
}

function renderQuiz() {
  const word = currentWord();
  if (!state.quizAnswer || state.quizAnswer.word !== word.word) {
    buildQuiz();
  }

  els.quizWord.textContent = word.word;
  els.quizOptions.innerHTML = state.quizOptions
    .map((option) => `<button type="button" class="quiz-option" data-meaning="${escapeAttr(option)}">${escapeHtml(option)}</button>`)
    .join("");
  els.quizFeedback.textContent = "";
}

function renderOverview() {
  const group = currentGroup();
  els.exampleHeader.hidden = !hasExamples;
  els.wordTable.innerHTML = group.words
    .map((word) => {
      const known = isKnown(group, word);
      const exampleCell = hasExamples ? `<td>${escapeHtml(word.example || "")}</td>` : "";
      return `
        <tr>
          <td><strong>${escapeHtml(word.word)}</strong></td>
          <td>${escapeHtml(word.meaning || "暂无释义")}</td>
          ${exampleCell}
          <td><span class="status-pill${known ? " known" : ""}">${known ? "已记住" : "练习中"}</span></td>
        </tr>
      `;
    })
    .join("");
}

function renderMeta() {
  const wordCount = groups.reduce((sum, group) => sum + group.words.length, 0);
  const overall = overallPercent();
  els.libraryMeta.textContent = `${groups.length} 组 · ${wordCount} 个词`;
  els.overallProgress.textContent = `${overall}%`;
  els.overallBar.style.width = `${overall}%`;
}

function renderModes() {
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === state.mode));
  Object.entries(els.modes).forEach(([mode, element]) => {
    element.classList.toggle("active", mode === state.mode);
  });
}

function render() {
  renderMeta();
  renderGroupList();
  renderModes();
  renderCards();
  if (state.mode === "quiz") renderQuiz();
  if (state.mode === "overview") renderOverview();
}

function moveCard(direction) {
  const group = currentGroup();
  const length = groupOrder(group).length;
  state.cardIndex = (state.cardIndex + direction + length) % length;
  state.flipped = false;
  state.quizAnswer = null;
  render();
}

function buildQuiz() {
  const word = currentWord();
  const otherMeanings = groups
    .flatMap((group) => group.words)
    .filter((item) => item.meaning && item.meaning !== word.meaning)
    .map((item) => item.meaning);
  const choices = shuffle([word.meaning || "暂无释义", ...shuffle(otherMeanings).slice(0, 3)]);
  state.quizAnswer = word;
  state.quizOptions = choices;
}

function shuffleGroup() {
  const group = currentGroup();
  state.order[group.id] = shuffle(group.words.map((_, index) => index));
  state.cardIndex = 0;
  state.flipped = false;
  state.quizAnswer = null;
  render();
}

function resetGroup() {
  const group = currentGroup();
  const set = knownSet();
  group.words.forEach((word) => set.delete(wordKey(group, word)));
  state.progress.knownWords = Array.from(set).sort();
  state.cardIndex = 0;
  state.flipped = false;
  state.quizAnswer = null;
  saveProgress();
  render();
}

async function copySyncCode() {
  const code = encodeSyncPayload();
  try {
    await navigator.clipboard.writeText(code);
    window.alert("同步码已复制。到另一台设备打开网站后点击“导入同步码”即可恢复已记住标记。");
  } catch {
    window.prompt("复制下面的同步码：", code);
  }
}

function importSyncCode() {
  const code = window.prompt("粘贴同步码：");
  if (!code) return;
  try {
    const imported = decodeSyncPayload(code.trim());
    const merged = new Set([...knownSet(), ...imported.knownWords]);
    state.progress.knownWords = Array.from(merged).sort();
    saveProgress();
    render();
    window.alert("同步码已导入，已和本机进度合并。");
  } catch {
    window.alert("同步码无法识别，请确认复制完整。");
  }
}

function encodeSyncPayload() {
  const payload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    knownWords: normalizeProgress(state.progress).knownWords,
  };
  return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
}

function decodeSyncPayload(code) {
  const payload = JSON.parse(decodeURIComponent(escape(atob(code))));
  return normalizeProgress(payload);
}

function shuffle(items) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  return next;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

els.groupList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-group]");
  if (!button) return;
  state.groupId = Number(button.dataset.group);
  state.cardIndex = 0;
  state.flipped = false;
  state.quizAnswer = null;
  render();
});

els.groupSearch.addEventListener("input", renderGroupList);
els.flashcard.addEventListener("click", () => {
  state.flipped = !state.flipped;
  renderCards();
});
els.flashcard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    state.flipped = !state.flipped;
    renderCards();
  }
});
els.prevBtn.addEventListener("click", () => moveCard(-1));
els.nextBtn.addEventListener("click", () => moveCard(1));
els.flipBtn.addEventListener("click", () => {
  state.flipped = !state.flipped;
  renderCards();
});
els.knownBtn.addEventListener("click", () => setKnown(currentWord(), true));
els.unknownBtn.addEventListener("click", () => setKnown(currentWord(), false));
els.shuffleBtn.addEventListener("click", shuffleGroup);
els.copySyncBtn.addEventListener("click", copySyncCode);
els.importSyncBtn.addEventListener("click", importSyncCode);
els.resetGroupBtn.addEventListener("click", resetGroup);

els.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    state.mode = tab.dataset.mode;
    state.quizAnswer = null;
    render();
  });
});

els.quizOptions.addEventListener("click", (event) => {
  const button = event.target.closest(".quiz-option");
  if (!button) return;
  const selected = button.dataset.meaning;
  const answer = currentWord().meaning || "暂无释义";
  const correct = selected === answer;
  button.classList.add(correct ? "correct" : "wrong");
  els.quizFeedback.textContent = correct ? "答对了，已自动标记为记住。" : `正确释义：${answer}`;
  setKnown(currentWord(), correct, false);
  renderMeta();
  renderGroupList();
  window.setTimeout(() => moveCard(1), correct ? 550 : 1200);
});

document.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLInputElement) return;
  if (event.key === "ArrowLeft") moveCard(-1);
  if (event.key === "ArrowRight") moveCard(1);
  if (event.key.toLowerCase() === "f") {
    state.flipped = !state.flipped;
    renderCards();
  }
});

render();
