(({ $,all,e,btn,panel,add,dialog,db,save,list,str,valid,by,hub,actions,hooks,initializers,cleaners,menu })=>{
 let api, pending;
 const courses=[...new Set(hubs.map(h=>h.course))];
 const unique=xs=>[...new Set(xs)];
 const options=xs=>xs.map(x=>`<option>${e(x)}</option>`).join("");
 const profile=x=>({name:str(x.name),course:str(x.course),topics:unique(list(x.topics).filter(id=>hub(id)?.course===x.course)),n:Math.max(1,Math.min(100,+x.n||10)),minutes:Math.max(1,Math.min(300,+x.minutes||60)),rules:str(x.rules),format:str(x.format),difficulty:str(x.difficulty),closed:!!x.closed,work:!!x.work,newOnly:!!x.newOnly});
 cleaners.push((v,x)=>{v.profiles=list(x.profiles).filter(p=>p&&courses.includes(p.course)).map(profile)});
 initializers.push(s=>{
   if(pending&&s.mode==="Practice exam"&&s.ids.join()===pending.ids.join()){
     const p=pending.p;s.closedBook=p.closed;s.showWork=p.work;s.profile=p.name;s.rules=p.rules;
   }
   pending=null;
 });
 function candidates(p){
   const prior=new Set(state.attempts.map(a=>a.id));
   return bank.filter(q=>p.topics.includes(q.hub)&&(!p.newOnly||!prior.has(q.id))&&(p.format==="Any"||p.format===q.kind)&&(p.difficulty==="Any"||p.difficulty===q.difficulty));
 }
 function version(p){
   const rows=shuffle(candidates(p)),seen=new Set(),out=[],counts={};
   while(rows.length&&out.length<p.n){
     const rank=q=>(counts[q.hub]||0)+1000*seen.has(Lab.family(q));
     rows.sort((a,b)=>rank(a)-rank(b));
     const q=rows.shift();seen.add(Lab.family(q));counts[q.hub]=(counts[q.hub]||0)+1;out.push(q.id);
   }
   return shuffle(out);
 }
 menu.profiles="Exam profiles & rehearsals";
 actions.profiles=()=>{
   const d=dialog("Exam profiles",`<article>${db().profiles.map((p,i)=>`<section><strong>${e(p.name)}</strong> · ${p.minutes} min · ${p.n} questions<p>${e(p.rules)}</p>${btn("sit","New rehearsal",i)}${btn("scopePrep","Prepare",i)}${btn("paper","Print version",i)}${btn("removeProfile","Remove",i)}</section>`).join("")}</article>
   <form><label>Instructor / exam name<input name="name" required maxlength="100"></label><label>Course<select name="course">${options(courses)}</select></label><fieldset><legend>Included topics · balanced by hub</legend><div id="topics"></div></fieldset>
   <div class="cells"><label>Format<select name="format"></select></label><label>Level<select name="difficulty">${options(["Any","Foundational","Exam-Level","Challenge"])}</select></label>
   <label>Count<input name="n" type="number" min="1" max="100" required value="10"></label><label>Minutes<input name="minutes" type="number" min="1" max="300" required value="60"></label></div>
   <label><input type="checkbox" name="newOnly"> Exclude attempted problems</label><label><input type="checkbox" name="closed" checked> Closed book</label><label><input type="checkbox" name="work" checked> Require supporting work</label>
   <label>Calculator, notation & grading rules (reminders)<textarea name="rules"></textarea></label><output></output><button>Save profile</button></form>`);
   const f=$("form",d),course=f.elements.course;
   const read=()=>profile({...Object.fromEntries(new FormData(f)),topics:new FormData(f).getAll("topics")});
   function update(){
     const p=read(),n=candidates(p).length;
     $("output",f).textContent=n+" eligible problems";$("button",f).disabled=n<p.n;
   }
   course.onchange=()=>{
     $("#topics",d).innerHTML=hubs.filter(h=>h.course===course.value).map(h=>`<label><input type="checkbox" checked name="topics" value="${e(h.id)}"> ${e(h.title)}</label>`).join("");
     f.elements.format.innerHTML=options(["Any",...unique(bank.filter(q=>q.subject===course.value).map(q=>q.kind))]);update();
   };
   f.onchange=update;f.oninput=update;course.onchange();
   f.onsubmit=ev=>{ev.preventDefault();const p=read();if(candidates(p).length<p.n)return;db().profiles.push(p);save();d.remove();actions.profiles()};
 };
 actions.removeProfile=(b,i)=>{db().profiles.splice(i,1);save();b.closest("dialog").remove();actions.profiles()};
 actions.scopePrep=(_,i)=>{
   const p=db().profiles[i],rows=Lab.ranked(p.course).filter(r=>p.topics.includes(r.h.id));
   dialog(p.name,`<p>Selected topics · ${Math.round(rows.reduce((s,r)=>s+r.score,0)/Math.max(1,rows.length))}% readiness. Start with the lowest estimates.</p>`+rows.map(r=>btn("prep",r.score+"% · "+r.h.title,r.h.id)).join(""));
 };
 actions.prep=(_,id)=>start(shuffle([...hub(id).problems]).slice(0,5),"Exam preparation");
 actions.sit=(_,i)=>{
   const p=db().profiles[i],ids=version(p);
   if(ids.length<p.n)return dialog("Too few remaining questions","Only "+ids.length+" match. Save a broader profile.");
   pending={p,ids};start(ids,"Practice exam",p.minutes);
 };
 function packet(ids){
   if(!ids.length)return dialog("Print","Select a nonempty set first.");
   const d=dialog("Printable packet",`<label>Problems from this set<input type="number" min="1" max="${ids.length}" value="${Math.min(20,ids.length)}"></label>
   <label>Blank work space (cm)<input type="number" min="0" max="20" value="5"></label>
   ${["Separate answer key","Worked solutions where available","Include hub formulas","New page per problem","Shuffle version","Large diagrams"].map((x,i)=>`<label><input type="checkbox" id="pr${i}"> ${x}</label>`).join("")}<button id="print-go">Preview / print</button><output></output>`);
   $("#print-go",d).onclick=async ev=>{
     const [n,h]=all("input[type=number]",d);if(!n.reportValidity()||!h.reportValidity())return;
     const flag=i=>$("#pr"+i,d).checked,ps=(flag(4)?shuffle([...ids]):ids).slice(0,+n.value).map(id=>by.get(id));
     const section=document.createElement("section");section.id="print-set";
     const b=ev.target;b.disabled=true;
     try{
       if(ps.some(p=>p.sourceId))await PhysicsFinals.load();
       if(ps.some(p=>p.subject.startsWith("Organic"))&&!window.OCL){await Lab.load("openchemlib");await Lab.load("molecule-resources")}
       if(!d.open||isExam())return;
       const render=x=>api.stem(String(x||""));
       const answer=p=>p.calcForm?CalculusFinals.solution(p):p.path?ReactionSteps.solutions(p):p.kind==="molecule"?MoleculeStudio.solutions(p):p.kind==="mechanism"?MechanismStudio.solutions(p):render([p.answer].flat().filter(x=>typeof x==="string"||typeof x==="number").join(" / ")||p.solution||p.explanation||p.calculate||"Self-review");
       section.className=flag(5)?"print-large":"";
       section.innerHTML="<h1>Practice Studio · "+ps.length+" problems · 10 practice points each</h1>"+
         (flag(2)?unique(ps.map(p=>p.hub)).map(k=>render(hub(k).equation)).join("<br>"):"")+
         ps.map((p,i)=>`<article style="break-before:${flag(3)?"page":"auto"}"><h2>${i+1}. ${e(p.title)}</h2>${p.calcForm?CalculusFinals.math(p.prompt):render(p.prompt)}${api.safeVisual(p)}
         ${(p.options||[]).map((o,j)=>`<p>${render(o.label??o)} ${p.sourceId?PhysicsFinals.option(p,j):""}</p>`).join("")}
         ${(p.path||[]).map(s=>render(s.instruction)).join("<br>")}<div style="height:${+h.value}cm"></div></article>`).join("")+
         (flag(0)||flag(1)?'<h1 style="break-before:page">Review key</h1>'+ps.map((p,i)=>`<article><h3>${i+1}. ${e(p.title)}</h3>${answer(p)}${flag(1)?render(p.explanation||p.solution||p.calculate):""}</article>`).join(""):"");
       document.body.append(section);
       await Lab.scans();
       await Promise.all(all("img",section).map(img=>{img.loading="eager";return img.decode()}));
       if(!d.open||isExam())return;
       all("dialog[open]").forEach(x=>x.close());document.body.classList.add("printing-set");window.print();
     }catch(err){$("output",d).textContent="Could not prepare the packet. Check images and connection. "+err.message}
     finally{section.remove();document.body.classList.remove("printing-set");b.disabled=false}
   };
 }
 actions.paper=(_,i)=>packet(version(db().profiles[i]));
 actions.packet=(_,i)=>packet(i!==""?db().sets[i].ids:filtered().map(q=>q.id));
 function recovery(s){
   const groups=new Map(),wrong=[],slow=[],skips=[],rubric=[];
   let seconds=0;
   s.ids.forEach((id,i)=>{
     const p=by.get(id),r=s.responses[i],time=Math.round((s.times?.[id]?.ms||0)/1000);
     if(time>(+p.minutes||3)*60)slow.push(id);
     const skipped=!r||r.status==="skipped";
     if(skipped)skips.push(id);
     else if(r.status==="incorrect"){wrong.push(id);seconds+=time}
     const tag=state.lab.errors.findLast(a=>a.id===id&&a.time>=s.started)?.tag;
     const cause=skipped?"Unfinished":tag||hub(p.hub).title;
     if(skipped||r.status==="incorrect"){if(!groups.has(cause))groups.set(cause,[]);groups.get(cause).push(id)}
     let marks=[];
     if(!skipped&&p.checkpoints)marks=CalcSteps.read(p,r.answer).answers.map((a,j)=>CalculusCheck.check(p.checkpoints[j],a)?.status==="correct");
     if(!skipped&&p.path)marks=ReactionSteps.read(p,r.answer).rows.map((a,j)=>ReactionSteps.evaluate(p.path[j],a).status==="correct");
     const points=skipped?0:marks.length?Math.round(7*marks.filter(Boolean).length/marks.length):r.status==="correct"?7:0;
     rubric.push(`<section><strong>${i+1}. ${e(p.title)}</strong> · ${time}s · ${points}/7 automatic ${marks.map(v=>v?"✓":"×").join("")}${skipped?" · skipped":`<label>Manual credit · setup, consistent follow-through, presentation (one each)<input type="number" min="0" max="3" value="${Number(s.manual?.[i])||0}" data-credit="${i}"></label>`}</section>`);
   });
   return panel("Pacing, practice rubric & recovery",`<p>${Math.round(seconds/60)} min on misses · ${skips.length} unfinished · ${slow.length} over suggested time. ${Math.round(Object.values(s.times||{}).reduce((n,t)=>n+t.ms,0)/1000/(10*s.ids.length))} seconds per available point.</p>
     ${[...groups].map(([k,ids])=>btn("recover",k+" · "+ids.length+" · ~"+ids.reduce((n,id)=>n+(+by.get(id).minutes||3),0)+" min",ids.join("|"))).join("")}
     ${slow.length?btn("recover","Pace retest · "+slow.length,slow.join("|")):""}
     ${wrong.length||skips.length?btn("tomorrow","Schedule retest tomorrow",wrong.concat(skips).join("|")):""}
     <p>Practice estimate only. Seven points for checked steps or result. Three for your own review. No effect on mastery.</p>${rubric.join("")}<output id="rubric-total"></output>`);
 }
 actions.recover=(_,v)=>start(v.split("|"),"Recovery",Math.max(5,v.split("|").length*3));
 actions.tomorrow=(b,v)=>{for(const id of v.split("|"))if(!state.lab.schedule.some(x=>x.id===id))state.lab.schedule.push({id,time:Date.now()+86400000});save();b.textContent="Follow-up scheduled";b.disabled=true};
 hooks.push((page,p,a)=>{
   api=a;
   if(page==="builder")add("#content",btn("profiles","Exam profiles & rehearsals"),"afterbegin");
   if(page==="library")add("#content .flight",btn("packet","Print filtered set"));
   if(page==="summary"&&state.session?.completed){
     const s=state.session;add("#content",recovery(s),"afterbegin");
     const fields=all("[data-credit]"),total=$("#rubric-total");
     const score=()=>{total.textContent="Estimated points · "+(all("section",total.parentNode).reduce((n,x)=>n+Number(x.textContent.match(/(\d+)\/7 automatic/)?.[1]||0),0)+fields.reduce((n,x)=>n+(+x.value||0),0))+" / "+s.ids.length*10};
     fields.forEach(x=>x.onchange=()=>{if(!x.reportValidity())return;(s.manual??={})[x.dataset.credit]=+x.value;save();score()});score();
   }
 });
})(Flight);
