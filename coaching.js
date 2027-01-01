(({ $,all,e,btn,panel,add,dialog,db,save,list,str,valid,by,hub,actions,hooks,initializers,cleaners,menu })=>{
const dimensions={m:[0,1,0],mm:[0,1,0],kg:[1,0,0],s:[0,0,1],h:[0,0,1],N:[1,1,-2],J:[1,2,-2],Pa:[1,-1,-2],kPa:[1,-1,-2],Hz:[0,0,-1],rad:[0,0,0],deg:[0,0,0],L:[0,3,0],F:[1,1,-2],M:[1,0,0],v:[0,1,-1],g:[0,1,-2],a:[0,1,-2],t:[0,0,1],r:[0,1,0],x:[0,1,0],k:[1,0,-2],E:[1,2,-2]};
 function dimension(raw){
   const src=raw.trim().replaceAll("·","*").replaceAll("²","^2").replaceAll("³","^3").replace(/\s+/g,"");
   if(src.length>120)throw Error();
   let i=0;
   function expr(){
     const d=[0,0,0];let sign=1;
     do{
       let v;
       const root=src.startsWith("sqrt(",i);
       if(root||src[i]==="("){
         i+=root?5:1;v=expr();if(src[i++]!==")")throw Error();
         if(root)v=v.map(n=>n/2);
       }else{
         const key=src.slice(i).match(/^[a-zA-Z]+|^\d+(?:\.\d+)?/)?.[0];if(!key)throw Error();
         v=Number.isFinite(+key)?[0,0,0]:dimensions[key];if(!Array.isArray(v))throw Error();i+=key.length;
       }
       let n=1;
       if(src[i]==="^"){const m=src.slice(++i).match(/^-?\d{1,2}/)?.[0];if(!m)throw Error();i+=m.length;n=+m}
       d.forEach((x,j)=>d[j]+=sign*n*v[j]);
       if(!["*","/"].includes(src[i]))break;
       sign=src[i++]==="/"?-1:1;
     }while(true);
     return d;
   }
   const result=expr();if(i!==src.length)throw Error();return result;
 }
 Flight.dimension=dimension;
 actions.dim=(_,u)=>{
   const d=dialog("Dimensional analysis",`<form><p>Use * / ^ and sqrt(). M = mass, r or x = length, t = time, v = speed, a or g = acceleration, F = force, E = energy, k = spring constant. L means liters.</p><label>Expression<input required placeholder="2*3.14159*sqrt(r/g)"></label><label>Expected unit<input required value="${e(u||"s")}"></label><button>Check dimensions</button><output></output></form>`);
   $("form",d).onsubmit=ev=>{ev.preventDefault();const o=$("output",d);try{
     const [a,b]=all("input",d).map(x=>dimension(x.value)),fmt=x=>"kg^"+x[0]+" m^"+x[1]+" s^"+x[2];
     o.textContent=(String(a)===String(b)?"Dimensions match. Check sign and scale separately. ":"Mismatch. ")+fmt(a)+" · expected "+fmt(b);
   }catch{o.textContent="Use supported symbols and explicit multiplication. Check one additive term at a time."}};
 };
 menu.dim="Dimensional analysis";
 function arrows(step,raw){
   const got=MechanismStudio.decode(raw)?.steps?.[0]?.arrows||[],expected=[...step.expected];
   const anchor=id=>MechanismStudio.anchors(step.graph).find(a=>a.id===id)?.name||id;
   for(const [j,a] of got.entries()){
     const k=expected.findIndex(b=>b.from===a.from&&b.to===a.to&&b.electrons===a.electrons);
     if(k>=0){expected.splice(k,1);continue}
     return "Arrow "+(j+1)+" · "+anchor(a.from)+" → "+anchor(a.to)+" · "+(expected.some(b=>b.to===a.from&&b.from===a.to)?"Direction reversed. Start at the electron source.":expected.some(b=>b.from===a.from&&b.to===a.to)?"Check the electron count.":expected.some(b=>b.from===a.from)?"Check which atom or bond accepts the pair.":"Check the donor or remove an extra arrow.");
   }
   return expected.length?expected.length+" missing electron movement(s). Check bond cleavage and lone pairs.":"";
 }
 Flight.arrowCheck=arrows;
 function diagnose(p){
   const raw=draft().answer,work=draft().work||"";
   if(p.path){
     const {rows,index}=ReactionSteps.read(p,raw),step=p.path[index],row=rows[index];
     const tip=step.productOnly?"":arrows(step,row.arrows);
     if(tip)return tip;
     try{
       const chem=s=>{const m=OCL.Molecule.fromSmiles(s);m.validate();return Array.from({length:m.getAllAtoms()},(_,i)=>[m.getAtomicNo(i),m.getAtomCharge(i)])};
       const mine=MoleculeStudio.decode(row.structure).flatMap(x=>chem(x.smiles)),key=chem(step.product.smiles),sum=a=>a.reduce((n,x)=>n+x[1],0);
       if(sum(mine)!==sum(key))return "Net charge differs. Account for each proton transfer and broken bond.";
       if(mine.map(x=>x[0]).sort().join()!==key.map(x=>x[0]).sort().join())return "Check the atom inventory, including leaving groups.";
       return "Check connectivity, bond order and required stereochemistry.";
     }catch{return "Check the drawing for unsupported valence or incomplete atoms."}
   }
   if(p.mechanismSteps){
     const a=MechanismStudio.decode(raw)?.steps||[];
     for(const [i,s] of p.mechanismSteps.entries()){
       const tip=arrows(s,JSON.stringify({version:1,steps:[a[i]]}));if(tip)return "Step "+(i+1)+" · "+tip;
     }
   }
   if(p.subject==="Physics I"){
     const n=Number(raw);
     if(n<0&&/\b(speed|period|magnitude|coefficient of kinetic friction)\b/i.test(p.title))return "If the requested quantity is a magnitude, check the negative sign. Signed components may be negative.";
     if(n&&p.kind==="number"&&[10,100,1000,.1,.01,.001].some(f=>StudyEngine.grade(p,String(n*f),draft().units||p.units).status==="correct"))return "A power-of-ten conversion could explain the mismatch. Check metric prefixes and squared units.";
   }
   if(p.subject.startsWith("Calculus")){
     const step=p.checkpoints?CalcSteps.read(p,raw):{value:raw,step:p};
     const msg=CalculusCheck.check(step.step,step.value)?.message||"";
     return /factor|sign|constant|undefined/i.test(msg)?msg:"Compare successive expressions using Check a derivation. Check the inner derivative, sign and domain.";
   }
   return "";
 }
 actions.notation=(_,id)=>{
   const p=by.get(id),w=draft().work||"",a=draft().answer||"",tips=[];
   const q=p.prompt+" "+p.title;
   if(!w.trim())tips.push("Supporting work is blank.");
   if(/∫|\\int|integral|antiderivative/i.test(q)){
     if(/∫|\\int/.test(w)&&!/\bd\s*[a-z]\b/i.test(w))tips.push("Check that each integral includes a differential.");
     if(/indefinite|antiderivative/i.test(q)&&!/[+-]\s*C\b/.test(a))tips.push("Check the arbitrary additive constant.");
     if(/ln\s*\(?x/i.test(a))tips.push("Check the domain. Does your logarithm need absolute values?");
     if(/u\s*=/.test(w))tips.push("If definite, convert both bounds to the new variable or back-substitute before evaluating.");
   }
   if(/limit|lim\b/i.test(q)&&!/(lim|→)/i.test(w))tips.push("Carry limit notation through the calculation.");
   if(/h[oô]pital|\bL[’']?H\b/i.test(w))tips.push("Mark each use with L’H above the equality and the indeterminate form below.");
   if(/interval of convergence/i.test(q))tips.push("Show separate tests for the left and right endpoints.");
   if(/==/.test(w))tips.push("Use a single equality only between equivalent quantities.");
   dialog("Exam presentation · ungraded",`<p>Checklist based on typed work. These are reminders, not proof of errors.</p>${tips.map(t=>`<p>◇ ${e(t)}</p>`).join("")||"No automatic flags. Review notation manually."}`);
 };
 actions.prior=(_,id)=>{
   const h=hub(by.get(id).hub),rows=Lab.ranked(h.course).filter(r=>h.prereqs.includes(r.h.id));
   const source=rows.length?rows:[Lab.ranked(h.course).find(r=>r.h.id===h.id)];
   const ids=source.flatMap(r=>r.rows.filter(q=>q.id!==id&&q.difficulty==="Foundational").slice(0,2));
   dialog("Check foundations",source.map(r=>`<p>${e(r.h.title)} · ${r.evidence?r.score+"% readiness":"Untested"}</p>`).join("")+(ids.length?btn("foundation","Run short diagnostic",ids.slice(0,6).map(x=>x.id).join("|")):"Review the topic notes first."));
 };
 actions.foundation=(_,s)=>start(s.split("|"),"Foundation diagnostic");
 hooks.push((page,p,api)=>{
   if(page!=="practice"||!$(".question form"))return;
   const tip=api.feedback?.status==="incorrect"?diagnose(p):"";
   if(tip)add(".feedback",`<p class="check-line">${e(tip)}</p>`);
   add(".question .flight",btn("prior","Check foundations",p.id)+(p.subject==="Physics I"?btn("dim","Dimensions",p.units):p.subject.startsWith("Calculus")?btn("notation","Presentation",p.id):""));
 });
})(Flight);
(({ $,all,e,btn,panel,add,dialog,db,save,list,str,valid,by,hub,actions,hooks,initializers,cleaners,menu })=>{
 cleaners.push((v,x)=>{v.ink=Object.fromEntries(Object.entries(x.ink||{}).filter(([k,a])=>by.has(k.split("|")[1])&&Array.isArray(a)).map(([k,a])=>[k,a.slice(0,8).map(page=>list(page).filter(s=>Array.isArray(s?.xy)&&s.xy.length<=4000&&s.xy.length%2===0&&s.xy.every(Number.isFinite)).map(s=>({tool:str(s.tool),xy:s.xy}))) ]))});
 hooks.push((page,p)=>{
   if(page==="practice"&&$(".question form"))add(".question .flight",btn("pad","Sketch",state.session.started+"|"+p.id));
   if(page==="summary")for(const id of state.session.ids){
     const key=state.session.started+"|"+id;if(db().ink[key])add("#content",btn("pad","Sketch · "+by.get(id).title,key));
   }
 });
 actions.pad=(_,key)=>{
   const d=dialog("Sketch · saved with this attempt",`<div class="actions"><select aria-label="Pen"><option>Pen</option><option>Line</option><option>Arrow</option><option>Circle</option><option>Eraser</option></select><select aria-label="Paper"><option>Grid</option><option>Dots</option><option>Blank</option></select><button>Undo</button><button>Redo</button><button>Previous</button><button>Next / add</button></div><output></output><canvas id="pad61" width="960" height="660" aria-label="Drawing paper"></canvas>`);
   const canvas=$("canvas",d),g=canvas.getContext("2d"),[pen,paper]=all("select",d),pages=db().ink[key]??=[[]],redo=[];
   let i=0,path=null;
   pages[0]??=[];
   function paint(){
     g.clearRect(0,0,960,660);g.strokeStyle="#203655";g.lineWidth=3;g.lineCap="round";
     for(const {tool,xy} of [...pages[i],...(path?[path]:[])]){
       const [x,y]=xy,a=xy.at(-2),b=xy.at(-1),angle=Math.atan2(b-y,a-x);
       g.save();g.beginPath();
       if(tool==="Circle")g.arc(x,y,Math.hypot(a-x,b-y),0,Math.PI*2);
       else{
         g.moveTo(x,y);
         if(tool==="Line"||tool==="Arrow"){
           g.lineTo(a,b);
           if(tool==="Arrow")for(const sign of [-1,1]){g.moveTo(a,b);g.lineTo(a-18*Math.cos(angle+sign*.45),b-18*Math.sin(angle+sign*.45))}
         }else{
           if(tool==="Eraser"){g.globalCompositeOperation="destination-out";g.lineWidth=30}
           for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
           g.lineTo(a+.01,b);
         }
       }
       g.stroke();g.restore();
     }
     g.save();g.globalCompositeOperation="destination-over";g.fillStyle="#cddaea";
     for(let x=0;x<960&&paper.value!=="Blank";x+=30){
       if(paper.value==="Grid"){g.fillRect(x,0,1,660);g.fillRect(0,x,960,1)}
       else for(let y=0;y<660;y+=30)g.fillRect(x,y,3,3);
     }
     g.restore();$("output",d).textContent="Page "+(i+1)+" of "+pages.length+" · 8 maximum";
   }
   const point=ev=>{const r=canvas.getBoundingClientRect();return [Math.round(960*(ev.clientX-r.left)/r.width),Math.round(660*(ev.clientY-r.top)/r.height)]};
   canvas.onpointerdown=ev=>{if(!ev.isPrimary)return;canvas.setPointerCapture(ev.pointerId);path={tool:pen.value,xy:point(ev)}};
   canvas.onpointermove=ev=>{if(path&&ev.isPrimary&&path.xy.length<3998){path.xy.push(...point(ev));paint()}};
   canvas.onpointerup=ev=>{if(path&&ev.isPrimary){path.xy.push(...point(ev));pages[i].push(path);path=null;redo.length=0;paint();save()}};
   canvas.onpointercancel=()=>{path=null;paint()};
   all(".actions button",d).forEach((b,k)=>b.onclick=()=>{
     if(k===0&&pages[i].length)redo.push(pages[i].pop());
     if(k===1&&redo.length)pages[i].push(redo.pop());
     if(k>=2){i=Math.max(0,Math.min(7,i+(k===2?-1:1)));pages[i]??=[];redo.length=0}
     paint();save();
   });
   paper.onchange=paint;paint();
 };
})(Flight);
