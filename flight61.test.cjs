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
for (const name of ["flight","rehearsal","coaching","instruments","hangar"])
 vm.runInContext(fs.readFileSync(__dirname+"/"+name+".js","utf8"),c,{filename:name});
const f=c.Flight;
c.Lab.prepare(c.state);
const dim=x=>Array.from(f.dimension(x));
for(const [a,b] of [["sqrt(r/g)","s"],["M*v^2/r","N"],["F*x","J"],["k*x","N"],["M*v","N*s"],["Pa","N/m^2"],["M*r^2/t","J*s"]])assert.deepEqual(dim(a),dim(b));
assert.notDeepEqual(dim("sqrt(g/r)"),dim("s"));
for(const expr of ["sqrt(","kx","M+v","t**2","__proto__","2/"])assert.throws(()=>f.dimension(expr));
for(const course of new Set(hubs.map(h=>h.course))){
 const m=f.mission(25,course);
 assert(m.minutes<=25&&m.ids.length>0&&m.ids.every(id=>f.by.get(id).subject===course));
 assert.equal(m.ids.length,new Set(m.ids.map(id=>c.Lab.family(f.by.get(id)))).size);
}
const sample=f.clean({sets:[{name:"Set",ids:["q0","missing","q0"]}],ship:99,trips:{0:123,17:-1},notes:{q0:{note:"test"}},profiles:[null],ink:{"123|q0":[[{tool:"Pen",xy:[3,5]}]]}});
assert.equal(sample.ship,0);
assert.equal(sample.sets[0].ids.join(),"q0");
assert.equal(sample.ink["123|q0"][0][0].xy[1],5);
assert.equal(JSON.stringify(f.clean(sample)),JSON.stringify(sample));
assert.deepEqual(Object.keys(sample.trips),["0"]);
for(const q of bank.filter(p=>p.path))for(const s of q.path){
 if(s.productOnly)continue;
 const check=arrows=>f.arrowCheck(s,JSON.stringify({version:1,steps:[{arrows}]}));
 assert.equal(check(s.expected),"");assert.ok(check(s.expected.slice(1)));
}
console.log("Flight 61 · dimensions, mission scope, persistence and arrow diagnosis passed");
