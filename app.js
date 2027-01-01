"use strict";
try {
  bootStudio();
} catch (error) {
  studioFailure(error);
}
function studioFailure(error) {
  console.error("Study view failed", error);
  const root = document.getElementById("app");
  root.innerHTML =
    '<main class="boot-shell"><h1>Your study space needs a moment.</h1><p>Your saved progress has not been reset. Reload, return to the dashboard, or download a recovery copy.</p><button onclick="location.reload()">Try again</button> <button onclick="location.hash=String.fromCharCode(35)+String.fromCharCode(47);location.reload()">Dashboard</button> <button id="recover-download">Download recovery copy</button></main>';
  document.getElementById("recover-download").onclick = () => {
    const blob = new Blob(
      [
        JSON.stringify({
          current: window.StudioStorage?.snapshot(),
          original: window.StudioStorage?.recovery(),
        }),
      ],
      { type: "application/json" },
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "studio-recovery.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
}
function bootStudio() {
  const $ = (id) => document.getElementById(id),
    esc = (s) =>
      String(s ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );
  const stem=window.StudioStem?.render||esc;
  const E = StudyEngine,
    problemIds = bank.map((p) => p.id),
    allProblemIds = [...problemIds,...archivedBank.map(p=>p.id)],
    hubIds = [...hubs, ...archivedHubs].map((h) => h.id),
    courses = [...new Set(hubs.map((h) => h.course))];
  let recoveryBlocked = false;
  let state = E.defaults(),
    storageMessage = "",
    rawRecovery = "",
    help = "",
    feedback = null,
    workChecks = {},
    workMessage = "",
    revealedExamples = new Set(),
    lastAttempt = null,
    searchQuery = "",
    builderSelected = new Set(),
    builderMode = "mixed";
  try {
    const raw =
      StudioStorage.getItem("rpi-studio-v2") ||
      StudioStorage.getItem("rpi-studio-v1");
    if (raw) {
      rawRecovery = raw;
      const saved=JSON.parse(raw);
      state = E.sanitize(saved, allProblemIds, hubIds);
      // Upgrade old filters independently of attempts, bookmarks and active sessions.
      if(saved.filters && !("source" in Object(saved.filters)))
        state.filters={...E.defaults().filters,course:state.filters.course};
    }
  } catch (e) {
    recoveryBlocked = true;
    storageMessage =
      "Saved data could not be read. The original is unchanged. Edits will not save until you import a valid backup or reset in Progress; export the recovery copy first.";
  }
  function persist() {
    if(window.state)window.Lab?.track?.(true);
    if (recoveryBlocked) return;
    try {
      StudioStorage.setItem("rpi-studio-v2", JSON.stringify(state));
      StudioStorage.setItem("rpi-studio-theme", state.theme);
    } catch (e) {
      storageMessage =
        "Browser storage is unavailable or full. Export progress before leaving.";
    }
    let el = $("storage-status");
    if (el)
      el.textContent =
        storageMessage || StudioStorage.status() || "Local save · not synced";
  }
  function theme(value) {
    state.theme = value;
    document.documentElement.dataset.theme =
      value === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : value;
    persist();
    window.Arcade?.apply(state);
    window.dispatchEvent(new Event("studio:theme"));
  }
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (state.theme === "system") theme("system");
  });
  window.Lab?.prepare(state);
  theme(state.theme);
  const hub = (id) => hubs.find((h) => h.id === id),
    byId = new Map([...bank,...archivedBank].map(p=>[p.id,p])), problem = id=>byId.get(id),
    current = () => problem(state.current) || bank[0];
  function go(page, id, mode) {
    state.route = { page, id, mode };
    syncRoute();
    help = "";
    feedback = null;
    lastAttempt = null;
    if (page === "hub" && hub(id)) {
      changeCourse(hub(id).course);
      state.visited = [id, ...state.visited.filter((x) => x !== id)].slice(
        0,
        12,
      );
    }
    persist();
    render();
    focusRoute();
  }
  function focusRoute(){
    window.scrollTo(0,0);
    const target=$("main-heading") || $("content");
    if(target){ target.tabIndex=-1; target.focus({preventScroll:true}); }
  }
  function normalizeScope() {
    for (const [id, d] of Object.entries(state.drafts)) {
      if (!d.units && problem(id)?.units) d.units = problem(id).units;
    }
    if (!bank.some((p) => p.id === state.current)) state.current = bank[0].id;
    if (state.route.page === "hub" && !hub(state.route.id))
      state.route = { page: "home" };
    if (state.session?.ids.some((id) => !problemIds.includes(id))) {
      state.session = null;
      if (["practice", "summary"].includes(state.route.page))
        state.route = { page: "home" };
    }
    if (
      state.filters.course !== "All" &&
      !courses.includes(state.filters.course)
    )
      state.filters.course = "All";
    if (state.filters.hub !== "All" && !hub(state.filters.hub))
      state.filters.hub = "All";
  }
  function calculusExam(){
    return isExam() && (state.session.closedBook||state.session.ids.every(id=>id.startsWith("cf-")));
  }
  function draft() {
    if(isExam()){
      const d=state.session.calcDrafts?.[state.current];
      return {answer:"",work:"",units:current().units,...d};
    }
    return (
      state.drafts[state.current] || {
        answer: "",
        work: "",
        units: current().units,
      }
    );
  }
  function setDraft(k, v) {
    if (
      isExam() &&
      state.session.responses[state.session.index]?.status === "submitted"
    )
      return;
    if(k==="answer" && current()?.checkpoints)v=CalcSteps.write(current(),draft().answer,v);
    if(isExam()){
      const drafts=state.session.calcDrafts??={};
      drafts[state.current]={...draft(),[k]:v};
    } else state.drafts[state.current] = { ...draft(), [k]: v };
    persist();
  }
  function choose(id) {
    state.current = id;
    syncRoute();
    help = "";
    feedback = null;
    lastAttempt = null;
    workChecks = {};
    workMessage = "";
    persist();
    render();
    focusRoute();
  }
  let pendingSessionStart = null;
  function cancelSessionStart() {
    pendingSessionStart = null;
    window.Lab?.cancelPlan();
    render();
  }
  function confirmSessionStart() {
    const pending = pendingSessionStart;
    pendingSessionStart = null;
    if (pending) start(...pending, true);
  }
  function start(
    ids,
    mode = "Guided practice",
    minutes = 0,
    confirmed = false,
  ) {
    if (mode === "Practice exam" && !minutes) minutes = 30;
    if (!ids.length) return;
    if (state.session && !state.session.completed && !confirmed) {
      pendingSessionStart = [ids.slice(), mode, minutes];
      render();
      window.scrollTo(0, 0);
      document.getElementById("session-replace-confirm")?.focus();
      return;
    }
    if (isExam()) {
      const graded = E.finishExam(state.session, bank);
      state.attempts.push(...graded);

      updateMissions(true);
    }
    // Resuming bypasses start. Parked sessions retain their own drafts.
    if(mode!=="Practice exam")for(const id of ids)delete state.drafts[id];
    state.session = {
      ids: ids.slice(),
      index: 0,
      responses: {},
      started: Date.now(),
      deadline: minutes ? Date.now() + minutes * 60000 : null,
      completed: false,
      mode,
    };
    state.route = { page: "practice" };
    window.Lab?.initialize(state.session);
    window.Flight?.initialize(state.session);
    choose(ids[0]);
  }
  function openProblem(id) {
    if (
      state.session &&
      !state.session.completed &&
      state.session.ids.includes(id)
    ) {
      state.session.index = state.session.ids.indexOf(id);
      state.route = { page: "practice" };
      choose(id);
      return;
    }
    start([id], "Single problem");
  }
  function resume() {
    if (state.session && !state.session.completed) {
      state.current = state.session.ids[state.session.index];
      go("practice");
    } else openProblem(state.current);
  }
  function advance() {
    let s = state.session;
    if (!s) return;
    if (!s.responses[s.index])
      s.responses[s.index] = { status: "skipped", hints: [] };
    window.Flight?.adapt(s);
    if (s.index + 1 < s.ids.length) {
      s.index++;
      choose(s.ids[s.index]);
    } else finish();
  }
  function previous() {
    let s = state.session;
    if (s && s.index > 0) {
      s.index--;
      choose(s.ids[s.index]);
    }
  }
  function finish() {
    window.Lab?.track?.();
    if (!state.session || state.session.completed) return;
    if (isExam()) {
      const graded = E.finishExam(state.session, bank);
      state.attempts.push(...graded);
    } else {
      state.session.completed = true;
      state.session.finished = Date.now();
    }
    delete state.session.calcDrafts;
    window.Lab?.complete(state.session);
    updateMissions(true);
    go("summary");
  }
  function ask(level) {
    window.Lab?.track?.(true,"hint");
    if (isExam()) return;
    help = help === level ? "" : level;
    if (help) {
      state.hints.push({
        id: state.current,
        level,
        at: new Date().toISOString(),
      });
      let s = state.session;
      if (s) {
        s.responses[s.index] ??= { status: "skipped", hints: [] };
        s.responses[s.index].hints = [
          ...new Set([...(s.responses[s.index].hints || []), level]),
        ];
      }
    }
    persist();
    render();
  }
  function toggle(key, id) {
    state[key] = state[key].includes(id)
      ? state[key].filter((x) => x !== id)
      : [...state[key], id];
    persist();
    render();
  }
  function reactionAction(action){
    const p=current(),session=state.session;
    if(p.kind!=="pathway"||session?.completed||isExam()&&session.responses[session.index]?.status==="submitted")return;
    ReactionSteps.edit(p,draft().answer,action,isExam(),value=>{
      if(current()!==p||state.session!==session)return;
      if(isExam()&&session.deadline<=Date.now()){finish();return}
      feedback=null;
      setDraft("answer",value);
      render();
      requestAnimationFrame(()=>document.getElementById("reaction-stage")?.focus());
    });
  }
  function openMechanism() {
    if (
      isExam() &&
      state.session.responses[state.session.index]?.status === "submitted"
    )
      return;
    window.MechanismStudio?.open(current(), draft(), (field, value) => {
      setDraft(field, value);
      render();
    });
  }
  function openMolecule(slot) {
    if (
      isExam() &&
      state.session.responses[state.session.index]?.status === "submitted"
    )
      return;
    window.MoleculeStudio?.open(current(), draft(), slot, (field, value) => {
      setDraft(field, value);
      render();
    });
  }
  function checkAnswer(e) {
    e.preventDefault();
    if (state.session?.completed) return;
    const active=current();
    let stepError=null;
    if(active.checkpoints){
      const exam=isExam(),session=state.session;
      if(exam&&session.responses[session.index]?.status==="submitted")return;
      if(exam&&session.deadline<=Date.now()){finish();return}
      const {step,value,index,answers,last}=CalcSteps.read(active,draft().answer);
      const mark=CalculusCheck.check(step,value);
      if(mark.status==="invalid"){
        feedback=mark;render();return;
      }
      if(!exam && mark.status==="incorrect")stepError=mark;
      else if(!last){
        (exam?(session.calcDrafts??={}):state.drafts)[active.id]={...draft(),answer:JSON.stringify({index:index+1,answers})};
        feedback=null;
        help="";
        if(!exam)window.Arcade?.feedback("correct");
        persist();
        render();
        document.getElementById("answer")?.focus({preventScroll:true});
        document.getElementById("calc-stage")?.scrollIntoView({block:"nearest"});
        return;
      }
    }
    if (isExam()) {
      if (state.session.deadline <= Date.now()) {
        finish();
        return;
      }
      const entered = draft(),
        question = current();
      if ((calculusExam() && question.id.startsWith("cf-")||state.session.showWork) && (!entered.work.trim() || !entered.answer.trim())){
        feedback={status:"invalid",message:"Enter your answer and show your steps or indicate that you worked on paper."};
        render();
        return;
      }
      const validForActivity =
        E.grade(question, entered.answer, entered.units ?? question.units)
          .status !== "invalid";
      if (
        !validForActivity
      ) {
        feedback = E.grade(question, entered.answer,entered.units??question.units);
        render();
        return;
      }
      if (E.submitExam(state.session, state.session.index, entered)) {
        if (validForActivity)
          window.StudyConsistency?.record(
            "problem",
            `session:${state.session.started}:${question.id}`,
            question.id,
          );
        feedback = {
          status: "submitted",
          message:
            "Response locked. Results will be available when the exam ends.",
        };
        persist();
        render();
      }
      return;
    }
    let p = current(),
      d = draft();
    if(p.kind==="pathway"){
      const {index,rows}=ReactionSteps.read(p,d.answer);
      const step=ReactionSteps.evaluate(p.path[index],rows[index]);
      if(index<rows.length-1&&step.status==="correct"){reactionAction("next");return}
      feedback=step.status==="incorrect"
        ? {status:"incorrect",message:"Recheck step "+(index+1)+". Use the drawing checks above, or request the worked solution."}
        : E.grade(p,d.answer);
    }else feedback = stepError || E.grade(p, d.answer, d.units ?? p.units);
    window.Arcade?.feedback(feedback.status);
    if (feedback.status === "invalid") {
      render();
      return;
    }
    window.Lab?.track?.(true,feedback.status==="incorrect"?"miss":"");
    let a = {
      timed:!!state.session?.deadline,
      transfer:state.session?.mode==="Transfer challenge",
      activeMs:state.session?.times?.[p.id]?.ms,
      id: p.id,
      attemptId: `session:${state.session?.started || "single"}:${p.id}`,
      hintDepth:Math.max(0,...(state.session?.responses[state.session.index]?.hints||[]).map(k=>["clarify","hint","formulaCue","setup","calculate","solution"].indexOf(k)+1)),
      assisted:!!state.session?.responses[state.session.index]?.hints?.length,
      confidence:
        state.session?.responses[state.session.index]?.confidence || "",
      answer: d.answer,
      work: d.work,
      units: d.units,
      correct: feedback.status === "correct",
      status: feedback.status,
      at: new Date().toISOString(),
      sessionStarted: state.session?.started,
    };
    if(state.lab?.skipped)state.lab.skipped=state.lab.skipped.filter(id=>id!==p.id);
    const existing = state.attempts.findIndex(
      (x) => x.attemptId === a.attemptId,
    );
    if (existing >= 0) {
      a.failedAttempt =
        state.attempts[existing].failedAttempt ||
        state.attempts[existing].status === "incorrect";
      state.attempts[existing] = a;
      lastAttempt = existing;
    } else {
      state.attempts.push(a);
      lastAttempt = state.attempts.length - 1;
    }
    window.StudyConsistency?.record("problem", a.attemptId, p.id);
    if (state.session) {
      let s = state.session;
      s.responses[s.index] = {
        ...s.responses[s.index],
        status: feedback.status,
        answer:a.answer,work:a.work,units:a.units,
        hints: s.responses[s.index]?.hints || [],
      };
    }
    updateMissions();
    persist();
    render();
  }
  function assess(correct) {
    if (isExam()) return;
    if (lastAttempt === null) return;
    let a = state.attempts[lastAttempt];
    a.correct = correct;
    a.status = correct ? "correct" : "incorrect";
    a.selfAssessed = true;
    feedback = {
      status: a.status,
      message: correct
        ? "Recorded as correct by your self-assessment."
        : "Recorded for further practice by your self-assessment.",
    };
    if (state.session) {
      let r = state.session.responses[state.session.index];
      r.status = a.status;
      r.selfAssessed = true;
    }
    updateMissions();
    persist();
    render();
  }
  function misses() {
    return hubs
      .map((h) => {
        let a = state.attempts.filter(
          (a) => problem(a.id)?.hub === h.id && a.status !== "self",
        );
        return {
          h,
          wrong: a.filter((a) => !a.correct).length,
          correct: a.filter((a) => a.correct).length,
        };
      })
      .filter((x) => x.wrong)
      .sort((a, b) => b.wrong - a.wrong);
  }
  function redemptionButton() {
    const ids = E.redemption(state.attempts).filter((id) =>
      problemIds.includes(id) && (state.filters.course==="All" || problem(id).subject===state.filters.course),
    );
    return `<button onclick="practiceRedemption()" ${ids.length ? "" : "disabled"}>Practice missed questions (${ids.length})</button>`;
  }
  function practiceRedemption() {
    const ids = E.redemption(state.attempts).filter((id) =>
      problemIds.includes(id) && (state.filters.course==="All" || problem(id).subject===state.filters.course),
    );
    if (ids.length) start(ids, "Redemption queue");
  }
  function confidenceControls() {
    const r = state.session?.responses[state.session.index];
    if (!r || r.status === "skipped") return "";
    return `<div class="confidence-controls" role="group" aria-label="Confidence in this response"><span>How certain were you?</span>${["Guessed", "Unsure", "Confident"].map((v) => `<button type="button" aria-pressed="${r.confidence === v}" onclick="setConfidence('${v}')">${v}</button>`).join("")}<small>Guessed answers stay in review, even when correct.</small></div>`;
  }
  function setConfidence(value) {
    if (!["Guessed", "Unsure", "Confident"].includes(value)) return;
    const s = state.session,
      r = s?.responses[s.index];
    if (!r) return;
    r.confidence = value;
    const a = [...state.attempts]
      .reverse()
      .find((a) => a.id === s.ids[s.index] && a.sessionStarted === s.started);
    if (a) a.confidence = value;
    if (!isExam()) updateMissions();
    persist();
    render();
  }
  function openQuickReference() {
    if(calculusExam()||isExam()&&state.session.closedBook)return;
    const p = current(),
      h = hub(p.hub),
      previous = document.activeElement,
      d = document.createElement("dialog");
    d.className = "reference-drawer";
    d.setAttribute("aria-labelledby", "quick-reference-heading");
    d.innerHTML = `<div class="dialog-top"><h2 id="quick-reference-heading">Quick reference / scratchpad</h2><button aria-label="Close quick reference">×</button></div><h3>${esc(h.title)}</h3><div class="equation" data-formula="${esc(h.equation)}">${stem(h.equation)}</div><p>${stem(h.variables)}</p><p>${stem(h.assumptions)}</p><ul>${h.terms.map((t) => `<li>${esc(t)}</li>`).join("")}</ul><label for="quick-scratch">Private scratchpad for this problem</label><textarea id="quick-scratch" rows="9" maxlength="20000">${esc(draft().scratchpad || "")}</textarea><p class="small">Saved locally. Closing this panel keeps your answer and session intact. Exam time continues while open.</p>`;
    document.body.append(d);
    d.querySelector("button").onclick = () => d.close();
    d.querySelector("textarea").oninput = (e) => {
      if(p!==current())return;
      const drafts=isExam()?(state.session.calcDrafts??={}):state.drafts;
      drafts[p.id]={...draft(),scratchpad:e.target.value};
      persist();
    };
    d.addEventListener("close", () => {
      d.remove();
      previous?.focus();
    });
    d.showModal();
  }
  function missedIds() {
    return E.reviewDue(state.attempts, problemIds);
  }
  function retryMissed() {
    let s = state.session,
      ids = s.ids.filter((id, i) => s.responses[i]?.status !== "correct");
    if (ids.length) start(ids, "Retry missed / unfinished");
  }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function sourceLabel(h) {
    if(h.problems.some(id=>id.startsWith("cf-")))return "Calculus I · Final prep";
    if(h.problems.some(id=>problem(id)?.paper))return "Organic Chemistry I · Exam practice";
    if(h.problems.some(id=>id.startsWith("RPI-")))return "Studio + back exams";
    return h.source === "original"
      ? "Original practice"
      : "Online supplemental material";
  }
  function sourceInfo(h) {
    let s = sources[h.source];
    return `<details class="source"><summary>Source & scope</summary><p>${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.title)} ↗</a>` : esc(s.title)}</p><p>${esc(s.note)}</p><p>Exam questions are credited by paper in the practice library.</p></details>`;
  }
  function heading(k, title, desc) {
    return `<header class="page-head"><span class="eyebrow">${esc(k)}</span><h1 id="main-heading" tabindex="-1">${esc(title)}</h1><p>${esc(desc)}</p></header>`;
  }
  function card(h) {
    let st = E.stats(state.attempts, h.problems);
    return `<article class="topic-card" style="--course:${window.Arcade?.color(h.course)||'inherit'}"><div class="eyebrow">${esc(h.course)} · ${esc(h.unit)}</div><h3><button class="text-link" onclick="go('hub','${h.id}')">${esc(h.title)} ↗</button></h3><p>${stem(h.overview)}</p><div class="card-foot"><span>${h.problems.length} question${h.problems.length===1?"":"s"} · ${h.examples.length} example${h.examples.length===1?"":"s"}</span><span>${st.unique} attempted</span></div>${masteryBar(h)}<span class="badge subtle">${sourceLabel(h)}</span></article>`;
  }
  function render() {
    try {
      window.StudioMotion?.before();
      renderView();
      if (window.__bootTimer!=null){
        clearTimeout(window.__bootTimer);
        window.__bootTimer=null;
        window.removeEventListener("error",window.showBootRecovery);
        window.removeEventListener("unhandledrejection",window.showBootRecovery);
      }
    } catch (error) {
      studioFailure(error);
    }
  }
  function renderView() {
    libraryBars.clear();
    if(["library","mistakes","bookmarks","search","hub"].includes(state.route.page))window.Lab?.indexSignals?.();
    const r = state.route,
      active = r.page;
    if(window.Lab?.waitForChemistry(active,current(),render))return;
    if(calculusExam() && r.page!=="practice"){
      $("app").innerHTML='<main class="boot-shell"><h1>Closed-book final in progress</h1><p>Learning resources and results unlock when you finish.</p><p id="timer"></p><button class="primary" onclick="resume()">Resume exam</button> <button onclick="finish()">Finish & review</button></main>';
      tick();
      return;
    }
    let navs = [
      ["home", "⌂", "Dashboard"],
      ["learn", "▤", "Learn"],
      ["library", "◫", "Practice library"],
      ["builder", "⏱", "Study sessions"],
      ["mistakes", "↺", "Mistake review"],
      ["bookmarks", "☆", "Bookmarks"],
      ["reference", "ƒ", "Quick reference"],
      ["progress", "▥", "Progress & notes"],
      ["coverage", "◎", "Coverage & sources"],
      ["assignments", "▦", "Assignments"],
      ["skills", "◈", "Skills & Certifications"],
      ["orbitarium", "✦", "Orbitarium"],
    ];
    $("app").innerHTML =
      `<a class="skip" href="#content">Skip to content</a><div class="shell"><aside class="sidebar"><a class="brand" href="#" onclick="go('home');return false"><span class="logo" aria-hidden="true">🪐</span><span>Practice Studio<small>RPI · EXPLORE THE COSMOS</small></span></a><nav aria-label="Main navigation">${navs.filter(([p])=>!calculusExam() || !["reference","learn","coverage"].includes(p)).map(([p, i, t]) => `<button class="nav-item ${active === p || (p === "learn" && active === "hub") ? "active" : ""}" ${active === p ? 'aria-current="page"' : ""} onclick="go('${p}')"><span aria-hidden="true">${i}</span>${t}${p === "mistakes" && missedIds().length ? `<b>${missedIds().length}</b>` : ""}</button>`).join("")}</nav><div class="side-note"><strong>Guidance first, always.</strong><p>Your answer comes before the model solution. Choose how much help to reveal.</p></div><label class="theme-label" for="theme">Appearance</label><select id="theme" onchange="theme(this.value);render()">${["arcade","system", "light", "dark"].map((t) => `<option value="${t}" ${state.theme === t ? "selected" : ""}>${t==="arcade"?"Retro Arcade (Planetary)":t==="dark"?"Dark (Studio)":t[0].toUpperCase() + t.slice(1)}</option>`).join("")}</select><button onclick="openBackup()">Backup & restore</button><small id="storage-status">${esc(storageMessage || StudioStorage.status() || "Local save · not synced")}</small></aside><main id="content"><div class="topbar">${window.StudyConsistency?.pill() || ""}<span>PRACTICE STUDIO · ORBITARIUM EDITION</span><form class="search" onsubmit="event.preventDefault();searchQuery=this.elements.search.value;go('search')"><label class="sr-only" for="global-search">Search topics, equations and problems</label><input id="global-search" name="search" type="search" placeholder="Search topics, equations, problems…" value="${esc(searchQuery)}"><button aria-label="Search">↗</button></form></div>${pendingSessionStart ? `<section class="panel" role="region" aria-label="Replace active session"><h2>Replace the active session?</h2><p>Submitted attempts and saved drafts stay in your history. A running exam will be finished before starting the new session.</p><div class="actions"><button id="session-replace-confirm" onclick="confirmSessionStart()">Replace session</button><button onclick="cancelSessionStart()">Keep current session</button></div></section>` : ""}${storageMessage ? `<div class="alert">${esc(storageMessage)}</div>` : ""}${r.page === "notfound" ? '<div class="alert" role="status">This study link is unavailable. Choose a course below.</div>'+home() : r.page === "skills" ? SkillStudio.view() : r.page === "assignments" ? Orbitarium.assignmentsView() : r.page === "orbitarium" ? Orbitarium.view() : r.page === "home" ? home() : r.page === "learn" ? learn() : r.page === "hub" ? hubPage(r.id) : r.page === "library" ? library() : r.page === "practice" ? practice() : r.page === "builder" ? builder() : r.page === "summary" ? summary() : r.page === "mistakes" ? mistakePage() : r.page === "bookmarks" ? bookmarks() : r.page === "reference" ? reference() : ["progress", "settings"].includes(r.page) ? progress() : r.page === "coverage" ? coverage() : searchPage()}<footer><span>Independent learning aid · ${bank.length} practice problems · ${hubs.length} hubs</span><span>Progress stored in this browser. Export a backup in Progress.</span></footer></main></div>`;
    if(r.page==="builder" && $("session-mode")){
      const form=$("session-mode").form;
      for(const key of ["mode","difficulty","count","minutes"])$("session-"+key).value=state.builder[key];
      form.onchange=()=>{
        const topics=[...form.querySelectorAll("[name=session-topic]:checked")].map(el=>el.value);
        state.builder={topics,mode:$("session-mode").value,difficulty:$("session-difficulty").value,
          count:Number($("session-count").value),minutes:Number($("session-minutes").value)};
        persist();
      };
    }
    if (r.page === "practice"){
      const p=current();
      window.CalculusCheck?.mount?.(p.checkpoints?CalcSteps.read(p,draft().answer).step:p);
    }
    window.Arcade?.mount(state,active,current(),courses,persist);
    window.Lab?.mount(active,current(),{persist,choose,mode:isExam(),restricted:calculusExam(),render,minutes:state.session?.deadline});
    window.PhysicsFinals?.mount();
    tick();
    if (r.page === "orbitarium") Orbitarium.mount();
    if (r.page === "assignments") Orbitarium.assignmentMount();
    window.Flight?.mount(active,current(),{safeVisual,stem,feedback});
    if (window.StudioMotion) window.StudioRouter?.mounted?.(routeForState(), feedback);
  }
  function home() {
    let total = E.stats(state.attempts, problemIds),
      recent = state.visited.map(hub).filter(Boolean);
    return `${heading("A connected learning workspace", "Understand it. Work it through.", "Learn the idea, make an attempt, then ask for just the help you need.")}<section class="hero"><div><span class="eyebrow">YOUR NEXT STEP</span><h2>${state.session && !state.session.completed ? "Pick up where you left off." : "Start with one good question."}</h2><p>${state.session && !state.session.completed ? `${esc(state.session.mode)} · question ${state.session.index + 1} of ${state.session.ids.length}. Your place is saved.` : "Explore a learning hub or build a focused practice session from your courses."}</p><div class="actions"><button class="primary" onclick="resume()">Continue studying →</button><button onclick="go('learn')">Explore learning hubs</button></div></div><div class="hero-art" aria-hidden="true"><span>LEARN</span><i>↓</i><span>REASON</span><i>↓</i><span>REFLECT</span></div></section><div class="stat-grid"><div><b>${total.unique}</b><span>Distinct problems attempted</span></div><div><b>${total.correct}</b><span>Correct attempts · includes self-assessment</span></div><div><b>${missedIds().length}</b><span>Problems with missed attempts</span></div><div><b>${state.visited.length}</b><span>Recently viewed hubs · not mastery</span></div></div><div class="section-title"><h2>Your courses</h2><button class="text-link" onclick="go('coverage')">See coverage & gaps →</button></div><div class="course-grid">${courses.map((c, i) => `<button class="course-card" onclick="changeCourse('${c}',true);go('learn')"><span class="course-icon">${esc(window.StudioCourses?.catalog.get(c)?.icon||["ƒ′","↗","⌬"][i]||"◇")}</span><h3>${esc(c)}</h3><p>${esc(window.StudioCourses?.catalog.get(c)?.code||"")}</p><p>${hubs.filter((h) => h.course === c).length} hubs · ${bank.filter((p) => p.subject === c).length} questions</p><span>Open course →</span></button>`).join("")}</div>${recent.length ? `<h2>Recently viewed</h2><div class="topic-grid">${recent.slice(0, 3).map(card).join("")}</div>` : ""}<div class="notice"><strong>Practice and past exams.</strong><p>${courses.map(esc).join(' · ')}. Original practice is labeled separately from past papers. This is not a prediction of your next exam.</p></div>`;
  }
  function courseFilter(fn) {
    return `<label>Course<select onchange="changeCourse(this.value);${fn}"><option>All</option>${courses.map((c) => `<option ${state.filters.course === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>`;
  }
  function learn() {
    return `${heading("COURSE → UNIT → TOPIC", "Find the concept you need.", "Each hub connects explanations, examples, practice and review.")}<div class="filters">${courseFilter("refreshFilters()")}</div>${courses
      .filter(
        (c) => state.filters.course === "All" || state.filters.course === c,
      )
      .map(
        (c) =>
          `<section><h2>${c}</h2>${window.CalculusFinals?.panel(c)||""}${window.OrganicFinals?.panel(c)||""}<div class="topic-grid">${hubs
            .filter((h) => h.course === c)
            .map(card)
            .join("")}</div></section>`,
      )
      .join("")}`;
  }
  function hubPage(id) {
    let h = hub(id);
    if (!h)
      return `<p>Topic not found.</p><button onclick="go('learn')">Return to directory</button>`;
    return `<div class="breadcrumbs"><button onclick="go('learn')">Courses</button><span>/ ${esc(h.course)} / ${esc(h.unit)}</span></div>${heading(sourceLabel(h), h.title, h.overview)}<div class="actions no-print"><button class="primary" onclick="startTopic('${id}')">Practice this topic (${h.problems.length}) →</button><button onclick="browseTopic('${id}')">Browse by type</button>${state.session && !state.session.completed ? '<button onclick="resume()">Return to active question</button>' : ""}<button onclick="toggle('topicBookmarks','${id}')" aria-pressed="${state.topicBookmarks.includes(id)}">${state.topicBookmarks.includes(id) ? "★ Bookmarked" : "☆ Bookmark explanation"}</button><button onclick="window.print()">Print review sheet</button></div>${topicTypes(h)}<div class="hub-layout"><article><section class="panel"><h2>The quick rundown</h2><p>${stem(h.overview)}</p><h3>What you’ll learn</h3><ul>${h.objectives.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><details open><summary>Understand the reasoning</summary><p>${stem(h.detail)}</p></details><h3>Mathematical / conceptual reference</h3><div class="equation" data-formula="${esc(h.equation)}" tabindex="0">${stem(h.equation)}</div><p>${stem(h.variables)}</p><h4>Assumptions & limits</h4><p>${stem(h.assumptions)}</p><h4>Engineering / study connection</h4><p>${esc(h.application)}</p>${sourceInfo(h)}</section>${interactive(h)}<section class="panel"><h2>Worked examples</h2><p class="muted">Study the setup first. Each final walkthrough opens only when you ask.</p>${h.examples.map((id, i) => example(problem(id), i)).join("")}</section><section class="panel"><h2>Review & readiness</h2><h3>Common mistakes</h3><ul>${h.mistakes.map((s) => `<li>${esc(s)}</li>`).join("")}</ul><h3>Conceptual self-check</h3><p>Explain: ${esc(h.objectives[0].toLowerCase())}. What assumption would make your method stop applying?</p><h3>Readiness checklist</h3><p class="small muted">Your own check-in, not an automatic mastery rating.</p>${h.objectives.map((s, i) => `<label class="check"><input type="checkbox" ${(state.checks[id] || [])[i] ? "checked" : ""} onchange="state.checks['${id}']??=[];state.checks['${id}'][${i}]=this.checked;persist()">I can ${esc(s.toLowerCase())} without looking.</label>`).join("")}<div class="actions"><button class="primary" onclick="startTopic('${id}')">Test my understanding</button></div></section></article><aside><section class="panel"><h3>Build on what you know</h3>${h.prereqs.length ? h.prereqs.map((x) => `<button class="list-link" onclick="go('hub','${x}')">${esc(hub(x)?.title || x)} →</button>`).join("") : "<p>No earlier hub required. Basic algebra or careful reading is enough to start.</p>"}<h3>Connect what comes next</h3>${h.next.length ? h.next.map((x) => `<button class="list-link" onclick="go('hub','${x}')">${esc(hub(x).title)} →</button>`).join("") : "<p>Try mixed review to connect this topic with others.</p>"}</section><section class="panel"><h3>Vocabulary</h3>${h.terms
      .map((t) => {
        let [a, ...b] = t.split(":");
        return `<p><strong>${esc(a)}</strong><br>${esc(b.join(":"))}</p>`;
      })
      .join(
        "",
      )}</section><section class="panel"><label for="topic-note"><h3>Your notes</h3></label><textarea id="topic-note" rows="7" placeholder="A question, a connection, or a mistake to remember…" oninput="state.notes['${id}']=this.value;persist()">${esc(state.notes[id] || "")}</textarea><p class="small muted">Private to this browser. Included in your exported backup.</p></section></aside></div>`;
  }
  function example(p, i) {
    return `<article class="example"><span class="eyebrow">EXAMPLE ${i + 1} · ${esc(p.difficulty)}</span><h3>${esc(p.title)}${window.Lab?.variant(p)||""}</h3>${window.Lab?.signal?.(p)||""}<p>${p.calcForm?CalculusFinals.math(p.prompt):stem(p.prompt)}</p>${safeVisual(p)}<dl><dt>Given & required</dt><dd>${esc(p.objective||hub(p.hub).title)} · ${p.subject==="Physics I"?"Identify the system and axes. Track units"+(p.units?" in "+esc(p.units):"")+" throughout.":p.subject.startsWith("Organic")?"Identify the functional groups and follow bond and charge changes through workup.":"Identify the variable, domain and required form before simplifying."}</dd><dt>Assumptions</dt><dd>${esc(hub(p.hub).assumptions)}</dd><dt>Principle & symbolic setup</dt><dd>${stem(p.setup)}</dd></dl><button onclick="revealedExamples.has('${p.id}')?revealedExamples.delete('${p.id}'):revealedExamples.add('${p.id}');render()">${revealedExamples.has(p.id) ? "Hide walkthrough" : "Reveal worked solution"}</button>${revealedExamples.has(p.id) ? `<div class="solution"><h4>Calculation / reasoning and result</h4><p class="preline">${p.calcForm ? CalculusFinals.solution(p) : stem(p.solution)}</p><h4>Check & interpret</h4><p>${p.kind === "number" ? `Requested units: ${esc(p.units || "dimensionless")}. Compare signs, dimensional consistency and physical bounds with the setup. ${esc(checkNote(p))}` : "Check the definition and its conditions against each part of the prompt; a correct label should be supported by reasoning."}</p><h4>Common mistake to avoid</h4><p>${stem(hub(p.hub).mistakes[0])}</p></div>` : ""}<button class="text-link" onclick="openProblem('${p.id}')">Try this problem yourself →</button></article>`;
  }
  function checkNote(p) {
    if(p.courseCode)return p.calculate;
    if(p.calcForm)return p.rubric[0];
    if(p.sourceId) return "Compare your reasoning with the source explanation and check the units.";
    if (p.subject === "Organic Chemistry I"||p.tool==="chemistry")
      return "Check carbon count, formal charges, valence and the stated stereochemical requirements. Structure correctness and explanation quality are separate checks.";
    if (p.hub === "energy")
      return "Kinetic and Hookean spring energies must be nonnegative; work and potential differences can have either sign.";
    if (p.hub === "stereo")
      return "A percentage composition or enantiomeric excess must lie from 0 to 100%.";
    if (p.hub === "engineering")
      return "Mole fractions lie from 0 to 1; balances must conserve atoms and total mass.";
    return "A rate has output units divided by input units. Re-evaluate the original relation to check the result.";
  }
  function interactive(h) {
    if (!["energy", "circular", "engineering"].includes(h.id)) return "";
    let type = h.id;
    return `<section class="panel no-print"><span class="eyebrow">EXPLORE A RELATIONSHIP</span><h2>${type === "energy" ? "How deformation stores energy" : type === "circular" ? "Speed changes the inward requirement" : "A control volume over time"}</h2><p>${type === "energy" ? "Model: U = ½kx², Hookean spring, k = 200 N/m, |x| ≤ 0.30 m. No friction or plastic deformation." : type === "circular" ? "Model: ar = v²/r, uniform circular motion with r = 2 m, speed 0–10 m/s. No change in radius." : "Model: m(t) = m0 + (ṁin − ṁout)t. Initial mass 10 kg, inlet 5 kg/s, outlet 3 kg/s, no other mass transfer; t = 0–20 s. Educational inventory model."}</p><label for="model-input">${type === "energy" ? "Deformation x (m)" : type === "circular" ? "Speed v (m/s)" : "Time t (s)"}</label><input id="model-input" type="range" min="0" max="${type === "energy" ? ".3" : type === "circular" ? "10" : "20"}" step="${type === "energy" ? ".01" : ".5"}" value="0" oninput="updateModel('${type}',this.value)"><output id="model-result" for="model-input">${type === "engineering" ? "t = 0 s → inventory = 10 kg" : "Input = 0 → result = 0"}</output><div class="model-bar" aria-hidden="true"><span id="model-bar" style="width:${type === "engineering" ? "20" : "0"}%"></span></div><p class="small muted">Bar length shows the result relative to the largest result in the stated input range. This is a model exploration, not a graded problem.</p></section>`;
  }
  function updateModel(type, v) {
    v = Number(v);
    let y =
      type === "energy"
        ? 100 * v * v
        : type === "circular"
          ? (v * v) / 2
          : 10 + 2 * v;
    $("model-result").textContent =
      type === "energy"
        ? `x = ${v.toFixed(2)} m → U = ${y.toFixed(2)} J`
        : type === "circular"
          ? `v = ${v.toFixed(1)} m/s → ar = ${y.toFixed(2)} m/s²`
          : `t = ${v.toFixed(1)} s → m = ${y.toFixed(1)} kg`;
    $("model-bar").style.width = (100 * y) / (type === "energy" ? 9 : 50) + "%";
  }
  function changeCourse(course, reset=false) {
    if(reset || course!==state.filters.course) state.filters={...E.defaults().filters,course};
  }
  function resetLibrary() {
    state.filters=E.defaults().filters;
    refreshFilters();
  }
  function startTopic(id) {
    start(hub(id).problems,"Topic practice");
  }
  function browseTopic(id,type="All") {
    state.filters={...E.defaults().filters,course:hub(id).course,hub:id,type};
    go("library");
  }
  function topicTypes(h) {
    const groups=new Map();
    for(const id of h.problems){
      const p=problem(id);
      groups.set(p.type,(groups.get(p.type)||0)+1);
    }
    return `<section class="panel topic-types"><h3>Practice by question type</h3><div class="actions">${[...groups].sort(([a],[b])=>a.localeCompare(b)).map(([type,count])=>`<button onclick="browseTopic('${h.id}',this.dataset.type)" data-type="${esc(type)}">${esc(type)} · ${count}</button>`).join("")}</div></section>`;
  }
  function refreshFilters() {
    normalizeFilters();
    syncRoute(true);
    persist();
    render();
  }
  function setFilter(key,value) {
    const f=state.filters;
    f[key]=value;
    if(key==="hub" || key==="source"){
      if(key==="hub") f.source="All";
      f.query="";
      f.quick="All";
    }
    refreshFilters();
  }
  function matchesCourse(p,f) {
    return (f.course==="All" || p.subject===f.course) && (f.hub==="All" || p.hub===f.hub);
  }
  function browseFinals(){
    state.filters={...E.defaults().filters,course:"Calculus I",source:CalculusFinals.source};
    go("library");
  }
  function pool(f) {
    return bank.filter(p=>matchesCourse(p,f) && (f.source==="All" || (p.sourceGroup || p.paperName || (p.sourceId?"Back exams":"Studio"))===f.source));
  }
  function normalizeFilters() {
    const f=state.filters;
    if(f.hub!=="All" && (!hub(f.hub) || (f.course!=="All" && hub(f.hub).course!==f.course))) f.hub="All";
    if(f.type==="PHYS 1100 back exam"){ f.source="Back exams"; f.type="All"; }
    if(!pool(f).length)f.source="All";
    if(!["All","Unseen","Flagged","Needs Review","Unanswered","Incorrect","Uncertain"].includes(f.quick)) f.quick="All";
    const list=pool(f);
    if(!list.some(p=>p.difficulty===f.difficulty))f.difficulty="All";
    if(!list.some(p=>(f.difficulty==="All" || p.difficulty===f.difficulty) && p.type===f.type))f.type="All";
  }
  const courseCodes={"Calculus I":"MATH 1010","Calculus II":"MATH 1020","Organic Chemistry I":"CHEM 2250","Organic Chemistry II":"CHEM 2260","Physics I":"PHYS 1100"};
  const normalizeTerm=s=>s.toLowerCase().replace(/π/g,"pi").replace(/∫/g,"integral").replace(/√/g,"sqrt").replace(/(math|phys|chem)\s*(\d{4})/g,"$1$2").replace(/[–−]/g,"-");
  const searchIndex=new WeakMap();
  function matches(p,terms){
    if(!searchIndex.has(p))searchIndex.set(p,normalizeTerm([p.title,p.prompt,p.topic,p.subject,p.subtopic,p.keywords,p.courseCode,courseCodes[p.subject],p.id,p.type,hub(p.hub)?.title,p.sourceGroup].join(" ")));
    return terms.every(t=>searchIndex.get(p).includes(t));
  }
  function filtered() {
    const f=state.filters, terms=normalizeTerm(f.query.trim()).split(/\s+/);
    const due=f.quick==="Needs Review"?new Set(missedIds()):null;
    return pool(f).filter(p=>quickMatch(p,due) &&
      (f.difficulty==="All" || p.difficulty===f.difficulty) &&
      (f.type==="All" || p.type===f.type) &&
      matches(p,terms))
      .sort((a,b)=>a.subject.localeCompare(b.subject)||a.hub.localeCompare(b.hub)||a.type.localeCompare(b.type));
  }
  function startFiltered(){
    const query=document.getElementById("library-query");
    if(query)state.filters.query=query.value;
    const rows=filtered(), ids=(window.Lab?.mix(rows)||rows).map(p=>p.id);
    if(ids.length){if(window.Lab?.preview)Lab.preview(ids);else start(ids,"Filtered practice")}
    else refreshFilters();
  }
  const libraryBars=new Map();
  function problemRow(p) {
    if(!libraryBars.has(p.hub)){
      const h=hub(p.hub),m=E.mastery(state.attempts,h.problems);
      libraryBars.set(p.hub,`<div class="mastery"><label>Topic mastery · ${m.correct}/${m.total} <progress value="${m.correct}" max="${m.total||1}"></progress></label></div>`);
    }
    const coverage=libraryBars.get(p.hub);
    return `<article class="problem-row" style="--course:${window.Arcade?.color(p.subject)||'inherit'}"><div><div class="eyebrow">${esc(p.subject)} / ${esc(hub(p.hub).title)}</div><h3>${esc(p.title)}${window.Lab?.variant(p)||""}</h3>${window.Lab?.signal?.(p)||""}<p>${p.calcForm?CalculusFinals.math(p.prompt):stem(p.prompt)}</p>${state.theme==="arcade"&&state.route.page==="library"?coverage:""}<div class="tags"><span data-pips="${"◆".repeat(({Foundation:1,Core:2,Integration:3,Foundational:1,"Exam-Level":2,Challenge:3})[p.difficulty]||1)}">${esc(p.difficulty)}</span><span>${esc(p.type)}</span>${(p.paper||p.calcForm)?"<span>Final prep</span>":p.sourceId?"<span>Back exam</span>":""}<span>~${p.minutes} min</span>${state.crucial.includes(p.id) ? "<span>⚑ Crucial</span>" : ""}</div></div><button onclick="openProblem('${p.id}')">Practice →</button></article>`;
  }
  function library() {
    normalizeFilters();
    const f=state.filters,ps=filtered(),list=pool(f);
    const options=(key,values)=>["All",...new Set(values)].map(v=>`<option value="${esc(v)}" ${f[key]===v?"selected":""}>${esc(v)}</option>`).join("");
    const topics=hubs.filter(h=>f.course==="All" || h.course===f.course);
    return `${heading("PRACTICE LIBRARY","Practice with purpose.","Browse all questions together or narrow the list. Exam question types and difficulty levels are estimates.")}${calculusExam()?'<div class="session-strip"><span id="timer"></span><button class="primary" onclick="resume()">Resume closed-book final</button></div>':window.CalculusFinals?.panel(f.course)||""}${quickFilters()}
    <form class="filters" onsubmit="event.preventDefault();setFilter('query',this.elements.query.value)">
    ${courseFilter("refreshFilters()")}
    <label>Topic<select onchange="setFilter('hub',this.value)"><option value="All">All</option>${topics.map(h=>`<option value="${h.id}" ${f.hub===h.id?"selected":""}>${esc(h.title)}</option>`).join("")}</select></label>
    <label>Source<select onchange="setFilter('source',this.value)">${options("source",bank.filter(p=>matchesCourse(p,f)).map(p=>p.sourceGroup || p.paperName || (p.sourceId?"Back exams":"Studio")))}</select></label>
    <label>Difficulty<select onchange="setFilter('difficulty',this.value)">${options("difficulty",["Foundational","Exam-Level","Challenge"].filter(d=>list.some(p=>p.difficulty===d)))}</select></label>
    <label>Type<select onchange="setFilter('type',this.value)">${options("type",list.filter(p=>f.difficulty==="All"||p.difficulty===f.difficulty).map(p=>p.type).sort())}</select></label>
    <label>Contains<input id="library-query" name="query" value="${esc(f.query)}" type="search" oninput="state.filters.query=this.value;updateResults()"></label>
    <button>Apply search</button><button type="button" onclick="resetLibrary()">Clear filters</button></form>
    <div class="section-title"><p id="match-count" role="status">${ps.length} matching problems</p><button id="start-filtered" ${ps.length?"":"disabled"} class="primary" onclick="startFiltered()">Practice this set</button></div>
    ${["All","Physics I"].includes(f.course)&&window.PhysicsFinals?`<details class="paper-picker"><summary>Physics I · Full past papers and timed finals</summary>${PhysicsFinals.panel()}</details>`:""}
    ${window.OrganicFinals?.panel(f.course)||""}
    <div id="library-results">${results(ps)}</div>`;
  }
  function results(ps) {
    return ps.length ? ps.slice(0,100).map(problemRow).join("")+moreResults(ps,100) : empty("No matching problems.","Try a different search, status or filter.","Show all questions","resetLibrary()");
  }
  function moreResults(ps,n){
    return ps.length>n?`<button type="button" onclick="showMore(this,${n})">Show next ${Math.min(ps.length-n,100)} of ${ps.length} questions</button>`:"";
  }
  window.showMore=(el,n)=>{const ps=filtered();el.outerHTML=ps.slice(n,n+100).map(problemRow).join("")+moreResults(ps,n+100)};
  function updateResults(){
    const ps=filtered();
    $("match-count").textContent=ps.length+" matching problems";
    $("start-filtered").disabled=!ps.length;
    $("library-results").innerHTML=results(ps);
  }
  function empty(title, text, label, action) {
    return `<div class="empty panel"><h2>${title}</h2><p>${text}</p>${label ? `<button onclick="${action}">${label}</button>` : ""}</div>`;
  }
  function practice() {
    if (state.session?.completed) {
      const p = current();
      return `${heading("SAVED QUESTION", p.title, "Your completed session remains saved. Start a new practice attempt when you are ready.")}<section class="panel"><p>${p.calcForm?CalculusFinals.math(p.prompt):stem(p.prompt)}</p>${safeVisual(p)}<button class="primary" onclick="openProblem('${p.id}')">Start new practice</button><button onclick="go('summary')">Return to session results</button></section>`;
    }

    workChecks=[...(draft().organization||[])];
    if(current().sourceId && !current().q) return safeVisual(current());
    let p = current(),
      s = state.session,
      d =
        isExam() && s.responses[s.index]?.status === "submitted"
          ? s.responses[s.index]
          : draft(),
      checkpoint=p.checkpoints?CalcSteps.read(p,d.answer):null,
      h = hub(p.hub),
      attempted = state.attempts.some((a) => a.id === p.id) ||
        (p.kind==="pathway" && ReactionSteps.read(p,d.answer).rows.some((row,i)=>ReactionSteps.evaluate(p.path[i],row).status!=="invalid")),
      units = p.units;
    return `<div class="breadcrumbs"><button onclick="go('library')">Practice library</button><span>/ ${esc(p.subject)} / ${esc(h.title)}</span></div><div class="session-strip"><span>${esc(s?.mode || "Guided practice")} · ${s ? `${s.index + 1} / ${s.ids.length}` : "1 / 1"}</span><span id="timer" role="timer" aria-label="Time remaining"></span>${calculusExam()?"<span>Closed book</span>":'<button onclick="openQuickReference()">Quick reference / scratchpad</button>'}<button onclick="finish()">Finish & review</button><button onclick="go('library')">Save & leave <kbd>Esc</kbd></button></div><p class="shortcut-note">Outside text fields: <kbd>Enter</kbd> check / continue · <kbd>H</kbd> hint · <kbd>R</kbd> flag · <kbd>Esc</kbd> leave · 1–5 select choices when available</p><div class="practice-layout"><article class="panel question"><div class="question-top"><span class="badge">${esc(p.difficulty)} · ${esc(p.type)} · ~${p.minutes} min</span><button aria-pressed="${state.saved.includes(p.id)}" onclick="toggle('saved','${p.id}')">${state.saved.includes(p.id) ? "★ Saved" : "☆ Save"}</button></div><h1 id="main-heading" tabindex="-1">${esc(p.title)}</h1><p class="prompt">${p.calcForm?CalculusFinals.math(p.prompt):stem(p.prompt)}</p>${safeVisual(p)}<details><summary>Learning objective, prerequisites & source</summary><p><strong>Objective:</strong> ${stem(p.objective)}</p><p><strong>Prerequisites:</strong> ${esc(h.prereqs.map((x) => hub(x)?.title).join(", ") || "Basic algebra or careful reading")}</p><p><strong>Subtopic:</strong> ${esc(p.subtopic)}</p><p class="small">${esc(p.source)}</p></details>${p.kind==="pathway"?ReactionSteps.section(p,d.answer,isExam(),isExam()&&s.responses[s.index]?.status==="submitted"):(window.MoleculeStudio?.section(p, d, isExam() && s.responses[s.index]?.status === "submitted") || "" )+(window.MechanismStudio?.section(p, d, isExam() && s.responses[s.index]?.status === "submitted") || "")}<form onsubmit="checkAnswer(event)"><fieldset class="answer-fields" ${isExam() && s.responses[s.index]?.status === "submitted" ? "disabled" : ""}><label for="work">${p.calcForm ? "Show your work" : p.subject === "Physics I" ? "Organized working" : "Your reasoning / scratch work"}</label><textarea id="work" class="working" rows="4" placeholder="${p.calcForm ? "Write your steps here or record that you worked on paper." : "Given → assumptions → principle → symbolic setup → calculation → check"}" oninput="setDraft('work',this.value)">${esc(d.work)}</textarea>${p.calcForm?`<p class="small">${esc(p.rubric[0])} ${p.kind==="rubric"?"Compare your reasoning after submission.":"Your final answer is checked automatically."}</p>`:""}${p.subject === "Physics I" ? `<details class="workcheck"><summary>Physics organization check</summary>${["Define the system and given quantities with units", "Draw relevant forces / axes or a system boundary", "State the principle and symbolic equation", "Check dimensions, sign and physical reasonableness"].map((t, i) => `<label class="check"><input type="checkbox" ${workChecks[i] ? "checked" : ""} onchange="workChecks[${i}]=this.checked;setDraft('organization',workChecks.slice())">${t}</label>`).join("")}<button type="button" onclick="checkWork()">Check organization</button><p id="work-message" role="status">${esc(workMessage)}</p><p class="small muted">A checklist checks your organization, not the correctness of your derivation.</p></details>` : ""}${
      Array.isArray(p.options)
        ? `<div class="choice-options ${p.sourceId ? "exam-options" : ""}" role="group" aria-label="Answer choices">${p.options
            .slice(0, 5)
            .map(
              (o, i) =>
                `<button type="button" data-answer-option onclick="chooseOption(${i})" aria-pressed="${d.answer === String(o.value ?? o)}"><kbd>${i + 1}</kbd> ${stem(o.label ?? o)} ${p.sourceId ? PhysicsFinals.option(p,i) : ""}</button>`,
            )
            .join("")}</div>`
        : ""
    }${checkpoint?CalcSteps.panel(p,d.answer,isExam()):""}<div class="answer-grid" ${["pathway", "molecule", "mechanism"].includes(p.kind) ? "hidden" : ""}><div><label for="answer">${p.calcForm ? "Final answer" : p.kind === "rubric" ? "Your explanation / recall" : "Your answer"}</label>${p.kind === "rubric" ? `<textarea id="answer" rows="4" required oninput="setDraft('answer',this.value)" placeholder="${p.calcForm?"Use exact notation. Plain text such as x^2 is fine.":"Retrieve or reason first. You will assess against a rubric."}">${esc(d.answer)}</textarea>` : `<input id="answer" type="text" ${["pathway", "molecule", "mechanism"].includes(p.kind) ? "" : "required"} value="${esc(checkpoint?checkpoint.value:d.answer)}" ${checkpoint?'maxlength="500"':""} oninput="setDraft('answer',this.value)" placeholder="${checkpoint?(checkpoint.step.guide||"Enter a value or expression"):p.tool==="math"&&p.options?"Choose A–D or type your result":p.kind==="expression"?"Type a math expression":p.kind === "number" ? "Number, 1/3, or 2.5e-3" : "Your response"}">`}</div>${
      p.kind === "number" && units
        ? `<div><label for="answer-units">Units</label><input id="answer-units" list="unit-list" value="${esc(d.units ?? units)}" oninput="setDraft('units',this.value)"><datalist id="unit-list">${Object.keys(
            E.units,
          )
            .filter((u) => u && E.units[u].d === E.units[units]?.d)
            .map((u) => `<option value="${u}">`)
            .join("")}</datalist></div>`
        : ""
    }</div>${window.CalculusCheck?.help(p)||""}${p.kind === "number" ? `<p class="small muted">Tolerance: ${100 * (p.relTol ?? 0.005)}% relative or ${p.absTol ?? 1e-8} ${esc(units || "dimensionless")}, whichever is larger. Compatible units are converted.</p>` : ""}</fieldset><div class="actions"><button class="primary" type="submit" ${isExam() && s.responses[s.index]?.status === "submitted" ? "disabled" : ""}>${checkpoint&&!checkpoint.last?(isExam()?"Lock step":"Check step"):isExam() ? "Lock response" : p.kind === "rubric" ? "Submit for self-check" : "Check my answer"} <kbd>Enter</kbd> →</button><button type="button" onclick="previous()" ${!s || s.index === 0 ? "disabled" : ""}>Previous</button><button type="button" onclick="advance()">${s && s.index === s.ids.length - 1 ? "Finish session" : "Next question"}</button></div></form>${confidenceControls()}${feedback ? `<div class="feedback ${feedback.status}" role="status"><strong>${{ correct: "✓ Correct", incorrect: "↺ Review this", invalid: "Check your entry", self: "Self-assessment", submitted: "Response saved" }[feedback.status]}</strong><p>${esc(feedback.message)}</p>${!isExam() && p.kind!=="pathway" && !window.CalculusCheck?.enabled(p) && feedback.status !== "invalid" && lastAttempt !== null ? `<details ${p.kind === "rubric" ? "open" : ""}><summary>Self-assessment rubric</summary><ul>${p.rubric.map((t) => `<li>${esc(t)}</li>`).join("")}</ul><p class="small">Use this for open-ended work or a genuinely equivalent response. Self-assessed results are labeled in progress.</p><div class="actions"><button onclick="assess(true)">Meets the criteria</button><button onclick="assess(false)">Needs more practice</button></div></details>` : ""}</div>` : ""}<div class="question-bottom"><button onclick="toggle('crucial','${p.id}')" aria-pressed="${state.crucial.includes(p.id)}">${state.crucial.includes(p.id) ? "⚑ Crucial for review" : "⚑ Mark crucial"} <kbd>R</kbd></button><button class="text-link" ${isExam() ? "disabled" : ""} onclick="go('hub','${p.hub}')">Open learning hub →</button></div></article><aside><section class="panel help"><h2>${isExam() ? "Exam in progress" : "Help, on your terms."}</h2><p>${calculusExam() ? "Show each step. No formula sheet or hints. Responses lock until the exam ends." : isExam() ? "Worked-answer help and correctness feedback are locked until you finish. The scoped quick reference and scratchpad remain available." : "Each level stays separate. Nothing opens automatically."}</p>${[
      ["clarify", "Clarification", "What is being asked?"],
      ["hint", "Conceptual hint", "Find a direction"],
      ["formulaCue", "Relevant formula", "Recall the relationship"],
      ["setup", "Equation & setup", "Start the reasoning"],
      ["calculate", "Calculation guidance", "Work through the process"],
      [
        "solution",
        p.paper ? "Show answer key" : "Full worked solution",
        "Explicitly reveal the final answer",
      ],
    ]
      .map(
        ([k, t, sub], i) =>
          `<button class="help-button ${help === k ? "selected" : ""}" ${isExam() || (k === "solution" && !attempted) ? "disabled" : ""} onclick="ask('${k}')"><b>${String(i + 1).padStart(2, "0")} · ${t} ${k === "hint" ? "<kbd>H</kbd>" : ""}</b><span>${sub}</span></button>`,
      )
      .join(
        "",
      )}${!attempted && !isExam() ? '<p class="small muted">Submit your own attempt to unlock the full solution.</p>' : ""}${help ? `<div class="help-content ${help === "solution" ? "solution" : ""}" role="status"><h3>${help === "solution" ? (p.paper ? "Answer key" : "Worked solution") : "Guidance"}</h3><p class="preline">${p.calcForm && help==="solution" ? CalculusFinals.solution(p) : stem(help==="formulaCue"?h.equation:p[help])}</p>${help === "solution" ? (p.kind==="pathway"?ReactionSteps.solutions(p):window.MoleculeStudio?.solutions(p) || "") + (window.MechanismStudio?.solutions(p) || "") + (p.paper ? OrganicFinals.visual(p,true) : "") : ""}${help === "solution" ? `<p class="small">${esc(checkNote(p))}</p>` : ""}</div>` : ""}</section><section class="panel"><h3>Useful reminders</h3><p>${isExam() ? "Submit your own reasoning. You can revisit locked responses, but cannot edit them." : p.courseCode?"Keep a record of your reasoning and check all conditions.":stem(h.mistakes[0])}</p><button class="list-link" ${isExam() ? "disabled" : ""} onclick="go('reference')">Equations & unit converter →</button><p class="small muted">Responses, drafts and session position save locally. Leaving this page does not reveal or discard an answer.</p></section></aside></div>`;
  }
  function checkWork() {
    let n = Object.values(workChecks).filter(Boolean).length;
    workMessage =
      n === 4
        ? "All four organization steps marked. Now verify the physics and calculations."
        : `${n}/4 steps marked. Review the unchecked steps before trusting the result.`;
    $("work-message").textContent = workMessage;
  }
  function builder() {
    return `${heading("MIXED REVIEW & PRACTICE EXAMS", "Build a useful study session.", "Generated practice sessions draw from this library. They do not predict an upcoming exam.")}<form class="panel" onsubmit="buildSession(event)"><div class="filters"><label>Mode<select id="session-mode"><option value="Guided practice">Guided practice · immediate feedback</option><option value="Practice exam">Timed exam · results at the end</option></select></label><label>Difficulty<select id="session-difficulty"><option>All</option><option>Foundational</option><option>Exam-Level</option><option>Challenge</option></select></label><label>Question count<input id="session-count" type="number" min="1" max="100" value="10" required></label><label>Optional timer (minutes)<input id="session-minutes" type="number" min="0" max="240" value="0" required></label></div><p class="small muted">A guided countdown gives a reminder and lets you continue. A timed exam ends automatically. Mixed exams allow the scoped quick reference and scratchpad unless all questions are Calculus I final prep, default to 30 minutes when no duration is entered, lock submitted responses, and finish when time expires. Worked solutions stay hidden.</p><fieldset><legend>Select topics</legend><div class="actions"><button type="button" onclick="document.querySelectorAll('[name=session-topic]').forEach(x=>x.checked=true);this.form.onchange()">Select all</button><button type="button" onclick="document.querySelectorAll('[name=session-topic]').forEach(x=>x.checked=false);this.form.onchange()">Clear selection</button></div><div class="builder-grid">${courses
      .map(
        (c) =>
          `<div><h3>${c}</h3>${hubs
            .filter((h) => h.course === c)
            .map(
              (h) =>
                `<label class="check"><input type="checkbox" name="session-topic" value="${h.id}" ${state.builder.topics.includes(h.id) ? "checked" : ""}>${esc(h.title)} (${h.problems.length})</label>`,
            )
            .join("")}</div>`,
      )
      .join(
        "",
      )}</div></fieldset><div id="builder-status" role="status"></div><button class="primary">Start session →</button></form>`;
  }
  function buildSession(e) {
    e.preventDefault();
    let ids = [
      ...document.querySelectorAll("[name=session-topic]:checked"),
    ].map((el) => el.value);
    builderSelected = new Set(ids);
    let diff = $("session-difficulty").value,
      count = Number($("session-count").value),
      minutes = Number($("session-minutes").value);
    let ps = bank.filter(
      (p) => ids.includes(p.hub) && (diff === "All" || p.difficulty === diff),
    );
    if (!ids.length || !ps.length) {
      $("builder-status").textContent =
        "Select at least one topic with questions at this difficulty.";
      return;
    }
    if (count > ps.length) {
      $("builder-status").textContent =
        `Only ${ps.length} distinct questions match. Choose ${ps.length} or fewer, or add topics.`;
      return;
    }
    start(
      (window.Lab?.mix(shuffle(ps))||shuffle(ps))
        .slice(0, count)
        .map((p) => p.id),
      $("session-mode").value,
      minutes,
    );
  }
  let displayedRewardDay = "";
  function refreshStudyRewards() {
    if (!window.StudyConsistency) return;
    const pill = document.querySelector(".streak-pill"),
      card = document.querySelector(".consistency-card");
    if (pill) {
      const next=StudyConsistency.pill();
      const before=pill.textContent;
      pill.outerHTML=next;
      const updated=document.querySelector(".streak-pill");
      if(updated && updated.textContent!==before)updated.classList?.add("changed");
    }
    if (card) card.outerHTML = StudyConsistency.card();
    displayedRewardDay = StudyConsistency.localDay();
  }
  window.addEventListener("study:rewards", refreshStudyRewards);
  window.addEventListener("visibilitychange", refreshStudyRewards);
  function tick() {
    if (
      window.StudyConsistency &&
      displayedRewardDay !== StudyConsistency.localDay()
    )
      refreshStudyRewards();
    let el = $("timer"),
      s = state.session;
    if (
      s &&
      !s.completed &&
      s.mode === "Practice exam" &&
      s.deadline &&
      s.deadline <= Date.now()
    ) {
      finish();
      return;
    }
    if (!el || !s) return;
    if (!s.deadline) {
      el.textContent = "Untimed";
      return;
    }
    let left = Math.max(0, Math.ceil((s.deadline - Date.now()) / 1000));
    if(!left&&!s.completed&&!isExam())window.Lab?.reminder();
    el.textContent = left
      ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} remaining`
      : "Time elapsed · finish when ready";
  }
  setInterval(tick, 1000);
  function assessSession(index, correct) {
    const session = state.session,
      response = session?.responses[index];
    if (!session?.completed || response?.status !== "self") return;
    const attempt = [...state.attempts]
      .reverse()
      .find(
        (a) =>
          a.id === session.ids[index] && a.sessionStarted === session.started,
      );
    if (!attempt) return;
    response.status = attempt.status = correct ? "correct" : "incorrect";
    response.selfAssessed = attempt.selfAssessed = true;
    attempt.correct = correct;
    updateMissions(true);
    persist();
    render();
  }
  function chooseOption(index) {
    const option = current().options?.[index];
    if (option !== undefined) {
      setDraft("answer", String(option.value ?? option));
      if((current().sourceId || current().paper) && $("answer")){
        $("answer").value=String(option);
        document.querySelectorAll("[data-answer-option]").forEach((el,i)=>el.setAttribute("aria-pressed",String(i===index)));
        window.StudioMotion?.selection();
        return;
      }
      render();
      window.StudioMotion?.selection();
    }
  }
  function finalReview(p,r){
    if(state.session.completed && r.answer && p.checkpoints)return '<details><summary>Review my steps</summary><div class="compare"><section>'+stem(p.prompt)+CalcSteps.history(p,r.answer,false,true)+'<p class="preline">'+esc(r.work)+'</p></section><details><summary>Reveal worked solution</summary><p class="preline">'+stem(p.solution)+'</p></details></div></details>';
    if(state.session.completed && r.answer && p.kind==="pathway")return '<details><summary>Review my steps</summary><div class="compare"><section>'+ReactionSteps.saved(p,r.answer)+'</section><details><summary>Reveal worked solution</summary>'+stem(p.solution)+ReactionSteps.solutions(p)+'</details></div></details>';
    if(state.session.completed && r.answer && ["mechanism","molecule"].includes(p.kind)){
      const mine=p.kind==="mechanism"?MechanismStudio.savedAnswer(p,r.answer):MoleculeStudio.decode(r.answer).map(s=>MoleculeStudio.svg(s.smiles)).join("");
      return '<details><summary>Review my drawing</summary><div class="compare"><section>'+mine+'</section><details><summary>Reveal worked solution</summary>'+stem(p.solution)+MoleculeStudio.solutions(p)+MechanismStudio.solutions(p)+'</details></div></details>';
    }
    if(p.courseCode && state.session.completed && r.answer)
      return `<details><summary>Review my work</summary><div class="compare"><section><p>${stem(p.prompt)}</p>${safeVisual(p)}${(p.options||[]).map(o=>"<p>"+stem(o.label)+"</p>").join("")}<p class="preline">${esc(r.work)}</p><p>Your answer · ${esc(r.answer)}</p></section><details><summary>Reveal worked solution</summary><p class="preline">${stem(p.explanation)}</p></details></div></details>`;
    if(!state.session.completed||!r.answer)return "";
    if(!p.calcForm)return `<details><summary>Compare work</summary><div class="compare"><section><b>Your answer</b><p>${esc(r.answer)} ${esc(r.units||"")}</p><p class="preline">${esc(r.work||"")}</p></section><section><b>Worked solution</b><p>${stem(p.solution||p.explanation||p.calculate||"Review the original question and its solution.")}</p></section></div></details>`;
    return `<details><summary>Review my work</summary><div class="compare"><section><p>${p.calcForm?CalculusFinals.math(p.prompt):stem(p.prompt)}</p>${safeVisual(p)}<p class="preline">${esc(r.work)}</p><p>Your answer · ${esc(r.answer)}</p></section><details><summary>Reveal worked solution</summary><p>${CalculusFinals.solution(p)}</p></details></div></details>`;
  }
  function summary() {
    let s = state.session;
    if (!s)
      return empty(
        "No session yet.",
        "Build a practice session to see its results.",
        "Build session",
        "go('builder')",
      );
    let rows = s.ids.map((id, i) => ({
        p: problem(id),
        r: s.responses[i] || { status: "skipped", hints: [] },
      })),
      n = rows.filter((x) => x.r.status === "correct").length,
      missed = rows.filter((x) => x.r.status !== "correct");
    return `${heading("SESSION REFLECTION", "Notice what to practice next.", `${s.mode} · ${n} correct of ${rows.length}. Skipped and unassessed questions are not counted as correct.`)}<div class="actions"><button class="primary" ${!missed.length ? "disabled" : ""} onclick="retryMissed()">Retry missed / unfinished (${missed.length})</button><button onclick="go('builder')">Build another session</button><button onclick="printSession()">Print question set</button></div><div class="panel"><h2>Topics & learning objectives</h2>${[
      ...new Set(rows.map((x) => x.p.hub)),
    ]
      .map((id) => {
        let a = rows.filter((x) => x.p.hub === id);
        return `<div class="result-line"><div><strong>${esc(hub(id).title)}</strong><p>${a.filter((x) => x.r.status === "correct").length}/${a.length} correct · ${a.reduce((n, x) => n + (x.r.hints || []).length, 0)} help levels used</p></div><button onclick="go('hub','${id}')">Review explanation →</button></div>`;
      })
      .join(
        "",
      )}</div><h2>Question-by-question</h2>${rows.map(({ p, r }, index) => `<div class="result-line panel"><div><span class="badge">${{ correct: "✓ Correct", incorrect: "↺ Missed", self: "Self-check pending", skipped: "Not submitted" }[r.status]}${r.selfAssessed ? " · self-assessed" : ""}</span><h3>${esc(p.title)}</h3><p>Objective: ${esc(scopeObjectives[p.hub]?.objectives.find((o) => o.id === p.id)?.label || p.objective)}</p><p>Help: ${esc((r.hints || []).join(", ") || "none")}</p>${finalReview(p,r)}${r.status === "self" ? `<details><summary>Assess your reasoning</summary><p>Your response: ${esc(r.answer || "See your saved draft in Progress.")}</p><ul>${(p.rubric || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul><button onclick="assessSession(${index},true)">Meets the criteria</button><button onclick="assessSession(${index},false)">Needs more practice</button></details>` : ""}</div><button onclick="openProblem('${p.id}')">Retry</button></div>`).join("")}`;
  }
  async function printSession() {
    if(state.session?.ids.some(id=>problem(id)?.sourceId)){
      try{await PhysicsFinals.load();}catch{go("library");return;}
    }
    let s = state.session;
    if (!s) return;
    let section = document.createElement("section");
    section.id = "print-set";
    section.innerHTML = `<h1>${esc(s.mode)} — practice questions</h1><p>Practice Studio · Answers omitted.</p>${s.ids
      .map((id, i) => {
        let p = problem(id);
        return `<article><h2>${i + 1}. ${esc(p.title)}</h2><p>${p.calcForm?CalculusFinals.math(p.prompt):stem(p.prompt)}</p>${safeVisual(p)}${p.sourceId?p.options.map((letter,j)=>'<div class="exam-sheet">'+letter+' '+PhysicsFinals.option(p,j)+'</div>').join(""):p.courseCode?(p.options||[]).map(o=>'<p>'+stem(o.label)+'</p>').join(''):''}<p>Answer / working:</p><div style="height:120px;border-bottom:1px solid #aaa"></div></article>`;
      })
      .join("")}`;
    document.body.append(section);
    await Promise.allSettled([...section.querySelectorAll("img")].map(img=>img.decode()));
    document.body.classList.add("printing-set");
    window.print();
    document.body.classList.remove("printing-set");
    section.remove();
  }
  function mistakePage() {
    const within=p=>state.filters.course==="All"||p.subject===state.filters.course;
    const ids=missedIds().filter(id=>within(problem(id))),due=new Set(ids);
    const ms=misses().filter(m=>state.filters.course==="All"||m.h.course===state.filters.course);
    const topics=new Set(ms.map(m=>m.h.id));
    const targets=bank.filter(p=>topics.has(p.hub)).map(p=>p.id);
    return `${heading("MAKE THE HARD PART USEFUL", "Your mistake review.", "Needs Review includes missed answers and spaced checks after 1–30 days depending on assistance, confidence and retention. Clear a miss with two independent wins, including one at least 24 hours after the miss. Earlier attempts remain in Progress.")}<div class="actions"><button class="primary" ${!ids.length ? "disabled" : ""} onclick="start(shuffle(JSON.parse(this.dataset.ids)),'Mistake review')" data-ids='${esc(JSON.stringify(ids))}' aria-label="Retry missed problems (${ids.length})">Retry missed problems (${ids.length})</button><button ${!ms.length ? "disabled" : ""} onclick="start(shuffle(JSON.parse(this.dataset.ids)).slice(0,15),'Targeted concept quiz')" data-ids='${esc(JSON.stringify(targets))}' aria-label="Generate targeted quiz">Generate targeted quiz</button></div><div class="filters">${courseFilter("go('mistakes')")}</div>${quickFilters()}${bank
      .filter((p) => within(p) && (due.has(p.id)||state.lab?.skipped?.includes(p.id)) && quickMatch(p,due))
      .map(problemRow)
      .join(
        "",
      )}${ms.length ? ms.map((m) => `<section class="result-line panel"><div><span class="eyebrow">${m.h.course}</span><h2>${m.h.title}</h2><p>${m.wrong} missed attempts · ${m.correct} correct attempts</p></div><button onclick="go('hub','${m.h.id}')">Review concept</button></section>`).join("") : empty("A fresh mistake notebook.", "Missed answers appear here after practice. Pending rubric assessments are not counted as mistakes.", "Start practice", "go('library')")}`;
  }
  function bookmarks() {
    let ids = new Set(
      [...state.saved, ...state.crucial].filter((id) =>
        problemIds.includes(id),
      ),
    );
    return `${heading("YOUR REVIEW SHELF", "Keep important ideas close.", "Saved explanations, questions and crucial review problems.")}<h2>Explanations (${state.topicBookmarks.filter((id) => hub(id)).length})</h2><div class="topic-grid">${state.topicBookmarks.map(hub).filter(Boolean).map(card).join("") || '<p class="muted">Bookmark an explanation from any learning hub.</p>'}</div><h2>Problems (${ids.size})</h2>${quickFilters()}${
      ids.size
        ? bank
            .filter((p) => ids.has(p.id)&&quickMatch(p))
            .map(problemRow)
            .join("")
        : empty(
            "No saved problems yet.",
            "Use Save or Mark crucial while practicing.",
            "Browse practice",
            "go('library')",
          )
    }`;
  }
  let searchRows=[];
  window.moreSearch=(button,n)=>{
    button.outerHTML=searchChunk(n);
  };
  function searchChunk(n){
    return searchRows.slice(n,n+100).map(problemRow).join("")+(n+100<searchRows.length?`<button onclick="moreSearch(this,${n+100})">Show next ${Math.min(100,searchRows.length-n-100)} results</button>`:"");
  }
  function searchPage() {
    let q = searchQuery.toLowerCase().trim(),
      hs = q
        ? hubs.filter((h) =>
            normalizeTerm(q).split(/\s+/).every(t=>normalizeTerm([h.title,h.course,courseCodes[h.course],h.overview,h.detail,h.equation,...h.terms].join(" ")).includes(t)),
          )
        : [],
      ps = q
        ? bank.filter((p) =>
            matches(p,normalizeTerm(q).split(/\s+/)),
          )
        : [];
    searchRows=ps;return `${heading("GLOBAL SEARCH", q ? `Results for “${searchQuery}”` : "Search your study space.", `${hs.length} topics and ${ps.length} problems match.`)}<button onclick="searchQuery='';go('search')">Clear search</button>${hs.length ? `<h2>Topics, equations & concepts</h2><div class="topic-grid">${hs.map(card).join("")}</div>` : ""}${ps.length ? `<h2>Problems</h2>${searchChunk(0)}` : ""}${!hs.length && !ps.length ? empty(q ? "No matching results." : "Enter a topic or concept above.", q ? "Try “torque”, “pKa”, “flow”, or a phrase from a problem." : "Search covers explanations, equations, glossary terms and problem descriptions.", "", "") : ""}`;
  }
  let refQuery = state.referenceQuery;
  function reference() {
    let hs = hubs.filter((h) =>
      [h.title, h.equation, h.variables, ...h.terms]
        .join(" ")
        .toLowerCase()
        .includes(refQuery.toLowerCase()),
    );
    return `${heading("EQUATIONS · VOCABULARY · UNITS", "A reference with context.", "Every relation includes definitions and limits. Follow its topic link for examples.")}<div class="actions no-print"><button onclick="window.print()">Print reference sheet</button></div><section class="panel no-print"><h2>Unit conversion assistant</h2><form onsubmit="convertForm(event)"><div class="filters"><label>Value<input id="convert-value" value="${esc(state.converter.value)}" required></label><label>From<select id="convert-from">${Object.keys(
      E.units,
    )
      .filter(Boolean)
      .map((u) => `<option ${u === state.converter.from ? "selected" : ""}>${u}</option>`)
      .join("")}</select></label><label>To<select id="convert-to">${Object.keys(
      E.units,
    )
      .filter(Boolean)
      .map((u) => `<option ${u === state.converter.to ? "selected" : ""}>${u}</option>`)
      .join(
        "",
      )}</select></label><button class="primary">Convert</button></div></form><output id="conversion-result" role="status"></output><p class="small muted">Temperatures are absolute readings, not temperature differences. Gauge and absolute pressures cannot be distinguished by units alone; supply atmospheric pressure yourself. Units sharing a dimension can convert.</p></section><form class="filters no-print" onsubmit="event.preventDefault();refQuery=state.referenceQuery=this.elements.reference.value;persist();render()"><label>Find equation or definition<input name="reference" value="${esc(refQuery)}" placeholder="e.g. momentum, pKa, hardiness"></label><button>Search reference</button><button type="button" onclick="refQuery=state.referenceQuery='';persist();render()">Clear</button></form>${hs.length ? hs.map((h) => `<article class="panel"><h2>${esc(h.title)}</h2><div class="equation" data-formula="${esc(h.equation)}" tabindex="0">${stem(h.equation)}</div><p>${stem(h.variables)}</p><p><strong>Limits & conventions:</strong> ${stem(h.assumptions)}</p><details><summary>Glossary & common mistakes</summary>${h.terms.map((t) => `<p>${esc(t)}</p>`).join("")}<ul>${h.mistakes.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details><button class="text-link" onclick="go('hub','${h.id}')">Open examples and explanation →</button></article>`).join("") : empty("No reference matches.", "Try a broader concept or clear the filter.", "", "")}`;
  }
  function convertForm(e) {
    e.preventDefault();
    let v = E.numeric($("convert-value").value),
      a = $("convert-from").value,
      b = $("convert-to").value;
    state.converter={value:$("convert-value").value,from:a,to:b};
    persist();
    let r = Number.isFinite(v)
      ? E.convert(v, a, b)
      : { error: "Enter a finite number, fraction or scientific notation." };
    $("conversion-result").textContent =
      r.error || `${v} ${a} = ${Number(r.value.toPrecision(10))} ${b}`;
  }
  function progress() {
    const totals = E.stats(state.attempts, problemIds);
    return `${heading("ACTIVITY, NOT A MASTERY CLAIM", "Your progress & personal notes.", "Viewing, practicing and self-assessment are recorded separately. Repeated independent practice is stronger evidence than a single correct answer.")}
    <div class="stat-grid">
      <div><b>${totals.unique}</b><span>Distinct problems attempted</span></div>
      <div><b>${totals.attempts}</b><span>Total attempts</span></div>
      <div><b>${totals.correct}</b><span>Correct attempts, including self-assessment</span></div>
      <div><b>${totals.self}</b><span>Self-assessed attempts</span></div>
    </div><section class="panel"><h2>Keep a backup</h2><button class="primary" onclick="openBackup()">Full backup & restore</button><p>Data stays in this browser and is not synced to an account. Version 1 progress is migrated without changing its original storage key. Export regularly or before switching devices.</p><div class="actions"><button class="primary" onclick="exportData()">Export progress</button><button onclick="openBackup()">Import backup</button><input id="import-file" hidden type="file" accept="application/json" onchange="importData(this.files[0])">${rawRecovery ? "<button onclick=\"download(rawRecovery,'rpi-original-recovery.json')\">Export original recovery copy</button>" : ""}<button class="danger" onclick="resetProgress()">Reset progress…</button></div><p id="import-status" role="status"></p></section><section class="panel"><h2>Practice by topic</h2><div class="table-scroll"><table><thead><tr><th>Topic</th><th>Viewed recently</th><th>Distinct attempted</th><th>Correct / attempts</th><th>Self-assessed</th></tr></thead><tbody>${hubs
      .map((h) => {
        let st = E.stats(state.attempts, h.problems);
        return `<tr><th><button class="text-link" onclick="go('hub','${h.id}')">${h.title}</button></th><td>${state.visited.includes(h.id) ? "Yes" : "Not in recent list"}</td><td>${st.unique}/${h.problems.length}<progress class="topic-attempts" aria-label="${esc(h.title)} attempted" value="${st.unique}" max="${h.problems.length||1}"></progress></td><td>${st.correct}/${st.attempts}</td><td>${st.self}</td></tr>`;
      })
      .join(
        "",
      )}</tbody></table></div></section><section class="panel"><h2>Personal notes</h2>${
      Object.entries(state.notes)
        .filter(([id, n]) => n.trim() && hub(id))
        .map(
          ([id, n]) =>
            `<details><summary>${esc(hub(id).title)}</summary><p class="preline">${esc(n)}</p><button onclick="go('hub','${id}')">Edit in learning hub</button></details>`,
        )
        .join("") || "<p>No notes yet. Add them alongside a learning hub.</p>"
    }</section><section class="panel"><h2>Recent attempts</h2>${
      state.attempts
        .filter((a) => problemIds.includes(a.id))
        .slice(-30)
        .reverse()
        .map(
          (a) =>
            `<details><summary>${a.status === "self" ? "○ Pending self-check" : a.correct ? "✓ Correct" : "↺ Review"} · ${esc(problem(a.id).title)} · ${new Date(a.at).toLocaleDateString()}${a.selfAssessed ? " · self-assessed" : ""}</summary><p>Your answer: ${problem(a.id).checkpoints?CalcSteps.history(problem(a.id),a.answer,false,true):problem(a.id).kind==="pathway"?ReactionSteps.saved(problem(a.id),a.answer):problem(a.id).kind === "mechanism" ? window.MechanismStudio?.savedAnswer(problem(a.id), a.answer) || "Saved arrows" : problem(a.id).kind === "molecule" ? window.MoleculeStudio?.savedAnswer(a.answer) || "Saved molecule drawing" : esc(a.answer)} ${esc(a.units || "")}</p><p class="preline">${esc(a.work)}</p><button onclick="openProblem('${a.id}')">Retry problem</button></details>`,
        )
        .join("") || "<p>Your first attempt will start the history.</p>"
    }</section>`;
  }
  function download(text, name) {
    let url = URL.createObjectURL(
        new Blob([text], { type: "application/json" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exportData() {
    download(
      JSON.stringify({ version: 2, state }, null, 2),
      "rpi-practice-progress-v2.json",
    );
  }
  function importData() {
    openBackup();
  }
  function resetProgress() {
    if (
      !confirm(
        "Reset attempts, notes, bookmarks, drafts and sessions in this browser? Export a backup first if you may need them.",
      )
    )
      return;
    let oldTheme = state.theme;
    recoveryBlocked = false;
    storageMessage = "";
    state = E.defaults();
    window.Lab?.prepare(state);
    state.theme = oldTheme;
    state.route = { page: "progress" };
    persist();
    render();
  }
  function browseEngineeringSet(code,index){
    const match=bank.find(p=>p.courseCode===code && p.sourceTag?.endsWith(index===12?"Practice round 7":index===11?"Practice round 6":index===10?"Practice round 5":index===9?"Practice round 4":index===8?"Practice round 3":index===7?"Practice round 2":index===6?"University set":index===5?"Advanced calculus":index===4?"Advanced reactions":index===3?"Product and mechanism pairs":"Engineering set "+index));
    if(!match)return;
    changeCourse(match.subject,true);
    state.filters.source=match.sourceTag;
    go("library");
  }
  function coverage() {
    return `${heading("HONEST COVERAGE", "What is covered—and what is still missing.", "Explore course totals, original practice sets and past exam sources. Your instructor determines current exam coverage.")}<div class="stat-grid"><div><b>${hubs.length}</b><span>Learning hubs</span></div><div><b>${hubs.reduce((n, h) => n + h.examples.length, 0)}</b><span>Worked-example views · shared problem bank</span></div><div><b>${bank.length}</b><span>Practice questions across ${courses.length} courses</span></div><div><b>${bank.filter(p=>p.sourceTag?.includes("Engineering set ")).length}</b><span>Original engineering set questions</span></div></div><section class="panel"><h2>Curriculum map</h2><p>Select a course to browse its questions or a topic to open its learning hub.</p>
    <div class="actions">${courses.map(c=>`<button type="button" onclick="changeCourse('${esc(c)}',true);go('library')">${esc(c)} · ${bank.filter(p=>p.subject===c).length}</button>`).join("")}</div>
    <section class="panel"><h3>University practice sets</h3>
    <p>Original problems modeled on open courses and question banks. These are separate from past exams.</p>
    <div class="actions">${Object.entries(window.RoundFive?.courses||{}).map(([name,[code]])=>{
      const n=bank.filter(p=>p.courseCode===code&&p.sourceTag?.endsWith("Practice round 7")).length;
      if(!n)return "";
      return `<button type="button" onclick="browseEngineeringSet('${esc(code)}',12)">${esc(name)} · Practice round 7 · ${n}</button>`;
    }).join("")}</div>
    <div class="actions">${Object.entries(window.RoundFive?.courses||{}).map(([name,[code]])=>{
      const n=bank.filter(p=>p.courseCode===code&&p.sourceTag?.endsWith("Practice round 6")).length;
      if(!n)return "";
      return `<button type="button" onclick="browseEngineeringSet('${esc(code)}',11)">${esc(name)} · Practice round 6 · ${n}</button>`;
    }).join("")}</div>
    <div class="actions">${Object.entries(window.RoundFive?.courses||{}).map(([name,[code]])=>{
      const n=bank.filter(p=>p.courseCode===code&&p.sourceTag?.endsWith("Practice round 5")).length;
      return `<button type="button" onclick="browseEngineeringSet('${esc(code)}',10)">${esc(name)} · Practice round 5 · ${n}</button>`;
    }).join("")}</div>
    <details><summary>Round 5 source materials</summary><ul>${Object.values(window.RoundFive?.sources||{}).map(([name,url])=>`<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a></li>`).join("")}</ul></details>
    <div class="actions">${[...StudioCourses.catalog.values()].map(({name,code})=>{
      const count=bank.filter(p=>p.courseCode===code && p.sourceTag?.endsWith("Practice round 4")).length;
      return count?`<button type="button" onclick="browseEngineeringSet('${esc(code)}',9)">${esc(name)} · Practice round 4 · ${count}</button>`:"";
    }).join("")}</div>
    <details><summary>Round 4 source materials</summary>
    <p class="small">Original variations on university problem types. Open a reference to compare techniques and exam formats.</p>
    <ul>${[...new Set(bank.filter(p=>p.id.includes("-round4-")).map(p=>p.source.split(" — ").pop()))].map(item=>{
      const [label,url]=item.split(" · ");
      const topic=bank.find(p=>p.id.includes("-round4-")&&p.source.endsWith(item)).topic;
      return `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} · ${esc(topic)}</a></li>`;
    }).join("")}</ul></details>
    <div class="actions">${[...StudioCourses.catalog.values()].map(({name,code})=>{
      const count=bank.filter(p=>p.courseCode===code && p.sourceTag?.endsWith("Practice round 3")).length;
      return count?`<button type="button" onclick="browseEngineeringSet('${esc(code)}',8)">${esc(name)} · Practice round 3 · ${count}</button>`:"";
    }).join("")}</div>
    <div class="actions">${[...StudioCourses.catalog.values()].map(({name,code})=>{
      const count=bank.filter(p=>p.courseCode===code && p.sourceTag?.endsWith("Practice round 2")).length;
      return count?`<button type="button" onclick="browseEngineeringSet('${esc(code)}',7)">${esc(name)} · Practice round 2 · ${count}</button>`:"";
    }).join("")}</div>
    <div class="actions">${[...StudioCourses.catalog.values()].map(({name,code})=>{
      const count=bank.filter(p=>p.courseCode===code && p.sourceTag?.endsWith("University set")).length;
      return count?`<button type="button" onclick="browseEngineeringSet('${esc(code)}',6)">${esc(name)} · University set · ${count}</button>`:"";
    }).join("")}</div>
    <p class="small"><a href="https://tutorial.math.lamar.edu/Problems/CalcII/CalcII.aspx">Paul’s calculus practice</a> · <a href="https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/">MIT multivariable calculus</a> · <a href="https://ocw.mit.edu/courses/5-13-organic-chemistry-ii-fall-2003/pages/exams/">MIT organic chemistry exams</a> · <a href="https://openstax.org/books/organic-chemistry/pages/19-additional-problems">OpenStax carbonyl additions</a> · <a href="https://openstax.org/books/organic-chemistry/pages/23-additional-problems">OpenStax condensations</a></p></section>
    <div class="actions"><button type="button" onclick="browseEngineeringSet('CHEM 2260',3)">Organic Chemistry II · Product and mechanism pairs · 10</button><button type="button" onclick="browseEngineeringSet('CHEM 2260',4)">Organic Chemistry II · Advanced reactions · 50</button><button type="button" onclick="browseEngineeringSet('MATH 1020',5)">Calculus II · Advanced calculus · 50</button></div>
    ${[...StudioCourses.catalog.values()].map(({name,code})=>{
      const sets=bank.filter(p=>p.subject===name&&p.sourceTag?.includes("Engineering set "));
      return `<details><summary>${esc(code)} · ${sets.length} original engineering questions</summary><p>Written for the supplied topic outline. These sets use university exam formats and contain no copied past-exam questions.</p><div class="actions">${[...new Set(sets.map(p=>p.sourceTag))].map(tag=>`<button type="button" onclick="browseEngineeringSet('${esc(code)}',${tag.endsWith(' 1')?1:2})">${esc(tag)} · ${sets.filter(p=>p.sourceTag===tag).length}</button>`).join("")}</div></details>`;
    }).join("")}
    <div class="table-scroll"><table><thead><tr><th>Course / unit / topic</th><th>Practice</th><th>Examples</th><th>Support</th></tr></thead><tbody>${hubs.map((h) => `<tr><td><small>${h.course} · ${h.unit}</small><br><button class="text-link" onclick="go('hub','${h.id}')">${h.title}</button></td><td>${h.problems.length}</td><td>${h.examples.length}</td><td>${sourceLabel(h)}</td></tr>`).join("")}</tbody></table></div></section><section class="panel"><h2>Documented gaps & next authoring work</h2>${gaps.map((g) => `<article class="gap"><span class="badge">${g.status}</span><h3>${g.course} · ${g.area}</h3><p>${g.detail}</p></article>`).join("")}</section><section class="panel"><h2>Sources and review limits</h2>
    <p>Calculus II draws on the <a href="https://sis.rpi.edu/rss/bwckctlg.p_disp_course_detail?cat_term_in=202505&amp;crse_numb_in=1020&amp;subj_code_in=MATH">RPI course description</a>, <a href="https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/">MIT single-variable calculus</a>, <a href="https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/">MIT multivariable calculus</a> and OpenStax Calculus volumes 2 and 3.</p>
    <p>Organic Chemistry II uses the supplied CHEM 2260 outline. References include <a href="https://ocw.mit.edu/courses/5-13-organic-chemistry-ii-fall-2003/pages/exams/">MIT 5.13 exam formats</a>, <a href="https://chem.libretexts.org/Bookshelves/Organic_Chemistry">Chemistry LibreTexts</a> and <a href="https://www.masterorganicchemistry.com/">Master Organic Chemistry</a>.</p>${Object.values(
      Object.fromEntries(hubs.map((h) => [h.source, sources[h.source]])),
    )
      .map(
        (s) =>
          `<details><summary>${esc(s.title)}</summary>${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">Open source ↗</a>` : ""}<p>${esc(s.note)}</p></details>`,
      )
      .join(
        "",
      )}<p>This public package includes authored practice, references and exam questions. Your attempts and notes stay in this browser. Legacy problem IDs preserve supported backup records.</p><h3>Technical care</h3><p>Friction reduces mechanical energy, not total energy. R/S labels do not determine optical-rotation signs. Reaction rate and equilibrium favorability are different questions. Online supplements are learning resources, not evidence of your upcoming exam content.</p></section><section class="panel"><h2>Feature boundaries</h2><p>Numeric grading supports fractions, scientific notation, declared compatible units and displayed tolerances. Short concept labels use accepted synonyms. Open-ended and symbolic work uses a rubric; molecular drawing tasks compare chemical structures (including stereochemistry when marked), while explanations remain self-assessed. No general symbolic algebra is claimed. Study sessions sample a fixed authored library, not an unlimited question generator.</p><p>Self-assessed responses are marked as such. Data is local, with export/import. The app makes no mastery claim and does not forecast an actual exam.</p></section>`;
  }
  Object.assign(window, {
    browseEngineeringSet,
    practiceRedemption,
    setConfidence,
    openQuickReference,
    assessSession,
    chooseOption,
    $,
    isExam,
    quickMatch,
    quickFilters,
    masteryBar,
    updateMissions,
    persist,
    theme,
    go,
    normalizeScope,
    draft,
    setDraft,
    reactionAction,
    openMolecule,
    openMechanism,
    confirmSessionStart,
    cancelSessionStart,
    choose,
    start,
    openProblem,
    resume,
    advance,
    previous,
    finish,
    ask,
    toggle,
    checkAnswer,
    assess,
    misses,
    missedIds,
    retryMissed,
    shuffle,
    sourceLabel,
    sourceInfo,
    heading,
    card,
    render,
    home,
    courseFilter,
    learn,
    hubPage,
    example,
    checkNote,
    interactive,
    updateModel,
    filtered, browseFinals, changeCourse, setFilter, refreshFilters, resetLibrary, startFiltered, startTopic, browseTopic, updateResults,
    problemRow,
    library,
    empty,
    practice,
    checkWork,
    builder,
    buildSession,
    tick,
    summary,
    printSession,
    mistakePage,
    bookmarks,
    searchPage,
    reference,
    convertForm,
    progress,
    download,
    exportData,
    resetProgress,
    coverage,
    importData,
  });
  Object.defineProperties(window, {
    state: {
      configurable: true,
      get: () => state,
      set: (value) => (state = value),
    },
    help: {
      configurable: true,
      get: () => help,
      set: (value) => (help = value),
    },
    feedback: {
      configurable: true,
      get: () => feedback,
      set: (value) => (feedback = value),
    },
    workChecks: {
      configurable: true,
      get: () => workChecks,
      set: (value) => (workChecks = value),
    },
    revealedExamples: {
      configurable: true,
      get: () => revealedExamples,
      set: (value) => (revealedExamples = value),
    },
    searchQuery: {
      configurable: true,
      get: () => searchQuery,
      set: (value) => (searchQuery = value),
    },
    builderSelected: {
      configurable: true,
      get: () => builderSelected,
      set: (value) => (builderSelected = value),
    },
    refQuery: {
      configurable: true,
      get: () => refQuery,
      set: (value) => (refQuery = value),
    },
  });

  function isExam() {
    return state.session?.mode === "Practice exam" && !state.session.completed;
  }
  function quickMatch(p,due) {
    const q = state.filters.quick || "All";
    if(["Unanswered","Incorrect","Uncertain"].includes(q)){
      const last=state.attempts.findLast(a=>a.id===p.id);
      return q==="Unanswered"?!!(state.lab?.skipped?.includes(p.id)||last?.status==="self"||!last&&state.drafts[p.id]):q==="Incorrect"?last?.status==="incorrect":["Guessed","Unsure"].includes(last?.confidence);
    }
    return (
      q === "All" ||
      (q === "Unseen" && !state.lab?.skipped?.includes(p.id) && !state.drafts[p.id] && !state.attempts.some((a) => a.id === p.id)) ||
      (q === "Flagged" && state.crucial.includes(p.id)) ||
      (q === "Needs Review" && (due||new Set(missedIds())).has(p.id))
    );
  }
  function quickFilters() {
    return `${redemptionButton()}<div class="quick-filters" role="group" aria-label="Question status">${["All", "Unseen", "Flagged", "Needs Review", "Unanswered", "Incorrect", "Uncertain"].map((q) => `<button aria-pressed="${(state.filters.quick || "All") === q}" onclick="state.filters.quick='${q}';persist();render()">${q}</button>`).join("")}</div>`;
  }
  function masteryBar(h) {
    const m = E.mastery(state.attempts, h.problems);
    return `<div class="mastery"><label>${m.correct}/${m.total} latest answers correct <progress aria-label="${esc(h.title)} demonstrated coverage" max="${m.total || 1}" value="${m.correct}"></progress></label><small>Demonstrated coverage · ${m.self} self-assessed · not an exam prediction</small></div>`;
  }
  function updateMissions(completing = false) {
    if (!window.ReviewMissions || !window.Orbitarium) return;
    if (completing && state.session) Orbitarium.completeMissions(state.session);
    Orbitarium.syncMissions(ReviewMissions.generate(state.attempts, bank));
  }
  window.addEventListener("keydown", (event) => {
    if (
      event.defaultPrevented || event.isComposing || event.target?.isContentEditable ||
      !event.target?.closest ||
      event.repeat ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      document.querySelector("dialog[open]") ||
      event.target.closest(
        'input,textarea,select,button,a,summary,[contenteditable]',
      )
    )
      return;
    if (state.route.page !== "practice") return;
    const key = event.key.toLowerCase();
    if (key === "h" && !isExam()) {
      event.preventDefault();
      ask("hint");
    } else if (key === "r") {
      event.preventDefault();
      toggle("crucial", state.current);
    } else if (key === "escape") {
      event.preventDefault();
      go("library");
    } else if (key === "enter") {
      event.preventDefault();
      const response = state.session?.responses[state.session.index];
      if (response && response.status !== "skipped") advance();
      else checkAnswer(event);
    } else if (/^[1-5]$/.test(key)) {
      const options = [...document.querySelectorAll("[data-answer-option]")];
      if (options[Number(key) - 1]) {
        event.preventDefault();
        options[Number(key) - 1].click();
      }
    }
  });

  function safeVisual(p) {
    try {
      if(p.calcForm)return CalculusFinals.visual(p);
      if(p.paper) return OrganicFinals.visual(p);
      if(p.sourceId) return PhysicsFinals.visual(p);
      return visual(p);
    } catch (error) {
      console.warn("Diagram unavailable", p?.id);
      return '<p class="alert">This diagram could not load. The question and your work are still available.</p>';
    }
  }
  function routeForState() {
    const r = { ...state.route };
    if(["library","learn","mistakes"].includes(r.page)){delete r.course;delete r.id;}
    if(r.page==="library" && state.filters.hub!=="All")r.id=state.filters.hub;
    if (r.page === "hub") {
      r.course = StudioRouter.slug(hub(r.id)?.course);
      r.mode = "learn";
    } else if (r.page === "practice") {
      r.course = StudioRouter.slug(current()?.subject);
      r.mode = "practice";
      r.question = state.current;
    } else if (
      ["learn", "library", "mistakes"].includes(r.page) &&
      state.filters.course !== "All"
    ) {
      r.course = StudioRouter.slug(state.filters.course);
      r.mode =
        r.page === "library"
          ? "practice"
          : r.page === "mistakes"
            ? "review"
            : "learn";
    }
    if (r.page === "search") r.query = searchQuery;
    return r;
  }
  function syncRoute(replace = false) {
    const hash = StudioRouter.encode(routeForState());
    historyHash=hash;
    if (location.hash !== hash)
      history[replace ? "replaceState" : "pushState"](null, "", hash);
  }
  function readRoute() {
    const r = StudioRouter.decode(location.hash);
    if (!r) return;
    const question = r.question && bank.find((p) => p.id === r.question);
    if (
      (r.id && (!hub(r.id) || (r.course && hub(r.id).course!==StudioRouter.courses[r.course]))) ||
      (r.question && (!question||r.page!=="practice"||(r.id&&question.hub!==r.id))) ||
      (r.course &&
        question &&
        question.subject !== StudioRouter.courses[r.course])
    ) {
      state.route = { page: "notfound" };
      return;
    }
    state.route = r;
    if(r.page==="practice"&&!question){
      if(!state.session)state.route={page:"library"};
      else state.current=state.session.ids[state.session.index];
    }
    if (r.course) changeCourse(StudioRouter.courses[r.course]);
    else if(["library","learn","mistakes"].includes(r.page))changeCourse("All");
    if (r.page==="library" && r.course && !r.question && (r.id||"All")!==state.filters.hub)
      state.filters={...E.defaults().filters,course:state.filters.course,hub:r.id||"All"};
    if (r.query !== undefined) searchQuery = r.query;
    if (question) {
      if(!state.session || state.session.completed || state.session.ids.includes(question.id))
        state.current = question.id;
      if (
        state.session &&
        !state.session.completed &&
        state.session.ids.includes(question.id)
      )
        state.session.index = state.session.ids.indexOf(question.id);
      else if (state.session && !state.session.completed) {
        state.route = { page: "library" };
        storageMessage =
          "An active session is saved. Resume it or finish it before opening another question.";
      } else if (!state.session)
        state.session = {
          ids: [question.id],
          index: 0,
          responses: {},
          started: Date.now(),
          deadline: null,
          completed: false,
          mode: "Guided practice",
        };
    }
    help = "";
    feedback = null;
    lastAttempt = null;
    persist();
  }
  let historyHash;
  function onHistory(event){
    if(event?.type==="hashchange" && historyHash===location.hash)return;
    if(location.hash==="#content")return;
    historyHash=location.hash;
    workMessage="";
    if(!location.hash)state.route={page:"home"};
    readRoute();
    render();
    focusRoute();
  }
  window.addEventListener("hashchange",onHistory);
  window.addEventListener("popstate",onHistory);
  window.addEventListener("studio:storage", () => {
    const el = $("storage-status");
    if (el)
      el.textContent = StudioStorage.status() || "Local save · not synced";
  });

  normalizeScope();
  updateMissions();
  readRoute();
  syncRoute(true);
  render();
}
