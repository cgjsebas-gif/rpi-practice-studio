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
  "course-registry.js","calc2-batch1.js","calc2-batch2.js","calc2.js","orgo2-batch3.js","orgo2-batch4.js","orgo2.js","semester-lab.js","advanced-orgo.js","reaction-steps.js","advanced-calc.js","stem.js",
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
  c.state.session.calcDrafts["v4-1"].scratchpad,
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
assert.equal(c.filtered().length,1373);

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

const newBank=vm.runInContext('bank.filter(p=>p.courseCode && !p.id.includes("-advanced-") && p.kind==="choice")',c);
assert.equal(newBank.length,120);
const key22={"MATH 1020":"BDCABDCADB","CHEM 2260":"CADBACBDAB"};
for(const [code,key] of Object.entries(key22)){
 const rows=newBank.filter(p=>p.courseCode===code);
 assert.equal(rows.length,60);
 assert.equal(rows.filter(p=>p.id.endsWith("-01")).map(p=>p.answer[0]).join(""),key);
 assert.equal(new Set(rows.map(p=>p.hub)).size,code==="MATH 1020"?12:10);
 for(const p of rows){
  const slug=c.StudioRouter.slug(p.subject);
  assert.equal(c.StudioRouter.decode("#/course/"+slug+"/practice").page,"library");
  c.changeCourse(p.subject,true);
  c.state.filters.hub=p.hub;
  assert(c.filtered().some(q=>q.id===p.id));
  c.go("hub",p.hub);
  assert(vm.runInContext("hubs",c).find(h=>h.id===p.hub).problems.includes(p.id));
  if(p.id.endsWith("-01"))assert(root.innerHTML.includes(p.title));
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
console.log("PASS 120 questions, 480 options, linked hubs, review missions, route guards and shortcuts");
const labRows=vm.runInContext('bank.filter(p=>p.courseCode && !p.id.includes("-advanced-") && p.kind!=="choice")',c);
assert.equal(labRows.length,21);
const inputs=["pi/4-1/2","pi/2-1","-1,2,1,-1","pi","pi/2","divergent; limit comparison","conditional","3; (-1,5]","29/48,1/384","1/2","x^3*(ln(x)/3-1/9)+C","cos(x)^5/5-cos(x)^3/3+C","ln(x^2+4)+1.5atan(x/2)+C"];
for(const p of [...newBank.filter(p=>p.tool==="math" && p.id.endsWith("-01")),...labRows]){
 const raw=p.products?c.MoleculeStudio.encode(p.products.map(({smiles})=>({smiles}))):p.mechanismSteps?c.MechanismStudio.encode({version:1,steps:p.mechanismSteps.map(s=>({arrows:s.expected}))}):inputs.shift();
 const result=engine.grade(p,raw);
 assert.equal(result.status,"correct",p.id+" "+raw+" "+JSON.stringify(result));
 assert.notEqual(engine.grade(p,"").status,"correct");
 assert.notEqual(engine.grade(p,p.products?c.MoleculeStudio.encode([{smiles:"CC"}]):"42").status,"correct");
}
assert.equal(inputs.length,0);
console.log("PASS typed Calculus II, product and mechanism grading");
const batch=newBank.filter(p=>p.id.includes('-set-'));
assert.equal(batch.length,25);
for(const [hub,key] of Object.entries({parts:"BDACB",trig:"CADBC",improper:"ADBCD",polar:"BCADB",comparison:"CADBC"})){
 const group=batch.filter(p=>p.hub==="calculus-2-"+hub);
 assert.equal(group.map(p=>p.answer[0]).join(""),key);
 assert.equal(group.map(p=>p.difficulty).join("/"),"Foundational/Exam-Level/Exam-Level/Exam-Level/Challenge");
 for(const p of group){
  assert(p.commonTrap&&p.hint&&p.setup&&p.calculate&&p.sourceTag.includes("Original practice"));
  c.changeCourse(p.subject,true);
  Object.assign(c.state.filters,{hub:p.hub,difficulty:p.difficulty,source:p.sourceGroup});
  assert(c.filtered().some(q=>q.id===p.id));
 }
}
// Midpoint quadrature of the original integrands, independent of the printed primitives.
const {sin,cos,exp,sqrt,PI,log,asin}=Math;
function integrate(f,a=0,b=1){
 const n=100000,dx=(b-a)/n;
 let total=0;
 for(let i=0;i<n;i++)total+=f(a+(i+.5)*dx);
 return total*dx;
}
const numerical={
 parts:[integrate(x=>x*log(x),1,Math.E),integrate(x=>x*x*exp(-2*x)),integrate(x=>exp(x)*sin(x),0,PI),integrate(asin),integrate(x=>x**3*log(1+x*x)/(1+x*x),0,sqrt(Math.E-1))],
 trig:[integrate(x=>sin(x)**2*cos(x)**3,0,PI/2),integrate(x=>(9-x*x)**(-1.5),0,1.5),integrate(x=>(sin(x)*cos(x))**2,0,PI/2),integrate(x=>(3*x-1)/(x-1)**2,2,3),integrate(x=>(3*x*x+2*x+3)/((x+1)**2*(x*x+1)))],
 improper:[,,null,integrate(y=>PI*((1+sqrt(y))**2-(1+y)**2))],
 polar:[,3+log(4),integrate(t=>Math.hypot(6*t,6*t*t)),integrate(t=>4.5*cos(2*t)**2,-PI/4,PI/4),integrate(t=>2*Math.min(sin(t),cos(t))**2,0,PI/2)],
 comparison:[5/(sqrt(1+5/1e10)+1),Array.from({length:60},(_,i)=>3*(-.4)**(i+1)).reduce((a,b)=>a+b),1.5*(1+.5)]
};
for(const p of batch.filter(p=>p.mathKey)){
 const [,hub,n]=p.id.match(/calculus-2-(.+)-set-(\d+)/);
 const value=numerical[hub][n-1];
 assert.equal(engine.grade(p,String(value)).status,"correct",p.id);
 assert.equal(engine.grade(p,String(value+1)).status,"incorrect",p.id);
}
assert(Math.abs(integrate(y=>10*y*(4-y),0,4)-320/3)<1e-6);
assert(Math.abs(integrate(y=>50*(4-y)*(2+y),0,4)-4000/3)<1e-6);
console.log("PASS Batch 1 filters, distribution, keys and numerical checks");

// Batch 2: independent fixtures, endpoint inclusions and alternative inputs.
const set2=newBank.filter(p=>p.id.includes("-study-"));
assert.equal(set2.length,25);
for(const [key,letters] of Object.entries({alternating:"ACBDB",power:"CADBD",taylor:"ACBDB",vectors:"CADBC",partials:"ADBCD"})){
 const rows=set2.filter(p=>p.hub==="calculus-2-"+key);
 assert.equal(rows.map(p=>p.answer[0]).join(""),letters);
 assert.equal(rows.map(p=>p.difficulty).join("/"),"Foundational/Exam-Level/Exam-Level/Exam-Level/Challenge");
 for(const p of rows){
  c.changeCourse(p.subject,true);
  Object.assign(c.state.filters,{hub:p.hub,difficulty:p.difficulty,source:p.sourceGroup});
  assert(c.filtered().some(q=>q.id===p.id));
  assert.equal(p.scope,p.hub);
  assert(p.commonTrap&&p.calculate&&p.hint&&p.setup&&p.solution.includes(p.commonTrap));
  for(const text of [p.hint,p.calculate,p.clarify,p.setup,p.solution,p.prompt,...p.options.map(o=>o.label)]){
   const html=c.StudioStem.render(text);
   assert.equal((html.match(/<math /g)||[]).length,text.split("$").length/2-.5,p.id+" "+text);
  }
 }
}
for(const [index,[r,a,b,ends]] of [[3,-5,1,"()"],[2,1,5,"(]"],[4,-3,5,"[)"],[2,-3,1,"[]"],[3,-1,5,"[]"]].entries()){
 const p=set2.find(q=>q.id==="calculus-2-power-study-"+(index+1));
 for(const brackets of ["()","[]","(]","[)"]){
  const raw=r+"; "+brackets[0]+a+","+b+brackets[1];
  assert.equal(engine.grade(p,raw).status,ends===brackets?"correct":"incorrect",raw);
  assert(c.CalculusCheck.preview(raw,p).html.includes("<math"));
 }
 assert.equal(engine.grade(p,(r+1)+"; "+ends[0]+a+","+b+ends[1]).status,"incorrect");
}
const samples2={
 "alternating-study-1":"absolutely convergent",
 "taylor-study-1":"81/24",
 "taylor-study-2":"1-1/2+1/3-1/4",
 "taylor-study-3":"1/120-1/24",
 "taylor-study-4":"1/2-1/24+1/320,1/(2^7*42)",
 "taylor-study-5":"5/(3*32*120)+1/(128*7)",
 "vectors-study-1":"sqrt(6^2+8^2)-sqrt(25)",
 "vectors-study-4":"2,2,0,2/sqrt(17),2/sqrt(17),3/sqrt(17)",
 "vectors-study-5":String(integrate(t=>Math.hypot(cos(t)-t*sin(t),sin(t)+t*cos(t),t),0,2)),
 "partials-study-3":"2,3,3",
 "partials-study-4":"4+0.04/2-0.03",
 // Substitution gives (1+t²)² exp(2t)+2t. Double the quadratic coefficient.
 "partials-study-5":"2*(2+2)"
};
for(const [suffix,input] of Object.entries(samples2)){
 const p=set2.find(q=>q.id==="calculus-2-"+suffix);
 assert.equal(engine.grade(p,input).status,"correct",suffix);
 assert.notEqual(engine.grade(p,"123").status,"correct");
}
console.log("PASS 25 Batch 2 keys, guidance, MathML, filters, all endpoint types and typed inputs");

// CHEM 2260: first five topics. Keep this independent of the registration order.
const organic3=newBank.filter(p=>p.id.startsWith("organic-chemistry-2-")&&p.id.includes("-exam-"));
assert.equal(organic3.length,25);
assert.equal(organic3.filter(p=>p.scheme).length,16);
const organic4=newBank.filter(p=>p.id.startsWith("organic-chemistry-2-")&&p.id.includes("-final-"));
assert.equal(organic4.length,25);
assert.equal(organic4.filter(p=>p.scheme).length,17);
const organicKeys={
 diels:"BDACB",aromatic:"DACBD",eas:"CADBC",nas:"ADBCA",carbonyl:"BCADA",
 acyl:"BDACD",enolate:"CADBA",conjugate:"DBCAD",amines:"BCDAB",spectra:"ACBDC"
};
for(const [key,letters] of Object.entries(organicKeys)){
 const rows=[...organic3,...organic4].filter(p=>p.hub==="organic-chemistry-2-"+key);
 assert.equal(rows.map(p=>p.answer[0]).join(""),letters,key);
 assert.equal(rows.map(p=>p.difficulty).join("/"),"Foundational/Exam-Level/Exam-Level/Exam-Level/Challenge");
 for(const p of rows){
  assert.equal(p.course,"Organic Chemistry II");
  assert.equal(p.hub,p.scope);
  assert.equal(new Set(p.options.map(o=>o.label.slice(3).trim())).size,4);
  assert(p.hint&&p.setup&&p.calculate&&p.commonTrap&&p.sourceTag.includes('Original practice'));
  assert(p.solution.startsWith("1. ")&&p.solution.includes("\n2. ")&&p.solution.endsWith(p.commonTrap));
  if(p.scheme)assert(p.scheme.start&&p.scheme.smiles&&p.scheme.above&&p.scheme.below);
  c.changeCourse(p.subject,true);
  Object.assign(c.state.filters,{hub:p.hub,difficulty:p.difficulty,source:p.sourceGroup});
  const group=c.filtered();
  assert(group.some(q=>q.id===p.id));
  assert.equal(group.length,p.difficulty==="Exam-Level"?3:1);
 }
}
console.log("PASS Batch 3 and 4 keys, chemistry hub membership, tiered help, source and difficulty filters");

const fieldCases={
 "improper-set-1":"p<1; 4^(1-p)/(1-p)",
 "improper-set-2":"diverges; -∞; +∞",
 "improper-set-3":"upper,2,sqrt(5)/5",
 "improper-set-5":"640/6,8000/6",
 "polar-set-1":"5/2,-17/2",
 "comparison-set-4":"divergent; 1",
 "comparison-set-5":"(1,2)",
 "alternating-study-2":"conditional; alternating; limit comparison",
 "alternating-study-3":"6/8,converges",
 "alternating-study-4":"2*exp(-1),convergent",
 "alternating-study-5":"49,overestimate",
 "vectors-study-2":"-6,2,-2,-10",
 "vectors-study-3":"one-sheet hyperboloid,24*pi",
 "partials-study-1":"<,9,4",
 "partials-study-2":"DNE,0,1/2"
};
for(const q of [...batch,...set2]){
 assert(c.CalculusCheck.enabled(q),q.id);
 const raw=fieldCases[q.id.slice(11)];
 if(q.format==="fields"){
  assert.equal(engine.grade(q,raw).status,"correct",q.id+" "+raw);
  assert.notEqual(engine.grade(q,raw.replace(/[^;,]+$/,"42")).status,"correct");
  assert(c.CalculusCheck.preview(raw,q).html.includes("<math"));
 }
}
assert.equal(engine.grade(batch.find(p=>p.id.endsWith("comparison-set-5")),"[1,2)").status,"incorrect");
console.log("PASS all 50 engineering questions enabled, compound answers checked");
c.browseEngineeringSet("CHEM 2260",3);
assert.equal(c.filtered().length,10);
for(const kind of ["mechanism","molecule"])assert.equal(c.filtered().filter(p=>p.kind===kind).length,5);

c.browseEngineeringSet("CHEM 2260",4);
const advanced=[...c.filtered()];
assert.equal(advanced.length,50);
assert.equal(new Set(advanced.map(p=>p.id)).size,50);
assert.equal(new Set(advanced.map(p=>p.hub)).size,10);
for(const p of advanced){
 assert.equal(advanced.filter(x=>x.hub===p.hub).length,5);
 if(p.kind==="choice"){
  assert.equal(new Set(p.options.map(o=>o.label.slice(3))).size,4);
  for(const o of p.options)assert.equal(engine.grade(p,o.value).status,p.answer[0]===o.value?"correct":"incorrect");
 }else if(p.kind==="molecule"){
  assert.equal(engine.grade(p,c.MoleculeStudio.encode(p.products)).status,"correct",p.id);
  assert.equal(engine.grade(p,c.MoleculeStudio.encode([{smiles:"CO"}])).status,"incorrect");
 }else{
  assert.equal(p.kind,"pathway");
  const rows=p.path.map(step=>{
    assert(c.MechanismStudio.validGraph(step.graph),p.id);
    const row={structure:c.MoleculeStudio.encode([step.product]),arrows:c.MechanismStudio.encode({version:1,steps:[{arrows:step.expected}]})};
    assert.equal(c.ReactionSteps.evaluate(step,row).status,"correct",p.id+step.title);
    assert.equal(c.ReactionSteps.evaluate(step,{...row,structure:c.MoleculeStudio.encode([{smiles:"C"}])}).status,"incorrect");
    const reverse=step.expected.map(a=>({...a,from:a.to,to:a.from}));
    assert.equal(c.ReactionSteps.evaluate(step,{...row,arrows:c.MechanismStudio.encode({version:1,steps:[{arrows:reverse}]})}).status,"incorrect");
    return row;
  });
  const raw=JSON.stringify({rows,index:rows.length-1});
  assert.equal(engine.grade(p,raw).status,"correct");
  assert.equal(engine.grade(p,"{}").status,"invalid");
  c.start([p.id],"Guided practice",0,true);
  c.setDraft("answer",raw);
  c.checkAnswer({preventDefault(){}});
  assert.equal(c.state.session.responses[0].status,"correct");
  c.ask("solution");
  assert(root.innerHTML.includes("Trap —"));
  c.finish();
 }
}
console.log("PASS 50 advanced problems, even hub counts, step validation and incorrect arrows");
const journey=advanced.find(q=>q.path?.length===4);
const examRows=journey.path.map(s=>({arrows:c.MechanismStudio.encode({version:1,steps:[{arrows:s.expected}]}),structure:c.MoleculeStudio.encode([s.product])}));
c.start([journey.id],"Practice exam",30,true);
assert.equal(c.draft().answer,"");
c.setDraft("answer",JSON.stringify({rows:examRows.slice(0,1),index:0}));
c.checkAnswer({preventDefault(){}});
assert(!root.innerHTML.includes("✓ Matches"));
assert(!root.innerHTML.includes(journey.path[1].title));
assert.notEqual(c.state.session.responses[0]?.status,"submitted");
examRows[1].structure=c.MoleculeStudio.encode([{smiles:"C"}]);
c.setDraft("answer",JSON.stringify({rows:examRows,index:3}));
c.checkAnswer({preventDefault(){}});
assert.equal(c.state.session.responses[0].status,"submitted");
assert(!root.innerHTML.includes("✓ Matches"));
c.finish();
assert.equal(c.state.attempts.at(-1).correct,false);
console.log("PASS pathway exam masking and deferred grading");

c.browseEngineeringSet("MATH 1020",5);
const calcAdvanced=[...c.filtered()];
assert.equal(calcAdvanced.length,50);
assert.equal(new Set(calcAdvanced.map(q=>q.hub)).size,10);
assert.equal(new Set(calcAdvanced.map(q=>q.id)).size,50);
function checkpointSample(s){
 if(s.format==="interval")return s.expected[0]+"; "+s.brackets[0]+s.expected.slice(1).join(",")+s.brackets[1];
 if(s.format==="tuple")return s.expected.join(",");
 return s.mathKey||s.expected;
}
for(const q of calcAdvanced){
 assert.equal(calcAdvanced.filter(x=>x.hub===q.hub).length,5);
 assert(q.checkpoints.length>=2);
 assert(!c.StudioStem.render(q.prompt+q.solution).includes("\\"),q.id);
 const answers=q.checkpoints.map(checkpointSample);
 for(const [i,s] of q.checkpoints.entries()){
  assert.equal(c.CalculusCheck.check(s,answers[i])?.status,"correct",q.id+" "+answers[i]);
  assert(c.CalculusCheck.preview(answers[i],s).html.includes("<math"),q.id);
  assert.notEqual(c.CalculusCheck.check(s,"1031")?.status,"correct");
 }
 assert.equal(engine.grade(q,JSON.stringify({answers})).status,"correct");
 assert.equal(engine.grade(q,"").status,"invalid");
}
console.log("PASS 50 advanced calculus problems and",calcAdvanced.flatMap(q=>q.checkpoints).length,"checkpoints");
const independent={
 osc:integrate(x=>exp(-2*x)*sin(3*x),0,PI),
 inverse:integrate(x=>x**3*Math.atan(x)),
 log:integrate(x=>x*x*log(x)**2,1,Math.E),
 nested:integrate(x=>x*exp(x)/(1+exp(x))**2,0,log(2)),
 root:integrate(x=>sqrt(1+x)*log(1+x),0,3),
 triangle:integrate(x=>x*x/(x*x+9)**1.5,0,4),
 repeat:integrate(x=>(3*x*x+4*x+5)/((x+1)**2*(x*x+1))),
 powers:integrate(x=>sin(x)**5*cos(x)**2,0,PI/3),
 circle:integrate(t=>16*sin(t)**2*cos(t)**2,0,PI/2),
 rational:integrate(x=>(x+6)/((x+2)*(x*x+4)),0,2),
 washer:PI*integrate(x=>(2-x*x)**2-(2-x)**2),
 pump:integrate(y=>10*PI*y*y*(8-y)/4,0,4),
 loop:integrate(t=>(1-2*cos(t))**2/2,-PI/3,PI/3),
 overlap:integrate(t=>Math.min(2*cos(t),4*sin(t))**2/2,0,PI/2),
 cycloid:integrate(t=>3*Math.hypot(1-cos(t),sin(t)),0,1.5*PI)
};
for(const [key,value] of Object.entries(independent)){
 const q=calcAdvanced.find(q=>q.id.endsWith("-advanced-"+key)&&!q.checkpoints.at(-1).format);
 assert.equal(c.CalculusCheck.check(q.checkpoints.at(-1),String(value)).status,"correct",key);
}
console.log("PASS independent numerical checks on 15 advanced integrals");
