// Register before scope.js so topic lists, practice and review share the same IDs.
window.OrganicFinals = (() => {
  const subject = "Organic Chemistry I";
  const papers = {
    acs: ["ACS Practice Test", "ACS Practice Test Answers.docx"],
    orf: ["ACS ORF Classroom Practice", "ACS Exams ORF Classroom Practice key.pdf"],
    f1: ["Fall 2025 Exam I", "Fall 2025 Exam I Answer Key"],
    f2: ["Fall 2025 Exam II", "Exam II 2025 Fall Answer Key"],
    f3: ["Fall 2025 Exam III", "Exam III 2025 Fall Answer Key"]
  };
  if (typeof organicExamItems === "undefined") {
    return {panel:course=>course===subject||course==="All" ? '<p role="alert">The organic exam bank could not load. <button onclick="location.reload()">Retry</button></p>' : ""};
  }
  sources.orgExams = {
    title:"ACS practice and Fall 2025 exams",
    note:"Exam names and question numbers identify the source. The ACS Practice Test and ORF Classroom Practice use separate keys."
  };
  hubs.push({
    id:"carbonyls",course:subject,unit:"7 · Reaction families",title:"Carbonyl chemistry and synthesis",source:"orgExams",
    overview:"Follow the carbonyl carbon to distinguish addition, acyl substitution and enolate reactions.",
    detail:"A nucleophile can add to an aldehyde or ketone. An acyl derivative can also expel a leaving group as the carbonyl reforms. With a base, look for a proton on the adjacent carbon and consider whether an enolate can form.",
    equation:"R₂C=O + Nu⁻ → R₂C(O⁻)Nu",variables:"Nu denotes the attacking nucleophile. R represents an organic substituent or hydrogen.",
    assumptions:"Check the workup before assigning the final protonation state. Identify the leaving group before predicting substitution.",
    application:"Use carbon mapping to trace a synthesis through protection, reduction or carbon–carbon bond formation.",
    prereqs:["groups","acids","resonance"],next:["spectra"],
    objectives:["Distinguish addition from acyl substitution","Trace carbon atoms through an aldol reaction","Predict products after workup"],
    mistakes:["Missing the leaving group","Forgetting the workup","Losing track of the alpha carbon"],
    terms:["Carbonyl: carbon double-bonded to oxygen","Enolate: resonance-stabilized anion formed by alpha deprotonation","Acyl substitution: replacement of a group on an acyl carbon"],
    examples:["org-acs-12","org-acs-32"]
  },{
    id:"aromatics",course:subject,unit:"7 · Reaction families",title:"Aromaticity and benzene reactions",source:"orgExams",
    overview:"Check the ring for continuous conjugation, then distinguish ring substitution from side-chain chemistry.",
    detail:"Trace a closed loop of overlapping p orbitals. For electrophilic substitution, compare the resonance contributors of the intermediate formed by attack at each position. With radical conditions, check for benzylic hydrogens.",
    equation:"Aromatic π electron count = 4n + 2",variables:"n is a nonnegative integer. Count only electrons participating in the conjugated loop.",
    assumptions:"Apply the count to a planar, cyclic, continuously conjugated system.",
    application:"Plan a substituted benzene synthesis by checking which groups activate the ring and where they direct the next substitution.",
    prereqs:["structure","resonance"],next:["carbonyls"],
    objectives:["Assess aromaticity","Rank substituted rings by reactivity","Distinguish ring and benzylic reactions"],
    mistakes:["Counting a lone pair outside the conjugated loop","Confusing activation with orientation","Ignoring reaction conditions"],
    terms:["Benzylic: directly adjacent to an aromatic ring","Electrophile: electron-pair acceptor","Directing group: substituent that influences the site of a subsequent substitution"],
    examples:["org-acs-28","org-acs-31"]
  });
  const questions = organicExamItems.map(r=>{
      const h = hubs.find(x=>x.id===r.hub && x.course===subject);
      const [paperName,key] = papers[r.paper];
      const column = r.paper==="orf" ? (r.num.endsWith("A")?" · A (study)":" · B (practice)") : "";
      const source = key + column + " · " + r.num;
      const type = r.count ? "Multiple choice" : "Written response";
      const prompt = r.note || (r.paper==="acs" ? "Read the choices from top to bottom as A through D." :
        r.count ? "Choose the best answer shown." : "Work through each part on paper and summarize your reasoning here.");
      return {
        id:r.id,subject,keywords:"back exams final exam "+paperName+" "+r.tag.replaceAll("–"," ")+ " "+r.tag.replaceAll("–","-"),paper:r.paper,paperName,source,hub:h.id,topic:h.title,subtopic:r.tag||h.title,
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
  
  bank.push(...questions);
  function panel(course){
    if(course!==subject && course!=="All")return "";
    return '<details class="paper-picker no-print"><summary>Organic Chemistry I · Full exams and final prep</summary>'+
      '<p>140 multiple choice · 26 written. ACS skips 20 and 23. ORF 15A and 15B use replacement options.</p><form class="actions" onsubmit="event.preventDefault();OrganicFinals.run(this)"><label>Exam<select name="paper" onchange="OrganicFinals.update(this.form)"><option value="">All five papers</option>'+
      Object.entries(papers).map(([id,[name]])=>'<option value="'+id+'">'+name+'</option>').join("")+
      '</select></label><label>Format<select name="format" onchange="OrganicFinals.update(this.form)"><option value="choice">Multiple choice</option><option value="rubric">Written</option><option value="">Both</option></select></label><button class="primary">Practice 140 questions</button></form></details>';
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
  return {visual,panel,update,run:form=>window.start(selected(form))};
})();
