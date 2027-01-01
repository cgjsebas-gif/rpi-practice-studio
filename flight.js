window.Flight=(()=>{
 const $=(s,n=document)=>n.querySelector(s),all=(s,n=document)=>[...n.querySelectorAll(s)],e=StudioStem.escape;
 const by=new Map(bank.map(q=>[q.id,q])),hub=id=>hubs.find(h=>h.id===id);
 const actions={},hooks=[],initializers=[],cleaners=[],finishers=[];
 const btn=(id,label,value="")=>`<button type="button" data-flight="${e(id)}" data-val="${e(value)}">${e(label)}</button>`;
 const panel=(title,body)=>`<details class="panel flight"><summary>${e(title)}</summary>${body}</details>`;
 const add=(selector,content,where="beforeend")=>$(selector)?.insertAdjacentHTML(where,content);
 const dialog=(title,html)=>{const d=Lab.modal(title,html);d.classList.add("flight");return d};
 const list=v=>Array.isArray(v)?v:[],str=x=>typeof x==="string"?x.slice(0,4000):"";
 const valid=ids=>[...new Set(list(ids).filter(id=>by.has(id)))];
 function clean(x={}){
   x=x||{};
   const v={split:x.split===true,adaptive:x.adaptive===true,minutes:[10,15,25,35,60].includes(x.minutes)?x.minutes:25,
     sets:list(x.sets).filter(r=>str(r?.name)).map(r=>({name:str(r.name),ids:valid(r.ids)})),
     notes:Object.fromEntries(Object.entries(x.notes||{}).filter(([id])=>by.has(id)).map(([id,r])=>[id,{quote:str(r?.quote),note:str(r?.note)}]))};
   for(const f of cleaners)f(v,x);
   return v;
 }
 const db=()=>state.lab.flight??=clean();
 const save=()=>persist();
 const grades=["Foundational","Exam-Level","Challenge"];
 function mount(page,p,api){
   db();
   if(isExam()){if(page==="practice"&&state.session.profile)add(".session-strip",`<small>${e(state.session.profile)} · ${e(state.session.rules||"")}</small>`);return}
   if(page==="home")add(".hero",`<div class="flight actions">${btn("daily","✦ Today’s mission · "+db().minutes+" min")}${btn("tools","Study tools · ⌘K")}</div>`,"afterend");
   if(page==="library"||page==="bookmarks")add("#content",`<div class="flight actions">${btn("sets","Collections")}${page==="library"?btn("collect","Save filtered set"):""}${btn("tools","Study tools")}</div>`,"afterbegin");
   if(page==="progress")add("#content",panel("Confidence & upcoming reviews",calibration()),"afterbegin");
   if(page==="practice"&&$(".question form")&&p){
     const note=db().notes[p.id]||{};
     add(".question .prompt",`<div class="flight">${btn("split","Split view")}${btn("collect","Collect",p.id)}${btn("annotate","Annotate selection",p.id)}<div id="annotation">${note.quote?`<mark>${e(note.quote)}</mark>`:""} ${e(note.note||"")}</div></div>`,"afterend");
     if(db().split)split();
   }
   for(const f of hooks)f(page,p,api);
 }
 function split(){
   const card=$(".question"),form=$(".question form");
   if(!card||!form)return;
   const left=document.createElement("section"),right=document.createElement("section");
   while(card.firstChild&&card.firstChild!==form)left.append(card.firstChild);
   while(card.firstChild)right.append(card.firstChild);
   card.classList.add("dual");card.append(left,right);
 }
 actions.split=()=>{db().split=!db().split;save();render()};
 actions.annotate=(_,id)=>{
   const quote=String(getSelection()).trim().slice(0,500)||db().notes[id]?.quote||"";
   const d=dialog("Problem annotation",`<label>Selected phrase<input id="quote" value="${e(quote)}"></label><label>My note<textarea maxlength="4000">${e(db().notes[id]?.note||"")}</textarea></label><button id="commit-note">Save annotation</button>`);
   $("#commit-note",d).onclick=()=>{db().notes[id]={quote:$("#quote",d).value,note:$("textarea",d).value};save();d.close();render()};
 };
 function collect(ids){
   if(!ids.length)return dialog("Collection","No matching problems.");
   const d=dialog("Save "+ids.length+" problems",`<form><label>New or existing name<input required maxlength="90" list="lists"></label><datalist id="lists">${db().sets.map(x=>`<option value="${e(x.name)}"></option>`).join("")}</datalist><button>Add to collection</button></form>`);
   $("form",d).onsubmit=ev=>{ev.preventDefault();const name=$("input",d).value.trim();if(!name)return;
     let x=db().sets.find(x=>x.name===name);
     if(!x){x={name,ids:[]};db().sets.push(x)}
     x.ids=valid(x.ids.concat(ids));save();d.remove();actions.sets()};
 }
 actions.collect=(_,id)=>collect(id?[id]:filtered().map(p=>p.id));
 actions.sets=()=>{
   const d=dialog("My collections",db().sets.map((x,i)=>`<section><b>${e(x.name)} · ${x.ids.length}</b>${btn("launch","Practice",i)}${btn("packet","Print",i)}${btn("share","Show IDs",i)}${btn("drop","Delete",i)}</section>`).join("")+`<label>Import shared IDs<textarea></textarea></label><button id="import-list">Import valid IDs</button>`);
   $("#import-list",d).onclick=()=>{const ids=valid($("textarea",d).value.split(/[\s,]+/));d.remove();collect(ids)};
 };
 actions.share=(_,i)=>dialog("Copy problem IDs",`<textarea readonly>${e(db().sets[i].ids.join("\n"))}</textarea>`);
 actions.drop=(b,i)=>{if(confirm("Remove this collection? Your attempts stay saved.")){db().sets.splice(+i,1);save();b.closest("dialog").remove();actions.sets()}};
 actions.launch=(b,i)=>{b.closest("dialog").remove();start([...db().sets[i].ids],"Collection")};
 function calibration(){
   const a=state.attempts.filter(x=>["incorrect","correct"].includes(x.status));
   const dates=[0,1,3,7].map(n=>new Set(StudyEngine.reviewDue(a,[...by.keys()],Date.now()+86400000*n)));
   return ["Confident","Unsure","Guessed"].map(k=>{const s=a.filter(x=>x.confidence===k);return `<p>${k} · ${s.filter(x=>x.correct).length} / ${s.length} correct</p>`}).join("")+btn("confident","Review confident misses")+`<p>Cumulative reviews due if you pause · today ${dates[0].size}, tomorrow ${dates[1].size}, in 3 days ${dates[2].size}, in 7 days ${dates[3].size}.</p>`+btn("forecast","Preview upcoming topics");
 }
 actions.forecast=()=>{
   const soon=new Set(StudyEngine.reviewDue(state.attempts,[...by.keys()],Date.now()+7*86400000));
   dialog("Due within seven days",hubs.map(h=>{const n=h.problems.filter(id=>soon.has(id)).length;return n?btn("dueHub",h.title+" · "+n,h.id):""}).join("")||"No upcoming reviews.");
 };
 actions.dueHub=(b,h)=>{b.closest("dialog").remove();start(StudyEngine.reviewDue(state.attempts,hub(h).problems,Date.now()+7*86400000),"Early review")};
 actions.confident=()=>{
   const xs=[...new Map(state.attempts.map(a=>[a.id,a])).values()].filter(a=>a.confidence==="Confident"&&a.status==="incorrect"&&by.has(a.id));
   if(xs.length)start(xs.map(a=>a.id),"Confident misses");else dialog("Confidence","No unresolved confident misses.");
 };
 function mission(minutes,course){
   const today=StudyConsistency.localDay(),exam=state.lab.plans.filter(p=>p.date>=today).sort((a,b)=>a.date.localeCompare(b.date))[0];
   const due=new Set(missedIds()),last=new Map(state.attempts.map(a=>[a.id,a]));
   const rows=Lab.ranked(course),queue=[];
   for(const r of rows){
     const score=q=> (due.has(q.id)?120:0)+(last.get(q.id)?.status==="incorrect"?35:0)+(last.has(q.id)?0:15)+(q.difficulty===grades[r.score<35?0:r.score<75?1:2]?15:0);
     for(const [j,q] of r.rows.slice().sort((a,b)=>score(b)-score(a)).slice(0,8).entries())
       queue.push({q,weight:score(q)-r.score-j*15+(r.h.course===exam?.course?45:0)});
   }
   const ids=[],seen=new Set();
   let left=minutes;
   for(const {q} of queue.sort((a,b)=>b.weight-a.weight)){
     const m=+q.minutes||3;if(m>left||seen.has(Lab.family(q)))continue;
     left-=m;ids.push(q.id);seen.add(Lab.family(q));
   }
   return {ids,due:ids.filter(id=>due.has(id)).length,minutes:minutes-left,exam};
 }
 actions.daily=()=>{
   const d=dialog("Today’s mission",`<label>Minutes<select id="budget">${[10,15,25,35,60].map(n=>`<option ${db().minutes===n?"selected":""}>${n}</option>`).join("")}</select></label><label>Focus<select id="scope"><option value="">All courses</option>${[...new Set(hubs.map(h=>h.course))].map(c=>`<option>${e(c)}</option>`).join("")}</select></label><label><input type="checkbox" id="adapt" ${db().adaptive?"checked":""}> Adapt difficulty after each question</label><article></article><button id="launch-day">Start mission</button>`);
   function update(){
     const m=mission(+$("#budget",d).value,$("#scope",d).value);
     $("article",d).innerHTML=`<p>${m.minutes} min estimated · ${m.due} due · ${m.exam?"Nearest exam · "+e(m.exam.course):"Prioritizing weak topics"}</p>`+m.ids.map(id=>`<p>${e(hub(by.get(id).hub).title)} · ${e(by.get(id).difficulty)}</p>`).join("");
     $("#launch-day",d).disabled=!m.ids.length;
     $("#launch-day",d).onclick=()=>{db().minutes=+$("#budget",d).value;db().adaptive=$("#adapt",d).checked;save();d.remove();start(m.ids,"Daily mission")};
   }
   d.onchange=update;update();
 };
 function adapt(s){
   if(s.mode!=="Daily mission"||!db().adaptive||s.index+1>=s.ids.length||s.responses[s.index+1])return;
   const a=s.responses[s.index],p=by.get(s.ids[s.index+1]);if(!a||a.hints?.length)return;
   const delta=a.status==="incorrect"?-1:a.status==="correct"?1:0;
   if(!delta)return;
   const q=hub(p.hub).problems.map(id=>by.get(id)).find(x=>x&&x.difficulty===grades[grades.indexOf(p.difficulty)+delta]&&!s.ids.includes(x.id));
   if(q&&!missedIds().includes(p.id)){s.ids[s.index+1]=q.id;delete state.drafts[q.id];s.adjustment="Adapted to "+q.difficulty}
 }
 hooks.push((page,p)=>{if(page==="practice"&&state.session?.adjustment)add(".session-strip",`<small>${e(state.session.adjustment)}</small>`)});
 actions.tools=()=>dialog("Study tools",Object.entries(menu).map(([id,label])=>btn(id,label)).join(""));
 const menu={daily:"Today’s mission",sets:"My collections",confident:"Confident misses",forecast:"Upcoming reviews"};
 document.addEventListener("click",ev=>{
   const b=ev.target.closest("[data-flight]");if(!b||isExam())return;
   actions[b.dataset.flight]?.(b,b.dataset.val);
 });
 return {$,all,e,btn,panel,add,dialog,db,save,list,str,valid,by,hub,actions,hooks,initializers,cleaners,finishers,menu,clean,mount,mission,adapt,initialize:s=>initializers.forEach(f=>f(s))};
})();
