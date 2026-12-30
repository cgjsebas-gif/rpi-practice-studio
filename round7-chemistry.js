
(()=>{
 const {add}=RoundSeven;
 let h,tail,serial=0;
 function choice(title,p,hint,why,right,a,b,c,trap){
   const values=[a,b,c],pos=(serial*7+Math.floor(serial/4)*3+1)%4;
   serial++;
   values.splice(pos,0,right);
   const options=values.map((v,i)=>({value:"ABCD"[i],label:"ABCD"[i]+". "+v}));
   add(h,title,p+tail,hint,[why,"This gives "+right+"."],trap,{tool:"chemistry",kind:"choice",type:"Concepts and analysis",answer:["ABCD"[pos]],options});
 }
 function draw(title,p,smiles,hint,why,result,trap){
   add(h,title,p+" Draw the requested organic structure. Ignore stereochemistry."+tail,hint,[hint,why],trap,
    {tool:"chemistry",kind:"molecule",type:"Product drawing",diagram:"scheme",scheme:{start:"Starting structure",smiles,above:title,below:"Connectivity only"},products:[{smiles:result,label:"Product",stereo:false}]});
 }
 function route(title,start,smiles,hint,trap,...rows){
   const path=rows.map(([title,product,reason])=>({title,instruction:title+". Draw the neutral organic product.",productOnly:true,product:{smiles:product,label:title,stereo:false},reason}));
   add(h,title,`Start from ${start}. ${rows.map(r=>r[0]).join(" → ")}. Draw both stages in sequence, ignoring stereochemistry and byproducts.`+tail,hint,path.map(s=>s.reason),trap,
    {tool:"chemistry",kind:"pathway",type:"Multi-step synthesis",diagram:"scheme",scheme:{start,smiles,above:"Two stages",below:"Connectivity only"},path});
 }
 const groups=[["methyl","C"],["ethyl","CC"],["n-propyl","CCC"],["isopropyl","C(C)C"],["n-butyl","CCCC"],["isobutyl","CC(C)C"],["cyclobutyl","C1CCC1"],["cyclopentyl","C1CCCC1"],["cyclohexyl","C1CCCCC1"],["tert-butyl","C(C)(C)C"]];
 const roots=["meth","eth","prop","but","pent","hex","hept","oct","non","dec","undec","dodec","tridec","tetradec","pentadec","hexadec","heptadec","octadec","nonadec","icos"];
 for(let i=0;i<10;i++){
   const [name,r]=groups[i],n=i+5,A="CC"+r,B="C"+A,C="C"+B,D="C"+C;
   tail=" R denotes "+name+".";
   h="resonance";
   choice("Carboxylate sharing","In R–CO₂⁻, shift an O⁻ lone pair toward carbon as the C=O π pair moves to the other O. Where is the formal negative charge now?","Track the displaced pair.","The original single bond becomes double. The original carbonyl O now owns three lone pairs.","Original carbonyl oxygen","Central carbon","Original single-bonded oxygen","First carbon of R","Resonance moves electrons without moving nuclei.");
   choice("Amide donor","In R–C(=O)NH₂, donate the nitrogen lone pair and shift the carbonyl π pair to oxygen. What are the new N and O charges respectively?","Count the new bonds to each heteroatom.","N has four bonds and no lone pair. O has one bond and three lone pairs.","+1 and −1","−1 and +1","0 and 0","0 and −1","Check that total charge stays zero.");
   choice("Allylic cation","Number the chain R–CH=CH–CH₂⁺ from left to right starting after R. In the other allylic contributor where are the positive charge and π bond?","Move the π pair toward the empty orbital.","C2 shares its π pair with C3. C1 loses its share and has only three bonds.","C1 and C2=C3","C2 and C1=C3","C3 and C1=C2","C1 and C1=C2","Do not move a hydrogen.");
   choice("Enolate shift","Convert R–C(=O)–CH₂⁻ to its oxygen-anion contributor. What becomes of the two bonds from the carbonyl carbon to O and CH₂ in that order?","Use the carbanion pair to form a π bond.","The new C=C requires the original carbonyl π pair to move onto O.","Single then double","Double then single","Double then double","Single then single","Carbon cannot expand its octet.");
   choice("Nitro bookkeeping","In an octet contributor R–N(=O)–O⁻, what charge and lone-pair count must N have?","Count N bond orders.","N owns four bonding electrons by equal sharing and has no nonbonding electrons. Subtract four from five.","+1, zero pairs","0, one pair","−1, one pair","0, zero pairs","The neutral group contains separated formal charges.");
   if(i<9)choice("Conjugation boundary","Compare R–CH=CH–CH=O and R–CH=CH–CH₂–CH=O. Which allows direct π conjugation between the alkene and aldehyde?","Trace an uninterrupted sequence of p orbitals.","In the first molecule adjacent sp² centers can align. In the second a saturated methylene breaks the chain.","First only","Second only","Both","Neither","One intervening single bond between sp² centers permits conjugation.");
   h="structure";
   tail="";
   choice("Hybrid inventory",`In CH₃–(CH₂)${n}–C≡C–CH=CH₂ count sp, sp² and sp³ carbons in order.`,"Classify each carbon by local geometry.","The triple and double bonds each involve two carbons. Add the terminal methyl to the methylenes.",`2, 2, ${n+1}`,`1, 1, ${n+1}`,`2, 2, ${n}`,`2, 4, ${n-1}`,"Count atoms, not multiple bonds.");
   choice("Hydrogen deficit",`A neutral closed-shell compound has formula C${n+4}H${2*n-1}ClO. How many degrees of unsaturation?`,"Count chlorine as hydrogen and omit oxygen.",`Saturation requires ${2*n+10} hydrogen equivalents. Subtract ${2*n} and halve the deficit.`,5,4,6,10,"One triple bond contributes two degrees.");
   choice("Sigma inventory",`Count all σ bonds, including those to H, in an acyclic monoalkene C${n}H${2*n}.`,"A connected acyclic skeleton has one fewer link than carbons.",`Add ${n-1} C–C links to ${2*n} C–H bonds.`,3*n-1,3*n,3*n-2,n-1,"Each double bond has just one σ component.");
   choice("Nitrile electrons",`How many valence electrons are in neutral CH₃(CH₂)${n}C≡N?`,"Include the nitrile carbon.",`Count ${n+2} carbons at four each, ${2*n+3} hydrogens and five electrons from nitrogen.`,6*n+16,6*n+12,6*n+14,6*n+18,"Do not add the nitrogen lone pair twice.");
   if(i<9){
   choice("Ring count",`A hydrocarbon C${n+3}H${2*n} contains one triple and one double bond and no other π bonds. How many independent rings?`,"Start from the saturated open chain.",`The deficit is eight hydrogens, hence four degrees. Subtract two for the alkyne and one for the alkene.`,1,2,3,4,"Triple bonds consume two degrees.");
   choice("Lewis pairs",`Count all lone pairs on the heteroatoms of neutral HO–(CH₂)${n}–O–C(=O)–NH₂ in its uncharged Lewis form.`,"Distinguish the three oxygen sites.","The alcohol, ester-like O and carbonyl O each have two pairs. The amide nitrogen contributes one.",7,6,5,8,"Delocalization does not erase the pair in this contributor.");
   }
   h="groups";
   const root=roots[n-1],short=roots[n-2],chain="C".repeat(n);
   choice("Ketone numbering",`Name CH₃(CH₂)${n-3}C(=O)CH₃ using the lowest carbonyl locant.`,"Include the carbonyl carbon.",`The backbone has ${n} carbons. Numbering from the right reaches the ketone on C2.`,root+"an-2-one",root+"an-3-one",short+"an-2-one",root+"anal","Do not start counting beyond the carbonyl.");
   choice("Acid priority",`Select the preferred systematic name of HO(CH₂)${n-1}CO₂H.`,"The acid supplies the suffix.",`Include the acid carbon as C1. The terminal OH is on carbon ${n}.`,n+"-hydroxy"+root+"anoic acid","2-hydroxy"+root+"anoic acid",(n-1)+"-hydroxy"+short+"anoic acid",root+"anedioic acid","An alcohol is not a second acid.");
   choice("Ester fragments",`Name CH₃(CH₂)${n-2}CO₂CH₂CH₃.`,"Identify the substituent on single-bonded oxygen.",`The oxygen carries ethyl and the acid fragment has ${n} carbons including C=O.`,"ethyl "+root+"anoate",root+"yl ethanoate","ethyl "+short+"anoate","methyl "+roots[n]+"anoate","Read the two sides of the ester separately.");
   draw("Alcohol positional isomer",`Move OH from C1 to C3 of ${root}an-1-ol without branching the chain.`,"O"+chain,"Keep all "+n+" carbons.","Attach OH to the carbon with two carbons on its shorter side.","CCC(O)"+chain.slice(3),"Do not insert oxygen into the backbone.");
   if(i<9){
   draw("Nitrile naming",`Replace Br in 1-bromo${root}ane with carbon-bound cyano, retaining every original carbon.`,"Br"+chain,"Connect the nitrile carbon to C1.","The product has "+(n+1)+" carbons and terminates in C≡N.","N#C"+chain,"N-bound isocyanide has different connectivity.");
   draw("Aldehyde isomer",`Draw the unbranched aldehyde with the same formula as ${root}an-2-one.`,"CC(=O)"+chain.slice(2),"Move the carbonyl to a chain end.","Use "+n+" carbons including the terminal CHO.","O="+chain,"A terminal carbonyl carbon carries H.");
   }


   h="spectra";
   choice("Reflective symmetry",`For straight-chain ${root}ane, how many distinct carbon environments occur in an ordinary proton-decoupled ¹³C NMR spectrum? Assume rapid conformational averaging and no accidental overlap.`,"Pair carbons at equal distance from opposite ends.",`Reflection pairs successive sites. ${n%2?"One central carbon remains.":"Every carbon has a partner."}`,Math.ceil(n/2),n,Math.ceil(n/2)-1,Math.ceil(n/2)+1,"A middle pair is one environment.");
   choice("Nominal molecular ion",`Find nominal molecular-ion m/z for singly charged CH₃(CH₂)${n-1}Br containing ⁷⁹Br, ¹²C and ¹H.`,"Use the lighter bromine isotope.",`Sum 12×${n}, ${2*n+1} hydrogen units and 79.`,14*n+80,14*n+82,14*n+79,14*n+81,"Do not average the two bromine isotopes.");
   choice("Integral normalization",`In CH₃(CH₂)${n}CHO the aldehyde proton integrates to 3 units. Find the combined methylene integral in those units.`,"Use the isolated proton to calibrate the scale.",`The chain has ${2*n} methylene protons. Multiply by three units per proton.`,6*n,3*n,6*n+9,2*n,"Exclude the methyl group.");
   choice("End group splitting",`For CH₃(CH₂)${n}OCH₃ predict the terminal alkyl methyl and methoxy multiplicities in that order. Use first-order vicinal coupling only in an achiral solvent.`,"Look at the atoms one bond away from each methyl carbon.","The alkyl methyl has two neighboring protons. Oxygen bears none, and coupling through O is excluded.","Triplet and singlet","Singlet and triplet","Quartet and singlet","Two triplets","Count neighboring protons, not the observed set.");
   draw("IR and NMR assignment",`An unbranched C${n}H${2*n}O compound has a strong 1725 cm⁻¹ band and one proton near 9.8 ppm. Draw its structure using the indicated straight carbon skeleton.`,chain,"Combine the C=O band with the downfield proton.","The aldehyde proton places C=O at one end of the "+n+"-carbon chain.","O="+chain,"A ketone lacks the aldehyde proton.");
   if(i<9)draw("Symmetric carbonyl",`C${2*n+1}H${4*n+2}O has a ketone band and two identical linear alkyl groups attached through their ends. Draw the structure on the indicated skeleton.`,chain+"C"+chain,"Allocate one carbon to the carbonyl.","Each side has "+n+" carbons, so put the carbonyl in the middle.",chain+"C(=O)"+chain,"Count the central carbon once.");
   h="acids";
   const p=i+2,delta=[1,-2,3,-1,2,-3,1,2,-2,-1][i],ratio=10**Math.abs(delta);
   const protonated=delta>0?1:ratio,free=ratio+1-protonated;
   choice("Buffer composition",`A monoprotic acid has pKa ${p}. At pH ${p+delta} find [A⁻]/[HA] in an ideal buffer.`,"Subtract pKa from pH.",`The difference is ${delta} log units. Raise ten to that power.`,10**delta,10**(-delta),1,10**(2*delta),"Use base over acid.");
   choice("Transfer equilibrium",`For HA+B⁻ ⇌ A⁻+HB in one solvent, pKa(HA)=${p}, pKa(HB)=${p+i+1}. Estimate K.`,"Divide the acid dissociation constants.",`Subtract reactant-acid pKa from product-acid pKa. Raise ten to ${i+1}.`,"10^"+(i+1),"10^−"+(i+1),"10^"+(2*p+i+1),"1","A larger product pKa favors proton transfer.");
   choice("Protonated fraction",`BH⁺ has pKa ${p}. At pH ${p+delta}, what fraction of B plus BH⁺ is protonated in ideal solution?`,"Find B/BH⁺ first.",`The free-base ratio is ${10**delta}. Normalize ${protonated} protonated parts against ${free} free parts.`,protonated+"/"+(ratio+1),free+"/"+(ratio+1),"1/"+ratio,"1/2","Normalize by total concentration.");
   choice("Matched basicity",`Conjugate acids of bases X, Y, Z have pKa ${p+1}, ${p-1}, ${p+3} respectively in one solvent. Rank bases strongest first.`,"A weaker conjugate acid corresponds to a stronger base.",`Sort the conjugate pKa values from ${p+3} down to ${p-1}.`,"Z > X > Y","Y > X > Z","X > Z > Y","Z > Y > X","Reverse acidity when comparing conjugate bases.");
   if(i<9){
   choice("Partial titration",`Mix ${4*p} mmol of HA (pKa ${p}) and ${3*p} mmol of strong base. Estimate pH ignoring activity and water corrections. Use log₁₀3=0.477.`,"Neutralize before using the buffer equation.",`There are ${p} mmol HA and ${3*p} mmol A⁻. Add log₁₀3 to pKa.`,p+.477,p-.477,p,p+3,"Use remaining acid.");
   choice("Inductive effect",`Which acid loses its carboxyl proton most readily in water among these ${n}-carbon chains?`,"Compare distance from carboxylate and electron withdrawal.","Two fluorines on the alpha carbon stabilize the anion through sigma bonds more strongly than one or a distant fluorine.","2,2-difluoro"+root+"anoic acid","2-fluoro"+root+"anoic acid",n+"-fluoro"+root+"anoic acid",root+"anoic acid","Induction weakens with distance.");
   }
   h="conformations";
   const a=10+i,b=5+i%4;
   choice("Chair penalty",`A trans-1,2-disubstituted cyclohexane has additive axial penalties ${a} and ${b} kJ/mol. Find the chair energy gap in kJ/mol.`,"Identify the diaxial and diequatorial chairs.","One chair pays both penalties, the other pays neither. Add the two costs.",a+b,a-b,a,0,"Trans-1,2 can be diequatorial.");
   choice("Competing substituents",`A cis-1,2-disubstituted cyclohexane has axial costs ${a} and ${b} kJ/mol. Find the absolute gap between chairs assuming additive penalties.`,"Each chair has one axial group.","A flip exchanges which group is axial. Subtract the lower cost from the higher.",a-b,a+b,a,0,"Do not use a diaxial chair.");
   choice("Conformer ratio",`Two nondegenerate conformers differ by ${2*p} kJ/mol. At RT=2 kJ/mol find ln(population of lower / population of higher).`,"Take the log of the Boltzmann ratio.","Divide the positive energy gap by RT because the more populated state is in the numerator.",p,-p,2*p,1/p,"Use natural log.");
   choice("Barrier reversal",`An anti minimum lies ${p} kJ/mol below gauche. Their connecting saddle lies ${2*p+12} kJ/mol above anti. Find the gauche-to-anti barrier in kJ/mol.`,"Use anti as energy zero.","Subtract the gauche energy from the saddle energy.",12+p,2*p+12,12+3*p,p,"Measure from the starting minimum.");
   if(i<9){
   choice("Chair flip",`On a cyclohexane C1 bears axial-up ${name} and C3 bears equatorial-down methyl. After a flip describe the groups in that order.`,"Keep up and down fixed.","Axial becomes equatorial and equatorial becomes axial without inversion of either face.","Equatorial up, axial down","Equatorial down, axial up","Axial up, equatorial down","Equatorial up, equatorial down","A flip preserves trans stereochemistry.");
   choice("Newman rotation",`In an eclipsed RCH₂–CH₂CH₃ with R=${name}, front R is at 12 o’clock and rear methyl at 4. Rotate the rear clockwise by 120° as viewed. Where is methyl and what is its relation to R?`,"Every hour represents 30 degrees.","Advance four hour marks to eight. The smaller angle to twelve is 120°, so the two named groups are 120° apart.","8 o’clock, 120°","6 o’clock, 180°","12 o’clock, 0°","8 o’clock, 60°","Track the rear group only.");
   }


   h="stereo";
   tail=` R denotes ${name}.`;
   const flip=i%2;
   choice("Fischer projection",`A Fischer cross has R at top, H at bottom, ${flip?"Cl":"Br"} at left and ${flip?"Br":"Cl"} at right. Assign the depicted center and its mirror, in order.`,"Rank Br above Cl above carbon above H.",`H points away. The path Br to Cl to R is ${flip?"clockwise":"counterclockwise"}. Reflection reverses it.`,flip?"R, S":"S, R",flip?"S, R":"R, S","R, R","S, S","Only invert the reading if the lowest group is horizontal.");
   choice("Alkene priorities",`On a horizontal C=C, the left carbon bears R above and Cl below. The right bears Br ${flip?"below":"above"} and H on the other side. Assign geometry and name the higher-priority left group.`,"Compare directly attached atoms.",`Cl outranks carbon, and Br outranks H. These winners lie on ${flip?"the same side":"opposite sides"}.`,flip?"Z, Cl":"E, Cl",flip?"E, Cl":"Z, Cl","Z, R group","E, R group","Steric size does not set priority.");
   tail="";
   choice("Optical composition",`A sample contains only enantiomers. Pure (+) has specific rotation +${10*p}, the sample +${p*(i+1)} under identical conditions. What percent is (+)?`,"Divide rotations to find the signed excess.",`The excess is ${10*(i+1)}%. Add 100 and halve to get the majority fraction in percent.`,55+5*i,45-5*i,i===9?75:10*(i+1),i===4?40:50,"Excess is the difference between the two populations.");
   choice("Independent stereocenters",`An unsymmetrical chain has ${p} independent tetrahedral stereocenters and one independent E/Z double bond. How many enantiomeric pairs exist with no meso forms?`,"Count configurations before pairing.","Multiply two choices per center by two alkene geometries. Divide by two to form mirror pairs.",2**p,2**(p+1),2**(p-1),2**(p+2),"Mirroring preserves the alkene geometry.");
   if(i<9){
   choice("Purity from mixing",`Add ${p} g pure S to ${3*p} g racemate of the same compound. Find percent enantiomeric excess and major configuration.`,"The racemate contributes no net excess.",`The excess mass is ${p} g out of ${4*p} g total. Divide and convert to percent.`,"25% S","25% R","62.5% S","50% S","Do not report the major fraction.");
   choice("Mirror count",`Two configurations of an asymmetric molecule with ${p+1} distinct stereocenters differ at exactly ${p} sites. There is no symmetry or other stereogenic element. Classify the pair.`,"Check whether every center inverted.","At least one site inverts while one remains fixed. The structures are neither identical nor mirrors.","Diastereomers","Enantiomers","Identical","Constitutional isomers","Connectivity has not changed.");
   }
   tail=` R denotes ${name}.`;
   h="carbonyls";
   route("Primary oxidation ladder","R–CH₂–CH₂–CH₂OH","O"+B,"Follow the terminal carbon.","Do not shorten the chain.",
     ["PCC in dry dichloromethane","O="+B,"Oxidize the primary alcohol to R–CH₂–CH₂–CHO without further oxidation."],
     ["Aqueous chromic acid","OC(=O)"+A,"Oxidize CHO to CO₂H, retaining the carbonyl carbon."]);
   route("Carbon extension","R–CH₂–CH₂–CHO","O="+B,"Add the new carbon to the carbonyl carbon.","Aldehydes with a carbon substituent give secondary alcohols here.",
     ["CH₃MgBr then aqueous acid","CC(O)"+A,"Methyl adds to the aldehyde. Protonation gives R–CH₂–CH₂–CH(OH)CH₃."],
     ["PCC","CC(=O)"+A,"The secondary alcohol loses two hydrogens to form a methyl ketone."]);
   draw("Vinyl addition","Treat R–CH₂–CH₂–COCH₃ with vinylmagnesium bromide then aqueous acid.","CC(=O)"+A,"Attach CH=CH₂ through a vinylic carbon.","Convert C=O to C–OH and attach vinyl to that same carbon. Keep both original carbon groups.","C=CC(O)(C)"+A,"Retain the vinyl double bond.");
   draw("Cyclic acetal","React R–CH₂–CH₂–CHO with ethylene glycol and catalytic acid, removing water.","O="+B,"Both glycol oxygens attach to the former carbonyl carbon.","Replace C=O by the two ends of O–CH₂–CH₂–O, closing a five-membered ring.","C2COC(O2)"+A,"Keep both glycol carbons.");
   draw("Methylene transfer","Treat R–CH₂–CH₂–COCH₃ with Ph₃P=CH₂. Draw the alkene.","CC(=O)"+A,"Replace carbonyl oxygen with methylene.","The ylide carbon forms a double bond to the former carbonyl carbon. Both carbon substituents stay attached.","C=C(C)"+A,"Do not add a saturated methyl group.");
   if(i<9)draw("Acetal hydrolysis","Hydrolyze R–CH₂–CH₂–CH(OCH₃)₂ in excess aqueous acid. Draw the aldehyde.","COC(OC)"+A,"Identify the carbon attached to both ether oxygens.","Remove both methoxy groups as methanol and restore C=O at the CH center.","O="+B,"One hydrogen stays on the aldehyde.");
   h="aromatics";
   const ring="c2ccc("+r+")cc2";
   draw("Para nitration","Nitrate alkylbenzene C₆H₅–R once with HNO₃/H₂SO₄. Isolate the para isomer.",ring,"Keep R and substitute the opposite hydrogen.","Attach nitro through nitrogen at C4 relative to R at C1. Use N⁺ and one O⁻.","O=[N+]([O-])"+ring,"Connect through N, not O.");
   draw("Ring bromination","Use Br₂/FeBr₃ on C₆H₅–R. Draw the ortho monobrominated isomer.",ring,"Substitution occurs on the ring.","Replace a hydrogen adjacent to R with Br and restore aromaticity.","Brc2ccccc2"+r,"Avoid radical side-chain substitution.");
   draw("Ring chlorination","Use Cl₂/FeCl₃ on C₆H₅–R. Draw the para monochlorinated isomer.",ring,"Locate the carbon opposite R.","Replace that hydrogen with chlorine. Retain the alkyl skeleton.","Cl"+ring,"Keep the ring aromatic.");
   draw("Nitro reduction","Reduce para-R–C₆H₄–NO₂ with Fe/HCl followed by basic workup.","O=[N+]([O-])"+ring,"Preserve the aryl C–N bond.","Replace NO₂ with neutral NH₂ after workup at the same position.","N"+ring,"Basic workup releases the free amine.");
   choice("Director agreement","In 1-R-4-nitrobenzene which sites are favored by both substituents for another electrophilic substitution?","R is alkyl and nitro is meta directing.","C2 and C6 are ortho to R and meta to NO₂. Both effects favor the same pair.","C2 and C6","C3 and C5","C2 and C3","C1 and C4","Number from the alkyl substituent.");
   if(i<9)choice("Ring symmetry","For 1-R-4-bromobenzene, ignoring side-chain stereochemical effects, how many aromatic proton environments and aromatic carbon environments follow from ring substitution symmetry alone?","Reflect through C1 and C4.","C2 pairs with C6 and C3 with C5. The two different ipso sites each add one carbon environment.","2 and 4","2 and 3","4 and 6","1 and 2","The distinct substituents prevent interchange of the ipso carbons.");


   h="reactions";
   const alkene="C=C"+A,alkyne="C#C"+A;
   route("Anti-Markovnikov sequence","R–CH₂–CH₂–CH=CH₂",alkene,"Put boron on the terminal carbon.","Hydroboration avoids a free carbocation.",
     ["BH₃·THF then H₂O₂/OH⁻","O"+C,"Replace terminal boron by OH and add hydrogen internally. The product is a primary alcohol."],
     ["PCC in dry solvent","O="+C,"Remove two hydrogens from the terminal alcohol to make CHO."]);
   route("Markovnikov sequence","R–CH₂–CH₂–CH=CH₂",alkene,"Use the internal carbon for oxygen.","Mercury-assisted hydration avoids skeletal shifts.",
     ["Hg(OAc)₂ in water then NaBH₄","CC(O)"+A,"Hydration puts OH on the internal alkene carbon, forming a secondary alcohol."],
     ["Oxidize with PCC","CC(=O)"+A,"Change CH(OH) to C=O, leaving the end methyl intact."]);
   draw("Radical addition","Add HBr with peroxides to R–CH₂–CH₂–CH=CH₂.",alkene,"Form the more substituted carbon radical.","Br adds to the terminal carbon. Hydrogen transfer from HBr caps the internal radical.","Br"+C,"Radical HBr gives the opposite orientation to polar addition.");
   draw("Bromohydrin","React R–CH₂–CH₂–CH=CH₂ with Br₂ in excess water.",alkene,"Water attacks the more substituted bromonium carbon.","Attach OH internally and Br at the end by anti opening, then deprotonate.","BrCC(O)"+A,"Water competes with bromide.");
   if(i<9){
   draw("Alkene cleavage","Use ozone then dimethyl sulfide on R–CH₂–CH₂–CH=CH₂. Draw only the larger fragment.",alkene,"Split both alkene carbons into carbonyls.","The CH₂ end becomes formaldehyde. The other end retains a hydrogen and becomes CHO.","O="+B,"Exclude the one-carbon fragment.");
   draw("Epoxide bridge","Epoxidize R–CH₂–CH₂–CH=CH₂ with a peroxyacid.",alkene,"Transfer one oxygen across the double bond.","Retain a C–C single bond and connect both carbons to the same oxygen.","O2CC2"+A,"Do not open the three-membered ring.");
   }
   h="alkynes";
   route("Alkyne to aldehyde","R–CH₂–CH₂–C≡CH",alkyne,"Track the terminal carbon through tautomerization.","The bulky borane places boron at the end.",
     ["Disiamylborane then H₂O₂/OH⁻ and tautomerization","O="+C,"The terminal enol rearranges to R–CH₂–CH₂–CH₂–CHO."],
     ["NaBH₄ then water","O"+C,"Hydride and protonation turn CHO into CH₂OH."]);
   route("Alkyne to ketone","R–CH₂–CH₂–C≡CH",alkyne,"Hydrate with Markovnikov orientation.","Keep the terminal carbon as methyl.",
     ["HgSO₄, aqueous sulfuric acid and tautomerization","CC(=O)"+A,"The internal enol OH becomes a ketone oxygen. The terminal carbon becomes CH₃."],
     ["NaBH₄ then water","CC(O)"+A,"Hydride addition and protonation give the secondary alcohol."]);
   draw("Acetylide extension","Treat R–CH₂–CH₂–C≡CH with NaNH₂ then CH₃CH₂Br.",alkyne,"Remove the terminal proton.","The acetylide substitutes for Br at the primary carbon, adding two carbons and retaining the triple bond.","CCC#C"+A,"Connect to carbon, not bromine.");
   draw("Limited hydrogenation","Treat R–CH₂–CH₂–C≡CH with H₂ and Lindlar catalyst.",alkyne,"Use a poisoned catalyst.","One hydrogen adds at each alkyne carbon. The product is a terminal alkene.",alkene,"No E/Z designation exists for terminal CH₂.");
   if(i<9){
   draw("Double addition","Add excess HBr without peroxides to R–CH₂–CH₂–C≡CH.",alkyne,"Apply Markovnikov orientation twice.","Both Br atoms attach to the internal alkyne carbon. The terminal carbon becomes methyl.","CC(Br)(Br)"+A,"The dibromide is geminal.");
   draw("Alkyne scission","Oxidatively cleave R–CH₂–CH₂–C≡CH with hot permanganate then acid. Draw the carboxylic acid.",alkyne,"Remove the terminal carbon as CO₂.","Convert the retained alkyne carbon to CO₂H. Two methylene groups remain between R and the acid.","OC(=O)"+A,"Exclude inorganic carbon dioxide.");
   }
   h="substitution";
   const bromide="Br"+B;
   route("Nitrile homologation","R–CH₂–CH₂–CH₂Br",bromide,"Track the carbon in cyanide.","The carbon count increases by one.",
    ["NaCN in DMSO","N#C"+B,"Carbon attack displaces Br by SN2 and gives a nitrile."],
    ["Aqueous acid and heat to complete hydrolysis","OC(=O)"+B,"The nitrile carbon becomes the carboxyl carbon via an amide."]);
   route("Alcohol activation","R–CH₂–CH₂–CH₂OH","O"+B,"First make a better leaving group.","Use substitution at the terminal primary site.",
    ["PBr₃ then workup",bromide,"Activation at oxygen followed by bromide displacement gives the primary bromide."],
    ["NaI in acetone","I"+B,"Iodide replaces bromide by SN2 as sodium bromide precipitates."]);
   draw("Williamson ether","React R–CH₂–CH₂–CH₂Br with NaOCH₃. Draw the substitution product.",bromide,"Methoxide attacks through oxygen.","Replace terminal Br with OCH₃ while preserving all carbon-carbon bonds.","CO"+B,"Do not attach a methyl carbon directly.");
   draw("Sulfur nucleophile","Treat R–CH₂–CH₂–CH₂Br with sodium ethanethiolate. Draw the substitution product.",bromide,"The negative charge starts on sulfur.","Sulfur displaces Br and becomes a neutral thioether bonded to ethyl and the original chain.","CCS"+B,"Keep both ethyl carbons.");
   if(i<9){
   draw("Single beta site","Treat R–CH₂–CH₂–CH₂Br with hot potassium tert-butoxide. Draw the E2 product.",bromide,"Identify the only carbon adjacent to the leaving-group carbon.","Remove a beta hydrogen and expel bromide as the terminal double bond forms.","C=CC"+r,"The double bond must include the original brominated carbon.");
   draw("Acetate displacement","Treat R–CH₂–CH₂–CH₂Br with sodium acetate in DMF. Draw the substitution product before hydrolysis.",bromide,"An acetate oxygen displaces bromide.","Attach O–C(=O)–CH₃ to the primary carbon, forming an ester.","CC(=O)O"+B,"Retain both acetate oxygens.");
   }
 }
})();

