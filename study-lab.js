// Study tools use the existing progress domain. No independent local storage.
window.Lab=(()=>{
 const $=s=>document.querySelector(s), esc=StudioStem.escape, html=StudioStem.render;
 const ids=new Map(bank.map(p=>[p.id,p])),courses=[...new Set(hubs.map(h=>h.course))];
 const courseHubs=c=>hubs.filter(h=>h.course===c);
 const tier=t=>({Foundation:"Foundational",Core:"Exam-Level",Integration:"Challenge"})[t]||t;
 const family=p=>p.hub+"|"+(p.family||p.title.replace(/\b\d+\b/g,"#").toLowerCase());
 const variants=new Map(), counts=new Map();
 for(const p of bank){
   p.difficulty=tier(p.difficulty);
   const k=family(p),n=(counts.get(k)||0)+1;
   counts.set(k,n);variants.set(p.id,n);
 }
 function variant(p){return counts.get(family(p))>1?` <small class="lab-tag">Variant ${variants.get(p.id)} / ${counts.get(family(p))}</small>`:""}
 function mix(list){
   const buckets=new Map(),out=[];
   for(const p of list){
     const k=family(p);if(!buckets.has(k))buckets.set(k,[]);
     buckets.get(k).push(p);
   }
   while(buckets.size)for(const [k,b] of buckets){out.push(b.shift());if(!b.length)buckets.delete(k)}
   return out;
 }
 const scripts=new Map();
 function load(file){
   if(!scripts.has(file))scripts.set(file,new Promise((ok,fail)=>{
     const s=document.createElement("script");s.src=file+".js?v=studio58";
     s.onload=ok;s.onerror=()=>{scripts.delete(file);fail(Error(file))};document.head.append(s);
   }));
   return scripts.get(file);
 }
 let ready=false,chem;
 function waitForChemistry(page,p,render){
   if(ready)return false;
   const isChem=q=>q&&["mechanism","molecule","pathway"].includes(q.kind)||q?.scheme;
   if(!(page==="practice"&&p&&(isChem(p)||p.subject.startsWith("Organic")&&!p.paper)||page==="summary"&&state.session?.ids.some(id=>isChem(ids.get(id)))||page==="hub"&&hubs.find(h=>h.id===state.route.id)?.course.startsWith("Organic")||page==="progress"&&state.attempts.some(a=>isChem(ids.get(a.id)))||state.session?.mode==="Practice exam"&&!state.session.completed&&state.session.ids.some(id=>isChem(ids.get(id)))))return false;
   const root=$("#app");
   root.innerHTML='<main class="boot-shell" role="status">Preparing the chemistry workspace…</main>';
   if(!chem)chem=load("openchemlib").then(()=>load("molecule-resources")).then(()=>{ready=true;render()}).catch(()=>{
     chem=null;
     const shell=$(".boot-shell");if(shell)shell.innerHTML='Chemistry tools could not load. <button onclick="render()">Retry</button> <button onclick="go(\'home\')">Dashboard</button>';
   });
   return true;
 }
 async function scans(){
   const pending=[...document.querySelectorAll("[data-scan]")];if(!pending.length)return;
   try{
     await load("organic-bank");
     for(const el of pending){
       const q=ids.get(el.dataset.scan),r=organicExamItems.find(x=>x.id===q.id);
       q.scan=r.image;if(q.keyScan==="deferred")q.keyScan=r.solution;
       if(el.isConnected)el.outerHTML=OrganicFinals.visual(q,el.dataset.key==="1");
     }
   }catch{for(const el of pending)el.innerHTML='Exam scan unavailable. <button type="button" onclick="Lab.scans()">Retry</button>'}
 }
 const mistakes=["Algebra","Sign","Chain rule","Method","Convergence","Units","Nucleophile","Stereochemistry","Arrow origin","Time pressure","Misread"];
 const record=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
 function clean(raw,valid,topics){
   const r=record(raw),list=v=>Array.isArray(v)?v:[],sessions=[];
   for(const z of list(r.sessions)){
     if(!Array.isArray(z?.ids)||!z.ids.length||z.mode==="Practice exam"||!z.ids.every(id=>valid.has(id)))continue;
     const safe=StudyEngine.sanitize({attempts:[],saved:[],crucial:[],drafts:z.local,session:z},[...valid],[...topics]);
     if(safe.session)sessions.push({...safe.session,local:safe.drafts});
   }
   const plans=list(r.plans).filter(v=>courses.includes(v?.course)&&/^\d{4}-\d\d-\d\d$/.test(v.date)&&Number.isInteger(v.minutes)&&v.minutes>0&&v.minutes<=480);
   const presets=list(r.presets).filter(v=>typeof v?.name==="string"&&v.filters).map(v=>({name:v.name,filters:StudyEngine.sanitize({attempts:[],saved:[],crucial:[],filters:v.filters},[...valid],[...topics]).filters}));
   return {plans,presets,sessions,errors:list(r.errors).filter(x=>valid.has(x?.id)&&mistakes.includes(x.tag)&&Number.isFinite(x.time)),recall:record(r.recall),scene:String(r.scene||""),discoveries:list(r.discoveries).filter(x=>typeof x==="string"),lines:record(r.lines),schedule:list(r.schedule).filter(v=>valid.has(v?.id)&&Number.isFinite(v.time))};
 }
 function prepare(s){
   s.lab??=clean({},new Set(ids.keys()),new Set());
   for(const f of [s.filters,s.builder])f.difficulty=tier(f.difficulty);
 }
 let api,plan,focus=false;
 const db=()=>state.lab,save=()=>api.persist(),refresh=()=>{save();api.render()};
 const btn=(action,label,extra="")=>`<button type="button" data-lab="${esc(action)}" ${extra}>${esc(label)}</button>`;
 const panel=(title,body,open=false)=>`<details class="panel lab" ${open?"open":""}><summary>${esc(title)}</summary>${body}</details>`;
 const add=(target,body,position="beforeend")=>$(target)?.insertAdjacentHTML(position,body);
 const modal=(title,body)=>{
   const d=document.createElement("dialog");d.className="lab-modal";d.setAttribute("aria-label",title);
   d.innerHTML=`<div class="dialog-top"><h2>${esc(title)}</h2>${btn("close","Close")}</div>${body}`;
   document.body.append(d);d.onclose=()=>d.remove();d.showModal();return d;
 };
 function local(s){return Object.fromEntries(s.ids.filter(id=>state.drafts[id]).map(id=>[id,state.drafts[id]]))}
 function park(){
   const s=state.session;
   if(!s||s.completed||s.mode==="Practice exam")return;
   db().sessions.push({...s,local:local(s),remaining:s.deadline?Math.max(0,s.deadline-Date.now()):null});
   state.session=null;go("builder");
 }
 function restore(i){
   if(isExam())return;
   const z=db().sessions[i];if(!z)return;
   if(state.session&&!state.session.completed)park();
   db().sessions.splice(i,1);
   for(const id of z.ids){if(z.local[id])state.drafts[id]=z.local[id];else delete state.drafts[id]}
   delete z.local;
   if(z.remaining!=null)z.deadline=Date.now()+z.remaining;
   state.session=z;state.route={page:"practice"};api.choose(z.ids[z.index]);
 }
 function shelf(){
   const paused=db().sessions;
   return paused.length&&!isExam()?panel("Paused sessions · "+paused.length,paused.map((s,i)=>btn("resume:"+i,ids.get(s.ids[s.index])?.subject+" · "+s.mode+" · "+(s.index+1)+"/"+s.ids.length)).join(""),true):"";
 }
 function initialize(s){
   if(plan&&s.mode==="Practice exam"&&plan.ids===s.ids.join("|"))Object.assign(s,plan.options);
   if(s.mode==="Targeted drill"&&plan?.later&&plan.ids===s.ids.join("|")&&!db().schedule.some(x=>x.id===plan.later))db().schedule.push({id:plan.later,time:Date.now()+day});
   plan=null;
 }
 function complete(s){
   if(!s.ids.length)return;
   db().schedule=db().schedule.filter(x=>x.time>Date.now()||!s.ids.includes(x.id)||!state.attempts.some(a=>a.id===x.id&&Date.parse(a.at)>=x.time));
   const i=courses.indexOf(ids.get(s.ids[0])?.subject);
   if(i<0)return;
   const results=state.attempts.filter(a=>a.sessionStarted===s.started);
   const streak=results.length===s.ids.length&&results.every(independent);
   const cleared=/review|redemption|drill/i.test(s.mode)&&streak;
   const hz=[660,440,528,784,588][i];
   Arcade.tone(hz,.11);
   if(streak)setTimeout(()=>Arcade.tone(hz*(cleared?1.5:1.25),.12),110);
 }
 const day=86400000;
 const independent=a=>a?.correct&&!a.assisted&&!a.failedAttempt&&!a.selfAssessed&&!["Guessed","Unsure"].includes(a.confidence);
 function diagnostics(){
   const latest=new Map(),wins=new Map(),due=new Set(StudyEngine.reviewDue(state.attempts,[...ids.keys()]));
   for(const a of state.attempts){
     latest.set(a.id,a);
     if(!independent(a))wins.delete(a.id);
     else if(!wins.has(a.id))wins.set(a.id,Date.parse(a.at));
   }
   return hubs.map(h=>{
     const rows=h.problems.map(id=>ids.get(id)).filter(Boolean);
     const groups=new Map();
     for(const q of rows){
       const a=latest.get(q.id);if(!a)continue;
       const key=family(q),g=groups.get(key)||{sum:0,n:0,retained:0};
       const kept=independent(a)&&Date.parse(a.at)-wins.get(q.id)>=day;
       const weight=q.difficulty==="Challenge"?1.3:q.difficulty==="Foundational"?.8:1;
       g.n+=weight;g.sum+=weight*(independent(a)?(kept?1:.8)*(due.has(q.id)?.75:1):0);
       if(kept)g.retained++;groups.set(key,g);
     }
     const evidence=groups.size,goal=Math.min(5,new Set(rows.map(family)).size);
     const score=Math.round(100*[...groups.values()].reduce((n,g)=>n+g.sum/g.n,0)/Math.max(goal,evidence,1));
     return {h,score,evidence,goal,rows,due:rows.filter(q=>due.has(q.id)).length};
   });
 }
 function ranked(course){return diagnostics().filter(x=>!course||x.h.course===course).sort((a,b)=>a.score-b.score||b.due-a.due)}
 function drill(h){
   const d=ranked().find(x=>x.h.id===h);if(!d)return;
   const seen=new Set(state.attempts.map(a=>a.id)),due=new Set(StudyEngine.reviewDue(state.attempts,d.h.problems));
   const list=mix(d.rows.slice().sort((a,b)=>Number(due.has(b.id))-Number(due.has(a.id))||Number(seen.has(a.id))-Number(seen.has(b.id))));
   const chosen=[];
   for(const [level,n] of [["Foundational",2],["Exam-Level",3],["Challenge",1]]){
     chosen.push(...list.filter(q=>q.difficulty===level).slice(0,n));
   }
   const set=[...new Set([...chosen,...list])].slice(0,6);
   const later=list.find(q=>!set.includes(q));
   plan={later:later?.id,ids:set.map(p=>p.id).join("|")};
   start(set.map(p=>p.id),"Targeted drill");
 }
 function constellation(rows){
   const dots=rows.map(({h,score},i)=>({h,score,x:15+i*330/(rows.length-1),y:32+18*Math.sin(i*2.3)}));
   const links=dots.map(d=>(d.h.prereqs||[]).map(id=>{
     const prior=dots.find(v=>v.h.id===id);
     if(!prior)return "";
     return `<line x1="${prior.x}" y1="${prior.y}" x2="${d.x}" y2="${d.y}" stroke="currentColor" opacity="${Math.min(d.score,prior.score)>=80?1:.22}"/>`;
   }).join("")).join("");
   return `<svg class="lab-map" viewBox="0 0 360 66" aria-label="Topic constellation, weakest first">${links}${dots.map(({x,y,score,h})=>`<path transform="translate(${x} ${y}) scale(${.65+score/160})" d="M0 -8L2 -2L7 0L2 2L0 8L-2 2L-7 0L-2 -2Z" fill="currentColor" opacity="${.4+score*.006}"><title>${esc(h.title)} · ${score}%</title></path>`).join("")}</svg><small>Stars follow the table below. Prerequisite links light up when both topics reach 80%.</small>`;
 }
 function report(course){
   const rows=ranked(course),mean=Math.round(rows.reduce((n,r)=>n+r.score,0)/rows.length);
   const attempts=state.attempts.filter(a=>ids.get(a.id)?.subject===course);
   const ratio=n=>attempts.length?Math.round(100*n/attempts.length)+"%":"—";
   const recent=state.session,pace=recent?.completed&&ids.get(recent.ids[0])?.subject===course&&recent.finished>recent.started?(recent.finished-recent.started)/60000/recent.ids.length:0;
   return `<p><strong>${mean}% readiness estimate</strong> · ${rows.reduce((n,r)=>n+r.due,0)} due ${pace?"· Last session "+pace.toFixed(1)+" min/question":""}</p>
    <p>Independent accuracy ${ratio(attempts.filter(independent).length)} · Hint use ${ratio(attempts.filter(a=>a.assisted).length)}</p><p class="small">Each topic needs up to five different problem families. Independent wins earn 80% credit, rising to full credit on a later day. Due answers lose a quarter of credit. Harder variants weigh more within a family. This is a study estimate, not a grade prediction.</p>
    ${constellation(rows)}
    ${rows.map(({h,score,evidence,goal,due})=>`<div class="lab-row"><span>${esc(h.title)}<small>${evidence} families · ${due} due ${evidence<goal?"· Limited evidence":""}</small></span><progress value="${score}" max="100"></progress> ${score}% ${btn("drill:"+h.id,"Drill")}</div>`).join("")}`;
 }
 function planner(){
   return panel("Exam countdown & study plan",`<form id="lab-plan" class="actions"><label>Course<select name="course">${courses.map(c=>`<option>${c}</option>`).join("")}</select></label><label>Exam date<input name="date" type="date" min="${StudyConsistency.localDay()}" required></label><label>Daily minutes<input name="minutes" type="number" min="5" max="480" value="30" required></label><button>Save plan</button></form>${plans()}`)
 }
 function plans(){
   const today=StudyConsistency.localDay();
   const assignments=Orbitarium.inventory().assignments||[];
   return db().plans.map((p,i)=>{
     const days=Math.round((Date.parse(p.date)-Date.parse(today))/day),rows=ranked(p.course);
     const heavy=assignments.filter(a=>!a.completed&&a.dueAt?.startsWith(today)).length;
     const budget=Math.max(5,p.minutes-Math.min(heavy*10,p.minutes/2));
     return `<article><h3>${esc(p.course)} · ${esc(p.date)} · ${days<0?"Passed":days+" days left"}</h3>
     ${days<0?"":`<p>${heavy} assignments due today · ${budget} min available after reserving time</p>${rows.slice(0,Math.min(5,days+1)).map((r,j)=>`<p>${j?"Day +"+j:"Today"} · ${Math.ceil(.7*budget)} min on ${esc(r.h.title)} · ${Math.floor(.3*budget)} min cumulative review ${btn("drill:"+r.h.id,"Practice")}</p>`).join("")}`}
     ${btn("removePlan:"+i,"Remove plan")}</article>`
   }).join("");
 }


 function blueprint(){
   const f=$("#session-mode").form;
   f.insertAdjacentHTML("beforeend",panel("Exam blueprint",`<p>Set the timer and count above. Choose topics, then set weights from 0 (exclude) to 10. The Calculus I preset uses its own final bank, closed book with work required.</p>
   <label><input type="checkbox" name="closed"> Closed book</label><label><input type="checkbox" name="work"> Require written work</label>
   <label>Response format<select name="format"><option>All</option>${[...new Set(bank.map(p=>p.kind))].map(v=>`<option>${esc(v)}</option>`).join("")}</select></label>
   <div id="lab-weights"></div><p role="status" id="lab-warning"></p>${btn("exam","Start weighted exam")} ${btn("final","Calculus I final · 120 min") }`));
   function update(){
     const w=$("#lab-weights"),prev=new Map([...w.querySelectorAll("input")].map(x=>[x.name,x.value]));
     w.innerHTML=[...f.querySelectorAll("[name=session-topic]:checked")].map(el=>`<label>${esc(hubs.find(h=>h.id===el.value).title)} <input type="number" name="${el.value}" min="0" max="10" value="${Number(prev.get(el.value)??1)}"></label>`).join("");
   }
   f.addEventListener("change",e=>{if(e.target.name==="session-topic")update()});update();
 }
 function exam(final){
   const f=$("#session-mode").form;if(!final&&!f.reportValidity())return;
   const fields=new FormData(f),kind=fields.get("format"),diff=$("#session-difficulty").value;
   const pool=final?bank.filter(q=>q.id.startsWith("cf-")):bank.filter(q=>(kind==="All"||q.kind===kind)&&(diff==="All"||q.difficulty===diff));
   const weighted=final?[...new Set(pool.map(p=>p.hub))].map(h=>[h,["derivatives","integration","ftc"].includes(h)?4:1]):[...$("#lab-weights").querySelectorAll("input")].map(el=>[el.name,Number(el.value||1)]);
   const groups=weighted.filter(([,w])=>w>0).map(([h,w])=>({w,n:0,items:mix(shuffleCopy(pool.filter(p=>p.hub===h)))}));
   const size=final?Math.min(24,pool.length):Number($("#session-count").value),set=[];
   while(set.length<size){
     const next=groups.filter(x=>x.items.length).sort((a,b)=>(a.n+1)/a.w-(b.n+1)/b.w)[0];
     if(!next){$("#lab-warning").textContent="Only "+set.length+" questions fit. Add topics or reduce the count.";return}
     set.push(next.items.shift().id);next.n++;
   }
   const order=shuffleCopy(set);
   plan={ids:order.join("|"),options:{closedBook:final||fields.has("closed"),showWork:final||fields.has("work")}};
   start(order,"Practice exam",final?120:Number($("#session-minutes").value)||30);
 }
 function shuffleCopy(items){
   const copy=items.slice();
   for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
   return copy;
 }
 function navigator(){
   const s=state.session;
   modal("Question navigator",`<p>● Current · ⚑ Flagged · ✓ Answered · ○ Open</p><div class="lab-grid">${s.ids.map((id,i)=>{
     const status=s.responses[i]?.status;
     return btn("jump:"+i,(s.index===i?"● ":"")+(i+1)+(state.crucial.includes(id)?" ⚑":"")+(status&&status!=="skipped"?" ✓":" ○"));
   }).join("")}</div>`);
 }
 const tokens=["x","^()","sqrt()","()/()","pi","sin()","cos()","tan()","ln()","log()","e^()","abs()","(",")","+C","int() dx","d/dx()","Σ","lim","e","∞","←","→"];
 let field;
 function keyboard(p){
   const input=$("#answer");
   if(!input||!p.subject.startsWith("Calculus")||input.closest("fieldset:disabled"))return;
   const standard=document.querySelector(".math-tools");
   field=input;
   input.closest("form").addEventListener("focusin",e=>{if(e.target.matches("textarea,#answer"))field=e.target});
   input.insertAdjacentHTML("afterend",`<details class="lab-keys"><summary>Math keyboard</summary><div class="lab-grid">${tokens.map((v,i)=>standard&&[1,2,3,4,5,6,8,9,11,15,16].includes(i)?"":btn("key:"+i,v)).join("")}</div><small>Use integral and sum notation in scratch work. Submit evaluated answers.</small></details>`);
   if(!isExam())input.closest("form").insertAdjacentHTML("beforeend",panel("Check a derivation",`<p>Write one expression in x per line. Begin a line with d/dx: for the derivative of the preceding line or int: for its antiderivative. Other lines are checked for equivalence.</p><textarea aria-label="Derivation" id="lab-lines" rows="5">${esc(db().lines[p.id]||"")}</textarea>${btn("verify","Check transitions")}<output id="lab-verdict"></output>`));
 }
 function insert(i){
   if(!field?.isConnected||field.disabled)return;
   const t=tokens[i],a=field.selectionStart,b=field.selectionEnd;
   field.focus();
   if(i>=tokens.length-2){const at=Math.max(0,a+(t==="←"?-1:1));field.setSelectionRange(at,at);return}
   const selected=field.value.slice(a,b);
   const text=selected&&t==="^()"?"("+selected+")^()":t.replace("()","("+selected+")");
   if(field.maxLength>=0&&field.value.length+text.length-(b-a)>field.maxLength){field.setCustomValidity("The expression exceeds the input limit.");field.reportValidity();field.setCustomValidity("");return}
   field.setRangeText(text,a,b,"end");
   if(text.includes("()"))field.setSelectionRange(a+text.indexOf("()")+1,a+text.indexOf("()")+1);
   field.dispatchEvent(new Event("input",{bubbles:true}));
 }
 function verify(){
   const lines=$("#lab-lines").value.trim().split(/\n+/);let prev;
   $("#lab-verdict").innerHTML=lines.map((line,i)=>{
     const [,op,s]=line.match(/^\s*(?:(int|d\/dx):)?(.*)$/);
     const result=i?CalculusCheck.transition(prev,s,op):"Starting expression";
     prev=s;return `<p>${i+1}. ${CalculusCheck.preview(s,{}).html} ${esc(result)}</p>`
   }).join("")+"<small>Numerical checks on common real inputs cannot prove identities, domain restrictions, bounds or convergence.</small>";
 }


 const recallCards=[
 ["Differentiate ln(1 + x²).","2x/(1+x²), by the chain rule."],
 ["Integrate x eˣ dx.","x eˣ − eˣ + C, using parts."],
 ["Give the work of a constant force at angle θ to displacement d.","Fd cos θ. Only the parallel component contributes."],
 ["Give the angular momentum of a particle about the origin.","r × mv, with r measured from the origin."],
 ["Which conditions favor SN2 on an unhindered primary bromide?","A strong, unhindered nucleophile in a polar aprotic solvent, e.g. NaCN in DMSO."],
 ["How does hydroboration–oxidation add water across propene?","BH₃·THF then H₂O₂/OH⁻ gives syn addition with OH at the terminal carbon."],
 ["State the ratio test when the limiting absolute ratio is one.","Inconclusive. Compare the harmonic series with the reciprocal squares."],
 ["Give the series for ln(1+x) through degree four.","x − x²/2 + x³/3 − x⁴/4. Integrate the geometric expansion of 1/(1+x)."],
 ["Which reagent converts an acid chloride to a ketone by methyl transfer?","Lithium dimethylcuprate. Excess methyl Grignard would add again."],
 ["How do you favor the kinetic enolate of an unsymmetrical ketone?","Add ketone to LDA at −78 °C and trap promptly. The less hindered site typically reacts faster."]
 ];
 function recall(i){
   const [q,a]=recallCards[i];
   modal(courses[Math.floor(i/2)]+" · Recall",`<p>${esc(q)}</p><details><summary>Reveal after answering</summary><p>${esc(a)}</p>${btn("again:"+i,"Review again")} ${btn("known:"+i,"Recalled")}</details><p>${Number(db().recall[i])||0} successful recalls · separate from graded progress</p>`);
 }
 const routes=[
 ["Buta-1,3-diene → 1-bromobut-2-ene by ionic 1,4 addition",["Br₂","HBr without peroxides","H₂ / Pd"],1,"Trap a delocalized cation","Supply a proton and a bromide ion. Br₂ installs two bromines."],
 ["Benzaldehyde → PhCH(OH)CN",["Cyanide addition then protonation","NaBH₄ then water","Methylmagnesium bromide then water"],0,"Addition to an aromatic aldehyde","Account for the extra carbon and nitrogen in the product."],
 ["Butan-2-one → 3-methylpent-1-yn-3-ol",["NaBH₄ then water","H₂ / Pd","Sodium acetylide then water"],2,"Construct a propargylic alcohol","The product needs a new carbon–carbon bond to a two-carbon alkyne."]
 ];
 function synthesis(i){
   const [q,options,key,title,hint]=routes[i],p=bank.find(x=>x.title===title&&x.path);
   const d=modal("Synthesis lab",`<p>Choose a reagent sequence, then draw the intermediates and electron flow.</p><h3>${esc(q)}</h3>${options.map((o,j)=>btn("choice",o,`data-choice="${j}"`)).join("")}<p role="status"></p>`);
   d.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{
     if(+b.dataset.choice!==key){d.querySelector("p[role]").textContent=hint;return}
     d.close();start([p.id],"Synthesis lab");
   });
 }
 function forces(){
   const d=modal("Force & torque lab",`<p>A crate slides right on rough horizontal ground. A rope pulls up and right at 30° with 20 N. Place each force by choosing its direction counterclockwise from +x.</p>
   <svg viewBox="0 0 260 205" width="300" style="max-width:100%" aria-label="Free-body diagram"><path stroke="currentColor" fill="none" d="M5 128H255 M102 128V74H158V128Z"/><g></g></svg>
   <div class="lab-grid">${["Pull","Weight","Normal","Friction"].map(t=>`<label>${t}<select><option value="">Choose</option>${[0,30,60,90,150,180,240,270,330].map(a=>`<option value="${a}">${a}°</option>`).join("")}</select></label>`).join("")}</div>
   <p>Now apply just the pull at the right end of a horizontal 2 m bar pivoted at its left end. Give the signed torque about the pivot, CCW positive.</p>${["Pull x (N)","Pull y (N)","Torque (N·m)"].map(t=>`<label>${t}<input type="number" step="any"></label>`).join("")}${btn("force","Check model")}<p role="status"></p>`);
   const picks=[...d.querySelectorAll("select")];
   d.onchange=()=>d.querySelector("g").innerHTML=picks.map((s,j)=>s.value?`<path transform="translate(130 101) rotate(-${+s.value})" stroke="${["#da8734","#db5d91","#29a981","#638cee"][j]}" stroke-width="3" fill="none" d="M0 0H80L71 6M80 0L71 -6"/>`:"").join("");
   d.querySelector("[data-lab=force]").onclick=()=>{
     const j=picks.findIndex((s,k)=>s.value!==String([30,270,90,180][k]));
     const n=[...d.querySelectorAll("input")].findIndex((s,k)=>!s.value||Math.abs(+s.value-[10*Math.sqrt(3),10,20][k])>.05);
     d.querySelector("p[role]").textContent=j>=0?["Measure from +x.","Gravity points down.","Normal is perpendicular to the ground.","Friction opposes sliding."][j]:n>=0?["Use F cos θ.","Use F sin θ.","Only the upward component contributes. Multiply by 2 m."][n]:"Correct. The 10 N upward component produces +20 N·m.";
   };
 }
 const tools=()=>panel("Practice labs",`<h3>Force diagrams</h3>${btn("forces","Build a free-body diagram")}<h3>Synthesis · choose reagents and draw</h3>${routes.map((r,i)=>btn("synth:"+i,r[0])).join("")}<h3>Rapid recall</h3>${courses.map((c,i)=>btn("recall:"+2*i,c)).join("")}`);
 function errors(){
   const week=db().errors.filter(x=>Date.now()-x.time<7*day);
   return week.length?panel("Mistake patterns · last 7 days",mistakes.map((t,i)=>{
     const n=week.filter(x=>x.tag===t).length;return n?btn("repeat:"+i,t+" · "+n):"";
   }).join(""),true):"";
 }
 function feedbackTools(p){
   if(feedback?.status!=="incorrect"||isExam())return;
   const raw=draft().answer;
   let hint=p.commonTrap||p.trap||"Recheck your method before retrying.";
   if(p.kind==="number"&&Number(raw)&&StudyEngine.grade(p,String(-Number(raw)),draft().units??p.units).status==="correct")hint="Check the sign against the chosen positive direction.";
   add(".feedback",`<p>${html(String(hint))}</p><label>What went wrong?<select id="lab-miss"><option value="">Tag this attempt</option>${mistakes.map(m=>`<option>${m}</option>`).join("")}</select></label>`);
 }
 function readiness(){
   return panel("Readiness & topic map",`<select aria-label="Readiness course" id="lab-course">${courses.map(c=>`<option>${c}</option>`).join("")}</select><div id="lab-report">${report(courses[0])}</div>`);
 }
 function debrief(){
   const s=state.session;if(!s?.completed)return "";
   const rows=state.attempts.filter(a=>a.sessionStarted===s.started||a.attemptId?.startsWith("session:"+s.started+":"));
   const weak=ranked().find(x=>x.rows.some(p=>s.ids.includes(p.id)&&!rows.some(a=>a.id===p.id&&independent(a))));
   return `<section class="panel lab"><h2>Mission debrief</h2><p>${rows.filter(independent).length} independent wins / ${s.ids.length} questions · ${rows.filter(a=>a.correct).length} correct overall · ${Math.max(0,Math.round(((s.finished||Date.now())-s.started)/60000))} min elapsed</p>${weak?btn("drill:"+weak.h.id,"Revisit "+weak.h.title):"Try a spaced review on a later day."}</section>`;
 }


 const worlds="ice lava forest cloud brass desert ocean rift mycelia aurelia kuro vitro ferrum rosa zephyr vectra".split(" ");
 const art=x=>"world-"+x+".png";
 function settlement(p){
   const c=courses.find(x=>x===p.topic||p.title.includes(x)),r=ranked(c);
   const mean=Math.round(r.reduce((n,x)=>n+x.score,0)/r.length),level=Math.min(4,Math.floor(mean/20));
   return `<section class="lab"><strong>${["Landing site","Field camp","Observatory","Research town","Starport"][level]}</strong> · ${esc(c||"All courses")} · ${mean}% readiness
   <svg viewBox="0 0 180 32" width="100%" shape-rendering="crispEdges" aria-hidden="true"><path fill="#5ba5b8" d="M0 29h180v3H0z"/>${Array.from({length:1+level*3},(_,j)=>`<g transform="translate(${3+13*j} 29)"><rect y="-${9+j*5%18}" width="11" height="${9+j*5%18}" fill="#49789e"/><path stroke="#fbd87d" stroke-width="3" d="M2 -5h2m3 0h2"/></g>`).join("")}</svg><small>${level===4?"Starport complete":"Next expansion at "+(level+1)*20+"% readiness"}</small></section>`;
 }
 const unlocked=()=>new Map(Orbitarium.inventory().planets.map(p=>{const w=OrbitCore.world(p);return [w.src,w]}));
 function atlas(){
   const inv=Orbitarium.inventory(),seen=unlocked();
   modal("Discovery atlas",`<p>${seen.size}/16 landscapes · Choose a discovered surface for Mission Control.</p>${btn("scene","Default skyline")}<div class="lab-atlas">${worlds.map(k=>{
     const w=seen.get(art(k));
     return w?`<button data-lab="scene:${k}"><span style="background-image:url(${art(k)})"></span>${esc(w.realm)}</button>`:"<span>◒ Uncharted</span>";
   }).join("")}</div>${[["Planets",inv.planets.map(p=>OrbitCore.world(p).name+" · "+p.title)],["Moons",inv.planets.flatMap(p=>Array.from({length:OrbitCore.moonCount(p)},()=>p.title)).map((title,i)=>inv.moons[i].name+" · "+title)],["Centers",inv.centers.map((t,i)=>"Sector "+(i+1)+" · "+inv.centerNames[i])],["Satellites",SkillStudio.completed().map(x=>SkillStudio.satellite(x,x.skillIndex).name+" · "+x.title)],["Lecture signals",inv.lectures.map((l,i)=>inv.signals[i]+" · "+l.date+" · "+l.title)]].map(([name,list])=>panel(name+" · "+list.length,list.map(v=>`<p>${esc(v)}</p>`).join(""))).join("")}`);
 }
 let lastSeen;
 function discover(){
   if(!api||!window.Orbitarium||!["orbitarium","assignments","skills","home"].includes(state.route.page))return;
   const inv=Orbitarium.inventory(),all=[...inv.planets.map(p=>OrbitCore.world(p).name),...inv.lectures.map(l=>l.title),...SkillStudio.completed().map(x=>x.title)];
   const fresh=lastSeen&&all.find(x=>!lastSeen.has(x));lastSeen=new Set(all);
   if(!fresh||state.route.page==="practice"||document.documentElement.dataset.fx!=="full"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   $(".lab-toast")?.remove();
   const toast=document.createElement("button");toast.className="lab-toast";toast.textContent="✦ Discovered · "+fresh+" ×";
   const entry=inv.planets.find(p=>OrbitCore.world(p).name===fresh);
   if(entry){
     const img=document.createElement("span");
     img.style.backgroundImage="url("+OrbitCore.world(entry).src+")";
     toast.prepend(img);toast.title=entry.title;
   }
   toast.onclick=()=>toast.remove();document.body.append(toast);setTimeout(()=>toast.remove(),3600);
 }
 function reminder(){
   if(!$("#lab-time")&&$(".session-strip"))add(".session-strip",`<div role="status" id="lab-time">Timer ended. ${btn("finish","Finish now")} ${btn("extend","Continue untimed")}</div>`,"afterend");
 }
 function mount(page,p,actions){
   api=actions;field=null;
   document.querySelectorAll("dialog.lab-modal").forEach(d=>d.close());
   document.body.classList.toggle("lab-focus",page==="practice"&&focus);
   add(".sidebar .brand",btn("menu","☰ Menu",'class="lab-menu" aria-expanded="false"'),"afterend");
   scans();
   if(page==="practice"){
     $(".lab-toast")?.remove();
     const s=state.session;
     add(".session-strip",btn("focus",focus?"Show navigation":"Focus")+(s&&!s.completed?btn("nav","Questions")+(isExam()?"":btn("park","Pause")):""));
     const saveBtn=$(".question-top button[onclick*=\"saved\"]");
     if(saveBtn&&$(".session-strip"))$(".session-strip").append(saveBtn);
     if(s&&!s.completed)add(".session-strip",btn("flag",state.crucial.includes(p.id)?"⚑ Flagged":"⚐ Flag"));
     if(s?.showWork)add(".session-strip","<small>Work required</small>");
     keyboard(p);feedbackTools(p);return;
   }
   if(page==="learn")for(const el of document.querySelectorAll("#content section>h2")){
     const i=courses.indexOf(el.textContent);if(i<0)continue;
     el.classList.add("lab-banner");el.style.setProperty("--art","url("+art(["ice","lava","forest","vectra","rosa"][i])+")");
   }
   if(page==="orbitarium")add("#content",btn("atlas","✦ Discovery atlas"),"afterbegin");
   discover();
   if(isExam())return;
   const place=body=>add("#content",body,"afterbegin");
   if(page==="home"){
     const next=ranked(db().plans.filter(x=>x.date>=StudyConsistency.localDay()).sort((a,b)=>a.date.localeCompare(b.date))[0]?.course||courses.find(c=>c===state.filters.course))[0];
     const due=db().schedule.filter(x=>x.time<=Date.now()&&!state.attempts.some(a=>a.id===x.id&&Date.parse(a.at)>=x.time));
     const reviews=missedIds().length;
     const suggestions=`<div class="lab actions">${reviews?btn("overdue",reviews+" reviews due"):""}${btn("drill:"+next.h.id,"6-question drill · "+next.h.title)} ${btn("ready","Readiness")} ${due.length?btn("due","Follow-up · "+due.length):""}</div>${shelf()}${db().plans.length?panel("Upcoming exams",plans()):""}`;
     if($(".hero"))add(".hero",suggestions,"afterend");else place(suggestions);
     if(db().scene&&unlocked().has(art(db().scene))&&$(".hero .skyline")){
       const img=$(".hero .skyline");img.src=art(db().scene);img.classList.add("lab-scene");
     }
   }
   if(page==="builder"){blueprint();place(shelf()+planner()+tools())}
   if(page==="assignments")place(planner());
   if(page==="reference")place(tools());
   if(page==="library")add("form.filters",panel("Saved searches",`<label>Preset name<input id="lab-name" maxlength="60"></label>${btn("preset","Save current filters")}${db().presets.map((r,i)=>`<div>${btn("load:"+i,r.name)} ${btn("delete:"+i,"Remove")}</div>`).join("")}`),"afterend");
   if(page==="progress")place(readiness()+errors());
   if(page==="mistakes")place(errors());
   if(page==="summary")place(debrief());
 }
 document.addEventListener("click",e=>{
   const b=e.target.closest("[data-lab]");if(!b)return;
   const [a,k]=b.dataset.lab.split(":"),i=Number(k),d=b.closest("dialog"),s=state.session;
   switch(a){
     case "menu":b.setAttribute("aria-expanded",String($(".sidebar").classList.toggle("lab-open")));break;
     case "close":d.close();break;
     case "focus":focus=!focus;document.body.classList.toggle("lab-focus",focus);b.textContent=focus?"Show navigation":"Focus";break;
     case "park":park();break;
     case "resume":restore(i);break;
     case "finish":finish();break;
     case "extend":if(!isExam()){s.deadline=null;refresh()}break;
     case "flag":toggle("crucial",state.current);break;
     case "nav":navigator();break;
     case "jump":d.close();if(!s.completed){s.index=i;api.choose(s.ids[i])}break;
     case "key":insert(i);break;
     case "verify":verify();break;
     case "exam":case "final":exam(a==="final");break;
     case "ready":modal("Course readiness",readiness()).querySelector("details").open=true;break;
     case "drill":d?.close();drill(k);break;
     case "overdue":start(missedIds().slice(0,12),"Spaced review");break;
     case "due":start([...new Set(db().schedule.filter(x=>x.time<=Date.now()&&!state.attempts.some(t=>t.id===x.id&&Date.parse(t.at)>=x.time)).map(x=>x.id))],"Follow-up");break;
     case "repeat":start([...new Set(db().errors.filter(x=>x.tag===mistakes[i]&&Date.now()-x.time<7*day).map(x=>x.id))],"Mistake patterns");break;
     case "removePlan":db().plans.splice(i,1);refresh();break;
     case "preset":{
       const name=$("#lab-name").value.trim();if(!name){$("#lab-name").focus();return}
       db().presets.push({name,filters:{...state.filters}});refresh();break;
     }
     case "load":Object.assign(state.filters,db().presets[i].filters);go("library");break;
     case "delete":db().presets.splice(i,1);refresh();break;
     case "forces":forces();break;
     case "synth":synthesis(i);break;
     case "recall":recall(i);break;
     case "known":case "again":
       if(a==="known"){db().recall[i]=(Number(db().recall[i])||0)+1;save()}
       d.close();recall(i^1);break;
     case "atlas":atlas();break;
     case "scene":db().scene=k||"";d.close();refresh();break;
   }
 });
 document.addEventListener("change",e=>{
   if(e.target.id==="lab-course")$("#lab-report").innerHTML=report(e.target.value);
   if(e.target.id==="lab-miss"&&e.target.value){
     db().errors.push({tag:e.target.value,id:state.current,time:Date.now()});save();e.target.disabled=true;
   }
 });
 document.addEventListener("input",e=>{
   if(e.target.id==="lab-lines"){db().lines[state.current]=e.target.value;$("#lab-verdict").textContent="";save()}
 });
 document.addEventListener("submit",e=>{
   if(e.target.id!=="lab-plan")return;
   e.preventDefault();const {course,date,minutes}=Object.fromEntries(new FormData(e.target));
   db().plans.push({course,date,minutes:+minutes});refresh();$("#lab-plan").closest("details").open=true;
 });
 return {prepare,clean,initialize,complete,cancelPlan:()=>{plan=null},mix,variant,mount,waitForChemistry,scans,settlement,discover,reminder};
})();

