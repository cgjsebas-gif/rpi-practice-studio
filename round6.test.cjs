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
  "university-practice.js","round2-calculus.js","round2-chemistry.js","round3-calculus.js","round3-chemistry.js","round4-calculus.js","round4-chemistry.js","round5.js","round6.js","scope.js",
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

const round=bank.filter(p=>p.id.includes("-round6-"));
const seen=new Set();
for(const code of ["MATH 1020","CHEM 2260"]){
 c.browseEngineeringSet(code,11);
 const qs=c.filtered();
 assert.equal(qs.length,100);
 assert(qs.every(p=>round.includes(p)&&p.courseCode===code));
 assert.equal(bank.filter(p=>p.subject===qs[0].subject).length,1000);
 const groups=hubs.filter(h=>h.course===qs[0].subject);
 const counts=groups.map(h=>h.problems.filter(id=>id.includes("-round6-")).length);
 assert(Math.max(...counts)-Math.min(...counts)<=1);
 console.log(code,counts);
}
for(const p of round){
 assert.equal(bank.filter(x=>x.prompt===p.prompt).length,1,p.id);
 assert(p.hint&&p.commonTrap&&p.steps.length===3&&!p.solution.includes("undefined"));
 const content=[p.prompt,p.solution,...(p.checkpoints||[]).map(s=>s.ask)].join(" ");
 assert.equal((c.StudioStem.render(content).match(/<math/g)||[]).length,(content.match(/\$/g)||[]).length/2,p.id);
}
function find(h,n){
 const p=round.find(x=>x.id.endsWith("-"+h+"-round6-"+String(n).padStart(2,"0")));
 assert(p&&!seen.has(p.id),h+n);seen.add(p.id);return p;
}
function math(h,n,...inputs){
 const p=find(h,n),answers=inputs.map(String);
 p.checkpoints.forEach((s,i)=>{
   const v=answers[i],id=p.id+" step "+(i+1)+" "+v;
   assert.equal(c.CalculusCheck.check(s,v).status,"correct",id);
   assert.notEqual(c.CalculusCheck.check(s,s.format==="classification"?"absolute":s.format==="tuple"?"100,200":"10999").status,"correct",id);
   assert(c.CalculusCheck.preview(v,s).html,id);
 });
 assert.equal(engine.grade(p,JSON.stringify({answers})).status,"correct",p.id);
}
const {exp,PI,sin,cos,log,sqrt,hypot}=Math;
function area(f,end=1,start=0){
 const n=4096,d=(end-start)/n;
 let y=f(start)+f(end);
 for(let j=1;j<n;j++)y+=(j%2?4:2)*f(start+j*d);
 return y*d/3;
}
for(let k=2;k<=6;k++){
 const i=2*k-3,b=k+1,q=k*k,m=2*k+1;
 math("fractions",i,k**-2,-1/k,area(x=>1/(x*(x+k)**2),2,1));
 math("volume",i,area(x=>k*x-x*x,k),area(x=>q*x*x-x**4,k),PI*area(x=>(k*x+1)**2-(x*x+1)**2,k));
 math("power",i,b,k-b,1/b);
 const seq=Array.from({length:80},(_,j)=>2*b**-j);
 math("comparison",k===6?9:i+1,seq[1]/seq[0],seq.reduce((a,b)=>a+b),seq.reduce((a,b)=>a+b*b,0));
 if(k===6)continue;
 const moment=n=>b*area(u=>(-u)**n*exp(-b*u),18);
 math("parts",i,1/area(x=>x**k),moment(1),moment(2));
 const damp=x=>exp(-k*x),base=area(x=>damp(x)*sin(x),PI);
 math("parts",i+1,area(x=>damp(x)*cos(x),PI)/base,base,area(x=>x*damp(x)*sin(x),PI));
 const sine=n=>area(x=>sin(x)**n,PI/2);
 math("trig",i,sine(3),sine(m),area(x=>sin(x)**m*cos(x)**4,PI/2)/sine(m));
 math("trig",i+1,Math.atan(1),q,area(x=>x**4/(q+x*x)**1.5,k));
 math("fractions",i+1,k/(q-1),1-k/(q-1),area(t=>(sin(t)**2+b*cos(t)**2)/(sin(t)**2+q*cos(t)**2),PI/2));
 // Substitute u=1/(1+t) directly in the conditional expectation.
 const density=u=>b*u**k,tail=area(density,.5);
 math("improper",i,b,tail,area(u=>b*(1-u)*u**(k-1),.5)/tail);
 math("improper",i+1,-b,area(t=>t**(k-1)),area(t=>t**(k-1),.5)/area(t=>t**(k-1)));
 const A=area(x=>k-x*x,sqrt(k));
 math("volume",i+1,A,area(x=>x*(k-x*x),sqrt(k))/A,PI*area(u=>((u+1)**2-1)*2*u,sqrt(k))); 
 math("comparison",i,1/k,Array.from({length:k},(_,j)=>1/((j+1)*(j+b))).reduce((a,b)=>a+b),b/2);
 let n=1;while(.5/(k*n+1)>.01)n++;
 math("alternating",i,"conditional",1-1/b+.5/m,n);
 math("alternating",i+1,k/2+k/6,k,"conditional");
 math("power",i+1,-1/(3*q*q),sqrt(q),2);
 math("taylor",i,k,0,(k**3-3*k*q)/6);
 const approx=1/k-.5/q+1/(3*q*k),bound=1/(4*q*q);
 assert(log(1+1/k)<approx&&log(1+1/k)>approx-bound);
 math("taylor",i+1,approx,bound,approx-bound);
 math("polar",i,[-k,k],-q,area(t=>-2*t*t*(t*t-q),k,-k));
 math("polar",i+1,Math.atan(1),hypot(k,k),area(t=>2*q*Math.min(sin(t),cos(t))**2,PI/2));
 const speed=hypot(3*k,4);
 math("vectors",i,speed**2,hypot(6*PI,8*PI/k),hypot(12*q,9*q*k)/speed**3);
 math("vectors",i+1,[2,-2,1],(1-2*k)/3,((2*k-1)/3)**2);
 math("partials",i,4*b-4,[b,-1],b*b-2*b+b-2*k*b);
 // Positive square-root branch y=(-x+sqrt(4C-3x²))/2.
 const d=sqrt(4*(q+k+1)-3*q);
 math("partials",i+1,[m,k+2],-.5-1.5*k/d,-1.5/d-4.5*q/d**3);
}


const code=s=>c.OCL.Molecule.fromSmiles(s).getIDCode();
let arrowsChecked=0;
for(const [j,r] of ["C","CC","CCC","C(C)C","C5CCCCC5"].entries()){
 const ar="c3ccc("+r+")cc3",ph="c2ccccc2";
 function chem(h,n,start,...answers){
   const p=find(h,j*2+n);
   assert.equal(code(start),code(p.scheme.smiles),p.id+" substrate");
   assert.equal(p.path.length,3);
   const rows=p.path.map((s,i)=>{
     const smiles=answers[i],id=p.id+"/"+i;
     assert.equal(code(s.product.smiles),code(smiles),id);
     const structure=c.MoleculeStudio.encode([{smiles}]);
     const flow=i>1?null:h==="carbonyl"||h==="acyl"?i===0?[["co","o"],["n","c"]]:h==="carbonyl"?[["hw","w"],["o","h"]]:[["cl","l"],["o","co"]]:null;
     const encode=links=>c.MechanismStudio.encode({version:1,steps:[{arrows:links.map(([from,to])=>({from,to,electrons:2,bend:1}))}]});
     const row={structure,arrows:flow?encode(flow):""};
     if(flow){
       arrowsChecked++;
       assert.equal(c.ReactionSteps.evaluate(s,{structure,arrows:encode(flow.map(([a,b])=>[b,a]))}).status,"incorrect",id);
     }else assert(s.productOnly);
     assert.equal(c.ReactionSteps.evaluate(s,row).status,"correct",id);
     assert.equal(c.ReactionSteps.evaluate(s,{...row,structure:c.MoleculeStudio.encode([{smiles:"C"}])}).status,"incorrect",id);
     return row;
   });
   assert.equal(engine.grade(p,JSON.stringify({rows})).status,"correct",p.id);
   assert.equal(engine.grade(p,JSON.stringify({rows:rows.slice(0,2)})).status,"invalid",p.id);
 }
 const d="C=CC(=C)"+r;
 chem("diels",1,d,"C1CCCC=C1"+r,"O=C("+r+")CCCCC=O","OC("+r+")CCCCCO");
 chem("diels",2,d,"O=C1OC(=O)C2CC=C("+r+")CC12","OC(=O)C1CC=C("+r+")CC1C(O)=O","OC(=O)C1CCC("+r+")CC1C(O)=O");
 chem("aromatic",1,"n1ccc(C=O)cc1","n1ccc(C(O)"+r+")cc1","n1ccc(C(OC(C)=O)"+r+")cc1","N1CCC(C(OC(C)=O)"+r+")CC1");
 const keto="O=C("+r+")CCC=O";
 chem("aromatic",2,keto,"c1cc[nH]c1"+r,"c1cc[n-]c1"+r,"c1ccn(C"+ph+")c1"+r);
 chem("eas",1,ph+"C(=O)"+r,"[O-][N+](=O)c1cccc(C(=O)"+r+")c1","Nc1cccc(C(=O)"+r+")c1","Nc1cccc(C(O)"+r+")c1");
 chem("eas",2,"N"+ar,"O=C(C)N"+ar,"Brc1cc("+r+")ccc1NC(C)=O","Brc1cc("+r+")ccc1N");
 chem("nas",1,"N"+ar,"N#C"+ar,"NC"+ar,"O=S(=O)("+ph+")NC"+ar);
 chem("nas",2,"O=C(c1ccc(F)cc1)"+r,"O=C(c1ccc(OC)cc1)"+r,"O=C(c1ccc(O)cc1)"+r,"OC(c1ccc(O)cc1)"+r);
 for(const [index,nu,alk] of [[1,ph,"CC"],[2,"C#C","C"]]){
   chem("carbonyl",index,"O=C"+r,"[O-]C("+nu+")"+r,"OC("+nu+")"+r,"O=C("+nu+")"+r);
   chem("acyl",index,"ClC(=O)"+r,alk+"OC(Cl)([O-])"+r,alk+"OC(=O)"+r,"c1ccccc1C(O)("+ph+")"+r);
 }
 chem("enolate",1,"O=C(OCC)C"+r,"C=CCC(C(=O)OCC)"+r,"CCCC(C(=O)OCC)"+r,"CCCC(C=O)"+r);
 chem("enolate",2,"O=C(OCC)C(C(=O)OCC)"+r,ph+"CC(C(=O)OCC)(C(=O)OCC)"+r,ph+"CC(C(=O)O)"+r,ph+"CC(C(N)=O)"+r);
 chem("conjugate",1,"O=C(C=C)"+r,"O=C(CCCC)"+r,"C=CC(O)(CCCC)"+r,"CCC(O)(CCCC)"+r);
 chem("conjugate",2,"O=C"+ar,"O=C(C)CC(O)"+ar,"O=C(C)C=C"+ar,"O=C(C)CC"+ar);
 chem("amines",1,"O=C"+ar,"C(=NCC)"+ar,"C(NCC)"+ar,"CCN(C(=O)CC)C"+ar);
 chem("amines",2,"N#CC"+r,"O=C(N)C"+r,"NC"+r,"O=S(=O)(c1ccc(C)cc1)NC"+r);
 chem("spectra",1,"O=C("+r+")CCC(=O)"+r,"c1cc("+r+")[nH]c1"+r,"c1cc("+r+")n(C"+ph+")c1"+r,"C1CC("+r+")N(C"+ph+")C1"+r);
 chem("spectra",2,"O=C"+ar,"OC(C)"+ar,"O=C(C)"+ar,"CC(=C)"+ar);
}
assert.equal(seen.size,200);assert.equal(arrowsChecked,40);
console.log("Verified",seen.size*3,"steps including",arrowsChecked,"electron-flow checks");

