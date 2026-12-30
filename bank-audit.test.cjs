// Run with the source site's saved HTML as argument 1 to include the
// remotely loaded physics explanations. Without it only their index is tested.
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
const variants={
  q0:"f′(x)=648x^7+648x^5+216x³+24x",
  "A-7":"y=x-1","B-7":"2*x+1","C-7":"(3x+5)/4",
  "A-8":"x(x^2-2)cos x + (3x²-2)sin x",
  "A-10":"dy/dx=5(1+sin(x^2))^4*cos(x²)*2x",
  "A-11":"ln(3)*3^(x*(x-1))*(2x-1)",
  "A-13":"3sin(3x)/cos(3x)^2 - 2/sin²(2x)",
  "A-15":"C + x(2x²+3) - 4ln|x| + 17",
  "A-16":"2e^(2x)-tan(x)+3sin(x)+C",
  "A-17":"arctan(x/2)/2+C",
  "A-18":"(5+x^4)*sqrt(x^4+5)/6+C",
  "A-21":"atan(1)","A-22":"cos((x^2)^3)*2x",
  "B-9":"-sin(x)/(1+x^2) - (2x*cos(x))/(1+x^2)^2",
  "B-10":"e^(2x)*(e^(2x)+1)^(-1/2)",
  "B-11":"2^(sin(x)) + x*cos(x)*ln(2)*2^(sin(x))",
  "B-12":"4*x^3/ln(5)/(1+x^4)",
  "B-14":"-3x²/√(1-x^6)",
  "B-15":"2x*sqrt(x)+2/x+c","B-16":"2^x/ln(2)+4cos(x)+1/cos(x)+C",
  "B-17":"-acos(x/3)+C","B-18":"log(2+sin x)+C",
  "B-22":"-cos(x)√(1+sin^4(x))","B-23":"2(sin(4x²)-x*sin(x^4))",
  "C-8":"ln(x)/(2sqrt(x))+1/sqrt(x)",
  "C-10":"-3cos(2x-1)*sin(4x-2)",
  "C-12":"1/(x*(ln(3)+ln(x)))",
  "C-13":"-2x*cos(x^2)/sin(x^2)^2-5cos(5x)",
  "C-14":"2x²/(1+x^4)+arctan(x²)",
  "C-15":"x^5+4√x-ln x+C","C-16":"-3/e^x-2cot(x)-sin(3x)/3+C",
  "C-17":"2atan(3x)+C","C-18":"ln^4(x)/4+C","C-21":"π/6",
  "v4-6":"-1/e^3","v4-7":"4+4ln(2)","v4-8":"-8/10",
  "v4-15":"4x ln x","v4-16":"ln(4)/2","v4-18":"2*pi/15",
  "v2-119":"e-1","v3-24":"sqrt(2)"
};
assert.equal(bank.filter(p=>p.sourceId).length,606);
assert.equal(bank.filter(p=>["acs","orf"].includes(p.paper)).length,78);
const shorthand=c.StudioStem.render(String.raw`$$\tfrac12gt^2\approx3$$`);
assert(shorthand.includes("<mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac>")&&shorthand.includes("≈"));
const primitives={
 "Break a logarithmic product":"x^3*ln(x)/3-x^3/9",
 "Reduce an odd power":"cos(x)^5/5-cos(x)^3/3",
 "Separate the quadratic numerator":"ln(x^2+4)+3atan(x/2)/2",
 "Repeated parts":"-(x^2+2x+2)*exp(-x)",
 "Log power":"x*(ln(x)^2-2ln(x)+2)",
 "Cyclic primitive":"exp(2x)*(2cos(3x)+3sin(3x))/13",
 "Secant pairing":"tan(x)^4/4+tan(x)^6/6",
 "Repeated pole":"2ln(x-1)-5/(x-1)"
};
if(process.argv[2]) c.PhysicsFinals.ingest(fs.readFileSync(process.argv[2],"utf8"));
function sample(s){
 if(s.format==="test")return "divergent; limit comparison";
 if(s.id==="calculus-2-comparison-set-5")return "(1,2)";
 const b=s.brackets||"(]";
 if(s.indefinite)return primitives[s.title]+"+C";
 if(s.format==="interval")return s.expected[0]+"; "+b[0]+s.expected.slice(1).join(",")+b[1];
 if(Array.isArray(s.expected))return s.expected.map(v=>v==="primitive"?"4^(1-p)/(1-p)":v).join(s.format==="tuple"?",":";");
 return s.mathKey||s.expected;
}
const arrows=steps=>c.MechanismStudio.encode({version:1,steps:steps.map(s=>({arrows:s.expected}))});
const reverse=s=>({...s,expected:s.expected.map(a=>({...a,from:a.to,to:a.from}))});
const draw=products=>c.MoleculeStudio.encode(products.map(p=>({...p,smiles:c.OCL.Molecule.fromSmiles(p.smiles).toSmiles()})));
let fails=0,probes=0,steps=0;
const tally={};
for(const p of bank){
 const id=p.id;
 tally[p.kind]=(tally[p.kind]||0)+1;
 function probe(raw,status="correct"){
  probes++;
  const result=engine.grade(p,raw,p.units);
  assert.equal(result.status,status,id+" "+String(raw).slice(0,70)+" "+result.message);
 }
 try{
  assert(p.solution&&!/\bNaN\b/.test(p.solution),id);
  if(process.argv[2]&&p.sourceId){
   assert(p.q?.explain&&p.q.hint&&p.q.official&&!p.q.flagged,id);
   assert.equal(p.q.self_answer.toUpperCase(),p.answer[0],id);
  }
  const published=p.solution.match(/(?:Answer — |Correct choice: |Keyed answer · |^Answer )([ABCDE])\b/);
  if(published)assert(p.answer.includes(published[1]),id);
  const fields=[p.solution,p.hint,p.setup,p.calculate,p.prompt,p.clarify,...(p.options||[]).map(o=>o.label),
   ...(p.checkpoints||[]).flatMap(s=>[s.ask,s.reason])];
  for(const field of fields)assert(!/[\\$]/.test(c.StudioStem.render(field)),id+" unrendered formula");
  if(id==="org-f3-Q8")assert(!p.keyScan&&p.solution.includes("same achiral ether"),id);
  if(p.q&&id==="RPI-E2-F24-Q9")assert(p.solution.includes("6513"),id);
  if(p.q&&id==="RPI-E1-F17-Q16")assert(p.solution.includes("no listed pair"),id);
  if(p.options?.length){
    assert(p.options.some(o=>p.answer.includes(o.value||o)),id);
    for(const o of p.options)probe(o.value||o,p.answer.includes(o.value||o)?"correct":"incorrect");
  }
  if(p.tool==="math"&&!p.checkpoints&&c.CalculusCheck.enabled(p))probe(sample(p));
  else if(p.kind==="expression")probe(variants[id.replace(/^cf-/,"")]);
  else if(p.kind==="number"){probe(String(p.value));probe(String(p.value+Math.abs(p.value)+11),"incorrect");}
  else if(p.kind==="text"){assert(p.answer.length,id);for(const a of p.answer)probe(a);}
  else if(p.kind==="rubric")probe("Written solution","self");
  else if(p.kind==="calculusSteps"){
   const answers=p.checkpoints.map(s=>{
    steps++;
    assert(s.ask&&s.reason,id);
    const a=sample(s);
    assert.equal(c.CalculusCheck.check(s,a)?.status,"correct",id+" "+a);
    assert.notEqual(c.CalculusCheck.check(s,"11019")?.status,"correct",id);
    return a;
   });
   probe(JSON.stringify({answers}));
  }else if(p.products){
   probe(draw(p.products));
   probe(c.MoleculeStudio.encode(p.products.map(()=>({smiles:"[Xe]"}))),"incorrect");
  }else if(p.mechanismSteps){
   probe(arrows(p.mechanismSteps));
   p.mechanismSteps.forEach((s,i)=>{
    steps++;
    assert(c.MechanismStudio.validGraph(s.graph));
    probe(arrows(p.mechanismSteps.map((v,j)=>i===j?reverse(v):v)),"incorrect");
   });
  }else if(p.path){
   const rows=p.path.map(s=>{
    steps++;
    assert(s.reason&&s.instruction,id);
    if(s.productOnly){
      const row={structure:draw([s.product]),arrows:""};
      assert.equal(c.ReactionSteps.evaluate(s,row).status,"correct",id);
      assert.equal(c.ReactionSteps.evaluate(s,{structure:draw([{smiles:"C"}])}).status,"incorrect",id);
      return row;
    }
    const row={structure:draw([s.product]),arrows:arrows([s])};
    assert(c.MechanismStudio.validGraph(s.graph));
    assert.equal(c.ReactionSteps.evaluate(s,row).status,"correct",id+" "+s.product.smiles);
    assert.equal(c.ReactionSteps.evaluate(s,{...row,arrows:arrows([reverse(s)])}).status,"incorrect",id);
    return row;
   });
   probe(JSON.stringify({rows}));
  }else assert.equal(p.kind,"choice");
  if(id==="cf-C-12")probe("1/(x*sqrt(ln(3x))^2)");
  if(id==="q1")probe("1.98","incorrect");
  if(["q18","q19","v2-55","v2-128","v2-158","v2-160","v2-161"].includes(id))probe(String(p.value+0.001),"incorrect");
 }catch(e){fails++;console.error(id,e.message.slice(0,160));}
}
console.log({questions:bank.length,probes,steps,tally,fails});
assert.equal(fails,0);
