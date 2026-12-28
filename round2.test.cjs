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
  "university-practice.js","round2-calculus.js","round2-chemistry.js","scope.js",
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
const tally={};
for(const code of ["MATH 1020","CHEM 2260"]){
 c.browseEngineeringSet(code,7);
 const qs=c.filtered();
 console.log(code,qs.length,bank.filter(q=>q.courseCode===code).length);
 assert.equal(qs.length,200);
 assert.equal(new Set(qs.map(q=>q.prompt)).size,200);
 const groups=hubs.filter(h=>h.course===qs[0].subject);
 for(const h of groups){
  const n=qs.filter(q=>h.problems.includes(q.id)).length;
  assert(n>=Math.floor(200/groups.length)&&n<=Math.ceil(200/groups.length),h.id+" "+n);
 }
 for(const p of qs){
  tally[p.kind]=(tally[p.kind]||0)+1;
  const id=p.id;
  assert(!c.StudioStem.render(p.prompt+" "+p.solution).includes("\\"),id);
  if(!p.hint||!p.commonTrap||p.solution.includes("undefined"))console.log(p.title,p.hint,p.commonTrap,p.solution);
  assert(p.hint&&p.commonTrap&&p.sourceTag&&p.solution&&!p.solution.includes("undefined"),id);
  const sample=s=>s.format==="tuple"?s.expected.join(","):s.format==="interval"?s.expected[0]+"; "+s.brackets[0]+s.expected.slice(1).join(",")+s.brackets[1]:s.mathKey||s.expected;
  if(p.kind==="choice"){
   assert.equal(new Set(p.options.map(o=>o.label.slice(3))).size,4,id);
   for(const o of p.options)assert.equal(engine.grade(p,o.value).status,o.value===p.answer[0]?"correct":"incorrect",id);
  }else if(p.products){
   assert.equal(engine.grade(p,c.MoleculeStudio.encode(p.products)).status,"correct",id);
   assert.equal(engine.grade(p,c.MoleculeStudio.encode(p.products.map(()=>({smiles:"C"})))).status,"incorrect",id);
   assert(c.OCL.Molecule.fromSmiles(p.scheme.smiles).getAllAtoms()>0,id);
  }else if(p.path){
   for(const step of p.path){
    assert(c.MechanismStudio.validGraph(step.graph),id);
    const check=arrows=>c.ReactionSteps.evaluate(step,{structure:c.MoleculeStudio.encode([step.product]),arrows:c.MechanismStudio.encode({version:1,steps:[{arrows}]})}).status;
    if(check(step.expected)!=="correct")console.log(step.product,c.MoleculeStudio.grade({products:[step.product]},c.MoleculeStudio.encode([step.product])),c.MechanismStudio.grade({mechanismSteps:[step]},c.MechanismStudio.encode({version:1,steps:[{arrows:step.expected}]})));
    assert.equal(check(step.expected),"correct",id);
    assert.equal(check(step.expected.map(a=>({...a,from:a.to,to:a.from}))),"incorrect",id);
   }
  }else{
   const answers=(p.checkpoints||[p]).map(s=>{
    const ans=s.indefinite?({"Repeated parts": "-(x^2+2x+2)*exp(-x)", "Log power": "x*(ln(x)^2-2ln(x)+2)", "Cyclic primitive": "exp(2x)*(2cos(3x)+3sin(3x))/13", "Secant pairing": "tan(x)^4/4+tan(x)^6/6", "Repeated pole": "2ln(x-1)-5/(x-1)"})[s.title]+" + C":sample(s);
    if(c.CalculusCheck.check(s,ans).status!=="correct")console.log(s.mathKey,c.CalculusCheck.check(s,ans));
    assert.equal(c.CalculusCheck.check(s,ans)?.status,"correct",id+" "+ans);
    assert.notEqual(c.CalculusCheck.check(s,"11019")?.status,"correct",id);
    assert(c.CalculusCheck.preview(ans,s).html.includes("<math"),id);
    return ans;
   });
   assert.equal(engine.grade(p,p.checkpoints?JSON.stringify({answers}):answers[0]).status,"correct",id);
  }
 }
}
console.log(tally);
