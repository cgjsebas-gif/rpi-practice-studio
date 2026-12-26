const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const store = {},
  root = { innerHTML: "" },
  listeners = {};
const c = {
  console,
  URLSearchParams,
  Date,
  Math,
  Set,
  Map,
  JSON,
  Intl,
  CustomEvent: class {},
  Event: class {},
  confirm: () => true,
  setInterval: () => 0,
  setTimeout: () => 0,
  cancelAnimationFrame() {},
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  location: { hash: "" },
  history: {
    pushState(_, __, hash) {
      c.location.hash = hash;
    },
    replaceState(_, __, hash) {
      c.location.hash = hash;
    },
  },
  localStorage: {
    getItem: (k) => store[k] ?? null,
    setItem: (k, v) => (store[k] = v),
  },
  document: {
    documentElement: { dataset: {} },
    getElementById: (id) => (id === "app" ? root : null),
    querySelector: () => null,
  },
  addEventListener: (name, fn) => {
    (listeners[name] ??= []).push(fn);
  },
  dispatchEvent() {},
  scrollTo() {},
};
c.window = c;
vm.createContext(c);
for (const file of [
  "storage.js",
  "questions.js",
  "mechanism-questions.js",
  "content.js",
  "physics-index.js",
  "physics-finals.js",
  "organic-bank.js",
  "organic-finals.js",
  "calculus-finals.js",
  "course-registry.js","calc2.js","orgo2.js","semester-lab.js","stem.js",
  "scope.js",
  "openchemlib.js",
  "molecules.js",
  "mechanisms.js",
  "calculus-check.js",
  "engine.js",
  "diagrams.js",
  "orbit-core.js",
  "orbit-calendar.js",
  "review-missions.js",
  "orbitarium.js",
  "router.js",
  "backup.js",
  "app.js",
])
  vm.runInContext(fs.readFileSync(__dirname + "/" + file, "utf8"), c, {
    filename: file,
  });
assert(!root.innerHTML.includes("needs a moment"), "Boot succeeds");
c.start(["q0"], "Practice exam", 30);
c.setDraft("answer", "4");
c.checkAnswer({ preventDefault() {} });
const oldStarted = c.state.session.started;
c.start(["q1"], "Guided practice");
assert.equal(
  c.state.session.started,
  oldStarted,
  "Replacement waits for confirmation",
);
c.confirmSessionStart();
assert(
  c.state.attempts.some(
    (a) => a.id === "q0" && a.sessionStarted === oldStarted,
  ),
  "Replacing an exam preserves locked submission",
);
c.finish();
const completed = JSON.stringify(c.state.session);
c.location.hash = "#/course/calculus-1/practice?question=q1";
listeners.popstate.forEach((fn) => fn());
assert.equal(
  JSON.stringify(c.state.session),
  completed,
  "Back retains completed session",
);
c.location.hash = "#/summary";
listeners.popstate.forEach((fn) => fn());
assert.equal(
  JSON.stringify(c.state.session),
  completed,
  "Forward restores same summary",
);
c.location.hash = "#/course/calculus-1/practice?question=q26";
listeners.popstate.forEach((fn) => fn());
assert.equal(
  c.state.route.page,
  "notfound",
  "Archived question links are unavailable",
);
console.log(
  "PASS browser-controller boot, exam replacement, history preservation, archived deep links",
);
assert.equal(
  typeof c.assessSession,
  "function",
  "Completed rubric self-assessment exists",
);
c.start(["q0"], "Practice exam", 30);
c.setDraft("answer", "4");
c.checkAnswer({ preventDefault() {} });
c.finish();
c.state.session.responses[0].status = "self";
c.state.attempts[c.state.attempts.length - 1].status = "self";
c.assessSession(0, true);
assert.equal(c.state.session.responses[0].status, "correct");
assert.equal(c.state.session.responses[0].selfAssessed, true);
console.log("PASS completed rubric assessment updates diagnostics");
// Valid exam locks earn activity on the local submission date, before final scoring.
const RealDate = Date;
let clock = new RealDate(2027, 0, 1, 23, 59).getTime();
c.Date = class extends RealDate {
  constructor(...a) {
    super(...(a.length ? a : [clock]));
  }
  static now() {
    return clock;
  }
};
c.start(["q1", "q2", "q3", "q6", "q7"], "Practice exam", 30);
for (let i = 0; i < 5; i++) {
  c.state.session.index = i;
  c.choose(c.state.session.ids[i]);
  c.setDraft("answer", "123");
  c.checkAnswer({ preventDefault() {} });
}
assert.equal(
  c.StudyConsistency.snapshot().activityHistory["2027-01-01"]?.problemsSolved,
  5,
  "Locking valid exam entries credits their actual local day",
);
assert.equal(
  c.state.session.responses[0].status,
  "submitted",
  "No early correctness feedback",
);
clock = new RealDate(2027, 0, 2, 0, 1).getTime();
c.finish();
assert.equal(
  c.StudyConsistency.snapshot().activityHistory["2027-01-02"],
  undefined,
  "Finishing after midnight does not move or duplicate XP",
);
c.start(["q1", "q2", "q3", "q6", "q7"], "Practice exam", 30);
for (let i = 0; i < 5; i++) {
  c.state.session.index = i;
  c.choose(c.state.session.ids[i]);
  c.setDraft("answer", "garbage");
  c.checkAnswer({ preventDefault() {} });
}
c.finish();
assert.equal(
  c.StudyConsistency.snapshot().activityHistory["2027-01-02"],
  undefined,
  "Invalid numeric entries do not qualify",
);
const pill = { outerHTML: "" };
c.document.querySelector = (selector) =>
  selector === ".streak-pill" ? pill : null;
assert(
  listeners["study:rewards"]?.length,
  "Reward updates have a live widget listener",
);
listeners["study:rewards"].forEach((fn) => fn());
assert(
  pill.outerHTML.includes("Goal pending") || pill.outerHTML.includes("At risk"),
);
console.log(
  "PASS exam reward validity, local submission day and live reward widgets",
);
// Midnight and tab visibility refresh do not replace the study form or draft.
assert(listeners.visibilitychange?.length);
const draftBefore = JSON.stringify(c.state.drafts);
clock = new RealDate(2027, 0, 3, 0, 1).getTime();
listeners.visibilitychange.forEach((fn) => fn());
assert.equal(JSON.stringify(c.state.drafts), draftBefore);
assert(pill.outerHTML.includes("Start today"));
// Exercise the real reference controller through a small DOM boundary.
const drawerNodes = { button: {}, textarea: {} },
  drawerListeners = {};
let removed = false,
  shown = false,
  refocused = false;
const drawer = {
  innerHTML: "",
  setAttribute() {},
  querySelector: (s) => drawerNodes[s],
  addEventListener: (n, f) => (drawerListeners[n] = f),
  showModal() {
    shown = true;
  },
  close() {
    drawerListeners.close();
  },
  remove() {
    removed = true;
  },
};
c.document.createElement = () => drawer;
c.document.body = { append() {} };
c.document.activeElement = {
  focus() {
    refocused = true;
  },
};
c.start(["v4-1"], "Practice exam", 30);
c.setDraft("answer", "A");
c.checkAnswer({ preventDefault() {} });
c.setConfidence("Guessed");
assert.equal(c.state.session.responses[0].status, "submitted");
assert.equal(c.state.session.responses[0].confidence, "Guessed");
c.openQuickReference();
assert(shown);
assert(drawer.innerHTML.includes("Private scratchpad"));
assert(!drawer.innerHTML.includes("Correct choice:"));
drawerNodes.textarea.oninput({
  target: { value: "Check domain first; keep this reasoning." },
});
assert.equal(
  c.state.drafts["v4-1"].scratchpad,
  "Check domain first; keep this reasoning.",
);
assert.equal(c.state.session.responses[0].answer, "A");
drawer.close();
assert(removed && refocused);
c.finish();
assert(
  c.missedIds().includes("v4-1"),
  "A guessed correct exam answer stays review-worthy",
);
console.log(
  "PASS locked-exam confidence, reference controller, scratchpad and focus restoration",
);

c.finish();
c.start(["v5-chem-1"], "Practice exam", 30);
c.setDraft("answer", c.MoleculeStudio.encode([{ smiles: "C=C(Cl)CCC(C)C" }]));
c.checkAnswer({ preventDefault() {} });
assert.notEqual(
  c.state.session.responses[0]?.status,
  "submitted",
  "Partial structures cannot lock",
);
c.setDraft(
  "answer",
  c.MoleculeStudio.encode([
    { smiles: "C=C(Cl)CCC(C)C" },
    { smiles: "CC(Cl)(Cl)CCC(C)C" },
  ]),
);
c.checkAnswer({ preventDefault() {} });
assert.equal(c.state.session.responses[0].status, "submitted");
const locked = c.state.session.responses[0].answer;
c.setDraft("answer", "overwrite");
assert.equal(c.state.session.responses[0].answer, locked);
c.finish();
assert.equal(c.state.session.responses[0].status, "correct");
console.log(
  "PASS controller molecular partial validation, immutable exam submission and final grading",
);
c.start(["v6-mech-sn1"], "Practice exam", 30);
c.setDraft("answer", "not-json");
c.checkAnswer({ preventDefault() {} });
assert.notEqual(c.state.session.responses[0]?.status, "submitted");
const mechanismQ = vm.runInContext("bank.find(p=>p.id==='v6-mech-sn1')", c);
const mechanismRaw = c.MechanismStudio.encode({
  version: 1,
  steps: mechanismQ.mechanismSteps.map((s) => ({ arrows: s.expected })),
});
c.setDraft("answer", mechanismRaw);
c.checkAnswer({ preventDefault() {} });
assert.equal(c.state.session.responses[0].status, "submitted");
c.setDraft("answer", "overwrite");
assert.equal(c.state.session.responses[0].answer, mechanismRaw);
c.finish();
assert.equal(c.state.session.responses[0].status, "correct");
console.log(
  "PASS multi-step mechanism exam validation, locking and end-of-exam grading",
);

const physicsHubs=vm.runInContext('hubs.filter(h=>h.course==="Physics I")',c);
const membership=physicsHubs.flatMap(h=>h.problems);
assert.equal(membership.length,701);
assert.equal(new Set(membership).size,701);
c.changeCourse("Organic Chemistry I",true);
c.state.filters.type="Electron-flow drawing";
c.changeCourse("Physics I");
assert.equal(c.filtered().length,701);
for(const h of physicsHubs){
  c.state.filters.hub=h.id;
  assert.deepEqual([...c.filtered()].map(p=>p.id).sort(),[...h.problems].sort());
}
c.state.filters.hub="kinematics";
c.state.filters.type="Graph interpretation";
c.state.filters.source="Back exams";
c.state.filters.query="velocity";
assert(c.filtered().length>0 && c.filtered().every(p=>p.sourceId && p.hub==="kinematics" && p.type==="Graph interpretation"));
c.resetLibrary();
assert.equal(c.filtered().length,1163);

c.changeCourse("Organic Chemistry I",true);
const orgHubs=vm.runInContext('hubs.filter(h=>h.course==="Organic Chemistry I")',c);
const organic=[...c.filtered()];
const exam=organic.filter(p=>p.paper);
assert.equal(organic.length,276);
assert.equal(exam.length,166);
assert.equal(exam.filter(p=>p.kind==="choice").length,140);
assert.equal(new Set(organic.map(p=>p.id)).size,276);
assert.equal(orgHubs.flatMap(h=>h.problems).length,276);
const engine=vm.runInContext("StudyEngine",c);
for (const h of orgHubs) {
  c.changeCourse("Organic Chemistry I",true);
  c.state.filters.hub=h.id;
  const byHub=[...c.filtered()];
  assert.deepEqual(byHub.map(p=>p.id).sort(),[...h.problems].sort());
  assert(h.examples.every(id=>h.problems.includes(id)));
  assert(byHub.some(p=>p.paper));
  console.log(h.id,byHub.length,byHub.filter(p=>p.paper).length);
  for(const p of byHub.filter(p=>p.paper)){
    Object.assign(c.state.filters,{type:p.type,difficulty:p.difficulty,source:p.paperName,query:p.subtopic});
    assert(c.filtered().some(q=>q.id===p.id),p.id);
    assert(p.scan.startsWith("UklG"));
    for (const a of p.options||[]) assert.equal(engine.grade(p,a).status,p.answer.includes(a)?"correct":"incorrect");
  }
}
assert.equal(exam.filter(p=>p.paper==="orf").sort((a,b)=>a.id.localeCompare(b.id,"en",{numeric:true})).map(p=>p.answer.join("")).join(""),"BCDADACBCCBDDADBBCBCDCACABABBC");
c.changeCourse("Organic Chemistry I",true);
Object.assign(c.state.filters,{query:"aldol",source:"ACS Practice Test",hub:"carbonyls"});
assert.equal(c.filtered()[0].id,"org-acs-32");
console.log("PASS organic finals hub coverage, filtering and keyed choices");
c.changeCourse("Calculus I",true);
const calcHubs=vm.runInContext('hubs.filter(h=>h.course==="Calculus I")',c);
const calc=[...c.filtered()];
assert.equal(calc.length,155);
assert.deepEqual(calc.map(p=>p.id).sort(),Array.from(calcHubs.flatMap(h=>h.problems)).sort());
c.browseFinals();
const finals=[...c.filtered()];
assert.equal(finals.length,75);
assert.equal(new Set(finals.map(p=>p.id)).size,75);
for(const h of calcHubs){
  c.state.filters.hub=h.id;
  assert.deepEqual([...c.filtered()].map(p=>p.id).sort(),finals.filter(p=>p.hub===h.id).map(p=>p.id).sort());
}
for(const form of ["A","B","C"]){
  const paper=finals.filter(p=>p.calcForm===form);
  assert.equal(paper.length,25);
  assert.equal(paper.filter(p=>["derivatives","integration","ftc"].includes(p.hub)).length,17);
  assert.equal(paper.filter(p=>c.CalculusFinals.visual(p).includes("<svg")).length,2);
  for(const p of paper){
    assert(!/related rates|implicit differentiation|riemann|volume|washer|shell|average value|optimiz|limit definition/i.test(p.prompt));
    assert(p.solution && p.setup && p.hint && p.clarify && p.calculate);
    if(p.kind==="number"){
      assert.equal(engine.grade(p,p.value,"").status,"correct");
      assert.equal(engine.grade(p,p.value+1,"").status,"incorrect");
    }
    if(p.hub==="lhopital") assert(c.CalculusFinals.solution(p).includes("<small>L’H</small>"));
  }
}
c.state.drafts["cf-A-1"]={answer:"prior answer",work:"old scratch"};
c.CalculusFinals.run({elements:{formId:{value:"0"},pace:{value:"timed"}}});
const timed=c.state.session;
assert.equal(timed.ids.length,25);
assert(Math.abs(timed.deadline-timed.started-7200000)<100);
assert(!root.innerHTML.includes("prior answer")&&!root.innerHTML.includes("Quick reference"));
c.setDraft("answer","test");
c.checkAnswer({preventDefault(){}});
assert.notEqual(timed.responses[0]?.status,"submitted");
c.setDraft("work","unit circle");
c.checkAnswer({preventDefault(){}});
assert.equal(timed.responses[0].status,"submitted");
c.setDraft("answer","changed");
assert.equal(timed.responses[0].answer,"test");
c.go("reference");
assert(root.innerHTML.includes("Closed-book final in progress"));
c.resume();
c.advance();
c.setDraft("answer","3");
c.setDraft("work","x²=9 and x>1");
c.checkAnswer({preventDefault(){}});
assert(!root.innerHTML.includes("Reveal worked solution"));
c.finish();
assert.equal(timed.responses[1].status,"correct");
assert.equal(timed.responses[0].status,"self");
assert(root.innerHTML.includes("Reveal worked solution"));
assert.equal(c.state.drafts["cf-A-1"].answer,"prior answer");
console.log("PASS Calculus final forms, graph coverage, filtering, draft isolation, timer, work and closed-book review");
c.start(["cf-A-17"],"Guided practice");
assert(root.innerHTML.includes("Automatic math check"));
c.setDraft("answer","atan(x/2)/2");
c.checkAnswer({preventDefault(){}});
assert.equal(c.feedback.status,"incorrect");
assert(root.innerHTML.includes("arbitrary constant"));
c.setDraft("answer","C+arctan(x/2)/2");
c.checkAnswer({preventDefault(){}});
assert.equal(c.feedback.status,"correct");
assert(!root.innerHTML.includes("Self-assessment rubric"));
c.finish();
c.start(["cf-C-10"],"Practice exam",120);
c.setDraft("work","chain rule");
c.setDraft("answer","-3cos(2x-1)sin(4x-2)");
c.checkAnswer({preventDefault(){}});
assert.equal(c.state.session.responses[0].status,"submitted");
assert(!root.innerHTML.includes("matches the mathematical result"));
c.finish();
assert.equal(c.state.session.responses[0].status,"correct");
console.log("PASS expression feedback and deferred equivalent-answer grading");

const newBank=vm.runInContext('bank.filter(p=>p.courseCode && p.kind==="choice")',c);
assert.equal(newBank.length,20);
const key22={"MATH 1020":"BDCABDCADB","CHEM 2260":"CADBACBDAB"};
for(const [code,key] of Object.entries(key22)){
 const rows=newBank.filter(p=>p.courseCode===code);
 assert.equal(rows.length,10);
 assert.equal(rows.map(p=>p.answer[0]).join(""),key);
 assert.equal(new Set(rows.map(p=>p.hub)).size,10);
 for(const p of rows){
  const slug=c.StudioRouter.slug(p.subject);
  assert.equal(c.StudioRouter.decode("#/course/"+slug+"/practice").page,"library");
  c.changeCourse(p.subject,true);
  c.state.filters.hub=p.hub;
  assert(c.filtered().some(q=>q.id===p.id));
  c.go("hub",p.hub);
  assert(root.innerHTML.includes(p.title));
  c.start([p.id],"Guided practice");
  assert(!root.innerHTML.includes("Trap —"));
  for(const o of p.options)assert.equal(engine.grade(p,o.value).status,p.answer.includes(o.value)?"correct":"incorrect");
  assert.equal(engine.grade(p,"Z").status,"invalid");
  assert.equal((root.innerHTML.match(/data-answer-option/g)||[]).length,4);
  c.chooseOption((p.answer[0].charCodeAt(0)-64)%4);
  c.checkAnswer({preventDefault(){}});
  assert.equal(c.state.session.responses[0].status,"incorrect");
  assert(c.ReviewMissions.generate(c.state.attempts,rows).some(m=>m.questionIds.includes(p.id)));
  c.ask("solution");
  assert(root.innerHTML.includes("Trap —"));
  c.finish();
  for(const s of [p.prompt,p.solution,p.setup,...p.options.map(o=>o.label)])assert(!c.StudioStem.render(s).includes("\\"),s);
 }
}
c.start([newBank[0].id],"Guided practice");
const activeId=c.state.current;
c.location.hash="#/course/calculus-1/practice?question=q0";
listeners.popstate[0]();
assert.equal(c.state.current,activeId);
assert.equal(c.state.route.page,"library");
c.resume();
for(const key of ["1","4","Enter"," ","h","r","Escape"]){
 for(const editable of [true,false])
  listeners.keydown[0]({key,target:{isContentEditable:editable,closest:()=>!editable},preventDefault(){throw Error("hijacked "+key)}});
}
assert.equal(listeners.keydown.length,1);
assert.equal(listeners.hashchange.length,1);
assert.equal(listeners.popstate.length,1);
console.log("PASS 20 starter questions, 80 options, linked hubs, review missions, route guards and shortcuts");
const labRows=vm.runInContext('bank.filter(p=>p.courseCode && p.kind!=="choice")',c);
assert.equal(labRows.length,11);
const inputs=["pi/4-1/2","pi/2-1","-1,2,1,-1","pi","pi/2","divergent; limit comparison","conditional","3; (-1,5]","29/48,1/384","1/2","x^3*(ln(x)/3-1/9)+C","cos(x)^5/5-cos(x)^3/3+C","ln(x^2+4)+1.5atan(x/2)+C"];
for(const p of [...newBank.filter(p=>p.tool==="math"),...labRows]){
 const raw=p.products?c.MoleculeStudio.encode(p.products.map(({smiles})=>({smiles}))):p.mechanismSteps?c.MechanismStudio.encode({version:1,steps:p.mechanismSteps.map(s=>({arrows:s.expected}))}):inputs.shift();
 const result=engine.grade(p,raw);
 assert.equal(result.status,"correct",p.id+" "+raw+" "+JSON.stringify(result));
 assert.notEqual(engine.grade(p,"").status,"correct");
 assert.notEqual(engine.grade(p,p.products?c.MoleculeStudio.encode([{smiles:"CC"}]):"42").status,"correct");
}
assert.equal(inputs.length,0);
console.log("PASS typed Calculus II, product and mechanism grading");
