// Three independently graded checkpoints per exercise. Append only to preserve IDs.
(()=>{
 const {add}=StudioExerciseBank("round6");
 const T=String.raw;
 function calc(h,title,prompt,hint,trap,...rows){
   const checkpoints=rows.map(([ask,key,why])=>{
     const answer=Array.isArray(key)?key.join(", "):String(key);
     const pretty=answer.replace(/sqrt\((\d+)\)/g,"\\sqrt{$1}").replaceAll("exp(","\\exp(").replaceAll("ln(","\\ln(").replaceAll("pi","π").replaceAll("*","·");
     const reason=why+" Result: "+(/^[a-z]+$/.test(answer)?answer:"$"+pretty+"$")+".";
     const base={tool:"math",ask,reason};
     if(Array.isArray(key))return {...base,format:"tuple",expected:key,guide:"Enter comma-separated values in the requested order."};
     if(["absolute","conditional","divergent"].includes(key))return {...base,format:"classification",expected:key,guide:"Enter absolute, conditional or divergent."};
     return {...base,mathKey:answer};
   });
   add(h,title,prompt,hint,checkpoints.map(x=>x.reason).join("|"),trap,{checkpoints,kind:"calculusSteps",type:"Multi-step calculus",difficulty:"Challenge",minutes:12});
 }
 for(let k=2;k<=6;k++){
   const b=k+1,q=k*k,m=2*k+1;
   if(k<6){
     calc("parts","Log-weighted distribution "+k,T`On $0<x≤1$ a density is $C x^{${k}}$. Find the second moment of ln x.`,"Use integration by parts on successive powers of the logarithm.","Normalize before interpreting an integral as an expectation.",
       ["Find C.",b,"The integral of the power alone is 1/"+b+". Its reciprocal normalizes the density."],
       ["Find the mean of ln x.","-1/"+b,"Differentiate ln x in parts. The boundary product vanishes since a positive power dominates the logarithm at zero. The remaining integral is minus the unweighted power integral."],
       ["Find the mean of (ln x)².","2/"+b**2,"The same boundary argument applies. Differentiating the square gives twice ln x over x, so multiply the previous mean by −2/"+b+"."]);
     calc("trig","Odd moment "+k,T`Let $I_n=∫_0^{π/2} sin^n(x) dx$. Normalize the integral of $sin^{${m}}(x) cos^4(x)$ on this interval by dividing by $I_${m}$.`,"Write cos⁴ as a polynomial in sin².","The middle term enters twice with a minus sign.",
       ["Find I₃ using I₁=1.","2/3","Parts gives Iₙ=(n−1)Iₙ₋₂/n by moving one sine into dv and replacing cos² with 1−sin²."],
       ["Find I"+m+".",Array.from({length:k},(_,i)=>(2*i+2)+"/"+(2*i+3)).join("*"),"Apply that reduction repeatedly down to I₁."],
       ["Divide the requested integral by I"+m+". Enter this ratio.","3/"+((m+2)*(m+4)),"Expand the fourth power. The ratio is 1−2("+b*2+"/"+(m+2)+")+"+b*2+"*"+(m+3)+"/"+((m+2)*(m+4))+" by two reductions."]);
     calc("improper","Survival law "+k,T`A lifetime has density $C/(1+t)^{${k+2}}$ on $t≥0$. Analyze its tail.`,"First integrate from a variable threshold to infinity.","For a conditional mean count time already elapsed.",
       ["Normalize the density. Find C.",b,"Integrate the power from zero to infinity to get 1/"+b+" before scaling."],
       ["Find the probability of surviving beyond t=1.","1/"+2**b,"The tail integral at t is (1+t) raised to −"+b+". Substitute one."],
       ["Find the mean lifetime conditional on survival beyond 1.",(k+2)+"/"+k,"On the tail substitute u=1+t. Integrate (u−1) times the density from 2 to infinity. Divide by the tail probability to get 2·"+b+"/"+k+"−1."]);
     calc("comparison","Overlapping tails "+k,T`Consider $∑_{n=1}^∞ 1/(n(n+${k}))$. Quantify the finite-cutoff error.`,"Split into shifted reciprocal terms.","The uncancelled block has more than one term.",
       ["Find the coefficient of 1/n in the split.","1/"+k,"Clear denominators and evaluate at zero."],
       ["Find the sum of the first "+k+" terms.",Array.from({length:k},(_,j)=>"1/"+((j+1)*(j+1+k))).join("+"),"Subtract the reciprocal block starting at "+b+" from the block starting at 1 and divide by "+k+"."],
       ["If R_N is the tail after N terms, find the limit of N²(1/N−R_N).",b+"/2","R_N averages 1/(N+j) for j from 1 to "+k+". Subtract each from 1/N and scale by N² to obtain Nj/(N+j). Average the limits j."]);
     calc("alternating","Alternating acceleration "+k,T`Let $a_n=1/(${k}n+1)$ and $S=a_0−a_1+a_2−a_3+⋯$. Accelerate the sum by averaging adjacent bounds.`,"Estimate using consecutive partial sums.","Count the initial index zero.",
       ["Classify convergence.","conditional","The terms decrease to zero but their absolute values compare in the limit to 1/n with positive ratio 1/"+k+"."],
       ["Average the partial sums ending at n=1 and n=2.","1-1/"+b+"+1/"+(2*m),"The second bound adds a₂, so use half that increment."],
       ["Find the least N≥1 so the midpoint of sums ending at N−1 and N has bracket error at most 1/100.",Math.ceil(49/k),"Half the bracket width is 1/(2("+k+"N+1)). Require "+k+"N+1 ≥ 50 and round N up."]);
     calc("taylor","Local cancellation "+k,T`Analyze $g(x)=e^{${k}x}cos(${k}x)$ about zero.`,"Multiply the two expansions or use real parts of a complex exponential.","Divide the derivative by the factorial for a coefficient.",
       ["Find g′(0).",k,"Differentiate the product. The sine contribution vanishes at zero."],
       ["Find g″(0).",0,"The two pure second derivatives cancel. The cross term contains sin(0)."],
       ["Find the limit of (g(x)−1−"+k+"x)/x³ at zero.","-"+k**3+"/3","The cubic coefficient is "+k**3+"/6 from the exponential minus "+k**3+"/2 from the linear term times the cosine quadratic."]);
     calc("polar","Loop with a vertical tangent "+k,T`For $x=t^2−${q}, y=t(t^2−${q})$ follow the loop between visits to the origin.`,"Use the two roots of x and integrate with respect to t.","Do not let the two halves cancel.",
       ["Enter the two parameter values in ascending order.",[-k,k],"Both roots of x also make y zero."],
       ["Find the x-coordinate of the vertical tangent.",-q,"At t=0, dx/dt=0 while dy/dt is nonzero. Substitute zero into x."],
       ["Find the enclosed area.",8*k**5+"/15","Integrate −y dx around the loop. Even symmetry gives four times the integral of "+q+"t²−t⁴ from zero to "+k+"."]);
     calc("vectors","Helical dynamics "+k,T`A curve is $r(t)=(3cos(${k}t),3sin(${k}t),4t)$. Analyze one revolution.`,"Use constant speed and normal acceleration.","One revolution ends when the phase reaches 2π.",
       ["Find speed squared.",9*q+16,"Differentiate all components. Combine the squared trigonometric terms."],
       ["Find arc length over one revolution.","2*pi*sqrt("+(9*q+16)+")/"+k,"Multiply speed by the period 2π/"+k+"."],
       ["Find curvature.",3*q+"/"+(9*q+16),"Acceleration is radial with magnitude "+3*q+". It is perpendicular to velocity so divide by speed squared."]);
     calc("partials","Coupled quadratic "+k,T`Minimize $f=x^2+2xy+${b}y^2−${2*k}x$ on the plane.`,"Solve both first-order conditions together.","Check the Hessian to justify a minimum.",
       ["Find the Hessian determinant.",4*k,"The diagonal entries are 2 and "+2*b+". Subtract the square of the off-diagonal entry 2. The Hessian is positive definite."],
       ["Enter the minimizing x,y.",[b,-1],"The gradient equations give x+y="+k+" and x+"+b+"y=0. Subtract to get y then recover x."],
       ["Find the minimum value.",-k*b,"At the stationary point the quadratic part equals "+k+"x by multiplying the gradient equations by x and y and adding. Subtract the linear term."]);
   }
   {
     calc("fractions","Causal response "+k,T`Decompose $1/(x(x+${k})^2)$ as $A/x+B/(x+${k})+D/(x+${k})^2$ and integrate over [1,2].`,"Clear the denominator and use the two poles.","The repeated pole contributes a reciprocal, not another logarithm.",
       ["Find A.","1/"+q,"Set x=0 in the cleared equation, giving "+q+"A=1."],
       ["Find D.","-1/"+k,"Set x=−"+k+" to get −"+k+"D=1. The quadratic terms also give B=−A."],
       ["Find the definite integral.","ln("+2*b+"/"+(b+1)+")/"+q+"-1/"+(k*b*(b+1)),"Use A ln(x/(x+"+k+"))−D/(x+"+k+"). Evaluate at 2 and subtract the value at 1."]);
     calc("volume","Bored solid "+k,T`Revolve $x^2≤y≤${k}x$ for $0≤x≤${k}$ about $y=−1$.`,"Expand the washer difference.","The rotation axis is below both boundaries.",
       ["Find the planar area.",k**3+"/6","Integrate "+k+"x−x² from 0 to "+k+"."],
       ["Find the volume divided by π if rotated about y=0 instead.",2*k**5+"/15","Integrate "+q+"x²−x⁴ over the same bounds."],
       ["Find the volume about y=−1.",(2*k**5+5*k**3)+"*pi/15","Adding one to both radii adds twice the planar area to the previous scaled volume. Restore π."]);
     calc("power","Endpoint audit "+k,T`Consider $∑_{n=1}^∞ (x−${k})^n/(${b}^n n)$.`,"Set z equal to the normalized displacement.","Test the endpoints again after differentiation.",
       ["Find the radius.",b,"The limiting absolute ratio is the distance from "+k+" divided by "+b+"."],
       ["Enter the included endpoint.",-1,"The left endpoint gives the alternating harmonic series. At "+m+" the positive harmonic series diverges."],
       ["Find the derivative at the midpoint of the interval.", "1/"+b,"The derivative is geometric with first term 1/"+b+" and ratio (x−"+k+")/"+b+". Both endpoints now fail the term test. The center gives just the first term."]);
   }


   calc("comparison","Recursive error "+k,T`Start with $x_0=3$ and iterate $x_{n+1}=(x_n+${k})/${b}$. Define $d_n=x_n−1$.`,"Subtract the fixed point first.","Include the initial error.",
     ["Find the error ratio dₙ₊₁/dₙ.","1/"+b,"Subtract one and simplify the numerator to xₙ−1."],
     ["Sum all errors from n=0 to infinity.",2*b+"/"+k,"Start the geometric sum at 2 and divide by one minus the ratio."],
     ["Sum the squared errors from n=0 to infinity.",4*b*b+"/"+(b*b-1),"Square both the initial term and ratio before using the geometric formula."]);
   if(k===6)continue;
   calc("parts","Transient forcing "+k,T`Compute the first moment of $e^{−${k}x}sin(x)$ on [0,π].`,"First integrate the sine and cosine combinations by parts.","Differentiate the endpoint exponential as well.",
     ["Find the ratio of the cosine integral to the sine integral with the same damping.",k,"Integrating the cosine factor gives zero boundary product and "+k+" times the sine integral."],
     ["Find the damped sine integral without the x weight.","(1+exp(-"+k+"*pi))/"+(q+1),"Integrating sine gives 1+exp(−"+k+"π) minus "+k+" times the cosine integral. Solve the resulting linear equation."],
     ["Find the integral after multiplying the integrand by x.","pi*exp(-"+k+"*pi)/"+(q+1)+"+"+2*k+"*(1+exp(-"+k+"*pi))/"+(q+1)**2,"Negate the derivative with respect to the damping parameter. Differentiation under the integral is valid on this compact interval. Apply the quotient rule. The negative derivative of the numerator contributes π exp(−"+k+"π), and differentiating the reciprocal denominator supplies a second positive term."]);
   calc("trig","Hyperbolic profile "+k,T`Evaluate $∫_0^{${k}} x^4/(${q}+x^2)^{3/2} dx$ with $x=${k}tan θ$.`,"Reduce the integrand to three standard trig powers.","Keep the scale factor from dx.",
     ["Find the upper θ limit.","pi/4","The ratio x/"+k+" is one at the upper limit."],
     ["Find the coefficient of sec³θ after expansion.",q,"Cancel the common powers to obtain "+q+" times tan⁴θ cos θ, or "+q+" times (sec³θ−2sec θ+cos θ)."],
     ["Find the original integral.",q+"*(sqrt(2)-3*ln(1+sqrt(2))/2)","The secant cube primitive is half the sum of sec θ tan θ and ln(sec θ+tan θ). Subtract twice the secant integral and add sin θ. The lower value vanishes."]);
   calc("fractions","Conjugate factors "+k,T`Express $(x^2+${b})/((x^2+1)(x^2+${q}))$ as $A/(x^2+1)+B/(x^2+${q})$ and integrate on the positive half-line.`,"Compare constant and quadratic terms.","The second arctangent carries a reciprocal scale.",
     ["Find A.",k+"/"+(q-1),"The equations are A+B=1 and "+q+"A+B="+b+". Subtract and divide."],
     ["Find B.",(q-k-1)+"/"+(q-1),"Subtract A from one."],
     ["Integrate from zero to infinity.",(2*q-k-1)+"*pi/"+(2*k*(q-1)),"Both terms decay quadratically. Each arctangent tends to π/2, giving π(A+B/"+k+")/2."]);
   calc("improper","Logarithmic tail "+k,T`On $x≥e$ consider $1/(x(ln x)^{${b}})$. Compute its integral and a tail fraction.`,"Change variables to ln x.","The threshold is exp(2), not two.",
     ["After substitution enter the signed exponent on u.",-b,"The factor dx/x becomes du and the inverse log power becomes an inverse power of u."],
     ["Find total area.","1/"+k,"Integrate from 1 to infinity. The primitive is −1/("+k+"u^"+k+") and vanishes at infinity."],
     ["Find the fraction of area beyond x=e².","1/"+2**k,"The new lower bound is two. Divide its tail area by total area."]);
   calc("volume","Shell centroid "+k,T`A lamina under $y=${k}−x^2$ above the axis for $x≥0$ has uniform density one. Rotate about x=−1.`,"Compute the first area moment before adding the axis offset.","A moment must be divided by area for a centroid.",
     ["Find the area.",2*k+"*sqrt("+k+")/3","Integrate height to √"+k+" using "+k+"x−x³/3."],
     ["Find the x-coordinate of the centroid.","3*sqrt("+k+")/8","Integrate x times height to get "+q+"/4. Divide by area."],
     ["Find the volume.","2*pi*("+q+"/4+"+2*k+"*sqrt("+k+")/3)","The shell radius is x+1, so add area to the original first moment and multiply by 2π."]);
   calc("alternating","Pairing trap "+k,T`For n starting at 1, form consecutive pairs $(1/n,−1/n+${k}/(n(n+1)))$. Analyze the single series in this order.`,"Separate even and odd partial sums.","Pair convergence alone is insufficient.",
     ["Find the sum of the first two pairs.",2*k+"/3","Each pair leaves "+k+" times (1/n−1/(n+1)). Telescope through n=2."],
     ["Find the limit of the even partial sums.",k,"After N pairs the sum is "+k+"(1−1/(N+1))."],
     ["Classify the original series.","conditional","The next unpaired term tends to zero, so odd sums have the same limit. The absolute series contains the harmonic subseries."]);
   calc("power","Integrated geometric kernel "+k,T`Expand $∫_0^x 1/(${q}+t^2) dt$ around zero.`,"Factor the constant out first.","The integrand and integral behave differently at the endpoints.",
     ["Find the coefficient of x³.","-1/"+(3*q**2),"The geometric ratio is −t²/"+q+". Integrate the first correction −t²/"+q**2+" and divide by three."],
     ["Find the convergence radius.",k,"The absolute ratio is t²/"+q+". It is below one when the distance from zero is less than "+k+". Integration preserves radius."],
     ["At how many finite endpoints does the integrated series converge?",2,"At both signs the terms are a fixed signed multiple of alternating odd reciprocals. Both converge conditionally."]);
   calc("taylor","Logarithmic remainder "+k,T`Approximate $ln(1+1/${k})$ with terms through degree three of $ln(1+x)$.`,"Use the alternating series estimate.","The next term is negative.",
     ["Find the cubic approximation.","1/"+k+"-1/"+2*q+"+1/"+3*k**3,"Substitute 1/"+k+" into x−x²/2+x³/3."],
     ["Give the first omitted magnitude.","1/"+4*k**4,"The fourth term is −x⁴/4. Use its absolute value."],
     ["Give the resulting lower bound.","1/"+k+"-1/"+2*q+"+1/"+3*k**3+"-1/"+4*k**4,"The terms decrease to zero. Subtract the omitted magnitude to obtain the next partial sum."]);
   calc("polar","Shared lens "+k,T`Find the area common to $r=${2*k}cos θ$ and $r=${2*k}sin θ$.`,"In the first quadrant use the smaller radius.","Use symmetry exactly once.",
     ["Find the crossing angle away from the origin.","pi/4","Cancel the positive scale and solve tan θ=1 in the first quadrant."],
     ["Find the common radius there.",k+"*sqrt(2)","Multiply the scale by sin(π/4)."],
     ["Find the entire overlap area.",q+"*(pi/2-1)","Double the half-area integral of "+4*q+" sin²θ from zero to π/4. Use sin²θ=(1−cos 2θ)/2."]);
   calc("vectors","Skew separation "+k,T`Lines pass through (0,0,0) and (0,${k},1) with directions u=(1,1,0) and v=(0,1,2) respectively.`,"Project the connecting vector on a common normal.","Use the magnitude for distance.",
     ["Enter u cross v.",[2,-2,1],"Expand the oriented determinant in coordinate order."],
     ["Find the signed projection of the second base point onto that unit normal.",(1-2*k)+"/3","The normal has length three. Dot with the displacement and divide by three."],
     ["Find the squared distance between the lines.",(1-2*k)**2+"/9","Any shift along either line is perpendicular to the normal. Square the signed projection."]);
   calc("partials","Constrained sensitivity "+k,T`Along $x^2+xy+y^2=${q+k+1}$ at (${k},1), regard y as a smooth function of x.`,"Use the gradient, then differentiate the constraint again.","The mixed partial contributes twice.",
     ["Enter the gradient of the left side.",[m,k+2],"Differentiate separately to get (2x+y,x+2y). The second component is nonzero."],
     ["Find y′.","-"+m+"/"+(k+2),"The gradient dotted with (1,y′) vanishes."],
     ["Find y″.","-"+2*((k+2)**2-m*(k+2)+m*m)+"/"+(k+2)**3,"Differentiate to get 2+2y′+2(y′)²+(x+2y)y″=0. Substitute the slope and solve."]);
 }


 const {attack,proton,collapse}=CampusFrames;
 function stage(title,instruction,smiles,reason){
   return {productOnly:true,title,instruction,product:{smiles,label:title,stereo:false},reason};
 }
 function route(h,name,start,material,hint,trap,...path){
   const prompt=name+". Start with "+material+". "+path.map((s,i)=>(i+1)+") "+s.title).join(" → ")+". Draw each stage in order. Use connectivity only and omit byproducts.";
   add(h,name,prompt,hint,path.map(s=>s.reason).join("|"),trap,{kind:"pathway",type:"Multi-step synthesis",difficulty:"Challenge",minutes:14,
     diagram:"scheme",scheme:{start:material,smiles:start,above:"Three stages",below:"Follow the steps below"},path});
 }
 for(const [name,r,tag] of [["methyl","C","Me"],["ethyl","CC","Et"],["n-propyl","CCC","n-Pr"],["isopropyl","C(C)C","i-Pr"],["cyclohexyl","C4CCCCC4","Cy"]]){
   const R=" (R = "+name+")",ar="c1ccc("+r+")cc1",ph="c2ccccc2",S=stage;
   route("diels","Cycloaddition to diol"+R,"C=C("+r+")C=C","CH₂=C(R)–CH=CH₂","Map the two middle diene carbons.","The ketone and aldehyde reduce to different alcohol classes.",
     S("Thermal cycloaddition","React with ethene under cycloaddition conditions.","C1("+r+")=CCCCC1","Join the diene termini to the ethene carbons and retain the inner double bond with R on it."),
     S("Reductive ozonolysis","Use ozone then dimethyl sulfide.","O=CCCCCC(=O)"+r,"Split the alkene into an aldehyde and a ketone joined by four methylene groups."),
     S("Hydride reduction","Use excess NaBH₄ then water.","OCCCCCC(O)"+r,"Deliver hydride to each carbonyl and protonate both oxygens. The aldehyde becomes CH₂OH and the ketone becomes CHOH."));
   route("diels","Diene to saturated diacid"+R,"C=C("+r+")C=C","CH₂=C(R)–CH=CH₂","Preserve the relative faces of the dienophile substituents.","The two acid groups must be adjacent.",
     S("Maleic anhydride capture","Draw the Diels–Alder adduct with maleic anhydride.","C1("+r+")=CCC2C(C1)C(=O)OC2=O","Close a six-membered ring with the anhydride alkene, retaining cis fusion and the diene’s internal alkene."),
     S("Anhydride opening","Hydrolyze with hot water and isolate the neutral diacid.","C1("+r+")=CCC(C(=O)O)C(C(=O)O)C1","Water opens the acyl–oxygen linkage leaving adjacent cis carboxylic acids."),
     S("Selective saturation","Hydrogenate only C=C with H₂/Pd.","C1("+r+")CCC(C(=O)O)C(C(=O)O)C1","Add H across the ring double bond. The acids survive and remain cis."));
   route("aromatic","From a heteroarene to an amino ester"+R,"O=Cc1ccncc1","pyridine-4-carbaldehyde with "+name+"magnesium bromide as carbon donor","The pyridine N has an in-plane lone pair.","Distinguish the aldehyde from the ring.",
     S("Carbon addition","Assume selective aldehyde addition using excess RMgBr and aqueous workup.","OC("+r+")c1ccncc1","Attach R at CHO and protonate the alkoxide. Pyridine retains its aromatic sextet."),
     S("Protect the alcohol","Form the acetate with acetic anhydride and base.","CC(=O)OC("+r+")c1ccncc1","Acylate the alcohol oxygen, keeping the C–O bond and heteroaromatic ring."),
     S("Ring saturation","Fully hydrogenate only the pyridine ring under pressure, then isolate the free base with ester intact.","CC(=O)OC("+r+")C1CCNCC1","Add six hydrogens across the three ring π bonds. Pyridine becomes piperidine with N–H."));
   route("aromatic","Unmask a pyrrole"+R,"O=CCCC(=O)"+r,"OHC–CH₂–CH₂–CO–R","Trace the four adjacent chain carbons.","The N lone pair contributes two π electrons, including after N-alkylation.",
     S("Paal–Knorr closure","Condense with ammonia under mild acid and heat.","[nH]1c("+r+")ccc1","Link N to both carbonyl carbons. Two dehydrations give an aromatic 2-substituted pyrrole."),
     S("N deprotonation","Use NaH. Draw only the anion.","[n-]1c("+r+")ccc1","Remove the N proton as H₂. Keep the aromatic pair and place the extra negative charge at N."),
     S("N benzylation","Trap at nitrogen with benzyl bromide.",ph+"Cn1c("+r+")ccc1","Attack benzylic carbon by SN2 and expel bromide. Nitrogen is neutral again."));
   route("eas","Install a meta substituent"+R,"O=C("+r+")c1ccccc1","Ph–CO–R","Classify the director before reducing it.","Changing the order changes orientation.",
     S("Mononitration","Nitrate the aromatic ring under standard EAS conditions.","O=C("+r+")c1cc([N+](=O)[O-])ccc1","The acyl group withdraws by resonance. Attack meta and deprotonate, showing formal nitro charges."),
     S("Selective nitro reduction","Use Fe/HCl then basify, preserving the ketone.","O=C("+r+")c1cc(N)ccc1","Reduce NO₂ through nitroso and hydroxylamine intermediates to neutral NH₂ at the same carbon."),
     S("Ketone reduction","Use NaBH₄ then water.","OC("+r+")c1cc(N)ccc1","Hydride addition and protonation convert the ketone to a secondary alcohol without changing the meta relationship."));
   route("eas","Block and redirect"+R,"N"+ar,"4-R-aniline","The protected amino group controls ring attack.","N protection leaves a directing lone pair.",
     S("Acetanilide formation","Acetylate nitrogen once with acetic anhydride.","CC(=O)N"+ar,"Nucleophilic acyl substitution converts NH₂ to NHCOCH₃."),
     S("Ring bromination","Isolate the monobromide ortho to the amide under electrophilic conditions.","CC(=O)Nc1c(Br)cc("+r+")cc1","The amide directs ortho/para and para is filled. The two ortho positions are equivalent."),
     S("Remove the protecting group","Hydrolyze the amide then isolate the free amine.","Nc1c(Br)cc("+r+")cc1","Hydrolysis breaks the acyl–nitrogen bond. Restore NH₂ without losing the aromatic bromide."));
   route("nas","Nitrile relay"+R,"N"+ar,"4-R-aniline","Track the carbon delivered by cyanide.","Nitrile reduction retains the nitrile carbon.",
     S("Sandmeyer cyanation","Diazotize at 0–5 °C then use CuCN.","N#C"+ar,"Convert NH₂ to diazonium and replace it by carbon-bound cyanide with N₂ loss."),
     S("Nitrile reduction","Use LiAlH₄ then water.","NC"+ar,"Hydrides reduce the nitrile via an imine equivalent. The result is a benzylamine."),
     S("Sulfonamide formation","Use benzenesulfonyl chloride and base for monosulfonylation.",ph+"S(=O)(=O)NC"+ar,"Attack sulfur with nitrogen, expel chloride and remove one proton to give a secondary sulfonamide."));
   route("nas","Activated fluoride exchange"+R,"Fc1ccc(C(=O)"+r+")cc1","4-fluoroaryl ketone ArCO–R","Locate the ring position para to the carbonyl.","The aromatic bond to oxygen survives hydride reduction.",
     S("Methoxide substitution","Use NaOMe for aromatic addition–elimination.","COc1ccc(C(=O)"+r+")cc1","Attack at the fluorinated carbon. The para carbonyl stabilizes the intermediate, which expels fluoride."),
     S("O demethylation","Cleave the aryl methyl ether with excess BBr₃ then aqueous workup.","Oc1ccc(C(=O)"+r+")cc1","Bromide attacks the methyl group after O coordination. Hydrolysis gives the phenol."),
     S("Hydride workup","Use excess NaBH₄ then neutral workup.","Oc1ccc(C(O)"+r+")cc1","Add hydride at the carbonyl and protonate to obtain a benzylic alcohol plus phenolic OH."));
   for(const [nu,frag,donor] of [["Ph⁻",ph,"phenylmagnesium bromide"],["HC≡C⁻","C#C","sodium acetylide"]]){
     const incoming=frag==="C#C"?"HC≡C":"Ph";
     route("carbonyl","Carbon transfer with "+donor+R,"O=C"+r,"R–CHO ("+tag+" = "+name+")","Use the indicated carbon anion equivalent for the first arrow.","Do not protonate the oxygen until workup.",
       attack(tag,"H",nu,frag+"C([O-])"+r,"Draw the donor carbon pair toward the aldehyde carbon. Move the carbonyl π pair to oxygen, giving an alkoxide with "+incoming+" attached."),
       proton(incoming+"–CH("+tag+")",frag+"C(O)"+r),
       S("Alcohol oxidation","Oxidize with Dess–Martin periodinane, preserving all C–C bonds.",frag+"C(=O)"+r,"Remove the carbinol H and O–H hydrogen to give a ketone. Preserve both carbon substituents."));
   }
   for(const [nu,g,alcohol] of [["EtO","OCC","ethoxide"],["MeO","OC","methoxide"]]){
     const a=attack(tag,"Cl",nu+"⁻","[O-]C(Cl)("+g+")"+r,"Donate an alkoxide pair to the carbonyl carbon and shift the π pair to oxygen. Retain chloride.");
     const b=collapse(tag,nu,"Cl","O=C("+g+")"+r);
     for(const s of [a,b]){
       s.graph.atoms.find(x=>x.label==="Cl").lp=3;
       s.graph.atoms.find(x=>x.id==="n").lp=s===a?3:2;
     }
     route("acyl","Acyl substitution by "+alcohol+R,"O=C(Cl)"+r,"RCOCl ("+tag+" = "+name+")","Draw addition before elimination.","The ester subsequently accepts two carbon equivalents.",
       a,b,S("Double phenyl transfer","Isolate the ester then use excess PhMgBr and aqueous workup.","OC("+ph+")(c1ccccc1)"+r,"First phenyl addition and alkoxide loss form a ketone. A second phenyl adds before workup yields the tertiary alcohol."));
   }


   route("enolate","Build a branched aldehyde"+R,"CCOC(=O)C"+r,"R–CH₂CO₂Et","Only the α methylene is enolized.","Track which ester carbon becomes CHO.",
     S("α Allylation","Form the ester enolate with LDA then C-alkylate once using allyl bromide.","CCOC(=O)C(CC=C)"+r,"Remove an α proton. The nucleophilic α carbon displaces bromide at allylic CH₂ and retains R."),
     S("Isolated alkene reduction","Hydrogenate C=C only with H₂/Pd.","CCOC(=O)C(CCC)"+r,"Add one equivalent of hydrogen to turn allyl into propyl. Retain the ester."),
     S("Controlled partial reduction","Treat with one equivalent of DIBAL-H at −78 °C and hydrolyze to the aldehyde.","O=CC(CCC)"+r,"Hydride forms a tetrahedral complex. Hydrolysis releases the aldehyde with loss of the ethoxy group."));
   route("enolate","Malonate to amide"+R,"CCOC(=O)C("+r+")C(=O)OCC","diethyl R-substituted malonate","Identify the H flanked by carbonyls.","The central carbon is retained as one carboxyl group departs.",
     S("Benzyl substitution","Use NaOEt then benzyl bromide for C-alkylation.","CCOC(=O)C(C"+ph+")("+r+")C(=O)OCC","Remove the remaining central proton and displace bromide at CH₂Ph. The central carbon now has four carbon neighbors."),
     S("Hydrolysis and heating","Hydrolyze both esters, acidify and heat through decarboxylation.","OC(=O)C(C"+ph+")"+r,"Form the diacid. A cyclic transition state eliminates CO₂ and tautomerization restores the acid with an α hydrogen."),
     S("Primary amide","Activate with SOCl₂ then use excess NH₃.","NC(=O)C(C"+ph+")"+r,"Replace OH by Cl and then substitute NH₂ at the acyl center. The benzyl spacer remains."));
   route("conjugate","Michael to tertiary alcohol"+R,"C=CC(=O)"+r,"CH₂=CH–CO–R","Compare carbon delivery by cuprate and Grignard.","The conjugate step preserves the carbonyl.",
     S("Conjugate addition","React with lithium diethylcuprate then water.","CCCCC(=O)"+r,"Transfer one ethyl to terminal β. Protonating the enolate leaves a four-carbon chain on the ketone."),
     S("Direct addition","Treat with vinylmagnesium bromide and aqueous workup.","CCCCC(O)(C=C)"+r,"Vinyl attacks the ketone directly. Protonation furnishes a tertiary allylic alcohol."),
     S("Alkene hydrogenation","Saturate only C=C under mild conditions.","CCCCC(O)(CC)"+r,"Hydrogenation converts vinyl to ethyl without changing the tertiary alcohol."));
   route("conjugate","Crossed aldol sequence"+R,"O=C"+ar,"4-R-benzaldehyde","Use the nucleophile from acetone.","Only the β hydroxyl leaves during condensation.",
     S("Cold crossed aldol","Add preformed acetone enolate then quench without dehydration.","CC(=O)CC(O)"+ar,"The enolate carbon bonds to the aldehyde carbon. Protonation gives a β-hydroxy ketone."),
     S("Condensation","Warm with dilute base to lose water.","CC(=O)C=C"+ar,"Deprotonate α and eliminate the β hydroxyl to conjugate C=C with C=O."),
     S("Conjugate reduction","Use a conjugate hydride donor such as Stryker’s reagent then water. Reduce only the alkene.","CC(=O)CC"+ar,"Delivery of hydride at β followed by enolate protonation leaves the saturated ketone."));
   route("amines","Reductive amination and acylation"+R,"O=C"+ar,"4-R-benzaldehyde","Trace nitrogen from the primary amine.","Acylating a secondary amine leaves no N–H.",
     S("Imine formation","Use ethylamine and catalytic acid while removing water.","CCN=C"+ar,"Nucleophilic addition gives a carbinolamine. Dehydration gives ArCH=NEt."),
     S("Reduction","Reduce the isolated imine with NaBH₄ and protonate, isolating the free base.","CCNC"+ar,"Hydride adds at imine carbon and proton transfer leaves a secondary amine."),
     S("N acylation","Acylate with propanoyl chloride and base.","CCC(=O)N(CC)C"+ar,"Attack the acyl chloride with N, eliminate chloride and remove the N proton."));
   route("amines","One-carbon deletion"+R,"N#CC"+r,"R–CH₂–C≡N","Track the nitrile carbon through the amide.","Rearrangement shortens the chain by exactly one.",
     S("Partial hydrolysis","Hydrate the nitrile to the primary amide only.","NC(=O)C"+r,"Water addition to the nitrile and tautomerization give RCH₂CONH₂."),
     S("Hofmann rearrangement","Use Br₂/NaOH and heat then isolate the free amine.","NC"+r,"N-bromination and deprotonation permit RCH₂ migration to N. Hydrolyze the isocyanate and lose CO₂."),
     S("Sulfonylation","React with one equivalent p-toluenesulfonyl chloride and base.","Cc1ccc(S(=O)(=O)NC"+r+")cc1","N attacks sulfur, displacing chloride. Deprotonation leaves one N–H."));
   route("spectra","Identify the protected heterocycle"+R,"O=C("+r+")CCC(=O)"+r,"R–CO–CH₂CH₂–CO–R","Use loss of the carbonyl band and appearance of N–H.","Both carbons next to nitrogen carry R.",
     S("Ring assignment","Heat with ammonia. IR loses C=O and gains N–H. Draw the aromatic product.","[nH]1c("+r+")ccc1"+r,"Paal–Knorr condensation joins both carbonyl carbons through NH. Net loss of two waters gives a 2,5-disubstituted pyrrole."),
     S("Protect N","Use NaH then benzyl bromide for N-alkylation. A benzylic CH₂ signal appears.",ph+"Cn1c("+r+")ccc1"+r,"Deprotonate NH then alkylate at N. Benzyl introduces a CH₂ between N and phenyl."),
     S("Confirm the ring","Assume selective exhaustive reduction of the five-membered ring only. Retain N-benzyl.",ph+"CN1C("+r+")CCC1"+r,"Reduce both ring double bonds. Four hydrogens are gained while phenyl remains aromatic."));
   route("spectra","Spectral carbon audit"+R,"O=C"+ar,"4-R-benzaldehyde","Distinguish the carbonyl of a ketone from an ester.","Methylenation increases carbon count.",
     S("Addition","Add MeMgBr then water. The aldehyde proton disappears and an OH band appears.","CC(O)"+ar,"Methyl attacks the aldehyde. Protonate to obtain a secondary alcohol whose methyl couples to CH."),
     S("Oxidation","Oxidize with PCC. The new carbonyl carbon is near 200 ppm.","CC(=O)"+ar,"Remove two hydrogens from the secondary alcohol. The methyl now borders a ketone and has no neighboring methine proton."),
     S("Wittig conversion","Use Ph₃P=CH₂. The carbonyl signal disappears and two terminal vinyl protons appear.","C=C(C)"+ar,"Form and fragment the oxaphosphetane. Replace the carbonyl oxygen by terminal CH₂ while retaining methyl."));
 }
})();

