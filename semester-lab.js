// Additional response formats use the existing session, review and grading paths.
(() => {
  const find=(name,key)=>bank.find(p=>p.id===name+"-"+key+"-01");
  const calc=key=>find("calculus-2",key);
  const chem=key=>find("organic-chemistry-2",key);
  for(const [key,mathKey] of Object.entries({
    parts:"pi/4-1/2",trig:"pi/2-1",improper:"pi",volume:"pi/2",polar:"1/2"
  }))calc(key).mathKey=mathKey;
  for(const [key,format,expected,guide] of [
    ["fractions","tuple",[-1,2,1,-1],"Enter A, B, C, D as four comma-separated numbers."],
    ["taylor","tuple",[29/48,1/384],"Enter the approximation and bound separated by a comma."],
    ["power","interval",[3,-1,5],"Enter radius and interval, for example 2; [0,4)."],
    ["alternating","classification","conditional","Enter absolute, conditional or divergent."],
    ["comparison","test","divergent","Enter a conclusion and test, for example convergent; ratio test."]
  ])Object.assign(calc(key),{format,expected,guide});
  function add(base,suffix,task){
    const id=base.id.slice(0,-2)+suffix;
    const {options,scheme,mathKey,format,expected,guide,...common}=base;
    const solution=task.steps.map((step,i)=>(i+1)+". "+step).join("\n")+"\nTrap — "+task.trap;
    const q={...common,id,diagram:"",answer:[],...task,solution,explanation:solution,
      commonTrap:task.trap,objective:task.title,clarify:task.prompt,calculate:task.check,rubric:[task.title,task.check]};
    if(suffix.startsWith("pair-")){
      q.sourceGroup=q.sourceTag="CHEM 2260 · Original practice · Product and mechanism pairs";
      q.difficulty="Exam-Level";
    }
    bank.push(q);
    hubs.find(h=>h.id===base.hub).examples.push(id);
  }
  function integral(key,title,prompt,mathKey,hint,setup,check,steps,trap){
    add(calc(key),"write",{kind:"expression",type:"Written integral",title,prompt,mathKey,indefinite:true,hint,setup,check,steps,trap});
  }
  integral("parts","Break a logarithmic product","Find $\\int x^2\\ln(x)\\,dx$ on x > 0.","x^2 ln(x)",
    "Differentiate the logarithm.","Set u = ln x and dv = x² dx.","Differentiate your result and cancel the non-logarithmic terms.",
    ["Use du = dx/x and v = x³/3.","Subtract the integral of x²/3 from the product uv.","$\\frac{x^3\\ln(x)}{3}-\\frac{x^3}{9}+C$."],"Integrating x²/3 introduces a second factor of one third.");
  integral("trig","Reduce an odd power","Find $\\int \\sin^3(x)\\cos^2(x)\\,dx$.","sin(x)^3 cos(x)^2",
    "Keep a single sine factor with dx.","Replace sin² x with 1 − cos² x, then substitute u = cos x.","Check the sign of du.",
    ["After substitution integrate u⁴ − u².","The primitive is u⁵/5 − u³/3.","$\\frac{\\cos^5(x)}{5}-\\frac{\\cos^3(x)}{3}+C$."],"The differential of cosine includes a minus sign.");
  integral("fractions","Separate the quadratic numerator","Find $\\int\\frac{2x+3}{x^2+4}\\,dx$.","(2x+3)/(x^2+4)",
    "Split off a multiple of the derivative of the denominator.","Use a logarithm for one term and a scaled inverse tangent for the other.","Check the scale inside the inverse tangent.",
    ["Integrating 2x/(x²+4) gives ln(x²+4).","For the second term substitute u = x/2.","$\\ln(x^2+4)+\\frac{3}{2}\\arctan(x/2)+C$."],"The constant term in the numerator needs its own primitive.");
  let paired=false;
  function product(key,title,start,smiles,conditions,product,hint,reason,trap){
    const prompt="Draw the major neutral organic product of "+start+" treated with "+conditions+". Show connectivity only.";
    add(chem(key),paired?"pair-draw":"draw",{kind:"molecule",type:"Draw the product",title,prompt,diagram:"scheme",
      scheme:{start,smiles,above:conditions,below:"Major product"},products:[{label:"Product",smiles:product,stereo:false}],
      hint,setup:"Number the carbon skeleton first. "+hint,check:"Check the carbon count, bond orders and valences.",
      steps:reason,trap});
  }
  product("carbonyl","Wittig methylenation","acetophenone","CC(=O)c1ccccc1","Ph₃P=CH₂","C=C(C)c1ccccc1",
    "Identify the two carbons that will form the new π bond.",["Join the ylide carbon to the former carbonyl carbon.","Loss of triphenylphosphine oxide gives PhC(CH₃)=CH₂."],"Do not retain the carbonyl oxygen in the alkene.");
  product("acyl","Amide formation","benzoyl chloride","O=C(Cl)c1ccccc1","excess ethylamine","CCNC(=O)c1ccccc1",
    "Identify the leaving group on the acyl carbon.",["Ethylamine adds at the acyl carbon. Collapse expels chloride.","Deprotonation gives N-ethylbenzamide."],"Ethyl remains bonded to nitrogen.");
  product("enolate","Kinetic α-alkylation","2-methylcyclohexanone","O=C1C(C)CCCC1","1. LDA, −78 °C  2. CH₃I","O=C1C(C)CCCC1C",
    "Compare steric access to the two α positions.",["Rapid deprotonation selects the less hindered α carbon.","C-alkylation gives 2,6-dimethylcyclohexanone."],"Equilibrium control would favor the more substituted enolate.");
  product("conjugate","Conjugate methyl transfer","cyclohex-2-en-1-one","O=C1C=CCCC1","1. Me₂CuLi  2. H₃O⁺","O=C1CC(C)CCC1",
    "Label α and β before placing methyl.",["The cuprate delivers methyl at the β carbon.","Protonation and tautomerization give 3-methylcyclohexanone."],"Direct carbonyl addition would leave an alkene.");
  product("amines","Reductive amination","cyclopentanone","O=C1CCCC1","1. Me₂NH  2. NaBH(OAc)₃, then basic workup","CN(C)C1CCCC1",
    "Keep both nitrogen substituents.",["Condensation gives a cyclic carbon bearing an exocyclic iminium group.","Reduction gives N,N-dimethylcyclopentanamine."],"Do not replace an atom of the ring with nitrogen.");
  const frame=(title,atoms,bonds,moves)=>({title,instruction:title+". Show every electron-pair movement.",
    graph:{atoms:atoms.map(([id,label,x,y,lp=0])=>({id,label,x,y,lp})),bonds:bonds.map(([id,a,b,order=1])=>({id,a,b,order}))},
    expected:moves.map(([from,to])=>({from,to,electrons:2,bend:1}))});
  const addition=(nu,group)=>frame("Nucleophilic addition",
    [["n",nu,115,200,1],["c","C",390,200],["o","O",390,65,2],["r","CH₃",275,315],["g",group,545,280,group==="Cl"?3:0]],
    [["pi","c","o",2],["cr","c","r"],["cg","c","g"]],[["n","c"],["pi","o"]]);
  function flow(key,title,prompt,mechanismSteps,hint,steps,trap){
    add(chem(key),paired?"pair-arrows":"arrows",{kind:"mechanism",type:"Draw electron flow",title,prompt,mechanismSteps,hint,
      setup:"Select a lone-pair atom or bond as the source. Target an atom for a new σ bond or an existing bond to increase its order.",
      check:"Check every octet and formal charge before saving.",steps,trap});
  }
  flow("carbonyl","Cyanohydrin mechanism","Draw both steps for cyanide addition to acetaldehyde followed by protonation with HCN. Use the carbon end of cyanide.",
    [addition("N≡C⁻","H"),frame("Protonation of the alkoxide",
      [["o","O⁻",280,135,3],["r","CH₃CH(CN)",280,290],["h","H",480,135],["cn","C≡N",630,135]],
      [["co","o","r"],["hc","h","cn"]],[["o","h"],["hc","cn"]])],
    "A new bond to carbonyl carbon must be accompanied by π-electron movement.",
    ["Cyanide attacks carbonyl carbon and the π pair moves to oxygen.","The alkoxide takes H from HCN. Return the H–C pair to carbon to regenerate cyanide."],"A proton transfer requires an arrow for the bond that breaks.");
  flow("acyl","Addition and collapse","Show methoxide reacting with acetyl chloride through the tetrahedral intermediate. Draw both elementary steps.",
    [addition("MeO⁻","Cl"),frame("Collapse of the intermediate",
      [["c","C",390,200],["o","O⁻",390,60,3],["n","MeO",180,200,2],["cl","Cl",600,200,3],["me","CH₃",390,330]],
      [["co","c","o"],["cn","c","n"],["cc","c","cl"],["cm","c","me"]],[["o","co"],["cc","cl"]])],
    "Separate the attack from leaving-group departure.",["Methoxide attacks carbon and the C=O π pair shifts onto oxygen.","Oxygen donates into the C–O bond. The C–Cl pair goes to Cl, producing methyl acetate."],"Target the existing C–O bond when reforming the carbonyl.");
  flow("enolate","Make the oxygen enolate","Draw deprotonation of acetone by ethoxide to the oxygen-centered enolate contributor. Show the forward elementary step only.",
    [frame("Concerted α-deprotonation",
      [["b","EtO⁻",75,220,3],["h","H",229,220],["a","CH₂",350,220],["c","C",505,220],["o","O",505,60,2],["m","CH₃",660,220]],
      [["ha","h","a"],["ac","a","c"],["co","c","o",2],["cm","c","m"]],[["b","h"],["ha","ac"],["co","o"]])],
    "Follow the α C–H pair into the conjugated system.",["Ethoxide removes the α proton. Its C–H bond electrons form a C=C bond.","The carbonyl π pair ends on oxygen. This equilibrium favors the neutral ketone."],"Stopping at a carbon anion omits the requested oxygen-centered contributor.");
  paired=true;
  // Paired practice. Each arrow question isolates the bond changes before workup.
  product("carbonyl","Cyanohydrin of a cyclic ketone","cyclohexanone","O=C1CCCCC1","HCN, catalytic CN⁻","N#CC1(O)CCCCC1",
    "Track which end of cyanide attacks.",["Carbon attack on the carbonyl opens the π bond.","Protonation gives 1-hydroxycyclohexane-1-carbonitrile."],"The nitrile adds one carbon outside the ring.");
  product("acyl","Alcoholysis of an anhydride","acetic anhydride","CC(=O)OC(=O)C","ethanol, pyridine (draw the ester only)","CCOC(C)=O",
    "Follow the oxygen from ethanol.",["Ethanol adds at either equivalent carbonyl.","Collapse expels acetate and deprotonation gives ethyl acetate."],"Only one acetyl unit enters the ester.");
  product("enolate","Build a substituted β-keto ester","ethyl acetoacetate","CC(=O)CC(=O)OCC","1. NaOEt (1 equiv), EtOH  2. CH₃CH₂Br (1 equiv), C-alkylation","CC(=O)C(CC)C(=O)OCC",
    "Which carbon has two neighboring carbonyls?",["Deprotonate the methylene between the carbonyls.","Displace bromide at the primary carbon to give ethyl 2-ethyl-3-oxobutanoate."],"Without hydrolysis and heating, retain the ester.");
  product("conjugate","Crossed aldol before dehydration","benzaldehyde","O=Cc1ccccc1","1. preformed lithium enolate of acetone at −78 °C  2. cold NH₄Cl, no dehydration","CC(=O)CC(O)c1ccccc1",
    "Map each oxygen to its starting carbon.",["The acetone α carbon adds to the aldehyde carbon.","Protonate the alkoxide to give 4-hydroxy-4-phenylbutan-2-one."],"An enone would require subsequent loss of water.");
  product("amines","Build a tertiary benzylamine","benzaldehyde","O=Cc1ccccc1","Me₂NH, NaBH(OAc)₃, then basic workup","CN(C)Cc1ccccc1",
    "Count the substituents already on nitrogen.",["The secondary amine condenses with the aldehyde to form an iminium ion.","Hydride adds to carbon to form N,N-dimethylbenzylamine."],"Keep the benzylic carbon between nitrogen and the ring.");
  flow("carbonyl","Cyclic ketone capture","For cyclohexanone and cyanide, draw the bond-forming step before protonation. The two ring arms are joined through three more CH₂ groups.",
    [frame("Carbonyl capture",[["n","N≡C⁻",100,160,1],["c","C",380,160],["o","O",380,45,2],["l","CH₂",260,280],["r","CH₂",500,280]],
    [["pi","c","o",2],["cl","c","l"],["cr","c","r"]],[["n","c"],["pi","o"]])],
    "Which atom of CN⁻ gives a nitrile linkage?",["Send the cyanide carbon pair to the ketone carbon.","Transfer the π pair to oxygen, leaving an alkoxide."],"Protonation is a separate step.");
  flow("acyl","Choose the departing group","Collapse the tetrahedral intermediate from ethoxide attacking acetic anhydride. Draw the arrows that advance toward the ester. OAc denotes oxygen bonded to an acetyl group.",
    [frame("Tetrahedral intermediate",[["c","C",380,180],["o","O⁻",380,45,3],["me","CH₃",380,315],["et","EtO",180,180,2],["ac","OAc",570,180,2]],
    [["co","c","o"],["cm","c","me"],["ce","c","et"],["ca","c","ac"]],[["o","co"],["ca","ac"]])],
    "Compare the stability of the two potential leaving anions.",["A lone pair on O⁻ forms the carbonyl π bond.","The C–OAc pair leaves with acetate, stabilized by resonance."],"Expelling ethoxide reverses the addition.");
  flow("enolate","Alkylate an ambident enolate","Use the carbon-centered contributor of the ethyl acetoacetate enolate. Show C-alkylation with bromoethane in one step.",
    [frame("Enolate and primary halide",[["a","CH⁻",280,180,1],["k","CH₃CO",125,75],["e","CO₂Et",125,285],["c","CH₂",480,180],["b","Br",655,180,3],["m","CH₃",480,310]],
    [["ak","a","k"],["ae","a","e"],["cb","c","b"],["cm","c","m"]],[["a","c"],["cb","b"]])],
    "Locate the electrophilic end of the alkyl halide.",["Use the α-carbon pair to attack the CH₂ bearing Br.","Break C–Br toward Br simultaneously in an SN2 displacement."],"Attacking the terminal methyl would require a carbon leaving group.");
  flow("conjugate","Crossed aldol coupling","Draw the carbon–carbon bond-forming step between the oxygen-centered acetone enolate and benzaldehyde. End at the alkoxide.",
    [frame("Enolate and aldehyde",[["o","O⁻",190,55,3],["c","C",190,195],["m","CH₃",65,275],["a","CH₂",333,195],["b","C",520,195],["p","Ph",660,270],["h","H",465,315],["x","O",520,55,2]],
    [["oc","o","c"],["cm","c","m"],["ca","c","a",2],["bx","b","x",2],["bp","b","p"],["bh","b","h"]],[["o","oc"],["ca","b"],["bx","x"]])],
    "Both carbonyl groups change bond order.",["Restore the donor C=O using the oxygen lone pair.","Send the enolate π bond to the aldehyde carbon and its C=O π pair to oxygen."],"Using the donor oxygen as the attacking atom fails to form the required C–C bond.");
  flow("amines","Reduce a benzyl iminium ion","Draw the reduction step for PhCH=N⁺(CH₃)₂ using a simplified borohydride donor. Show the transfer from the explicit B–H bond.",
    [frame("Iminium and hydride donor",[["b","BH₃⁻",85,190],["h","H",220,190],["c","CH",430,190],["n","N⁺",430,58],["p","Ph",590,265],["l","Me",295,58],["r","Me",565,58]],
    [["bh","b","h"],["cn","c","n",2],["cp","c","p"],["nl","n","l"],["nr","n","r"]],[["bh","c"],["cn","n"]])],
    "Find the occupied bond that supplies hydride.",["Transfer the B–H pair to iminium carbon.","Move the C=N π pair onto nitrogen to neutralize it."],"The hydrogen has no free lone pair. Start at the bond.");
})();
