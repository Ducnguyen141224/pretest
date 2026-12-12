"use strict";

const storageKey = "iuh-pretest-v1";
const get = (id) => document.getElementById(id);
const letters = "ABCDE";
const randomSize = 20;
const activityLabels = { review: "Ôn câu sai", random: "Ngẫu nhiên 20 câu" };

const decks = PRETEST_DECKS.map((deck) => ({
    ...deck,
    label: `Bộ đề ${deck.id}`,
    questions: deck.questions.map((question) => ({
        ...question,
        key: `${deck.id}:${question.number}`,
        origin: `Bộ ${deck.id} · Câu ${question.number}`,
    })),
}));
const questionBank = new Map(decks.flatMap((deck) => deck.questions.map((question) => [question.key, question])));

const elements = {
    deckList: get("decks"),
    openReview: get("open-review"),
    openRandom: get("open-random"),
    reviewCount: get("review-count"),
    emptyReview: get("empty-review"),
    backToDeck: get("back-to-deck"),
    quiz: get("quiz"),
    overview: get("overview"),
    title: get("question-title"),
    position: get("question-position"),
    topic: get("question-topic"),
    origin: get("question-origin"),
    images: get("question-images"),
    code: get("question-code"),
    followup: get("question-followup"),
    sourceInstruction: get("source-instruction"),
    selectionTip: get("selection-tip"),
    options: get("options"),
    feedback: get("answer-feedback"),
    previous: get("previous"),
    next: get("next"),
    overviewDeck: get("overview-deck"),
    progress: get("progress"),
    progressPercent: get("progress-percent"),
    done: get("done-count"),
    right: get("right-count"),
    wrong: get("wrong-count"),
    referenceCount: get("reference-count"),
    questionGrid: get("question-grid"),
    filter: get("jump-filter"),
    emptyFilter: get("empty-filter"),
    sourceNote: get("source-note"),
    reset: get("reset"),
    resetDialog: get("reset-dialog"),
    resetTitle: get("reset-title"),
    resetCopy: get("reset-copy"),
    confirmReset: get("confirm-reset"),
    summaryDialog: get("summary-dialog"),
    summaryCopy: get("summary-copy"),
    reviewWrong: get("review-wrong"),
    storageStatus: get("storage-status"),
};

const state = restoreState();
const drafts = new Map();
const deckButtons = new Map();

function freshState() {
    return {
        mode: "deck",
        deckId: decks[0].id,
        mistakes: {},
        activities: { review: null, random: null },
        decks: Object.fromEntries(decks.map((deck) => [
            deck.id,
            { current: 0, responses: {} },
        ])),
    };
}

function makeActivityDeck(mode, keys) {
    return {
        id: mode,
        label: activityLabels[mode],
        questions: keys.map((key, index) => ({ ...questionBank.get(key), number: index + 1 })),
    };
}

function isValidResponse(question, answer) {
    return question.answers.length > 0 && Array.isArray(answer) &&
        answer.length === question.answers[0].length &&
        new Set(answer).size === answer.length &&
        answer.every((option) => Number.isInteger(option) && option >= 0 && option < question.options.length);
}

function restoreProgress(deck, saved) {
    const current = Number.isInteger(saved?.current) && deck.questions[saved.current] ? saved.current : 0;
    const responses = {};
    for (const question of deck.questions) {
        const answer = saved?.responses?.[question.number];
        if (isValidResponse(question, answer)) responses[question.number] = answer;
    }
    return { current, responses };
}

function restoreActivity(mode, saved) {
    const keys = saved?.keys;
    if (!Array.isArray(keys) || new Set(keys).size !== keys.length || !keys.every((key) => questionBank.has(key))) return null;
    if (mode === "random" && keys.length !== randomSize) return null;

    const gradeable = keys.filter((key) => questionBank.get(key).answers.length > 0);
    const replacements = mode === "random" && gradeable.length < randomSize
        ? randomKeys(gradeable).slice(gradeable.length)
        : [];
    const activeKeys = mode === "random"
        ? keys.map((key) => questionBank.get(key).answers.length ? key : replacements.shift())
        : gradeable;
    const oldNumbers = new Map(keys.map((key, index) => [key, index + 1]));
    const responses = Object.fromEntries(activeKeys.map((key, index) => [index + 1, saved.responses?.[oldNumbers.get(key)]]));
    const current = mode === "random" ? saved.current : activeKeys.indexOf(keys[saved.current]);

    return { keys: activeKeys, ...restoreProgress(makeActivityDeck(mode, activeKeys), { current, responses }) };
}

function restoreState() {
    const restored = freshState();
    let saved;

    try {
        saved = JSON.parse(localStorage.getItem(storageKey));
    } catch {
        return restored;
    }

    if (decks.some((deck) => deck.id === saved?.deckId)) {
        restored.deckId = saved.deckId;
    }

    for (const deck of decks) {
        restored.decks[deck.id] = restoreProgress(deck, saved?.decks?.[deck.id]);
    }

    for (const [key, question] of questionBank) {
        const [deckId, number] = key.split(":");
        const answer = saved?.mistakes
            ? saved.mistakes[key]
            : restored.decks[deckId].responses[number];
        if (isValidResponse(question, answer) && !isCorrect(question, answer)) {
            restored.mistakes[key] = answer;
        }
    }

    for (const mode of Object.keys(activityLabels)) {
        restored.activities[mode] = restoreActivity(mode, saved?.activities?.[mode]);
    }

    if (saved?.mode === "review" || (saved?.mode === "random" && restored.activities.random)) {
        restored.mode = saved.mode;
        if (restored.mode === "review" && !restored.activities.review) {
            restored.activities.review = { keys: Object.keys(restored.mistakes), current: 0, responses: {} };
        }
    }
    return restored;
}

function saveState() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
        elements.storageStatus.textContent = "Tiến độ lưu trong phiên này";
    }
}

function activeDeck() {
    if (state.mode === "deck") return decks.find((deck) => deck.id === state.deckId);
    return makeActivityDeck(state.mode, activeProgress().keys);
}

function activeProgress() {
    return state.mode === "deck" ? state.decks[state.deckId] : state.activities[state.mode];
}

function isCorrect(question, response) {
    return question.answers.some((set) =>
        response.length === set.length && set.every((option) => response.includes(option))
    );
}

function resultFor(question, progress) {
    if (!question.answers.length) return "reference";
    const response = progress.responses[question.number];
    if (!response) return "unanswered";
    return isCorrect(question, response) ? "correct" : "wrong";
}

function countResults(deck, progress) {
    return deck.questions.reduce((totals, question) => {
        totals[resultFor(question, progress)] += 1;
        return totals;
    }, { correct: 0, wrong: 0, unanswered: 0, reference: 0 });
}

function make(tag, className, copy) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (copy !== undefined) element.textContent = copy;
    return element;
}

function makeDeckPicker() {
    for (const deck of decks) {
        const button = make("button", "deck-button");
        button.type = "button";
        button.title = deck.source;
        button.append(
            make("span", "deck-num", String(deck.id).padStart(2, "0")),
            make("span", "deck-name", deck.label),
            make("span", "deck-size", `${deck.questions.length} câu`)
        );
        button.firstElementChild.setAttribute("aria-hidden", "true");
        button.addEventListener("click", () => {
            if (state.mode === "deck" && state.deckId === deck.id) return;
            state.deckId = deck.id;
            showMode("deck");
        });
        deckButtons.set(deck.id, button);
        elements.deckList.append(button);
    }
}

function showMode(mode) {
    state.mode = mode;
    elements.filter.value = "all";
    saveState();
    render();
}

function paintPicker() {
    for (const [id, button] of deckButtons) {
        button.setAttribute("aria-current", String(state.mode === "deck" && id === state.deckId));
    }
    elements.openReview.setAttribute("aria-current", String(state.mode === "review"));
    elements.openRandom.setAttribute("aria-current", String(state.mode === "random"));
    elements.reviewCount.textContent = `${Object.keys(state.mistakes).length} câu`;
}

function randomKeys(kept = []) {
    const shuffled = [...questionBank.values()].filter((question) => question.answers.length > 0);
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const chosen = [...kept];
    const seen = new Set(kept.map((key) => questionBank.get(key).explanation));
    for (const question of shuffled) {
        if (chosen.length === randomSize) break;
        if (seen.has(question.explanation)) continue;
        seen.add(question.explanation);
        chosen.push(question.key);
    }
    return chosen;
}

function clearDrafts(id) {
    for (const key of drafts.keys()) {
        if (key.startsWith(`${id}:`)) drafts.delete(key);
    }
}

function startActivity(mode) {
    clearDrafts(mode);
    const keys = mode === "random" ? randomKeys() : Object.keys(state.mistakes);
    state.activities[mode] = { keys, current: 0, responses: {} };
}

function openReview() {
    const review = state.activities.review;
    const pending = review?.keys.some((key, index) => state.mistakes[key] && !review.responses[index + 1]);
    if (pending) {
        const focused = review.keys[review.current];
        const answered = new Map(review.keys.map((key, index) => [key, review.responses[index + 1]]));
        const remaining = review.keys.filter((key) => state.mistakes[key] || answered.get(key));
        const added = Object.keys(state.mistakes).filter((key) => !answered.has(key));
        review.keys = [...remaining, ...added];
        review.current = Math.max(0, review.keys.indexOf(focused));
        review.responses = {};
        review.keys.forEach((key, index) => {
            const response = answered.get(key);
            if (response) review.responses[index + 1] = response;
        });
    } else {
        startActivity("review");
    }
    showMode("review");
}

function paintOptions(question, response, draft) {
    let accepted = [];
    if (response) {
        const overlap = (set) => set.filter((option) => response.includes(option)).length;
        accepted = question.answers.reduce((best, set) => overlap(set) > overlap(best) ? set : best);
    }
    const buttons = elements.options.querySelectorAll("button");

    for (const [index, button] of buttons.entries()) {
        const chosen = (response ?? draft).includes(index);
        const correct = Boolean(response && accepted.includes(index));
        const wrong = Boolean(response && chosen && !correct);

        button.classList.toggle("is-correct", correct);
        button.classList.toggle("is-wrong", wrong);
        button.setAttribute("aria-disabled", String(Boolean(response)));
        if (question.answers[0].length > 1) {
            button.setAttribute("aria-pressed", String(chosen));
        }

        const mark = button.querySelector(".option-mark");
        mark.textContent = correct ? "✓" : wrong ? "×" : "";
        mark.setAttribute("aria-label", correct ? "Đáp án đúng" : wrong ? "Lựa chọn sai" : "");
    }
}

function renderFeedback(question, response) {
    elements.feedback.replaceChildren();
    const gradeable = question.answers.length > 0;
    if (gradeable && !response) return;

    const correct = gradeable && isCorrect(question, response);
    const feedback = make("div", "feedback");
    if (gradeable) {
        if (!correct) feedback.classList.add("is-wrong");
        const allKeys = question.answers.map((group) => group.map((option) => letters[option]).join(" + "));
        feedback.append(
            make("strong", "", correct ? "✓ Chính xác" : "× Chưa đúng"),
            make("p", "answer-key", `Đáp án đúng: ${allKeys.join(" hoặc ")}`)
        );
    } else {
        feedback.classList.add("is-reference");
        feedback.append(make("strong", "", "Câu tham khảo"), make("p", "", question.ungradedReason));
    }

    if (question.sourceAnswer) {
        feedback.append(make("blockquote", "source-answer", question.sourceAnswer));
    }
    feedback.append(make("p", "explanation-label", "Giải thích"), make("p", "explanation", question.explanation));

    if (question.note) {
        feedback.append(make("p", "question-note", question.note));
    }

    if (question.reference) {
        const link = make("a", "", question.reference.label);
        link.href = question.reference.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        feedback.append(link);
    }

    elements.feedback.append(feedback);
}

function choose(question, option) {
    const deck = activeDeck();
    const progress = activeProgress();
    if (progress.responses[question.number]) return;

    const key = `${deck.id}:${question.key}`;
    const draft = drafts.get(key) ?? [];
    const selected = draft.includes(option)
        ? draft.filter((item) => item !== option)
        : [...draft, option];
    const required = question.answers[0].length;

    if (selected.length < required) {
        if (selected.length) drafts.set(key, selected);
        else drafts.delete(key);
        paintOptions(question, null, selected);
        updateReset(deck, progress);
        return;
    }

    progress.responses[question.number] = selected;
    drafts.delete(key);
    if (isCorrect(question, selected)) delete state.mistakes[question.key];
    else state.mistakes[question.key] = selected;
    saveState();
    paintPicker();
    paintOptions(question, selected, []);
    renderFeedback(question, selected);
    renderOverview(deck, progress);
    renderNavigation(deck, progress);
    const feedbackTitle = elements.feedback.querySelector("strong");
    if (feedbackTitle.getBoundingClientRect().bottom > window.innerHeight) {
        feedbackTitle.scrollIntoView({ block: "center" });
    }
}

function renderQuestion(deck, progress) {
    const question = deck.questions[progress.current];
    const response = progress.responses[question.number];
    const draft = drafts.get(`${deck.id}:${question.key}`) ?? [];
    const required = question.answers[0]?.length ?? 0;
    const gapBefore = question.number !== progress.current + 1;
    const position = gapBefore ? ` · ${progress.current + 1}/${deck.questions.length}` : ` / ${deck.questions.length}`;

    elements.position.textContent = `Câu ${question.number}${position}`;
    elements.topic.textContent = question.topic;
    const sourceNumber = question.sourceNumber?.replace(/\.$/, "");
    const fileNumber = sourceNumber && question.origin.split(" ").at(-1) !== sourceNumber ? `Số trong file ${sourceNumber}` : "";
    elements.origin.textContent = [state.mode === "deck" ? "" : question.origin, fileNumber].filter(Boolean).join(" · ");
    elements.origin.hidden = !elements.origin.textContent;
    elements.title.textContent = question.prompt;
    if (question.prompt) elements.title.removeAttribute("aria-label");
    else elements.title.setAttribute("aria-label", `Câu ${question.number}`);
    elements.images.replaceChildren(...(question.images ?? []).map((name) => {
        const link = make("a", "question-image");
        link.href = `source-images/${name}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const image = make("img");
        image.src = link.href;
        image.alt = `Ảnh trong tài liệu của ${question.origin}`;
        link.append(image);
        return link;
    }));
    elements.images.hidden = elements.images.childElementCount === 0;
    elements.code.hidden = !question.code;
    elements.code.firstElementChild.textContent = question.code ?? "";
    elements.followup.textContent = question.promptAfter ?? "";
    elements.followup.hidden = !question.promptAfter;
    elements.sourceInstruction.textContent = question.sourceInstruction ?? "";
    elements.sourceInstruction.hidden = !question.sourceInstruction;
    elements.selectionTip.hidden = required === 0;
    elements.selectionTip.textContent = required === 1 ? "Chọn một đáp án" : `Chọn ${required} đáp án`;
    elements.options.hidden = question.options.length === 0;
    if (required) {
        elements.options.setAttribute("aria-labelledby", "selection-tip");
        elements.options.removeAttribute("aria-label");
    } else {
        elements.options.removeAttribute("aria-labelledby");
        elements.options.setAttribute("aria-label", "Phương án trong tài liệu");
    }

    elements.options.replaceChildren();
    question.options.forEach((option, index) => {
        const row = make(required ? "button" : "div", required ? "option" : "option option-source");
        const content = make("span", "option-copy", option);
        content.lang = "en";
        row.append(make("span", "option-letter", question.optionLabels[index]), content, make("span", "option-mark"));
        if (required) {
            row.type = "button";
            row.addEventListener("click", () => choose(question, index));
        }
        elements.options.append(row);
    });

    if (required) paintOptions(question, response, draft);
    renderFeedback(question, response);
}

function renderQuestionGrid(deck, progress) {
    const filter = elements.filter.value;
    const statusLabels = { correct: "đúng", wrong: "sai", unanswered: "chưa làm", reference: "tham khảo" };
    const buttons = [];

    deck.questions.forEach((question, index) => {
        const status = resultFor(question, progress);
        if (filter !== "all" && filter !== status) return;

        const button = make("button", `jump-button is-${status}`, question.number);
        button.type = "button";
        button.setAttribute("aria-label", `Câu ${question.number}, ${statusLabels[status]}`);
        if (index === progress.current) button.setAttribute("aria-current", "step");
        button.addEventListener("click", () => goTo(index));
        buttons.push(button);
    });

    elements.questionGrid.replaceChildren(...buttons);
    elements.emptyFilter.hidden = buttons.length > 0;
    elements.emptyFilter.textContent = filter === "wrong" ? "Chưa có câu sai." : "Đã làm hết các câu.";
}

function renderOverview(deck, progress) {
    const results = countResults(deck, progress);
    const total = deck.questions.length - results.reference;
    const done = results.correct + results.wrong;

    elements.overviewDeck.textContent = deck.label;
    elements.progress.max = total || 1;
    elements.progress.value = done;
    elements.progressPercent.textContent = `${total ? Math.round(done / total * 100) : 0}%`;
    elements.done.textContent = done;
    elements.right.textContent = results.correct;
    elements.wrong.textContent = results.wrong;
    elements.referenceCount.hidden = results.reference === 0;
    elements.referenceCount.textContent = `${results.reference} câu tham khảo`;
    updateReset(deck, progress);
    elements.sourceNote.hidden = deck.id !== 3;

    renderQuestionGrid(deck, progress);
}

function updateReset(deck, progress) {
    if (deck.id === "random") {
        elements.reset.textContent = "Tạo lượt 20 câu mới";
        elements.reset.disabled = false;
        return;
    }
    if (deck.id === "review") {
        elements.reset.textContent = "Ôn lại câu còn sai";
        elements.reset.disabled = Object.keys(state.mistakes).length === 0;
        return;
    }
    elements.reset.textContent = "Làm lại bộ đề";
    elements.reset.disabled = Object.keys(progress.responses).length === 0 && !deck.questions.some((question) =>
        drafts.has(`${deck.id}:${question.key}`)
    );
}

function nextAction(deck, progress) {
    const nextIndex = progress.current + 1;
    if (nextIndex < deck.questions.length) {
        return { index: nextIndex, label: "Câu tiếp theo →" };
    }

    const unanswered = deck.questions.findIndex((question, index) =>
        index !== progress.current && resultFor(question, progress) === "unanswered"
    );
    if (unanswered >= 0) return { index: unanswered, label: "Đến câu chưa làm →" };
    const waiting = resultFor(deck.questions[progress.current], progress) === "unanswered";
    return { index: null, label: "Xem kết quả", disabled: waiting };
}

function renderNavigation(deck, progress) {
    elements.previous.disabled = progress.current === 0;
    const action = nextAction(deck, progress);
    elements.next.textContent = action.label;
    elements.next.disabled = Boolean(action.disabled);
}

function render() {
    const deck = activeDeck();
    const progress = activeProgress();
    paintPicker();
    const empty = deck.questions.length === 0;
    elements.quiz.hidden = empty;
    elements.overview.hidden = empty;
    elements.emptyReview.hidden = !empty;
    if (empty) return;
    renderQuestion(deck, progress);
    renderOverview(deck, progress);
    renderNavigation(deck, progress);
}

function goTo(index) {
    activeProgress().current = index;
    saveState();
    render();
    elements.title.focus({ preventScroll: true });
    const bounds = elements.title.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
        get("quiz").scrollIntoView({ block: "start" });
    }
}

function showSummary(deck, progress) {
    const results = countResults(deck, progress);
    elements.summaryCopy.textContent =
        `${deck.label} · ${results.correct} đúng, ${results.wrong} sai, ${results.unanswered} chưa làm.` +
        (results.reference ? ` ${results.reference} câu tham khảo.` : "");
    elements.reviewWrong.hidden = Object.keys(state.mistakes).length === 0;
    elements.summaryDialog.returnValue = "";
    elements.summaryDialog.showModal();
}

elements.openReview.addEventListener("click", openReview);
elements.openRandom.addEventListener("click", () => {
    if (!state.activities.random) startActivity("random");
    showMode("random");
});
elements.backToDeck.addEventListener("click", () => showMode("deck"));
elements.previous.addEventListener("click", () => goTo(activeProgress().current - 1));
elements.next.addEventListener("click", () => {
    const deck = activeDeck();
    const progress = activeProgress();
    const next = nextAction(deck, progress);
    if (next.index === null) showSummary(deck, progress);
    else goTo(next.index);
});
elements.filter.addEventListener("change", () => renderQuestionGrid(activeDeck(), activeProgress()));
elements.reset.addEventListener("click", () => {
    if (state.mode === "review") {
        startActivity("review");
        showMode("review");
        return;
    }
    const random = state.mode === "random";
    elements.resetTitle.textContent = random ? "Tạo lượt mới?" : "Làm lại bộ đề?";
    elements.resetCopy.textContent = random
        ? "Lượt đang làm sẽ được thay bằng 20 câu mới. Các câu sai vẫn có trong mục ôn tập."
        : "Tiến độ và đáp án đã chọn của bộ đề này sẽ được xóa.";
    elements.confirmReset.textContent = random ? "Tạo lượt mới" : "Làm lại";
    elements.resetDialog.returnValue = "";
    elements.resetDialog.showModal();
});
elements.resetDialog.addEventListener("close", () => {
    if (elements.resetDialog.returnValue !== "reset") return;
    const deck = activeDeck();
    if (deck.id === "random") startActivity("random");
    else {
        clearDrafts(deck.id);
        state.decks[deck.id] = { current: 0, responses: {} };
    }
    elements.filter.value = "all";
    goTo(0);
});
elements.summaryDialog.addEventListener("close", () => {
    if (elements.summaryDialog.returnValue !== "review") return;
    openReview();
    if (!elements.quiz.hidden) goTo(activeProgress().current);
});

makeDeckPicker();
render();
saveState();
