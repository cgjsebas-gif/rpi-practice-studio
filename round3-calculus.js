// Each family varies a boundary, model, or parameter. Keep row order stable for saved IDs.
(()=>{
 const {math,pair,choice}=StudioExerciseBank("round3");
 const show=x=>"$"+String(x).replaceAll("*","\\cdot ").replaceAll("pi","\\pi ").replaceAll("atan","\\arctan ").replaceAll("ln","\\ln ").replaceAll("exp","\\exp ").replace(/sqrt\((\d+)\)/g,"\\sqrt{$1}")+"$";
 let h;
 function one(title,p,key,hint,why,trap){
   math(h,title,p,String(key),hint,why+"|Result: "+show(key)+".",trap);
 }
 function two(title,p,hint,ask,key,step,last,value,reason,trap){
   const explain=(r,x)=>r+" Result: "+(Array.isArray(x)?x.map(show).join(", "):show(x))+".";
   // Tuple grading expects numbers, while worked solutions retain exact fractions.
   const first=Array.isArray(key)?key.map(v=>{
     const [n,d=1]=String(v).split("/").map(Number);
     return n/d;
   }):key;
   pair(h,title,p,hint,ask,first,explain(step,key),last,value,explain(reason,value),trap);
 }
 for(const [a,b] of [[2,5],[3,7],[4,9],[5,11]]){
   h="parts";
   two(`Damped oscillator · ${a}`,`On $[0,π]$ integrate $e^{-${a}x}$ times sine and cosine. Write I for the sine integral and J for cosine.`,
    "Integrate the trig factor first in both integrals.","Find J/I.",a,"Integrating cosine gives a zero boundary term and aI.",
    "Find I.",`(1+exp(-${a}*pi))/${1+a*a}`,`Integrating sine gives $I=1+e^{-${a}π}-${a}J$. Substitute and collect I.`,"The cosine at π is negative.");
   one(`Entropy moment · ${a}`,`Evaluate $∫_0^1 x^{${a}}(\\ln x)^2\\,dx$.`,`2/${(a+1)**3}`,"Reduce the log degree twice.",
    `Each parts step divides by ${a+1} and multiplies by minus the log degree. The zero-end limits vanish. Integrate the remaining power.`,"The second reduction still leaves a power integral.");
   one(`Inverse tangent window · ${a}`,`Evaluate $∫_0^{${a}} x\\arctan(x/${a})\\,dx$.`,`${a*a}*(pi/4-1/2)`,"Rescale to the unit interval.",
    `With $u=x/${a}$ factor out ${a*a}. Parts gives $π/8-(1/2)∫_0^1(1-1/(1+u^2))\\,du$.`,"Both x and dx contribute a scale factor.");
   two(`Boundary data · ${b}`,`A smooth f satisfies $f(1)=${b}, f'(1)=${a}$ and $∫_0^1 f(x)\\,dx=1$.`,"Transfer derivatives to the polynomial.",
    "Find $∫_0^1 xf'(x)\\,dx$.",b-1,"Subtract the area from the endpoint value.",
    "Find $∫_0^1 x^2 f''(x)\\,dx$.",a-2*(b-1),"Take the endpoint derivative minus twice the previous moment.","The second boundary uses the derivative.");
   h="trig";
   one(`Orthogonal mode · ${a}`,`Evaluate $∫_0^π (${a}\\cos(2x)-${b}\\cos(3x))^2\\,dx$.`,`${a*a+b*b}*pi/2`,"Expand before integrating.",
    "Product-to-sum makes the mixed integral zero. Each squared cosine integrates to π/2.","Cancellation of a cross term does not cancel the squares.");
   two(`Secant triangle · ${a}`,`Set $x=${a}\\sec θ$ for $I=∫_{${a}}^{${2*a}} \\sqrt{x^2-${a*a}}/x\\,dx$.`,"Choose the first quadrant.",
    "Find the upper angle.","pi/3","The endpoint has secant two.","Compute I.",`${a}*(sqrt(3)-pi/3)`,`Integrate $${a}(\\sec^2 θ-1)$ from zero to the upper angle.`,"The radical is a multiple of tangent.");
   one(`Phase average · ${b}`,`Find the mean of $${b}\\sin^4(${a}x)$ over a full period.`,`${3*b}/8`,"Apply the half-angle identity twice.",
    "Squaring the half-angle formula leaves a constant 1/4 plus a cosine square with mean contribution 1/8. Scale by amplitude.","An average divides out the period.");
   one(`Reciprocal tangent · ${a}`,`Evaluate $∫_0^{π/2} 1/(\\cos^2 x+${a*a}\\sin^2 x)\\,dx$.`,`pi/${2*a}`,"Divide through by cosine squared.",
    `With tangent as u integrate $1/(1+${a*a}u^2)$ from zero to infinity. Scale u by ${a} and evaluate arctangent.`,"The upper u limit is unbounded.");
   h="fractions";
   two(`Cover-up at a double pole · ${a}`,`Decompose $1/((x+${a})^2(x+${b}))$ into partial fractions.`,"Clear the repeated factor before differentiating.",
    `Coefficient of $1/(x+${a})^2$?`,`1/${b-a}`,`Evaluate $1/(x+${b})$ at $-${a}$.`,
    `Coefficient of $1/(x+${a})$?`,`-1/${(b-a)**2}`,"Differentiate that remaining factor and evaluate at the same point.","Substitution alone isolates only the highest pole.");
   one(`Paired quadratics · ${a}`,`Evaluate $∫_0^∞ 1/((x^2+${a*a})(x^2+${b*b}))\\,dx$.`,`pi/${2*a*b*(a+b)}`,"Subtract two arctangent kernels.",
    `Divide the difference of the two reciprocal quadratics by ${b*b-a*a}. Each kernel integrates to π divided by twice its scale.`,"Use the difference of squares.");
   one(`Long division · ${b}`,`Compute $∫_0^1 (x^3+${b})/(x^2+${a*a})\\,dx$.`,`1/2-${a*a}*ln(${1+a*a}/${a*a})/2+${b}*atan(1/${a})/${a}`,"Divide out the leading x.",
    `The remainder is $${b}-${a*a}x$. Split into an arctangent and a log derivative. Evaluate both at 1 and 0.`,"Retain the log at zero.");
   two(`Rationalizing a root · ${a}`,`Let $I=∫_1^4 1/(x+${a}\\sqrt{x})\\,dx$. Use $u=\\sqrt{x}$.`,"Cancel u after changing dx.",
    "Give the transformed bounds.",[1,2],"Take both positive roots.","Find I.",`2*ln(${a+2}/${a+1})`,`Integrate $2/(u+${a})$ between these bounds.`,"Changing only the denominator loses the Jacobian.");
   h="improper";
   two(`Heavy tail · ${a}`,`A density is $C/x^{${a+1}}$ for $x≥${a}$ and zero otherwise.`,"Normalize before computing a moment.",
    "Find C.",a**(a+1),`The unscaled area is $1/(${a}·${a}^{${a}})$.`,
    "Find the mean.",`${a*a}/${a-1}`,"Multiply the normalized density by x and integrate the reduced power to infinity.","A first moment uses a different exponent.");
   one(`Removable endpoint · ${a}`,`Evaluate $∫_0^1 (1-x^{${a}})/(1-x)\\,dx$.`,Array.from({length:a},(_,i)=>"1/"+(i+1)).join("+"),"Use a finite geometric expansion.",
    `Cancel the denominator away from one. Integrate powers zero through ${a-1} and take the endpoint limit.`,"A zero denominator alone does not imply divergence.");
   one(`Interior cusp · ${a}`,`Evaluate $∫_0^{${a*a+1}} 1/|x-1|^{1/2}\\,dx$.`,2+2*a,"Split at the singularity.",
    `On each side integrate the inverse square root of distance. The two lengths are 1 and ${a*a}, each contributing twice its square root.`,"Both contributions are positive.");
   one(`Log tail cutoff · ${a}`,`Find $∫_{e^{${a}}}^∞ 1/(x(\\ln x)^3)\\,dx$.`,`1/${2*a*a}`,"Substitute the natural logarithm.",
    `Integrate $u^{-3}$ from ${a} to infinity. Its primitive is $-1/(2u^2)$.`,"Transform the lower limit too.");
   h="volume";
   two(`Thin plate · ${a}`,`A uniform lamina lies under $y=x^{${a}}$ above the x-axis from 0 to 1.`,"Use vertical strips.",
    "Find the x-coordinate of its centroid.",`${a+1}/${a+2}`,`Divide the integral of $x^{${a+1}}$ by area $1/${a+1}$.`,
    "Find its y-coordinate.",`${a+1}/${2*(2*a+1)}`,"Each strip is centered halfway up. Integrate half the height squared and divide by area.","The strip centroid is below the upper boundary.");
   one(`Paraboloid skin · ${a}`,`Revolve $y=x^2/2$ for $0≤x≤${a}$ about the y-axis. Find curved area only.`,`2*pi*(${1+a*a}*sqrt(${1+a*a})-1)/3`,"Multiply circumference by arc length.",
    `Integrate $2πx\\sqrt{1+x^2}$ using $u=1+x^2$ from 1 to ${1+a*a}.`,"Do not add an end disk.");
   one(`Conical reservoir · ${a}`,`An inverted cone of height ${b} m and rim radius ${a} m is full. For weight density 9800 N/m³ find work in joules to pump to the rim.`,`9800*pi*${a*a*b*b}/12`,"Measure y upward from the tip.",
    `Similar triangles give radius $${a}y/${b}$. Multiply the slice area by 9800 and lift distance $${b}-y$, then integrate from 0 to ${b}.`,"The widest slices travel the least.");
   two(`Triangular floodgate · ${b}`,`A vertical triangular plate has width ${b} m at the water surface and tapers linearly to zero at depth ${a} m. Weight density is 9800 N/m³.`,"Pressure grows with depth.",
    "Find force in N.",`9800*${b*a*a}/6`,`Integrate $9800y·${b}(1-y/${a})$ over the depth.`,
    "Find the center-of-pressure depth in m.",`${a}/2`,"The force distribution is symmetric around half-depth. Its first moment divided by total force gives that depth.","The area centroid is shallower.");

   h="comparison";
   one(`Interlaced telescope · ${a}`,`Sum $∑_{n=1}^∞ 1/(n(n+${a}))$.`,`(${Array.from({length:a},(_,i)=>"1/"+(i+1)).join("+")})/${a}`,
    "Split into reciprocals.",`Subtract the shifted harmonic sum from the original and divide by ${a}. Only the first ${a} terms survive the limit.`,"More than one term survives.");
   two(`Fixed point · ${a}`,`Let $u_0=0$ and $u_{n+1}=(u_n+${b})/${a}$.`,"Subtract the equilibrium.",
    "Find the limiting value.",`${b}/${a-1}`,"Solve the fixed point equation. The slope has magnitude below one.",
    "Find the absolute error after three iterations.",`${b}/${(a-1)*a**3}`,`Each iteration divides the previous error by ${a}.`,"The initial value has index zero.");
   one(`Exponential limit · ${a}`,`Find $\\lim_{n→∞}(1+${a}/n)^{${b}n}$.`,`exp(${a*b})`,"Take logarithms.",
    `Use $\\ln(1+u)/u→1$. The logarithm tends to ${a*b}, so exponentiate.`,"The limiting base one is inconclusive.");
   one(`Geometric second moment · ${a}`,`For $r=1/${a}$ sum $∑_{n=1}^∞ n^2 r^n$.`,`${a*(a+1)}/${(a-1)**3}`,"Apply r times differentiation twice.",
    "Start with $1/(1-r)$. The first pass gives $r/(1-r)^2$, the second $r(1+r)/(1-r)^3$. Substitute r.","Two ordinary derivatives give n(n−1).");
   h="alternating";
   two(`Alternating tail sign · ${b}`,`For $S=∑_{n=1}^∞ (-1)^{n+1}/n^{${a}}$ truncate after ${b} terms.`,"Inspect the first omitted term.",
    "Give the sign of S minus the partial sum as 1 or −1.",-1,"An even index follows the odd cutoff. Magnitudes decrease to zero.",
    "Give the standard next-term error bound.",`1/${(b+1)**a}`,`Take the magnitude of term ${b+1}.`,"The error bound itself is positive.");
   pair(h,`Borderline cancellation · ${a}`,`Study $∑_{n=1}^∞ (-1)^n n^{${a}}/(n^{${a+1}}+${b})$.`,"Compare the magnitude with 1/n.",
    "Find the limit of n times the magnitude.",1,"Divide by the leading denominator power. The limit is one.",
    "Classify convergence.","conditional",`The absolute sum diverges by limit comparison. The magnitude tends to zero and its derivative has the sign of $${a*b}-x^{${a+1}}$, eventually negative.`,"Monotonicity need only hold eventually.");
   pair(h,`Factorial balance · ${a}`,`For $∑_{n=1}^∞ (-${a})^n (n!)^2/(2n)!$ apply the ratio test.`,"Cancel successive factorials.",
    "Find the absolute ratio limit.",`${a}/4`,`The ratio is $${a}(n+1)^2/((2n+2)(2n+1))$. Its limit is ${a}/4.`,
    "Classify convergence.",a<4?"absolute":"divergent",a<4?"The limit is below one, giving absolute convergence.":a===4?"At equality the ratio equals (2n+2)/(2n+1), above one. The terms cannot vanish.":"The limit exceeds one, giving divergence.","Equality requires another argument.");
   pair(h,`Sparse signs · ${a}`,`Terms of $∑_{n=1}^∞ 1/n$ are negated only at powers of ${a}, including 1.`,"Separate the altered subseries.",
    "Sum the magnitudes at those powers.",`${a}/${a-1}`,`Sum the geometric progression of ratio 1/${a} starting at one. Its sum is ${a}/${a-1}.`,
    "Classify the signed series.","divergent","Subtracting twice a finite sum cannot offset harmonic divergence.","Infinitely many sign changes need not produce alternating cancellation.");
   h="power";
   for(const [m,op,weight,edges,why] of [
    [1,"original","n","[)","Left gives alternating harmonic and right harmonic."],
    [2,"integrated","n(n+1)","[]","Both endpoint magnitudes compare to a convergent square reciprocal."],
    [0,"differentiated","1","()","At either endpoint the terms have constant nonzero magnitude."],
    [3,"reflected","(-1)^n n","(]","Left gives harmonic and right alternating harmonic."]
   ]){
    const f=`F(x)=∑_{n=1}^∞ ((x-${b})/${a})^n/n`;
    const target=["F'(x)","F(x)",`∫_{${b}}^x F(u)\\,du`,`F(${2*b}-x)`][m];
    pair(h,`Endpoint audit · ${op} · ${a}`,`Let $${f}$. Analyze the series for $${target}$.`,"Track what happens to the coefficient of each power.",
     "Give the center and radius in order.",[b,a],`The geometric factor keeps center ${b} and radius ${a}. Polynomial factors have nth root tending to one.`,
     "Give radius and interval.",{format:"interval",expected:[a,b-a,b+a],brackets:edges,guide:"Enter radius; interval, e.g. 2; [0,4)."},
     `Up to a constant the new reciprocal weight has denominator $${weight}$. ${why} Hence radius ${a}, interval ${edges[0]}${b-a},${b+a}${edges[1]}.`,"Endpoints require fresh tests after each operation.");
   }
   h="taylor";
   one(`Fractional power · ${a}`,`Find the cubic coefficient of $(1+${a}x)^{1/2}$ at zero.`,`${a**3}/16`,"Use the generalized binomial formula.",
    `Multiply 1/2, −1/2 and −3/2. Divide by 3! and scale by ${a} cubed.`,"Two negative factors cancel.");
   one(`Cauchy product · ${a}`,`Find the coefficient of $x^{${a}}$ in $e^x/(1-x)$ near zero.`,["1+1+1/2","1+1+1/2+1/6","1+1+1/2+1/6+1/24","1+1+1/2+1/6+1/24+1/120"][a-2],
    "Multiply exponential and geometric series.",`Pair each exponential degree k from 0 through ${a} with geometric degree ${a}−k. Each contributes 1/k!.`,"Use every pair of complementary degrees.");
   two(`Cancellation below fourth order · ${a}`,`Let $g(x)=\\cos(${a}x)-1+${a*a}x^2/2$.`,"Write the cosine expansion through degree four.",
    "Find the first nonzero degree.",4,"Constant and quadratic terms cancel. Cosine has no odd terms.",
    "Find $\\lim_{x→0}g(x)/x^4$.",`${a**4}/24`,"Only the coefficient of degree four survives.","Divide the fourth derivative by 4!.");
   two(`Sine integral · ${a}`,`Approximate $∫_0^{1/${a}} (\\sin x)/x\\,dx$ by integrating the first two nonzero Maclaurin terms.`,"Divide the series before integrating.",
    "Give the approximation as a fraction.",`1/${a}-1/${18*a**3}`,"Integrate $1-x^2/6$.",
    "Bound absolute error using the first omitted integrated term.",`1/${600*a**5}`,"Terms decrease on this interval. Integrate $x^4/120$ for the bound.","An integrand bound alone is not the requested term.");
   h="polar";
   two(`Parabolic bend · ${a}`,`For $x=t,y=${a}t^2$ at $t=1$ find speed and curvature.`,"Use the planar determinant formula.",
    "Speed?",`sqrt(${1+4*a*a})`,"Take the norm of the velocity at t = 1.",
    "Curvature?",`${2*a}/(${1+4*a*a}*sqrt(${1+4*a*a}))`,`Divide the absolute velocity-acceleration determinant ${2*a} by speed cubed.`,"The denominator is not speed squared.");
   one(`Spiral sweep · ${a}`,`Find the area swept by $r=${a}θ$ from 0 to $π/2$.`,`${a*a}*pi^3/48`,"Integrate half the radius squared.",
    `The primitive is $${a*a}θ^3/6$. Evaluate at the quarter turn.`,"Cube the entire upper angle.");
   one(`Cardioid perimeter · ${a}`,`Find the length of $r=${a}(1-\\cos θ)$ over one complete trace.`,8*a,"Simplify the polar speed with a half angle.",
    `The speed is $${2*a}\\sin(θ/2)$ on $[0,2π]$. Integrate over the whole interval.`,"The half angle doubles the primitive.");
   two(`Cycloid arch · ${a}`,`Let $x=${a}(t-\\sin t)$ and $y=${a}(1-\\cos t)$ for $0≤t≤2π$.`,"Use the half-angle formula for speed.",
    "Find the peak speed.",2*a,`The norm simplifies to $${2*a}\\sin(t/2)$.`,
    "Find the arch length.",8*a,"Integrate speed over the full arch.","Horizontal displacement is shorter.");
   h="vectors";
   two(`Helix invariants · ${a}`,`For $r(t)=(${a}\\cos t,${a}\\sin t,${b}t)$ use the standard right-handed convention.`,"Differentiate three times.",
    "Find curvature.",`${a}/${a*a+b*b}`,"The normal acceleration has magnitude equal to the radius. Divide by speed squared.",
    "Find torsion.",`${b}/${a*a+b*b}`,`Divide the scalar triple product ${a*a*b} of the first three derivatives by the squared cross-product norm ${a*a*(a*a+b*b)}.`,"Torsion depends on the signed vertical rate.");
   one(`Skew rails · ${a}`,`Find the shortest distance between $(t,t,0)$ and $(0,s,${a}+s)$ for real t,s.`,`${a}/sqrt(3)`,"Use a common perpendicular.",
    `The directions cross to (1,−1,1). Project the displacement $(0,0,${a})$ onto the normalized cross product.`,"Normalize before taking the projection.");
   one(`Tetrahedral frame · ${a}`,`A tetrahedron has one vertex at the origin and edges $(${a},1,0),(0,${b},1),(1,0,2)$. Find volume.`,`${2*a*b+1}/6`,"Form the determinant.",
    `The scalar triple product is ${2*a*b+1}. A tetrahedron occupies one sixth of the spanned box.`,"Half the base area and one third the height both matter.");
   two(`Tangential acceleration · ${a}`,`At one instant velocity is $(${a},0,0)$ and acceleration $(−${b},3,4)$.`,"Resolve acceleration parallel and perpendicular to velocity.",
    "Give signed speed derivative.",-b,"Project onto the positive x direction.",
    "Find instantaneous radius of curvature.",`${a*a}/5`,"The remaining acceleration has magnitude five. Divide speed squared by this normal component.","Total acceleration includes braking.");
   h="partials";
   two(`Tolerance budget · ${a}`,`A cylinder has radius ${a} and height ${b} cm. Each measurement may err by 0.01 cm independently. Use differentials for volume.`,"Add the absolute first-order contributions.",
    "Find the radial derivative at these values.",`${2*a*b}*pi`,"Differentiate π times radius squared times height.",
    "Find the maximum first-order absolute error in cubic cm.",`${2*a*b+a*a}*pi/100`,"Add the height derivative to the radial derivative and multiply by 0.01.","Worst-case errors can reinforce.");
   one(`Implicit sensitivity · ${a}`,`On $x^2+y^2+z^2=${a*a+b*b+1}$ find $∂z/∂x$ at $(${a},1,${b})$.`,`-${a}/${b}`,"Freeze y.",
    "Differentiate to get $2x+2z·z_x=0$. Solve and substitute.","Keep the derivative of z.");
   two(`Constrained sheet · ${a}`,`Minimize $x^2+${a}y^2$ subject to $x+y=${b}$.`,"Substitute the linear constraint.",
    "Enter the minimizing x,y.",[`${a*b}/${a+1}`,`${b}/${a+1}`],`Stationarity gives $x=${a}y$. The reduced quadratic is strictly convex.`,
    "Give the minimum.",`${a*b*b}/${a+1}`,"Substitute both coordinates in the original objective.","The multiplier is not the optimum value.");
   one(`Mixed chain term · ${a}`,`Let $g(t)=f(t,${a}t)$ for smooth f with $f_{xx}=2,f_{xy}=-1,f_{yy}=3$ at the origin. Find $g''(0)$.`,2-2*a+3*a*a,"Differentiate along (1,a) twice.",
    `The Hessian quadratic form is $2-2·${a}+3·${a*a}$. Both mixed terms agree by symmetry.`,"Include both off-diagonal entries.");
 }

 // Allocate the eight remaining slots to smaller or underrepresented topics.
 for(const row of [
 ["fractions","Real factor audit","For a generic proper fraction over $(x^2+4)^3(x-1)^2$, how many independent scalar numerator coefficients does the full real decomposition require?","8|5|6|4","Include every multiplicity.","Each quadratic power needs a linear numerator, giving six scalars. Two linear powers add two.","A quadratic numerator slot needs two scalars."],
 ["volume","Pappus and a torus","Revolve a disk of radius 2 about a coplanar line 5 units from its center. Find the volume.","$40π^2$|$20π^2$|$80π^2$|$40π$","Track the area centroid.","Multiply disk area $4π$ by centroid travel $10π$. The axis misses the disk.","Use the disk area, not the circumference as the theorem's input."],
 ["vectors","Osculating plane","For $r(t)=(t,t^2,t^3)$ at zero, which plane contains the velocity and acceleration directions through the point?","z = 0|x = 0|y = 0|x + y + z = 0","Find the first two derivatives.","The derivatives at zero are (1,0,0) and (0,2,0). Their span is the xy-plane.","The normal plane is perpendicular to velocity."],
 ["partials","A curved path","Set $f=x^2y/(x^4+y^2)$ off the origin. Which path yields a constant nonzero value as x tends to zero?","$y=x^2$|$y=x$|$y=x^3$|$y=0$","Balance denominator powers.","With y equal to x squared both denominator terms are fourth powers and the ratio is 1/2. The x-axis gives zero, so no limit exists.","Straight lines alone cannot prove a limit."],
 ["polar","Rose tracing","What is the shortest positive interval length starting at zero that traces $r=3\\cos(5θ)$ completely?","$π$|$2π$|$π/5$|$2π/5$","Consider negative radii.","After π the angle reverses direction and radius changes sign. Five successive petal-length intervals cover the curve.","The radial period alone does not give the Cartesian trace."],
 ["improper","Symmetric cutoff","How does $∫_{-2}^2 1/x\\,dx$ behave in the ordinary improper sense?","Diverges|Converges absolutely to zero|Converges conditionally to zero|Equals ln 2","Separate both sides.","The left integral tends to minus infinity and the right to plus infinity. Neither exists separately.","Symmetric principal value is a different convention."],
 ["comparison","Condensation threshold","For which real p does $∑_{n=3}^∞ 1/(n(\\ln n)^p)$ converge?","p > 1|p ≥ 1|p > 0|All real p","Use a log substitution in the integral test.","The terms eventually decrease. Substituting log x reduces the test to an inverse p-power tail.","At one the transformed harmonic integral diverges."],
 ["taylor","Flat remainder","Define $f(0)=0$ and $f(x)=e^{-1/x^2}$ elsewhere. Given that every derivative at zero vanishes, where does the Maclaurin series equal f?","Only at zero|Every real x|Only for positive x|Nowhere","Separate convergence from representation.","Every coefficient vanishes. The series is identically zero while f is positive away from zero.","A smooth function need not equal its Taylor series."]
 ])choice(...row);
})();
