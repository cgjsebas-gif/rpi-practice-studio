// Original CHEM 2260 practice. Register before scope indexes the question bank.
(()=>{
  const sourceTag="CHEM 2260 · Original practice · Advanced reactions";
  const add=(hub,key,title,prompt,hint,steps,trap,task)=>{
    const base=bank.find(q=>q.id==="organic-chemistry-2-"+hub+"-01");
    const {options,scheme,...common}=base;
    const id=base.hub+"-advanced-"+key;
    const solution=steps.map((s,i)=>(i+1)+". "+s).join("\n")+"\nTrap — "+trap;
    bank.push({...common,id,title,prompt,hint,steps,solution,explanation:solution,commonTrap:trap,
      objective:title,clarify:prompt,setup:hint+" Map the reacting atoms and account for charge before choosing a pathway.",
      calculate:"Check atom balance and the effects of the workup.",rubric:[title,"Justify the bond changes and selectivity."],
      difficulty:"Challenge",minutes:10,answer:[],diagram:"",keywords:base.keywords+" "+title,
      source:sourceTag,sourceTag,sourceGroup:sourceTag,...task});
    hubs.find(h=>h.id===base.hub).examples.push(id);
  };
  function exam(hub,key,title,prompt,correct,others,hint,reason,trap){
    const index=(bank.length*3+title.length)%4;
    const choices=others.split("|");
    choices.splice(index,0,correct);
    const answer="ABCD"[index];
    add(hub,key,title,prompt,hint,[...reason.split("|"),answer+". "+correct],trap,{
      kind:"choice",type:"Synthesis and analysis",options:choices.map((s,i)=>({value:"ABCD"[i],label:"ABCD"[i]+". "+s})),
      answer:[answer],difficulty:key==="case"?"Challenge":"Exam-Level",minutes:7});
  }
  exam("diels","labels","Trace a dienophile label","In a thermal Diels–Alder reaction of butadiene C1–C4 with cis-dimethyl maleate labeled at one alkene carbon, where does the label end up and how are the ester groups related?",
    "Saturated ring carbon, cis esters","Vinylic ring carbon, cis esters|Saturated ring carbon, trans esters|Vinylic ring carbon, trans esters",
    "Locate the surviving double bond.","Both dienophile carbons form new σ bonds. The new alkene joins C2 and C3.|Suprafacial addition retains the relative configuration of the esters.","Endo preference does not reverse a cis relationship.");
  exam("diels","rates","Competing frontier orbitals","For normal electron-demand cycloaddition, which pair combines a raised diene HOMO, a lowered dienophile LUMO and an accessible reactive conformation?",
    "2-Methoxybutadiene and maleic anhydride","2-Methoxybutadiene and ethyl vinyl ether|A methoxy diene locked s-trans and maleic anhydride|2-Cyanobutadiene and maleic anhydride",
    "Apply the conformational filter before comparing electronics.","The flexible diene can reach s-cis. Methoxy donates by resonance.|The two carbonyls of the anhydride stabilize the accepting orbital.","A favorable energy gap cannot rescue a locked s-trans diene.");
  exam("diels","case","Reverse a cycloaddition","Cyclohex-1-ene has adjacent trans methoxycarbonyl groups at C4 and C5 and a methyl at C1. Which precursors reproduce both the substitution pattern and stereochemistry?",
    "Isoprene and dimethyl fumarate","Isoprene and dimethyl maleate|Penta-1,3-diene and dimethyl fumarate|Butadiene and dimethyl methylfumarate",
    "The ring alkene came from two internal diene carbons.","Disconnect C3–C4 and C5–C6. Restore the two terminal diene double bonds.|C1 methyl identifies isoprene. Trans ester groups trace back to fumarate.","A terminal diene substituent would land on a saturated carbon.");
  exam("aromatic","ions","Two ionizations, one electron count","Compare the cyclopentadienyl anion, tropylium ion and planar cyclopentadienyl cation. Which sequence gives their π counts and classifications?",
    "6 aromatic, 6 aromatic, 4 antiaromatic","4 antiaromatic, 6 aromatic, 6 aromatic|6 aromatic, 8 antiaromatic, 4 antiaromatic|6 aromatic, 6 aromatic, 4 nonaromatic",
    "Distinguish a filled p orbital from an empty one.","Two π bonds plus the anionic pair supply six electrons. Tropylium has three π bonds and an empty p orbital.|The planar five-membered cation retains cyclic overlap with only four electrons.","A vacant p orbital does not break conjugation.");
  exam("aromatic","nitrogen","Protonation without losing aromaticity","Imidazole has one pyrrole-like N–H and one pyridine-like N. Which protonation yields the favored conjugate acid, and how many ring π electrons remain?",
    "Pyridine-like N, six","Pyrrole-like N, six|Pyridine-like N, eight|Pyrrole-like N, four in a fully conjugated ring",
    "Locate the in-plane lone pair.","The N–H nitrogen donates a pair to the ring. The imine nitrogen supplies one π electron and holds an in-plane pair.|Protonate the latter pair to retain the aromatic sextet.","Counting the basic lone pair in the sextet double-counts electrons.");
  exam("aromatic","case","Distinguish oxygen isomers","C₈H₈O₂ gives M⁺ 136, a strong IR band at 1720 cm⁻¹, five aromatic protons and a 3H singlet at 3.91 ppm. The carbonyl carbon appears near 167 ppm. Which structure fits all data?",
    "Methyl benzoate","Phenyl acetate|4-Methoxybenzaldehyde|Phenylacetic acid",
    "First decide which side of the ester carries methyl.","Five aromatic hydrogens imply monosubstitution. The carbonyl shift supports an acid derivative.|The 3.91 ppm singlet requires OCH₃ rather than COCH₃.","Phenyl acetate has the right formula but an acetyl methyl near 2 ppm.");
  exam("eas","blocking","Use a temporary blocking group","To obtain predominantly ortho-bromotoluene from toluene, which sequence exploits reversible substitution? Assume isolation of the indicated sulfonic acid.",
    "Isolate para sulfonic acid, Br₂/FeBr₃, then hot aqueous acid","Isolate ortho sulfonic acid, Br₂/FeBr₃, then hot aqueous acid|Br₂/light, then sulfonate and desulfonate|Isolate para sulfonic acid, desulfonate, then Br₂/FeBr₃",
    "Make both directors point to the same available sites.","Para sulfonation blocks the para site. The remaining C2 and C6 sites are equivalent and meta to SO₃H.|Brominate before removing the blocking group.","Radical bromination targets the benzylic position.");
  exam("eas","order","Install a straight chain","From benzene, choose a reliable route to 1-nitro-3-propylbenzene that avoids carbon rearrangement. Assume normal Wolff–Kishner compatibility.",
    "Propanoyl chloride/AlCl₃, nitration, Wolff–Kishner","Nitration, propanoyl chloride/AlCl₃, Wolff–Kishner|1-Chloropropane/AlCl₃, nitration|Propanoyl chloride/AlCl₃, Wolff–Kishner, nitration",
    "Use the carbonyl as a temporary director.","Acylation installs COCH₂CH₃ without carbocation rearrangement. Nitrate meta to that group.|Reduce the carbonyl to CH₂ after substitution.","Reducing first turns the substituent into an ortho/para director.");
  exam("eas","case","Mask an amine","Starting with aniline, which sequence gives predominantly 4-bromoaniline while suppressing polybromination?",
    "Acetylate N, brominate with one equivalent, hydrolyze then neutralize","Bromine water in excess, then acetylate and hydrolyze|Protonate fully, brominate the anilinium ion, then neutralize|Acetylate, hydrolyze, then add excess bromine water",
    "Control donation without reversing direction.","Acylation moderates lone-pair donation while retaining ortho/para direction.|The less crowded para site dominates. Hydrolysis and neutralization restore NH₂.","Anilinium is strongly deactivating and meta directing.");
  exam("nas","rate","Break the leaving-group rule","Under addition-limited SNAr with methoxide, which substrate should react fastest by a nitro-stabilized σ complex?",
    "1-Fluoro-2,4-dinitrobenzene","1-Iodo-2,4-dinitrobenzene|1-Fluoro-3,5-dinitrobenzene|1-Fluoro-4-methylbenzene",
    "Map the negative charge in the addition intermediate.","Ortho and para nitro groups accept negative charge by resonance.|Fluorine strongly withdraws inductively and promotes rate-limiting addition.","Ranking by alkyl SN2 leaving-group ability predicts iodide incorrectly.");
  exam("nas","isotope","A labeled benzyne","Chlorobenzene bearing ¹³C at the chlorine-bearing carbon reacts via benzyne with NaNH₂ in liquid ammonia. Ignoring isotope effects, where is the label relative to NH₂ in aniline?",
    "Half ipso and half ortho","All ipso|Half ortho and half meta|Equal amounts at all six positions",
    "Track the two ends of a symmetric aryne.","Ortho elimination forms benzyne with the label on one aryne carbon.|Attack at either end followed by protonation places the label at or beside the amino site.","The label stays on its original carbon even when the substitution position changes.");
  exam("nas","case","Remove a directing handle","From 2,4,6-tribromoaniline, choose a route to 1,3,5-tribromobenzene that preserves all C–Br bonds.",
    "NaNO₂/HCl cold, then H₃PO₂","NaNO₂/HCl cold, then warm water|NaNO₂/HCl cold, then CuBr|NaNO₂/HCl cold, then HBF₄ and heat",
    "Replace NH₂ by hydrogen.","Diazotization converts the amino group to a leaving group.|Hypophosphorous acid replaces it by hydrogen, exposing the alternating bromine pattern.","Hydrolysis installs OH, while CuBr installs a fourth bromine.");
  exam("carbonyl","protect","Protect the more reactive site","An isolated ethylene acetal of 4-acetylbenzaldehyde protects only CHO. Add MeMgBr in dry ether, quench with NH₄Cl, then gently hydrolyze the acetal without dehydration. Which groups remain?",
    "CHO and C(OH)(CH₃)₂","CH(OH)CH₃ and COCH₃|CHO and CH(OH)CH₃|CH₂OH and C(OH)(CH₃)₂",
    "Identify which carbonyl is exposed during addition.","The acetal survives Grignard conditions. The ketone gains methyl and becomes a tertiary alcohol.|Mild hydrolysis restores the aldehyde after the organometallic is gone.","An acetal masks a carbonyl without reducing it.");
  exam("carbonyl","migrate","Which group migrates?","4-Methoxyacetophenone reacts with a peracid under Baeyer–Villiger conditions. After ester hydrolysis and acidification, which pair predominates?",
    "4-Methoxyphenol and acetic acid","4-Methoxybenzoic acid and methanol|Phenol and propanoic acid|4-Methoxybenzyl alcohol and formic acid",
    "Insert oxygen on the migrating side.","The electron-rich anisyl group migrates preferentially to methyl.|Hydrolysis of the aryl acetate releases the phenol and acetate, then acidification gives acetic acid.","Methyl migration would lead to a methyl benzoate derivative.");
  exam("carbonyl","case","Choose the alkene geometry","Which combination converts benzaldehyde predominantly to ethyl (E)-3-phenylprop-2-enoate under standard conditions?",
    "NaH and (EtO)₂P(O)CH₂CO₂Et","Ph₃P=CH₂|NaH and (EtO)₂P(O)CH₂CH₃|MeMgBr followed by acid and heat",
    "The new alkene needs a retained ester.","Generate the phosphonate carbanion next to the ester. Couple its carbon with the aldehyde carbon.|Standard stabilized Horner–Wadsworth–Emmons olefination favors the E enoate.","Methylenation creates styrene and cannot install the ester.");
  exam("acyl","stop","Stop after one methyl transfer","Benzoyl chloride must become acetophenone without isolating an aldehyde. Which choice is most reliable?",
    "Me₂CuLi at low temperature, then quench","Excess MeMgBr, then water|LiAlH₄, then MeI|Methanol, then excess MeLi and water",
    "Compare the reagent’s reactivity toward acid chlorides and ketones.","A cuprate transfers one methyl in acyl substitution.|The resulting ketone resists further addition by the cuprate.","Excess Grignard consumes the ketone to give a tertiary alcohol.");
  exam("acyl","isotope","Trace the ester oxygen","Ethyl benzoate labeled with ¹⁸O only in the ethoxy oxygen undergoes aqueous NaOH hydrolysis followed by rapid acidification. Neglect oxygen exchange. Where is the label?",
    "Ethanol only","Benzoic acid only|Equally in both products|Water only",
    "Identify the bond broken on collapse.","Hydroxide adds to the acyl carbon. The tetrahedral intermediate expels labeled ethoxide.|Proton transfer produces labeled ethanol and benzoate.","The ordinary pathway breaks acyl–O, leaving the O–ethyl bond intact.");
  exam("acyl","case","Selective ester reduction","Convert methyl 4-bromobenzoate into 4-bromobenzaldehyde while preserving the aryl bromide. Which standard sequence is appropriate?",
    "Controlled DIBAL-H at −78 °C, then aqueous workup","Excess LiAlH₄ and water|NaBH₄ in methanol alone|Two equivalents of MeMgBr, then water",
    "Keep the tetrahedral aluminum complex intact until quench.","Cold controlled hydride delivery forms the aluminum-bound intermediate.|Hydrolysis releases the aldehyde before a second reduction.","Excess strong hydride usually reaches the primary alcohol.");
  exam("enolate","control","Choose the alkylated carbon","2-Methylcyclohexanone is added slowly to preformed LDA at −78 °C and immediately trapped with allyl bromide. Which connectivity is expected for C-alkylation?",
    "Allyl on the initially unsubstituted α carbon","Allyl on the methyl-bearing α carbon|Allyl on the carbonyl carbon|Allyl on the β carbon",
    "Compare the kinetic cost of reaching each proton.","Bulky base rapidly removes a less hindered α hydrogen.|The kinetic enolate attacks the primary allylic carbon, retaining the ketone.","The more substituted enolate is favored under equilibration.");
  exam("enolate","cleavage","Predict the haloform fragments","4-Ethylacetophenone undergoes exhaustive I₂/NaOH treatment. What products are expected before acidic workup?",
    "Sodium 4-ethylbenzoate and CHI₃","4-Ethylbenzoic acid and CH₃I|Sodium benzoate and C₂H₅I|4-Ethylbenzaldehyde and CHI₃",
    "Identify the methyl directly adjacent to C=O.","Successive iodinations convert COCH₃ to COCI₃. Hydroxide addition and cleavage liberate the triiodomethyl fragment.|Proton transfer gives iodoform and the carboxylate.","A remote ring ethyl group does not undergo the methyl ketone sequence.");
  exam("enolate","case","Plan a branched acid","Which two electrophiles give 2-methylbutanoic acid by sequential diethyl malonate alkylations, each with fresh NaOEt, followed by hydrolysis, acidification and heat?",
    "MeI and EtBr","MeI and 1-bromopropane|EtBr and EtBr|Only 2-bromobutane",
    "Disconnect both substituents from the α carbon.","Decarboxylation leaves a substituted CH adjacent to CO₂H.|That carbon must carry methyl and ethyl. Both are accessible by primary or methyl substitution.","The surviving central malonate carbon is already part of the product.");
  exam("conjugate","ring","Size a Dieckmann ring","Diethyl pimelate, EtO₂C(CH₂)₅CO₂Et, undergoes NaOEt-promoted intramolecular Claisen condensation, then mild acid workup. What forms?",
    "Ethyl 2-oxocyclohexane-1-carboxylate","Ethyl 2-oxocyclopentane-1-carboxylate|Cycloheptane-1,3-dione|Cyclohexanone without an ester",
    "Include the attacked carbonyl carbon in the new ring.","One α carbon attacks the other ester. Five methylenes and one acyl carbon form a six-membered ring.|Ethoxide leaves and protonation restores the β-keto ester.","Simple acid workup does not imply hydrolysis and decarboxylation.");
  exam("conjugate","branch","Compare hard and soft additions","Cyclohex-2-en-1-one is treated separately with MeLi under standard direct-addition conditions and Me₂CuLi under conjugate-addition conditions. After mild workup, what distinguishes the products?",
    "MeLi gives a tertiary allylic alcohol, cuprate gives a saturated ketone","Both give a saturated ketone|MeLi gives a saturated ketone, cuprate gives an allylic alcohol|Both give a secondary saturated alcohol",
    "Distinguish the C=O and β electrophilic sites.","Direct attack adds Me to C1 while retaining C2=C3.|Cuprate adds at C3 and the enolate regenerates the ketone.","Aqueous workup protonates the adduct without hydrogenating the alkene.");
  exam("conjugate","case","Count the annulation","A preformed cyclohexanone enolate adds to methyl vinyl ketone. The standard fused Robinson annulation then goes to dehydration. How many carbons, rings and carbonyls are in the product?",
    "10 carbons, two rings, one carbonyl","9 carbons, two rings, one carbonyl|10 carbons, one ring, two carbonyls|10 carbons, two rings, two carbonyls",
    "Separate Michael addition from aldol dehydration.","Michael addition combines six and four carbons into a 1,5-diketone.|Intramolecular aldol closure makes the second ring. Loss of water leaves one conjugated carbonyl.","Stopping at the Michael adduct misses the second ring.");
  exam("amines","basicity","Separate two lone-pair effects","In water, rank piperidine, pyridine, aniline and acetamide from strongest to weakest base.",
    "Piperidine > pyridine > aniline > acetamide","Pyridine > piperidine > aniline > acetamide|Piperidine > aniline > pyridine > acetamide|Acetamide > aniline > pyridine > piperidine",
    "Compare resonance availability and hybridization.","The saturated amine has a localized sp³ pair. Pyridine uses a localized sp² pair.|Aniline delocalizes into a ring and amide nitrogen donates strongly into C=O, making the amide particularly weak.","Pyridine’s basic pair is outside the aromatic sextet.");
  exam("amines","count","Two routes from one amide","Compare Br₂/NaOH with LiAlH₄ then water on PhCH₂CONH₂. Which products form in that order?",
    "Benzylamine then 2-phenylethanamine","2-Phenylethanamine then benzylamine|Aniline then benzylamine|Benzylamine twice",
    "Track the amide carbon through each operation.","Hofmann rearrangement migrates benzyl onto nitrogen. Hydrolysis loses the former carbonyl carbon as CO₂ equivalents.|Hydride reduction retains that carbon as CH₂.","Rearrangement and reduction differ by one skeletal carbon.");
  exam("amines","case","Choose a clean primary amine route","Which route targets 3-phenylpropan-1-amine without competitive overalkylation or carbon-count errors?",
    "PhCH₂CH₂Br, NaCN, then LiAlH₄ and water","PhCH₂CH₂Br, potassium phthalimide, then hydrazine|PhCH₂CH₂CH₂Br, NaCN, then LiAlH₄ and water|PhCH₂CH₂CONH₂, Br₂ and NaOH",
    "Count the nitrile carbon and the carbon lost in rearrangement.","Cyanide displaces bromide at the primary carbon to give PhCH₂CH₂CN.|Reduction converts the nitrile carbon to CH₂NH₂ and retains all three side-chain carbons.","Gabriel synthesis preserves chain length. Hofmann rearrangement shortens it.");
  exam("spectra","hetero","Substitute two heterocycles","At low conversion, compare mild electrophilic bromination of thiophene with electrophilic substitution on pyridine under forcing conditions. Which positions are typically preferred?",
    "Thiophene C2 and pyridine C3","Both C2|Both C3|Thiophene C3 and pyridine C2",
    "Compare σ-complex resonance contributors.","Thiophene α attack gives extensive charge delocalization.|Pyridine C3 attack avoids the especially unfavorable contributor placing positive charge on nitrogen.","A heteroatom can donate into one aromatic system and withdraw from another.");
  exam("spectra","identify","Read the oxidation sequence","A C₉H₁₂O alcohol gives five aromatic H, a 3H doublet, a benzylic CH₂ and a CHOH multiplet. Oxidation gives a 3H singlet and a 2H singlet with a carbonyl IR band near 1715 cm⁻¹. Identify the oxidation product.",
    "PhCH₂COCH₃","PhCOCH₂CH₃|PhCH₂CH₂CHO|PhCH(OH)CH₂CHO",
    "Find the proton lost from the methyl coupling partner.","The methyl doublet places CH₃ beside CHOH in PhCH₂CH(OH)CH₃.|Oxidation removes the methine proton, leaving both carbon groups isolated by C=O.","Propiophenone retains the ethyl quartet and triplet.");
  exam("spectra","case","Construct a para amino ketone","From aniline, choose a sequence to prepare 4-aminoacetophenone. Assume excess Lewis acid for amide complexation and isolation of the major para isomer.",
    "Ac₂O, then CH₃COCl/AlCl₃, aqueous workup, then amide hydrolysis and neutralization","CH₃COCl/AlCl₃ directly, then NaBH₄|Ac₂O, nitration, then Fe/HCl|Ac₂O, CH₃COCl/AlCl₃, then LiAlH₄",
    "Temporarily reduce nitrogen basicity and keep the new ketone.","Protect nitrogen as acetanilide. Ring acylation favors para substitution.|Hydrolyze the amide after workup to restore NH₂ while retaining the aryl ketone.","Strong hydride would reduce the desired carbonyl and alter the amide.");
  function draw(hub,key,title,start,smiles,conditions,target,hint,reason,trap){
    add(hub,key,title,"Draw the major organic product starting from "+start+". "+conditions+". Show connectivity only.",hint,reason.split("|"),trap,{
      kind:"molecule",type:"Draw the product",diagram:"scheme",scheme:{start,smiles,above:conditions,below:"Product"},
      products:[{label:"Product",smiles:target,stereo:false}]});
  }
  draw("diels","ring","Capture the remaining π bond","2,3-dimethylbuta-1,3-diene","C=C(C)C(C)=C","Heat with ethene under pressure for cycloaddition, then epoxidize with mCPBA","CC12CCCCC1(C)O2",
    "Track both internal diene carbons.","The cycloaddition gives 1,2-dimethylcyclohexene.|Oxygen bridges the two methyl-bearing carbons to form the epoxide.","Do not insert oxygen into the six-membered skeleton.");
  draw("aromatic","benzylic","Selective side-chain oxidation","1-tert-butyl-4-ethylbenzene","CCc1ccc(C(C)(C)C)cc1","Hot aqueous KMnO₄, then acidic workup","O=C(O)c1ccc(C(C)(C)C)cc1",
    "Count benzylic hydrogens separately.","Only the ethyl group has a benzylic hydrogen.|Oxidation shortens ethyl to CO₂H and leaves tert-butyl intact.","Terminal methyl hydrogens on tert-butyl are not benzylic.");
  draw("aromatic","cleave","Unmask a phenolic aldehyde","4-methoxystyrene","COc1ccc(C=C)cc1","1. O₃ then Me₂S, selective vinyl cleavage  2. BBr₃ then water. Draw only the aromatic fragment","O=Cc1ccc(O)cc1",
    "Distinguish reductive ozonolysis from oxidative workup.","Vinyl cleavage leaves an aldehyde on the ring.|Demethylation cleaves the methyl–oxygen bond to give 4-hydroxybenzaldehyde.","The aryl oxygen stays attached to the ring.");
  draw("eas","direct","Combine two directing effects","4-methylbenzoic acid","Cc1ccc(C(=O)O)cc1","Mononitration with HNO₃/H₂SO₄, then aqueous workup","Cc1c([N+](=O)[O-])cc(C(=O)O)cc1",
    "Use a charge-separated nitro group, N⁺ with one O⁻.","The methyl directs ortho and CO₂H directs meta to itself.|The two sites coincide and are equivalent, giving 4-methyl-3-nitrobenzoic acid.","Nitro bonds through N, not O.");
  draw("eas","sequence","Change the director after bromination","acetophenone","CC(=O)c1ccccc1","Ring monobromination with Br₂/FeBr₃, then NaBH₄ and aqueous workup","CC(O)c1cccc(Br)c1",
    "Determine substitution before reducing the ketone.","The acetyl group directs ring bromination meta.|Reduction gives 1-(3-bromophenyl)ethanol.","Use the directing effect of the original ketone.");
  draw("nas","diazo","Replace nitrogen and extend the chain","4-methylaniline","Cc1ccc(N)cc1","1. NaNO₂/HCl cold  2. CuCN  3. excess LiAlH₄ then water","Cc1ccc(CN)cc1",
    "Count the carbon delivered by cyanide.","Diazotization and cyanation give 4-methylbenzonitrile.|Reduction produces 4-methylbenzylamine.","Direct replacement by NH₂ would omit one carbon.");
  draw("nas","select","Displace only the activated halide","1-chloro-2-fluoro-4-nitrobenzene","Clc1c(F)cc([N+](=O)[O-])cc1","1. NaOMe in methanol, addition–elimination  2. Fe/HCl then base","COc1c(F)cc(N)cc1",
    "Locate each leaving group relative to nitro.","Only the chloride has para nitro activation. Methoxide replaces chloride.|Reduction then converts nitro to amino and leaves fluorine intact.","The usual fluoride rate advantage does not overcome missing resonance activation.");
  draw("enolate","synthesis","Build a cyclic methyl ketone","ethyl acetoacetate","CC(=O)CC(=O)OCC","1. NaOEt and 1,4-dibromobutane  2. NaOEt, intramolecular closure  3. hydrolysis, acid and heat","CC(=O)C1CCCC1",
    "The original methylene joins both ends of the tether.","Two substitutions form a five-membered ring including the α carbon.|Hydrolyze and decarboxylate the β-keto acid to give acetylcyclopentane.","The acetyl carbonyl is outside the ring.");
  draw("amines","hofmann","Exhaust a tertiary amine","N,N-dimethylbutan-2-amine","CCC(C)N(C)C","Excess MeI, then Ag₂O/H₂O and heat. Draw the major alkene only","C=CCC",
    "Compare the accessible β hydrogens.","Methylation makes a quaternary ammonium salt.|Elimination preferentially removes a terminal β hydrogen, giving but-1-ene.","The ordinary Zaitsev alkene need not dominate Hofmann elimination.");
  draw("spectra","furan","Extend a heteroaryl aldehyde","furan-2-carbaldehyde","O=Cc1ccco1","1. Ph₃P=CH₂  2. selective hydroboration of the new vinyl group with 9-BBN  3. H₂O₂/NaOH","OCCc1ccco1",
    "Track the new terminal carbon.","Methylenation gives 2-vinylfuran.|Anti-Markovnikov hydration gives 2-(furan-2-yl)ethanol.","Avoid adding across the aromatic ring.");

  // Graph coordinates use the shared 800 × 360 arrow editor. Condensed groups
  // represent spectators within a substrate, not separate scoring targets.
  function frame(title,instruction,smiles,atoms,bonds,moves){
    return {title,instruction,product:{label:title+" · resulting structure",smiles,stereo:false},
      graph:{atoms:atoms.map(([id,label,x,y,lp=0])=>({id,label,x,y,lp})),
      bonds:bonds.map(([id,a,b,order=1])=>({id,a,b,order}))},
      expected:moves.map(([from,to])=>({from,to,bend:1,electrons:2}))};
  }
  function path(hub,key,title,prompt,hint,trap,...steps){
    add(hub,key,title,prompt,hint,steps.map(s=>s.reason),trap,{kind:"pathway",type:"Multi-step mechanisms",minutes:14,path:steps});
  }
  const explain=(reason,f)=>({...f,reason});
  function attack(left,right,nu,target,reason){
    return explain(reason,frame("Addition","Show the bond changes at the carbonyl. Draw the complete organic adduct before workup.",target,
      [["n",nu,120,170,1],["c","C",398,170],["o","O",398,45,2],["l",left,280,295],["r",right,550,295]],
      [["co","c","o",2],["cl","c","l"],["cr","c","r"]],[["n","c"],["co","o"]]));
  }
  function proton(group,target){
    return explain("The alkoxide accepts H from water. Return the O–H pair of water to its oxygen.",frame("Aqueous workup","Draw proton transfer from water and the neutral organic product.",target,
      [["r",group,200,190],["o","O⁻",395,190,3],["h","H",555,190],["w","OH",700,190,2]],
      [["ro","r","o"],["hw","h","w"]],[["o","h"],["hw","w"]]));
  }
  function collapse(left,nu,leaving,target){
    return explain("Restore C=O from O⁻ and displace "+leaving+" with its bonding pair.",frame("Elimination","Collapse the intermediate in the productive direction. Draw the acyl product only.",target,
      [["o","O⁻",400,47,3],["c","C",400,180],["n",nu,195,180],["l",leaving,610,180],["r",left,400,304]],
      [["co","c","o"],["cn","c","n"],["cl","c","l"],["cr","c","r"]],[["o","co"],["cl","l"]]));
  }
  window.CampusFrames={attack,proton,collapse};
  path("diels","allyl","Trap a delocalized cation","Add HBr to buta-1,3-diene by the ionic 1,4 pathway. Use the indicated resonance contributors. Number from the left.",
    "Start by protonating C1. Combine π migration and capture in the second frame.","Resonance changes electrons, not the carbon skeleton.",
    explain("Protonate C1 using the first π pair. H–Br cleavage supplies bromide and leaves the secondary allylic cation at C2.",
      frame("Protonation","Protonate C1. Draw the contributor with charge on C2.","C[CH+]C=C",
       [["a","CH₂",115,245],["b","CH",300,245],["c","CH",490,245],["d","CH₂",665,245],["h","H",165,75],["x","Br",330,75,3]],
       [["ab","a","b",2],["bc","b","c"],["cd","c","d",2],["hx","h","x"]],[["ab","h"],["hx","x"]])),
    explain("Move the C3=C4 pair toward C2 while bromide attacks C4. The alkene is now internal.",
      frame("Remote capture","Show 1,4 capture using this contributor, including the π shift.","CC=CCBr",
       [["a","CH₃",110,235],["b","CH⁺",295,235],["c","CH",485,235],["d","CH₂",670,235],["x","Br⁻",625,60,4]],
       [["ab","a","b"],["bc","b","c"],["cd","c","d",2]],[["cd","bc"],["x","d"]])));
  path("carbonyl","cyanide","Addition to an aromatic aldehyde","Trace cyanide addition to benzaldehyde followed by a water proton-transfer step. Ph means phenyl.",
    "Identify the carbon end of cyanide.","Keep the carbon of the nitrile in the structure.",
    attack("Ph","H","N≡C⁻","N#CC([O-])c1ccccc1","The carbon of cyanide attacks benzaldehyde and the π pair goes to O."),
    proton("PhCH(CN)","N#CC(O)c1ccccc1"));
  path("carbonyl","acetylide","Construct a propargylic alcohol","React butan-2-one with sodium acetylide HC≡CNa, then water. Use the free acetylide representation.",
    "A lone pair and a triple bond occupy different orbitals.","The alkyne π bonds remain intact.",
    attack("Me","Et","HC≡C⁻","C#CC(C)([O-])CC","The terminal carbanion attacks carbonyl carbon. Move the carbonyl π pair to oxygen."),
    proton("Me(Et)C(C≡CH)","C#CC(C)(O)CC"));
  path("acyl","ester","Make an aromatic ester","Follow addition–elimination of ethoxide at benzoyl chloride, PhCOCl. Draw every atom of the organic intermediate including the leaving group.",
    "Add before eliminating. Compare the leaving groups.","Do not eject chloride during the specified addition frame.",
    attack("Ph","Cl","EtO⁻","CCOC([O-])(Cl)c1ccccc1","Ethoxide adds, displacing the carbonyl π pair to oxygen and leaving Cl attached."),
    collapse("Ph","EtO","Cl","CCOC(=O)c1ccccc1"));
  path("acyl","ammonia","Convert an acid chloride to an amide","Show propanoyl chloride plus excess ammonia through a zwitterion, collapse to the protonated amide, then neutralization. Draw N explicitly with its charge.",
    "Count nitrogen bonds after each elementary step.","Do not neutralize tetravalent nitrogen until a proton is removed.",
    attack("Et","Cl","NH₃","CCC([O-])(Cl)[NH3+]","Attack by NH₃ forms a fourth N bond. The carbonyl oxygen becomes anionic."),
    collapse("Et","H₃N⁺","Cl","CCC(=O)[NH3+]"),
    explain("Another ammonia removes a proton. The N–H pair returns to the amide N, giving propanamide.",
     frame("Neutralization","Use a second ammonia to remove the explicit H. Draw only the neutral amide.","CCC(N)=O",
      [["r","EtCO",135,190],["n","NH₂⁺",320,190],["h","H",485,190],["b","NH₃",665,190,1]],
      [["rn","r","n"],["nh","n","h"]],[["b","h"],["nh","n"]])));
  function baseStep(base){
    return explain("Base removes the α hydrogen. The C–H pair forms C=C while the C=O pair shifts to oxygen.",
      frame("Enolate formation","Draw deprotonation of acetone. Use the oxygen-centered contributor in your structure.","C=C(C)[O-]",
       [["b",base,85,200,1],["h","H",235,200],["a","CH₂",365,200],["c","C",530,200],["o","O",530,54,2],["r","Me",688,200]],
       [["ha","h","a"],["ac","a","c"],["co","c","o",2],["cr","c","r"]],[["b","h"],["ha","ac"],["co","o"]]));
  }
  path("enolate","allylate","Allylate a ketone","Generate the acetone enolate with LDA (shown as its amide anion), then C-alkylate with allyl bromide by direct SN2 displacement.",
    "Account for the oxygen lone pair when reacting from an oxygen-centered drawing.","Preserve the preexisting allyl double bond.",
    baseStep("iPr₂N⁻"),
    explain("Reform C=O, send the enolate π pair to the bromomethyl carbon and release Br⁻ to form hex-5-en-2-one.",
      frame("Allylic substitution","Alkylate at carbon. Show all bond changes from this enolate contributor.","CC(=O)CCC=C",
       [["o","O⁻",190,55,3],["c","C",190,210],["r","Me",60,280],["a","CH₂",337,210],["e","CH₂",540,210],["x","Br",705,210,3],["v","CH=CH₂",540,68]],
       [["oc","o","c"],["cr","c","r"],["ca","c","a",2],["ex","e","x"],["ev","e","v"]],[["o","oc"],["ca","e"],["ex","x"]])));
  path("conjugate","aldol","Directed crossed aldol","Preform the acetone enolate with LDA, add propanal and quench with water. Stop before elimination.",
    "Acetone supplies the nucleophile. Et means ethyl.","Propanal is the acceptor even though it also has α hydrogens.",
    baseStep("iPr₂N⁻"),
    explain("Restore the donor ketone, connect its α carbon to propanal and move the acceptor π pair to O.",
      frame("Carbon–carbon coupling","Draw addition to propanal and the organic intermediate before protonation.","CC(=O)CC([O-])CC",
       [["o","O⁻",190,55,3],["c","C",190,190],["r","Me",65,280],["a","CH₂",330,190],["b","C",510,190],["e","Et",655,270],["h","H",460,310],["x","O",510,55,2]],
       [["oc","o","c"],["cr","c","r"],["ca","c","a",2],["bx","b","x",2],["be","b","e"],["bh","b","h"]],[["o","oc"],["ca","b"],["bx","x"]])),
    proton("MeCOCH₂CH(Et)","CC(=O)CC(O)CC"));
  path("conjugate","michael","Michael addition to a vinyl ketone","Show conjugate addition of the dimethyl malonate anion to methyl vinyl ketone, then carbon protonation by methanol. E stands for CO₂Me. Expand both E groups in the drawing.",
    "Follow the conjugated π system all the way to oxygen.","O-protonation would give the enol, not the requested ketone.",
    explain("The malonate anion attacks the terminal β carbon. Shift C=C toward the carbonyl and C=O onto oxygen.",
      frame("Conjugate attack","Use the oxygen-centered enolate contributor for the first adduct.","COC(=O)C(CC=C(C)[O-])C(=O)OC",
       [["n","E₂CH⁻",105,210,1],["b","CH₂",285,210],["a","CH",425,210],["c","C",565,210],["o","O",565,60,2],["r","Me",710,210]],
       [["ba","b","a",2],["ac","a","c"],["co","c","o",2],["cr","c","r"]],[["n","b"],["ba","ac"],["co","o"]])),
    explain("Restore C=O and use the enolate π pair to take H at carbon. Return the O–H pair to methanol oxygen.",
      frame("Carbon protonation","Protonate at carbon in one elementary step. Draw the neutral keto product.","COC(=O)C(CCC(C)=O)C(=O)OC",
       [["r","E₂CHCH₂",155,220],["a","CH",350,220],["c","C",540,220],["o","O⁻",540,60,3],["m","Me",695,220],["h","H",330,63],["b","MeO",145,63,2]],
       [["ra","r","a"],["ac","a","c",2],["co","c","o"],["cm","c","m"],["bh","b","h"]],[["o","co"],["ac","h"],["bh","b"]])));
  path("amines","imine","Reduce an isolated imine","Start with PhCH=NMe. Protonate with acetic acid, then transfer hydride from cyanoborohydride. Draw only the organic nitrogen compound in each step.",
    "Distinguish the basic atom from the electrophilic carbon.","Hydride comes from a B–H bond, not a hydrogen lone pair.",
    explain("Nitrogen accepts H while the O–H bond breaks toward acetate oxygen, giving PhCH=NH⁺Me.",
      frame("Acid activation","Show protonation at nitrogen and draw the resulting ion.","C[NH+]=Cc1ccccc1",
       [["p","Ph",75,215],["c","CH",225,215],["n","N",385,215,1],["m","Me",385,72],["h","H",525,215],["a","OAc",690,215,2]],
       [["pc","p","c"],["cn","c","n",2],["nm","n","m"],["ha","h","a"]],[["n","h"],["ha","a"]])),
    explain("Deliver the B–H pair to carbon and move the C=N pair to nitrogen. N-methylbenzylamine results.",
      frame("Hydride transfer","Use the explicit B–H bond. Draw the neutral amine.","CNCc1ccccc1",
       [["b","NCBH₂⁻",120,218],["h","H",270,218],["c","CH",460,218],["n","NH⁺",460,74],["m","Me",620,74],["p","Ph",620,260]],
       [["bh","b","h"],["cn","c","n",2],["nm","n","m"],["cp","c","p"]],[["bh","c"],["cn","n"]])));
  path("spectra","double","Explain the missing carbonyl","Methyl benzoate plus excess MeMgBr gives an alcohol with five aromatic H and a six-proton singlet. Reconstruct the four steps. Use formal Me⁻ equivalents and omit magnesium salts.",
    "Identify the leaving group of the first tetrahedral adduct.","A ketone appears during the reaction but cannot survive excess reagent.",
    attack("Ph","OMe","Me⁻","COC(C)([O-])c1ccccc1","A methyl equivalent adds to ester carbonyl carbon, displacing the π pair onto oxygen."),
    collapse("Ph","Me","OMe","CC(=O)c1ccccc1"),
    attack("Ph","Me","Me⁻","CC(C)([O-])c1ccccc1","Another methyl equivalent attacks acetophenone. The two methyl groups now share the same carbon."),
    proton("PhC(Me)₂","CC(C)(O)c1ccccc1"));
})();
