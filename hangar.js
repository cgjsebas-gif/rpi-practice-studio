(({ $,all,e,btn,panel,add,dialog,db,save,list,str,valid,by,hub,actions,hooks,initializers,cleaners,menu })=>{
const widgets=["Continue studying","Upcoming exams","Assignment deadlines","Daily mission","Review queue","Course readiness","Recent collections","Personal sheet","Discoveries","Weekly study time"];
const order=xs=>[...new Set(list(xs).filter(i=>Number.isInteger(i)&&i>=0&&i<widgets.length))];
cleaners.push((v,x)=>{
 v.order=[...new Set([...order(x.order),...widgets.keys()])];v.hidden=Array.isArray(x.hidden)?order(x.hidden):[2,5,6,7,8,9];
 v.sheet=list(x.sheet).filter(r=>hub(r?.id)&&str(r.text)).map(r=>({id:r.id,text:str(r.text),note:str(r.note),at:Number.isFinite(r.at)?r.at:0}));
 v.ship=[0,1,2,3].includes(x.ship)?x.ship:0;
});
Object.assign(menu,{sheet:"Personal formula & reagent sheet",custom:"Customize dashboard",map:"Mastery constellations",travel:"Research expeditions",history:"Semester time-lapse",ship:"Spacecraft hangar",offline:"Offline study",last:"Resume session",galaxy:"Visit Orbitarium"});
actions.last=()=>{if(state.session&&!state.session.completed)resume();else go("builder")};
actions.galaxy=()=>go("orbitarium");
actions.tools=()=>{
 const d=dialog("Study tools",'<input type="search" placeholder="Find a tool, course or topic" aria-label="Find a tool or topic"><article></article>'),field=$("input",d),out=$("article",d);
 field.oninput=()=>{
   const q=field.value.trim().toLowerCase();
   out.innerHTML=Object.entries(menu).filter(([k,t])=>(t+" "+k).toLowerCase().includes(q)).map(([k,t])=>btn(k,t)).join("")+
    (q?hubs.filter(h=>(h.course+" "+h.title+" "+h.equation).toLowerCase().includes(q)).slice(0,12).map(h=>btn("topic",h.course+" · "+h.title,h.id)).join(""):"");
   if(!out.children.length)out.textContent="No matches";
 };
 field.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();$("button",out)?.click()}};
 out.addEventListener("click",ev=>{if(ev.target.closest("button"))d.remove()},true);
 field.oninput();field.focus();
};
actions.topic=(_,id)=>go("hub",id);
document.addEventListener("keydown",ev=>{
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==="k"&&!ev.repeat&&!$("dialog[open]")&&!isExam()&&!ev.target.closest("input,textarea,select,[contenteditable]")){
   ev.preventDefault();actions.tools();
 }
});
actions.sheet=(_,id)=>{
 const d=dialog("Personal reference",`<form><label>Topic<select>${hubs.map(h=>`<option value="${e(h.id)}" ${h.id===id?"selected":""}>${e(h.course+" · "+h.title)}</option>`).join("")}</select></label><label>Formula, reaction or exception<textarea required maxlength="4000"></textarea></label><label>Variables, conditions and notes<textarea maxlength="4000"></textarea></label><button>Pin entry</button></form>
 <label><input type="checkbox"> Recall mode · hide answers</label><article></article>`);
 const [text,note]=all("textarea",d),sel=$("select",d);sel.onchange=()=>text.value=hub(sel.value).equation||"";sel.onchange();
 const show=()=>{
   $("article",d).innerHTML=db().sheet.map((r,i)=>`<details ${$("input",d).checked?"":"open"}><summary>${e(hub(r.id).title)} · ${r.at?"Recalled "+new Date(r.at).toLocaleDateString():"New"}</summary><p>${StudioStem.render(r.text)}</p><p>${e(r.note)}</p>${btn("remember","Recalled unaided",i)}${btn("prep","Related practice",r.id)}${btn("unpin","Unpin",i)}</details>`).join("");
 };
 $("form",d).onsubmit=ev=>{ev.preventDefault();if(!text.value.trim())return;db().sheet.push({id:sel.value,text:text.value,note:note.value,at:0});note.value="";save();show()};
 $("input",d).onchange=show;show();
};
actions.remember=(b,i)=>{db().sheet[i].at=Date.now();save();b.closest("dialog").querySelector("input").onchange()};
actions.unpin=(b,i)=>{db().sheet.splice(i,1);save();b.closest("dialog").querySelector("input").onchange()};
actions.custom=()=>{
 const d=dialog("Dashboard layout","<section></section><button id='apply-layout'>Apply layout</button>"),o=db().order.slice(),hidden=new Set(db().hidden);
 function show(){
   $("section",d).innerHTML=o.map((v,j)=>`<div class="lab-row"><label><input type="checkbox" ${hidden.has(v)?"":"checked"}>${widgets[v]}</label><button aria-label="Move ${widgets[v]} up" ${j?"":"disabled"}>↑</button></div>`).join("");
   all(".lab-row",d).forEach((row,i)=>{
     $("input",row).onchange=ev=>ev.target.checked?hidden.delete(o[i]):hidden.add(o[i]);
     $("button",row).onclick=()=>{[o[i-1],o[i]]=[o[i],o[i-1]];show()};
   });
 }show();
 $("#apply-layout",d).onclick=()=>{db().order=o;db().hidden=[...hidden];save();d.remove();go("home")};
};
function dashboard(){
 const hero=$(".hero");if(!hero)return;
 const daily=$("[data-flight=daily]").parentElement,box=document.createElement("div");
 box.className="flight";hero.before(box);
 const exams=state.lab.plans.filter(x=>x.date>=StudyConsistency.localDay()).sort((a,b)=>a.date.localeCompare(b.date));
 const deadlines=Orbitarium.inventory().assignments.filter(a=>!a.completed&&a.dueAt).sort((a,b)=>Date.parse(a.dueAt)-Date.parse(b.dueAt));
 const minutes=state.attempts.filter(a=>Date.now()-Date.parse(a.at)<7*86400000).reduce((n,a)=>n+(Number(a.activeMs)||0),0);
 const bodies=[null,exams.slice(0,3).map(x=>e(x.date+" · "+x.course)).join("<br>")+btn("profiles","Exam profiles"),deadlines.slice(0,3).map(x=>e(new Date(x.dueAt).toLocaleString()+" · "+x.title)).join("<br>")+btn("tasks","Assignments"),null,btn("forecast",missedIds().length+" due · preview week"),btn("map","Topic map"),db().sets.slice(-3).map(x=>e(x.name)).join(" · ")+btn("sets","Open"),btn("sheet",db().sheet.length+" pins"),btn("history","View timeline"),Math.round(minutes/60000)+" min · recorded attempts, last seven days"];
 const quick=$("[data-flight=tools]",daily);box.append(quick,document.createRange().createContextualFragment(btn("custom","Layout")));
 for(const i of db().order){
   const el=i===0?hero:i===3?daily:null;
   if(el){el.hidden=db().hidden.includes(i);box.append(el)}
   else if(!db().hidden.includes(i))box.insertAdjacentHTML("beforeend",panel(widgets[i],bodies[i]));
 }
}
actions.tasks=()=>go("assignments");
actions.map=()=>{
 const d=dialog("Mastery constellations",`<select aria-label="Course">${[...new Set(hubs.map(h=>h.course))].map(c=>`<option>${e(c)}</option>`).join("")}</select><article></article>`);
 const select=$("select",d);
 select.onchange=()=>{
   const rows=Lab.ranked(select.value),pos=i=>[32+(i%5)*98,35+Math.floor(i/5)*75+(i%2)*15];
   $("article",d).innerHTML=`<svg viewBox="0 0 465 240" style="background:#09142a" width="100%">${rows.map(({h},i)=>h.prereqs.map(k=>rows.findIndex(r=>r.h.id===k)).filter(j=>j>=0).map(j=>`<path stroke="#48678d" d="M${pos(i).join(" ")}L${pos(j).join(" ")}"/>`).join("")).join("")}${rows.map(({score,due,evidence},i)=>`<g transform="translate(${pos(i).join(" ")})" data-node="${i}" style="cursor:pointer" fill="${due?"#ffc572":score>=80?"#60f4d0":evidence?"#afcbff":"#8290aa"}"><text font-size="26" text-anchor="middle">${due?"☆":score>=80?"★":evidence?"✦":"·"}</text><text y="18" text-anchor="middle">${i+1}</text></g>`).join("")}</svg><p>Dim · untested / cyan · 80%+ / amber · review due. Select a star to practice.</p>${rows.map(({h,score,due},i)=>btn("prep",(i+1)+" · "+h.title+" · "+score+"% · "+due+" due",h.id)).join("")}`;
   all("[data-node]",d).forEach((g,i)=>g.onclick=()=>actions.prep(null,rows[i].h.id));
 };select.onchange();
};
const trips=[
 ["Cryo-Vexis","ice","Melt 5 m³/min from a constant 20 m² ice shelf. Rate of thickness change (m/min)?",-.25,"Volume = area × thickness. Divide −5 by 20."],
 ["Pyro-Kora","lava","Magma moves at 3 m/s across a 2 m² channel. Flow rate (m³/s)?",6,"For uniform normal flow multiply speed by area."],
 ["Verdant-9","forest","Starting with 50 spores, double every hour. Count after 4 hours?",800,"Apply four doublings to 50."],
 ["Aetheris Prime","cloud","Wind components 6 and 8 m/s along perpendicular axes. Speed (m/s)?",10,"Take the square root of 36 + 64."],
 ["Chronos-IV","brass","A rotor with I = 5 kg·m² turns at 3 rad/s about a principal axis. Angular momentum magnitude (kg·m²/s)?",15,"Multiply axial inertia by angular speed."],
 ["Solvana","desert","A crystal is a square pyramid of base side 6 cm and height 5 cm. Volume (cm³)?",60,"Divide base area times height by three."],
 ["Abyssal-Zero","ocean","Gauge pressure at 4 m under water, ρ = 1000 kg/m³ and g = 9.8 m/s² (kPa)?",39.2,"Multiply density, gravity and depth. Divide pascals by 1000."],
 ["Nyx-Hollow","rift","Islands at (1,2,3) and (3,5,9) km. Distance (km)?",7,"The squared differences sum to 4 + 9 + 36 = 49."],
 ["Mycelia-7","mycelia","Spore flux 12 per m² per second through 3 m² for 5 s. Count?",180,"Multiply 12 by area and duration."],
 ["Aurelia-Hex","aurelia","A regular honeycomb cell has side 3 mm. Perimeter (mm)?",18,"Six equal sides each contribute 3."],
 ["Kuro-Aki","kuro","A leaf falls 20 m in 5 s. Average vertical velocity, up positive (m/s)?",-4,"Displacement is −20 m. Divide by 5 s."],
 ["Vitro-Acid","vitro","A tank gains 8 L/min and loses 3 L/min. Net change after 6 min (L)?",30,"Multiply net rate 5 by 6."],
 ["Ferrum-Flux","ferrum","An iron slab of mass 4 kg has net upward force 12 N. Acceleration magnitude (m/s²)?",3,"Use net force divided by mass."],
 ["Rosa-Salis","rosa","A 2 L brine sample holds 70 g of salt. Concentration (g/L)?",35,"Divide dissolved mass by solution volume."],
 ["Zephyr-Altis","zephyr","Water falls freely from rest for 3 s with g = 9.8 m/s². Distance (m)?",44.1,"Use half the acceleration times time squared."],
 ["Vectra-84","vectra","At t = 2, find dx/dt for x = 3t² + 4t.",16,"Differentiate to get 6t + 4, then substitute 2."]
];
cleaners.push((v,x)=>v.trips=Object.fromEntries(Object.entries(x.trips||{}).filter(([k,t])=>/^(?:[0-9]|1[0-5])$/.test(k)&&Number.isFinite(t)&&t>0)));
actions.travel=()=>{
 const d=dialog("Research expeditions",`<select aria-label="Destination">${trips.map(([name],i)=>`<option>${name}${db().trips[i]?" ✓":""}</option>`).join("")}</select><article></article>`),sel=$("select",d),out=$("article",d);
 sel.onchange=()=>{
   const i=sel.selectedIndex,[name,key,q,result,why]=trips[i];
   out.innerHTML=`<div class="landing" style="background-image:url(world-${key}.png)"></div><form><label>${q}<input required type="number" step="any"></label><button>Check</button><output></output></form>`;
   $("form",out).onsubmit=ev=>{
     ev.preventDefault();
     const ok=Math.abs($("input",out).valueAsNumber-result)<1e-7;
     $("output",out).textContent=(ok?"✓ Research station established · ":"Retry · ")+why;
     if(ok){db().trips[i]??=Date.now();sel.options[i].text=name+" ✓";save()}
   };
 };sel.selectedIndex=Math.max(0,trips.findIndex((_,i)=>!db().trips[i]));sel.onchange();
};
const shipColors=["#62e8ff","#ff9866","#7bffd5","#f79ee7"];
const ship=i=>`<svg class="research-ship" viewBox="0 0 36 24" width="72" shape-rendering="crispEdges" aria-hidden="true"><path fill="${shipColors[i]}" d="M16 1h4v4h3v6h4v3h5v7h-8v-3H12v3H4v-7h5v-3h4V5h3z"/><path fill="#263765" d="M16 7h4v6h-4z"/><path fill="#ffb45a" d="M14 19h8v2h-3v3h-2v-3h-3z"/></svg>`;
Flight.ship=()=>ship(db().ship);
actions.ship=()=>{
 const wins=state.attempts.filter(Lab.independent),gates=[true,wins.some(a=>a.timed),wins.some(a=>by.get(a.id)?.path),Object.keys(db().trips).length>=8];
 const d=dialog("Spacecraft hangar",gates.map((ok,i)=>`<button data-ship="${i}" ${ok?"":"disabled"}>${ship(i)}${["Scout","Timed independent win","Independent pathway win","Eight expeditions"][i]}${db().ship===i?" · equipped":""}</button>`).join(""));
 all("[data-ship]",d).forEach((b,i)=>b.onclick=()=>{if(gates[i]){db().ship=i;save();d.remove();actions.ship()}});
};
actions.history=()=>{
 const inv=Orbitarium.inventory(),events=[];
 const push=(date,label)=>{const t=typeof date==="number"?date:Date.parse(date);if(Number.isFinite(t))events.push([t,label])};
 for(const p of inv.planets)push(p.completedAt,"🪐 "+OrbitCore.world(p).name+" · "+p.title);
 for(const l of inv.lectures)push(l.date,"✦ "+l.title);
 const skills=JSON.parse(StudioStorage.snapshot().domains["rpi-skills-v1"]||"{}");
 for(const x of SkillStudio.completed())push(skills.entries?.[x.id]?.completed,"◇ "+x.title);
 for(const [i,t] of Object.entries(db().trips))push(t,"⚑ "+trips[i][0]);
 const seen=new Set();
 for(const a of state.attempts)if(Lab.independent(a)&&by.has(a.id)&&!seen.has(by.get(a.id).hub)){
   const h=by.get(a.id).hub;seen.add(h);push(a.at,"★ "+hub(h).title);
 }
 events.sort((a,b)=>a[0]-b[0]);
 if(!events.length)return dialog("Semester time-lapse","Dated discoveries and independent wins will appear here.");
 const d=dialog("Semester time-lapse",`<input aria-label="Timeline" type="range" min="1" max="${events.length}" value="${events.length}"><button>Play</button><article></article>`);
 const slider=$("input",d),play=$("button:not([data-lab])",d);
 let timer;const stop=()=>{clearInterval(timer);timer=null;play.textContent="Play"};
 slider.oninput=()=>{
   const rows=events.slice(0,+slider.value);
   $("article",d).innerHTML=`<div class="flight-stars">${rows.slice(-48).map(([t,k])=>k.split(" ")[0]).join(" ")}</div>${rows.slice(-6).reverse().map(([t,k])=>`<p>${new Date(t).toLocaleDateString()} · ${e(k)}</p>`).join("")}`;
 };slider.oninput();
 play.onclick=()=>{
   if(timer)return stop();
   slider.value=1;slider.oninput();play.textContent="Pause";
   timer=setInterval(()=>{if(!d.open||document.hidden||+slider.value>=events.length)return stop();slider.value=+slider.value+1;slider.oninput()},700);
 };d.addEventListener("close",stop); 
};
hooks.push((page,p)=>{
 if(page==="home")dashboard();
 if(page==="hub")add("#content",btn("sheet","Pin a formula or reagent",state.route.id),"afterbegin");
 if(page==="reference")add("#content",btn("sheet","Personal reference"),"afterbegin");
 if(page==="orbitarium")add("#content",panel("Research stations · "+Object.keys(db().trips).length+"/16",["map","travel","history","ship"].map(k=>btn(k,menu[k])).join("")),"afterbegin");
});
})(Flight);
Flight.actions.offline=()=>{
 const d=Flight.dialog("Offline study",`<p>The five courses share one bank. Save the core together, then choose large extras. External links, calendar sync and online fonts require a connection.</p>
 <label><input type="checkbox" checked> Chemistry editor and exam scans</label><label><input type="checkbox"> Physics past papers</label><label><input type="checkbox"> Planet artwork</label><button id="download61">Save for offline study</button><output role="status"></output>`);
 const out=d.querySelector("output");
 d.querySelector("#download61").onclick=async ev=>{
   const b=ev.target;b.disabled=true;
   try{
     if(!navigator.serviceWorker||!window.caches)throw Error("Use HTTPS in a browser supporting offline storage.");
     const [chem,phys,art]=[...d.querySelectorAll("input")].map(x=>x.checked);
     const paths=["index.html","studio.webmanifest?v=studio61","planet-icon.svg","core-binary.png",...[...document.querySelectorAll("script[src],link[rel=stylesheet]")].map(x=>new URL(x.src||x.href)).filter(u=>u.origin===location.origin).map(u=>u.href)];
     if(chem)paths.push(...["organic-bank","openchemlib","molecule-resources"].map(x=>x+".js?v=studio61"));
     if(art)paths.push(...["aurelia","brass","cloud","desert","ferrum","forest","ice","kuro","lava","mycelia","ocean","rift","rosa","vectra","vitro","zephyr"].map(x=>"world-"+x+".png"),...["blackhole","sun","nebula","pulsar","quasar","red","rift"].map(x=>"core-"+x+".png"));
     const cache=await caches.open("practice-studio-61");
     const urls=[...new Set(paths.map(x=>new URL(x,document.baseURI).href))];
     for(const [i,u] of urls.entries()){out.textContent="Saving "+(i+1)+" / "+urls.length;await cache.add(new Request(u,{cache:"reload"}))}
     if(phys){out.textContent="Preparing past papers…";await PhysicsFinals.load()}
     await navigator.serviceWorker.register("./offline.js");await navigator.serviceWorker.ready;
     out.textContent="Saved. Reopen this address offline. Refresh your saved copy after updates.";
   }catch(err){out.textContent="Download incomplete. "+err.message}
   finally{b.disabled=false}
 };
};
