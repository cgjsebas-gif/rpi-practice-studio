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
  "university-practice.js","round2-calculus.js","round2-chemistry.js","round3-calculus.js","round3-chemistry.js","round4-calculus.js","round4-chemistry.js","scope.js",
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
 c.browseEngineeringSet(code,9);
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
const newQs=bank.filter(p=>p.id.includes("-round4-"));
const oldPrompts=new Set(bank.filter(p=>!newQs.includes(p)).map(p=>p.prompt));
assert.equal(newQs.length,400);
for(const q of newQs){
  assert(!JSON.stringify(q).includes("${"),q.id);assert(!oldPrompts.has(q.prompt),q.id);
  for(const text of [q.prompt,q.solution,...(q.checkpoints||[]).flatMap(s=>[s.ask,s.reason])]){
    assert.equal((c.StudioStem.render(text).match(/<math/g)||[]).length,(text.match(/\$/g)||[]).length/2,q.id);
  }
}
const reviewed=new Set();
const {sin,cos,exp,log,PI,atan,sqrt}=Math;
function integrate(f,end=1,start=0){
 const n=4096,dx=(end-start)/n;
 let v=f(start)+f(end);
 for(let j=1;j<n;j++)v+=(j%2?4:2)*f(start+j*dx);
 return v*dx/3;
}

function get(h,n){
 const p=newQs.find(x=>x.id.endsWith("-"+h+"-round4-"+String(n).padStart(2,"0")));
 assert(p&&!reviewed.has(p.id),h+n);reviewed.add(p.id);return p;
}
const sum=f=>Array.from({length:100},(_,i)=>f(i+1)).reduce((a,b)=>a+b);
for(let k=2;k<=5;k++){
 const L=k+1,q=k*k,m=2*k+1;
 function v(h,i,...answers){
   const p=get(h,4*(k-2)+i),steps=p.checkpoints||[p];
   assert.equal(steps.length,answers.length);
   answers.forEach((a,j)=>assert.equal(c.CalculusCheck.check(steps[j],String(a)).status,"correct",p.id+" "+a));
 }
 v("parts",1,integrate(x=>x*x/(1+k*x)),integrate(x=>x*log(1+k*x)));
 v("parts",2,integrate(u=>k*u*cos(u),PI/2));
 const mass=integrate(x=>exp(-k*x));
 v("parts",3,mass,integrate(x=>x*exp(-k*x))/mass);
 v("parts",4,integrate(u=>exp(u)*cos(k*u),PI));
 v("trig",1,integrate(x=>sin(x)**(2*k),PI/2)/integrate(x=>sin(x)**(2*k-2),PI/2));
 v("trig",2,atan(1),integrate(x=>x*x/sqrt(q+x*x),k));
 v("trig",3,integrate(x=>sin(m*x)*cos(2*k*x),PI));
 v("trig",4,integrate(t=>2*k*t*t/sqrt(2-t*t)));
 for(const x of [1,2,3])assert(Math.abs(1/x-1/(x+k)+1/(x+k)**2-(L*x+q)/(x*(x+k)**2))<1e-10);
 v("fractions",1,[1,-1],1);
 v("fractions",2,integrate(x=>1/((x+k)*(x+L)*(x+k+2))));
 v("fractions",3,integrate(x=>exp(x)/((exp(x)+1)*(exp(x)+k)),log(2)));
 v("fractions",4,integrate(x=>(x*x+q)/(x*x-q)**2));
 v("improper",1,k,integrate(u=>u*exp(-k*u),32));
 v("improper",2,PI/k);
 v("improper",3,integrate(t=>k/(1+k*t)));
 v("improper",4,PI*integrate(t=>t**(k-2)));
 v("volume",1,integrate(x=>x-x*x/k,k),PI*integrate(x=>(L-x*x/k)**2-(L-x)**2,k));
 v("volume",2,integrate(x=>100*k*x,.5,.2));
 v("volume",3,integrate(x=>k*x+10*k,2*k));
 v("volume",4,integrate(x=>6*PI*x**4,k));
 let z=k;for(let n=0;n<4;n++)z/=1+z;
 v("comparison",1,z,1);
 v("comparison",2,k/2);
 v("comparison",3,q+2*sum(n=>q/k**n));
 v("comparison",4,2+sum(n=>(k**n+1)/q**n));
 v("alternating",1,sum(n=>k**-n),"conditional");
 v("alternating",2,k/4,k<4?"absolute":"divergent");
 v("alternating",3,1-1/L+1/m-1/(3*k+1),1/(2*(3*k+1)));
 v("alternating",4,1/(k-1),"absolute");
 // At ±1 the odd reciprocal and shifted harmonic weights converge
 // only on their alternating side, inverse squares on both, n/(n+1) on neither.
 ["[)","(]","[]","()"].forEach((edge,i)=>{
   const left=(-2*k-q)/k,right=(2*k-q)/k;
   v("power",i+1,[(left+right)/2,2],"2; "+edge[0]+left+","+right+edge[1]);
 });
 v("taylor",1,-q/2,720*k**3/3);
 v("taylor",2,k**-5);
 v("taylor",3,k**5/120);
 v("taylor",4,1-1/k+1/(2*q)-1/(6*q*k),1/(24*q*q));
 v("polar",1,0,3*k/8);
 v("polar",2,integrate(t=>q*cos(2*t)/2,PI/4,-PI/4));
 v("polar",3,k/L);
 v("polar",4,integrate(t=>2*k*t*t*(1-t)));
 v("vectors",1,2*k,Math.hypot(1,k,2));
 v("vectors",2,(2*k*L)/(2+2*k));
 v("vectors",3,[1,2,2],PI*q);
 v("vectors",4,(2*k+3)/sqrt(2));
 v("partials",1,[2*k,q+2*k],-2*k/(q+2*k));
 v("partials",2,2*k+2);
 v("partials",3,4*q-4*L*L,q-L*L);
 v("partials",4,(1-k)*Math.E);
}
function pick(h,i,re){
 const p=get(h,i),answers=p.options.filter(x=>re.test(x.label.slice(3)));
 assert.equal(answers.length,1,p.id);
 assert.equal(engine.grade(p,answers[0].value).status,"correct",p.id);
}
Object.entries({parts:/^21$/,trig:/3\/\\sqrt\{9\+x/,fractions:/^B and D/,improper:/^−1 < p < 2$/,volume:/^\$8\\sqrt/,alternating:/conditionally/,vectors:/^\(1,−1,1\)/,partials:/^1\/4$/}).forEach(([h,r])=>pick(h,17,r));


const canon=s=>c.OCL.Molecule.fromSmiles(s).getIDCode();
function products(h,i,...refs){
 const p=get(h,i);
 if(p.path){
   assert.equal(p.path.length,refs.length);
   p.path.forEach((s,j)=>{
     assert.equal(canon(s.product.smiles),canon(refs[j]),p.id);
     const arrows=s.expected.map(a=>a.from+">"+a.to).sort().join(",");
     assert.equal(arrows,!j?"co>o,n>c":h==="acyl"?"cl>l,o>co":"hw>w,o>h",p.id);
     assert(s.expected.every(x=>x.electrons===2));
   });
 }else{
   assert.equal(p.products.length,refs.length,p.id);
   refs.forEach((r,j)=>assert.equal(canon(p.products[j].smiles),canon(r),p.id+" "+r));
   assert.equal(engine.grade(p,c.MoleculeStudio.encode(refs.map(smiles=>({smiles})))).status,"correct",p.id);
 }
}
for(let j=0;j<4;j++){
 const ar=["c4ccc(C)cc4","c4cccc(CC)c4","c4ccc(Cl)cc4","c4cccc(F)c4"][j];
 const set=(h,...rows)=>rows.forEach((r,n)=>products(h,4*n+j+1,...r.split("|").map(x=>x+ar)));
 set("diels","CC(Br)C=C","CC=CC(Br)","COC(=O)C1=C(C(=O)OC)CC=CC1","C1CCC=CC1|O=CCCCC(C=O)","O=S1(=O)CC=CC1");
 set("aromatic","O1CCCC1","CCCC","c1c[n+]([O-])ccc1","Cn1cccc1","COC(=O)c1ccccc1");
 set("nas","I","Br","Cl","");
 set("enolate","BrCC(=O)|[N-]=[N+]=NCC(=O)","C=CCCC(=O)|OCCCCC(=O)","OC(=O)|CCOC(=O)","CCOC(=O)C(C)(C(=O)OCC)C|OC(=O)C(C)C","CCOC(=O)C(C)(C(C)=O)C|CC(=O)C(C)C");
 set("conjugate","CCCCC(=O)|CCCCC(O)","CCC(O)(C=C)","CCOC(=O)C(C(=O)OCC)CCC(=O)","N1(CCCCC1)CCC(=O)","CC(=O)CC(O)|CC(=O)C=C");
 set("amines","NC","NCC","C1CC1N=C|C1CC1NC","N1(CCCC1)C|C[N+]1(CCCC1)C","CC(=O)N|CCN");
 const x=["C","CC","F","Cl"][j];
 const block=(h,...rows)=>rows.forEach((r,n)=>products(h,5*j+n+1,...r.split("|")));
 block("eas",x+"c1ccc2CCC(=O)c2c1",x+"c1ccc2CCCC(=O)c2c1",x+"c1c(Br)cc(C=O)cc1",x+"c1c([N+]([O-])=O)cc(C=O)cc1",x+"c1cc(I)c(OC)cc1");
 const nu=["CO","CC(C)(C)N","O1CCN(CC1)","c1ccccc1S"][j];
 products("nas",17+j,nu+"c1c(Cl)cc(C#N)cc1");
 const a=["CC","CCCC","C2CCCCC2","C(C)(C)C"][j];
 block("carbonyl",a+"C([O-])CC|"+a+"C(O)CC",a+"C([O-])C#C|"+a+"C(O)C#C","ON=C"+a+"|N#C"+a,"O1CCOC1"+a+"|O1CCOC1"+a,"CCOC(=O)C=C"+a);
 const b=["CCC","C2CCCCC2","Cc2ccccc2","CCCC"][j];
 block("acyl","CCOC([O-])(Cl)"+b+"|CCOC(=O)"+b,"COC([O-])(Cl)"+b+"|COC(=O)"+b,"NC(=O)"+b+"|NC"+b,"COC(=O)"+b+"|C=CC(O)(C=C)"+b,"O=C"+b+"|OC"+b);
 const mass=[19,35,79,15][j];
 ["CO₂Me","OCOCH₃","CH₂CO₂H","COCH₂OH",String(119+mass-15)].forEach((s,n)=>pick("spectra",5*j+n+1,new RegExp("^"+s+"$")));
}
assert.equal(reviewed.size,400);
console.log("Independent checks passed",reviewed.size);

