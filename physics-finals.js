/* Exam index from jmdwest-ctrl. Read the published JSON only, never execute source scripts. */
window.PhysicsFinals = (() => {
  const url = "https://jmdwest-ctrl.github.io/rpi-physi-practice/";
  const {topics,sources,rows} = PhysicsIndex;
  const hubs = "vectors kinematics kinematics forces forces circular energy energy momentum rotation torque angular-momentum torque gravitation oscillations waves waves".split(" ");
  const setups = [
    "Resolve vectors along common axes. Keep guard digits until the last step.",
    "Choose a positive direction. Relate displacement, velocity and acceleration over each time interval.",
    "Write separate horizontal and vertical equations with a shared time. Label the reference frame.",
    "Isolate the object and draw external forces. Project ΣF = ma onto each axis.",
    "Use one force diagram per mass. Link their accelerations and check the friction limit.",
    "Take inward as positive. Set the net radial force equal to mv²/r.",
    "Use W = ∫F·dr and net work = ΔK. Power is the rate of work.",
    "Compare K + U at the endpoints and include work from nonconservative forces.",
    "Choose the system boundary. Compare its momentum change with the external impulse.",
    "Identify the rotation axis. Use I = Σmr² and relate linear motion to angular motion.",
    "Choose a pivot and sum signed torques. For rolling without slipping, v = ωR.",
    "Choose a fixed origin. Check external torque before conserving angular momentum.",
    "Set both net force and net torque to zero. Pick a pivot that eliminates an unknown.",
    "Draw the radial direction and measure r from the center. Use g = GM/r².",
    "Measure displacement from equilibrium. Compare the restoring acceleration with −ω²x.",
    "Relate speed, wavelength and frequency using v = fλ. Mark nodes and boundaries.",
    "Identify the medium and relative motion. For interference, compare path difference with wavelength."
  ];
  const entries = rows.map(([id,n,count,key,dup,type,difficulty,keywords,measurement]) => {
    const sourceId=id.slice(4,id.lastIndexOf("-Q")), topic=n===0?(measurement?"Units, precision and significant figures":"Vectors and components"):topics[n][0];
    return {id,sourceId,n,dup:dup||id,subject:"Physics I",topic,subtopic:topic,hub:measurement?"measurement":hubs[n],
      title:sources[sourceId]+" · Q"+id.split("-Q")[1],prompt:id==="RPI-E1-F17-Q16"?"The original wording is imprecise. Identify the two equal and opposite pulls transmitted to the masses by the same ideal rope, then explain whether they are strictly a third-law pair.":topic,
      type,difficulty,keywords,minutes:4,kind:"choice",units:"",
      options:Array.from("ABCDE".slice(0,count)),answer:[key.toUpperCase()],
      source:"RPI Physics I · "+sources[sourceId]+" via jmdwest-ctrl",objective:topic,
      clarify:"Choose one listed answer. Use any shared figure or instructions above the question.",
      setup:measurement?"Track units and precision. For sums check decimal places, for products check significant figures.":setups[n],calculate:"Check the sign, dimensions and limiting cases before comparing choices.",
      rubric:["Identify the relevant physical principle","Explain why your chosen option follows"],
      hint:"Loading hint…",solution:"Loading explanation…"};
  });
  bank.push(...entries);
  const esc = s => String(s||"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const sourceLink='<a href="'+url+'" target="_blank" rel="noopener">View source ↗</a>';
  let ready=false, pending, selected="PF";
  // Keep guard digits and distinguish velocity from speed in the imported solutions.
  const corrections={
    "RPI-E2-F18-Q8": [["See the note: the exact", "The exact"], ["\\sqrt5=2.2", "\\sqrt5\\approx2.2"]],
    "RPI-E3-F24-Q11": [["the 1 km difference is rounding.", "the calculated height is about 271.18 km, so 272 km is a nearest-choice answer only."]],
    "RPI-E1-S17-Q11": [["28.3^2", "800"], ["40\\cos45^\\circ=28.3","40\\cos45^\\circ=20\\sqrt2\\approx28.3"]],
    "RPI-E1-S17-Q12": [["28.3^2", "800"], ["40\\cos45^\\circ=28.3","40\\cos45^\\circ=20\\sqrt2\\approx28.3"]],
    "RPI-E1-F17-Q15": [["63.8(9.8+2.50)=784", "(625/9.8)(9.8+2.50)\\approx784"]],
    "RPI-E2-F17-Q11": [["0.185}=325", "0.1849}\\approx325"]],
    "RPI-E2-F17-Q20": [["2(2.11)", "2(12/5.7)"], ["=\\frac{4.21}{0.25}=17", "\\approx16.84\\approx17"]],
    "RPI-E2-F17-Q21": [["311.3}{31.77+400.0}=0.7211", "311.346}{31.77+400.0}\\approx0.7211"]],
    "RPI-E3-F17-Q5": [["{0.0358}=55.8", "{0.100/3+0.0025}\\approx55.8"]],
    "RPI-E3-F17-Q25": [["{158}{20.0}=7.91", "{\\sqrt{25000}}{20.0}\\approx7.91"]],
    "RPI-E2-S18-Q15": [["-55+52.0", "-55+51.96"]],
    "RPI-E1-F18-Q13": [["4.00(1.41)=5.66", "4.00(8\\sqrt3/9.8)\\approx5.66"]],
    "RPI-E1-F18-Q22": [["220(9.8)(0.423)=911", "220(9.8)\\sin25^\\circ\\approx911"]],
    "RPI-E1-S19-Q9": [["(2.73)^2=36", "(60/22)^2\\approx36.45\\approx36"]],
    "RPI-E1-S19-Q16": [["\\frac{39.2-14.7-10.2}{3.00+4.00}=\\frac{14.3}{7.00}=2.05", "\\frac{39.2-14.7-5.88\\sqrt3}{7.00}\\approx2.04508\\approx2.05"]],
    "RPI-E1-S19-Q20": [["12.6^2}{1.0}=39.5", "(4\\pi)^2}{1.0}\\approx39.5"]],
    "RPI-E1-F19-Q11": [["17.6", "17.6424"], ["28.1", "28.1244"], ["24.5", "24.4019"], ["=4.29", "\\approx4.29"]],
    "RPI-E1-F19-Q23": [["160(8.00)(0.866)=1109", "640\\sqrt3\\approx1108.51"], ["=65$", "=65.1$"], ["65-1109=-1044", "65.1-640\\sqrt3\\approx-1043.41"]],
    "RPI-E2-F19-Q22": [["12.0(2.72)=32.7", "12.0(49/18)\\approx32.7"]],
    "RPI-E2-F19-Q24": [["9.8(3.46)}=5.83", "19.6\\sqrt3}\\approx5.83"], ["{5.83}{0.600}=9.71", "{\\sqrt{19.6\\sqrt3}}{0.600}\\approx9.71"]],
    "RPI-E3-F19-Q8": [["998=199.5", "998.2944\\approx199.5"], ["{798}{98.0}=8.15", "{1250\\sin53^\\circ-199.5}{98.0}\\approx8.15"]],
    "RPI-E3-F19-Q20": [["0.0479(28.1)^2=37.9", "(0.115/2.40)(37.0\\cdot0.760)^2\\approx37.9"]],
    "RPI-E1-S20-Q13": [["=\\frac{17.32+18.42}{9.8}=3.64", "\\approx3.647"], ["choice (E).", "closest to 3.64 s, choice (E)."]],
    "RPI-E1-S20-Q20": [["=\\frac{26.0-10.5}{34}=\\frac{15.5}{34}=0.45", "=\\frac{15\\sqrt3-10.5}{34}\\approx0.4553"], ["choice (C).", "closest to 0.45, choice (C)."]],
    "RPI-PF-Q25": [["The speed is", "Speed is positive. For signed velocity, set the phase derivative to zero, so $1/T+v_x/\\lambda=0$ and"], ["v=\\frac\\lambda T=\\frac{90}{0.87}=103", "v_x=-\\frac\\lambda T=-\\frac{90}{0.87}\\approx-103"]],
    "RPI-PF-Q29": [["14(9.8-6.32)=48.8", "14(9.8)(32/90)\\approx48.8"]],
    "RPI-E1-F24-Q17": [["\\frac{27.1-14.7-10.2}{3.00+2.77}=\\frac{2.27}{5.77}=0.392", "\\frac{27.146-14.7-5.88\\sqrt3}{5.77}\\approx0.39195\\approx0.392"]],
    "RPI-E2-F24-Q9": [["6512", "6513"], ["480}=13.6", "480}\\approx13.6"]],
    "RPI-E3-S25-Q10": [["1.357", "1.35647"]]
  };
  function ingest(html) {
    const mark="window.BANK=", pos=html.indexOf(mark);
    if(pos<0) throw Error("Bank unavailable");
    const data=JSON.parse(html.slice(pos+mark.length,html.indexOf("</script>",pos)).trim().replace(/;$/,""));
    const questions=new Map(data.questions.map(q=>[q.id,q])), groups=new Map(data.groups.map(g=>[g.id,g]));
    const prepared=entries.map(p=>{
      const q=questions.get(p.id), g=groups.get(q.group);
      if(q.answer.toUpperCase()!==p.answer[0] || q.choices.map(c=>c.letter).join("").toUpperCase()!==p.options.join("") || !g || !q.stem.length || !q.explain) throw Error("Exam changed");
      for(const [before,after] of corrections[p.id]||[])q.explain=q.explain.replaceAll(before,()=>after);
      if(p.id==="RPI-E1-F17-Q16"){
        q.hint="Identify the body exerting each force and the body it acts on. The ideal lower rope has zero net force.";
        q.explain="The exam intends (E). The lower rope pulls down on the upper mass and up on the lower mass. The pulls are equal in magnitude because the ideal rope is massless.\nStrictly, no listed pair is a Newton’s third-law pair. The partner of each rope-on-mass force is the force of that same mass on the rope. Equal and opposite forces need not be an action–reaction pair.";
      }
      return {q,g,hint:q.hint,solution:"Answer "+p.answer[0]+" · "+q.explain};
    });
    entries.forEach((p,i)=>Object.assign(p,prepared[i]));
    ready=true;
  }
  async function load(){
    if(ready)return;
    if(!pending) pending=(async()=>{
      const cache=await window.caches?.open("phys1100-active-v1").catch(()=>null);
      const saved=await cache?.match(url).catch(()=>null);
      if(saved)try{ingest(await saved.text());return;}catch{}
      const res=await fetch(url,{credentials:"omit",signal:AbortSignal.timeout(45000)});
      if(!res.ok)throw Error("Unavailable");
      const html=await res.text();
      ingest(html);
      cache?.put(url,new Response(html)).catch(()=>{});
    })().finally(()=>pending=null);
    return pending;
  }
  function part(o,alt){
    if(o.html!=null)return '<div>'+esc(o.html.replace(/<\/?(?:b|i|u|p|br|td|tr|table)\b[^>]*>/gi," ").replaceAll("&amp;","&").replaceAll("&nbsp;"," "))+'</div>';
    if(!o.src?.startsWith("data:image/webp;base64,"))return esc(alt);
    return '<img width="'+Math.round(o.w*1.5)+'" src="'+esc(o.src)+'" alt="'+esc(alt)+'">';
  }
  function visual(p){
    if(!ready)return '<div id="phys-load" role="status">Loading exam pages and figures…</div>';
    const {g,q}=p;
    return '<div class="exam-sheet">'+g.scenario.map(o=>part(o,g.scenario_alt)).join("")+q.stem.map(o=>part(o,q.stem_alt)).join("")+'</div>';
  }
  function option(p,i){
    const c=p.q?.choices[i];
    return c?part(c.img||c,c.alt):"";
  }
  function mix(list){
    const a=[...list];
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function pick(value){
    if(sources[value])return entries.filter(p=>p.sourceId===value);
    const seen=new Set(), unique=mix(entries).filter(p=>!seen.has(p.dup)&&seen.add(p.dup));
    if(value==="mixed")return mix(topics.flatMap((t,i)=>unique.filter(p=>p.n===i).slice(0,t[1])));
    return unique.filter(p=>p.n===Number(value));
  }
  function panel(){
    return `<section class="panel final-bank"><div class="eyebrow">PHYS 1100 · FINAL PREP</div><h2>Physics I back exams</h2>
    <p>606 questions · 574 unique · 23 midterms and a practice final. Mixed sets skip repeats. ${sourceLink}</p>
    <label>Choose a set<select id="phys-set" onchange="PhysicsFinals.select(this.value)">
    <option value="mixed">Mixed final · 40 questions</option>
    <optgroup label="Past papers">${["PF",...Object.keys(sources).reverse().filter(k=>k!=="PF")].map(k=>`<option value="${k}">${esc(sources[k])} · ${k==="PF"?31:25} questions</option>`).join("")}</optgroup>
    <optgroup label="Topic drills">${topics.map(([name],i)=>`<option value="${i}">${esc(name)}</option>`).join("")}</optgroup></select></label>
    <div class="actions"><button class="primary" onclick="PhysicsFinals.begin(false)">Guided practice</button><button id="phys-clock" onclick="PhysicsFinals.begin(true)">Timed exam</button></div><small id="phys-load" role="status">Loading original exam figures…</small></section>`;
  }
  function select(v){
    selected=v;
    document.getElementById("phys-set").value=v;
    document.getElementById("phys-clock").textContent="Timed exam · "+Math.ceil(pick(v).length*4.5)+" min";
  }
  async function begin(timed){
    const node=document.getElementById("phys-load"), set=pick(selected);
    try{await load();if(node.isConnected) start(set.map(p=>p.id),timed?"Practice exam":"Guided practice",timed?Math.ceil(set.length*4.5):0);}
    catch{failure(node);}
  }
  function failure(node){
    node.innerHTML='Exam pages unavailable. <button onclick="render()">Retry</button> or load the saved HTML from '+sourceLink+' <input type="file" accept=".html,.htm" aria-label="Load saved exam page">';
    node.querySelector("input").onchange=async e=>{try{ingest(await e.target.files[0].text());render();}catch{failure(node);}};
  }
  function mount(){
    const node=document.getElementById("phys-load"), setup=document.getElementById("phys-set");
    if(setup)select(selected);
    if(node)load().then(()=>{if(!node.isConnected)return;if(setup)node.textContent="Exam pages ready · 4½ minutes per timed question";else render();}).catch(()=>failure(node));
    if(document.querySelector(".exam-sheet")){
      const math=()=>document.querySelectorAll(".exam-sheet,.exam-options,.help-content").forEach(el=>window.renderMathInElement?.(el,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false,trust:false}));
      if(window.renderMathInElement)math();
      else if(!document.getElementById("phys-math")){
        const base="https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/";
        const css=document.createElement("link");css.rel="stylesheet";css.href=base+"katex.min.css";document.head.append(css);
        const lib=document.createElement("script");lib.id="phys-math";lib.src=base+"katex.min.js";
        lib.onload=()=>{const auto=document.createElement("script");auto.src=base+"contrib/auto-render.min.js";auto.onload=math;document.head.append(auto);};document.head.append(lib);
      }
    }
  }
  return {load,panel,visual,option,mount,select,begin,pick,ingest};
})();
