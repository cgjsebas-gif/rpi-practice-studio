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
const round=bank.filter(p=>p.id.includes("-round7-"));
const seen=new Set();
for(const code of ["MATH 1010","PHYS 1100","CHEM 2250"]){
 c.browseEngineeringSet(code,12);
 const qs=c.filtered();
 assert.equal(qs.length,({"MATH 1010":800,"PHYS 1100":200,"CHEM 2250":700})[code]);
 assert(qs.every(p=>round.includes(p)&&p.courseCode===code));
 assert.equal(bank.filter(p=>p.subject===qs[0].subject).length,1000);
 const groups=hubs.filter(h=>h.course===qs[0].subject);
 const counts=groups.map(h=>h.problems.filter(id=>id.includes("-round7-")).length);
 assert(Math.max(...counts)-Math.min(...counts)<=1);
 console.log(code,counts);
}
for(const p of round){
 assert.equal(bank.filter(x=>x.prompt===p.prompt).length,1,p.id);
 assert(p.hint&&p.commonTrap&&p.steps.length>=2&&!p.solution.includes("undefined"),p.id);
 const content=[p.prompt,p.solution,...(p.checkpoints||[]).map(s=>s.ask)].join(" ");
 assert.equal((c.StudioStem.render(content).match(/<math/g)||[]).length,(content.match(/\$/g)||[]).length/2,p.id);
}
function find(h,n){
 const p=round.find(x=>x.id===(h+"-round7-"+String(n).padStart(2,"0")));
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

for(let k=2;k<=12;k++){
 const n=6*(k-2)+1,b=k+1,q=k*k,t=2*k+1;
 function cases(h,...pairs){pairs.forEach((pair,j)=>math(h,n+j,...pair))}
 const angle=Math.atan(k/3),s=k/b;
 cases("functions",[k,(1+2*t)/b],[log(9)/(2*b),k*3**2],[3*k/1.5,2**(2*k)],[1/k,(1+(t-b)**2)/k],[k/.1,log(k/(1/.8-1))],[cos(angle),sin(2*angle)]);
 cases("limits",[k+"+x",2*k],[k,k/2],[k*k,2*k*k],[k,5-2*k],[k,0],["0-x",-1/(k*k)]);
 cases("continuity",[2*k,q+k-2*q],[k,0],[k,(4+2*k-k)/2],[1,1-(-1)],[k,q/2],[-(1+k),2+k]);
 cases("derivatives",["(2*x-"+k+"*x*x)/exp("+k+"*x)",2/k],[s*2,log(b)-2*s],[k,0],[`${6*k}*x*(1+${2*k}*x^2+${q}*x^4)`,-6*k*(1+2*k+q)],[-1/k,-(1+1/k)/k],[1,1/(k+3)]);
 const cubic=x=>x**3-3*q*x,poly=x=>x**4-2*q*x*x;
 cases("critical",[-k,cubic(k)],[sqrt(q),k+q/k],[1/k,log(exp(1/k))/exp(1)],[poly(k),poly(2*k)],[k,(4*k-2*k)*k],[k,3*q-6*q+1]);
 cases("related",[b,2*(4*q*b*PI)/k],[sqrt(25*q-9*q),-3*b/4],[PI*q,b],[k/b,k*b/(2*b*b)],[-b,-12*b],[q*b/k,-q*b*k/q]);
 cases("approximation",[1/(2*k),(2*q+1)/(2*k)],[k**3/k,sqrt(q/3)],[log(b)/k,k/log(b)],[k+b/2,2*k*.5**2/2],[1/k-1/q,1/b-1/k+1/q],[k+2,2*(-2)]);
 cases("integration",[b,area(x=>x/(1+k*x*x))],[2,area(x=>exp(x)*(exp(x)+1)**k,log(2))],[q,area(t=>q*k*sin(t)*cos(t)**2,PI/2)],[-1,k+area(x=>2*k*x+1,2,1)],[1/k,area(x=>1/(q+x*x),k)],[.5,area(x=>sin(x)*cos(x)**k,PI/3)]);
 cases("integral-apps",[area(t=>t-k,3*k),area(t=>k-t,k)+area(t=>t-k,3*k,k)],[k,area(x=>k*x-x*x,k)],[`(x+${k})^2-${q}`,area(x=>PI*((x+k)**2-q))],[`${k}*x-x^2`,area(y=>PI*(k-y)**2,k)],[k,area(x=>k*x,3,1)],[area(t=>k+3*t*t,k),area(t=>k+3*t*t,k)/k]);
 cases("lhopital",[0,q/2],[k,exp(k)],[k**3,k**3/6],[b,k/b],[k,k],[k,0]);
 const sum=(f,end,start=1)=>Array.from({length:end-start+1},(_,j)=>f(j+start)).reduce((a,v)=>a+v,0);
 cases("sigma",[t,sum(j=>3*j+k,2*k,0)],[b*b,sum(j=>(j+1)**2,k)],[1/k,sum(j=>1/j/(j+1),2*k,k)],[k,sum(j=>(-1)**j*j,t)],[b,sum(j=>3*2**j,k+2,2)],[sum(j=>j,k),sum(j=>sum(x=>x,j),k)]);
 cases("ftc",[k**3,k**3-1],[2*k,-2*k/(1+q)],[`sin(x*x*${k})*x*2`,sqrt(2*PI/k)],[log(b),2*s],[area(x=>x**3+k,1,-1),(1+k)+(k-1)],[area(exp,log(k)),exp(log(k))]);
}
for(const [h,x,y] of [["functions",2,1],["limits",-1,0],["related",6,12*PI*2],["approximation",300,300*.1],["integral-apps",9,area(x=>2*x*x,3)/9],["lhopital",16,.75**2],["sigma",36,Array.from({length:7},(_,i)=>(4+i)**3).reduce((a,b)=>a+b)],["ftc",area(x=>x*x,3),4]])math(h,67,x,y);


for(let k=2;k<=6;k++){
 const b=k+1,q=k*k,g=9.8;
 function physical(h,units,...results){
   if(k===6&&!["measurement","vectors","gravitation","fluids"].includes(h))results.pop();
   results.forEach((v,j)=>{
     const p=find(h,3*(k-2)+j+1),u=units.split(" ")[j];
     assert.equal(p.units,u,p.id);
     assert(Math.abs(v-p.value)<1e-8,p.id);
     assert.equal(engine.grade(p,String(v),u).status,"correct",p.id);
     assert.equal(engine.grade(p,String(-v),u).status,"incorrect",p.id);
     if(u==="m")assert.equal(engine.grade(p,String(100*v),"cm").status,"correct",p.id);
   });
 }
 physical("measurement","m kg %",b*.01*500*k,(k+.25)*1000*b/1000,100*((100*k+b)/(100*k)-1));
 physical("vectors","N m N",-3*k+4*b,hypot(4*k-k,3*b),hypot(k+2*k*cos(2*PI/3),2*k*sin(2*PI/3)));
 physical("kinematics","m m m",b*sqrt(2*4.9*q/g),area(t=>3*t*t-k,b),area(t=>g*t,b,k));
 physical("forces","N N N",10*k*g+10*k*b,5*(k+b)/(1+k/b),k*g*(.6-.25*sqrt(1-.6**2)));
 physical("circular","m/s N m/s",sqrt(k*g/.4),10*k*(g-(2*k)**2/q),k*2*PI/(10/b));
 physical("energy","m/s m/s J",sqrt(2*(g*k-.25*g*k)),sqrt((100*k*b+k*100)/k),area(x=>k*x*x-2,3,1));
 physical("momentum","m/s N*s m/s",-k*3*b/b,20*k*b*.0005,(2*k+1)*(1+(k-b)/(k+b)));
 physical("rotation","rad J rad/s",area(t=>4*k*(1-t/b),b),.5*k*b*b+.5*k*4*(b/2)**2,3*b*k/b);
 physical("torque","N N*m N*m",k*g/2+.75*b*g,k*b+3,2*(10*k)*(b/200));
 physical("angular-momentum","rad/s kg*m^2/s kg*m^2/s",3*k*b/k,area(t=>4*t,b)-k,2*k-3*k*b);
 physical("gravitation","N h J",12*b/(1+k)**2,sqrt(b*b*q**3),100*k-100*k/b);
 physical("oscillations","s m/s^2 J",sqrt(q*b*b),b*(2*PI/(2*PI/k))**2,50*k*((.02*b)**2-(.01*b)**2));
 physical("waves","Hz m/s m",100*k+b,(2/k)*(3*b),1500*b/20);
 physical("fluids","kg N L/s",1000*(k-k*b/10),10*b*(PI*k*k/4)/(PI/4),k*(b/1000)*1000);
}


for(let i=0;i<10;i++){
 const n=i+5,k=i+2,r=["C","CC","CCC","CC(C)","CCCC","CC(C)C","C1CCC1","C1CCCC1","C1CCCCC1","CC(C)(C)"][i];
 const chain="C".repeat(n),base=r+"CC",aryl=r+"c1ccc";
 function group(h,...refs){
   if(i===9)refs.length=["spectra","aromatics","carbonyls","resonance"].includes(h)?5:4;
   refs.forEach((ref,j)=>{
     const p=find(h,i*6+j+1);
     if(p.kind==="choice"){
       const labels=Array.from(p.options,o=>o.label.slice(3));
       assert.equal(new Set(labels).size,4,p.id);
       const match=labels.filter(s=>String(ref)===s);
       assert.equal(match.length,1,p.id+" "+ref+" "+labels);
       for(const o of p.options)assert.equal(engine.grade(p,o.value).status,o.label.slice(3)===String(ref)?"correct":"incorrect",p.id);
       return;
     }
     const encode=smiles=>c.MoleculeStudio.encode([{smiles}]);
     assert(c.OCL.Molecule.fromSmiles(p.scheme.smiles).getAllAtoms()>0,p.id);
     if(p.kind==="molecule"){
       assert.equal(engine.grade(p,encode(ref)).status,"correct",p.id+" "+ref);
       assert.equal(engine.grade(p,encode(p.scheme.smiles)).status,"incorrect",p.id);
     }else{
       const rows=ref.map(smiles=>({structure:encode(smiles),arrows:""}));
       p.path.forEach((step,t)=>{
         assert.equal(c.ReactionSteps.evaluate(step,rows[t]).status,"correct",p.id);
         assert.equal(c.ReactionSteps.evaluate(step,rows[1-t]).status,"incorrect",p.id);
       });
       assert.equal(engine.grade(p,JSON.stringify({rows})).status,"correct",p.id);
     }
   });
 }
 group("structure",`2, 2, ${n+1}`,(2*(n+4)+2-(2*n-1)-1)/2,n+2*n-1,(n+2)*4+2*n+3+5,(2*(n+3)+2-2*n)/2-3,3*2+1);
 const root="pent hex hept oct non dec undec dodec tridec tetradec".split(" ")[i];
 group("groups",root+"an-2-one",n+"-hydroxy"+root+"anoic acid","ethyl "+root+"anoate",chain.slice(3)+"C(O)CC",chain+"C#N",chain+"=O");
 group("resonance","Original carbonyl oxygen","+1 and −1","C1 and C2=C3","Single then double","+1, zero pairs","First only");
 group("spectra",new Set(Array.from({length:n},(_,j)=>Math.min(j,n-1-j))).size,12*n+2*n+1+79,2*n*3,"Triplet and singlet",chain+"=O",chain+"C("+chain+")=O");
 const ratio=[10,.01,1000,.1,100,.001,10,100,.01,.1][i];
 group("acids",ratio,"10^"+(i+1),ratio>1?"1/"+(1+ratio):(1/ratio)+"/"+(1+1/ratio),"Z > X > Y",k+.477,"2,2-difluoro"+root+"anoic acid");
 group("conformations",10+i+5+i%4,10+i-(5+i%4),2*k/2,2*k+12-k,"Equatorial up, axial down","8 o’clock, 120°");
 group("stereo",i%2?"R, S":"S, R",i%2?"Z, Cl":"E, Cl",Math.round(50*(1+k*(i+1)/(10*k))),2**(k+1)/2,"25% S","Diastereomers");
 group("carbonyls",[base+"C=O",base+"C(O)=O"],[base+"C(O)C",base+"C(C)=O"],base+"C(C)(O)C=C",base+"C1OCCO1",base+"C(C)=C",base+"C=O");
 group("aromatics",aryl+"([N+]([O-])=O)cc1",r+"c1c(Br)cccc1",aryl+"(Cl)cc1",aryl+"(N)cc1","C2 and C6","2 and 4");
 group("reactions",[base+"CCO",base+"CC=O"],[base+"C(O)C",base+"C(C)=O"],base+"CCBr",base+"C(O)CBr",base+"C=O",base+"C1CO1");
 group("alkynes",[base+"CC=O",base+"CCO"],[base+"C(C)=O",base+"C(O)C"],base+"C#CCC",base+"C=C",base+"C(Br)(Br)C",base+"C(O)=O");
 group("substitution",[base+"CC#N",base+"CC(O)=O"],[base+"CBr",base+"CI"],base+"COC",base+"CSCC",r+"CC=C",base+"COC(C)=O");
}
assert.equal(seen.size,1700);
assert.equal(bank.length,5000);
console.log("Independent checks passed:",seen.size);

