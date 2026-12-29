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
const reviewed=new Set();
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
   reviewed.add(id);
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
 // Independent cases for the remaining 29 families.
 // Construct a quadratic satisfying all three boundary conditions.
 const d=3*(1-b+a/2);
 verify("parts",4,integrate(x=>x*(a+2*d*(x-1))),integrate(x=>2*d*x*x));
 // Clearing both poles at -a, -b and comparing the leading coefficient.
 const simpleB=1/(a-b)**2;
 verify("fractions",1,1/(b-a),-simpleB);
 // Reciprocal coordinates on the unbounded density support.
 const unscaled=integrate(t=>t**(a-1),1/a);
 verify("improper",1,1/unscaled,integrate(t=>t**(a-2),1/a)/unscaled);
 verify("improper",3,integrate(()=>2,1)+integrate(()=>2,sqrt(a*a)));
 verify("improper",4,integrate(t=>t,1/a));
 // Integrate the geometric numerator to sum the difference of reciprocals.
 verify("comparison",1,integrate(x=>x===1?1:(1-x**a)/(a*(1-x))));
 let fixed=0,third;
 for(let i=1;i<=100;i++){fixed=(fixed+b)/a;if(i===3)third=fixed;}
 verify("comparison",2,fixed,Math.abs(fixed-third));
 verify("comparison",3,Math.exp(a)**b);
 const first=(-1)**(b+2)/(b+1)**a;
 verify("alternating",1,Math.sign(first),Math.abs(first));
 // Magnitudes asymptotic to 1/n, eventually decreasing. Central binomial
 // asymptotics give sqrt(pi*n)*(a/4)^n, so equality also diverges.
 verify("alternating",2,1,"conditional");
 verify("alternating",3,a*.25,a>=4?"divergent":"absolute");
 verify("alternating",4,Array.from({length:60},(_,i)=>a**-i).reduce((x,y)=>x+y),"divergent");
 // z=(x-b)/a. Series z^n/n, a*z^(n+1)/(n(n+1)), z^(n-1)/a, (-z)^n/n.
 for(const [j,ends] of ["[)","[]","()","(]"].entries()){
   const interval=a+"; "+ends[0]+(b-a)+","+(b+a)+ends[1];
   verify("power",j+1,[b,a],interval);
   const q=bank.find(p=>p.id==="calculus-2-power-round3-"+String(4*(a-2)+j+1).padStart(2,"0"));
   for(const wrong of [interval.replace(/[[(]/,ends[0]==="("? "[":"("),interval.slice(0,-1)+(ends[1]===")"?"]":")")]){
     assert.equal(c.CalculusCheck.check(q.checkpoints[1],wrong).status,"incorrect");
   }
 }
 // Square the polynomial for sqrt(1+ax) and require zero quadratic/cubic terms.
 const linear=a/2,quadratic=-(linear**2)/2;
 verify("taylor",1,-linear*quadratic);
 verify("taylor",2,[5/2,8/3,65/24,163/60][a-2]);
 verify("taylor",3,4,a*a*a*a/(4*3*2));
 verify("taylor",4,integrate(x=>1-x*x/6,1/a),integrate(x=>x**4/120,1/a));
 const speed=Math.hypot(1,2*a);
 verify("polar",1,speed,(2*a/(1+4*a*a))/speed);
 verify("polar",4,Math.hypot(a*(1-cos(PI)),a*sin(PI)),integrate(t=>Math.hypot(a*(1-cos(t)),a*sin(t)),2*PI));
 const cross=([i,j,k],[x,y,z])=>[j*z-k*y,k*x-i*z,i*y-j*x];
 const dot=(v,w)=>v.reduce((sum,x,i)=>sum+x*w[i],0);
 const v=[0,a,b],normal=cross(v,[-a,0,0]);
 verify("vectors",1,Math.hypot(...normal)/Math.hypot(...v)**3,dot(normal,[0,-a,0])/dot(normal,normal));
 // Minimize t²+(s−t)²+(s+a)² directly.
 verify("vectors",2,Math.hypot(-a/3,-a/3,a-2*a/3));
 verify("vectors",3,Math.abs(dot(cross([a,1,0],[0,b,1]),[1,0,2]))/6);
 const velocity=[a,0,0],acc=[-b,3,4];
 verify("vectors",4,dot(velocity,acc)/a,a**3/Math.hypot(...cross(velocity,acc)));
 const V=(x,y)=>PI*x*x*y;
 const dr=(V(a+1,b)-V(a-1,b))/2,dh=V(a,b+1)-V(a,b);
 verify("partials",1,dr,(dr+dh)*.01);
 const z=x=>sqrt(a*a+b*b-x*x);
 verify("partials",2,(z(a+.00001)-z(a-.00001))/.00002);
 const f=t=>t*t-t*(a*t)+1.5*(a*t)**2;
 verify("partials",4,f(1)+f(-1)-2*f(0));

}
const masses={C:12,H:1,O:16,F:19,Cl:35,Br:79,I:127};
for(const q of newQs.filter(p=>p.type==="Draw from spectra")){
 const formula=c.OCL.Molecule.fromSmiles(q.products[0].smiles).getMolecularFormula().formula;
 let total=0;
 for(const [,atom,n] of formula.matchAll(/([A-Z][a-z]?)(\d*)/g))total+=masses[atom]*Number(n||1);
 assert.equal(total,Number(q.title.split(" M ")[1]),q.id);
}
console.log("PASS independent numerical checks, spectrum masses, prompt uniqueness and math rendering");

// Identify the solved option by its meaning, independent of option position.
function question(h,i){
 const course=h.startsWith("calc:")?"calculus-2-":"organic-chemistry-2-";
 const id=course+h.replace("calc:","")+"-round3-"+String(i).padStart(2,"0");
 const q=newQs.find(x=>x.id===id);
 assert(q&&!reviewed.has(id),id);
 reviewed.add(id);
 return q;
}
function pick(h,i,expected){
 const q=question(h,i);
 const found=q.options.filter(o=>expected.test(o.label.slice(3)));
 assert.equal(found.length,1,q.id+" "+expected);
 assert.equal(engine.grade(q,found[0].value).status,"correct",q.id);
}
for(const [h,answer] of Object.entries({
 fractions:/^8$/,volume:/40π.2/,vectors:/^z = 0$/,partials:/y=x\^2/,polar:/^\$π\$$/,
 improper:/^Diverges$/,comparison:/^p > 1$/,taylor:/Only at zero/
}))pick("calc:"+h,17,answer);
const solved={
 diels:[/1,3,5-triene/,/^1$/,/Pendant vinyl/,/^Conrotatory$/, /^Conrotatory instead/,/same mixture/,/Both saturated and allylic/,/vinyl ether/],
 aromatic:[/crowding/,/^2$/,/disrupt the sextet/,/tetraene dication/,/^Inner shielded/,/^Five negative/,/^2$/,/HSQC/],
 eas:[/Slow σ-complex/,/^SO₃H$/,/ketone binds/,/^Acetylate N/,/^Butanoyl/,/^5$/,/^NBS/,/^Inductive withdrawal/],
 nas:[/^Benzyne$/,/2,6-dimethylbenzene/,/anionic σ/,/^Fluoride$/, /^3-Chloro/,/terminal diazonium nitrogen/,/hypophosphorous/,/tetrafluoroborate/],
 carbonyl:[/^Protect aldehyde/,/Hexafluoro/,/Geminal diol/,/^C=N–OH$/,/phosphine oxide/,/\(E\)-cinnamate/,/^Retention/,/^Dithiane/],
 acyl:[/^N-protected glycine/,/hydroxy carboxylate/,/^HCl$/, /^Ethanol$/, /chelated tetrahedral/,/^192$/,/Weaker sulfur/,/^2\/3$/],
 enolate:[/^3$/,/Planar intermediate/,/^Conjugation plus/,/scrambling/,/lowers carbonyl/,/PBr₃/,/^Oxygen$/, /^3-Oxobutanoic/],
 conjugate:[/^6$/, /^Six-membered β-keto/,/Deprotonation between/,/^Ethyl benzoate/,/^1,5-/,/CeCl₃/,/pyrrolidine enamine/,/α deprotonation/],
 amines:[/^5\.97$/, /^9\.75$/, /^100:1$/, /pyramidal inversion/, /^Butan-1-amine/, /Carbonyl oxygen/, /^Diethylamine$/, /^0$/],
 spectra:[/^1$/, /^CH₃CH₂CH₂OH$/, /Two-bond/,/close in space/, /^Two Br$/, /^C5$/, /^CH₃•$/, /^C₈H₉NO$/]
};
for(const [h,answers] of Object.entries(solved))answers.forEach((a,i)=>pick(h,i+1,a));

// Reference structures written from the opposite end or a different ring
// junction. Compare connectivity and formal charges, ignoring requested stereo.
const canonical=s=>{
 const mol=c.OCL.Molecule.fromSmiles(s);
 mol.stripStereoInformation();
 return mol.getIDCode();
};
let structures=0,arrows=0;
function structuresFor(h,i,start,...keys){
 const q=question(h,i);
 if(start)assert.equal(canonical(q.scheme.smiles),canonical(start),q.id+" substrate");
 const slots=q.products||q.path.map(s=>s.product);
 assert.equal(keys.length,slots.length);
 keys.forEach((k,j)=>{
   assert.equal(canonical(slots[j].smiles),canonical(k),q.id+" stage "+(j+1));
   structures++;
 });
 if(q.products){
   assert.equal(engine.grade(q,c.MoleculeStudio.encode(keys.map(smiles=>({smiles})))).status,"correct",q.id);
 }else{
   const moves=[["co>o","n>c"],h==="acyl"?["cl>l","o>co"]:["hw>w","o>h"]];
   q.path.forEach((s,j)=>{
     const pairs=Array.from(s.expected,m=>m.from+">"+m.to).sort();
     assert.deepEqual(pairs,moves[j],q.id);
     assert(s.expected.every(m=>m.electrons===2));
     arrows+=pairs.length;
   });
 }
}
for(let j=0;j<4;j++){
 const i=9+3*j;
 const R=["C","CC","C(C)C","c4ccccc4"][j];
 const Ph="c4ccccc4";
 const d="C=CC("+R+")=C";
 structuresFor("diels",i,d,"C1=C("+R+")CC2C(C1)C(=O)OC2=O");
 structuresFor("diels",i+1,d,"C1=C("+R+")CC(C(=O)OC)=C(C(=O)OC)C1");
 structuresFor("diels",i+2,d,"BrCC=C("+R+")CBr","BrCCC("+R+")CBr");
 structuresFor("aromatic",i,"c1c[nH]cc1","c1cn("+R+")cc1");
 structuresFor("aromatic",i+1,"c1ccncc1","c1ccc("+R+")nc1","C1CCC("+R+")NC1");
 structuresFor("aromatic",i+2,"c1ccoc1","c1cc("+R+")oc1C=O");
 const ket="c1ccccc1C(=O)"+R;
 structuresFor("eas",i,Ph,ket,"c1ccccc1C"+R);
 structuresFor("eas",i+1,"c1ccccc1OC","O=C("+R+")c1ccc(OC)cc1");
 structuresFor("eas",i+2,ket,"[O-][N+](=O)c1cc(C(=O)"+R+")ccc1");
 const Ar=["Cc1ccc(*)cc1","COc1cc(*)ccc1","Fc1ccc(*)cc1","Clc1cc(*)ccc1"][j];
 const ar=s=>Ar.replace("*",s);
 structuresFor("nas",9+j*2,ar("N"),ar("C#N"),ar("C(O)=O"));
 structuresFor("nas",10+j*2,ar("N"),ar("O"));
 const sn=group=>"[O-][N+](=O)c1cc(Cl)c("+group+")cc1";
 structuresFor("nas",17+j,sn("F"),sn(["N3CCCCC3","SCC","OC(C)C","N(C)C"][j]));
 const backbone=["CCC","C4CCCCC4C","CC(C)C(C)","Cc4ccc(cc4)C(C)"][j];
 for(const [k,append] of ["C=C","C#N"].entries()){
   structuresFor("carbonyl",i+k,null,backbone+"([O-])"+append,backbone+"(O)"+append);
 }
 structuresFor("carbonyl",i+2,backbone+"=O",backbone+"1OCCO1");
 const acyl=["CC","c3ccccc3","C(C)C","C3CCCC3"][j];
 for(const [k,nu] of ["CS",Ph+"O"].entries()){
   structuresFor("acyl",i+k,null,nu+"C(Cl)([O-])"+acyl,nu+"C(=O)"+acyl);
 }
 structuresFor("acyl",i+2,"ClC(=O)"+acyl,"CCC(=O)"+acyl,"CCC(O)"+acyl);
 structuresFor("enolate",i,ar("C(C)=O"),ar("C(O)=O"));
 structuresFor("enolate",i+1,ar("CBr"),ar("CC(C)(C(=O)OCC)C(=O)OCC"),ar("CC(C)C(O)=O"));
 structuresFor("enolate",i+2,ar("C(C)=O"),ar("C(=O)CBr"),ar("C(=O)COC(C)=O"));
 const enone=ar("C2=CC(=O)CCC2");
 structuresFor("conjugate",i,enone,ar("C2(CC)CC(=O)CCC2"));
 structuresFor("conjugate",i+1,enone,ar("C2=CC(O)(CC)CCC2"));
 structuresFor("conjugate",i+2,ar("C=O"),ar("C(O)C2CCCC2=O"),ar("C=C2CCCC2=O"));
 structuresFor("amines",i,ar("C(N)=O"),ar("N"));
 structuresFor("amines",i+1,ar("C=O"),ar("C=NC(C)(C)C"),ar("CNC(C)(C)C"));
 structuresFor("amines",i+2,ar("C=O"),ar("C(N)C#N"),ar("C(N)C(O)=O"));
 const para=["F","Cl","Br","I"][j]+"c1ccc(cc1)";
 ["C(C)=O","OCC","C(=O)OC"].forEach((side,k)=>structuresFor("spectra",i+k,null,para+side));
}
assert.equal(reviewed.size,400);
console.log({reviewed:reviewed.size,structures,arrows});

// Explicit negative controls for the previous nested ring-closure bug.
let rejected=0;
for(const q of newQs.filter(q=>q.hub==="organic-chemistry-2-conjugate"&&q.products)){
 for(const [i,item] of q.products.entries()){
   const broken=q.products.map((p,j)=>j===i?{smiles:item.smiles.replaceAll("c2","c1")}:p);
   assert.equal(engine.grade(q,c.MoleculeStudio.encode(broken)).status,"incorrect",q.id);
   rejected++;
 }
}
assert.equal(rejected,16);
assert.equal(structures,176);
assert.equal(arrows,64);
console.log("PASS all 16 former ring errors rejected");
