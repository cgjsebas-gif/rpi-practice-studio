// Fixed cases, stable order. The expressions below double as exact grading keys.
(()=>{
  const {math,choice,pair}=StudioExerciseBank("round2");
  const tex=String.raw, pi=Math.PI;
  const fact=n=>n<2?1:n*fact(n-1);
  const cases=(h,data,fn)=>{
    for(const row of data)fn(...row);
  };
  const integral=(h,title,formula,key,hint,step,trap)=>
    math(h,title,"Evaluate $"+formula+"$.",key,hint,step+"|The exact value is $"+key.replace(/\^\(([^()]*)\)/g,"^{$1}").replaceAll("*","\\cdot ").replaceAll("pi","\\pi ").replaceAll("ln","\\ln ").replaceAll("exp","\\exp ")+"$.",trap);
  const part=(...args)=>integral("parts",...args);
  cases("parts",[[2,3],[3,2],[4,5],[5,4]],(a,b)=>{
    const k=a+1;
    part(`Log moment at ${b}`,tex`\int_1^{${b}}x^{${a}}\ln x\,dx`,`${b**k}*ln(${b})/${k}-${b**k-1}/${k*k}`,"Differentiate the logarithm.",
      tex`Take $v=x^{${k}}/${k}$. Evaluate $[v\ln x]_1^{${b}}$ and subtract the integral of $x^{${a}}/${k}$.`,"Only the logarithmic boundary term vanishes at one.");
    part(`Exponential response · rate ${a}`,tex`\int_0^1 x e^{${a}x}\,dx`,`(${a-1}*exp(${a})+1)/${a*a}`,"Integrate the exponential first.",
      tex`Evaluate $[e^{${a}x}(${a}x-1)/${a*a}]_0^1$ after one integration by parts.`,"Subtract the negative lower term.");
    pair("parts",`Oscillator harmonic ${a}`,tex`Let $I=\int_0^\pi x^2\cos(${a}x)\,dx$.`,"Reduce to a sine moment.",
      tex`Find $J=\int_0^\pi x\sin(${a}x)\,dx$.`,`${(-1)**(a+1)}*pi/${a}`,tex`The remaining cosine integral vanishes. Thus $J=-\pi\cos(${a}\pi)/${a}$.`,
      "Find I.",`${2*(-1)**a}*pi/${a*a}`,tex`The sine boundary vanishes, giving $I=-2J/${a}$.`,"Check the parity of the frequency.");
    pair("parts",`Logarithmic change of scale · ${b}`,tex`Evaluate $\int_1^{e^${b}} (\ln x)^${a}/x\,dx$.`,"Set u=ln x.",
      "Enter the transformed bounds in order.",[0,b],`The logarithms of the endpoints are 0 and ${b}.`,
      "Enter the integral.",`${b**k}/${k}`,tex`The integrand becomes $u^${a}$, so the value is $${b}^{${k}}/${k}$.`,"Do not carry an extra x into the new integral.");
  });
  cases("trig",[[2,3],[3,4],[4,2],[5,6]],(a,b)=>{
    const k=2*b+1;
    integral("trig",`Mixed powers · cosine degree ${2*b}`,tex`\int_0^{\pi/2}\sin^5x\cos^{${2*b}}x\,dx`,`1/${k}-2/${k+2}+1/${k+4}`,
      "Use cosine as the variable.",tex`Reverse the bounds and integrate $u^{${2*b}}(1-2u^2+u^4)$ from 0 to 1.`,"Square the entire leftover factor.");
    integral("trig",`Secant reduction · scale ${a}`,tex`\int_0^{\pi/4}\sec^4x\,\tan^{${a}}x\,dx`,`1/${a+1}+1/${a+3}`,
      "Reserve a secant square.",tex`Use $u=\tan x$. Integrate $u^${a}(1+u^2)$ over the unit interval.`,"The tangent of π/4 is one.");
    pair("trig",`Arc substitution · radius ${b}`,tex`Compute $\int_0^{${b}/2}x^2/\sqrt{${b*b}-x^2}\,dx$.`,tex`Use $x=${b}\sin\theta$.`,
      "Enter the upper angle in radians.","pi/6","The sine at the upper limit is 1/2.",
      "Evaluate the integral.",`${b*b}*(pi/12-sqrt(3)/8)`,tex`Integrate $${b*b}\sin^2\theta$ to obtain $${b*b}(\pi/12-\sqrt3/8)$.`,"The radical cancels with the differential.");
    pair("trig",`Tangent triangle · leg ${a}`,tex`Let $I=\int_0^{${b}} dx/(${a*a}+x^2)^{3/2}$.`,"Use the tangent substitution.",
      tex`At the upper limit give $\sin\theta$ if $x=${a}\tan\theta$.`,`${b}/sqrt(${a*a+b*b})`,`The triangle has legs ${a} and ${b}. Divide the opposite leg by the hypotenuse.`,
      "Evaluate I.",`${b}/(${a*a}*sqrt(${a*a+b*b}))`,tex`The transformed integrand is $\cos\theta/${a*a}$, so divide the first answer by ${a*a}.`,"Keep the squared scale outside the radical.");
  });
  cases("fractions",[[2,5,3],[3,7,2],[4,9,5],[5,8,4]],(a,b,c)=>{
    const d=b-a;
    integral("fractions",`Poles at −${a} and −${b}`,tex`\int_0^${c}\frac{dx}{(x+${a})(x+${b})}`,`ln(${b*(a+c)}/${a*(b+c)})/${d}`,"Subtract the two simple fractions.",
      tex`Divide $1/(x+${a})-1/(x+${b})$ by ${d}. Combine the two logarithms before evaluating.`,"Include the ratio at zero.");
    pair("fractions",`Repeated root at −${a}`,tex`Decompose $(${c}x+${a*c+b})/(x+${a})^2$.`,"Shift the numerator.",
      "Enter coefficients on the simple and double poles respectively.",[c,b],tex`Rewrite the numerator as $${c}(x+${a})+${b}$.`,
      "Integrate the function from 0 to 1.",`${c}*ln(${a+1}/${a})+${b}/${a*(a+1)}`,tex`The log contributes $${c}\ln(${a+1}/${a})$. The reciprocal contributes $${b}/${a*(a+1)}$.`,"A double pole produces a reciprocal.");
    integral("fractions",`Even denominator · scale ${a}`,tex`\int_0^${a}\frac{x^2+${a*a+a}}{x^2+${a*a}}\,dx`,`${a}+pi/4`,"Divide before substituting.",
      tex`Separate 1 and $${a}/(x^2+${a*a})$. The latter integrates to $\arctan(x/${a})$.`,"Include the polynomial part.");
    pair("fractions",`Linear times quadratic · residue ${c}`,tex`Write $(${b}x^2+${a}x+${c})/[x(x^2+1)]$ as $A/x+(Bx+C)/(x^2+1)$.`,
      "Equate the coefficients after clearing denominators.","Enter A,B,C.",[c,b-c,a],`The constant is A, the linear coefficient C and the quadratic coefficient A+B. Thus A=${c}, B=${b-c}, C=${a}.`,
      "Integrate from 1 to √3.",`${c}*ln(3)/2+${b-c}*ln(2)/2+${a}*pi/12`,tex`Use $A\ln x+(B/2)\ln(x^2+1)+C\arctan x$. The angle change is π/12.`,"The quadratic term needs two numerator coefficients.");
  });
  choice("fractions","Proper fraction audit","After division, how many independent coefficients appear in the general real partial fractions for denominator (x−2)³(x²+9)²?","7|5|4|3","Count every power.","Three linear fractions contribute three constants. Two quadratic fractions contribute two coefficients each.","Each repeated quadratic has its own linear numerator.");
  cases("improper",[[2,3],[3,5],[4,2],[5,4]],(a,b)=>{
    integral("improper",`Exponential log tail · ${a}`,tex`\int_{e^${b}}^\infty \frac{dx}{x(\ln x)^{${a+1}}}`,`1/${a*b**a}`,"Let u=ln x.",
      tex`Integrate $u^{-${a+1}}$ from ${b} to infinity. The upper power vanishes.`,"Use the transformed lower limit.");
    integral("improper",`Root singularity · exponent ${a}/${a+1}`,tex`\int_0^${b} (${b}-x)^{-${a}/${a+1}}\,dx`,`${a+1}*${b}^(1/${a+1})`,"Approach the right endpoint from below.",
      tex`With $u=${b}-x$, integrate from zero to ${b}. The primitive $${a+1}u^{1/${a+1}}$ vanishes at zero.`,"A negative exponent above −1 is integrable here.");
    pair("improper",`Survival model · scale ${a}`,tex`For $x\ge0$, a probability density is $c/(x+${a})^{${b+1}}$.`,"First normalize the full tail.",
      "Determine c.",b*a**b,tex`The integral of the unscaled density is $1/(${b}\cdot${a}^${b})$. Take the reciprocal.`,
      `Find the probability that X exceeds ${a+b}.`,`(${a}/${2*a+b})^${b}`,tex`The normalized tail at t is $(${a}/(t+${a}))^${b}$. Substitute t=${a+b}.`,"Use the tail directly, without complementing.");
    integral("improper",`Power times decay · order ${a}`,tex`\int_0^\infty x^${a} e^{-${b}x}\,dx`,`${fact(a)}/${b**(a+1)}`,"Integrate by parts repeatedly.",
      tex`Each pass multiplies by the current degree divided by ${b}. The degree-zero integral contributes another $1/${b}$.`,"Count the last factor after the polynomial disappears.");
  });
  choice("improper","Split the real line","For which p does the integral of 1/(xᵖ+x³) over positive x converge, assuming 0<p<3?","0<p<1|1<p<3|1≤p<3|All allowed p","Compare the dominant power at each end.","The cubic controls infinity and gives convergence. At zero compare with x⁻ᵖ, requiring p<1.","At zero the smaller exponent dominates the denominator.");
  cases("volume",[[2,3],[3,4],[4,1],[5,2]],(a,b)=>{
    integral("volume",`Offset shells · height ${b}`,tex`\int_0^${a}2\pi(${a+b}-x)(${a*a}-x^2)\,dx`,`2*pi*(${2*(a+b)*a**3}/3-${a**4}/4)`,"View the first factor as a shell radius.",
      tex`The area under the parabola is $2(${a})^3/3$ and its first moment is $${a}^4/4$. Subtract that moment from ${a+b} times the area.`,"Keep the factor 2π.");
    pair("volume",`Raised axis · offset ${a}`,tex`Rotate $0\le y\le x^2$ on $[0,${b}]$ about $y=-${a}$.`,"Use vertical washers.",
      "Give area divided by π as a function of x.",`x^4+${2*a}x^2`,tex`Subtract the bore area using $(x^2+${a})^2-${a*a}$.`,
      "Give the volume.",`pi*(${b**5}/5+${2*a*b**3}/3)`,tex`Integrate $\pi(x^4+${2*a}x^2)$ to ${b}, giving $\pi(${b**5}/5+${2*a*b**3}/3)$.`,"Both radii start at the axis.");
    pair("volume",`Hoist a chain · ${a} metres`,`A uniform ${a} m chain weighs ${b} N per metre and hangs vertically over a platform. Pull the entire chain onto the platform.`,"Use initial depth x.",
      "Give work per metre at x.",`${b}x`,`Each metre weighs ${b} N and moves x metres.`,
      "Give total work in joules.",a*a*b/2,`The mean lift is ${a/2} m and total weight is ${a*b} N. Multiply them.`,"The bottom travels farther than the average link.");
    math("volume",`Semicircular slices · base ${a}`,tex`A solid has semicircular sections normal to x with diameter $${a}x^${b}$ on [0,1]. Find its volume.`,`${a*a}*pi/${8*(2*b+1)}`,"Express area in terms of diameter.",
      tex`The section area is $\pi ${a*a}x^{${2*b}}/8$.|Integrate to obtain $${a*a}\pi/${8*(2*b+1)}$.`,"A semicircle uses half a disk of half the diameter.");
  });
  choice("volume","Shell or washer","Rotate the region between y=x³ and y=x on [0,1] about x=−2. What is the shell radius for vertical slices?","x+2|2−x|x³+2|x−x³","Measure horizontally.","The distance from x to −2 is x+2. The curve difference supplies the height.","Radius and height have different roles.");
  cases("polar",[[2,3],[3,5],[4,7],[5,9]],(a,b)=>{
    math("polar",`Petal of a ${b}-leaf rose`,tex`Find one petal area for $r=${a}\sin(${b}\theta)$.`,`${a*a}*pi/${4*b}`,"Take adjacent zeros starting at zero.",
      tex`Integrate half the squared radius from zero to $\pi/${b}$.|The sine square averages 1/2, giving $${a*a}\pi/${4*b}$.`,"A full turn traces more than one petal.");
    pair("polar",`Parametric derivatives · t = ${a}`,tex`Take $x=t^2+${b},y=t^3-${b}t$ at $t=${a}$.`,"Divide parametric velocities.",
      "Give the slope.",`${3*a*a-b}/${2*a}`,tex`Slope is $(3t^2-${b})/(2t)$, so substitute ${a}.`,
      "Give the second derivative of y with respect to x.",`${3*a*a+b}/${4*a**3}`,tex`Differentiate the slope and divide by $2t$ to obtain $(3t^2+${b})/(4t^3)$.`,"Divide by the horizontal velocity again.");
    integral("polar",`Polar arc · rate ${a}`,tex`\int_0^{\ln ${b}} \sqrt{e^{${2*a}x}+${a*a}e^{${2*a}x}}\,dx`,`sqrt(${1+a*a})*${b**a-1}/${a}`,"Factor out the positive exponential.",
      tex`The speed of $r=e^{${a}x}$ is $\sqrt{${1+a*a}}e^{${a}x}$. Integrate and use $e^{${a}\ln ${b}}=${b**a}$.`,"Halve the exponent when extracting the root.");
    pair("polar",`Nested circles · outer diameter ${2*b}`,tex`Compare $r=${2*b}\cos\theta$ and $r=${2*a}\cos\theta$.`,"Multiply by r and complete the square.",
      "Give the outer and inner radii in order.",[b,a],`The centers are (${b},0) and (${a},0). The radii are ${b} and ${a}.`,
      "Find area inside the larger circle and outside the smaller.",`${b*b-a*a}pi`,`They touch at the origin. Subtract the two disk areas to obtain ${b*b-a*a}π.`,"The polar coefficient is a diameter.");
  });
  choice("polar","Vertical tangent audit","For x=t²−4t and y=t²+t, which t gives a vertical tangent?","2|−1/2|0|4","Set horizontal speed to zero.","At t=2, dx/dt=0 and dy/dt=5. The tangent is vertical.","A zero vertical speed instead suggests a horizontal tangent.");
  cases("comparison",[[2,5],[3,7],[4,9],[5,12]],(a,b)=>{
    math("comparison",`Geometric tail · start ${a}`,tex`Sum $\sum_{n=${a}}^\infty ${b}(${a}/${b})^n$.`,`${b}*(${a}/${b})^${a}/(1-${a}/${b})`,"Write the first included term.",
      tex`The first term is $${b}(${a}/${b})^${a}$.|Divide by $1-${a}/${b}$ because the ratio is below one.`,"Do not start at n=0.");
    pair("comparison",`Cancellation · shift ${a}`,tex`Consider $\sum_{n=${a}}^\infty(1/n-1/(n+2))$.`,"Write out several terms.",
      "Which two initial denominator values survive? Enter in increasing order.",[a,a+1],`Cancellation begins with denominator ${a+2}.`,
      "Find the sum.",`1/${a}+1/${a+1}`,`The last two negative terms tend to zero. Add 1/${a} and 1/${a+1}.`,"Only the paired terms cancel.");
    math("comparison",`Subtract leading growth · ${a}`,tex`Find $\lim_{n\to\infty}(\sqrt{${a*a}n^2+${b}n+1}-${a}n)$.`,`${b}/${2*a}`,"Multiply by the conjugate.",
      tex`The numerator becomes $${b}n+1$.|Divide both parts by n to obtain $${b}/${2*a}$.`,"Both denominator terms survive.");
    pair("comparison",`Integral remainder · N = ${b}`,tex`Estimate the remainder after ${b} terms of $\sum_{n=1}^\infty n^{-${a+1}}$.`,"Use the decreasing-function integral bounds.",
      "Give the upper bound from the integral test.",`1/${a*b**a}`,tex`Integrating from ${b} gives $1/${a*b**a}$.`,
      "Give upper bound divided by lower bound.",`(${b+1}/${b})^${a}`,tex`The lower integral starts at ${b+1}. Cancel the common factor to obtain $(${b+1}/${b})^${a}$.`,"A ratio of upper to lower must exceed one.");
  });
  function series(t,p,h,x,why,result,reason,trap){
    pair("alternating",t,p,h,"Find the specified limit.",x,why,"Classify the series.",result,reason,trap);
  }
  cases("alternating",[[2,3],[3,2],[4,7],[5,4]],(a,b)=>{
    series(`Competing rates · ${a} and ${b}`,tex`For $\sum_{n=1}^\infty (-1)^n n^2(${a}/${b})^n$ compute the absolute ratio limit.`,"Separate the polynomial and exponential factors.",
      `${a}/${b}`,`The ratio of consecutive squares tends to 1, leaving ${a}/${b}.`,a<b?"absolute":"divergent",a<b?"The ratio limit is below one.":"The ratio exceeds one, so magnitudes eventually grow.","Check the magnitude before using alternation.");
    series(`Logarithmic weight · ${a}`,tex`For $\sum_{n=2}^\infty (-1)^n(\ln n)^${a}/n$ compute the term magnitude limit.`,"Compare powers of log with n.",
      0,"Powers of log grow slower than n.","conditional",`After ln n exceeds ${a}, magnitudes decrease to zero. The unsigned series dominates the harmonic tail.`,"The initial increase does not rule out eventual decrease.");
    series(`Root test · shift ${b}`,tex`For $\sum_{n=1}^\infty ((${b}n+1)/(${a}n+${b}))^n$ compute the root limit.`,"Take the positive nth root.",
      `${b}/${a}`,`The ratio of leading coefficients is ${b}/${a}.`,b<a?"absolute":"divergent",b<a?"The root limit lies below one.":"The terms eventually grow exponentially.","Do not use the reciprocal limit.");
    pair("alternating",`Error bracket · power ${a}`,tex`Approximate $\sum_{n=1}^\infty (-1)^{n+1}/n^${a}$ by the first three terms.`,"The first omitted term is negative.",
      "Give the three-term approximation.",`1-1/${2**a}+1/${3**a}`,`The signs give 1−1/${2**a}+1/${3**a}.`,
      "Give the lower endpoint of the consecutive partial sum bracket.",`1-1/${2**a}+1/${3**a}-1/${4**a}`,`Subtract 1/${4**a} to reach the even partial sum below the limit.`,"The next-term magnitude bounds the error, not the sum.");
  });
  choice("alternating","Test reliability","Which fact alone guarantees absolute convergence of a series with terms aₙ?","The nth root of the magnitude tends to 0.98|The absolute ratio tends to 1|The terms alternate and tend to zero|Its partial sums are bounded","Look for a geometric majorant.","Eventually the root is below 0.99, so a convergent geometric series bounds magnitudes.","A ratio limit of one settles nothing.");
  for(const [c,r] of [[2,3],[4,5],[6,2],[7,4]]){
    for(const [factor,denom,edges,reason] of [
      ["","n","[)","At the left endpoint the harmonic terms alternate. At the right endpoint they are positive."],
      ["(-1)^n","n^{1/2}","(]","The left endpoint gives a divergent p-series. The right endpoint gives decreasing alternating terms."],
      ["","n^3","[]","Both endpoint magnitude series converge by p=3."],
      ["n","1","()","At either endpoint term magnitude grows like n."]
    ]){
      const value={format:"interval",expected:[r,c-r,c+r],brackets:edges,guide:"Enter radius; interval, e.g. 2; [0,4)."};
      const style={"[)":"Logarithmic","(]":"Alternating root","[]":"Cubic decay","()":"Growing weight"}[edges];
      pair("power",`${style} · center ${c}`,tex`Analyze $\sum_{n=1}^\infty \frac{${factor}(x-${c})^n}{${r}^n(${denom})}$.`,
        "Take the nth root of the absolute term.","Enter the positive coefficient multiplying the distance to the center in the root limit.",`1/${r}`,
        `Polynomial weights have root limit one. The exponential denominator supplies 1/${r}.`,"Give the radius and interval of convergence.",value,
        `The open interval runs from ${c-r} to ${c+r}. ${reason} The result is ${edges[0]}${c-r}, ${c+r}${edges[1]}.`,"Endpoint signs can change when the base is negative.");
    }
  }
  cases("taylor",[[2,3],[3,4],[4,5],[5,6]],(a,b)=>{
    math("taylor",`Exponential coefficient · degree ${b}`,tex`Find the coefficient of $x^${b}$ in $xe^{${a}x}$.`,`${a**a}/${fact(a)}`,"Remove the leading x first.",
      tex`Select degree ${a} from the exponential.|Its coefficient is $${a}^${a}/${a}!=${a**a}/${fact(a)}$.`,"The leading x shifts the index.");
    math("taylor",`Log derivative · order ${a}`,tex`For $f(x)=\ln(1+${b}x)$, find $f^{(${a})}(0)$.`,String((-1)**(a+1)*fact(a-1)*b**a),"Use the alternating logarithm expansion.",
      tex`At degree ${a} the coefficient is $${(-1)**(a+1)*b**a}/${a}$.|Multiply by ${a}! to obtain ${(-1)**(a+1)*fact(a-1)*b**a}.`,"A Taylor coefficient is a scaled derivative.");
    pair("taylor",`Sine remainder · frequency ${b}`,tex`Approximate $\sin(${b}x)$ by its cubic Maclaurin polynomial at $x=1/${b*b}$.`,"Expand sine in its full argument.",
      "Give the cubic estimate.",`1/${b}-1/${6*b**3}`,tex`The argument is $1/${b}$. Subtract the cube divided by 6.`,
      "Give the alternating next-term error bound.",`1/${120*b**5}`,tex`The fifth power divided by 120 gives $1/${120*b**5}$.`,"Skip the zero even coefficients.");
    pair("taylor",`Gaussian moment · power ${a}`,tex`Use the first two nonzero terms for $\int_0^1 x^${a}e^{-x^2/${b}}\,dx$.`,"Expand the exponential before integrating.",
      "Give the two-term estimate.",`1/${a+1}-1/${b*(a+3)}`,tex`Integrate $x^${a}(1-x^2/${b})$ to obtain $1/${a+1}-1/${b*(a+3)}$.`,
      "Give the bound from the first omitted integrated term.",`1/${2*b*b*(a+5)}`,tex`Integrate $x^{${a+4}}/(2\cdot ${b*b})$ to obtain $1/${2*b*b*(a+5)}$.`,"The bound is integrated over the same interval.");
  });
  choice("taylor","Parity after composition","Which powers can occur with nonzero coefficients in x³ cos(x³)?","3, 9, 15, …|3, 6, 9, …|0, 6, 12, …|1, 3, 5, …","Begin with the even powers of cosine.","Substitution makes degrees 6n. Multiplication shifts them to 6n+3.","An odd function need not contain every odd power.");
  cases("vectors",[[2,3],[3,5],[4,2],[5,4]],(a,b)=>{
    pair("vectors",`Normal and area · span ${a}`,`A triangle has edges u=(${a},1,0) and v=(0,${b},1) from the same vertex.`,"Compute the oriented normal.",
      "Enter u cross v.",[1,-a,a*b],`Expanding the minors gives (1,−${a},${a*b}).`,
      "Give the triangle area.",`sqrt(${1+a*a+a*a*b*b})/2`,`Divide the normal length √${1+a*a+a*a*b*b} by two.`,"The full length gives parallelogram area.");
    math("vectors",`Plane separation · level ${b}`,tex`Find the distance from $(${a},1,-1)$ to $${a}x+y+${b}z=${a*a+2}$.`,
      `${b+1}/sqrt(${a*a+b*b+1})`,"Measure the residual in units of the normal length.",
      `The absolute plane residual is ${b+1}.|Divide by √${a*a+b*b+1} for perpendicular distance.`,"Unsigned distance is nonnegative.");
    pair("vectors",`Helical track · radius ${a}`,tex`Use $r(t)=(${a}\cos t,${a}\sin t,${b}t)$.`,"Combine velocity components in quadrature.",
      "Give the velocity at t=0.",[0,a,b],`The derivative of cosine vanishes there. The y and z rates are ${a} and ${b}.`,
      "Find arc length over two full turns.",`4pi*sqrt(${a*a+b*b})`,`Speed is constant at √${a*a+b*b}. The parameter spans 4π.`,"Two turns cover twice the period.");
    pair("vectors",`Projection residual · vector ${b}`,`Project v=(${a},${b},1) onto the line spanned by u=(1,−1,0).`,"Divide the dot product by u dotted with itself.",
      "Find k so that ku is the projection.",(a-b)/2,`The dot product is ${a-b} and the squared norm is 2, so k=${(a-b)/2}.`,
      "Give v minus its projection.",[(a+b)/2,(a+b)/2,1],`Subtract (k,−k,0) to get (${(a+b)/2},${(a+b)/2},1). Its dot product with u is zero.`,"Distinguish the projected vector from the residual.");
  });
  choice("vectors","Trace classification","Which surface has equation z=4x²−9y²?","Hyperbolic paraboloid|Elliptic paraboloid|Cone|Hyperboloid of two sheets","Compare coordinate traces.","The x and y traces open in opposite directions. The surface is a saddle.","The z term is linear.");
  cases("partials",[[2,3],[3,4],[4,5],[5,2]],(a,b)=>{
    pair("partials",`Mixed derivative · degree ${a}`,tex`Let $f=x^${a}y^${b}$ at (2,1).`,"Hold the other variable fixed at each step.",
      "Give the gradient.",[a*2**(a-1),b*2**a],`The x derivative gives ${a} times 2^${a-1}. The y derivative gives ${b} times 2^${a}.`,
      "Find the mixed partial fₓᵧ.",a*b*2**(a-1),`Both exponents contribute, giving ${a*b} times 2^${a-1} = ${a*b*2**(a-1)}.`,"Do not substitute the point before differentiation.");
    pair("partials",`Thermal gradient · site ${b}`,tex`A field $T=x^2+${a}xy$ is measured at (1,${b}).`,"Project the gradient onto a unit vector.",
      "Enter the gradient.",[2+a*b,a],`The partials 2x+${a}y and ${a}x yield (${2+a*b},${a}).`,
      "Find the directional derivative toward (4,"+(b-4)+").",(3*(2+a*b)-4*a)/5,`The displacement is (3,−4). Dot its unit vector with the gradient to get ${3*(2+a*b)-4*a}/5.`,"Normalize the displacement.");
    math("partials",`Moving coordinates · rate ${a}`,tex`Let $z=x^2y$, $x=e^{${a}t}$ and $y=1+${b}t$. Find $dz/dt$ at zero.`,
      String(2*a+b),"Substitute the trajectory first.",tex`The product is $e^{${2*a}t}(1+${b}t)$.|Differentiate both factors and evaluate to obtain ${2*a+b}.`,"Both variables change with time.");
    pair("partials",`Path comparison · exponent ${a}`,tex`Test $f(x,y)=x^${a}y/(x^{${2*a}}+y^2)$ near the origin.`,"Balance both terms of the denominator.",
      "Give the limit along y=0.",0,"For nonzero x the numerator vanishes.",
      tex`Find the limit along $y=${b}x^${a}$.`,`${b}/${1+b*b}`,tex`Cancel $x^{${2*a}}$ to get $${b}/${1+b*b}$. This differs from zero, so no joint limit exists.`,"One successful path cannot prove existence.");
  });
  choice("partials","Linearization audit","Which condition guarantees a valid first-order linear approximation at an interior point?","Continuous first partials on a neighborhood|Existence of both coordinate partials at the point alone|Continuity at the point alone|Equal limits on the coordinate axes","Distinguish differentiability from separate derivatives.","Continuity of the first partial derivatives nearby implies differentiability. The gradient then gives the linear part.","Coordinate slices do not control every approach.");
})();
