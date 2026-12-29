// Each family varies a boundary, model, or parameter. Keep row order stable for saved IDs.
(()=>{
 const {math,pair,choice}=StudioExerciseBank("round4");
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
 const T=String.raw;
 for(const k of [2,3,4,5]){
   const q=k*k,L=k+1,m=2*k+1;
   h="parts";
   two(`Log on a ramp · ${k}`,T`Evaluate $I=\int_0^1 x\ln(1+${k}x)\,dx$.`,
    "Integrate x first.",T`Find $J=\int_0^1 x^2/(1+${k}x)\,dx$.`,`1/${2*k}-1/${q}+ln(${L})/${q*k}`,
    T`Division gives $x/${k}-1/${q}+1/(${q}(1+${k}x))$. Integrate each term from zero to one.`,
    "Find I.",`(${q-1}*ln(${L})-${q/2}+${k})/${2*q}`,
    T`Parts gives $I=\ln(${L})/2-${k}J/2$. Combine the logarithmic terms.`,"The log derivative has a chain factor.");
   one(`Arc sine strip · ${k}`,T`Compute $\int_0^{${k}} \arcsin(x/${k})\,dx$.`,`${k}*(pi/2-1)`,
    "Use the inverse sine as u.",T`The product at the endpoints contributes $${k}π/2$.|Subtract $\int_0^{${k}} x/\sqrt{${q}-x^2}\,dx$. Its primitive is $-\sqrt{${q}-x^2}$, so the limiting subtraction is ${k}.`,"Evaluate the endpoint by a limit.");
   two(`Exponential centroid · ${k}`,T`A wire on $0≤x≤1$ has density $e^{-${k}x}$ in kg/m, with x measured in m.`,"Integrate density, then its first moment.",
    "Mass in kg?",`(1-exp(-${k}))/${k}`,T`Evaluate $-e^{-${k}x}/${k}$ at the ends and subtract.`,
    "Center of mass in m?",`1/${k}-1/(exp(${k})-1)`,T`Parts gives moment $(M-e^{-${k}})/${k}$ where M is mass. Divide by M.`,"The moment alone is not a coordinate.");
   one(`Logarithmic phase · ${k}`,T`Compute $\int_1^{e^π}\cos(${k}\ln x)\,dx$.`,`(${(-1)**k}*exp(pi)-1)/${q+1}`,
    "Use the log as the variable.",T`The new integrand is $e^u\cos(${k}u)$ on $[0,π]$.|Two integrations by parts give primitive $e^u(\cos(${k}u)+${k}\sin(${k}u))/${1+q}$. At π the cosine is ${(-1)**k} and both endpoint sines vanish.`,"Keep the exponential from dx.");
   h="trig";
   one(`Wallis ratio · ${k}`,T`Find $\int_0^{π/2}\sin^{${2*k}}x\,dx$ divided by $\int_0^{π/2}\sin^{${2*k-2}}x\,dx$.`,`${2*k-1}/${2*k}`,
    "Integrate one sine factor.",T`Write $I_n$ for the integral of sine to power n. Parts gives $I_n=(n-1)(I_{n-2}-I_n)$ because the boundary vanishes and cosine squared is one minus sine squared.|Isolate $I_n$ and divide by $I_{n-2}$ at n = ${2*k}.`,"Rearrange before taking the ratio.");
   two(`Radical tunnel · ${k}`,T`For $I=\int_0^{${k}} x^2/\sqrt{${q}+x^2}\,dx$ take $x=${k}\tan θ$.`,
    "Reduce to secant integrals.","Upper angle in radians?","pi/4","At the upper end tangent equals one. Use the first quadrant.",
    "Find I.",`${q}*(sqrt(2)-ln(1+sqrt(2)))/2`,
    T`The transformed integrand is $${q}(\sec^3 θ-\sec θ)$. Use primitive $${q}(\sec θ\tan θ-\ln(\sec θ+\tan θ))/2$. The lower value is zero.`,"The secant term is subtracted.");
   one(`Harmonic leakage · ${k}`,T`Compute $\int_0^π \sin(${m}x)\cos(${2*k}x)\,dx$.`,`1+1/${4*k+1}`,
    "Compare the sum and difference frequencies.",T`Product-to-sum gives half the sum of sines with frequencies ${4*k+1} and 1.|For odd n the sine integrates to $2/n$ on this interval. Add both contributions and halve.`,"Mixed sines and cosines need not be orthogonal here.");
   one(`Root of a ratio · ${k}`,T`Evaluate $\int_0^{${k}} \sqrt{(${k}-x)/(${k}+x)}\,dx$.`,`${k}*(pi/2-1)`,
    "Multiply numerator and denominator under the root by the numerator.",T`Rewrite the integrand as $(${k}-x)/\sqrt{${q}-x^2}$.|Set $x=${k}\sin θ$ to integrate $${k}(1-\sin θ)$ on $[0,π/2]$.`,"Take the nonnegative square root.");
   h="fractions";
   two(`Feedback poles · ${k}`,T`Write $(${L}x+${q})/(x(x+${k})^2)=A/x+B/(x+${k})+D/(x+${k})^2$.`,
    "Clear the denominator first.","Find A and B in order.",[1,-1],T`At zero $${q}A=${q}$. The quadratic coefficient gives $A+B=0$.`,
    "Find D.",1,T`Set $x=-${k}$ in the cleared identity. Only $-${k}D$ survives and the numerator equals $-${k}$.`,"The double-pole coefficient is not B.");
   one(`Triple cancellation · ${k}`,T`Find $\int_0^1 1/((x+${k})(x+${L})(x+${k+2}))\,dx$.`,
    `ln(${L**3*(k+3)}/${k*(k+2)**3})/2`,"The poles are equally spaced.",
    T`The reciprocal coefficients in order are $1/2,-1,1/2$ by substitution at the three poles.|Integrate to logs. Combine half the log of $(x+${k})(x+${k+2})/(x+${L})^2$ and subtract the lower value.`,"The middle term has twice the magnitude of either neighbor.");
   one(`Exponential rationalization · ${k}`,T`Compute $\int_0^{\ln 2} e^x/((e^x+1)(e^x+${k}))\,dx$.`,`ln(${3*L}/${2*(k+2)})/${k-1}`,
    "Substitute the exponential.",T`The new limits are 1 and 2. Subtract $1/(u+${k})$ from $1/(u+1)$ and divide by ${k-1}.|Evaluate the log of $(u+1)/(u+${k})$ at 2 and 1 with that prefactor.`,"The lower u bound is one.");
   one(`Reciprocal square · ${k}`,T`Compute $\int_0^1 (x^2+${q})/(x^2-${q})^2\,dx$.`,`1/${q-1}`,
    "Try differentiating a quotient.",T`The integrand equals half the sum of $1/(${k}-x)^2$ and $1/(${k}+x)^2$.|The primitive simplifies to $x/(${q}-x^2)$. Evaluate at 1 and 0.`,"Differentiate the denominator with its sign.");
   h="improper";
   two(`Logarithmic singularity · ${k}`,T`Study $I=\int_0^1 x^{${k-1}}\ln(1/x)\,dx$. Use $u=\ln(1/x)$.`,
    "Reverse the transformed limits.",T`Find the positive decay rate b if $I=\int_0^∞ u e^{-bu}\,du$.`,k,T`Since $x=e^{-u}$ the differential supplies one more exponential factor. Reversing the limits absorbs the minus sign.`,
    "Find I.",`1/${q}`,T`Parts leaves $1/${k}$ times the exponential area $1/${k}$ because $ue^{-${k}u}$ tends to zero.`,"The logarithm diverges but its weighted area is finite.");
   one(`Two-sided pulse · ${k}`,T`Find $\int_{-∞}^∞ 1/(${q}+(x-${L})^2)\,dx$.`,`pi/${k}`,
    "Split at the center.",T`Translate by ${L} and divide the coordinate by ${k}. Both halves become $1/${k}$ times the unit arctangent integral.|Each contributes $π/${2*k}$, with finite limits separately.`,"Translation does not change the total area.");
   one(`Tail difference · ${k}`,T`Find $\int_1^∞ (1/x-1/(x+${k}))\,dx$.`,`ln(${L})`,
    "Use a common cutoff.",T`At cutoff R the primitive is $\ln(R/(R+${k}))$. Its limit is zero.|Subtract the lower value $\ln(1/${L})$.`,"Two divergent integrals cannot be subtracted separately.");
   one(`Long horn · ${k}`,T`Rotate $y=1/x^{${k}/2}$ for $x≥1$ around the x-axis. Find the volume between the curve and axis.`,`pi/${k-1}`,
    "Square the radius.",T`Integrate $πx^{-${k}}$. The cutoff term $πR^{1-${k}}/(1-${k})$ tends to zero.|Subtract the value at one to get a positive volume.`,"Surface area follows a different test.");
   h="volume";
   two(`Hollow spindle · ${k}`,T`Rotate the region between $y=x$ and $y=x^2/${k}$ on $[0,${k}]$ about $y=${L}$.`,
    "The lower curve is farther from the axis.","Find the original planar area.",`${q}/6`,T`Integrate $x-x^2/${k}$, giving $${q}(1/2-1/3)$.`,
    "Find the swept volume.",`pi*${q}*${5*L-2*k}/15`,T`Subtract the squared radii in outer-first order. Divide volume by π to obtain twice ${L} times the area plus $${k**3}(1/5-1/3)$.`,"The rotation axis lies above both curves.");
   one(`Stretch test · ${k}`,`A spring needs ${10*k} N to stretch 0.1 m from rest. Under Hooke’s law find work in J to stretch it from 0.2 to 0.5 m.`,`${21*k}/2`,
    "Infer stiffness in N/m.",T`The stiffness is ${100*k} N/m. Integrate $${100*k}x$ over $[0.2,0.5]$.|The work equals $${50*k}(0.5^2-0.2^2)$ joules.`,"Subtract energy at the initial extension.");
   one(`Cable with payload · ${k}`,`A ${2*k} m hanging cable weighs ${k} N/m and supports a ${10*k} N load. Find work in J to lift both fully to the support.`,2*k**3+20*q,
    "Calculate cable and payload contributions separately.",T`The cable weight is ${2*q} N and its center rises ${k} m. The payload rises ${2*k} m.|Add both products of weight and rise.`,"These weights already include gravity.");
   one(`Disk inertia · ${k}`,`A disk of radius ${k} m has surface density 3r kg/m² at radius r measured in meters. Find the mass moment of inertia about the central perpendicular axis in kg·m².`,`${6*k**5}*pi/5`,
    "Each thin ring contributes radius squared times its mass.",T`Multiply density by $2πr\,dr$ for ring mass. Weight by $r^2$.|Integrate $6πr^4$ from 0 to ${k}.`,"Include the radius from the circumference.");
   h="comparison";
   two(`Digit cascade · ${k}`,T`An iterative filter starts at $x_0=${k}$ and obeys $x_{n+1}=x_n/(1+x_n)$.`,
    "Take reciprocals.","Find the fourth output.",`${k}/${4*k+1}`,T`The reciprocal grows by one per step. Thus $1/x_4=1/${k}+4$.`,
    T`Find $\lim_{n→∞}nx_n$.`,1,T`Divide numerator and denominator of $n/(n+1/${k})$ by n.`,"The output tends to zero but its scaled limit need not.");
   one(`Square-root drift · ${k}`,T`Find $\lim_{n→∞}n(\sqrt{n^2+${k}}-n)$.`,`${k}/2`,
    "Rationalize before taking limits.",T`The conjugate leaves $${k}n/(\sqrt{n^2+${k}}+n)$.|Divide through by n. The denominator tends to two.`,"Do not cancel two infinities.");
   one(`Delayed rebound · ${k}`,`A ball falls ${q} m. Every bounce reaches 1/${k} of the previous height. Neglect the ball’s diameter. Find total vertical travel in m including the first fall.`,`${q*L}/${k-1}`,
    "Count each rebound twice.",T`After the first fall the upward heights sum to $${k}/(1-1/${k})$.|Double that sum and add ${q}.`,"Only the first drop lacks a matching ascent.");
   one(`Geometric blocks · ${k}`,T`Sum $\sum_{n=0}^∞ (${k}^n+1)/${q}^n$.`,`${k}/${k-1}+${q}/${q-1}`,
    "Split the numerator.",T`The ratios are $1/${k}$ and $1/${q}$. Both have magnitude below one.|Each starts at one so sum $1/(1-r)$ for both ratios.`,"Do not combine terms of different ratios into one geometric series.");
   h="alternating";
   pair(h,`Paired cancellation · ${k}`,T`For each positive n list $1/n$ followed by $-1/n+1/${k}^n$, preserving order. Study the resulting series.`,
    "Compare even and odd partial sums.","Limit of even partial sums?",`1/${k-1}`,T`Each pair leaves $1/${k}^n$. Sum this geometric series from n = 1 for $1/${k-1}$.`,
    "Classify the full series.","conditional","Odd partial sums differ from the preceding even ones by 1/n, which vanishes. Absolute values include the harmonic series, so convergence is conditional.","Pairing alone does not prove convergence.");
   pair(h,`Root threshold · ${k}`,T`Classify $\sum_{n=1}^∞ (-1)^n(${k}n/(4n+1))^n$.`,
    "Take absolute nth roots.","Root limit?",`${k}/4`,T`Divide numerator and denominator of the inner ratio by n to obtain ${k}/4 in the limit.`,
    "Classify convergence.",k<4?"absolute":"divergent",k<4?"The root limit is below one, proving absolute convergence.":k===4?"The root test is inconclusive. Magnitudes equal (1+1/(4n)) raised to −n and tend to exp(−1/4), so the series diverges.":"The root limit exceeds one, giving divergence.","Check term size when the limit is one.");
   two(`Bracket refinement · ${k}`,T`For $\sum_{n=0}^∞ (-1)^n/(${k}n+1)$ use partial sums ending at indices 2 and 3.`,
    "These terms decrease to zero.","Find the lower bound.",`1-1/${L}+1/${m}-1/${3*k+1}`,T`The index-3 sum ends with a negative term. Add the first four signed terms.`,
    "What is the maximum error guaranteed for the midpoint by this bracket?",`1/${2*(3*k+1)}`,T`The bracket width is the magnitude of the index-3 term $1/${3*k+1}$. Halve it.`,"Index zero counts as a term.");
   pair(h,`Logarithmic alternation · ${k}`,T`Study $\sum_{n=2}^∞ (-1)^n/(n(\ln n)^{${k}})$.`,
    "Test the positive series first.",T`Compute $\int_e^∞ 1/(x(\ln x)^{${k}})\,dx$.`,`1/${k-1}`,T`Use $u=\ln x$. The power tail from one integrates to $1/${k-1}$.`,
    "Classify convergence.","absolute","The continuous positive magnitude decreases on x ≥ 2. The finite initial segment does not change the integral test. Absolute convergence follows.","Alternating signs do not imply conditional convergence.");
   h="power";
   for(const [j,w,factor,edge,left,right] of [
     [0,"2n+1","1","[)","alternating odd reciprocals converge","odd reciprocals diverge"],
     [1,"n+1","(-1)^n","(]","shifted harmonic terms diverge","alternating shifted reciprocals converge"],
     [2,"n^2+1","1","[]","absolute values are bounded by inverse squares","the same summable bound holds"],
     [3,"n+1","n","()","magnitudes tend to one","terms tend to one"]
   ]){
     pair(h,`Rescaled series · ${k} · ${j+1}`,T`Consider $\sum_{n=1}^∞ ${factor}((${k}x+${q})/${2*k})^n/(${w})$.`,
      "Factor the linear expression inside the power.","Give center and radius in order.",[-k,2],T`The power base is $(x+${k})/2$. The absolute nth root of the remaining weight tends to one. Thus center −${k}, radius 2.`,
      "Enter radius and interval.",{format:"interval",expected:[2,-k-2,2-k],brackets:edge,guide:"Use radius; interval, e.g. 1; (0,2]."},
      `At x = ${-k-2} the base is −1 and ${left}. At x = ${2-k} it is 1 and ${right}. Thus radius 2, interval ${edge[0]}${-k-2},${2-k}${edge[1]}.`,
      "Include the coefficient sign when testing each boundary.");
   }
   h="taylor";
   two(`Composed logarithm · ${k}`,T`Expand $\ln(1+${k}x^2)$ about zero.`,"Insert the whole quadratic in the logarithm series.",
    "Coefficient of degree four?",`-${q}/2`,T`With $u=${k}x^2$, take the term $-u^2/2$.`,
    "Sixth derivative at zero?",240*k**3,T`The cubic term $u^3/3$ gives coefficient $${k**3}/3$ at degree six. Multiply by 6!.`,"Derivative and coefficient differ by a factorial.");
   one(`Shifted pole · ${k}`,T`Find the coefficient of $(x-1)^4$ for $1/(${L}-x)$ expanded at one.`,`1/${k**5}`,
    "Set u = x−1.",T`Write $1/(${k}-u)$ as $1/${k}$ times a geometric series with ratio $u/${k}$.|Take the fourth power of the ratio and include the prefactor.`,`The new constant denominator is ${k}.`);
   one(`Taylor cancellation · ${k}`,T`Compute $\lim_{x→0}(\sin(${k}x)-${k}x+${k**3}x^3/6)/x^5$.`,`${k**5}/120`,
    "Keep the first uncanceled odd power.",T`The linear and cubic terms cancel. The next term is $(${k}x)^5/5!$.|Divide by $x^5$. Terms of degree seven and above vanish in the limit.`,"The fifth-degree sine term is positive.");
   two(`Local exponential · ${k}`,T`Approximate $e^{-1/${k}}$ using the degree-three Maclaurin polynomial of $e^x$.`,
    "Alternate signs for negative input.","Polynomial value?",`1-1/${k}+1/${2*q}-1/${6*k**3}`,T`Substitute $-1/${k}$ into $1+x+x^2/2+x^3/6$.`,
    "Give the Lagrange bound using the exact maximum of the fourth derivative.",`1/${24*k**4}`,T`On $[-1/${k},0]$ the maximum of $e^x$ is one. Multiply by the fourth power of the distance divided by 4!.`,"Use the interval up to zero, not a positive endpoint.");
   h="polar";
   two(`Cusp at rest · ${k}`,T`A particle follows $x=t^2,y=${k}t^3$ for $t≥0$.`,
    "Simplify for positive t before approaching zero.","Right-hand tangent slope at zero?",0,T`Divide derivatives for $t>0$ to get $${3*k}t/2$ and take the right limit.`,
    T`Find $d^2y/dx^2$ at $t=2$.`,`${3*k}/8`,T`Differentiate the slope with respect to t and divide by $2t$ at 2.`,"A zero velocity alone does not determine the tangent.");
   one(`Lemniscate lobe · ${k}`,T`Find the area of the right lobe of $r^2=${q}\cos(2θ)$.`,`${q}/2`,
    "Find consecutive zeros bracketing zero.",T`The lobe runs from $-π/4$ to $π/4$.|Use primitive $${q}\sin(2θ)/4$ for half the squared radius. The endpoint sines differ by two.`,"The second lobe is excluded.");
   one(`Polar tangent · ${k}`,T`Find the Cartesian slope at $θ=π/2$ for $r=${L}+${k}\cos θ$.`,`${k}/${L}`,
    "Differentiate the Cartesian coordinates.",T`At the given angle $r=${L}$ and $r'=-${k}$.|The x derivative is −r and the y derivative is the radial derivative. Divide in y-over-x order.`,"The radial derivative alone is not the slope.");
   one(`Parametric enclosure · ${k}`,T`Find the area between the x-axis and $x=${k}t^2,y=t(1-t)$ for $0≤t≤1$.`,`${k}/6`,
    "Use the monotone horizontal coordinate.",T`Multiply height by $dx=${2*k}t\,dt$.|Integrate $${2*k}(t^2-t^3)$ from zero to one, giving $${2*k}(1/3-1/4)$.`,"Include the horizontal derivative.");
   h="vectors";
   two(`Polarization data · ${k}`,T`Vectors u and v have squared lengths ${q+1} and 5. Their sum has squared length ${q+6+4*k}.`,
    "Expand the dot product of the sum with itself.","Find the dot product.",2*k,`Subtract ${q+1} and 5, then halve the cross term.`,
    "Find the area of their parallelogram.",`sqrt(${q+5})`,T`Subtract the squared dot product from the product of the squared lengths and take the positive square root.`,"Do not halve the parallelogram area.");
   one(`Line pierces plane · ${k}`,T`At which parameter t does $(1+t,2-t,${k}t)$ meet $x-y+2z=${2*k*L-1}$?`,k,
    "Substitute all coordinates.",T`The left side becomes $-1+${2*L}t$.|Add one to both sides and divide by ${2*L}.`,"Distribute the minus sign to both terms.");
   two(`Oblique sphere cut · ${k}`,T`The sphere $x^2+y^2+z^2=${q+9}$ meets $x+2y+2z=9$.`,"Project onto the normal.",
    "Find the circle center as x,y,z.",[1,2,2],T`The normal has squared length 9. Its multiple lying on the plane is $(1,2,2)$.`,
    "Find the circle area.",`${q}*pi`,T`The plane is distance 3 from the origin. Subtract 9 from the squared sphere radius to get the squared circle radius and multiply by π.`,"The plane offset is not its distance.");
   one(`Torque along an axis · ${k}`,T`For position $(${k},1,0)$ m and force $(0,2,3)$ N, find signed torque in N·m along the axis pointing along $(1,0,1)$.`,`${3+2*k}/sqrt(2)`,
    "Take position cross force first.",T`The torque vector is $(3,-${3*k},${2*k})$.|Project onto $(1,0,1)/\sqrt{2}$ using the dot product.`,"Use the unit axis.");
   h="partials";
   two(`Level motion · ${k}`,T`Let $f(x,y)=x^2y+${k}y^2$ at $(${k},1)$.`,
    "Compute both partials before substituting.","Give the gradient components.",[2*k,q+2*k],T`The partials are $2xy$ and $x^2+${2*k}y$.`,
    "Find the slope of the level curve.",`-2/${k+2}`,"Set the total differential to zero. The slope is minus the first component divided by the second.","A gradient is normal to the level curve.");
   one(`Relative sensitivity · ${k}`,T`For $P=x^{${k}}/y^2$, use first-order differentials to estimate the signed percent change when positive x rises by 2% and positive y falls by 1%. Enter percentage points as a number.`,2*k+2,
    "Logarithmically differentiate.",T`The fractional change is $${k}\,dx/x-2\,dy/y$.|Insert 0.02 and −0.01, then multiply by 100.`,"A falling denominator increases P.");
   two(`Saddle check · ${k}`,T`For $f=x^2+${2*L}xy+${q}y^2$ examine the stationary origin.`,
    "Use the full Hessian.","Give the Hessian determinant.",4*(q-L*L),T`Compute $2·${2*q}-${2*L}^2$. The mixed partial is the entire xy coefficient.`,
    T`On $x=-${L}y$ find the coefficient of $y^2$.`,q-L*L,T`Complete the square to obtain $(x+${L}y)^2+(${q}-${L*L})y^2$. Along y = 0 the function is positive off the origin, confirming a saddle.`,"A positive pure second derivative does not rule out a saddle.");
   one(`Nested gradient · ${k}`,T`If $z=e^{xy}$ with $x=u+v$ and $y=u-${k}v$, find $∂z/∂v$ at $(u,v)=(1,0)$.`,`-${k-1}*exp(1)`,
    "Hold u fixed.",T`The exponent derivative is $y-${k}x$.|At the point both x and y are one. Multiply the derivative by $e^1$.`,"Both arguments vary with v.");
 }
 for(const row of [
 ["parts","A missing boundary","For differentiable f with continuous derivative and $f(0)=2,f(3)=7$, what is $∫_0^3 (xf'(x)+f(x))\\,dx$?","21|15|5|19","Reverse the product rule.","The integrand differentiates xf. Evaluate the product at both ends and subtract.","The lower term contains a factor of zero."],
 ["trig","Back substitution","With $x=3\\tan θ$ on the principal tangent branch, express $\\cos θ$ in x.","$3/\\sqrt{9+x^2}$|$x/\\sqrt{9+x^2}$|$\\sqrt{9+x^2}/3$|$3/\\sqrt{9-x^2}$","Use a right triangle.","The adjacent side is three and the hypotenuse is the root of nine plus x squared. Cosine is positive on this branch.","Sine uses the opposite side."],
 ["fractions","Parity check","In $(Ax+B)/(x^2+1)+(Cx+D)/(x^2+4)$ representing $x/(x^4+5x^2+4)$, which coefficients vanish?","B and D|A and C|A and B|C and D","Separate even and odd terms.","The even numerator after clearing is $(B+D)x^2+4B+D$. Both coefficients must be zero. The odd terms give A = 1/3 and C = −1/3.","Even denominators do not force an even sum."],
 ["improper","Two independent tails","When does $∫_0^∞ x^p/(1+x^3)\\,dx$ converge?","−1 < p < 2|−1 ≤ p ≤ 2|p > −1|p < 2","Compare near each endpoint.","At zero the power is p, requiring p above −1. At infinity the power is p−3, requiring p below 2.","Both equality cases have a logarithmic divergence."],
 ["volume","Slice orientation","Horizontal slices of a region have length $2\\sqrt y$ for $0≤y≤4$. Each perpendicular cross section normal to the y-axis is an equilateral triangle on that segment. Find volume.","$8\\sqrt{3}$|$16\\sqrt{3}$|$4\\sqrt{3}$|$8π$","Square the length in the area formula.","Multiply the squared side by the square root of three divided by four. Integrate y times the square root of three from zero to four.","The base is the full side."],
 ["alternating","Rearrangement","A convergent series changes sum under a permutation. Which statement follows?","It converges conditionally|It converges absolutely|Its terms fail to approach zero|Its original partial sums are unbounded","Recall the invariance theorem.","Absolute convergence preserves the sum under every permutation. The original converges, ruling out divergence.","A permutation need not preserve the sum in the conditional case."],
 ["vectors","Line or plane","The equations $x+y=1$ and $y+z=3$ hold together. Which is a direction vector of their intersection?","(1,−1,1)|(1,1,1)|(1,−1,−1)|(0,1,1)","Use both normals.","Cross (1,1,0) with (0,1,1). The resulting direction has zero dot product with each normal.","Either normal alone satisfies only one plane constraint at best."],
 ["partials","Tilted paths","For $f(x,y)=xy/(x^2+4y^2)$ off zero, which value is attained along $x=2y$ but not along either axis?","1/4|1/2|0|−1/4","Substitute before taking a limit.","The numerator becomes twice y squared and the denominator eight times y squared. The axes give zero, so no joint limit exists.","Two agreeing axis tests are insufficient."]
 ])choice(...row);
})();
