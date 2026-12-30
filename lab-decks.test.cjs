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
for(const [deck,n] of [[synthesis,14],[physics,14],[recall,60]]){
 assert.equal(deck.length,100);
 assert.equal(new Set(deck.map(x=>x.q)).size,100);
 const counts=new Map();
 for(const row of deck){
   assert(hubs.some(h=>h.id===row.hub));counts.set(row.hub,(counts.get(row.hub)||0)+1);
   assert(!/undefined|NaN/.test(row.q));
 }
 assert.equal(counts.size,n);
 assert(Math.max(...counts.values())-Math.min(...counts.values())<=1);
}
for(const subject of new Set(hubs.map(h=>h.course)))assert.equal(recall.filter(r=>hubs.find(h=>h.id===r.hub).course===subject).length,20);
// Independent reference solutions use the student-visible data. Special-angle
// projections use triangles, conservation laws and direct vector components.
const rt=Math.sqrt,ux={0:1,30:rt(3)/2,45:1/rt(2),60:.5,120:-.5,135:-1/rt(2),150:-rt(3)/2,330:rt(3)/2,315:1/rt(2),300:.5};
const uy=d=>(d>180?-1:1)*rt(1-ux[d]**2);
let numerical=0,dirs=0;
for(const ex of physics){
 const [a,b,d,e]=ex.q.match(/-?\d+(?:\.\d+)?/g).map(Number);
 let v,ang;
 switch(ex.hub){
 case "measurement":{const vol=a/100*(b/100)*(d/100);v=[vol,e*.001/vol];ang=[];break}
 case "vectors":v=[a*ux[b]-d,a*uy(b),rt(a*a+d*d-2*a*d*ux[b])];ang=[b,180];break;
 case "kinematics":v=[b+d*e,(2*b+d*e)*e/2];ang=[0,d<0?180:0];break;
 case "forces":
 if(ex.q.includes("ramp")){const N=rt(49**2-24.5**2);v=[N,24.5+.2*N];ang=[30,270,120,210]}
 else{v=[a*ux[b],a*uy(b),a*d*uy(b)];ang=[b,270,90,180]}break;
 case "circular":v=[b/d,a*d*(b/d)**2];ang=[(e+90)%360,(e+180)%360];break;
 case "energy":{const work=d*b/100*b/200;v=[work,rt(2*work/a)];ang=[0,0];break}
 case "momentum":{const final=(a*b-d*e)/(a+d);v=[(a+d)*final,final,a*(final-b)];ang=[180,0];break}
 case "rotation":{const I=a*b*b/2;v=[I,d*e,I*d*(d*e*e/2)];ang=d<0?[270,270]:[90,90];break}
 case "torque":
 if(ex.q.includes("beam")){const T=-b*a/2-d*e;v=[T,-T/a];ang=[270,90]}
 else{v=[a*ux[b],-a*d*ux[b],-a*d*ux[b]/e];ang=[90,b]}break;
 case "angular-momentum":v=[a*e*uy(Number(ex.q.match(/at (\d+)°/)[1])),b*a*e*uy(Number(ex.q.match(/at (\d+)°/)[1]))];ang=[0,Number(ex.q.match(/at (\d+)°/)[1])];break;
 case "gravitation":{const R=b*1e6,omega=rt(398600000000000/R**3);v=[omega**2*R,omega*R];ang=[(a+270)%360,(a+180)%360];break}
 case "oscillations":v=[rt(d/a),-d*e/a,rt(d*(b*b-e*e)/a)];ang=e<0?[0,0]:[180,180];break;
 case "waves":{const freq=b*d/(2*a);v=[b/freq,freq];ang=[0,180];break}
 case "fluids":{const [rho,D,D2,u]=ex.q.replace("m³","m").match(/\d+/g).map(Number),w=u*D**2/D2**2;v=[w,rho*(w-u)*(w+u)/2];ang=[0,0];break}
 }
 assert.deepEqual(Array.from(ex.arrows,r=>r[1]),ang,ex.q);
 assert.equal(ex.steps.length,v.length);
 dirs+=ang.length;
 v.forEach((y,j)=>{
   const [label,key,reason]=ex.steps[j];
   assert(label&&reason&&Math.abs(key-y)<Math.max(1e-12,Math.abs(y)*1e-10),ex.q+" "+y+" "+key);
   assert(accept(+y.toPrecision(5),key)&&!accept(y?-y:1,key));numerical++;
 });
}
console.log("Independent physics checks",numerical,dirs);
// Construct reference structures from the transformation rather than reading the
// drawing key. Each pair below follows a distinct route through the hub.
const refs={
 reactions:[["BH₃","CCCCO","CCCC=O"],["oxymercuration","CCC(O)C","CCC(C)=O"]],
 alkynes:[["Disiamylborane","CCCC=O","CCCCO"],["HgSO₄","CCC(C)=O","CCC(O)C"]],
 substitution:[["NaCN","CCCC#N","CCCC(O)=O"],["PBr₃ → NaI","CCCBr","CCCI"]],
 carbonyls:[["chromic","CCC=O","CCC(O)=O"],["CH₃MgBr","CCC(O)C","CCC(C)=O"]],
 diels:[["ozonolysis → excess NaBH₄","C1=CCCCC1","C(=O)CCCCC=O","C(O)CCCCCO"],["Maleic anhydride cycloaddition → hot water → H₂/Pd","C1=CCC2C(C1)C(=O)OC2=O","C1=CCC(C(O)=O)C(C(O)=O)C1","C1CCC(C(O)=O)C(C(O)=O)C1"]],
 aromatic:[["workup → Ac₂O","C(O)c1ccncc1","C(OC(C)=O)c1ccncc1","C(OC(C)=O)C1CCNCC1"],["mild acid, heat → NaH → benzyl bromide","c1ccc[nH]1","c1ccc[n-]1","c1cccn1Cc1ccccc1"]],
 eas:[["Fe/HCl then base","C(=O)c1cccc([N+]([O-])=O)c1","C(=O)c1cccc(N)c1","C(O)c1cccc(N)c1"],["monobromination","c1ccc(NC(C)=O)cc1","c1cc(Br)c(NC(C)=O)cc1","c1cc(Br)c(N)cc1"]],
 nas:[["CuCN","c1ccc(C#N)cc1","c1ccc(CN)cc1","c1ccc(CNS(=O)(=O)c2ccccc2)cc1"],["BBr₃, water → excess NaBH₄","C(=O)c1ccc(OC)cc1","C(=O)c1ccc(O)cc1","C(O)c1ccc(O)cc1"]],
 carbonyl:[["PhMgBr","C([O-])c1ccccc1","C(O)c1ccccc1","C(=O)c1ccccc1"],["acetylide","C([O-])C#C","C(O)C#C","C(=O)C#C"]],
 acyl:[["Ethoxide, isolate ester → excess PhMgBr","C(OCC)(Cl)[O-]","C(OCC)=O","C(O)(c1ccccc1)c1ccccc1"],["Methoxide, isolate ester → excess PhMgBr","C(OC)(Cl)[O-]","C(OC)=O","C(O)(c1ccccc1)c1ccccc1"]],
 enolate:[["mild H₂/Pd → cold DIBAL","C(CC=C)C(OCC)=O","C(CCC)C(OCC)=O","C(CCC)C=O"],["acidify and heat → SOCl₂","C(Cc1ccccc1)(C(OCC)=O)C(OCC)=O","C(Cc1ccccc1)C(O)=O","C(Cc1ccccc1)C(N)=O"]],
 conjugate:[["Et₂CuLi, water → vinylmagnesium","C(=O)CCCC","C(O)(CCCC)C=C","C(O)(CCCC)CC"],["1,4 hydride","c1ccc(C(O)CC(C)=O)cc1","c1ccc(C=CC(C)=O)cc1","c1ccc(CCC(C)=O)cc1"]],
 amines:[["Ethylamine, remove water → reduce imine → propanoyl","c1ccc(C=NCC)cc1","c1ccc(CNCC)cc1","c1ccc(CN(CC)C(CC)=O)cc1"],["Br₂","CC(N)=O","CN","CNS(=O)(=O)c1ccc(C)cc1"]],
 spectra:[["selective pyrrole","c1ccc(@)[nH]1","c1ccc(@)n1Cc1ccccc1","C1CCC(@)N1Cc1ccccc1"],["MeMgBr, workup → PCC → Ph₃P=CH₂","c1ccc(C(C)O)cc1","c1ccc(C(C)=O)cc1","c1ccc(C(C)=C)cc1"]]
};
const special=[
 ["HBr","C=C[CH+]C","BrCC=CC"],
 ["Cyanide","c1ccccc1C([O-])C#N","c1ccccc1C(O)C#N"],
 ["acetylide","CCC(C)([O-])C#C","CCC(C)(O)C#C"]
];

let drawings=0,arrows=0;
for(const [i,x] of synthesis.entries()){
 const p=bank.find(q=>q.id===x.id),h=x.hub.replace("organic-chemistry-2-","");
 assert.equal(p.hub,x.hub);
 const group=x.q.split("R = ")[1],R={methyl:"C",ethyl:"CC","n-propyl":"CCC",isopropyl:"CC(C)"}[group];
 if(group)assert(p.prompt.includes("R = "+group+")")||p.prompt.includes("denotes "+group+"."),p.prompt);
 const j= +(p.title.startsWith("Markovnikov")||/Alkyne to ketone|Alcohol activation|Carbon extension|Diene to saturated|Unmask|Block and|Activated fluoride|sodium acetylide|methoxide|Malonate|Crossed aldol|One-carbon|Spectral carbon/.test(p.title));
 const [clue,...products]=i<3?special[i]:refs[h][j];
 assert.equal(new Set(x.options).size,3);
 assert.equal(x.options.filter(o=>o.includes(clue)).length,1,x.q);
 assert(x.options[x.key].includes(clue),x.q+" "+clue);
 assert.equal(p.path.length,products.length);
 const submission=products.map((suffix,k)=>{
   const smiles=i<3?suffix:R+suffix.replace("@",group==="isopropyl"?"C(C)C":R);
   const flow=i===0?["ab>h hx>x","cd>bc x>d"]:h==="acyl"?["n>c co>o","o>co cl>l"]:i<3||h==="carbonyl"?["n>c co>o","o>h hw>w"]:[];
   const row={structure:c.MoleculeStudio.encode([{smiles}]),arrows:""};
   const step=p.path[k];
   if(flow[k]){
     const paths=flow[k].split(" ").map(pair=>{const [from,to]=pair.split(">");return {from,to,bend:-1,electrons:2}});
     const encode=arrows=>JSON.stringify({version:1,steps:[{arrows}]});
     row.arrows=encode(paths);arrows+=paths.length;
     assert.notEqual(c.ReactionSteps.evaluate(step,{...row,arrows:encode(paths.map(a=>({...a,from:a.to,to:a.from})))}).status,"correct");
   }else assert(step.productOnly);
   assert.equal(c.ReactionSteps.evaluate(step,row).status,"correct",x.q+" "+smiles);
   assert.notEqual(c.ReactionSteps.evaluate(step,{...row,structure:c.MoleculeStudio.encode([{smiles:"CO"}])}).status,"correct");
   drawings++;
   return row;
 });
 assert.equal(c.ReactionSteps.grade(p,JSON.stringify({rows:submission})).status,"correct");
}
console.log("Verified products and directed electron pairs",drawings,arrows);


// Short answer anchors, in the stable order used by existing recall histories.
const keys=[
 "2x/(1+x²)|x eˣ − eˣ + C|Fd cos θ|r × mv|NaCN|BH₃|inconclusive|x − x²/2 + x³/3 − x⁴/4|dimethylcuprate|−78",
 "only 3|π/6|5.|=2.|two-sided|3/√(1−9x²)|minimum|nonnegative|4πr²|differentiabili",
 "3.02|ln|tan(4x)/4|1/6|0/0|n²|2x cos(x⁴) minus lower contribution cos(x²)|F(b)−F(a)|1.20×10³|A·B/‖B‖",
 "135°|2aΔx|vertical velocity|μₛN|mg cos θ|v²/r|k(x₁²−x₂²)/2|(m₁v₁+m₂v₂)/(m₁+m₂)|Δp|Icm+Md²",
 "xFy−yFx|doubles|√(GM/r)|2π√(m/k)|nv/(2L)|ρgh|parallel unhybridized|methyl propanoate|10⁴|delocalize",
 "connectivity|equatorial|S.|same side|trans-1,2|Lindlar|acetone|anti-periplanar|broad|3",
 "butanal|CH₃MgBr|deactivates|x ln x−x|a sin θ|sin⁴|B/(x−1)²+(Cx+D)/(x²+1)|p>1|No.|8π",
 "a/(1−r)|necessary and insufficient|term n+1|[−1,1)|1/(1−x)²|(n+1)!|r(θ)²/2|u × v|fₓ x′+fᵧ y′|fₓ(a,b)(x−a)+fᵧ(a,b)(y−b)",
 "s-cis|remain cis|two p electrons|four π electrons|propanoyl chloride|meta attack|ortho or para|CuCN|Ph₃P=CH₂|cyclic acetal",
 "carboxylate|RCH₂COOH|3-methylcyclohexanone|3-hydroxybutanal|N-methylpropan-2-amine|RCONH₂ becomes RNH₂|C2|ArCH₂OH|1/2|permanganate"
].flatMap(s=>s.split("|"));
assert.equal(keys.length,recall.length);
assert.deepEqual([...recall].filter((r,i)=>!r.a.toLowerCase().includes(keys[i].toLowerCase())).map(r=>r.a),[]);

