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
  "university-practice.js","round2-calculus.js","round2-chemistry.js","round3-calculus.js","round3-chemistry.js","scope.js",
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
 c.browseEngineeringSet(code,8);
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
   if(p.scheme)assert(c.OCL.Molecule.fromSmiles(p.scheme.smiles).getAllAtoms()>0,id);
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
    const ans=sample(s);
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

// Independently exercise alternative answers, including numerical quadrature
// of the stated models instead of parsing the stored exact keys again.
const newQs=bank.filter(p=>p.id.includes("-round3-"));
const oldPrompts=new Set(bank.filter(p=>!newQs.includes(p)).map(p=>p.prompt));
assert.equal(newQs.length,400);
for(const q of newQs){
  assert(!oldPrompts.has(q.prompt),q.id);
  for(const text of [q.prompt,q.solution,...(q.checkpoints||[]).flatMap(s=>[s.ask,s.reason])]){
    assert.equal((c.StudioStem.render(text).match(/<math/g)||[]).length,(text.match(/\$/g)||[]).length/2,q.id);
  }
}
const {sin,cos,exp,log,PI,atan,sqrt}=Math;
function integrate(f,end=1,start=0){
 const n=4096,dx=(end-start)/n;
 let v=f(start)+f(end);
 for(let j=1;j<n;j++)v+=(j%2?4:2)*f(start+j*dx);
 return v*dx/3;
}
for(const a of [2,3,4,5]){
 const b=2*a+1;
 function verify(h,i,...answers){
   const id="calculus-2-"+h+"-round3-"+String(4*(a-2)+i).padStart(2,"0");
   const p=bank.find(q=>q.id===id);
   const steps=p.checkpoints||[p];
   assert.equal(steps.length,answers.length);
   answers.forEach((ans,j)=>assert.equal(c.CalculusCheck.check(steps[j],String(ans)).status,"correct",id+" "+ans));
 }
 const I=integrate(x=>exp(-a*x)*sin(x),PI);
 verify("parts",1,integrate(x=>exp(-a*x)*cos(x),PI)/I,I);
 verify("parts",2,integrate(t=>t*t*exp(-(a+1)*t),25));
 verify("parts",3,integrate(x=>x*atan(x/a),a));
 verify("trig",1,integrate(x=>(a*cos(2*x)-b*cos(3*x))**2,PI));
 verify("trig",2,atan(sqrt(3)),integrate(t=>2*t*t/(a+t*t)*sqrt(2*a+t*t),sqrt(a)));
 verify("trig",3,integrate(x=>b*sin(a*x)**4,2*PI)/(2*PI));
 verify("trig",4,integrate(x=>1/(cos(x)**2+a*a*sin(x)**2),PI/2));
 verify("fractions",2,integrate(t=>(1-t)**2/((t*t+a*a*(1-t)**2)*(t*t+b*b*(1-t)**2))));
 verify("fractions",3,integrate(x=>(x**3+b)/(x*x+a*a)));
 verify("fractions",4,[1,2],integrate(x=>1/(x+a*sqrt(x)),4,1));
 verify("improper",2,integrate(x=>x===1?a:(1-x**a)/(1-x)));
 const area=integrate(x=>x**a);
 verify("volume",1,integrate(x=>x*x**a)/area,integrate(x=>x**(2*a)/2)/area);
 verify("volume",2,integrate(x=>2*PI*x*sqrt(1+x*x),a));
 verify("volume",3,integrate(x=>9800*PI*(a*x/b)**2*(b-x),b));
 const pressure=y=>9800*y*b*(1-y/a),force=integrate(pressure,a);
 verify("volume",4,force,integrate(y=>y*pressure(y),a)/force);
 verify("comparison",4,Array.from({length:100},(_,i)=>i*i/a**i).reduce((x,y)=>x+y));
 verify("polar",2,integrate(t=>(a*t)**2/2,PI/2));
 verify("polar",3,integrate(t=>Math.hypot(a*(1-cos(t)),a*sin(t)),2*PI));
 verify("partials",3,[a*b+"/"+(a+1),b+"/"+(a+1)],(b-b/(a+1))**2+a*(b/(a+1))**2);
}
const masses={C:12,H:1,O:16,F:19,Cl:35,Br:79,I:127};
for(const q of newQs.filter(p=>p.type==="Draw from spectra")){
 const formula=c.OCL.Molecule.fromSmiles(q.products[0].smiles).getMolecularFormula().formula;
 let total=0;
 for(const [,atom,n] of formula.matchAll(/([A-Z][a-z]?)(\d*)/g))total+=masses[atom]*Number(n||1);
 assert.equal(total,Number(q.title.split(" M ")[1]),q.id);
}
console.log("PASS independent numerical checks, spectrum masses, prompt uniqueness and math rendering");
