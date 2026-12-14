// Private scans stay in this browser. Pin the exact pack so a mismatched key cannot load.
window.OrganicFinals = (() => {
  const digest = "f464acc74aeacde5d8c07712ebc55b299f0c1771bb3d170c664775a26117128c";
  const subject = "Organic Chemistry I";
  const papers = {
    acs: ["ACS Practice Test", "ACS Practice Test Answers.docx"],
    orf: ["ACS ORF Classroom Practice", "ACS Exams ORF Classroom Practice key.pdf"],
    f1: ["Fall 2025 Exam I", "Fall 2025 Exam I Answer Key"],
    f2: ["Fall 2025 Exam II", "Exam II 2025 Fall Answer Key"],
    f3: ["Fall 2025 Exam III", "Exam III 2025 Fall Answer Key"]
  };
  let ready = false, warning = "";
  const ids = [];
  for (let i=1;i<=50;i++) if(i!==20 && i!==23) ids.push("org-acs-"+i);
  for (let i=1;i<=15;i++) for(const side of ["A","B"]) ids.push("org-orf-"+i+side);
  for (const paper of ["f1","f2","f3"]) {
    for(let i=1;i<=(paper==="f1"?20:21);i++) ids.push("org-"+paper+"-M"+i);
    for(let i=1;i<=(paper==="f2"?8:9);i++) ids.push("org-"+paper+"-Q"+i);
  }

  async function decode(text) {
    const bytes = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
    if(Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,"0")).join("")!==digest)
      throw Error("Incorrect pack");
    const {items} = JSON.parse(text);
    return items.map(r=>{
      const h = hubs.find(x=>x.id===r.hub && x.course===subject);
      const [paperName,key] = papers[r.paper];
      const column = r.paper==="orf" ? (r.num.endsWith("A")?" · A (study)":" · B (practice)") : "";
      const source = key + column + " · " + r.num;
      const type = r.count ? "Multiple choice" : "Written response";
      const prompt = r.note || (r.paper==="acs" ? "Read the choices from top to bottom as A through D." :
        r.count ? "Choose the best answer shown." : "Work through each part on paper and summarize your reasoning here.");
      return {
        id:r.id,subject,paper:r.paper,paperName,source,hub:h.id,topic:h.title,subtopic:r.tag||h.title,
        title:paperName+" · "+r.num+(r.tag?" — "+r.tag:""),prompt,type,
        objective:r.tag||h.title,difficulty:r.count?"Core":"Integration",minutes:r.count?2:7,
        units:"",kind:r.count?"choice":"rubric",options:r.count?Array.from("ABCDE".slice(0,r.count)):undefined,
        answer:Array.from(r.answer),scan:r.image,keyScan:r.solution,
        clarify:prompt+" Expand the image for small labels.",hint:h.overview,setup:h.equation,
        calculate:"Check the electron count, connectivity and stereochemistry against the given conditions.",
        rubric:["Address each part of the question.","Verify structures and reasoning against the key after your attempt."],
        solution:source+"\n"+(r.extra || (r.count ? (r.answer.length>1?"Both choices are marked in the key. ":"Keyed answer · ")+Array.from(r.answer).join(" or ") : "Compare each part with the marked exam below."))+
          (r.paper==="orf" && r.num.startsWith("15")?" The letters come from the ORF key. The options were reconstructed because the handout omitted them.":"")
      };
    });
  }

  function storage(text) {
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open("studio-organic-finals",1);
      request.onupgradeneeded=()=>request.result.createObjectStore("packs");
      request.onerror=request.onblocked=()=>reject(Error("Storage unavailable"));
      request.onsuccess=()=>{
        const db=request.result;
        try {
          const tx=db.transaction("packs",text?"readwrite":"readonly");
          const store=tx.objectStore("packs");
          const op=text?store.put(text,"finals"):store.get("finals");
          tx.oncomplete=()=>resolve(op.result);
          tx.onabort=()=>reject(tx.error);
        } catch(e){reject(e)}
        finally {db.close()}
      };
    });
  }
  async function restore(){
    try {
      const text=await storage();
      if(!text)return;
      const questions=await decode(text);
      for(const p of questions){
        bank.push(p);
        hubs.find(h=>h.id===p.hub).problems.push(p.id);
        scopeObjectives[p.hub].objectives.push({id:p.id,label:p.objective});
      }
      ready=true;
    } catch { warning="Pack unavailable. Allow browser storage and reopen the original file." }
  }
  async function install(input){
    const file=input.files[0];
    if(!file)return;
    const status=document.getElementById("pack-status");
    input.disabled=true;
    status.textContent="Checking questions and keys…";
    try {
      if(file.size>8000000)throw Error();
      const text=await file.text();
      await decode(text);
      try {await storage(text)}
      catch {status.textContent="Could not save the pack. Check free space and browser storage permissions.";return}
      location.reload();
    } catch { status.textContent="Choose the unmodified Organic-Finals.json study pack. No progress was changed." }
    finally {input.disabled=false; input.value=""}
  }
  function panel(course){
    if(course!==subject && course!=="All")return "";
    return '<section class="panel no-print"><h2>Organic Chemistry I · Final prep</h2>'+
      (!ready ? '<p>Open Organic-Finals.json once per browser. Scans and keys stay on this device, separate from progress backups.</p><label>Open private study pack<input type="file" accept=".json" onchange="OrganicFinals.install(this)"></label><p role="status" id="pack-status">'+warning+'</p>' :
      '<p>140 multiple choice · 26 written. ACS skips 20 and 23. ORF 15A and 15B use replacement options.</p><form class="actions" onsubmit="event.preventDefault();OrganicFinals.run(this)"><label>Exam<select name="paper" onchange="OrganicFinals.update(this.form)"><option value="">All five papers</option>'+
      Object.entries(papers).map(([id,[name]])=>'<option value="'+id+'">'+name+'</option>').join("")+
      '</select></label><label>Format<select name="format" onchange="OrganicFinals.update(this.form)"><option value="choice">Multiple choice</option><option value="rubric">Written</option><option value="">Both</option></select></label><button class="primary">Practice 140 questions</button></form>')+'</section>';
  }
  function selected(form){
    const {paper,format}=form.elements;
    return bank.filter(p=>p.paper && (!paper.value||paper.value===p.paper)&&(!format.value||format.value===p.kind)).map(p=>p.id);
  }
  function update(form){
    const n=selected(form).length,button=form.querySelector("button");
    button.disabled=!n;
    button.textContent=n?"Practice "+n+" questions":"No written questions on this paper";
  }
  function visual(p,solution=false){
    const scan=solution?p.keyScan:p.scan;
    if(!scan)return "";
    return '<div class="exam-sheet"><button type="button" onclick="const img=this.nextElementSibling;img.style.maxWidth=img.style.maxWidth?\'\':\'none\';this.textContent=img.style.maxWidth?\'Fit image\':\'Expand image\'">Expand image</button><img alt="'+p.paperName+' '+p.id.split("-").pop()+(solution?' marked answer':' question')+'" src="data:image/webp;base64,'+scan+'"></div>';
  }
  return {ids,restore,install,visual,panel,update,run:form=>window.start(selected(form))};
})();
