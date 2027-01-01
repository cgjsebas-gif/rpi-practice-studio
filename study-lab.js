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
     const s=document.createElement("script");s.src=file+".js?v=studio61";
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
 const pick=(v,test)=>Object.fromEntries(Object.entries(record(v)).filter(([k,x])=>test(k,x)));
 const indexKey=k=>/^(0|[1-9]\d?)$/.test(k);
 const stamp=v=>Number.isSafeInteger(v)&&v>0&&v<8640000000000000;
 const moment=v=>/^\d{4}-\d\d-\d\d$/.test(v)?v:Number.isFinite(Date.parse(v))?StudyConsistency.localDay(new Date(v)):"";
 function clean(raw,valid,topics){
   const r=record(raw),list=v=>Array.isArray(v)?v:[],sessions=[];
   for(const z of list(r.sessions)){
     if(!Array.isArray(z?.ids)||!z.ids.length||z.mode==="Practice exam"||!z.ids.every(id=>valid.has(id)))continue;
     const safe=StudyEngine.sanitize({attempts:[],saved:[],crucial:[],drafts:z.local,session:z},[...valid],[...topics]);
     if(safe.session)sessions.push({...safe.session,local:safe.drafts});
   }
   const plans=list(r.plans).filter(v=>courses.includes(v?.course)&&/^\d{4}-\d\d-\d\d$/.test(v.date)&&Number.isInteger(v.minutes)&&v.minutes>0&&v.minutes<=480);
   const presets=list(r.presets).filter(v=>typeof v?.name==="string"&&v.filters).map(v=>({name:v.name,filters:StudyEngine.sanitize({attempts:[],saved:[],crucial:[],filters:v.filters},[...valid],[...topics]).filters}));
   const last=r.last;
   return {flight:window.Flight?.clean(r.flight),skipped:list(r.skipped).filter(id=>valid.has(id)),last:last&&Object.hasOwn(names,last.kind)&&Number.isInteger(last.i)&&indexKey(String(last.i))&&LabDecks[last.kind]?.[last.i]?{kind:last.kind,i:last.i,scope:topics.has(last.scope)||courses.includes(last.scope)?last.scope:""}:null,
     reviews:pick(r.reviews,(k,x)=>indexKey(k)&&stamp(x?.due)&&Number.isFinite(x.days)&&x.days>=0&&x.days<=90),
     plans,presets,sessions,errors:list(r.errors).filter(x=>valid.has(x?.id)&&mistakes.includes(x.tag)&&Number.isFinite(x.time)),models:pick(r.models,(k,x)=>indexKey(k)&&x===true),
     routes:pick(r.routes,(k,x)=>stamp(x)&&window.LabDecks?.synthesis.some(s=>s.id===k)),
     recall:pick(r.recall,(k,x)=>indexKey(k)&&Number.isSafeInteger(x)&&x>=0),
     physicsDrafts:pick(r.physicsDrafts,(k,x)=>indexKey(k)&&Array.isArray(x)&&x.length<=12&&x.every(y=>typeof y==="string"&&y.length<=80)),scene:String(r.scene||""),discoveries:list(r.discoveries).filter(x=>typeof x==="string"),lines:record(r.lines),schedule:list(r.schedule).filter(v=>valid.has(v?.id)&&Number.isFinite(v.time))};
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
   track();
   db().sessions.push({...s,pausedAt:Date.now(),local:local(s),remaining:s.deadline?Math.max(0,s.deadline-Date.now()):null});
   state.session=null;go("builder");
 }
 function restore(i){
   if(isExam())return;
   const z=db().sessions[i];if(!z)return;
   if(state.session&&!state.session.completed)park();
   db().sessions.splice(i,1);
   for(const id of z.ids){if(z.local[id])state.drafts[id]=z.local[id];else delete state.drafts[id]}
   delete z.local;
   if(stamp(z.pausedAt))z.pausedMs=(z.pausedMs||0)+Math.max(0,Date.now()-z.pausedAt);
   delete z.pausedAt;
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
   const skipped=new Set(db().skipped||[]);
   s.ids.forEach((id,i)=>{
     if(!s.responses[i]||s.responses[i].status==="skipped")skipped.add(id);
     else skipped.delete(id);
   });
   db().skipped=[...skipped];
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
       g.n+=weight;g.sum+=weight*(independent(a)?(kept?1:.8)*(due.has(q.id)?.75:1):a.correct&&!a.failedAttempt&&!a.selfAssessed&&a.hintDepth>0&&a.hintDepth<=2?.2:0);
       if(independent(a)&&a.transfer&&!kept)g.sum+=weight*.1;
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
   const dots=rows.map(({h,score},i)=>({h,score,x:15+i*330/Math.max(1,rows.length-1),y:32+18*Math.sin(i*2.3)}));
   const links=dots.map(d=>(d.h.prereqs||[]).map(id=>{
     const prior=dots.find(v=>v.h.id===id);
     if(!prior)return "";
     return `<line x1="${prior.x}" y1="${prior.y}" x2="${d.x}" y2="${d.y}" stroke="currentColor" opacity="${Math.min(d.score,prior.score)>=80?1:.22}"/>`;
   }).join("")).join("");
   return `<svg class="lab-map" viewBox="0 0 360 66" aria-label="Topic constellation, weakest first">${links}${dots.map(({x,y,score,h})=>`<path transform="translate(${x} ${y}) scale(${.65+score/160})" d="M-1 -8h2v5h2v2h5v2H3v2H1v5h-2V3h-2V1h-5v-2h5v-2h2Z" fill="currentColor" opacity="${.4+score*.006}"><title>${esc(h.title)} · ${score}%</title></path>`).join("")}</svg><small>Stars follow the table below. Prerequisite links light up when both topics reach 80%.</small>`;
 }

 // Only accumulate time while a question is visible and still editable.
 let clock=null;
 function track(begin=false,event=""){
   const now=Date.now();
   if(clock){
     const {s,id}=clock,t=s.times[id];
     t.ms+=Math.max(0,now-clock.from);
     if(event==="hint")t.hint??=t.ms;
     if(event==="miss")t.miss??=t.ms;
     clock=null;
   }
   const s=state.session;
   if(!begin||document.hidden||state.route.page!=="practice"||!s||s.completed||!s.ids.includes(state.current)||["submitted","correct"].includes(s.responses[s.index]?.status))return;
   const id=state.current;
   s.times??={};s.times[id]??={ms:0};
   clock={s,id,from:now};
 }
 document.addEventListener("visibilitychange",()=>{if(api){track(true);if(document.hidden)save()}});
 window.addEventListener("pagehide",()=>{if(clock){track();save()}});
 window.addEventListener("pageshow",()=>{if(api)track(true)});
 const activeMs=s=>s.times?Object.values(s.times).reduce((n,t)=>n+t.ms,0):Math.max(0,(s.finished||Date.now())-s.started-(s.pausedMs||0));
 function paceTable(s){
   const times=Object.entries(s.times||{}).filter(([id])=>ids.has(id));
   const secs=ms=>ms==null?"—":Math.round(ms/1000)+" s";
   return times.length?panel("Active time by question",`<div class="lab-scroll"><table><thead><tr><th>Problem</th><th>Active</th><th>First hint</th><th>After first miss</th></tr></thead><tbody>${times.map(([id,t])=>`<tr><td>${esc(ids.get(id).title)}</td><td>${secs(t.ms)}</td><td>${secs(t.hint)}</td><td>${secs(t.miss==null?null:t.ms-t.miss)}</td></tr>`).join("")}</tbody></table></div>`):"";
 }
 function forecast(attempts,rows){
   const allowed=new Set(rows.flatMap(r=>r.h.problems)),first=new Map(),late=[],timed=[],slow=new Set(),evidence=new Set();
   const sample=attempts.filter(a=>allowed.has(a.id)&&["correct","incorrect"].includes(a.status));
   for(const a of sample){
     const p=ids.get(a.id);
     evidence.add(family(p));
     if(!first.has(a.id))first.set(a.id,a);
     else if(Date.parse(a.at)-Date.parse(first.get(a.id).at)>=day)late.push(a);
     if(a.timed)timed.push(a);
     if(independent(a)&&a.activeMs>p.minutes*60000)slow.add(topic(p.hub).title);
   }
   const groups=[["Independent",sample],["First encounter",[...first.values()]],["Delayed retest",late],["Timed",timed]];
   const rate=r=>r.filter(independent).length/r.length;
   const metrics=groups.filter(([,r])=>r.length).map(([,r])=>rate(r));
   const coverage=rows.filter(r=>r.evidence).length/rows.length;
   const robust=evidence.size>=15&&coverage>=.8&&late.length>=5&&timed.length>=5;
   const fair=evidence.size>=5&&coverage>=.5,margin=robust?8:fair?15:25;
   const point=metrics.length?Math.round(100*metrics.reduce((a,b)=>a+b)/metrics.length):0;
   return `<section class="lab-forecast"><b>${metrics.length?`${Math.max(0,point-margin)}–${Math.min(100,point+margin)}% practice range`:"No graded evidence yet"}</b> · ${robust?"Strong":fair?"Moderate":"Limited"} evidence · ${evidence.size} families
   <p>${groups.map(([label,r])=>label+" "+(r.length?Math.round(100*rate(r))+"% ("+r.length+")":"—")).join(" · ")}</p>
   <small>Mean of available rates, widened by ±${margin} points for sample breadth. Delayed retests are at least 24 hours after first exposure. This is a planning heuristic, not a statistical interval or predicted grade.</small>
   ${slow.size?`<p>Correct but over target time · ${esc([...slow].join(", "))}</p>`:""}</section>`;
 }
 function matrix(){
   return panel("Coverage by difficulty & format",`<div class="lab-scroll"><table><thead><tr><th>Course / topic</th><th>Foundational</th><th>Exam</th><th>Challenge</th><th>Families</th><th>Answer formats</th></tr></thead><tbody>${diagnostics().map(({h,rows})=>{
     const counts=new Map();
     for(const p of rows)counts.set(p.kind,(counts.get(p.kind)||0)+1);
     return `<tr><th>${esc(h.course)} · ${esc(h.title)}</th>${["Foundational","Exam-Level","Challenge"].map(d=>`<td>${rows.filter(p=>p.difficulty===d).length||"<strong>Gap · 0</strong>"}</td>`).join("")}<td>${new Set(rows.map(family)).size}</td><td>${esc([...counts].map(([k,n])=>k+" "+n).join(", "))}</td></tr>`
   }).join("")}</tbody></table></div>`);
 }
 function transfer(p){
   const candidates=topic(p.hub).problems.map(id=>ids.get(id)).filter(x=>family(x)!==family(p));
   const seen=new Set(state.attempts.map(a=>a.id));
   const rank=x=>4*Number(x.objective===p.objective&&!!p.objective)+2*Number(!seen.has(x.id))+Number(x.kind!==p.kind);
   return candidates.sort((a,b)=>rank(b)-rank(a))[0];
 }

 function report(course){
   const rows=ranked(course),mean=Math.round(rows.reduce((n,r)=>n+r.score,0)/rows.length);
   const attempts=state.attempts.filter(a=>ids.get(a.id)?.subject===course);
   const ratio=n=>attempts.length?Math.round(100*n/attempts.length)+"%":"—";
   const recent=state.session,pace=recent?.completed&&ids.get(recent.ids[0])?.subject===course&&recent.finished>recent.started?activeMs(recent)/60000/recent.ids.length:0;
   return `<p><strong>${mean}% readiness estimate</strong> · ${rows.reduce((n,r)=>n+r.due,0)} due ${pace?"· Last session "+pace.toFixed(1)+" min/question":""}</p>
    <p>Independent accuracy ${ratio(attempts.filter(independent).length)} · Hint use ${ratio(attempts.filter(a=>a.assisted).length)}</p><p class="small">Each topic needs up to five different problem families. Independent wins earn 80% credit, rising to full credit on a later day. Due answers lose a quarter of credit. A correct response after only early hints can earn 20% practice credit. Harder variants weigh more within a family. This is a study estimate, not a grade prediction.</p>
    <label>Simulate exam scope<select id="forecast-scope"><option value="">Whole course</option>${rows.map(r=>`<option value="${r.h.id}">${esc(r.h.title)}</option>`).join("")}</select></label>
    <div id="forecast">${forecast(attempts,rows)}</div>${constellation(rows)}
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

     const used=new Map();
     const schedule=Array.from({length:Math.max(0,Math.min(14,days+1))},(_,j)=>{
       const date=StudyConsistency.shiftDay(today,j);
       const heavy=assignments.filter(a=>!a.completed&&moment(a.dueAt||a.due)===date).length;
       const budget=Math.floor(p.minutes-Math.min(heavy*10,p.minutes/2));
       const due=new Set(StudyEngine.reviewDue(state.attempts,[...ids.keys()],Date.parse(date+"T23:59:59")));
       const weight=r=>r.score+25*(used.get(r.h.id)||0)-Math.min(20,r.rows.filter(q=>due.has(q.id)).length*4);
       const r=rows.slice().sort((a,b)=>weight(a)-weight(b))[0];
       used.set(r.h.id,(used.get(r.h.id)||0)+1);
       const recall=LabDecks.recall.filter((x,k)=>topic(x.hub).course===p.course&&StudyConsistency.localDay(new Date(db().reviews[k]?.due||0))===date).length;
       const review=Math.floor(budget*((recall||r.due) ? .45 : .3));
       return `<p>${j?date:"Today"} · ${heavy} assignments due · ${budget-review} min on ${esc(r.h.title)} · ${review} min cumulative review${recall?" · "+recall+" recall cards":""} ${btn("drill:"+r.h.id,"Practice")}</p>`;
     });
     return `<article><h3>${esc(p.course)} · ${esc(p.date)} · ${days<0?"Passed":days+" days left"}</h3>
     ${days<0?"":panel("Rolling plan · next "+schedule.length+" days","<small>Updates daily with deadlines, weak topics and scheduled reviews. Reserves 10 min per assignment up to half the daily budget.</small>"+schedule.join(""),true)}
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
     prev=s;return `<p class="${i&&!result.startsWith("Consistent")?"check-line":""}">${i+1}. ${CalculusCheck.preview(s,{}).html} ${esc(result)}</p>`
   }).join("")+"<small>Numerical checks on common real inputs cannot prove identities, domain restrictions, bounds or convergence.</small>";
 }



 const names={synthesis:"Synthesis",physics:"Physics",recall:"Rapid recall"};
 const topic=id=>hubs.find(h=>h.id===id);
 const scopeFor=page=>page==="hub"?state.route.id:"";
 const list=(kind,id)=>LabDecks[kind].map((x,i)=>({...x,i})).filter(x=>!id||x.hub===id||topic(x.hub)?.course===id);
 const done=(kind,i)=>kind==="recall"?Number(db().recall[i])>0:kind==="physics"?!!db().models[i]:state.attempts.some(a=>a.correct&&a.id===LabDecks.synthesis[i].id&&a.sessionStarted>=db().routes[a.id]);

 let signals=new Map();
 function indexSignals(){
   const won=new Map(),pending=new Set(missedIds());
   signals=new Map();
   for(const a of state.attempts){
     if(!independent(a))won.delete(a.id);
     else if(!won.has(a.id))won.set(a.id,Date.parse(a.at));
     signals.set(a.id,pending.has(a.id)?"◆ Review due":!independent(a)?"◐ In progress":Date.parse(a.at)-won.get(a.id)>=day?"✧ Retention verified":"✦ Independently mastered");
   }
 }
 function signal(p){
   return '<small class="mission-state">'+(signals.get(p.id)||"○ Unseen")+'</small>';
 }
 function preview(keys){
   const d=modal("Practice this set",`<label>Questions · ${keys.length} available<input type="number" min="1" max="${keys.length}" value="${Math.min(10,keys.length)}" required></label>
    <div class="actions">${[...new Set([5,10,20,keys.length])].filter(n=>n<=keys.length).map(n=>`<button data-size="${n}">${n===keys.length?"All":n}</button>`).join("")}</div><p role="status"></p><button class="primary">Start practice</button>`);
   const field=d.querySelector("input");
   function update(){
     const set=keys.slice(0,+field.value).map(id=>ids.get(id));
     d.querySelector("p").textContent=field.validity.valid?`About ${set.reduce((n,p)=>n+(+p.minutes||3),0)} minutes · `+["Foundational","Exam-Level","Challenge"].map(x=>set.filter(p=>p.difficulty===x).length+" "+x).join(" · "):"Choose a whole number within the available set.";
   }
   d.querySelectorAll("[data-size]").forEach(b=>b.onclick=()=>{field.value=b.dataset.size;update()});
   field.oninput=update;update();
   d.querySelector(".primary").onclick=()=>{if(field.reportValidity()){d.close();start(keys.slice(0,+field.value),"Filtered practice")}};
 }
 function resumeButton(){
   const r=db().last;
   return r?btn("continue",`Continue ${names[r.kind]} · ${topic(LabDecks[r.kind][r.i].hub).title}`):"";
 }
 function refreshDeckLabels(){
   document.querySelectorAll('[data-lab^="deck:"]').forEach(b=>{
     const kind=b.dataset.lab.split(":")[1],rows=list(kind,b.dataset.scope);
     const n=rows.filter(x=>done(kind,x.i)).length;
     b.innerHTML=`${names[kind]} · ${n}/${rows.length}<progress aria-label="${names[kind]} completion" value="${n}" max="${rows.length}"></progress>`;
   });
 }
 const direction={
 vectors:"West is opposite +x. Draw each displacement from the origin.",
 kinematics:"Rightward velocity is positive even during braking. The sign of acceleration sets its arrow.",
 forces:"Weight is vertical. The normal is perpendicular to the contact surface and kinetic friction opposes sliding.",
 circular:"Velocity is tangent in the direction of travel. The net force points toward the center.",
 energy:"The restoring force points to equilibrium. The mass continues through it on the first pass.",
 momentum:"The rear cart slows relative to the front one. The impulses are opposite.",
 rotation:"At the right rim positive rotation points up. The disk accelerates from rest.",
 torque:"Draw the radius from pivot to load and use the given force angle. On a balanced beam the support opposes the loads.",
 "angular-momentum":"Position points from the origin to the mass. Momentum follows velocity.",
 gravitation:"For clockwise travel turn the radius clockwise by 90° to get the tangent. Gravity points inward.",
 oscillations:"Acceleration points toward equilibrium. Check which way the mass is traveling.",
 waves:"Reflection reverses the propagation direction.",
 fluids:"Pressure on the inlet face pushes fluid into the pipe."
 };

 function tools(scope=""){
   const groups=Object.keys(names).map(kind=>{
     const n=list(kind,scope).length;
     return n?btn("deck:"+kind,names[kind]+" · "+n,`data-scope="${esc(scope)}"`):"";
   });
   return panel("Practice labs",`<span class="lab-resume">${resumeButton()}</span>${scope?btn("allLabs","Browse all labs"):""}<div class="deck-grid">${groups.join("")}</div><small>Choose a hub or practice across topics. Synthesis opens a graded drawing session. Physics and recall track progress separately.</small><details><summary>Quick drills · unscored</summary>${Object.entries(MissionTrainers.titles).map(([k,t])=>btn("train:"+k,t)).join("")}</details>`);
 }
 function deck(kind,id="",index){
   const all=LabDecks[kind],rows=list(kind,id);
   if(!rows.length)return;
   const row=rows.find(x=>x.i===index)||(kind==="recall"?rows.find(x=>db().reviews[x.i]?.due<=Date.now())||rows.find(x=>!db().reviews[x.i]):rows.find(x=>!done(kind,x.i)))||rows[0];
   const at=rows.indexOf(row),i=row.i,h=topic(row.hub);
   db().last={kind,i,scope:id};save();
   const subjects=courses.map(c=>{
     const opts=courseHubs(c).filter(t=>all.some(x=>x.hub===t.id));
     return opts.length?`<option value="${esc(c)}" ${id===c?"selected":""}>${esc(c)} · all topics</option><optgroup label="${esc(c)}">${opts.map(t=>`<option value="${t.id}" ${id===t.id?"selected":""}>${esc(t.title)} (${list(kind,t.id).length})</option>`).join("")}</optgroup>`:"";
   }).join("");
   const d=modal(names[kind]+" lab",`<div class="deck-grid"><label>Topic hub<select id="deck-topic"><option value="">All hubs (${all.length})</option>${subjects}</select></label>
     <label>Exercise<select id="deck-picker">${rows.map((x,j)=>`<option value="${x.i}" ${x.i===i?"selected":""}>${done(kind,x.i)?"✓ ":""}${j+1} · ${esc(x.q.includes(" · R = ")?x.q.split(" · ").reverse().join(" · ").slice(0,100):x.q.slice(0,100))}</option>`).join("")}</select></label></div>
     <div class="lab-row"><button type="button" id="deck-prev">← Previous</button><small id="deck-count"></small><button type="button" id="deck-next">Next →</button></div>
     <article class="deck-task"><small>${esc(h.course)} · ${esc(h.title)}</small><h3>${row.title?esc(row.title):esc(row.q)}</h3><div id="deck-body"></div></article>`);
   d.style.setProperty("--sector",window.Arcade?.color(h.course)||"var(--ink)");
   d.classList.add("lab-sector");
   const body=d.querySelector("#deck-body");
   d.addEventListener("close",()=>{refreshDeckLabels();document.querySelectorAll(".lab-resume").forEach(el=>el.innerHTML=resumeButton());document.querySelectorAll("[data-lab=continue]").forEach(b=>b.outerHTML=resumeButton())});
   const open=(j,t=id)=>{d.remove();deck(kind,t,j)};
   const next=()=>open(rows[(at+1)%rows.length].i);
   const count=()=>{
     d.querySelector("#deck-count").textContent=`${at+1} of ${rows.length} · ${rows.filter(x=>done(kind,x.i)).length} completed`;
     const option=d.querySelector("#deck-picker").selectedOptions[0];
     option.textContent=(done(kind,i)?"✓ ":"")+option.textContent.replace(/^✓ /,"");
   };
   count();
   d.querySelector("#deck-topic").onchange=e=>open(undefined,e.target.value);
   d.querySelector("#deck-picker").onchange=e=>open(+e.target.value);
   d.querySelector("#deck-prev").onclick=()=>open(rows[(at+rows.length-1)%rows.length].i);
   d.querySelector("#deck-next").onclick=next;
   if(kind==="recall"){

     const timing=db().reviews[i],due=rows.filter(x=>db().reviews[x.i]?.due<=Date.now());
     body.innerHTML=`<p>${timing?"Next review · "+new Date(timing.due).toLocaleString():"New card"} · ${due.length} due</p>${due.length?'<button id="review-due">Review due cards</button>':""}
       <details><summary>Reveal after answering</summary><p>${esc(row.a)}</p>
       <div class="actions">${["Again","Hard","Good","Easy"].map((label,j)=>`<button id="${["again","hard","known","easy"][j]}" data-grade="${j}">${label}</button>`).join("")}</div></details><small>${Number(db().recall[i])||0} consecutive successful recalls</small>`;
     const queue=body.querySelector("#review-due");
     if(queue)queue.onclick=()=>open(due[0].i);
     body.querySelectorAll("[data-grade]").forEach(b=>b.onclick=()=>{
       const g=Number(b.dataset.grade),prior=timing?.days||0;
       const days=g?Math.min(90,Math.max([0,1,3,7][g],Math.round(prior*[0,1.2,2,3][g]))):0;
       db().reviews[i]={days,due:Date.now()+(days?days*day:600000)};
       db().recall[i]=g?(Number(db().recall[i])||0)+1:0;
       save();
       const upcoming=rows.slice(at+1).concat(rows.slice(0,at));
       const candidate=upcoming.find(x=>(db().reviews[x.i]?.due||Infinity)<=Date.now())||upcoming.find(x=>!db().reviews[x.i]);
       if(candidate)open(candidate.i);
       else {body.textContent="Caught up · next review "+new Date(Math.min(...rows.map(x=>db().reviews[x.i].due))).toLocaleString();count()}
     });
   }else if(kind==="synthesis"){
     body.innerHTML=`<p>Build a route from memory or reveal the options before drawing. Assume selective transformations as stated and neutral workups unless specified. Ph = phenyl, Et = ethyl, Me = methyl, Ac = acetyl, Ts = tosyl, Ar = the indicated aryl group.</p>
       ${row.options.map((o,j)=>`<button class="reagent" data-choice="${j}">${esc(o)}</button>`).join("")}<p role="status"></p><button id="draw-route" hidden>Draw and check each step →</button>`;
     const launch=body.querySelector("#draw-route");
     body.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{
       const ok=+b.dataset.choice===row.key;
       body.querySelector('[role="status"]').textContent=(ok?"Route selected. ":"Try again. ")+row.why;
       launch.hidden=!ok;
     });
     MissionTrainers.blind(body,row,launch);
     launch.onclick=()=>{db().routes[row.id]??=Date.now();save();d.remove();start([row.id],"Synthesis lab")};
   }else buildModel(body,row,()=>{db().models[i]=true;save();count()});
 }
 function buildModel(body,row,complete){
   const palette=["#d78836","#dc598f","#21a27c","#7191fb"];
   body.innerHTML=`<p>${esc(row.q)}</p>${row.arrows.length?`<small>Right is +x. Measure angles counterclockwise from +x in degrees. Positive torque is counterclockwise. Arrows show direction only.</small>
     <div class="deck-grid"><svg viewBox="0 0 200 200" role="img" aria-label="Direction diagram"><path stroke="currentColor" opacity=".35" d="M5 100H195M100 5V195"/><text x="180" y="94" fill="currentColor">+x</text><text x="104" y="18" fill="currentColor">+y</text><g></g></svg>
     <div>${row.arrows.map(([name],j)=>`<label><span style="color:${palette[j]}">◆</span> ${esc(name)}<select><option value="">Direction</option>${[0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330].map(x=>`<option value="${x}">${x}°</option>`).join("")}</select></label>`).join("")}</div></div>`:""}
     <p>Keep full precision until the end. Answers within 0.1% are accepted. Use 0 for a zero result.</p>
     <form id="model-form">${row.steps.map(([name])=>`<label>${esc(name)}<input type="number" step="any" required></label>`).join("")}
     <button type="submit">Check model</button></form><div role="status"></div>`;
   const picks=[...body.querySelectorAll("select")],inputs=[...body.querySelectorAll("input")],out=body.querySelector('[role="status"]');
   const controls=[...picks,...inputs];
   controls.forEach((el,j)=>el.value=db().physicsDrafts[row.i]?.[j]||"");
   body.oninput=event=>{
     if(event){db().physicsDrafts[row.i]=controls.map(el=>el.value);save()}
     out.classList.remove("mission-win");out.textContent="";
     if(picks.length)body.querySelector("g").innerHTML=picks.map((s,j)=>s.value?`<path transform="translate(100 100) rotate(-${+s.value}) scale(${1-j*.16})" stroke="${palette[j]}" stroke-width="3" fill="none" d="M0 0H80L71 6M80 0L71 -6"/>`:"").join("");
   };
   body.oninput();
   body.querySelector("form").onsubmit=e=>{
     e.preventDefault();
     const j=picks.findIndex((s,k)=>s.value!==String(row.arrows[k][1]));
     if(j>=0){out.textContent="Recheck the direction of "+row.arrows[j][0]+". Measure from +x. "+(direction[row.hub]||"");picks[j].focus();return}
     const n=inputs.findIndex((s,k)=>!s.value||!LabDecks.accept(+s.value,row.steps[k][1]));
     const solved=row.steps.slice(0,n<0?inputs.length:n).map(([name,v,why])=>`<li>${esc(why)} <b>${esc(name)} ≈ ${Number(v.toPrecision(7))}</b></li>`).join("");
     out.innerHTML=`<ol>${solved}</ol>`;
     if(n>=0){out.append("Recheck "+row.steps[n][0]+". "+row.steps[n][2]);inputs[n].focus();return}
     delete db().physicsDrafts[row.i];out.append("Correct. All steps checked.");out.classList.add("mission-win");complete();
   };
   MissionTrainers.physics(body,row);
 }

 function errors(){
   const week=db().errors.filter(x=>Date.now()-x.time<7*day);
   return week.length?panel("Mistake patterns · last 7 days",mistakes.map((t,i)=>{
     const n=week.filter(x=>x.tag===t).length;return n?btn("repeat:"+i,t+" · "+n):"";
   }).join(""),true):"";
 }
 function feedbackTools(p){
   if(isExam())return;
   if(feedback?.status==="correct"){
     const other=transfer(p);
     if(other)add(".feedback",btn("transfer:"+other.id,"Transfer challenge · "+other.title));
     return;
   }
   if(feedback?.status!=="incorrect")return;
   const raw=draft().answer;
   let hint=p.commonTrap||p.trap||"Recheck your method before retrying.";
   if(p.kind==="number"&&Number(raw)&&StudyEngine.grade(p,String(-Number(raw)),draft().units??p.units).status==="correct")hint="Check the sign against the chosen positive direction.";
   if(p.checkpoints){
     const {answers,index}=CalcSteps.read(p,raw);
     const bad=p.checkpoints.findIndex((step,i)=>i<=index&&CalculusCheck.check(step,answers[i])?.status!=="correct");
     if(bad>=0)hint="First issue · Step "+(bad+1)+" · "+p.checkpoints[bad].ask+" — "+hint;
   }else if(p.kind==="pathway"){
     const {rows}=ReactionSteps.read(p,raw);
     for(const [i,step] of p.path.entries()){
       const m=ReactionSteps.evaluate(step,rows[i]);
       if(m.status==="correct")continue;
       hint="Step "+(i+1)+" · "+(m.arrows!=="correct"?"Trace each electron pair from its donor to the accepting atom or bond.":"Recheck intermediate connectivity, formal charges and valence.")+" "+step.instruction;break;
     }
   }
   add(".feedback",`<p>${html(String(hint))}</p><label>What went wrong?<select id="lab-miss"><option value="">Tag this attempt</option>${mistakes.map(m=>`<option>${m}</option>`).join("")}</select></label>`);
 }
 function readiness(){
   return panel("Readiness & topic map",`<select aria-label="Readiness course" id="lab-course">${courses.map(c=>`<option>${c}</option>`).join("")}</select><div id="lab-report">${report(courses[0])}</div>`);
 }
 function debrief(){
   const s=state.session;if(!s?.completed)return "";
   const rows=state.attempts.filter(a=>a.sessionStarted===s.started||a.attemptId?.startsWith("session:"+s.started+":"));
   const weak=ranked().find(x=>x.rows.some(p=>s.ids.includes(p.id)&&!rows.some(a=>a.id===p.id&&independent(a))));
   return `<section class="panel lab"><h2>Mission debrief</h2><p>${rows.filter(independent).length} independent wins / ${s.ids.length} questions · ${rows.filter(a=>a.correct).length} correct overall · ${Math.max(0,Math.round(activeMs(s)/60000))} min active</p>${paceTable(s)}${weak?btn("drill:"+weak.h.id,"Revisit "+weak.h.title):"Try a spaced review on a later day."}</section>`;
 }


 const worlds="ice lava forest cloud brass desert ocean rift mycelia aurelia kuro vitro ferrum rosa zephyr vectra".split(" ");
 const art=x=>"world-"+x+".png";
 function settlement(p){
   const c=courses.find(x=>x===p.topic)||[...courses].sort((a,b)=>b.length-a.length).find(x=>p.title?.includes(x)),r=ranked(c);
   const mean=Math.round(r.reduce((n,x)=>n+x.score,0)/r.length),wins=state.attempts.filter(a=>independent(a)&&ids.has(a.id)&&(!c||ids.get(a.id).subject===c));
   const earliest=new Map(),families=new Set();
   let retained=false;
   for(const a of wins){
     families.add(family(ids.get(a.id)));
     const t=Date.parse(a.at);
     if(t-earliest.get(a.id)>=day)retained=true;
     if(!earliest.has(a.id))earliest.set(a.id,t);
   }
   const gates=[wins.length>0,families.size>=2,retained,mean>=60,mean>=80&&wins.some(a=>a.timed&&ids.get(a.id).difficulty==="Challenge")];
   const level=gates.includes(false)?gates.indexOf(false):gates.length;
   const goals=["Solve one question unaided","Solve two different problem families unaided","Repeat an unaided win after 24 hours","Reach 60% readiness","Reach 80% and solve a timed Challenge unaided","Starport complete"];
   return `<section class="lab"><strong>${["Landing site","Field camp","Observatory","Research town","Launch tower","Starport"][level]}</strong> · ${esc(c||"All courses")} · ${mean}% readiness
   <svg viewBox="0 0 180 32" width="100%" shape-rendering="crispEdges" aria-hidden="true"><path fill="#5ba5b8" d="M0 29h180v3H0z"/>${level?`<path class="lab-beacon" fill="#ffcd69" d="M163 6h9v2h-9zM166 4h3v6h-3z"/>`:""}${Array.from({length:1+level*3},(_,j)=>`<g transform="translate(${3+13*j} 29)"><rect y="-${9+j*5%18}" width="11" height="${9+j*5%18}" fill="#49789e"/><path stroke="#fbd87d" stroke-width="3" d="M2 -5h2m3 0h2"/></g>`).join("")}</svg><small>${goals[level]}</small></section>`;
 }
 const unlocked=()=>new Map(Orbitarium.inventory().planets.map(p=>{const w=OrbitCore.world(p);return [w.src,w]}));
 function atlas(){
   const inv=Orbitarium.inventory(),seen=unlocked();
   modal("Discovery atlas",`<p>${seen.size}/16 landscapes · Choose a discovered surface for Mission Control.</p>${btn("scene","Default skyline")}${seen.size?btn("scene:daily","Rotate daily")+btn("scene:latest","Latest planet"):""}<div class="lab-atlas">${worlds.map(k=>{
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
     const recallDue=LabDecks.recall.filter((x,i)=>db().reviews[i]?.due<=Date.now()).length;
     if(recallDue)place(btn("recalls",recallDue+" recall cards due"));
     const next=ranked(db().plans.filter(x=>x.date>=StudyConsistency.localDay()).sort((a,b)=>a.date.localeCompare(b.date))[0]?.course||courses.find(c=>c===state.filters.course))[0];
     const due=db().schedule.filter(x=>x.time<=Date.now()&&!state.attempts.some(a=>a.id===x.id&&Date.parse(a.at)>=x.time));
     const reviews=missedIds().length;
     const suggestions=`<div class="lab actions">${resumeButton()}${reviews?btn("overdue",reviews+" reviews due"):""}${btn("drill:"+next.h.id,"6-question drill · "+next.h.title)} ${btn("ready","Readiness")} ${due.length?btn("due","Follow-up · "+due.length):""}</div>${shelf()}${db().plans.length?panel("Upcoming exams",plans()):""}`;
     if($(".hero"))add(".hero",suggestions,"afterend");else place(suggestions);
     if(db().scene&&$(".hero .skyline")){
       const scenes=[...unlocked().keys()];
       const choice=db().scene==="latest"?scenes.at(-1):db().scene==="daily"?scenes[Math.floor(Date.parse(StudyConsistency.localDay())/day)%scenes.length]:scenes.find(src=>src===art(db().scene));
       if(choice){
       const img=$(".hero .skyline");img.src=choice;img.classList.add("lab-scene")}
     }
   }
   if(page==="builder"){blueprint();place(shelf()+planner()+tools())}
   if(page==="assignments")place(planner());
   if(page==="reference"||page==="library")place(tools(page==="library"?(state.filters.hub!=="All"?state.filters.hub:state.filters.course!=="All"?state.filters.course:""):""));
   if(page==="hub")add(".page-head",tools(scopeFor(page)),"afterend");
   if(page==="library")add("form.filters",panel("Saved searches",`<label>Preset name<input id="lab-name" maxlength="60"></label>${btn("preset","Save current filters")}${db().presets.map((r,i)=>`<div>${btn("load:"+i,r.name)} ${btn("delete:"+i,"Remove")}</div>`).join("")}`),"afterend");
   refreshDeckLabels();
   if(page==="learn"&&courses.includes(state.filters.course))add(".page-head",btn("allCourses",state.filters.course+" × · All courses"));
   if(page==="coverage")place(matrix());
   if(page==="progress")place(readiness()+errors());
   if(page==="mistakes")place(errors());
   if(page==="summary")place(debrief());
 }
 document.addEventListener("click",e=>{
   const b=e.target.closest("[data-lab]");if(!b)return;
   const [a,k]=b.dataset.lab.split(":"),i=Number(k),d=b.closest("dialog"),s=state.session;
   switch(a){
     case "allCourses":changeCourse("All",true);go("learn");break;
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
     case "transfer":start([k],"Transfer challenge");break;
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
     case "train":MissionTrainers.open(k,modal);break;
     case "allLabs":modal("All lab topics",tools()).querySelector("details").open=true;refreshDeckLabels();break;
     case "continue":{const r=db().last;d?.remove();deck(r.kind,r.scope,r.i);break}
     case "recalls":deck("recall");break;
     case "deck":d?.remove();deck(k,b.dataset.scope);break;
     case "atlas":atlas();break;
     case "scene":db().scene=k||"";d.close();refresh();break;
   }
 });
 document.addEventListener("change",e=>{
   if(e.target.id==="forecast-scope"){
     const rows=ranked($("#lab-course").value).filter(r=>!e.target.value||r.h.id===e.target.value);
     $("#forecast").innerHTML=forecast(state.attempts,rows);
   }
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
 return {ranked,independent,family,modal,load,track,preview,signal,indexSignals,prepare,clean,initialize,complete,cancelPlan:()=>{plan=null},mix,variant,mount,waitForChemistry,scans,settlement,discover,reminder};
})();

