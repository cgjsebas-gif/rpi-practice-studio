// Each checkpoint is a scalar, an expression in x, a tuple, a classification or a radius and interval.
window.CalcSteps=(()=>{
  const raw=String.raw,sourceTag="MATH 1020 · Original practice · Advanced calculus";
  const interval=(radius,a,b,brackets)=>({format:"interval",expected:[radius,a,b],brackets,guide:"Enter radius and interval, e.g. 2; [0,4)."});
  function problem(hub,key,title,prompt,hint,trap,...items){
    const base=bank.find(q=>q.hub==="calculus-2-"+hub);
    const {options,format,expected,mathKey,guide,scheme,...common}=base;
    const id=base.hub+"-advanced-"+key;
    const checkpoints=items.map(([ask,value,reason],i)=>{
      const step={id:id+"-"+i,tool:"math",ask,reason};
      if(Array.isArray(value))return {...step,format:"tuple",expected:value,guide:"Enter "+value.length+" values separated by commas, in the requested order."};
      if(typeof value==="object")return {...step,...value};
      if(["absolute","conditional","divergent"].includes(value))return {...step,format:"classification",expected:value,guide:"Enter absolute, conditional or divergent."};
      return {...step,mathKey:String(value)};
    });
    const solution=checkpoints.map((s,i)=>(i+1)+". "+s.reason).join("\n")+"\nTrap — "+trap;
    bank.push({...common,id,title,prompt,hint,solution,explanation:solution,source:sourceTag,sourceTag,sourceGroup:sourceTag,
      type:"Multi-step calculus",kind:"calculusSteps",objective:title,answer:[],diagram:"",commonTrap:trap,checkpoints,
      difficulty:items.length>2?"Challenge":"Exam-Level",minutes:items.length*5,
      clarify:prompt,setup:items[0][0]+" "+hint,calculate:"Keep exact expressions until the end. Check each result against the conditions in the prompt.",rubric:checkpoints.map(s=>s.ask)});
    hubs.find(h=>h.id===base.hub).examples.push(id);
  }
  const {PI:pi,E:e,sqrt,log}=Math;
  problem("parts","osc","Damped oscillation",raw`Evaluate $I=\int_0^{\pi}e^{-2x}\sin(3x)\,dx$ by closing a cycle of integrations by parts.`,
    "Write a second equation for the corresponding cosine integral.","At the upper bound cosine is negative, so the boundary contributions add.",
    [raw`If $J=\int_0^{\pi}e^{-2x}\cos(3x)\,dx$, find $J/I$ by integrating the cosine factor.`,"2/3",raw`The sine boundary term vanishes, giving $J=2I/3$.`],
    [raw`Integrate the sine factor. Find $I+2J/3$.`,"(1+exp(-2pi))/3",raw`The boundary term is $[-e^{-2x}\cos(3x)/3]_0^\pi=(1+e^{-2\pi})/3$.`],
    ["Solve for I.","3*(1+exp(-2pi))/13",raw`Substitute $J=2I/3$ to get $I=3(1+e^{-2\pi})/13$.`]);
  problem("parts","inverse","An inverse tangent moment",raw`Evaluate $\int_0^1 x^3\arctan(x)\,dx$.`,
    "Differentiate arctangent and divide the resulting polynomials.","The remainder after long division contributes an arctangent.",
    [raw`Enter the boundary contribution $[uv]_0^1$ using $u=\arctan x$.`,"pi/16",raw`With $v=x^4/4$ the upper product is $\pi/16$.`],
    [raw`Compute $\int_0^1 x^4/(1+x^2)\,dx$.`,"pi/4-2/3",raw`Divide to get $x^2-1+1/(1+x^2)$, giving $\pi/4-2/3$.`],
    ["Combine to evaluate the original moment.","1/6",raw`Subtract a quarter of the second result from $\pi/16$ to obtain $1/6$.`]);
  problem("parts","log","Repeated logarithmic reduction",raw`Find $\int_1^e x^2(\ln x)^2\,dx$ by reduction.`,
    "Differentiate one power of the logarithm at a time.","The lower endpoint of the final polynomial primitive contributes a constant.",
    [raw`First compute $\int_1^e x^2\ln x\,dx$.`,"(2e^3+1)/9",raw`Use $x^3\ln(x)/3-x^3/9$ at both endpoints for $(2e^3+1)/9$.`],
    ["Enter the requested second logarithmic moment.","(5e^3-2)/27",raw`Subtract two thirds of the first moment from $e^3/3$ to obtain $(5e^3-2)/27$.`]);
  problem("parts","nested","Exponential substitution and parts",raw`Evaluate $\int_0^{\ln 2} x e^x/(1+e^x)^2\,dx$ using $u=e^x$.`,
    "Integrate the rational factor and differentiate ln u.","The lower endpoint contributes through the logarithm of 1+u.",
    ["Find the transformed upper limit.",2,"Exponentiation gives 2."],
    ["Enter the transformed integrand, using x in place of u.","ln(x)/(1+x)^2",raw`Since $dx=du/u$, the integrand becomes $\ln(u)/(1+u)^2$.`],
    ["Evaluate the integral.","5*ln(2)/3-ln(3)",raw`Parts gives $-\ln(2)/3$ plus the integral of $1/u-1/(1+u)$ from 1 to 2, giving $5\ln(2)/3-\ln(3)$.`]);
  problem("parts","root","A logarithm under a radical",raw`Compute $\int_0^3 \sqrt{1+x}\ln(1+x)\,dx$.`,
    "Use the logarithm as the differentiated factor.","Subtract the lower endpoint even though its logarithm is zero.",
    [raw`For $u=\ln(1+x)$ and $v=2(1+x)^{3/2}/3$, compute $\int_0^3 v\,du$.`,"28/9",raw`The remaining integral is $2/3$ times the integral of $\sqrt{1+x}$, giving $28/9$.`],
    ["Evaluate the original integral.","16*ln(4)/3-28/9",raw`The upper product is $16\ln(4)/3$. Subtraction gives $16\ln(4)/3-28/9$.`]);

  problem("trig","triangle","Back-substitution triangle",raw`For $x>0$ integrate $x^2/(x^2+9)^{3/2}$ from 0 to 4 using $x=3\tan\theta$.`,
    "Write the transformed expression as secant minus cosine.","The triangle has hypotenuse 5, not 4.",
    [raw`Enter $\sin\theta$ as a function of x.`,"x/sqrt(x^2+9)",raw`The legs are x and 3, so $\sin\theta=x/\sqrt{x^2+9}$.`],
    ["Give the definite integral.","ln(3)-4/5",raw`Integrate $\sec\theta-\cos\theta$ to obtain $\ln(\sec\theta+\tan\theta)-\sin\theta$. At the top this is $\ln3-4/5$, and at zero it vanishes.`]);
  problem("trig","repeat","Repeated pole and quadratic",raw`Evaluate $\int_0^1 (3x^2+4x+5)/((x+1)^2(x^2+1))\,dx$.`,
    "Clear the denominators, then evaluate at the repeated root and compare coefficients.","A repeated linear factor requires both powers.",
    [raw`Enter A, B, C, D for the sum of $A/(x+1)$, $B/(x+1)^2$ and $(Cx+D)/(x^2+1)$.`,[1,2,-1,2],raw`At $x=-1$ obtain $B=2$. Match the cubic, constant and linear coefficients to get $C=-A$, $A+D=3$ and $2D=4$. Thus $A=1,C=-1,D=2$.`],
    ["Evaluate the definite integral.","1+ln(2)/2+pi/2",raw`The linear terms give $\ln2+1$. The quadratic contributes $-\ln(2)/2+\pi/2$, giving $1+\ln(2)/2+\pi/2$.`]);
  problem("trig","powers","Mixed trigonometric powers",raw`Evaluate $\int_0^{\pi/3}\sin^5 x\cos^2 x\,dx$ exactly.`,
    "Extract one sine and convert the rest using cosine.","Reverse the limits when absorbing the negative differential.",
    ["With u = cos x and increasing limits, enter the polynomial integrand in x instead of u.","x^2*(1-x^2)^2",raw`The new range is $1/2$ to 1 with integrand $u^2-2u^4+u^6$.`],
    ["Evaluate the original integral.","8/105-1/24+1/80-1/896",raw`Evaluate $u^3/3-2u^5/5+u^7/7$ to obtain $8/105-1/24+1/80-1/896$.`]);
  problem("trig","circle","A shifted semicircle moment",raw`Evaluate $\int_1^3 (x-1)^2\sqrt{4-(x-1)^2}\,dx$.`,
    "Shift first, then set the shifted variable equal to twice a sine.","The differential contributes another factor of two.",
    [raw`After $x-1=2\sin\theta$, give K in $K\sin^2(2\theta)$ including the Jacobian.`,"4",raw`The product becomes $16\sin^2\theta\cos^2\theta=4\sin^2(2\theta)$.`],
    ["Evaluate the integral.","pi",raw`On $[0,\pi/2]$ the squared sine averages one half over its full period, so the result is $\pi$.`]);
  problem("trig","rational","A rational integral with two scales",raw`Compute $\int_0^2 (x+6)/((x+2)(x^2+4))\,dx$.`,
    "Clear denominators before separating logarithmic and inverse tangent contributions.","The inverse tangent has argument x/2, giving a scale of one half.",
    [raw`Enter A, B, C for $A/(x+2)+(Bx+C)/(x^2+4)$.`,[.5,-.5,2],raw`Substitute −2 to obtain $A=1/2$, then match powers to get $B=-1/2$ and $C=2$.`],
    ["Evaluate the definite integral.","ln(2)/4+pi/4",raw`The logs combine as $\ln2/2-\ln2/4$. The remaining integral gives $\arctan(1)=\pi/4$.`]);

  problem("improper","tail","An exponential tail",raw`Evaluate $\int_1^\infty \ln(x)/x^3\,dx$ and quantify the truncation error at 2.`,
    "Use integration by parts before sending the upper bound to infinity.","The logarithmic boundary term at the cutoff must be retained.",
    [raw`Give the tail integral from x to infinity as a function of $x>0$.`,"(2ln(x)+1)/(4x^2)",raw`The upper product tends to zero. The lower term is $\ln(x)/(2x^2)$ and the residual tail is $1/(4x^2)$.`],
    ["Enter the full integral and the error after truncating at 2.",[.25,(2*log(2)+1)/16],raw`The tail evaluated at 1 and 2 gives $1/4$ and $(2\ln2+1)/16$.`]);
  problem("improper","split","Integrable interior singularity",raw`Evaluate $\int_{-7}^{28}1/|x-1|^{2/3}\,dx$ as two separate improper limits.`,
    "Measure positive distance from the singularity on each side.","An absolute value prevents cancellation across the singularity.",
    ["Enter the left and right contributions.",[6,9],raw`Integrate $u^{-2/3}$ to $3u^{1/3}$. The distances are 8 and 27, giving 6 and 9.`],
    ["What fraction of the total comes from within one unit of the singularity?","2/5",raw`Each unit interval contributes 3, so the fraction is $6/15=2/5$.`]);
  problem("improper","washer","Washers with an offset axis",raw`Rotate the region between $y=x$ and $y=x^2$ about $y=2$.`,
    "The lower curve is farther from this axis.","Square each radius before subtracting.",
    ["Give the washer area divided by π as a function of x.","(2-x^2)^2-(2-x)^2",raw`The radii are $2-x^2$ and $2-x$ on $[0,1]$. Their squared difference is $4x-5x^2+x^4$.`],
    ["Find the volume.","8pi/15",raw`Multiply $2-5/3+1/5=8/15$ by $\pi$.`]);
  problem("improper","pump","Partially filled conical tank","An inverted right cone is 6 m tall with top radius 3 m. Liquid of weight density 10 kN/m³ fills it to 4 m above the tip. Pump to an outlet 2 m above the rim.",
    "Use similar triangles at height x above the tip.","Liquid height sets the bounds. Outlet height sets the lift.",
    ["Give the work integrand in kJ per metre as a function of height x.","10pi*(x/2)^2*(8-x)",raw`The radius is $x/2$ and the lift is $8-x$, giving $10\pi(x/2)^2(8-x)$.`],
    ["Find the required work in kJ.","800pi/3",raw`Integrate to $(5\pi/2)[8x^3/3-x^4/4]_0^4=800\pi/3$.`]);
  problem("improper","cable","A cable with exact arc length",raw`A profile follows $y=x^3/6+1/(2x)$ for $1\le x\le2$. Find its length and the mass at constant linear density 6 kg/m. Coordinates are in metres.`,
    "Look for a perfect square inside the arc length radical.","Use the positive square root, not the signed slope.",
    ["Give ds/dx in terms of x.","(x^2+1/x^2)/2",raw`The slope is $(x^2-x^{-2})/2$, so $1+(y')^2=(x^2+x^{-2})^2/4$.`],
    ["Enter length in metres and mass in kg.",[17/12,17/2],raw`Evaluate $[x^3/6-1/(2x)]_1^2=17/12$. Multiply by 6 to get $17/2$.`]);

  problem("polar","curvature","Differentiate twice along a path",raw`For $x=t^2+2t$ and $y=t^3-3t$, analyze the tangent at $t=2$.`,
    "Differentiate the slope with respect to t before dividing by the horizontal velocity.","A second time derivative is not a second derivative with respect to x.",
    ["Enter x, y and dy/dx at that point.",[8,2,1.5],raw`Position is $(8,2)$ and the slope is $9/6=3/2$.`],
    [raw`Evaluate $d^2y/dx^2$ there.`,"1/4",raw`For $t\ne-1$, slope simplifies to $3(t-1)/2$. Divide its derivative by 6 to get $1/4$.`]);
  problem("polar","loop","Inner loop of a limaçon",raw`Find the area of the inner loop of $r=1-2\cos\theta$.`,
    "Choose the interval around zero where r is negative.","Squaring a negative radius gives positive area. Do not include the outer loop.",
    ["Give the two bounding angles nearest zero, in increasing order.",[-pi/3,pi/3],raw`Set cosine equal to $1/2$, giving $-\pi/3$ and $\pi/3$.`],
    ["Enter the inner area.","pi-3sqrt(3)/2",raw`Symmetry cancels the half. Evaluate $[3\theta-4\sin\theta+\sin(2\theta)]_0^{\pi/3}=\pi-3\sqrt3/2$.`]);
  problem("polar","overlap","Overlap of unequal circles",raw`Find the area inside both $r=2\cos\theta$ and $r=4\sin\theta$.`,
    "Use the smaller positive radius on each part of the first quadrant.","The first segment is bounded by the sine circle.",
    ["Find the nonzero intersection angle in radians.","atan(1/2)",raw`Equating radii gives $\tan\theta=1/2$. Write $a=\arctan(1/2)$.`],
    ["Find the area from angle zero to that intersection.","4atan(1/2)-8/5",raw`Integrating $8\sin^2\theta$ gives $4a-2\sin(2a)=4a-8/5$.`],
    ["Find the total common area.","pi/2+3atan(1/2)-2",raw`Add the integral of $2\cos^2\theta$ from a to $\pi/2$, namely $\pi/2-a-2/5$, to obtain $\pi/2+3a-2$.`]);
  problem("polar","cycloid","Length of a cycloid segment",raw`For $x=3(t-\sin t)$ and $y=3(1-\cos t)$ on $0\le t\le 3\pi/2$, find the arc length.`,
    "Simplify the speed squared using a half-angle identity.","Account for the half-angle when integrating.",
    [raw`Give K in speed $K\sin(t/2)$ on this interval.`,"6",raw`The squared speed is $18(1-\cos t)=36\sin^2(t/2)$, hence $K=6$.`],
    ["Compute the length.","12+6sqrt(2)",raw`Evaluate $[-12\cos(t/2)]_0^{3\pi/2}=12+6\sqrt2$.`]);
  problem("polar","slope","A tangent in polar coordinates",raw`For $r=2+\sin\theta$ at $\theta=\pi/6$, find the Cartesian tangent line.`,
    "Differentiate both r and the trigonometric factor in each coordinate.","The polar derivative alone is not the Cartesian slope.",
    ["Enter dx/dθ and dy/dθ in that order.",[-.5,3*sqrt(3)/2],raw`Use $r=5/2$ and $r'=\sqrt3/2$. The derivatives are $3/4-5/4=-1/2$ and $3\sqrt3/2$.`],
    ["Enter m and b in y = mx + b.",[-3*sqrt(3),25/2],raw`The slope is $-3\sqrt3$. Substitute $(5\sqrt3/4,5/4)$ to obtain $b=25/2$.`]);

  problem("comparison","sequence","Cancellation in a sequence",raw`Let $a_n=\sqrt{n^2+6n+5}-n$. Find the limit and first correction.`,
    "Rationalize twice, first against n and then against n plus the limit.","The constant inside the radical matters for the correction.",
    [raw`Find $L=\lim_{n\to\infty}a_n$.`,"3",raw`Divide the rationalized numerator and denominator by n. The limit is $6/2=3$.`],
    [raw`Find $\lim_{n\to\infty} n(a_n-L)$.`,"-2",raw`Subtracting $(n+3)^2$ from the radicand gives −4. The new denominator divided by n tends to 2, giving −2.`]);
  problem("comparison","gap","Telescoping with a gap",raw`Evaluate $\sum_{n=1}^{\infty} 6/(n(n+3))$ and its remainder after four terms.`,
    "Three terms survive at each end of a finite sum.","The tail begins at index five.",
    ["Enter the coefficients of 1/n and 1/(n+3).",[2,-2],raw`Matching numerators gives $2/n-2/(n+3)$.`],
    ["Enter the infinite sum and the remainder after four terms.",[11/3,2*(1/5+1/6+1/7)],raw`The initial block gives $2(1+1/2+1/3)=11/3$. The omitted block contributes $2(1/5+1/6+1/7)$.`]);
  problem("comparison","cascade","Repeated signal reflections","A pulse of amplitude 12 generates echoes. Each echo has −3/5 times the previous amplitude. Sum signed amplitudes and squared amplitudes starting with the original pulse.",
    "Squaring affects the common ratio as well as the leading term.","Summing squares differs from squaring the signed sum.",
    ["Give the signed sum.","15/2",raw`The signed sum is $12/(1+3/5)=15/2$.`],
    ["Give the total squared amplitude and the fraction contributed by all echoes excluding the original.",[225,.36],raw`The squared sum is $144/(1-9/25)=225$. The echo fraction is $(225-144)/225=9/25$.`]);
  problem("comparison","integral","Certify a truncation",raw`Use the integral test to bound the remainder of $\sum_{n=1}^{\infty} n^{-3}$ after N terms.`,
    "The decreasing function gives an upper integral starting at N.","Strict inequality excludes equality at the threshold.",
    ["For N = 10, enter lower and upper integral bounds.",[1/242,1/200],raw`The integral from a to infinity equals $1/(2a^2)$. Use 11 and 10, respectively.`],
    [raw`Find the smallest N whose upper integral is strictly below $1/5000$.`,"51",raw`The inequality requires $N^2>2500$, hence $N=51$.`]);
  problem("comparison","logtail","Slow convergence",raw`For $\sum_{n=2}^{\infty}1/(n(\ln n)^3)$ use an integral bound on the tail after N terms.`,
    "Use u = ln x. Solve the resulting inequality for ln N first.","Exponentiate only after solving the squared logarithm inequality.",
    [raw`Give the upper bound as a function of x, with $x=N>1$.`,"1/(2ln(x)^2)",raw`The transformed integral of $u^{-3}$ gives $1/(2(\ln x)^2)$.`],
    ["Find the least integer N for which this bound is at most 1/32.",55,raw`Require $\ln N\ge4$. Since $e^4$ lies between 54 and 55, choose 55.`]);

  problem("alternating","ratio","A factorial boundary",raw`Classify $\sum_{n=1}^{\infty}(-1)^n 4^n(n!)^2/((2n)!(n+1))$. Use $(2n)!/(n!)^2$ asymptotic to $4^n/\sqrt{\pi n}$.`,
    "Compute the exact magnitude ratio before applying the supplied estimate.","A ratio limit of one alone gives no verdict.",
    ["Enter the limit of successive absolute-term ratios.",1,raw`The ratio is $2(n+1)^2/((2n+1)(n+2))$. It tends to one and is less than one for positive n.`],
    [raw`For magnitude asymptotic to $K/n^p$, enter K and p.`,[sqrt(pi),.5],raw`The supplied estimate gives $\sqrt{\pi n}/(n+1)$, so $K=\sqrt\pi$ and $p=1/2$.`],
    ["Classify the signed series.","conditional","Magnitudes decrease to zero, but their sum diverges by limit comparison with the inverse square root. Convergence is conditional."]);
  problem("alternating","root","An exponential hidden in a power",raw`Apply the root test to $\sum_{n=1}^{\infty}(-3)^n (n/(n+2))^{n^2}$.`,
    "Take the nth root before taking a limit.","A base approaching one raised to an unbounded power needs a separate limit.",
    ["Enter the limit of the nth root of the absolute term.","3/e^2",raw`The root is $3/(1+2/n)^n$, tending to $3/e^2$.`],
    ["Classify the original series.","absolute","The root limit is less than one, giving absolute convergence."]);
  problem("alternating","cos","Oscillation without decay",raw`Analyze $\sum_{n=1}^{\infty}(-1)^n n^2(1-\cos(2/n))$.`,
    "Use the quadratic term of the cosine expansion.","Alternating signs cannot compensate for terms that fail to approach zero.",
    ["Enter the limits of the even and odd terms, respectively.",[2,-2],raw`Since $1-\cos(2/n)$ behaves like $2/n^2$, the even limit is 2 and the odd limit −2.`],
    ["Classify the series.","divergent","The terms do not tend to zero, so the divergence test applies."]);
  problem("alternating","estimate","One-sided alternating error",raw`Let $S=\sum_{n=1}^{\infty}(-1)^{n+1}/(3n+1)^3$. Require the next-term bound to be strictly below $10^{-6}$.`,
    "Use the first omitted term and check its sign.","If the bound equals the tolerance, the stated strict requirement fails.",
    ["Find the least number of terms N.",33,raw`Require $3N+4>100$, which gives $N=33$.`],
    [raw`Give the signed first omitted term, then the absolute error bound.` ,[-1/103**3,1/103**3],raw`Index 34 has negative sign. Its value is $-1/103^3$, so the magnitude bound is $1/103^3$.`]);
  problem("alternating","rationalize","A radical comparison",raw`Classify $\sum_{n=1}^{\infty}(-1)^n(\sqrt{n^2+3}-n)/\sqrt n$.`,
    "Rationalize the difference first.","The extra square root in the denominator changes the comparison exponent.",
    [raw`For magnitude $b_n$, find $\lim_{n\to\infty}n^{3/2}b_n$.`,"3/2",raw`After rationalization the scaled term is $3n/(\sqrt{n^2+3}+n)$, tending to $3/2$.`],
    ["Classify the series.","absolute",raw`Compare magnitudes with $n^{-3/2}$. The finite positive limit proves absolute convergence.`]);

  problem("power","left","A reversed alternating endpoint",raw`Find the real interval for $\sum_{n=1}^\infty (-1)^n(2x-3)^n/(5^n n)$.`,
    "Solve the absolute ratio inequality first.","The negative base cancels the alternating sign at the left endpoint.",
    ["Enter center and radius.",[1.5,2.5],raw`From $|2x-3|<5$ obtain center $3/2$ and radius $5/2$.`],
    ["Classify the left endpoint.","divergent","At −1 both signs cancel, giving the harmonic series."],
    ["Test the right endpoint and enter radius and full interval.",interval(2.5,-1,4,"(]"),raw`At 4 the alternating harmonic series converges. Radius $5/2$, interval $(-1,4]$.`]);
  problem("power","derivative","A second derivative at the boundary",raw`Differentiate $\sum_{n=2}^\infty (x+1)^n/(3^n n^3)$ twice and find the new real interval.`,
    "Retain both falling factors in n.","A second derivative can change both endpoint classifications.",
    ["Enter the coefficient of (x+1)² in the second derivative.","12/(81*64)",raw`Use $n=4$. The coefficient is $4(3)/(3^4 4^3)=1/432$.`],
    ["Classify the new series at x = −4.","conditional",raw`The sign alternates and the magnitude $(n-1)/(9n^2)$ decreases to zero for $n\ge2$ but behaves like $1/(9n)$.`],
    ["Check x = 2 and enter radius and interval.",interval(3,-4,2,"[)"),raw`At 2 the positive terms compare to the harmonic series. The radius remains 3 and the interval is $[-4,2)$.`]);
  problem("power","even","Even powers at the boundary",raw`Analyze $\sum_{n=1}^\infty (-1)^{n+1}(x-4)^{2n}/(16^n\sqrt n)$.`,
    "Apply the ratio test to the squared displacement.","The even exponent eliminates the sign of the displacement at both ends.",
    ["Enter the left and right candidate endpoints.",[0,8],raw`Solve $(x-4)^2<16$ to obtain 0 and 8 as candidates.`],
    ["Classify the series at x = 0.","conditional",raw`The alternating inverse square roots converge, but their absolute sum diverges.`],
    ["Check x = 8 and enter radius and interval.",interval(4,0,8,"[]"),raw`At 8 the same alternating series occurs. Radius 4 and interval $[0,8]$.`]);
  problem("power","primitive","Integrate and retest",raw`Let $F(x)=\int_2^x\sum_{n=1}^{\infty}(t-2)^n/(4^n n)\,dt$. Find its power series interval.`,
    "Divide by the new exponent when integrating.","Retest endpoints using the integrated coefficients.",
    ["Find the coefficient of (x−2)⁴.","1/768",raw`The $n=3$ term contributes $1/(4^3·3·4)=1/768$.`],
    ["Classify at x = −2.","absolute",raw`The magnitudes become $4/(n(n+1))$, a convergent telescoping series.`],
    ["Check x = 6 and enter radius and interval.",interval(4,-2,6,"[]"),raw`At 6 the same absolute bound holds. Radius 4 and interval $[-2,6]$.`]);
  problem("power","logs","A logarithmic endpoint trap",raw`Analyze $\sum_{n=2}^\infty (3x+6)^n/(6^n\ln n)$.`,
    "Compare the positive endpoint with harmonic terms.","An endpoint series can diverge even though its terms approach zero.",
    ["Give the center and radius.",[-2,2],raw`The geometric base is $(x+2)/2$, giving center −2 and radius 2.`],
    ["Classify the series at x = −4.","conditional",raw`The alternating magnitudes decrease to zero. The absolute terms exceed $1/n$.`],
    ["Check x = 0 and enter radius and interval.",interval(2,-4,0,"[)"),raw`At zero the positive series diverges by comparison with the harmonic series. Radius 2 and interval $[-4,0)$.`]);

  problem("taylor","limit","Cancellation through fourth order",raw`Evaluate $\lim_{x\to0}(\ln(1+x)-x+x^2/2-x^3/3)/(\cos x-1+x^2/2)$.`,
    "Retain the first surviving power in each series.","The fourth-degree logarithm coefficient has negative sign.",
    ["Enter the numerator and denominator coefficients of x⁴.",[-.25,1/24],raw`The logarithm contributes $-1/4$ and cosine contributes $1/24$.`],
    ["Find the limit.",-6,raw`Cancel $x^4$ and divide the leading coefficients to get −6.`]);
  problem("taylor","gaussian","Approximate a Gaussian integral",raw`Approximate $\int_0^1 e^{-x^2/2}\,dx$ using the first four nonzero terms, then bound the error.`,
    "Integrate each power before using the alternating error theorem.","The error is bounded by the integrated omitted term.",
    ["Enter the coefficient of x⁶ in the integrand.","-1/48",raw`The cubic term of the exponential gives $(-x^2/2)^3/6=-x^6/48$.`],
    ["Give the approximation.","1-1/6+1/40-1/336",raw`Integrating gives $1-1/6+1/40-1/336$.`],
    ["Give the first omitted integrated term magnitude.","1/3456",raw`Integrate $x^8/(16·24)$ to get $1/3456$. Alternating magnitudes decrease on the interval.`]);
  problem("taylor","product","Multiply two expansions",raw`For $f(x)=e^{2x}\sin x$, compute the fifth derivative at zero using series.`,
    "Pair exponents that sum to five.","A series coefficient must be multiplied by a factorial to recover the derivative.",
    ["Give the coefficient of x⁵.","41/120",raw`The contributions are $16/24-2/6+1/120=41/120$.`],
    ["Evaluate the fifth derivative at zero.",41,raw`Multiply the coefficient by $5!=120$ to obtain 41.`]);
  problem("taylor","bound","Guarantee a logarithmic tolerance",raw`Approximate $\ln(1.2)$ using the Maclaurin polynomial of $\ln(1+x)$. Use the Lagrange bound on $[0,0.2]$.`,
    "The derivative magnitude of each order is largest at zero.","The bound for degree n uses derivative order n+1.",
    ["Give the maximum absolute fifth derivative.",24,raw`The magnitude is $24/(1+x)^5$, maximized at zero.`],
    ["Find the degree-four error bound.","1/15625",raw`The bound is $(1/5)^5/5=1/15625$.`],
    [raw`Find the smallest degree yielding a bound below $10^{-5}$.`,6,raw`Degree 5 gives $1/(6·5^6)>10^{-5}$. Degree 6 gives $1/(7·5^7)<10^{-5}$.`]);
  problem("taylor","arctan","Integrate an inverse tangent series",raw`Expand $F(x)=\int_0^x \arctan(t^2)/t\,dt$ near zero, using the continuous extension of the integrand.`,
    "Substitute into the odd-power series before dividing by t.","Divide by the new exponent after integrating.",
    ["Enter the first three nonzero exponents.",[2,6,10],raw`The integrand starts $t-t^5/3+t^9/5$, so integration gives powers 2, 6, 10.`],
    ["Enter the corresponding coefficients.",[.5,-1/18,1/50],raw`The polynomial starts $x^2/2-x^6/18+x^{10}/50$.`]);

  problem("vectors","plane","Project onto a plane",raw`A plane contains $A=(1,0,1)$, $B=(2,1,1)$ and $C=(1,1,2)$. Project $P=(4,0,2)$ orthogonally onto it.`,
    "Use the ordered cross product and a signed normal displacement.","Divide by the squared length of the normal for the projection coefficient.",
    ["Enter the components of AB × AC.",[1,-1,1],raw`Cross $(1,1,0)$ with $(0,1,1)$ to obtain $(1,-1,1)$. The plane is $x-y+z=2$.`],
    ["Find the perpendicular distance from P.","4/sqrt(3)",raw`The residual is $4+2-2=4$. Divide by $\sqrt3$.`],
    ["Enter the three coordinates of the projection.",[8/3,4/3,2/3],raw`Subtract $(4/3)(1,-1,1)$ from P to obtain $(8/3,4/3,2/3)$.`]);
  problem("vectors","sphere","Intersect a sphere and a plane",raw`The sphere $x^2+y^2+z^2-4x+2y-6z=11$ meets $2x-y+2z=5$. Find the enclosed circular area in that plane.`,
    "Complete all three squares, then use a right triangle.","Use the perpendicular center-to-plane distance, not the plane constant.",
    ["Enter the sphere center coordinates followed by the radius.",[2,-1,3,5],raw`Completing squares gives center $(2,-1,3)$ and squared radius $11+4+1+9=25$.`],
    ["Enter the area of the intersection disk.","21pi",raw`The center is $|11-5|/3=2$ from the plane. The disk area is $\pi(25-4)=21\pi$.`]);
  problem("vectors","skew","Minimum separation of skew lines",raw`Two lines are $(1,0,0)+s(1,1,0)$ and $(0,1,5)+t(0,1,1)$. Find the parameters of closest approach and the distance.`,
    "Make the joining displacement perpendicular to both directions.","The two lines use independent parameters.",
    ["Enter the minimizing s and t, respectively.",[-2,-4],raw`The displacement is $(1+s,s-1-t,-5-t)$. Orthogonality gives $2s-t=0$ and $s-6-2t=0$, hence $s=-2,t=-4$.`],
    ["Compute the minimum distance.","sqrt(3)",raw`The displacement $(-1,1,-1)$ has length $\sqrt3$.`]);
  problem("vectors","tangent","Recover a space trajectory",raw`Given $a(t)=(2,6t,0)$, $v(0)=(0,0,2)$ and $r(0)=(1,-1,0)$, analyze the motion at $t=1$.`,
    "Integrate component by component with separate constants.","Normalize velocity, not position, for the unit tangent.",
    ["Enter the position at t = 1.",[2,0,2],raw`Integrate to $v=(2t,3t^2,2)$ and $r=(1+t^2,-1+t^3,2t)$. At 1 this is $(2,0,2)$.`],
    ["Enter the components of the unit tangent.",[2/sqrt(17),3/sqrt(17),2/sqrt(17)],raw`Divide $(2,3,2)$ by its length $\sqrt{17}$.`],
    ["Find the instantaneous rate of change of speed.","22/sqrt(17)",raw`Project acceleration onto the tangent to get $(4+18)/\sqrt{17}$.`]);
  problem("vectors","spiral","Length of a rising spiral",raw`For $r(t)=(e^t\cos t,e^t\sin t,2e^t)$, find arc length from 0 to $\ln3$ and the halfway parameter.`,
    "In the squared speed, the mixed sine and cosine terms cancel.","Half of the elapsed parameter interval need not give half the distance.",
    ["Give the speed as a function of x, using x in place of t.","sqrt(6)*exp(x)",raw`The first two squared velocities sum to $2e^{2t}$. The third adds $4e^{2t}$, so speed is $\sqrt6 e^t$.`],
    ["Enter total length and the parameter at half that length.",[2*sqrt(6),log(2)],raw`The distance is $\sqrt6(e^t-1)$. The total is $2\sqrt6$ and halfway occurs at $\ln2$.`]);

  problem("partials","domain","Domain and a level ellipse",raw`For $f(x,y)=\ln(16-4x^2-y^2)$, compare the domain and the level $f=\ln7$.`,
    "A logarithm requires positive input. Exponentiate the level equation.","The excluded boundary has zero area but is not in the domain.",
    ["Give the x and y semiaxes of the domain boundary.",[2,4],raw`The domain satisfies $4x^2+y^2<16$. Divide the boundary equation by 16 for semiaxes 2 and 4.`],
    ["Give the area in the domain outside the level ellipse.","7pi/2",raw`The level satisfies $4x^2+y^2=9$. Subtract $\pi(3/2)3$ from $8\pi$ to get $7\pi/2$.`]);
  problem("partials","path","Detect a curved-path obstruction",raw`Suppose $f(x,y)=x^2y/(x^4+4y^2)$ off the origin. Analyze the limit using $y=kx^2$.`,
    "Cancel the common fourth power along a parabola.","Agreement along straight lines alone cannot establish a limit.",
    ["Enter the path limit as an expression in x, using x in place of k.","x/(1+4x^2)",raw`Substitution gives $kx^4/((1+4k^2)x^4)=k/(1+4k^2)$.`],
    ["Enter the limits for k = 0 and k = 1/2, then their absolute difference.",[0,.25,.25],raw`These give 0 and $1/4$. The positive gap of $1/4$ proves nonexistence.`]);
  problem("partials","mixed","Mixed derivatives with a coupling term",raw`Let $f(x,y)=x^2e^{xy}+y\ln x$ for $x>0$. Analyze $f$ at $(1,1)$.`,
    "Differentiate first, then evaluate. Account for both product and chain rules.","Evaluating y too early destroys dependence needed for the mixed derivative.",
    ["Enter the two first partials in x, y order.",[3*e+1,e],raw`Use $f_x=(2x+x^2y)e^{xy}+y/x$ and $f_y=x^3e^{xy}+\ln x$. At the point these are $3e+1$ and e.`],
    ["Enter the common mixed partial derivative.","4e+1",raw`Differentiate the second expression in x to obtain $(3x^2+x^3y)e^{xy}+1/x$. Smoothness gives both orders equal to $4e+1$.`]);
  problem("partials","plane","Linearize a sensor response",raw`Use $T(x,y)=\sqrt{9+x^2y}$ near $(2,4)$ to estimate the output at $(2.05,3.9)$.`,
    "Compute both sensitivities at the original input.","The negative y increment decreases the predicted output.",
    ["Enter the x and y sensitivities.",[1.6,.4],raw`At $T=5$, use $xy/T=8/5$ and $x^2/(2T)=2/5$.`],
    ["Enter a, b, c for the tangent plane z = ax + by + c.",[1.6,.4,.2],raw`Expand $5+1.6(x-2)+0.4(y-4)$ to get coefficients 1.6, 0.4, 0.2.`],
    ["Give the linear estimate.",5.04,raw`The change is $1.6(0.05)+0.4(-0.1)=0.04$. Add 5 to get 5.04.`]);
  problem("partials","chain","Composite acceleration",raw`Let $z=x^2e^y$ with $x=1+\sin t$ and $y=\ln(1+t^2)$. Find the first two time derivatives at zero.`,
    "Combine the input accelerations with all second-partial terms.","Even when the first y rate vanishes, the y acceleration can contribute.",
    ["Enter x′, y′, x″, y″ at zero.",[1,0,0,2],raw`Differentiate the inputs. At zero the first rates are 1 and 0 and the second rates are 0 and 2.`],
    ["Enter dz/dt at zero.",2,raw`The gradient is $(2,1)$. Its dot product with $(1,0)$ is 2.`],
    ["Enter the second time derivative at zero.",4,raw`Only $z_{xx}(x')^2+z_y y''$ survives, giving $2+2=4$.`]);

  function read(p,raw){
    let parsed;
    try{parsed=JSON.parse(raw)}catch{}
    const answers=p.checkpoints.map((_,i)=>typeof parsed?.answers?.[i]==="string"?parsed.answers[i].slice(0,500):"");
    const index=Number.isInteger(parsed?.index)?Math.max(0,Math.min(answers.length-1,parsed.index)):0;
    return {index,answers,step:p.checkpoints[index],value:answers[index],last:index===answers.length-1};
  }
  function write(p,raw,value){
    const {answers,index}=read(p,raw);
    answers[index]=value.slice(0,500);
    return JSON.stringify({answers,index});
  }
  function grade(p,raw){
    const {answers}=read(p,raw);
    const marks=p.checkpoints.map((step,i)=>CalculusCheck.check(step,answers[i]));
    const bad=marks.findIndex(m=>!m||m.status==="invalid");
    if(bad!==-1)return {status:"invalid",message:"Complete step "+(bad+1)+" before submitting."};
    const missed=marks.flatMap((m,i)=>m.status==="correct"?[]:[i+1]);
    return missed.length?{status:"incorrect",message:"Review step "+missed.join(", ")+". The worked solution stays hidden."}:
      {status:"correct",message:"All "+answers.length+" checkpoints match. Check your supporting work and notation."};
  }
  function history(p,raw,exam=false,review=false){
    const {answers,index}=read(p,raw);
    return answers.slice(0,review?answers.length:index).map((v,i)=>{
      const step=p.checkpoints[i],view=CalculusCheck.preview(v,step);
      const label=exam?"Locked":CalculusCheck.check(step,v)?.status==="correct"?"✓ Correct":"Review";
      return '<details><summary>Step '+(i+1)+' · '+label+'</summary><p>'+StudioStem.render(step.ask)+'</p><div class="math-output">'+(view.html||"No preview available")+'</div></details>';
    }).join("");
  }
  function panel(p,raw,exam){
    const {index,step}=read(p,raw);
    return '<section id="calc-stage" class="panel" style="min-width:0;overflow-x:auto" aria-live="polite">'+history(p,raw,exam)+
      '<div class="eyebrow">Step '+(index+1)+' of '+p.checkpoints.length+' · '+(exam?"Lock each step · results after exam":"Check each step")+'</div><p>'+StudioStem.render(step.ask)+'</p>'+
      (step.guide?'<p class="small muted">'+step.guide+'</p>':'')+'</section>';
  }
  return {read,write,grade,panel,history};
})();
