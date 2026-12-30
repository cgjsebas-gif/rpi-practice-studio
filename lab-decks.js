// Lab decks remain separate from the five course banks. The first ten recall
// positions are stable because earlier backups use those numeric keys.
window.LabDecks=(()=>{
 const recall=[],physics=[],synthesis=[];
 const calc="calculus-2-",org="organic-chemistry-2-";
 function cards(text){
   for(const line of text.trim().split("\n")){
     const [id,q,a]=line.split("|");
     const hub=id.replace(/^c:/,calc).replace(/^o:/,org);
     recall.push({hub,q,a});
   }
 }
 cards(`derivatives|Differentiate ln(1 + x²).|2x/(1+x²). Divide the inner derivative by the positive argument.
c:parts|Integrate x eˣ dx.|x eˣ − eˣ + C. Differentiate x and integrate eˣ in the parts formula.
energy|What work does a constant force F do over displacement d at angle θ to it?|Fd cos θ. Project the force onto the displacement.
angular-momentum|Give the angular momentum of a particle about a fixed origin.|r × mv. Measure r from that origin and apply the right-hand rule in that order.
substitution|Give conditions favoring SN2 on an unhindered primary bromide.|A strong nucleophile in a polar aprotic solvent, for example NaCN in DMSO. Backside attack competes well with elimination for a weak base.
reactions|How does hydroboration–oxidation hydrate propene?|BH₃·THF then H₂O₂/OH⁻. B adds to the end carbon and oxidation replaces it with OH with retention, giving syn addition and propan-1-ol.
c:alternating|What follows when the limiting absolute ratio is one?|The ratio test is inconclusive. Both 1/n and 1/n² give this limit, yet their series diverge and converge respectively.
c:taylor|Give the series for ln(1+x) through degree four.|x − x²/2 + x³/3 − x⁴/4. Integrate 1 − x + x² − x³ termwise from zero.
o:acyl|Which reagent converts an acid chloride to a ketone by methyl transfer?|Lithium dimethylcuprate. Acyl substitution delivers one methyl. Excess methyl Grignard adds again.
o:enolate|How do you favor the kinetic enolate of an unsymmetrical ketone?|Add ketone to LDA in THF at −78 °C and trap promptly. The more accessible α site typically reacts faster.
functions|Solve ln(x−1)+ln(x+1)=ln 8 over the reals.|Both arguments require x>1. Multiplication gives x²−1=8, so only 3 survives.
functions|Find arcsin(sin(5π/6)).|π/6. The sine is 1/2 and the inverse returns an angle in [−π/2,π/2].
limits|Find the limit of sin(5x)/x as x approaches zero in radians.|5. Factor out 5 to leave sin(5x)/(5x), which tends to 1.
limits|Find lim as x→∞ of √(x²+4x)−x.|Multiply by the conjugate. Divide 4x and the new denominator by x to obtain 4/(1+1)=2.
continuity|When can a discontinuity at x=a be removed?|The two-sided limit exists and is finite. Assign f(a) that value to restore continuity.
derivatives|Differentiate arcsin(3x) on its open real domain.|3/√(1−9x²) for −1/3<x<1/3. Multiply the inverse-sine derivative by 3.
critical|What does a change of f′ from negative to positive at an interior point of continuity imply?|A local minimum. The function decreases into the point and increases afterward.
critical|Does f″(0)=0 establish an inflection point?|No. For x⁴, f″=12x² stays nonnegative. Look for a change of concavity.
related|Express a sphere’s volume rate in terms of radius and radial speed.|Differentiate V=4πr³/3 in time to get dV/dt=4πr² dr/dt.
approximation|State the mean value theorem including its hypotheses.|Continuity on [a,b] and differentiability on (a,b), a<b, give an interior c with f′(c)=(f(b)−f(a))/(b−a).
approximation|Linearize √x at x=9 and estimate √9.12.|The slope is 1/6. Use 3+(x−9)/6 to get 3.02.
integration|Integrate 2x/(x²+4) dx.|With u=x²+4, du=2x dx. Integrate 1/u to obtain ln(x²+4)+C since u>0.
integration|Integrate sec²(4x) dx on a continuous branch.|tan(4x)/4+C. Divide by 4 to cancel the inner derivative.
integral-apps|Find the area between y=x and y=x² on [0,1].|The line lies above the parabola. Integrating x−x² gives 1/2−1/3=1/6.
lhopital|When can you apply L’Hôpital directly to a quotient?|First establish 0/0 or an infinite-over-infinite form. Require differentiability nearby, denominator derivative nonzero there and a derivative-ratio limit, possibly infinite.
sigma|Evaluate the sum of 2k−1 from k=1 to n.|Twice n(n+1)/2 minus n gives n².
ftc|Differentiate the integral of cos(t²) from x to x².|Upper contribution 2x cos(x⁴) minus lower contribution cos(x²), by the chain rule.
ftc|If F′=f and f is continuous on [a,b], what is its definite integral there?|F(b)−F(a). Subtract the starting antiderivative value so any additive constant cancels.
measurement|Convert 1.20 g/cm³ to kg/m³.|1.20×10³ kg/m³. Divide the gram factor 10⁻³ by the cubic-centimeter factor 10⁻⁶.
vectors|What is the scalar projection of A onto nonzero B?|A·B/‖B‖. Dot A with the unit vector along B, retaining the sign.
vectors|Find the direction of (−3,3) counterclockwise from +x.|135°. Equal magnitudes give a 45° reference angle in quadrant II.
kinematics|Which constant-acceleration relation eliminates time in one dimension?|v²=v₀²+2aΔx. Combine the velocity change with displacement from the average velocity.
kinematics|At the peak of ideal projectile motion, what vanishes?|Only the vertical velocity must vanish. Horizontal velocity is constant and acceleration remains downward at g.
forces|How large is static friction before slipping?|It adjusts to prevent slip, with magnitude at most μₛN. Equality occurs at impending sliding in the ideal model.
forces|What is the normal force on a mass m on a fixed slope θ with gravity and contact only?|mg cos θ. Normal acceleration is zero, so balance the perpendicular weight component.
circular|At constant speed v on a circle of radius r, what is the acceleration?|v²/r toward the center. The velocity direction changes even when its magnitude stays fixed.
energy|What is the work done by a Hooke spring from x₁ to x₂?|k(x₁²−x₂²)/2. Integrate −kx from x₁ to x₂.
momentum|Find the shared velocity after a 1D sticking collision with negligible external impulse.|(m₁v₁+m₂v₂)/(m₁+m₂). Add signed momenta, then divide by the combined mass.
momentum|What is the signed area under a net force versus time graph?|Impulse, equal to Δp. Integrate dp/dt over the interval.
rotation|State the parallel-axis theorem.|I=Icm+Md² for parallel axes separated by d, with one through the center of mass.
torque|How is torque about a pivot computed and signed in the plane?|τz=xFy−yFx using position relative to the pivot. Positive is counterclockwise with +z out of the page.
angular-momentum|A skater halves axial inertia with zero external axial torque. What happens to angular speed?|It doubles because Iω stays constant. Internal work supplies the extra kinetic energy.
gravitation|Give circular orbital speed at distance r from a point mass M.|√(GM/r). Equate GMm/r² to mv²/r.
oscillations|What period does an ideal horizontal mass–spring oscillator have?|2π√(m/k). Compare x″=−kx/m with x″=−ω²x and use T=2π/ω.
waves|Give the allowed frequencies of a uniform string fixed at both ends.|fₙ=nv/(2L) for n=1,2,… . Fit n half-wavelengths into L and use f=v/λ.
fluids|What is the gauge pressure at depth h below a liquid surface open to air?|ρgh for constant density and g. Subtract atmospheric pressure from the absolute value.
structure|What orbitals form the π bond of ethene?|Parallel unhybridized p orbitals on two sp² carbons overlap side-on.
groups|Name CH₃CH₂COOCH₃.|Methyl propanoate. Name the O-bound methyl first, then the three-carbon acid component.
acids|Which way does HA+B⁻ ⇌ A⁻+HB favor when pKa(HB) exceeds pKa(HA) by 4 in the same solvent?|Products. K≈10⁴ because proton transfer favors the weaker acid HB.
acids|Why is phenol more acidic than cyclohexanol?|Phenoxide can delocalize negative charge into the ring. The saturated alkoxide lacks this resonance stabilization.
resonance|What must remain fixed between resonance contributors?|Nuclear positions, connectivity of the atomic skeleton, total charge and total electrons. Redistribute π electrons and lone pairs.
conformations|Which methylcyclohexane chair is lower in energy and why?|Equatorial methyl avoids the two axial 1,3 interactions present with axial methyl.
stereo|With priority 4 pointing toward you, what configuration does a clockwise 1→2→3 trace give?|S. Reverse the apparent clockwise R assignment because the lowest priority points forward.
stereo|What makes a double bond Z?|Rank substituents separately at each end by CIP. The higher-priority groups lie on the same side.
reactions|How does Br₂ in an inert non-nucleophilic solvent add to cyclohexene?|A bromonium ion opens by backside bromide attack, giving trans-1,2-dibromocyclohexane as a racemate.
alkynes|How can you make cis-but-2-ene from but-2-yne?|H₂ and Lindlar catalyst. Syn addition on the poisoned surface stops at the cis alkene.
alkynes|What carbonyl forms on Hg²⁺-catalyzed acidic hydration of propyne?|Acetone. The Markovnikov enol tautomerizes to the methyl ketone.
substitution|What geometry does a concerted E2 elimination generally favor?|Anti-periplanar β C–H and C–leaving-group bonds. A chair requires a trans-diaxial pair for this geometry.
spectra|Which IR features distinguish a typical carboxylic acid from a saturated ketone?|Look for a very broad acid O–H near 2500–3300 cm⁻¹ alongside C=O near 1710 cm⁻¹. Both can have a carbonyl band.
spectra|Why does the methyl of a simple ethyl group often give a triplet in proton NMR?|Two equivalent adjacent protons give n+1=3 lines with a 1:2:1 pattern under first-order coupling.
carbonyls|What does PCC in dry solvent give from butan-1-ol?|Butanal. Oxidation removes two H atoms and dry conditions limit aldehyde hydration and further oxidation.
carbonyls|Which reagent converts acetone to tert-butanol by carbon addition?|CH₃MgBr then aqueous workup. Methyl adds to the carbonyl and protonation gives the tertiary alcohol.
aromatics|Why does chlorobenzene direct ortho/para yet react slowly in EAS?|Inductive withdrawal deactivates the ring, while lone-pair donation stabilizes ortho and para σ complexes.
c:parts|Integrate ln x dx for x>0.|Use u=ln x and dv=dx. Subtract the integral of 1 from x ln x to obtain x ln x−x+C.
c:trig|Which substitution simplifies √(a²−x²) for a>0?|x=a sin θ with θ in [−π/2,π/2]. Nonnegative cosine gives a cos θ and dx=a cos θ dθ.
c:trig|Integrate sin³x cos x dx.|Use u=sin x. Integrating u³ du gives sin⁴x/4+C.
c:fractions|What is the real partial-fraction form for 1/[(x−1)²(x²+1)]?|A/(x−1)+B/(x−1)²+(Cx+D)/(x²+1). Keep both repeated powers and a linear numerator over the quadratic.
c:improper|When does the integral of x^(−p) from 1 to infinity converge?|Only for p>1. The power at the upper limit vanishes then, leaving 1/(p−1). The p=1 logarithm diverges.
c:improper|Does the integral of 1/x from −1 to 1 converge?|No. The left and right improper integrals diverge separately. Symmetric cancellation gives only a principal value.
c:volume|What volume comes from revolving y=√x down to the axis on [0,4] about the x-axis?|Disks have area πx. Integration from 0 to 4 gives 8π.
c:comparison|Give the sum of an infinite geometric series starting at a with ratio r of magnitude below 1.|a/(1−r). The tail power rⁿ tends to zero in the finite sum.
c:comparison|What does a zero limit of the terms tell you about series convergence?|It is necessary and insufficient. The harmonic series diverges even though 1/n tends to zero.
c:alternating|How do you bound an alternating series remainder with decreasing magnitudes tending to zero?|After n terms the absolute error is bounded by the magnitude of term n+1 since successive partial sums bracket the sum.
c:power|Where does the sum of xⁿ/n from n=1 converge?|[−1,1). The radius is 1. At −1 use the alternating test, at 1 the harmonic series diverges.
c:power|Differentiate the geometric power series for 1/(1−x).|For −1<x<1 the sum of n x^(n−1) from n=1 equals 1/(1−x)². Termwise differentiation holds inside the radius.
c:taylor|State the Lagrange bound after degree n around a.|If the absolute (n+1)st derivative is at most M on the segment, error ≤ M times the distance to a raised to n+1 divided by (n+1)!.
c:polar|Give the area swept once by a polar curve from α to β.|Integrate r(θ)²/2 from α to β by summing infinitesimal sectors. Avoid retracing.
c:vectors|Find a normal to the plane spanned by independent vectors u,v.|Use u × v, nonzero and perpendicular to both. Any nonzero scalar multiple also works.
c:partials|State the chain rule for z=f(x(t),y(t)) with f differentiable.|dz/dt=fₓ x′+fᵧ y′. Add both coordinate contributions at the current point.
c:partials|Find the tangent plane to z=f(x,y) at (a,b) for differentiable f.|z=f(a,b)+fₓ(a,b)(x−a)+fᵧ(a,b)(y−b). The partials give the two slopes.
o:diels|What conformation must a conjugated diene access for normal Diels–Alder closure?|s-cis about the central single bond, bringing the termini close enough to form both new σ bonds.
o:diels|What happens to cis substituents on a dienophile during concerted thermal Diels–Alder addition?|They remain cis because both bonds form on the same face of the dienophile.
o:aromatic|Which lone pair contributes to the aromatic sextet in pyrrole versus pyridine?|Pyrrole N contributes two p electrons alongside four from the double bonds. Pyridine’s lone pair is in-plane and outside the sextet.
o:aromatic|Why is planar square cyclobutadiene antiaromatic in the simple Hückel model?|Its continuous cyclic array contains four π electrons, fitting 4n with n=1.
o:eas|How do you install a straight propyl group on benzene without carbocation rearrangement?|Acylate with propanoyl chloride/AlCl₃, work up, then reduce C=O to CH₂ by Wolff–Kishner reduction. The three-carbon skeleton stays intact.
o:eas|Why is nitrobenzene meta directing?|Ortho and para attack place positive charge at the nitro-bearing carbon in a σ-complex contributor. Meta attack avoids this instability.
o:nas|Which placement of NO₂ activates aryl fluoride for classical addition–elimination SNAr?|Ortho or para. The anionic addition intermediate can delocalize charge onto the nitro group.
o:nas|How can you replace aniline NH₂ by CN?|Diazotize with NaNO₂/HCl at 0–5 °C then use CuCN. Nitrogen departs and cyanide attaches through carbon.
o:carbonyl|Which Wittig reagent converts cyclohexanone to methylenecyclohexane?|Ph₃P=CH₂. Replace C=O with C=CH₂ while oxygen forms triphenylphosphine oxide.
o:carbonyl|What protects an aldehyde during a Grignard step?|Form a cyclic acetal with ethylene glycol and catalytic acid while removing water. After the basic reaction and workup, aqueous acid restores the aldehyde.
o:acyl|Why does basic ester hydrolysis yield carboxylate before acid workup?|The tetrahedral intermediate expels alkoxide, which deprotonates the acid. The carboxylate resists reverse attack.
o:enolate|What happens to a substituted malonic acid HOOC–CH(R)–COOH upon thermal decarboxylation?|Loss of CO₂ followed by tautomerization yields RCH₂COOH. One carboxyl carbon remains.
o:conjugate|What does lithium dimethylcuprate give with cyclohex-2-en-1-one after workup?|3-Methylcyclohexanone. Methyl adds at β and protonation restores the ketone through the enolate.
o:conjugate|What forms on aldol addition of acetaldehyde to itself before dehydration?|3-Hydroxybutanal. The enolate α carbon bonds to the other aldehyde carbon and its oxygen is protonated.
o:amines|What product follows reductive amination of acetone with methylamine and selective iminium reduction?|N-Methylpropan-2-amine. The carbonyl carbon becomes CH bonded to NHCH₃ and two methyl groups.
o:amines|What carbon change accompanies the Hofmann rearrangement of a primary amide?|RCONH₂ becomes RNH₂. Migration forms an isocyanate, then hydrolysis and decarboxylation remove the carbonyl carbon.
o:spectra|Which site normally undergoes electrophilic attack in unsubstituted furan?|C2 or equivalent C5. The α σ complex has more resonance stabilization than the β alternative.
o:spectra|An aromatic aldehyde shows a proton near 10 ppm. What changes on NaBH₄ reduction and workup?|ArCHO becomes ArCH₂OH. The aldehyde proton and carbonyl IR band disappear and benzylic CH₂ and O–H signals appear.`);


 cards(`lhopital|Find the limit of (eˣ−1−x)/x² as x→0.|The form is 0/0. L’Hôpital gives (eˣ−1)/(2x), still 0/0. L’Hôpital again gives eˣ/2, tending to 1/2.
aromatics|How can you convert toluene into benzoic acid?|Use hot aqueous permanganate then acidify. The benzylic carbon has hydrogens and is oxidized to carboxylate before protonation.`);
 // Each step carries its unit and a worked relation. SI throughout.
 const {sin,cos,PI,sqrt,hypot}=Math;
 function model(hub,title,q,arrows,steps,givens){
   physics.push({hub,title,q,arrows,steps,givens});
 }
 for(let i=0;i<7;i++){
   const m=i+2,t=i+1,F=20+5*i,r=i+2,v=i+3,a=i%2?-2:3;
   const angle=[30,45,60,120,135,150,330][i],θ=angle*PI/180;
   const L=10+i*3,W=6+i,H=4+i,rho=2+i;
   model("measurement","Density audit",`A rectangular solid measures ${L} × ${W} × ${H} cm and has a mass of ${rho*L*W*H} g. Convert its volume, then determine its density. Use nominal values.`,[],
     [["Volume (m³)",L*W*H/1e6,"Multiply the three lengths and use (10⁻²)³."],["Density (kg/m³)",rho*1000,"Divide mass in kilograms by volume in cubic meters."]],[L,W,H,rho*L*W*H]);
   model("vectors","Resultant displacement",`Travel ${F} m at ${angle}° from +x, then ${v} m due west. Plot the two legs as free vectors and calculate the resultant.`,
     [["First leg",angle],["Second leg",180]],[["Net x (m)",F*cos(θ)-v,"First length times cos θ minus the westward distance."],["Net y (m)",F*sin(θ),"Only the first leg contributes length times sin θ."],["Distance from start (m)",hypot(F*cos(θ)-v,F*sin(θ)),"Take the square root of the sum of squared net components."]],[F,angle,v]);
   model("kinematics","Runway motion",`At t=0 a cart moves right at ${v} m/s. Its acceleration is ${a} m/s² for ${t} s. Show initial velocity and acceleration. Use signed displacement even if the cart turns.`,
     [["Initial velocity",0],["Acceleration",a>0?0:180]],[["Final velocity (m/s)",v+a*t,"Add at to the initial velocity."],["Displacement (m)",v*t+a*t*t/2,"Multiply mean velocity (v₀+v₁)/2 by time."]],[v,a,t]);
   const pull=[30,45,60,0,330,315,300][i],rad=pull*PI/180;
   model("forces","Crate and lever",`A crate slides right on a rough level floor under gravity and a ${F} N pull at ${pull}°. Show all four forces. Then apply only that pull at the right end of a horizontal ${r} m bar pivoted on the left.`,
     [["Pull",pull],["Weight",270],["Normal",90],["Friction",180]],[["Pull x (N)",F*cos(rad),"Project along +x using cosine."],["Pull y (N)",F*sin(rad),"Project along +y using sine."],["Torque (N·m)",r*F*sin(rad),"The lever extends along +x, so τz=rFy."]],[F,pull,r]);
   const pos=(i%4)*90;
   model("circular","Circular test track",`A ${m} kg puck moves counterclockwise at constant ${v} m/s around a circle of radius ${r} m. Its position angle from the center is ${pos}°. Draw velocity and net force.`,
     [["Velocity",(pos+90)%360],["Net force",(pos+180)%360]],[["Angular speed (rad/s)",v/r,"Divide tangential speed by radius."],["Inward force (N)",m*v*v/r,"The inward acceleration v²/r requires force mv²/r."]],[m,v,r,pos]);
   const k=100+50*i,x=(i+2)/10;
   model("energy","Spring launcher",`A ${m} kg block starts at rest ${i+2}0 cm left of equilibrium on a horizontal spring of stiffness ${k} N/m. Ignore friction. Draw the initial spring force and velocity at the first equilibrium crossing.`,
     [["Initial spring force",0],["Crossing velocity",0]],[["Initial spring energy (J)",k*x*x/2,"Use ½kx² with displacement in meters."],["Crossing speed (m/s)",x*sqrt(k/m),"Set spring energy equal to ½mv² and take the positive root."]],[m,k,i+2]);
   model("momentum","Docking impact",`A ${m} kg cart moves right at ${v} m/s into a 2 kg cart moving left at 2 m/s. They stick with negligible external impulse. Plot the impulse on each cart.`,
     [["On first",180],["On second",0]],[["System momentum (kg·m/s)",m*v-4,"Add both signed momenta before impact."],["Final velocity (m/s)",(m*v-4)/(m+2),"Divide conserved momentum by total mass."],["Impulse on first (N·s)",-2*m*(v+2)/(m+2),"Multiply its velocity change by its mass."]],[m,v]);
   model("rotation","Flywheel spin-up",`A uniform solid disk of mass ${m} kg and radius ${r} m starts from rest with constant angular acceleration ${a} rad/s² for ${t} s about its central symmetry axis. At the rightmost point draw the final tangential velocity and tangential acceleration.`,
     [["Velocity",a>0?90:270],["Tangential acceleration",a>0?90:270]],[["Inertia (kg·m²)",m*r*r/2,"Use ½MR² for a solid disk."],["Final ω (rad/s)",a*t,"Integrate constant angular acceleration from rest."],["Kinetic energy (J)",m*r*r*a*a*t*t/4,"Substitute I and ω into ½Iω²."]],[m,r,a,t]);
   model("torque","Offset load",`A force of ${F} N acts at ${angle}° at the top of a vertical lever ${r} m above a fixed pivot. System inertia is ${m} kg·m² about the pivot. Ignore other torques.`,
     [["Lever arm vector",90],["Force",angle]],[["Force x (N)",F*cos(θ),"Project onto the horizontal axis."],["Signed torque (N·m)",-r*F*cos(θ),"τz=xFy−yFx with x=0."],["Angular acceleration (rad/s²)",-r*F*cos(θ)/m,"Divide net torque by the given inertia."]],[F,angle,r,m]);
   model("angular-momentum","Off-axis particle",`A ${m} kg particle at (${r}, 0) m travels at ${v} m/s at ${angle}°. Draw position and momentum, then compute angular momentum about the origin.`,
     [["Position",0],["Momentum",angle]],[["Momentum y (kg·m/s)",m*v*sin(θ),"Multiply mass by the vertical velocity component."],["Lz (kg·m²/s)",r*m*v*sin(θ),"Take xpy−ypx. Here y is zero."]],[m,r,v,angle]);
   const R=(7+i)*1e6,mu=3.986e14;
   model("gravitation","Satellite insertion",`A satellite is at position angle ${pos}° on a clockwise circular orbit of radius ${7+i} million meters. Take GM=3.986×10¹⁴ m³/s². Draw its velocity and gravitational acceleration.`,
     [["Velocity",(pos+270)%360],["Gravity",(pos+180)%360]],[["Acceleration magnitude (m/s²)",mu/R**2,"Apply GM/r² using the center-to-center distance."],["Orbital speed (m/s)",sqrt(mu/R),"Set v²/r equal to gravitational acceleration."]],[R,pos]);
   const z=i%2?-.12:.12;
   model("oscillations","Spring phase",`A horizontal mass of ${m} kg oscillates with amplitude 0.20 m and k=${k} N/m. At x=${z} m it moves toward equilibrium. Draw its velocity and acceleration.`,
     [["Velocity",z>0?180:0],["Acceleration",z>0?180:0]],[["ω (rad/s)",sqrt(k/m),"Compare x″=−kx/m with the oscillator equation."],["Acceleration (m/s²)",-z*k/m,"Use the signed displacement in −ω²x."],["Speed (m/s)",.16*sqrt(k/m),"Conservation of energy gives ω√(A²−x²)."]],[m,k,z]);
   const harmonic=i+1;
   model("waves","String resonance",`A string of length ${r} m is fixed at both ends. Wave speed is ${F} m/s. Show the propagation directions of the incident right-going wave and its reflection. Find harmonic ${harmonic}.`,
     [["Incident",0],["Reflected",180]],[["Wavelength (m)",2*r/harmonic,"Fit n half-wavelengths into the length."],["Frequency (Hz)",harmonic*F/(2*r),"Divide speed by wavelength."]],[r,F,harmonic]);
   model("fluids","Venturi pressure drop",`Water (1000 kg/m³) flows steadily rightward through a horizontal ideal pipe that narrows from ${2*r} cm diameter to ${r} cm. Inlet speed is ${t} m/s. Assume sufficient inlet pressure. Plot velocity and net pressure force in the narrowing region.`,
     [["Velocity",0],["Pressure force",0]],[["Outlet speed (m/s)",4*t,"Continuity gives v₂=v₁(D₁/D₂)²."],["Inlet minus outlet pressure (Pa)",7500*t*t,"Bernoulli at equal heights gives ½ρ(v₂²−v₁²)."]],[2*r,r,t]);
 }
 model("forces","Incline rescue","A 5 kg block slides uphill along a ramp rising 30° to the right. A rope pulls uphill parallel to the ramp. Kinetic friction coefficient is 0.20 and g=9.8 m/s². Require constant speed.",[["Rope",30],["Weight",270],["Normal",120],["Friction",210]],[["Normal (N)",49*sqrt(3)/2,"Balance perpendicular forces using mg cos 30°."],["Tension (N)",24.5+4.9*sqrt(3),"Add downhill gravity mg sin 30° and kinetic friction 0.20N."]],[]);
 model("torque","Beam balance","A uniform 4 m horizontal beam extends right from a left hinge. Its weight is 120 N and a 60 N load hangs 3 m from the hinge. A vertical cable supports the right end. Find the cable tension for equilibrium.",[["Weight",270],["Cable",90]],[["Combined weight torque (N·m)",-420,"Both loads turn clockwise. Use −120×2−60×3."],["Cable tension (N)",105,"Balance the moment using a 4 m arm."]],[]);

 const byId=new Map(bank.map(p=>[p.id,p]));
 function route(id,q,answer,b,c,why){
   const p=byId.get(id);
   if(!p?.path)throw Error("Missing lab pathway "+id);
   const key=(synthesis.length*7+Math.floor(synthesis.length/5))%3;
   const options=[b,c];options.splice(key,0,answer);
   synthesis.push({hub:p.hub,q,options,key,why,id});
 }
 route(org+"diels-advanced-allyl","Buta-1,3-diene → 1-bromobut-2-ene by ionic 1,4 addition. Select the reagent and trace only this pathway.","HBr without peroxides","Br₂","H₂ / Pd","Protonation generates an allylic cation. Remote bromide capture gives the internal alkene. Br₂ adds two halogens and H₂ supplies no bromine.");
 route(org+"carbonyl-advanced-cyanide","Benzaldehyde → PhCH(OH)CN","Cyanide addition then protonation","NaBH₄ then water","CH₃MgBr then water","Install a nitrile carbon and protonate the alkoxide. Hydride and methyl donors cannot supply nitrogen.");
 route(org+"carbonyl-advanced-acetylide","Butan-2-one → 3-methylpent-1-yn-3-ol","Sodium acetylide then water","NaBH₄ then water","H₂ / Pd","Carbon attack installs a two-carbon alkyne, then protonation gives the alcohol. Reductions cannot extend the skeleton.");
 // Paired route briefs. The gate tests synthetic planning before revealing
 // the linked bank's drawings, intermediates and electron-flow tasks.
 const briefs=`reactions|RCH₂CH₂CH=CH₂ → terminal aldehyde at the former alkene end|BH₃·THF, H₂O₂/OH⁻ → dry PCC|Oxymercuration–reduction → PCC|H₂/Pd → PCC|Install terminal OH and oxidize once. Internal hydration leads to a ketone and saturation leaves no alcohol.
reactions|RCH₂CH₂CH=CH₂ → methyl ketone without rearrangement|Aqueous oxymercuration–reduction → PCC|Hydroboration–oxidation → PCC|H₂/Pd → PCC|Place OH on the inner carbon and oxidize. Terminal OH gives an aldehyde and simple saturation removes the handle.
alkynes|RCH₂CH₂C≡CH → terminal primary alcohol via an aldehyde|Disiamylborane, H₂O₂/OH⁻ → NaBH₄, water|HgSO₄, aqueous acid → NaBH₄|H₂, Lindlar → NaBH₄|Terminal oxygen placement gives an aldehyde after tautomerization. Mercury gives a ketone and partial hydrogenation gives no carbonyl.
alkynes|RCH₂CH₂C≡CH → secondary alcohol via a methyl ketone|HgSO₄, aqueous acid → NaBH₄, water|Bulky hydroboration–oxidation → NaBH₄|Na, liquid NH₃ → NaBH₄|Internal hydration gives the ketone for reduction. Terminal hydration gives a primary alcohol after reduction and a plain alkene resists borohydride.
substitution|R(CH₂)₃Br → carboxylic acid with one additional carbon|NaCN in DMSO → hot aqueous acid|NaOH → chromic acid|NaI → water|SN2 forms a new C–C bond to cyanide. Hydrolyze the nitrile completely. Neither competing route adds carbon.
substitution|R(CH₂)₃OH → primary iodide via the bromide|PBr₃ → NaI in acetone|PBr₃ → NaCN|PCC → NaI|First replace OH with Br and then exchange halide. Cyanide lengthens the chain and oxidation removes the alcohol.
carbonyls|R(CH₂)₃OH → aldehyde → acid of unchanged carbon count|Dry PCC → aqueous chromic acid|Dry PCC → NaBH₄|Dry PCC → CH₃MgBr, water|Dry oxidation stops at CHO and aqueous oxidation proceeds to acid. Hydride reverses the first step and methyl transfer adds carbon.
carbonyls|RCH₂CH₂CHO → methyl ketone with one extra carbon|CH₃MgBr, workup → PCC|NaBH₄ → PCC|Ethylmagnesium bromide, workup → PCC|Methyl transfer gives a secondary alcohol for oxidation. Hydride adds no carbon and ethyl adds two.
diels|CH₂=C(R)CH=CH₂ → six-membered monoalkene → open chain HOCH₂(CH₂)₄CH(OH)R|Ethene under cycloaddition conditions → reductive ozonolysis → excess NaBH₄, water|Ethene cycloaddition → hydrogenation → NaBH₄|Ethene cycloaddition → reductive ozonolysis → PCC|Cleave the surviving double bond to two carbonyls and reduce both. Hydrogenation blocks cleavage and PCC cannot reduce them.
diels|CH₂=C(R)CH=CH₂ → saturated cyclohexane with adjacent cis carboxyl groups|Maleic anhydride cycloaddition → hot water → H₂/Pd|Ethene cycloaddition → hot water → H₂/Pd|Maleic anhydride cycloaddition → water → excess LiAlH₄, workup|The cis dienophile carries both acyl units. Open the anhydride and saturate the ring. Ethene lacks the units and strong hydride reduces the acids.
aromatic|Pyridine-4-carbaldehyde → 4-[CH(OAc)R]piperidine. Assume selective carbonyl addition and selective ring saturation.|Excess RMgBr, workup → Ac₂O/base → selective ring hydrogenation|NaBH₄ → Ac₂O/base → ring hydrogenation|RMgBr, workup → PCC → ring hydrogenation|Add R to CHO, acetylate OH and saturate pyridine. Hydride omits R and PCC produces a ketone rather than acetate.
aromatic|OHCCH₂CH₂COR → N-benzyl-2-R-pyrrole through an N anion|NH₃, mild acid, heat → NaH → benzyl bromide|NH₃, heat → NaH → bromobenzene|Methylamine, heat → NaH → benzyl bromide|Ammonia supplies NH for deprotonation and benzylic substitution. Aryl bromide resists SN2 and methylamine blocks nitrogen.
eas|PhCOR → meta-amino benzylic alcohol ArCH(OH)R|Nitrate ring → Fe/HCl then base → NaBH₄, water|NaBH₄ → ring nitration → Fe/HCl|Ring nitration → NaBH₄ alone|Use the meta-directing acyl group first. Reduce nitro to amino before hydride addition. Early carbonyl reduction removes meta direction and ordinary NaBH₄ alone leaves nitro intact.
eas|4-R-aniline → monobromide ortho to NH₂ via removable N protection|Ac₂O → controlled electrophilic monobromination → amide hydrolysis and neutralization|Ac₂O → NBS under radical side-chain conditions → hydrolysis|Ac₂O → ring nitration → hydrolysis|Protect the amine. Para is occupied so brominate the equivalent ortho sites selectively, then deprotect. Radical conditions target benzylic C–H and nitration installs no Br.
nas|4-R-aniline → 4-R-C₆H₄CH₂NHSO₂Ph|Cold diazotization, CuCN → LiAlH₄, workup → PhSO₂Cl/base|Cold diazotization, CuCl → LiAlH₄ → PhSO₂Cl|PhSO₂Cl/base alone|Nitrile reduction retains the new carbon as CH₂. Chloride supplies no carbon and direct protection omits the spacer.
nas|4-F-C₆H₄COR → para-hydroxy benzylic alcohol via an aryl methyl ether|NaOMe → BBr₃, water → excess NaBH₄, workup|NaOMe → NaBH₄ only|NaBH₄ → NaOMe → BBr₃|Use the para carbonyl to activate fluoride substitution, demethylate, then reduce. Borohydride leaves the ether intact and premature reduction removes activation.
carbonyl|RCHO → phenyl ketone via an alkoxide|PhMgBr → water → Dess–Martin oxidation|MeMgBr → water → Dess–Martin oxidation|NaBH₄ → water → PCC|Phenyl attacks, protonate oxygen, then oxidize the secondary alcohol. Methyl and hydride cannot supply phenyl.
carbonyl|RCHO → RC(O)C≡CH via a propargylic alcohol|Sodium acetylide → water → Dess–Martin oxidation|Ethylmagnesium bromide → water → PCC|Vinylmagnesium bromide → water → PCC|Add ethynyl and protonate before oxidation. Ethyl and vinyl give the wrong degree of unsaturation.
acyl|RCOCl → ethyl ester → RC(OH)(Ph)₂|Ethoxide, isolate ester → excess PhMgBr, workup|Methoxide, isolate ester → excess PhMgBr, workup|Ethoxide → excess MeMgBr, workup|Ethoxide adds and chloride leaves. Two phenyl additions are needed. Methoxide gives the wrong intermediate and methyl transfer misses both phenyl groups.
acyl|RCOCl → methyl ester → RC(OH)(Ph)₂|Methoxide, isolate ester → excess PhMgBr, workup|Ethoxide, isolate ester → excess PhMgBr, workup|Methoxide → excess MeMgBr, workup|Methoxide adds and chloride leaves. Ethoxide changes the required ester and methyl transfer cannot install phenyl.
enolate|RCH₂CO₂Et → RCH(CH₂CH₂CH₃)CHO through an allylated ester|LDA, allyl bromide → mild H₂/Pd → cold DIBAL-H, hydrolysis|LDA, methyl iodide → cold DIBAL-H, hydrolysis|LDA, allyl bromide → H₂/Pd → excess LiAlH₄, workup|Allyl adds three carbons. Saturate and partially reduce the ester. Methyl is too short and excess strong hydride gives an alcohol.
enolate|EtO₂CCH(R)CO₂Et → RCH(CH₂Ph)CONH₂|NaOEt, benzyl bromide → hydrolyze, acidify and heat → SOCl₂ then excess NH₃|NaOEt, bromobenzene → hydrolysis and heat → SOCl₂ then NH₃|NaOEt, benzyl bromide → hydrolysis and heat → LiAlH₄, workup|Alkylate at carbon, decarboxylate and amidate. Aryl bromide resists SN2 and hydride would yield alcohol.
conjugate|CH₂=CHCOR → tertiary alcohol bearing R, n-butyl and ethyl via a saturated ketone|Et₂CuLi, water → vinylmagnesium bromide, workup → selective alkene hydrogenation|Et₂CuLi, water → NaBH₄ → H₂/Pd|Me₂CuLi, water → vinylmagnesium bromide, workup → H₂/Pd|Conjugate ethyl transfer builds butyl. Direct vinyl addition then saturation supplies ethyl. Hydride omits vinyl and methyl cuprate makes propyl.
conjugate|4-R-benzaldehyde → ArCH₂CH₂COCH₃ through an enone|Acetone enolate, quench → base and warmth → selective 1,4 hydride reduction, water|Acetone enolate, quench → base and warmth → selective 1,2 reduction|NaBH₄ then water|Aldol addition and dehydration create the enone. Reduce its alkene, since direct hydride reduction consumes the carbonyl and initial reduction prevents coupling.
amines|4-R-benzaldehyde → ArCH₂N(Et)COEt|Ethylamine, remove water → reduce imine → propanoyl chloride/base|Methylamine, remove water → reduce imine → propanoyl chloride/base|Ethylamine, remove water → reduce imine → acetyl chloride/base|The imine supplies N-ethyl and reduction gives a secondary amine. Acylate with the three-carbon chloride. Methylamine and acetyl chloride each leave one group short.
amines|RCH₂CN → RCH₂NHTs with loss of one carbon|Hydrate to amide → Br₂/NaOH, heat → TsCl/base|LiAlH₄, workup → TsCl/base|Complete acid hydrolysis → TsCl/base|The primary amide rearranges with carbon loss. Direct nitrile reduction retains the carbon and complete hydrolysis removes nitrogen.
spectra|RCOCH₂CH₂COR → N-benzyl-2,5-di-R-pyrrolidine. Retain the phenyl ring.|NH₃, heat → NaH then benzyl bromide → selective pyrrole ring reduction|NH₃, heat → NaH then methyl iodide → ring reduction|NH₃, heat → NaH then benzyl bromide only|Close a pyrrole, benzylate nitrogen and saturate the heterocycle. Methyl lacks phenyl and skipping reduction leaves aromatic protons.
spectra|4-R-benzaldehyde → ArC(CH₃)=CH₂ via a methyl ketone|MeMgBr, workup → PCC → Ph₃P=CH₂|MeMgBr, workup → PCC → Ph₃P=CHCH₃|NaBH₄ → PCC → Ph₃P=CH₂|Methyl addition and oxidation give the ketone. Methylenation produces terminal CH₂. Ethylidene makes an internal alkene and hydride omits methyl.`;
 const rows=briefs.split("\n").map(row=>row.split("|"));
 for(let j=0;j<rows.length;j+=2){
   const h=rows[j][0],first=j<8;
   const n=["carbonyl","diels"].includes(h)?6:h==="acyl"?8:7;
   for(let i=0;i<n;i++){
     const [hub,q,a,b,c,why]=rows[j+i%2];
     const k=Math.floor(i/2),R=["methyl","ethyl","n-propyl","isopropyl"][k];
     const id=(first?hub+"-round7-":org+hub+"-round6-")+String((first?6:2)*k+1+i%2).padStart(2,"0");
     route(id,q+" · R = "+R,a,b,c,why);
   }
 }
 return {physics,recall,synthesis,accept:(x,y)=>Number.isFinite(x)&&Math.abs(x-y)<=Math.max(1e-12,Math.abs(y)*.001)};
})();
