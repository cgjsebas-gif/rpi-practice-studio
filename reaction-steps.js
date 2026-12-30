// Saved inside the ordinary question draft so backups and session history stay portable.
window.ReactionSteps=(()=>{
  function read(p,raw){
    let data;
    try{data=JSON.parse(raw)}catch{}
    const rows=p.path.map((_,i)=>{
      const r=data?.rows?.[i];
      return {arrows:typeof r?.arrows==="string"?r.arrows:"",structure:typeof r?.structure==="string"?r.structure:""};
    });
    const index=Number.isInteger(data?.index)?Math.max(0,Math.min(rows.length-1,data.index)):0;
    return {rows,index};
  }
  function pair(step){
    return [{kind:"mechanism",mechanismSteps:[step]}, {kind:"molecule",stepOnly:true,products:[step.product]}];
  }
  function evaluate(step,row){
    const [a,m]=pair(step);
    const arrows=step.productOnly?"correct":MechanismStudio.grade(a,row.arrows).status;
    const structure=MoleculeStudio.grade(m,row.structure).status;
    const status=[arrows,structure].includes("invalid")?"invalid":
      arrows===structure&&arrows==="correct"?"correct":"incorrect";
    return {status,arrows,structure};
  }
  function grade(p,raw){
    const {rows}=read(p,raw);
    const marks=p.path.map((step,i)=>evaluate(step,rows[i]));
    if(marks.some(m=>m.status==="invalid"))return {status:"invalid",message:"Complete all requested drawings. Check the current step above."};
    const misses=marks.flatMap((m,i)=>m.status==="incorrect"?[i+1]:[]);
    return misses.length?{status:"incorrect",message:"Recheck step "+misses.join(", ")+". Use the individual drawing checks above."}:
      {status:"correct",message:"All structures and requested electron movements match."};
  }
  function history(step,row,i){
    const [a]=pair(step);
    return '<details><summary>Step '+(i+1)+' · '+step.title+'</summary>'+(step.productOnly?"":MechanismStudio.savedAnswer(a,row.arrows))+MoleculeStudio.savedAnswer(row.structure)+'</details>';
  }
  function saved(p,raw){
    return read(p,raw).rows.map((r,i)=>history(p.path[i],r,i)).join("");
  }
  function solutions(p){
    return p.path.map(step=>{
      const [a,m]=pair(step);
      return (step.productOnly?"":MechanismStudio.solutions(a))+MoleculeStudio.solutions(m);
    }).join("");
  }
  function section(p,raw,exam,locked){
    if(locked)return saved(p,raw);
    const {index:i,rows}=read(p,raw),step=p.path[i],r=rows[i],mark=evaluate(step,r);
    const arrows=MechanismStudio.decode(r.arrows)?.steps[0]?.arrows||[];
    const ready=exam?mark.status!=="invalid":mark.status==="correct";
    const badge=(field,tip)=>!r[field]?"Awaiting drawing":mark[field]==="invalid"?"Incomplete · reopen and check your drawing":
      exam?"Saved":mark[field]==="correct"?"✓ Matches":"↺ "+tip;
    const last=i===rows.length-1;
    return `<section class="mechanism-entry" id="reaction-stage" tabindex="-1">
      <p class="eyebrow">Step ${i+1} of ${rows.length} · ${exam?"Exam":"Automatic checks"}</p>
      ${rows.slice(0,i).map((v,j)=>history(p.path[j],v,j)).join("")}
      <h2>${step.title}</h2><p>${step.instruction}</p>
      ${step.productOnly?`<p class="small">Draw the organic structure after this stage. Show connectivity and formal charges. Omit counterions and byproducts. ${exam?"Moving on locks this step. Grading follows the exam.":"Save your drawing to check this step."}</p>`:`<p class="small">Draw arrows on the supplied reactants, then draw the resulting organic structure with charges. Omit counterions and byproducts. Connectivity only. ${exam?"Moving on locks this step. Grading follows the exam.":"Each drawing is checked when saved. Both must match to continue."}</p>
      ${MechanismStudio.drawing(step.graph,arrows)}
      <button type="button" onclick="reactionAction('arrows')">${r.arrows?"Edit":"Draw"} curved arrows</button>
      <p role="status">Electron flow · ${badge("arrows","Check the source, destination and number of electron pairs.")}</p>`}
      ${MoleculeStudio.savedAnswer(r.structure)}
      <button type="button" onclick="reactionAction('structure')">${r.structure?"Edit":"Draw"} ${last?"final product":"intermediate"}</button>
      <p role="status">Structure · ${badge("structure","Check connectivity, bond order and formal charge.")}</p>
      ${last?"":`<button type="button" class="primary" onclick="reactionAction('next')" ${ready?"":"disabled"}>${exam?"Lock step and continue":"Next step"} →</button>`}
      ${!exam&&i?'<button type="button" onclick="reactionAction(\'back\')">Previous step</button>':""}
    </section>`;
  }
  function edit(p,raw,action,exam,save){
    const data=read(p,raw),{index:i,rows}=data,r=rows[i],step=p.path[i];
    function commit(){
      const value=JSON.stringify(data);
      if(value.length>20000)throw Error("Drawing too large. Simplify the structure before saving.");
      save(value);
    }
    if(action==="next"){
      if(i===rows.length-1||!(exam?["correct","incorrect"]:["correct"]).includes(evaluate(step,r).status))return;
      data.index++;commit();return;
    }
    if(action==="back"){
      if(!exam&&i){data.index--;commit()}return;
    }
    const [a,m]=pair(step);
    for(const item of [a,m]){
      item.prompt=p.prompt+" · "+(step.prompt||step.label||"");
      item.previous=rows.slice(0,i).map(row=>row.structure);
    }
    const done=(field,value)=>{
      if(field!=="answer")return;
      r[action]=value;
      commit();
    };
    if(action==="arrows"&&!step.productOnly)MechanismStudio.open(a,{answer:r.arrows},done);
    if(action==="structure")MoleculeStudio.open(m,{answer:r.structure},0,done);
  }
  return {section,edit,read,evaluate,grade,solutions,saved};
})();
