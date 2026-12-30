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
  const catalog=window.examCatalog || (typeof organicExamItems==="undefined"?null:organicExamItems);
  if (!catalog) {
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
  const questions = catalog.map(r=>{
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
  
  // Keep the original imports intact. Supply missing details from cropped scans
  // and identify the one case where the studio disagrees with the marked key.
  for (const p of questions) {
    switch (p.id) {
      case "org-f3-Q8":
        p.prompt="Propose reagents to convert CH₃CH(OH)CH(CH₃)CH₂CH₃ (3-methylpentan-2-ol) into CH₃CH₂C(CH₃)(OCH₃)CH₂CH₃ by substitution with rearrangement. Show the mechanism with curved arrows and determine whether the product is chiral.";
        p.hint="Number from the end closest to OH. Compare the carbocation formed on ionization with the one accessible by a single shift.";
        p.setup="Trace the six original carbons separately from the methyl group supplied by methanol.";
        p.solution=p.source+" · Studio correction\n1. Use excess CH₃OH and catalytic acid (H₃O⁺). Protonate the alcohol oxygen. Move the C2–O bonding pair onto oxygen to expel water, leaving a secondary cation at C2.\n2. Move the adjacent C3–H bonding pair toward C2. This 1,2-hydride shift puts the positive charge on tertiary C3.\n3. A methanol oxygen lone pair attacks C3. Another methanol removes the proton from the oxonium ion, returning the O–H pair to oxygen and regenerating acid.\n4. The product is CH₃CH₂C(CH₃)(OCH₃)CH₂CH₃, 3-methoxy-3-methylpentane. C3 bears two identical ethyl groups. Both faces give the same achiral ether. The original key’s racemic label is incorrect.";
        p.keyScan=null;
        p.rubric=["Protonate OH and show water departing.","Show hydride migration before methanol attack and deprotonation.","Identify both ethyl groups and explain why there is no enantiomeric pair."];
        break;
      case "org-f3-Q3":
        p.prompt=p.prompt.replace("For c–e draw the major products with stereochemistry.", "Draw the substitution products for (c) by SN2 and (d) by SN1, including stereochemistry. For (e) draw the major alkene.");
        p.prompt+=" In (e) read the tosylate as (CH₃)₂CH–C(CH₃)₂–OTs. In (g) the partially cropped leaving group is Br.";
        p.solution+="\n(a) The tertiary bromide ionizes in ethanol. Expect SN1 with competing E1. (b) HS⁻ attacks the primary allylic chloride by SN2 in polar aprotic DMSO.\n(c) Backside attack by methoxide inverts C2 to give 2-methoxybutane. Methoxide is also a strong base, so E2 competes. The prompt specifies the substitution channel because the reagents alone do not establish that substitution dominates.\n(d) The tertiary iodide gives a planar carbocation. Methanol attacks from either face and deprotonation gives both enantiomers of 3-methoxy-3-methylhexane.\n(e) Bulky tert-butoxide preferentially removes an accessible methyl proton, giving CH₂=C(CH₃)CH(CH₃)₂. The terminal double bond has no E/Z designation.\n(f) Loss of chloride gives a benzylic cation. Elimination toward the ethyl group favors the more substituted conjugated alkene, predominantly (E)-2-phenylbut-2-ene.\n(g) The ring junction has no β hydrogen. Rotate the other β carbon to put its H anti to Br. Concerted E2 places ethyl and 1-methylcyclopentyl on the same side, giving the Z alkene.";
        break;
      case "org-f3-Q6":
        p.solution+="\nOne route is F → B → A. Deprotonate acetylene with NaNH₂ and alkylate once with BrCH₂CH₂–cyclobutyl. Lindlar reduction gives CH₂=CHCH₂CH₂–cyclobutyl. Reductive ozonolysis (O₃, then Me₂S) yields cyclobutyl–CH₂CH₂CHO and formaldehyde. Count the terminal carbon in the coproduct.";
        break;
      case "org-f2-Q5":
        p.solution+="\n(a) Split both double bonds and put one carbonyl at each end of each cut. The carbon bearing H gives the aldehyde in OHC–CH₂–CH₂–CO–(CH₂)₄–CO–CO–CH₃.\n(b) Reconnect the two carbonyl carbons with a double bond after removing their oxygens. The five-membered ring remains intact. The new six-membered ring shares an edge with it and carries a methyl on the nonjunction alkene carbon (SMILES CC1=C2CCCC2CCC1).";
        break;
      case "org-f2-M17":
        p.prompt+=" Predict formal connectivity assuming both acetylide alkylations go to completion.";
        p.solution+="\nEach deprotonation creates an acetylide that displaces Br at the carbon bearing it. The two substituents end up on opposite ends of the triple bond. The second bromide is neopentyl. Branching next to the reacting carbon severely obstructs backside attack, so this formal answer is a poor preparative route. Its adjacent quaternary carbon also lacks a β hydrogen for E2.";
        break;
      default: continue;
    }
    p.clarify=p.prompt+" Expand the image for small labels.";
  }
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
    if(scan==="deferred")return '<p role="status" data-scan="'+p.id+'" data-key="'+Number(solution)+'">Loading exam scan…</p>';
    return '<div class="exam-sheet"><button type="button" onclick="const img=this.nextElementSibling;img.style.maxWidth=img.style.maxWidth?\'\':\'none\';this.textContent=img.style.maxWidth?\'Fit image\':\'Expand image\'">Expand image</button><img alt="'+p.paperName+' '+p.id.split("-").pop()+(solution?' marked answer':' question')+'" src="data:image/webp;base64,'+scan+'"></div>';
  }
  return {visual,panel,update,run:form=>window.start(selected(form))};
})();
