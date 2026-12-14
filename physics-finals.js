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
      title:sources[sourceId]+" · Q"+id.split("-Q")[1],prompt:topic,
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
  function ingest(html) {
    const mark="window.BANK=", pos=html.indexOf(mark);
    if(pos<0) throw Error("Bank unavailable");
    const data=JSON.parse(html.slice(pos+mark.length,html.indexOf("</script>",pos)).trim().replace(/;$/,""));
    const questions=new Map(data.questions.map(q=>[q.id,q])), groups=new Map(data.groups.map(g=>[g.id,g]));
    const prepared=entries.map(p=>{
      const q=questions.get(p.id), g=groups.get(q.group);
      if(q.answer.toUpperCase()!==p.answer[0] || q.choices.map(c=>c.letter).join("").toUpperCase()!==p.options.join("") || !g || !q.stem.length || !q.explain) throw Error("Exam changed");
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
