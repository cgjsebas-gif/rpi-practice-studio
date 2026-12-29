(()=>{
  const {add,choice}=StudioExerciseBank("round4");
  const {attack,collapse,proton}=CampusFrames;
  let hub;
  function draw(name,start,reagent,result,hint,reason,trap){
    const products=result.split("|").map((smiles,i)=>({label:"Product "+"AB"[i],smiles,stereo:false}));
    const two=products.length===2;
    const prompt=`Starting material — ${name}. ${reagent}. Draw ${two?"A after the first stage and B after the second":"the specified organic product"}. Show connectivity only and omit salts and byproducts.`;
    add(hub,(two?"Two stages":"Product")+" · "+name+" · "+reagent,prompt,hint,reason,trap,
      {kind:"molecule",type:two?"Draw both stages":"Draw the product",diagram:"scheme",scheme:{start:name,smiles:start,above:reagent,below:two?"A → B":"Product"},products});
  }
  function path(title,prompt,hint,trap,...path){
    add(hub,title,prompt+" Show each electron-pair movement and draw the organic structure at every step. Omit counterions. Each dot pair marks a representative lone pair, not a full Lewis count.",hint,path.map(s=>s.reason).join("|"),trap,{kind:"pathway",type:"Multi-step mechanisms",path});
  }
  const nitro="[N+](=O)[O-]";

 // Four aryl tracers remain attached through each transformation.
 const tracers=[["4-methyl","Cc1ccc(*)cc1"],["3-ethyl","CCc1cc(*)ccc1"],["4-chloro","Clc1ccc(*)cc1"],["3-fluoro","Fc1cc(*)ccc1"]];
 function series(template,substrate,conditions,products,hint,logic,trap){
   for(const [label,pattern] of tracers){
     const attach=fragment=>fragment==="[H]"?pattern.replace("(*)",""):pattern.replace("*",fragment);
     draw(template+" (Ar = "+label+"phenyl)",attach(substrate),conditions,products.split("|").map(attach).join("|"),hint,logic,trap);
   }
 }
 hub="diels";
 const diene="Ar–CH=CH–CH=CH₂",vinyl="C=CC=C";
 series(diene,vinyl,"Give the HBr 1,2-adduct for protonation at terminal CH₂, no peroxides","C=CC(Br)C","Number from CH₂.","Protonation turns C1 into CH₃ and leaves an allylic cation.|Trap at C2 with bromide. The Ar-side alkene survives.","The benzylic terminus is C4.");
 series(diene,vinyl,"Give the HBr 1,4-adduct for protonation at terminal CH₂, no peroxides","C(Br)C=CC","Delocalize the allylic cation.","Add H to the terminal methylene and shift the other π bond toward the cation.|Capture the benzylic site with Br⁻, leaving the middle double bond.","The original inner single bond becomes double.");
 series(diene,vinyl,"Diels–Alder with dimethyl acetylenedicarboxylate, before oxidation","C2C=CCC(C(=O)OC)=C2C(=O)OC","Count the alkyne π bonds.","Close the diene ends onto the two equivalent alkyne carbons. Place a double bond between the internal diene atoms.|Retain one alkyne π bond as a second alkene and keep both ester groups.","The immediate product is not aromatic.");
 series(diene,vinyl,"1) Diels–Alder with ethene under pressure. 2) Exhaustive alkene cleavage with O₃ then Me₂S","C2C=CCCC2|C(CCCC=O)C=O","Mark the original internal diene carbons.","Connect the ends via two CH₂ groups and move the π bond to the middle.|Split that bond into two aldehydes. From the Ar-bearing carbon one arm has one carbon and the other four.","Opening a single ring gives one molecule.");
 series(diene,vinyl,"Add SO₂ by cheletropic cycloaddition to give the cyclic sulfone","C2C=CCS2(=O)=O","One sulfur joins both ends.","Bring the diene into s-cis geometry and join both termini to sulfur.|Retain both S=O bonds and place C=C between the two middle carbons.","Sulfur contributes one ring atom.");
 hub="aromatic";
 series("2-arylfuran","c2ccco2","Saturate only the five-membered ring with two equivalents of H₂ under selective catalytic conditions","C2CCCO2","Trace oxygen first.","Two π bonds in furan consume four H atoms.|Keep the C–O bonds and the aromatic Ar group unchanged to give a substituted tetrahydrofuran.","Do not open the ether.");
 series("2-arylthiophene","c2cccs2","Raney Ni reductive desulfurization with complete saturation of the side chain and Ar unchanged","CCCC","Count four heterocycle carbons.","Break both C–S bonds and replace them with C–H.|Reduce both remaining C=C units, giving an unbranched butyl group.","Sulfur leaves without a carbon.");
 series("4-arylpyridine","c2ccncc2","Oxidize only the pyridine nitrogen with a peracid. Show formal charges","c2cc[n+]([O-])cc2","Use the in-plane lone pair.","Donate the nitrogen lone pair to electrophilic oxygen and cleave the peroxide bond.|Deprotonate to obtain N⁺–O⁻ with the aromatic sextet intact.","A neutral N=O would exceed nitrogen’s octet.");
 series("2-arylpyrrole","c2ccc[nH]2","Deprotonate N–H with NaH then methylate at N with MeI","c2cccn2C","Track the pyrrolic proton.","Hydride removes H as hydrogen gas, leaving pyrrolide.|Attack methyl iodide at carbon through N and release iodide. One N pair remains in the sextet.","Replace the N proton rather than adding a fourth substituent.");
 series("Ar–C≡C–CO₂Me","C#CC(=O)OC","Diels–Alder with unsubstituted 1,3-butadiene followed by oxidative aromatization of the new six-membered ring","c2ccccc2C(=O)OC","Keep the alkyne carbons adjacent.","Cycloaddition makes a 1,4-cyclohexadiene with adjacent Ar and ester substituents.|Formal loss of H₂ and π reorganization produce a second aromatic sextet.","The ester stays outside the ring.");
 hub="eas";
 for(const [label,x] of [["methyl","C"],["ethyl","CC"],["fluoro","F"],["chloro","Cl"]]){
   const ar="c1ccc("+x+")cc1",acid="C(=O)Cl";
   for(const [chain,bridge] of [["CC","CC"],["CCC","CCC"]]){
     const name=(chain.length===2?"3-(4-"+label+"phenyl)propanoyl":"4-(4-"+label+"phenyl)butanoyl")+" chloride";
     draw(name,"O=C(Cl)"+chain+ar,"Intramolecular Friedel–Crafts acylation with AlCl₃ then aqueous workup. Assume successful ortho closure","O=C2"+bridge+"c1ccc("+x+")cc12","Count both fused carbons.","AlCl₃ activates the acid chloride toward attack at the tether’s ortho position.|Close a "+(chain.length+3)+"-membered ring, lose H⁺ and free the ketone on workup.","The original para group remains para to the tether attachment.");
   }
   const benz="O=C"+ar;
   for(const [e,g] of [["bromination with Br₂/FeBr₃","Br"],["nitration with mixed acid",nitro]]){
     draw("4-"+label+"benzaldehyde",benz,"Predict the ring monosubstitution product of "+e,"O=Cc1cc("+g+")c("+x+")cc1","Find the position favored by both groups.","CHO withdraws by resonance and directs meta. The para substituent directs ortho/para.|C3 and C5 satisfy both preferences and are symmetry equivalent. Replace one H there.","Halogens still direct ortho/para despite deactivation.");
   }
   draw("4-"+label+"anisole","CO"+ar,"Monoiodinate by aromatic electrophilic substitution with ICl","COc1c(I)cc("+x+")cc1","Prioritize resonance donation.","OMe donates a lone pair into the ring. Its para position is occupied.|The equivalent ortho positions stabilize the σ complex. Install iodine at one and remove H⁺.","Iodine is the electrophilic end of ICl.");
 }
 hub="nas";
 for(const [reagent,group] of [["KI","I"],["CuBr","Br"],["CuCl","Cl"],["H₃PO₂",""]]){
   series("Ar–NH₂","N","Form the diazonium salt with NaNO₂/HCl at 0–5 °C then use "+reagent,group||"[H]","Mark the amino carbon.","Nitrosation followed by dehydration gives Ar–N₂⁺.|Loss of N₂ during "+(group?"halide substitution installs "+group:"reductive deamination restores a C–H bond")+" at that site.","Keep the other ring substituent fixed.");
 }
 for(const [nu,g] of [["methoxide","OC"],["tert-butylamine","NC(C)(C)C"],["morpholine","N2CCOCC2"],["thiophenolate","Sc2ccccc2"]]){
   draw("3-chloro-4-fluorobenzonitrile","N#Cc1cc(Cl)c(F)cc1","Perform one activated aromatic substitution with excess "+nu+" then neutral workup","N#Cc1cc(Cl)c("+g+")cc1","Compare resonance stabilization by CN.","Only the fluorinated carbon is para to the nitrile. Add the nucleophile there to delocalize negative charge toward CN.|Restore aromaticity by eliminating fluoride and neutralize the product.","The chlorine is meta to the nitrile.");
 }


 hub="carbonyl";
 for(const [name,g,r] of [["propanal","Et","CC"],["pentanal","n-Bu","CCCC"],["cyclohexanecarbaldehyde","c-Hex","C1CCCCC1"],["2,2-dimethylpropanal","t-Bu","CC(C)(C)"]]){
   for(const [nu,frag,tag] of [["Et⁻","CC","Et"],["HC≡C⁻","C#C","HC≡C"]]){
     path(name+" · "+tag,"Treat "+name+" with "+(tag==="Et"?"ethylmagnesium bromide":"sodium acetylide")+" then water. Use "+nu+" as the carbon donor. "+g+" denotes the aldehyde side chain. Ignore stereochemistry.","Trace the aldehyde H.","Add two carbons without losing the original hydrogen.",
       attack(g,"H",nu,frag+"C([O-])"+r,"Form a C–C bond from the donor pair. Shift the C=O π electrons to O to make a secondary alkoxide."),
       proton(tag+"–CH("+g+")",frag+"C(O)"+r));
   }
   draw(name,r+"C=O","1) NH₂OH, mild acid. 2) Dehydrate the aldoxime with acetic anhydride",r+"C=NO|"+r+"C#N","Track the hydroxylamine N.","N adds to C=O. Proton transfers and water loss give RCH=NOH.|Activate OH and eliminate with the carbon-bound H to form C≡N.","Dehydration does not shorten the skeleton.");
   draw(name,r+"C=O","1) Ethylene glycol, catalytic acid, remove water. 2) Expose to NaBH₄ then neutral workup",r+"C1OCCO1|"+r+"C1OCCO1","A product may persist unchanged.","One OH adds to protonated carbonyl, then water loss and ring closure give a five-membered acetal.|No electrophilic C=O remains. Redraw the same acetal after the neutral treatment.","Neutral workup does not hydrolyze an acetal.");
   draw(name,r+"C=O","Olefinate with Ph₃P=CHCO₂Et",r+"C=CC(=O)OCC","Distinguish the two carbonyls.","Join aldehyde carbon to ylide carbon via an oxaphosphetane.|Fragment to triphenylphosphine oxide and RCH=CHCO₂Et.","Retain the ester on the ylide fragment.");
 }
 hub="acyl";
 for(const [name,g,r] of [["butanoyl","n-Pr","CCC"],["cyclohexanecarbonyl","c-Hex","C1CCCCC1"],["phenylacetyl","Bn","c1ccccc1C"],["pentanoyl","n-Bu","CCCC"]]){
   for(const [nu,z] of [["EtO","OCC"],["MeO","OC"]]){
     const a=attack(g,"Cl",nu+"⁻",r+"C(Cl)([O-])"+z,"Donate an alkoxide pair to the acyl carbon and move the π pair onto oxygen. Keep chloride attached.");
     const b=collapse(g,nu,"Cl",r+"C(=O)"+z);
     for(const step of [a,b]){
       step.graph.atoms.find(x=>x.label==="Cl").lp=3;
       step.graph.atoms.find(x=>x.id==="n").lp=step===a?3:2;
     }
     path(name+" chloride · "+nu,"Substitute chloride on "+name+" chloride with "+(nu==="EtO"?"ethoxide":"methoxide")+". "+g+" is the group attached to C=O.","Start on the alkoxide oxygen.","Chloride leaves only when the carbonyl reforms.",a,b);
   }
   draw(name+" chloride",r+"C(=O)Cl","1) Excess NH₃. 2) LiAlH₄ then water",r+"C(=O)N|"+r+"CN","Reduce the isolated amide.","NH₃ adds, chloride leaves and a second ammonia deprotonates the amide.|Hydride addition, oxygen removal and imine reduction give RCH₂NH₂.","Retain the acyl carbon.");
   draw(name+" chloride",r+"C(=O)Cl","1) Excess MeOH and pyridine. 2) Excess vinylmagnesium bromide then water",r+"C(=O)OC|"+r+"C(O)(C=C)C=C","Count two vinyl transfers.","Substitute OMe for chloride and trap HCl with base.|First vinyl addition expels methoxide. A second attacks the ketone and workup gives a tertiary alcohol.","Each vinyl contributes two carbons.");
   draw(name+" chloride",r+"C(=O)Cl","1) Rosenmund reduction. 2) NaBH₄ in methanol then water",r+"C=O|"+r+"CO","Use the poisoned catalyst first.","Selective hydrogenolysis replaces Cl with H to give the aldehyde.|Hydride adds and protonation gives a primary alcohol.","Only the second treatment reduces the aldehyde.");
 }
 hub="enolate";
 series("Ar–COCH₃","C(=O)C","1) One equivalent Br₂ in acetic acid, α substitution only. 2) NaN₃ in DMF, direct displacement. Show the azide with two N=N bonds","C(=O)CBr|C(=O)CN=[N+]=[N-]","Identify the enolizable side.","Enol formation then bromine capture gives CH₂Br next to the ketone.|Azide displaces bromide by SN2. The middle nitrogen is positive and the distal nitrogen negative.","Attach azide through an end N.");
 series("Ar–COCH₃","C(=O)C","1) LDA then allyl bromide, mono C-alkylation. 2) Hydroborate only C=C with 9-BBN then oxidize with basic peroxide","C(=O)CCC=C|C(=O)CCCCO","Mark the allylic CH₂ bearing Br.","The α carbon attacks CH₂Br. The original methyl carbon plus allyl give four carbons beyond C=O.|Boron adds at the terminal carbon and oxidation replaces B with OH.","Keep the ketone as specified.");
 series("Ar–COCH₃","C(=O)C","1) Excess I₂/NaOH then acidify, draw the aromatic product. 2) Esterify with EtOH and catalytic acid","C(=O)O|C(=O)OCC","Recognize a methyl ketone.","Exhaustive α iodination allows hydroxide addition and displacement of CI₃⁻. Acidification gives ArCO₂H.|Acid-catalyzed alcohol addition and water loss give the ethyl ester.","The methyl carbon leaves in iodoform.");
 for(const [core,s] of [["diethyl methylmalonate","CCOC(=O)C(C)(*)C(=O)OCC"],["ethyl 2-methyl-3-oxobutanoate","CC(=O)C(C)(*)C(=O)OCC"]]){
   for(const [name,r] of tracers){
     // Connect the benzylic CH₂ at the marked ring position.
     const adduct=r.replace("*",core.startsWith("di")?"CC(C)(C(=O)OCC)C(=O)OCC":"CC(C)(C(C)=O)C(=O)OCC");
     const product=core.startsWith("di")?"C(C)C(=O)O":"C(C)C(C)=O";
     draw(core,s.replace("(*)",""),"1) NaOEt then "+name+"benzyl bromide, C-alkylation. 2) Aqueous acid and heat through decarboxylation",adduct+"|"+r.replace("*","C"+product),"Remove the proton between carbonyls.","The stabilized anion displaces bromide at benzylic CH₂, retaining methyl.|Hydrolyze the ester groups. Lose CO₂ and protonate the central carbon to leave "+(core.startsWith("di")?"a substituted acid.":"a methyl ketone."),"Do not remove the benzyl spacer.");
   }
 }
 hub="conjugate";
 const enone="Ar–CO–CH=CH₂";
 series(enone,"C(=O)C=C","1) Et₂CuLi then aqueous quench. 2) NaBH₄ and water","C(=O)CCCC|C(O)CCCC","Start with soft transfer.","Deliver Et at β and protonate the enolate to give four saturated carbons beyond C=O.|Reduce C=O to CHOH.","Only one ethyl transfers from cuprate.");
 series(enone,"C(=O)C=C","Use EtLi for direct 1,2 addition then water","C(O)(CC)C=C","Attack the carbonyl carbon.","Bond ethyl to C=O carbon and push the π electrons onto O.|Protonate to give an allylic tertiary alcohol.","Leave the terminal alkene intact.");
 series(enone,"C(=O)C=C","Conjugate addition of diethyl malonate under NaOEt catalysis, one addition and neutral workup","C(=O)CCC(C(=O)OCC)C(=O)OCC","Locate both acidic hydrogens on the donor.","Ethoxide generates the resonance-stabilized malonate nucleophile.|Bond its middle carbon to terminal β, then protonate and tautomerize to the saturated ketone.","Keep both esters without heating or hydrolysis.");
 series(enone,"C(=O)C=C","Perform aza-Michael addition of piperidine, isolate the neutral adduct","C(=O)CCN2CCCCC2","Identify the nucleophilic nitrogen.","N attacks terminal β, giving an ammonium enolate.|Proton transfer restores the ketone and leaves a tertiary amine.","No water elimination is required.");
 series("Ar–CHO","C=O","1) Add preformed acetone enolate and quench cold before dehydration. 2) Warm with dilute base for one condensation","C(O)CC(C)=O|C=CC(C)=O","Use the aldehyde as acceptor.","Acetone α carbon adds to CHO and protonation gives ArCH(OH)CH₂COCH₃.|Deprotonate α and eliminate hydroxide to conjugate the alkene and ketone.","The acetone carbonyl survives.");
 hub="amines";
 series("Ar–CH₂CONH₂","CC(=O)N","Hofmann rearrangement with alkaline hypobromite then aqueous hydrolysis and free-base isolation","CN","Follow migration to N.","N-bromination and deprotonation allow benzyl migration to form an isocyanate.|Hydrolysis and CO₂ loss leave benzylamine.","Only the amide carbonyl carbon disappears.");
 series("Ar–CH₂CONH₂","CC(=O)N","Reduce with LiAlH₄ then water","CCN","Count carbons before reduction.","Hydride addition and oxygen removal form an imine equivalent.|Further reduction and workup give ArCH₂CH₂NH₂.","This reduction retains both side-chain carbons.");
 series("Ar–CHO","C=O","1) Condense with cyclopropylamine under water removal. 2) Reduce the isolated imine with NaBH₄ then water","C=NC2CC2|CNC2CC2","Track both N substituents.","Carbinolamine dehydration gives ArCH=N–cyclopropyl.|Add hydride at imine carbon and protonate N for the secondary amine.","The ring stays bonded directly to nitrogen.");
 series("Ar–CH₂Br","CBr","1) Displace with excess pyrrolidine, isolate neutral product. 2) Quaternize with MeI and draw only the cation","CN2CCCC2|C[N+]2(C)CCCC2","Count the two ring bonds on nitrogen.","Benzyl substitution followed by deprotonation gives tertiary N.|A second SN2 adds Me and creates four N bonds with a positive charge.","The ammonium ion has no N–H to remove.");
 series("Ar–NH₂","N","1) Acetylate once with acetic anhydride. 2) Reduce with LiAlH₄ then water","NC(C)=O|NCC","Differentiate acylation and alkylation.","N attacks anhydride, acetate leaves and proton transfer gives ArNHCOCH₃.|Reduction replaces the amide carbonyl with methylene, producing N-ethylaniline.","The acetyl methyl survives.");


 hub="spectra";
 for(const [tag,mass,profile] of [["F",19,"one ¹⁹F environment"],["Cl",35,"M and M+2 in about a 3:1 ratio"],["Br",79,"M and M+2 in about a 1:1 ratio"],["Me",15,"an extra 3H aryl methyl singlet"]]){
   const options=["CO₂Me","OCOCH₃","CH₂CO₂H","COCH₂OH"];
   for(const [i,clue,first,second,trap] of [
     [0,"3H singlet near 3.9 ppm and a carbonyl at 166 ppm","The ester shift excludes the ketone. A methoxy singlet identifies OCH₃","Connect the ester carbonyl directly to the ring","An acetate methyl appears much farther upfield."],
     [1,"3H singlet near 2.3 ppm from an acetyl group and IR near 1760 cm⁻¹","A high ester frequency fits an aryl acetate. The singlet is COCH₃","Connect the ring through oxygen to the acetyl group","An aromatic methyl ester would have a methoxy resonance."],
     [2,"very broad IR absorption spanning 2500–3300 cm⁻¹ and 2H singlet near 3.6 ppm","The broad acid OH requires CO₂H. The isolated CH₂ is benzylic","Place CH₂ between the ring and CO₂H","An alcohol OH does not usually span this entire range."],
     [3,"a carbonyl carbon near 196 ppm and a 2H singlet near 4.8 ppm with exchangeable OH","The carbonyl shift requires a ketone. Deshielded CH₂ is bonded to oxygen","Place CH₂OH next to the aryl ketone","Esters resonate well below 196 ppm on the carbon shift scale."]
   ]){
     choice(hub,tag+" series · spectrum "+(i+1),"An unknown para-disubstituted benzene has nominal molecular ion m/z "+(135+mass)+" and "+profile+". The known substituent is "+tag+". Additional observations include "+clue+". Identify it, reading outward from the ring.",[options[i],...options.filter((_,j)=>i!==j)].join("|"),"Compare carbonyl class and proton integration.","Subtract "+mass+" for "+tag+" and 76 for C₆H₄. All options are C₂H₃O₂ (59).|"+first+". "+second+".",trap);
   }
   choice(hub,tag+" series · fragmentation","The para-"+tag+" derivative of acetophenone loses a methyl radical specifically from COCH₃ under electron ionization. Find the nominal m/z of the resulting singly charged acylium ion using the lightest abundant isotopes.",[104+mass,119+mass,76+mass,105].join("|"),"Keep the ring substituent.","The substituted ring contributes 76 + "+mass+" mass units.|Retain CO (28) and remove CH₃ (15) from the parent.","105 corresponds to unsubstituted benzoyl.");
 }
})();

