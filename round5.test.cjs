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
  "university-practice.js","round2-calculus.js","round2-chemistry.js","round3-calculus.js","round3-chemistry.js","round4-calculus.js","round4-chemistry.js","round5.js","scope.js",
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

const fresh=bank.filter(p=>p.id.includes("-round5-"));
assert.equal(fresh.length,327);
for(const [course,[code]] of Object.entries(c.RoundFive.courses)){
 const total=bank.filter(p=>p.subject===course).length;
 const n=fresh.filter(p=>p.subject===course).length;
 assert.equal(total,Math.ceil((total-n)/100)*100);
 c.browseEngineeringSet(code,10);
 assert.deepEqual([...c.filtered()].map(p=>p.id).sort(),[...fresh].filter(p=>p.subject===course).map(p=>p.id).sort());
 const counts=hubs.filter(h=>h.course===course).map(h=>h.problems.filter(id=>id.includes("-round5-")).length);
 assert(Math.min(...counts)>0&&Math.max(...counts)-Math.min(...counts)<=1);
 console.log(course,total,n,counts.join(","));
}
for(const p of fresh){
 assert.equal(bank.filter(x=>x.prompt===p.prompt).length,1,p.id);
 assert(p.hint&&p.commonTrap&&p.steps.length>=2&&p.source.includes("https:")&&!p.solution.includes("undefined"),p.id);
 const text=p.prompt+p.solution;
 assert.equal((c.StudioStem.render(text).match(/<math/g)||[]).length,(text.match(/\$/g)||[]).length/2,p.id);
 if(p.kind==="expression"){
   assert(c.CalculusCheck.preview(p.mathKey,p).html.includes("<math"));
   assert.equal(engine.grade(p,p.mathKey).status,"correct",p.id);
   assert.notEqual(engine.grade(p,"0").status,"correct",p.id);
 }
}
const tested=new Set();
function group(h,...values){
 const rows=fresh.filter(p=>p.hub===h);
 assert.equal(rows.length,values.length,h);
 rows.forEach((p,i)=>{
   const v=values[i],id=p.id;
   assert(!tested.has(id));tested.add(id);
   if(p.kind==="molecule"){
     const refs=v.split("|").map(smiles=>({smiles}));
     assert.equal(engine.grade(p,c.MoleculeStudio.encode(refs)).status,"correct",id+" "+v);
     assert.equal(engine.grade(p,c.MoleculeStudio.encode(refs.map(()=>({smiles:"C"})))).status,"incorrect",id);
     if(p.scheme)assert(c.OCL.Molecule.fromSmiles(p.scheme.smiles).getAllAtoms()>0);
   }else if(p.kind==="choice"){
     assert.equal(new Set(p.options.map(o=>o.label.slice(3))).size,4);
     assert.equal(p.options.filter(o=>(Number.isInteger(+v)?o.label.slice(3)===v:o.label.slice(3).startsWith(v))).length,1,id);
     for(const o of p.options)assert.equal(engine.grade(p,o.value).status,(Number.isInteger(+v)?o.label.slice(3)===v:o.label.slice(3).startsWith(v))?"correct":"incorrect",id);
   }else{
     assert.equal(engine.grade(p,String(v),p.units).status,"correct",id+" "+v);
     assert.notEqual(engine.grade(p,"-("+v+")",p.units).status,"correct",id);
     if(p.kind==="number"){
       assert(Math.abs(p.value-v)<1e-7,id);
       assert.equal(engine.grade(p,String(-v),p.units).status,"incorrect",id);
       if(p.units==="m")assert.equal(engine.grade(p,String(100*v),"cm").status,"correct");
     }
   }
 });
}
group("functions",3,4,5,6);
group("limits",.75,.5,.375,.3);
group("continuity",-5,-4,-3,-2);
group("derivatives",...[2,3,4].map(k=>k+"*(1+ln(x))*exp("+k+"*x*ln(x))"));
group("critical",-2,-3,-4);
group("integration","7/6","15/8","31/10");
group("related",...[2,3,4,5].map(h=>h/(Math.PI*(h/2)**2)));
group("approximation",2,3,4,5);
group("integral-apps",6.5,12.5,20.5,30.5);
group("lhopital",2,4.5,8,12.5);
group("sigma",112,330,728,1360);
group("ftc",63,251,1011,4067);
group("measurement",.08,.6,.12,2.025,.16,4.8,.2);
group("vectors",8,-15,12,-13,16,-11,20);
group("kinematics",1+Math.sqrt(5),-4,(3+Math.sqrt(33))/2,-9,2+Math.sqrt(12),-16,(5+Math.sqrt(65))/2);
group("forces",2.6,20/6,3.2/3,2.5,.3,2,-.16);
group("circular",Math.sqrt(20),5,Math.sqrt(30),10/3,Math.sqrt(40),2.5,Math.sqrt(50));
group("energy",2,8,7,42,14,112,23);
group("momentum",18,-14,21.6,-21,24,-28,180/7);
group("rotation",.34,1.8,.51,2.7,.68,3.6,.85);
group("torque",-6,-19,-9,-21,-12,-23,-15);
group("angular-momentum",9.6,-20,96/11,-30,8,-40,96/13);
group("gravitation",Math.sqrt(18e6),Math.sqrt(2e6),Math.sqrt(12e6),Math.sqrt(3e6),3000,2000,Math.sqrt(7.2e6));
group("oscillations",.8,2*Math.PI/5,1.2,6*Math.PI/10,1.6,8*Math.PI/10,2);
group("waves",127.5,75,85,112.5,63.75,150,51);
group("fluids",31,1500,39,4000,47,7500,55,12000);


group("structure","2","8");
group("groups","3-hydroxyprop","4-methylpent");
group("acids","10⁶","31.6");
group("resonance","1.5","+1, −1");
group("conformations","2","cis dieq");
group("stereo","E","3");
group("reactions","Propanone and ethanal","7.39");
group("alkynes","Hex-2","Pentanal");
group("substitution","1","1.5");
group("spectra","3","Butanal");
group("carbonyls","EtMg","Alcohol carbon");
group("aromatics","Cyclopentadienyl anion","Nitrate then brominate");
const {sin,cos,log,exp,PI,atan}=Math;
function integral(f,max=1,min=0){
 const n=8192,h=(max-min)/n;
 let s=f(min)+f(max);
 for(let i=1;i<n;i++)s+=(i%2?4:2)*f(min+h*i);
 return s*h/3;
}
function families(h,one,two,bonus=[]){
 const vals=[];
 for(let a=2;a<=5;a++){
   vals.push(one(a));
   if(a<5)vals.push(two(a));
 }
 group("calculus-2-"+h,...vals,...bonus);
}
families("parts",a=>integral(x=>x*atan(a*x)),a=>integral(x=>x**a*log(x)**2,Math.E,1));
families("trig",a=>integral(x=>sin(x)**a*cos(x)**3,PI/2),a=>integral(x=>(a*a+x*x)**-2,a));
families("fractions",a=>integral(x=>1/(x+a)/(1+x*x)),a=>a,[1-1/9]);
families("improper",a=>integral(t=>2*(1-t*t)**a),a=>exp(log(2)/a));
families("volume",a=>PI*integral(t=>(9-(2+t)**2)*a*t**(a-1)),a=>2*PI*integral(x=>x*(x-x**a)),[3*PI*(1+4/3)*2]);
const sum=f=>Array.from({length:150},(_,j)=>f(j+1)).reduce((a,b)=>a+b);
families("comparison",a=>Array.from({length:a},(_,i)=>1/(i+3)/a).reduce((x,y)=>x+y),a=>sum(n=>n/(a+1)**n));
families("alternating",a=>{let n=0;while((n+1)**a<=(a+1)**a)n++;return n},a=>sum(n=>(-1)**(n-1)*n/a**n));
families("power",a=>Math.sqrt(a*a),a=>-1/(3*a+1),[4]);
families("taylor",a=>[0,0,1/10,-1/42,1/216,-1/1320][a],a=>{let v=1;for(let i=1;i<=2*a;i++)v/=(2*i);return v});
families("polar",a=>integral(t=>4.5*cos(a*t)**2,PI/(2*a),-PI/(2*a)),a=>[0,0,2,12,48][a]);
families("vectors",a=>Math.hypot(0,a,-1)/Math.hypot(0,1,a)**3,a=>Math.hypot(0,2*a,-2*a)/3);
families("partials",a=>exp(a)*(a*a+2*a),a=>-.6*(2*a-1)-.8*a);


function draw(h,one,two,bonus=[]){
 const vals=[];
 for(const r of ["CC","CCC","C5CCCC5","C5CCCCC5"]){
   vals.push(one(r));
   if(r!=="C5CCCCC5")vals.push(two(r));
 }
 group("organic-chemistry-2-"+h,...vals,...bonus);
}
draw("diels",r=>r+"C1=CCC(C#N)=C(C#N)C1",r=>r+"C(=O)CCCCC=O",["c1ccccc1C(=C)C=C"]);
draw("aromatic",r=>r+"c1ccc(OCc2ccccc2)cc1|"+r+"c1ccc(O)cc1",r=>r+"C(=O)CCC=O");
draw("eas",r=>r+"c1ccc(Br)cc1|OC(=O)c1ccc(Br)cc1",r=>r+"OC(=O)c1cc([N+]([O-])=O)ccc1");
draw("nas",r=>r+"C(=O)c1ccc(N2CCCC2)cc1|"+r+"C(O)c1ccc(N2CCCC2)cc1",r=>r+"Oc1ccc(C#N)cc1",["Cc1ccc(O)cc1"]);
draw("carbonyl",r=>r+"C(C)=C|"+r+"C(C)CO",r=>"CCOC(OCC)"+r);
draw("acyl",r=>"O=C"+r+"|c1ccccc1C(O)"+r,r=>"O1CCN(C(=O)"+r+")CC1");
draw("enolate",r=>"CCOC(=O)C(C)"+r+"|OC(=O)C(C)"+r,r=>"COC(=C)"+r);
draw("conjugate",r=>r+"C(=O)CCC|"+r+"C(=C)CCC",r=>"CCOC(=O)CC(=O)"+r);
draw("amines",r=>"O=C(c1ccccc1)NC"+r+"|c1ccccc1CNC"+r,r=>"NC"+r+"|CC(=O)NC"+r);
draw("spectra",r=>r+"c1ccc("+r+")[nH]1",r=>r+"c1ccc("+r+")o1");
assert.equal(tested.size,327);
console.log("Independent answers verified",tested.size);

