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
  "university-practice.js","round2-calculus.js","round2-chemistry.js","round3-calculus.js","round3-chemistry.js","round4-calculus.js","round4-chemistry.js","round5.js","round6.js","round7-core.js","round7-calculus.js","round7-physics.js","round7-chemistry.js","scope.js",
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
const {bank,hubs,engine}=vm.runInContext("({bank,hubs,engine:StudyEngine})",c);
assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);

vm.runInContext(fs.readFileSync(__dirname+"/lab-decks.js","utf8"),c);
const {synthesis,physics,recall,accept}=c.LabDecks;
c.document.addEventListener=()=>{};
for(const name of ["mission-trainers","study-lab"])vm.runInContext(fs.readFileSync(__dirname+"/"+name+".js","utf8"),c);
assert.equal(bank.length,5000);
const valid=new Set(bank.map(p=>p.id)),topics=new Set(hubs.map(h=>h.id));
const lab=c.Lab.clean({reviews:{0:{due:101,days:3},1:{due:-2,days:2}},last:{kind:"physics",i:101},models:{0:true,1:5,100:true},routes:{[synthesis[1].id]:22,q0:88},physicsDrafts:{2:["3","90"],3:[false]}},valid,topics);
assert.equal(lab.last,null);
assert.deepEqual(Object.keys(lab.routes),[synthesis[1].id]);
assert.deepEqual(Object.keys(lab.models),["0"]);
assert.deepEqual(Object.keys(lab.reviews),["0"]);
assert.deepEqual(Object.keys(lab.physicsDrafts),["2"]);
const {models,series,pairs,formula}=c.MissionTrainers;
const units="kg/m³ m m N N J m/s kg·m² N·m kg·m²/s m/s m/s² Hz Pa".split(" ");
for(const [i,r] of physics.entries()){
 const [label,answer,trap,unit,why]=models[r.title]||models[r.hub];
 assert.ok(label&&why&&answer!==trap);
 assert.equal(unit,i>=98?"N":units[i%14]);
}
assert.deepEqual(Array.from(series,x=>x[4]),["1/2","0","1","1","2/3"]);
assert.deepEqual(Array.from(series,x=>x[6].split(" ")[0]),["Absolutely","Conditionally","Divergent","Ratio","Absolutely"]);
assert.deepEqual(Array.from(pairs,x=>x[1].split(" ")[0]),["LiAlH₄","Me₂CuLi","Dry","LDA,","NaCN"]);
assert.deepEqual(Array.from(formula,x=>x[1]),["1/2","-1","1/2","-1","-1/6","|r|<1"]);
for(const subject of ["Calculus II","Organic Chemistry II"]){
 assert.ok(c.Lab.settlement({title:subject+" review"}).includes("· "+subject+" ·"));
}
console.log("Studio 60 lab schema, symbolic models, drills and settlements passed")
