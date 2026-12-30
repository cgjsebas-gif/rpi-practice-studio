// Original exercises aligned with public course outlines and practice banks.
// Each row stores its answer beside the reasoning, independent of option order.
(()=>{
  const sources={
    mit4:"MIT 18.01SC · https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/mit18_01sc_pset4prb-3/",
    mit3:"MIT 18.01SC · https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/mit18_01sc_pset3prb/",
    vectorSet:"MIT 18.02SC · https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/2ea35c7ab33c5c143ae8f60f949588f2_MIT18_02SC_pset1.pdf",
    powerSet:"OpenStax via LibreTexts · https://math.libretexts.org/Bookshelves/Calculus/Exercises_%28Calculus%29/Exercises%3A_Calculus_%28OpenStax%29/10.E%3A_Power_Series_%28Exercises%29",
    benzene:"OpenStax · https://openstax.org/books/organic-chemistry/pages/16-additional-problems",
    calgary:"University of Calgary CHEM 353 · https://www.chem.ucalgary.ca/courses/353/exams/3513/353w00/353fin00.pdf",
    techniques:"MIT OCW 18.01SC · https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/unit-4-techniques-of-integration/",
    series:"OpenStax Calculus via LibreTexts · https://math.libretexts.org/Bookshelves/Calculus/Exercises_%28Calculus%29/Exercises%3A_Calculus_%28OpenStax%29/09.E%3A_Sequences_and_Series_%28Exercises%29",
    structure:"MIT OCW 5.13 · https://ocw.mit.edu/courses/5-13-organic-chemistry-ii-fall-2006/pages/lecture-notes/",
    synthesis:"City College of New York CHEM 26300 · https://www.ccny.cuny.edu/chemistry/syllabus-26300",
    spatial:"MIT OCW 18.02SC · https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
    calc:"Paul’s Online Math Notes · https://tutorial.math.lamar.edu/Problems/CalcII/CalcII.aspx",
    multi:"MIT OCW 18.02SC · https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/",
    org:"MIT OCW 5.13 exams · https://ocw.mit.edu/courses/5-13-organic-chemistry-ii-fall-2003/pages/exams/",
    addition:"OpenStax Organic Chemistry · https://openstax.org/books/organic-chemistry/pages/19-additional-problems",
    condensation:"OpenStax Organic Chemistry · https://openstax.org/books/organic-chemistry/pages/23-additional-problems"
  };
  const round4Refs={
    parts:"mit4",trig:"mit4",fractions:"mit4",improper:"calc",volume:"mit3",polar:"mit4",
    comparison:"series",alternating:"series",power:"powerSet",taylor:"powerSet",vectors:"vectorSet",partials:"multi",
    diels:"calgary",aromatic:"calgary",eas:"benzene",nas:"benzene",carbonyl:"addition",acyl:"org",
    enolate:"condensation",conjugate:"condensation",amines:"calgary",spectra:"org"
  };
  function createBank(series){
    const counts={};
    function add(key,title,prompt,hint,reason,trap,task){
      const hub=hubs.find(h=>h.id==="calculus-2-"+key||h.id==="organic-chemistry-2-"+key);
      const n=counts[key]=(counts[key]||0)+1;
      const calc=hub.course==="Calculus II",courseCode=calc?"MATH 1020":"CHEM 2260";
      const id=hub.id+"-"+series+"-"+String(n).padStart(2,"0");
      const sourceTag=courseCode+" · Original practice · "+(series==="round6"?"Practice round 6":series==="round4"?"Practice round 4":series==="round3"?"Practice round 3":series==="campus"?"University set":"Practice round 2");
      const round3=calc
        ? ["vectors","partials"].includes(key)?"spatial":["power","alternating","comparison","taylor"].includes(key)?"series":"techniques"
        : ["spectra","carbonyl","acyl","amines","conjugate","enolate"].includes(key)?"structure":"synthesis";
      const ref=["round4","round6"].includes(series)?round4Refs[key]:series==="round3"?round3:calc?(["vectors","partials"].includes(key)?"multi":"calc"):
        key==="carbonyl"?"addition":["conjugate","enolate"].includes(key)?"condensation":"org";
      const steps=reason.split("|"),solution=steps.map((s,i)=>i+1+". "+s).join("\n")+"\nTrap check — "+trap;
      const challenge=task.path||task.products?.length>1||n>=(series==="campus"?8:14);
      if(task.checkpoints)task.checkpoints.forEach((s,i)=>s.id=id+"-"+i);
      bank.push({id,subject:hub.course,course:hub.course,courseCode,unit:hub.unit,scope:hub.id,hub:hub.id,
        topic:hub.title,subtopic:hub.title,tool:calc?"math":"chemistry",title,prompt,hint,
        clarify:hub.overview,setup:hint,calculate:calc?"Check the domain, signs and any endpoint terms.":"Trace the carbon skeleton and check charge and selectivity.",
        objective:title,steps,solution,explanation:solution,commonTrap:trap,rubric:[title,hub.overview],
        sourceTag,sourceGroup:sourceTag,source:"Original exercise. Curriculum reference — "+sources[ref],
        keywords:courseCode+" "+hub.title+" "+title,units:"",diagram:"",answer:[],
        difficulty:challenge?"Challenge":n<=2?"Foundational":"Exam-Level",minutes:task.path?14:challenge?9:n<=2?4:6,...task});
    }
    function choice(h,t,p,list,hint,why,trap){
      const answers=list.split("|"),right=answers.shift();
      const pos=(t.length+3*(counts[h]||0))%4;
      answers.splice(pos,0,right);
      const answer="ABCD"[pos];
      add(h,t,p,hint,why+"|"+answer+". "+right,trap,{kind:"choice",type:"Concepts and analysis",answer:[answer],
        options:answers.map((x,i)=>({value:"ABCD"[i],label:"ABCD"[i]+". "+x}))});
    }
    function math(h,t,p,key,hint,why,trap,domain){
      add(h,t,p,hint,why,trap,{kind:"expression",type:"Exact answer",mathKey:key,domain,indefinite:p.includes("+ C")});
    }
    function pair(h,t,p,hint,a,x,r,b,y,s,trap){
      function step(ask,v,reason){
        const core={ask,reason,tool:"math"};
        if(Array.isArray(v))return {...core,format:"tuple",expected:v,guide:"Enter "+v.length+" values separated by commas in order."};
        if(typeof v==="object")return {...core,...v};
        if(["absolute","conditional","divergent"].includes(v))return {...core,format:"classification",expected:v,guide:"Enter absolute, conditional or divergent."};
        return {...core,mathKey:String(v)};
      }
      add(h,t,p,hint,r+"|"+s,trap,{kind:"calculusSteps",type:"Multi-step calculus",checkpoints:[step(a,x,r),step(b,y,s)]});
    }
    return {add,choice,math,pair};
  }
  window.StudioExerciseBank=createBank;
  const {add,choice,math,pair}=createBank("campus"),pi=Math.PI;
  // A raw template keeps the TeX identical to the source. Fields use a vertical bar separator.
  let hub;
  const m=([s])=>math(hub,...s.split("~"));
  const q=([s])=>choice(hub,...s.split("~"));
  const M=parts=>m(parts.raw), Q=parts=>q(parts.raw);
  hub="parts";
  M`Log of a square~Evaluate $\int_0^1 x\ln(1+x^2)\,dx$.~ln(2)-1/2~Use the log argument as the variable.~Set $u=1+x^2$, so $2x\,dx=du$.|Evaluate $[u\ln u-u]_1^2/2=\ln2-1/2$.~The lower endpoint contributes a nonzero term.`
  M`Cosine moment~Evaluate $\int_0^{\pi/2}x\cos(2x)\,dx$.~-1/2~Differentiate x.~The boundary product with $\sin(2x)$ vanishes.|The remaining term $[\cos(2x)/4]_0^{\pi/2}$ gives $-1/2$.~Apply the frequency factor twice.`
  M`Repeated parts~Find $\int x^2 e^{-x}\,dx$. Include + C.~x^2*exp(-x)~Reduce the polynomial degree twice.~The first pass gives $-x^2e^{-x}+2\int xe^{-x}\,dx$.|Another pass gives $-(x^2+2x+2)e^{-x}+C$.~Each exponential integration introduces a minus sign.`
  M`Inverse sine area~Compute $\int_0^{1/2}\arcsin x\,dx$.~pi/12+sqrt(3)/2-1~Integrate the factor 1.~Parts leaves the integral of $x/\sqrt{1-x^2}$ to subtract.|Evaluate $[x\arcsin x+\sqrt{1-x^2}]_0^{1/2}=\pi/12+\sqrt3/2-1$.~Use radians.`
  M`Nested exponential~Evaluate $\int_0^{\ln 3} e^{2x}\cos(e^x)\,dx$.~3sin(3)+cos(3)-sin(1)-cos(1)~Substitute first, then use parts.~With $u=e^x$ the integrand becomes $u\cos u$.|Parts gives $[u\sin u+\cos u]_1^3$.~One exponential remains after substitution.`
  M`Log power~For $x>0$, find $\int (\ln x)^2\,dx$. Include + C.~ln(x)^2~Differentiate the squared logarithm.~Parts gives $x\ln^2x-2\int\ln x\,dx$.|Use $\int\ln x\,dx=x\ln x-x+C$ to obtain $x(\ln^2x-2\ln x+2)+C$.~Keep the linear term.`
  M`Cyclic primitive~Find $\int e^{2x}\cos(3x)\,dx$. Include + C.~exp(2x)*cos(3x)~Try an exponential times a linear combination of sine and cosine.~Matching cosine and sine gives $2A+3B=1,2B-3A=0$.|Thus $e^{2x}(2\cos(3x)+3\sin(3x))/13+C$.~The denominator is a sum of squares.`
  pair(hub,"Recursive moment","Let $I_n=\\int_0^1 x^ne^x\\,dx$ for integers n ≥ 0.","Differentiate the power.","Find I₁.","1","The boundary term e minus I₀ gives 1.","Find I₃.","6-2exp(1)","Use I₂=e−2, then I₃=e−3I₂=6−2e.","Each reduction uses the current degree.");
  pair(hub,"Weighted log ratio","For $a>0$, let $F(a)=\\int_1^a x^2\\ln x\\,dx$.","Choose v with zero constant.","Find v as a function of x for u=ln x.","x^3/3","Integrating x² gives x³/3.","Evaluate F(2).","8ln(2)/3-7/9","Subtract the integral of x²/3 from 8 ln(2)/3 to obtain 8 ln(2)/3−7/9.","Do not discard the lower limit.");
  hub="trig";
  M`Odd sine~Evaluate $\int_0^{\pi/2}\sin^3x\cos^4x\,dx$.~2/35~Save one sine factor.~Use $u=\cos x$ and reverse the bounds.|Integrate $u^4-u^6$ from zero to one to obtain $1/5-1/7=2/35$.~Change the remaining sine square to 1−u².`
  M`Double reduction~Compute $\int_0^\pi\sin^2x\cos^2x\,dx$.~pi/8~Use the double angle first.~The product equals $\sin^2(2x)/4$.|Its mean is 1/8 over this interval, so the integral is π/8.~Square the factor of 1/2.`
  M`Secant pairing~For $-\pi/2<x<\pi/2$, integrate $\int\tan^3x\sec^4x\,dx$. Include + C.~tan(x)^3*(1+tan(x)^2)^2~Reserve secant squared.~Set $u=\tan x$.|Integrate $u^3+u^5$ to get $\tan^4x/4+\tan^6x/6+C$.~Convert only the leftover secant square.~-1.5707963267948966,1.5707963267948966`
  M`Quarter disk moment~Evaluate $\int_0^4 x^2\sqrt{16-x^2}\,dx$.~16pi~Use x=4 sin θ.~The integrand becomes $256\sin^2\theta\cos^2\theta$ on $[0,\pi/2]$.|Multiply its mean 32 by π/2 to get 16π.~Include the differential factor.`
  M`Secant arc~Evaluate $\int_2^4\frac{dx}{x\sqrt{x^2-4}}$.~pi/6~Set x=2 sec θ.~The transformed differential is $d\theta/2$.|The limits are 0 and π/3, yielding π/6 as an improper limit.~The lower endpoint is singular.`
  M`Radical denominator~Evaluate $\int_0^3(9+x^2)^{-3/2}\,dx$.~sqrt(2)/18~Use x=3 tan θ.~The factors reduce to $\cos\theta/9$.|At π/4 the sine gives $\sqrt2/18$.~The 3 in dx cancels only one power.`
  M`Product frequencies~Compute $\int_0^{\pi/2}\cos(3x)\cos(5x)\,dx$.~0~Use product to sum.~Average cos(2x) and cos(8x).|Both sine boundary terms vanish, giving zero.~Different frequencies need the correct interval for cancellation.`
  pair(hub,"Tangent recurrence","Let $J_n=\\int_0^{\\pi/4}\\tan^n x\\,dx$.","Write tan² as sec²−1.","Evaluate J₂.","1-pi/4","J₂=1−π/4.","Evaluate J₆.","1/5-1/3+1-pi/4","Use Jₙ=1/(n−1)−Jₙ₋₂ twice, giving 1/5−1/3+J₂.","The recurrence alternates signs.");
  pair(hub,"Circular segment","Find the area under $y=\\sqrt{25-x^2}$ from 3 to 5.","Use x=5 sin θ.","Enter the lower angle.","arcsin(3/5)","The triangle has opposite side 3 and hypotenuse 5.","Enter the area.","25pi/4-25arcsin(3/5)/2-6","Integrate 25 cos² θ. Subtract 25 arcsin(3/5)/2 and the triangle area 6 from 25π/4.","The circular sector alone includes an extra triangle.");
  hub="fractions";
  M`Log difference~Evaluate $\int_0^1\frac{dx}{(x+2)(x+5)}$.~ln(5/4)/3~Subtract two simple poles.~Use coefficients 1/3 and −1/3.|The log ratio changes by $\ln(15/12)$, giving $\ln(5/4)/3$.~Divide by the pole separation.`
  Q`Quadratic multiplicity~Which numerator pattern belongs over the powers of $(x^2+4)^2$ in a general proper decomposition?~$Ax+B,Cx+D$ over powers 1 and 2|Only $Ax+B$ over power 2|Constants over both powers|A quadratic over power 1 only~Compare each numerator degree with the irreducible factor.~Each power needs its own term. Numerators have degree less than two.~Even an irreducible factor can repeat.`
  M`Repeated pole~For $x>1$, find $\int\frac{2x+3}{(x-1)^2}\,dx$. Include + C.~(2x+3)/(x-1)^2~Rewrite the numerator about x=1.~The fractions are $2/(x-1)+5/(x-1)^2$.|Integrate to $2\ln(x-1)-5/(x-1)+C$.~A double pole integrates to a negative reciprocal.~1,Infinity`
  M`Long division first~Evaluate $\int_0^1\frac{x^3+2x+1}{x^2+1}\,dx$.~1/2+ln(2)/2+pi/4~Divide by the denominator.~The quotient is x with remainder x+1.|The three contributions are $1/2,\ln(2)/2,\pi/4$.~Do not lose the quotient.`
  M`Mixed factors~Compute $\int_1^2\frac{dx}{x(1+x^2)}$.~ln(2)-ln(5/2)/2~Split off 1/x.~Subtract $x/(1+x^2)$ from 1/x.|Integrate to $\ln 2-\ln(5/2)/2$.~The logarithmic derivative needs a factor 1/2.`
  pair(hub,"Cover up","Write $(4x+7)/((x+1)(x+3))=A/(x+1)+B/(x+3)$.","Clear both factors.","Find A,B.",[1.5,2.5],"Set x=−1 and −3 to get 3/2 and 5/2.","Integrate the original function from 0 to 1.","3ln(2)/2+5ln(4/3)/2","Evaluate the weighted logarithms at both bounds.","The second logarithm is a ratio.");
  pair(hub,"Shifted quadratic","Integrate $(3x+1)/(x^2+4x+8)$ from −2 to 0.","Complete the square.","Write the numerator as A(2x+4)+B. Enter A,B.",[1.5,-5],"Match the leading term and subtract 6 from 1.","Find the integral.","1.5ln(2)-5pi/8","The denominator doubles. The residual integral contributes −5 arctan(1)/2.","Scale the inverse tangent by the radius.");
  pair(hub,"A convergent cancellation","Decompose $1/[x(x+1)^2]$ using denominators x, x+1 and (x+1)² in order.","Clear denominators and compare coefficients.","Enter the three coefficients.",[1,-1,-1],"At x=0 and −1 the outer coefficients are 1 and −1. The quadratic coefficient gives the middle −1.","Evaluate the integral from 1 to infinity.","ln(2)-1/2","Combine the logs before taking the limit. The primitive ln(x/(x+1))+1/(x+1) tends to zero.","Separate infinite logarithms cannot be subtracted.");
  hub="improper";
  M`Exponential tail~Evaluate $\int_0^\infty xe^{-3x}\,dx$.~1/9~Integrate by parts.~The boundary product vanishes.|The residual exponential integral is 1/3 times 1/3, giving 1/9.~The infinite endpoint requires a limit.`
  M`Endpoint root~Find $\int_0^2(2-x)^{-2/3}\,dx$.~3*2^(1/3)~Reverse the variable.~The integral becomes that of $u^{-2/3}$ from 0 to 2.|The lower cube root vanishes, leaving $3(2^{1/3})$.~A singular endpoint can be integrable.`
  Q`Interior pole~Classify $\int_{-2}^3 dx/(x-1)$.~Diverges|Equals $\ln(2/3)$|Equals zero|Converges absolutely~Split at 1.~Each one-sided logarithm is unbounded with opposite signs.~A principal value is a different limit.`
  M`Log tail~Compute $\int_e^\infty dx/[x(\ln x)^4]$.~1/3~Use u=ln x.~The bounds become 1 and infinity.|The primitive $-1/(3u^3)$ gives 1/3.~Do not retain e as the lower limit.`
  M`Rational tail~Find $\int_0^\infty x/(4+x^2)^3\,dx$.~1/64~Set u=4+x².~The integral becomes half the tail of $u^{-3}$ starting at 4.|This gives $1/(4\cdot4^2)=1/64$.~Square the new lower limit.`
  M`Log singularity~Find $\int_0^1 x^2\ln x\,dx$.~-1/9~Integrate by parts before taking limits.~The term $x^3\ln x/3$ vanishes at both ends.|Subtract one third the integral of x² to get −1/9.~A positive value contradicts the integrand sign.`
  Q`Two thresholds~For which p does $\int_0^\infty x^{-p}/(1+x^2)\,dx$ converge?~$-1<p<1$|$p>1$|$p<-1$|$-1\le p\le1$~Compare separately at zero and infinity.~Zero requires p below 1. Infinity requires p+2 above 1.~Equality produces a log divergence.`
  pair(hub,"Normalize a lifetime","A density is $c/(1+x)^4$ on x ≥ 0.","Total probability is one.","Find c.",3,"The unscaled tail integrates to 1/3.","Find the mean.","1/2","Write x=(1+x)−1. The mean is 3(1/2−1/3)=1/2.","The mean uses an extra x.");
  hub="volume";
  M`Bored cone~Rotate the region $0\le y\le x,0\le x\le 3$ about y=−1. Give the volume.~18pi~Use vertical washers.~Subtract the unit bore from the outer disk of radius x+1.|Integrating $\pi(x^2+2x)$ gives 18π.~Subtract areas, not radii.`
  M`Offset shells~Rotate $0\le y\le 1-x^2$ on [0,1] about x=2. Find the volume.~13pi/6~Shell radius is measured from x=2.~Integrate $2\pi(2-x)(1-x^2)$.|The integral is $2\pi(4/3-1/4)=13\pi/6$.~Radius decreases with x.`
  M`Square sections~The base lies between $y=\sqrt x$ and $y=x$ on [0,1]. Cross sections normal to the x-axis are squares. Find the volume.~1/30~Square the vertical gap.~Expand to $x-2x^{3/2}+x^2$.|Integrate to $1/2-4/5+1/3=1/30$.~Include the cross term.`
  M`Parabolic cavity~Rotate $y=x^2$ to $y=4$ on [0,2] about the y-axis. Find the volume.~8pi~Use horizontal disks.~Radius is $\sqrt y$, so area is πy.|Integrate from 0 to 4 for 8π.~Use y bounds.`
  M`Surface of revolution~Rotate $y=\sqrt{2x}$ on [1,4] around the x-axis. Find the surface area.~2pi/3*(27-3sqrt(3))~Multiply the circumference by arc length.~The product reduces to $2\pi\sqrt{2x+1}$.|Integrate to $2\pi(27-3\sqrt3)/3$.~Area requires the sloped length element.`
  M`Elastic cable~A spring takes 18 J to stretch 0.3 m from rest. Find work in joules to extend it from 0.2 to 0.5 m.~42~Fit Hooke’s constant.~Half k times 0.09 equals 18 so k=400.|Subtract stored energies, 200(0.25−0.04)=42.~Do not square the change alone.`
  pair(hub,"Submerged gate","A vertical triangular gate has its 6 m base at the waterline and tip 4 m below. Weight density is 9800 N/m³.","Use depth x.","Give the strip width in metres as a function of x.","6-1.5x","Similar triangles give 6−1.5x.","Find total force in N.",156800,"Integrate 9800x(6−1.5x) from 0 to 4 to get 9800(48−32).","Pressure varies with depth.");
  pair(hub,"Pump a tank","A vertical cylinder of radius 2 m holds 3 m of liquid weighing 8 kN/m³. Pump to 5 m above the base.","Integrate horizontal slices.","Find work per metre of thickness at height x in kJ/m.","32pi*(5-x)","Multiply 4π by 8 and lift distance 5−x.","Total work in kJ?","336pi","Integrate from 0 to 3 to obtain 32π(15−9/2)=336π.","The outlet is above the liquid.");
  hub="polar";
  M`Parametric slope~For $x=t^3+t,y=e^{2t}$ find dy/dx at t=1.~exp(2)/2~Divide velocities.~The velocities are 4 and $2e^2$.|The slope is $e^2/2$.~Use the parameter value directly.`
  M`Rose petal~Find one petal area of $r=4\cos(3\theta)$.~4pi/3~Find consecutive zeros around zero.~Use limits ±π/6.|Half of 16 times the mean 1/2 times π/3 gives 4π/3.~One period can trace multiple petals.`
  M`Spiral arc~Find arc length of $r=2e^\theta$ from 0 to ln 2.~2sqrt(2)~Compare radius and derivative.~Both equal $2e^\theta$.|Integrating their quadratic norm gives $2\sqrt2(2-1)$.~Polar speed includes radial change.`
  M`Limaçon area~Find total enclosed area for $r=3+2\sin\theta$.~11pi~Integrate the squared radius.~The cross term averages to zero over a revolution.|Half the integral is $\pi(9+2)=11\pi$.~The sine square averages to one half.`
  M`Polar tangent~Find the slope for $r=1+\cos\theta$ at $\theta=\pi/2$.~1~Differentiate both Cartesian coordinates.~At π/2 both coordinate derivatives equal −1.|Their ratio is 1.~The radial derivative alone is not the slope.`
  pair(hub,"Cycloid arch","Take x=t−sin t and y=1−cos t on [0,2π].","Use a half-angle identity.","Find speed at t=π.",2,"Velocity (2,0) has norm 2.","Find the length of the arch.",8,"Speed is 2 sin(t/2) on the arch. Its integral is 8.","Do not integrate squared speed.");
  pair(hub,"Curvature sign","Take x=ln t and y=t²−t for t positive.","Divide by dx/dt twice.","Find slope at t=2.",6,"Slope is t(2t−1), giving 6.","Find the second derivative with respect to x there.",14,"Multiply 4t−1 by t and evaluate at 2.","The outer derivative is with respect to x.");
  pair(hub,"Common lens","Find the area common to r=2 and r=4 cos θ.","Use symmetry about the polar axis.","Give the positive crossing angle in the first quadrant.","pi/3","Solve cos θ=1/2.","Give the common area.","8pi/3-2sqrt(3)","Integrate 4 to π/3 and 16 cos² θ from π/3 to π/2. The two parts are 4π/3 and 4π/3−2√3.","Use the smaller radius.");
  hub="comparison";
  M`Rationalize a sequence~Find $\lim_{n\to\infty}(\sqrt{n^2+7n}-n)$.~7/2~Multiply by the conjugate.~Divide numerator and denominator by n.|The limit is 7/(1+1)=7/2.~Leading terms cancel.`
  M`Shifted geometric~Sum $\sum_{n=2}^\infty 5(-2/3)^n$.~4/3~Identify the first included term.~It is 20/9.|Divide by 1+2/3 for 4/3.~Retain the negative ratio.`
  M`Long telescope~Sum $\sum_{n=1}^\infty 1/[n(n+3)]$.~11/18~Separate the two poles.~Use $(1/n-1/(n+3))/3$.|The first three reciprocals survive, giving 11/18.~Three initial terms remain.`
  M`Exponential limit~Find $\lim_{n\to\infty}(1-4/n)^{3n+1}$.~exp(-12)~Take the logarithm for large n.~The log is asymptotic to −4(3n+1)/n.|Exponentiate −12 for $e^{-12}$.~Return from log space.`
  Q`Necessary condition~What settles $\sum_{n=1}^\infty \arctan(n)$?~Terms approach π/2 so it diverges|Bounded terms imply convergence|Ratio test gives divergence|Terms approach zero~Inspect the summand first.~Inverse tangent approaches a nonzero constant. The partial sums grow without bound.~Being bounded is insufficient.`
  Q`Log comparison~Choose the best benchmark for $\sum_{n=2}^\infty \ln(n)/n^{3/2}$ to prove convergence by upper comparison.~$n^{-5/4}$ eventually|$n^{-2}$ eventually|$1/n$ eventually|$1/\sqrt n$ eventually~A logarithm grows slower than any positive power.~Eventually ln n is below the fourth root of n. The resulting exponent is 5/4.~An upper bound must itself be summable.`
  M`Weighted geometric~Sum $\sum_{n=1}^\infty n/4^n$.~4/9~Differentiate a geometric series.~Multiply the derivative by x to get $x/(1-x)^2$.|Insert 1/4 to get 4/9.~Restore the lost power.`
  pair(hub,"Bound the tail","Approximate the tail after term 5 of the sum of 1/n³.","Use decreasing rectangles.","Enter lower and upper integral bounds in order.",[1/72,1/50],"Integrate from 6 and 5 to infinity to get 1/72 and 1/50.","Smallest positive N whose integral upper bound is strictly below 0.001?",23,"Solve 1/(2N²)<0.001 to get N>√500.","Round upward.");
  pair(hub,"Recover a summand","Partial sums satisfy Sₙ=(3n+2)/(n+4) for n≥1.","Use differences starting at n=2.","Enter the first and second terms.",[1,1/3],"S₁=1 and S₂=4/3. Subtract to obtain 1/3.","Sum all terms from n=3 onward.", "5/3","The limiting sum is 3. Subtract S₂=4/3.","The formula need not hold for n=0.");
  hub="alternating";
  function classify(t,p,hint,x,r,y,s,trap){
    pair(hub,t,p,hint,"Enter the indicated limit.",x,r,"Classify the series.",y,s,trap);
  }
  classify("A weak power","For Σ(−1)ⁿ/⁴√n from n=1, find the limiting term magnitude and classify.","Check the unsigned p-series.",0,"The fourth root grows without bound.","conditional","Magnitudes decrease to zero but p=1/4 gives divergence without signs.","Alternation alone is insufficient.");
  classify("Factorial denominator","For Σ(−7)ⁿ/n! from n=1, compute the absolute ratio limit.","Cancel factorials.",0,"The ratio 7/(n+1) tends to zero.","absolute","The ratio is ultimately below one by a fixed margin.","Compare magnitudes.");
  classify("Root test","For the sum of ((3n+1)/(2n+5))ⁿ from n=1, compute the nth-root limit.","Remove the outer power.",1.5,"The leading coefficient ratio is 3/2.","divergent","The root limit exceeds one.","Initial terms can shrink.");
  classify("A logarithmic border","For Σ(−1)ⁿ/(n ln² n) from n=2, compute the absolute ratio limit.","Compare consecutive logarithms.",1,"Both n/(n+1) and the log ratio approach one.","absolute","The integral of the magnitudes reduces to the tail of u⁻² with u=ln x.","Ratio one is inconclusive.");
  classify("Central coefficients","For Σ(n!)²/(2n)! from n=1, compute the ratio limit.","Expand the next factorial.","1/4","Divide (n+1)² by (2n+2)(2n+1) to get limit 1/4.","absolute","The ratio limit is strictly below one.","The denominator adds two factors.");
  classify("Persistent oscillations","For Σ(−1)ⁿ n sin(2/n) from n=1, find the limit of the magnitudes.","Use sin u divided by u.",2,"Write the magnitude as twice the sinc ratio.","divergent","Terms fail the zero limit test.","Cancellation cannot fix a nonzero limiting magnitude.");
  M`Alternating precision~For $\sum_{n=1}^\infty(-1)^n/n^3$, find the least positive number of terms whose next-term bound is below $10^{-6}$.~100~Use the first omitted term.~Require $(N+1)^3>10^6$.|Thus N+1 must exceed 100 and N=100 suffices.~The inequality is strict.`
  Q`Subsequence trap~Pair consecutive terms of $1-1/2+1/\sqrt2-1/4+1/\sqrt3-1/6+…$ with pair n equal to $1/\sqrt n-1/(2n)$. What happens?~Diverges to positive infinity|Converges conditionally|Converges absolutely|Diverges by nonzero term limit~Lower-bound each pair.~Each pair is at least half of 1/√n. Even partial sums diverge and odd ones are larger than the preceding even sum.~Alternating magnitudes are not monotone.`
  hub="power";
  const range=(t,p,hint,r,a,b,edges,why)=>pair(hub,t,p,hint,"Enter the center.",(a+b)/2,"The shifted power vanishes at "+(a+b)/2+".","Enter the radius and interval.",{format:"interval",expected:[r,a,b],brackets:edges,guide:"Use radius; interval, e.g. 2; [1,5)."}, "The root test gives radius "+r+". "+why+" Hence "+edges[0]+a+", "+b+edges[1]+".","Test endpoints separately.");
  range("Harmonic boundary","Sum (x−5)ⁿ/(2ⁿ n) from n=1.","Compare with a geometric power.",2,3,7,"[)","At 3 the signs alternate harmonically. At 7 the harmonic series diverges.");
  range("Reversed boundary","Sum (−1)ⁿ(x+3)ⁿ/(5ⁿ√n) from n=1.","Track both signs.",5,-8,2,"(]","At −8 the unsigned p=1/2 series diverges. At 2 alternation gives convergence.");
  range("Vanishing coefficient","Sum (3x−6)ⁿ/(6ⁿ n²) from n=1.","Factor the inner 3.",2,0,4,"[]","At 0 and 4 magnitudes sum by p=2.");
  range("Differentiate first","Differentiate the sum of (x+1)ⁿ/(4ⁿ n) from n=1. Analyze the derivative.","Cancel n.",4,-5,3,"()","At −5 and 3 the derivative terms have constant magnitude 1/4.");
  range("Integrated geometric","Integrate the sum of ((x−2)/3)ⁿ from n=0 termwise from 2 to x. Analyze the result.","The new exponent is n+1.",3,-1,5,"[)","At −1 the integrated terms alternate with magnitude 3/(n+1). At 5 they form a positive harmonic multiple.");
  range("Sparse exponents","Sum (x−1)²ⁿ/(9ⁿ n) from n=1.","Compare the squared ratio with one.",3,-2,4,"()","Both −2 and 4 produce positive harmonic terms.");
  M`Shifted coefficient~Find the coefficient of $(x-1)^5$ in the expansion of $1/(2+x)$ at 1.~-1/729~Rewrite 2+x as 3+(x−1).~The geometric ratio is $-(x-1)/3$.|Multiply its fifth coefficient by 1/3 to obtain −1/729.~Keep the leading factor.`
  M`Second derivative sum~Evaluate $\sum_{n=2}^\infty n(n-1)/3^n$.~3/4~Differentiate twice.~Multiply $2/(1-x)^3$ by x².|At 1/3 this gives 3/4.~Restore two powers.`
  M`From power to log~Sum $\sum_{n=1}^\infty\frac{(1/2)^{n+1}}{n(n+1)}$.~(1-ln(2))/2~Split the rational factor.~Use $1/n-1/(n+1)$ and the logarithm series.|The difference is $\ln(2)/2-(\ln2-1/2)$.~Correct the shifted start index.`
  hub="taylor";
  M`Scaled sine~Find the coefficient of $x^7$ in $x\sin(3x^2)$.~-9/2~Identify the cubic sine term.~Multiply $-(3x^2)^3/6$ by x.|The coefficient is −27/6=−9/2.~Cube the scale factor.`
  M`Center away from zero~Find the degree two Taylor polynomial of ln x at 2 as a function of x.~ln(2)+(x-2)/2-(x-2)^2/8~Evaluate two derivatives at 2.~The derivative values are 1/2 and −1/4.|The polynomial is $\ln2+(x-2)/2-(x-2)^2/8$.~Divide the quadratic coefficient by 2!.`
  M`Removable limit~Find $\lim_{x\to0}(e^{3x}-1-3x-9x^2/2)/x^3$.~9/2~Expand to the first surviving power.~The numerator starts at $(3x)^3/6$.|Divide by x³ to get 9/2.~The third derivative is not the coefficient.`
  M`High derivative~For $f(x)=\cos(x^2)$ find $f^{(8)}(0)$.~1680~Look for the x⁸ coefficient.~The fourth power in the cosine expansion contributes 1/24 at degree eight.|Multiply by 8! to get 1680.~Differentiate with respect to x, not x².`
  M`Gaussian quadrature by series~Use the first three nonzero Maclaurin terms of $e^{-x^2}$ to approximate its integral from 0 to 1/2. Give the exact approximation.~1/2-1/24+1/320~Expand before integrating.~Use $1-x^2+x^4/2$.|Evaluate $x-x^3/3+x^5/10$ at 1/2.~Include the factorial in the third term.`
  M`Lagrange estimate~For the degree four Maclaurin approximation to $\sin(0.4)$ give the Lagrange bound using M=1.~0.4^5/120~Use degree plus one.~Derivative five is cosine, bounded by one.|The bound is $0.4^5/5!$.~A zero fourth coefficient does not lower the requested degree.`
  pair(hub,"Arctangent control","Approximate arctan(1/3) using its first two Maclaurin terms.","Use alternating odd powers.","Give the approximation.","1/3-1/81","Subtract (1/3)³/3 from 1/3.","Give the next-term bound.","1/1215","The fifth power divided by five is 1/1215.","Use the next nonzero power.");
  pair(hub,"Product expansion","Let f(x)=exp(x) ln(1+x).","Convolve matching degrees.","Enter coefficients of x and x².",[1,.5],"The linear term is x. Quadratic contributions are 1−1/2.","Find the third derivative at zero.",2,"Degree three gives 1/2−1/2+1/3=1/3. Multiply by 6.","Several products make the same power.");
  hub="vectors";
  M`Sphere section~The sphere $(x-2)^2+(y+1)^2+(z-3)^2=49$ meets z=5. Find the circle radius.~3sqrt(5)~Substitute the plane equation.~The vertical offset is 2.|The remaining squared radius is 49−4=45, giving $3\sqrt5$.~Subtract squared distances.`
  M`Signed projection~Find the scalar projection of (2,−4,1) onto (1,2,2).~-4/3~Normalize the receiving direction.~The dot product is −4.|Divide by direction length 3 to get −4/3.~Retain the sign.`
  M`Skew distance~Find the distance between lines $(t,0,1)$ and $(0,s,6)$.~5~Identify a common perpendicular.~The x and y directions have vertical common normal.|The points with t=s=0 differ vertically by 5.~Separation is minimized over both parameters.`
  Q`Identify the surface~Classify $4x^2+y^2-9z^2=36$.~One-sheet hyperboloid|Two-sheet hyperboloid|Elliptic cone|Ellipsoid~Examine horizontal slices.~At every height the ellipse has a strictly positive right side. The waist occurs at zero.~A cone would have zero constant.`
  pair(hub,"Triangle normal","Use directed edges u=(1,2,0) and v=(0,1,3) of a triangle from a shared vertex.","Expand the cross product.","Give u cross v.",[6,-3,1],"The signed minors are 6, −3 and 1.","Give triangle area.","sqrt(46)/2","The cross product length √46 is twice the triangle area.","Watch the middle sign.");
  pair(hub,"Line meets plane","Intersect (1,2,−1)+t(2,−1,3) with x+2y+z=10.","Substitute all three components.","Find t.",2,"The plane expression is 4+3t so t=2.","Give the point.",[5,0,5],"Add twice the direction to the initial point.","A direction is not a position.");
  pair(hub,"Launch trajectory","Velocity is (2t,3t²,−4), starting at (1,0,5) at t=0.","Integrate componentwise.","Find position at t=2.",[5,8,-3],"Position is (1+t²,t³,5−4t).","Enter unit tangent at t=1.",[2/Math.sqrt(29),3/Math.sqrt(29),-4/Math.sqrt(29)],"Normalize (2,3,−4) by √29.","Normalize velocity instead of position.");
  pair(hub,"Polynomial arc","Let r(t)=(3t,3t²,2t³) for t in [0,2].","Look for a perfect square in the speed.","Give speed using x for t.","3+6x^2","The norm squared is 9+36t²+36t⁴=(3+6t²)².","Give the length.",22,"Integrate 3+6t² to get 3t+2t³, giving 22.","Do not use endpoint distance.");
  hub="partials";
  Q`Domain boundary~What is the domain of $\ln(9-x^2-y^2)$?~Open disk of radius 3|Closed disk of radius 3|Exterior of radius 3|All points except the circle~Require a positive argument.~The sum of squares must be strictly less than nine. This excludes the circle.~Zero is outside the logarithm’s domain.`
  M`Hold one variable fixed~For $f(x,y)=x^y$ with x positive find $f_y(3,2)$.~9ln(3)~Rewrite as an exponential.~Differentiate $e^{y\ln x}$ with x fixed.|The result at the point is 9 ln 3.~The exponent is the variable.`
  M`Mixed polynomial~For $f=x^3y^2-4xy^3$ find $f_{xy}(2,-1)$.~-36~Differentiate in x first.~This gives $3x^2y^2-4y^3$.|Next $6x^2y-12y^2$ evaluates to −36.~Both terms contribute negatively.`
  Q`A curved path~Does $x^2y/(x^4+y^2)$ have a limit at the origin?~No, compare y=0 and y=x²|Yes, zero by all straight lines|Yes, one half by y=x²|No, it is unbounded~Balance denominator powers.~The axis gives zero and the parabola gives one half. Twice the absolute numerator is bounded by the denominator.~Straight lines alone can miss a path.`
  pair(hub,"Linear sensor","Let T(x,y)=x²/y near (3,2).","Compute partial sensitivities.","Give the gradient.",[3,-2.25],"Use (2x/y,−x²/y²) at (3,2).","Estimate T(3.04,1.98) by linearization.","4.665","Add 3(0.04) and −2.25(−0.02) to 4.5.","Use increments from the base point.");
  pair(hub,"Moving probe","Let z=xy², x=cos t and y=1+t.","Differentiate each coordinate.","Enter dx/dt and dy/dt at zero.",[0,1],"The rates are −sin t and 1.","Find dz/dt there.",2,"Use y²x′+2xyy′. Only the second contribution survives at zero.","Include both dependencies.");
  pair(hub,"Level tangent","Use F=x²+2y²+z² at (1,2,−1).","Gradient is normal to the level surface.","Enter the gradient.",[2,8,-2],"Differentiate the three squares with their weights.","At x=2 and y=1 what z lies on the tangent plane?",-4,"Solve 2(1)+8(−1)−2(z+1)=0 for z=−4.","Anchor the normal at the given point.");
  pair(hub,"Directional gain","For f(x,y)=xy+2y² at (1,2), compare directional rates.","Normalize directions before using the gradient.","Find the maximum rate.","sqrt(85)","The gradient (2,9) has norm √85.","Find the rate toward (4,−2).","-6","Unit displacement (3,−4)/5 dotted with (2,9) gives −6.","The target point is not a direction.");

  // Fields: title, substrate, SMILES, reagent(s), target(s), hint, reasoning, trap.
  function D(parts){
    const [t,start,smiles,above,targets,hint,why,trap]=parts.raw[0].split("~");
    const products=targets.split("|").map((smiles,i)=>({label:"Product "+String.fromCharCode(65+i),smiles,stereo:false}));
    const two=products.length===2;
    add(hub,t,"Starting with "+start+", "+above+". Draw "+(two?"A after stage 1 and B after stage 2":"the major organic product")+". Show connectivity only. Omit counterions and byproducts.",hint,why,trap,
      {kind:"molecule",type:two?"Draw both stages":"Draw the product",scheme:{start,smiles,above,below:two?"A → B":"Product"},diagram:"scheme",products});
  }
  hub="diels";
  Q`Conformational gate~Which diene is preorganized for a thermal [4+2] capture?~Cyclopentadiene|Cyclopentene|An acyclic diene locked s-trans|1,4-Pentadiene~Check conjugation and shape.~Cyclopentadiene holds its four conjugated carbons in the required cisoid geometry.~Two isolated double bonds cannot cooperate.`
  Q`Allylic charge~Protonate C1 of CH₂=CH–CH=CH–CH₃. Which positions can trap bromide without rearranging the skeleton?~C2 and C4|C1 and C3|C2 and C3|C3 and C5~Move only the remaining π pair.~The cation starts at C2. Shifting C3=C4 toward C2 places charge on C4.~Resonance does not move the added proton.`
  Q`Thermal opening~A four-electron cyclobutene opens thermally. Which motion is symmetry allowed?~Conrotation|Disrotation|Rotation at one end only|No terminal rotation~Count π electrons in the open chain.~Thermal 4n systems open conrotatorily, so both termini turn in the same sense.~Photochemical selection rules differ.`
  Q`Ester geometry~Cyclopentadiene traps dimethyl fumarate. What must be true of the two ester groups?~One endo and one exo|Both endo|Both exo|Both attached to a single carbon~Start with the alkene geometry.~Fumarate is trans. Suprafacial capture retains that relationship on the bridge.~Endo preference cannot turn trans into cis.`
  Q`Returning fragments~Retro-Diels–Alder cleavage of cyclohexene gives which neutral pair?~Butadiene and ethene|Two propenes|Cyclobutene and ethene|Butyne and ethane~Locate the four-carbon segment containing the alkene.~Break the two σ connections to the opposite two-carbon fragment. Restore two diene bonds and one alkene.~Count unsaturation in both fragments.`
  D`One equivalent~buta-1,3-diene~C=CC=C~draw the 1,2-adduct with HBr after protonation of a terminal carbon~C=CC(Br)C~Trap the adjacent allylic site.~H attaches at C1. Bromide traps C2, leaving C3=C4.~Capture at C4 gives the other regioisomer.`
  D`Thermal equilibration~buta-1,3-diene~C=CC=C~draw the 1,4-adduct with HCl~CC=CCCl~Place the new bonds at opposite ends.~Hydrogen and chlorine add at C1 and C4. C2=C3 remains.~The alkene migrates inward.`
  D`Alkyne capture~buta-1,3-diene~C=CC=C~perform a thermal cycloaddition with dimethyl acetylenedicarboxylate~COC(=O)C1=C(C(=O)OC)CC=CC1~Count the alkyne π bonds.~One alkyne π bond reacts. The ester-bearing carbons remain double bonded opposite the new diene-derived alkene.~The immediate adduct is not aromatic.`
  D`Ring expansion~isoprene~C=C(C)C=C~carry out a [4+2] reaction with ethene under pressure~CC1=CCCCC1~Identify the internal diene atoms.~Close the six-membered ring. The methyl group remains on the residual double bond.~Ethene contributes two carbons.`
  D`Oxidative opening~buta-1,3-diene~C=CC=C~1) cycloadd ethene under pressure, 2) use O₃ then Me₂S~C1=CCCCC1|O=CCCCCC=O~Count the carbons between the alkene ends.~A is cyclohexene. Reductive cleavage opens it to hexane-1,6-dial.~Cleaving one ring bond gives one molecule.`
  hub="aromatic";
  Q`Borrowed pair~How many π electrons are contributed by the two nitrogens together in neutral imidazole?~3|2|4|1~Distinguish pyrrole-like and pyridine-like sites.~The NH donates two electrons and the imine N contributes one through its π bond.~Keep the in-plane pair out of the count.`
  Q`Forced planarity~Planar fully conjugated cyclooctatetraene would be what?~Antiaromatic|Aromatic|Nonaromatic from an sp³ site|An isolated tetraene~Count four π bonds.~Eight electrons occupy a cyclic conjugated plane and satisfy 4n.~The real neutral molecule avoids this by puckering.`
  Q`Frost occupancy~For an ideal square four-site ring with four π electrons, how many electrons occupy the nonbonding pair of orbitals in the regular polygon model?~2|0|1|4~Place a vertex down.~Two electrons fill the bottom level. Two remain at the horizontal diameter.~The top level is antibonding.`
  Q`Choosing a charge~Which change makes cycloheptatriene a six-electron aromatic cation?~Remove hydride from CH₂|Remove a proton from CH₂|Add hydride across a π bond|Protonate a double bond~Create a vacant p orbital.~Hydride departure leaves a planar conjugated seven-membered cation carrying six π electrons.~Deprotonation retains the pair.`
  Q`Symmetry and spin~Ignoring accidental overlap, how many proton environments and carbon environments occur in para-xylene respectively?~2 and 3|3 and 4|2 and 4|4 and 6~Exchange the identical substituents.~The methyls are equivalent and all aromatic H are equivalent. Carbon has methyl, ipso and proton-bearing sites.~Do not treat the methyl groups as unlike directors.`
  D`Anisole fingerprint~phenol~Oc1ccccc1~use NaOH then one equivalent of methyl iodide~COc1ccccc1~Locate the deprotonated atom.~Phenoxide displaces iodide by SN2. The three new protons form an OCH₃ singlet.~Ring methylation is not the Williamson pathway.`
  D`Count side chains~1,3-dimethylbenzene~Cc1cccc(C)c1~use excess hot aqueous KMnO₄ then acidify~O=C(O)c1cccc(C(=O)O)c1~Inspect both benzylic positions.~Both methyl groups oxidize to acids. The meta arrangement survives.~Do not stop at one acid.`
  D`Identify the alcohol~acetophenone~CC(=O)c1ccccc1~use NaBH₄ in methanol then work up; account for a new methyl doublet~CC(O)c1ccccc1~Find the new neighboring proton.~Hydride creates a benzylic CH. Protonation gives 1-phenylethanol and the CH splits CH₃.~The aromatic ring survives.`
  D`Carbonyl signal~4-methylbenzyl alcohol~Cc1ccc(CO)cc1~oxidize with PCC in dry solvent to give a proton signal near 10 ppm~Cc1ccc(C=O)cc1~Identify the oxygenated side chain.~The primary alcohol loses two H to give 4-methylbenzaldehyde. Dry conditions limit further oxidation.~The methyl substituent remains.`
  D`Lose two equivalent protons~1,4-diethylbenzene~CCc1ccc(CC)cc1~1) oxidize both chains with excess hot permanganate then acidify, 2) esterify both acids in excess methanol with acid and water removal~O=C(O)c1ccc(C(=O)O)cc1|COC(=O)c1ccc(C(=O)OC)cc1~Trace each benzylic carbon.~A is terephthalic acid. B has two equivalent methoxy groups and no acid protons.~The terminal side-chain carbons are lost during oxidation.`
  hub="eas";
  Q`An unusual director~Why does bromobenzene nitrate slowly but favor ortho and para sites?~Inductive withdrawal and resonance donation|Inductive donation and resonance withdrawal|Only steric blocking|Bromine forms a carbocation first~Separate rate and position.~Induction slows attack. Lone-pair donation selectively stabilizes ortho and para σ complexes.~Deactivation need not mean meta direction.`
  Q`Isotope timing~If electrophilic attack is slow and deprotonation fast, replacing the displaced aromatic H with D should cause which effect?~Small primary isotope effect|Large primary isotope effect|Complete suppression|Switch to meta attack~Identify the slow bond change.~The C–H bond survives the rate-determining addition and breaks during rearomatization.~The final bond broken need not control rate.`
  Q`Director conflict~In 4-methylanisole with OMe at C1, where does controlled monobromination favor attack?~C2 or C6|C3 or C5|C4 by methyl loss|The methyl carbon under electrophilic conditions~Compare resonance donation with hyperconjugation.~Methoxy dominates methyl and its para position is occupied. Its ortho positions are equivalent.~Use the stronger activator.`
  Q`Rearrangement warning~Benzene plus 1-chlorobutane and AlCl₃ frequently yields which rearranged monoalkylation product?~sec-Butylbenzene|tert-Butylbenzene only|n-Butylbenzene only|Ethylbenzene~Consider a hydride shift.~Secondary electrophilic character is favored at C2, producing the sec-butyl skeleton.~Primary halide does not guarantee linear substitution.`
  Q`Choose the order~Which sequence from benzene gives mainly a meta relationship between NO₂ and COCH₃?~Acetylation then nitration|Nitration then Friedel–Crafts acetylation|Ethylation then nitration then oxidation to acid|Nitration twice~Install a compatible withdrawing group first.~Acetylation works on benzene. Its carbonyl directs subsequent nitration meta.~Nitrobenzene resists Friedel–Crafts acylation.`
  D`Symmetric bromination~1,3,5-trimethylbenzene~Cc1cc(C)cc(C)c1~monobrominate with Br₂ under aromatic substitution conditions~Cc1c(Br)c(C)cc(C)c1~Compare the open sites.~All vacant positions are equivalent. Replace one ring hydrogen with bromine.~Exclude radical side-chain chemistry.`
  D`Protected aniline~acetanilide~CC(=O)Nc1ccccc1~use one equivalent of Br₂ in acetic acid; give the less crowded major isomer~CC(=O)Nc1ccc(Br)cc1~Locate the atom bonded to the ring.~Nitrogen directs ortho/para. The para site avoids crowding.~Attachment through nitrogen differs from attachment through carbonyl carbon.`
  D`Carbonyl direction~methyl benzoate~COC(=O)c1ccccc1~mononitrate with HNO₃ and H₂SO₄~COC(=O)c1cccc([N+](=O)[O-])c1~The ring is bonded to the acyl carbon.~The ester withdraws by resonance. Meta substitution avoids a strongly destabilized σ complex.~Draw nitro with formal charges.`
  D`Linear alkyl chain~benzene~c1ccccc1~1) use butanoyl chloride and AlCl₃ then water, 2) reduce with Zn(Hg) and HCl~CCCC(=O)c1ccccc1|CCCCc1ccccc1~Count the acyl carbon.~A is butyrophenone. Clemmensen reduction converts C=O to CH₂, giving n-butylbenzene.~No carbon is removed.`
  D`Freeze a para relationship~toluene~Cc1ccccc1~1) use Br₂ and FeBr₃ and isolate the para isomer, 2) oxidize with hot KMnO₄ then acidify~Cc1ccc(Br)cc1|O=C(O)c1ccc(Br)cc1~Install the halogen first.~A is 4-bromotoluene. Oxidation gives 4-bromobenzoic acid.~Oxidation before bromination reverses director preference.`
  hub="nas";
  Q`Fastest displacement~Which substrate reacts fastest with methoxide by classical addition–elimination?~4-Fluoronitrobenzene|3-Fluoronitrobenzene|Fluorobenzene|4-Fluoroanisole~Locate the anionic resonance sites.~Para nitro accepts negative charge from the addition intermediate. Meta nitro lacks that resonance link.~An electron donor destabilizes this intermediate.`
  Q`Missing hydrogen~Why is conventional benzyne elimination from 1-bromo-2,6-dimethylbenzene blocked?~No ortho ring H|No benzylic H|Bromide cannot leave|Too many ortho H~Inspect adjacent ring atoms.~Both neighbors bear methyl groups. Neither can lose an ortho ring proton.~A methyl hydrogen is not an ortho ring hydrogen.`
  Q`Isotope scrambling~Chlorobenzene labeled at C1 bearing Cl undergoes pure benzyne substitution by amide. Where can the label appear in aniline?~Ipso or ortho|Ipso only|Meta or para|Ortho only~Allow attack at either aryne terminus.~The labeled carbon remains in the ring. Attack there or adjacent gives two placements relative to NH₂.~The label itself does not migrate.`
  Q`Diazonium choice~Which reagent replaces ArN₂⁺ with H?~H₃PO₂|CuCN|CuBr|Warm water~Look for reductive loss of nitrogen.~Hypophosphorous acid supplies reducing equivalents. Nitrogen escapes as gas.~Hydrolysis gives phenol.`
  Q`Fluorine installation~Which intermediate undergoes the Balz–Schiemann transformation?~Aryldiazonium tetrafluoroborate|Aryltrimethylammonium hydroxide|Aryl Grignard reagent|Anilinium chloride~Identify the latent fluoride source.~The diazonium group releases N₂ on heating and fluorine is delivered from tetrafluoroborate.~A simple ammonium salt lacks the diazonium leaving group.`
  D`Leaving-group competition~1-chloro-4-fluoro-2-nitrobenzene~Clc1c([N+](=O)[O-])cc(F)cc1~substitute with one equivalent of methoxide by addition–elimination~COc1c([N+](=O)[O-])cc(F)cc1~Compare each halogen with nitro.~Only chlorine sits ortho to nitro. Methoxy replaces chlorine while fluorine remains.~Activation outranks the usual fluorine preference.`
  D`Ring nitrogen~2-chloropyridine~Clc1ccccn1~substitute with excess ammonia and neutralize~Nc1ccccn1~Identify the electron-poor carbon.~Ammonia adds at C2. Chloride loss and deprotonation yield 2-aminopyridine.~Retain the ring nitrogen.`
  D`Phenol by hydrolysis~3-bromoaniline~Nc1cccc(Br)c1~diazotize cold with NaNO₂ and HCl then warm in water~Oc1cccc(Br)c1~Track the amino position.~Hydrolysis replaces diazonium with OH. Aryl bromide survives.~No ring migration occurs.`
  D`Add a carboxyl carbon~aniline~Nc1ccccc1~1) diazotize then use CuCN, 2) hydrolyze in hot aqueous acid~N#Cc1ccccc1|O=C(O)c1ccccc1~Track the incoming carbon.~Benzonitrile forms first. Its nitrile carbon becomes benzoic acid’s carbonyl carbon.~Do not draw an isocyanide.`
  D`Reduce the nitrile~4-ethylaniline~CCc1ccc(N)cc1~1) diazotize then use CuCN, 2) use excess LiAlH₄ then water~CCc1ccc(C#N)cc1|CCc1ccc(CN)cc1~Keep the nitrile carbon.~The para nitrile is reduced to CH₂NH₂. The ethyl substituent stays intact.~The amine is now benzylic.`
  hub="carbonyl";
  Q`Hydration equilibrium~Which carbonyl most favors its gem-diol in water?~CCl₃CHO|CH₃CHO|Acetone|Benzophenone~Consider induction and steric cost.~The trichloromethyl group increases electrophilicity. Hydration relieves that electron deficiency.~Ketones often resist hydration.`
  Q`Choose the nitrogen~Which amine gives an enamine with cyclohexanone under mild acid and water removal?~Pyrrolidine|Methylamine|Trimethylamine|Aniline~Count N–H bonds before reaction.~Secondary pyrrolidine forms an iminium ion that loses an α proton to form the enamine.~Primary amines normally give imines.`
  Q`Protect an aldehyde~Which derivative can mask an aldehyde during a Grignard addition elsewhere and then release it in aqueous acid?~Cyclic acetal|Hydrate|Carboxylic acid|Free hemiacetal~Eliminate reactive OH groups.~An acetal lacks both a carbonyl and an acidic OH. Hydrolysis restores the aldehyde.~A hemiacetal still quenches reagent.`
  Q`Migration~In Baeyer–Villiger oxidation of acetophenone, which group normally migrates and what forms?~Phenyl, phenyl acetate|Methyl, methyl benzoate|Phenyl, benzoic acid|Methyl, phenol~Compare aryl and methyl migration.~Phenyl migrates preferentially to adjacent oxygen. Oxygen inserts between Ph and the acyl carbon.~Do not reverse the ester linkage.`
  Q`Olefination geometry~Benzaldehyde reacts under standard Horner–Wadsworth–Emmons conditions with deprotonated triethyl phosphonoacetate. Predict the major product.~Ethyl E-cinnamate|Ethyl Z-cinnamate|Styrene|Ethyl benzoate~Retain the stabilized carbon fragment.~The phosphonate carbon joins the aldehyde carbon. Standard stabilized conditions favor E alkene.~Special Z-selective conditions are different.`
  D`Wittig disconnection~cyclopentanone~O=C1CCCC1~use Ph₃P=CHCH₃~CC=C1CCCC1~Join the two reactive carbons.~Replace carbonyl oxygen by CHCH₃ through a double bond. The alkene is exocyclic.~Keep the five-membered ring.`
  D`Cyclic ketal~acetone~CC(C)=O~use ethylene glycol and catalytic acid with water removal~CC1(C)OCCO1~Use both glycol oxygens.~The carbonyl carbon bonds to both oxygens of a five-membered ketal. Both methyls remain.~Remove the original carbonyl oxygen.`
  D`Carbonyl relay~pentan-2-one~CC(=O)CCC~1) reduce with NaBH₄ then water, 2) treat with PBr₃~CC(O)CCC|CC(Br)CCC~Keep the functional group at C2.~Reduction gives pentan-2-ol. Bromide replaces activated OH to form 2-bromopentane.~PBr₃ does not lengthen the chain.`
  function path(title,prompt,hint,trap,...path){
    add(hub,title,prompt+" Draw arrows and the organic structure after each step. Use formal carbanion equivalents where appropriate and omit metal ions.",hint,path.map(s=>s.reason).join("|"),trap,{kind:"pathway",type:"Multi-step mechanisms",path});
  }
  const {attack,proton,collapse}=window.CampusFrames;
  path("Build a branched alcohol","Propanal reacts with isopropylmagnesium bromide then water.","Target the aldehyde carbon.","Do not add twice to an aldehyde.",
    attack("Et","H","i-Pr⁻","CCC([O-])C(C)C","Attach isopropyl to the aldehyde carbon and shift the π electrons to oxygen."),
    proton("EtCH(i-Pr)","CCC(O)C(C)C"));
  path("Aldehyde cyanohydrin","Show cyanide addition to butanal followed by protonation from water.","Use the carbon end of cyanide.","The nitrile triple bond survives.",
    attack("Pr","H","N≡C⁻","N#CC([O-])CCC","Cyanide bonds through carbon while oxygen becomes an alkoxide."),
    proton("PrCH(CN)","N#CC(O)CCC"));
  hub="acyl";
  Q`Slow substitution~Which neutral acyl derivative is least reactive toward ordinary nucleophilic substitution?~Acetamide|Acetyl chloride|Acetic anhydride|Ethyl acetate~Compare leaving-group basicity.~Amide nitrogen donates strongly by resonance. Its anionic leaving group would be strongly basic.~Resonance reduces electrophilicity.`
  Q`Oxygen label~Fischer esterification of acetic acid with oxygen-18 labeled ethanol occurs without scrambling. Where is the label?~Ester single-bond oxygen|Carbonyl oxygen|Water only|Acyl carbon~Follow the ethyl–oxygen bond.~Alcohol attacks through its oxygen. The ethyl–oxygen bond survives dehydration.~The acid OH supplies the usual departing oxygen.`
  Q`Selective stop~Which reagent converts an ester to an aldehyde under carefully controlled cold conditions followed by workup?~DIBAL-H, one equivalent at −78 °C|Excess LiAlH₄ at reflux|NaBH₄ in methanol|Excess MeMgBr~Stabilize the first addition intermediate.~Cold aluminum coordination allows the tetrahedral intermediate to survive until hydrolysis releases aldehyde.~Overreduction gives alcohol.`
  Q`Base hydrolysis~Why does saponification proceed strongly toward products?~Carboxylate formation traps product|Alcohol is a strong electrophile|Hydroxide is never consumed|The ester is protonated first~Compare acidities after collapse.~The nascent acid transfers a proton to alkoxide. The resulting carboxylate resists further attack.~Base is consumed overall.`
  Q`One carbon addition~Which converts propanoyl chloride to pentan-3-one with minimal overaddition?~Lithium diethylcuprate|Excess ethylmagnesium bromide|Lithium dimethylcuprate|Sodium ethoxide~Count the added carbons.~An ethyl group must replace chloride. The softer cuprate normally stops at the ketone.~Grignard reagents can add again.`
  D`A tertiary amide~acetyl chloride~CC(=O)Cl~use excess dimethylamine~CC(=O)N(C)C~Preserve both N-methyl groups.~Amine addition and chloride loss form the amide after deprotonation. A second amine neutralizes acid.~The product has no N–H bond.`
  D`Reduce an amide~N-methylbenzamide~CNC(=O)c1ccccc1~use LiAlH₄ then water~CNCc1ccccc1~Track the C–N linkage.~Reduction converts the carbonyl carbon to CH₂ and retains N-methyl. The product is N-methylbenzylamine.~Amide reduction is not ester cleavage.`
  D`Acid activation~cyclohexanecarboxylic acid~O=C(O)C1CCCCC1~1) use SOCl₂, 2) use ethanol and pyridine~O=C(Cl)C1CCCCC1|CCOC(=O)C1CCCCC1~Replace the acyl OH first.~A is the acid chloride. Ethanol displaces chloride to give the ethyl ester.~Keep the carbonyl outside the ring.`
  path("Anhydride construction","Show acetate attacking propanoyl chloride to give the mixed anhydride.","Use the singly bonded negative oxygen.","The bridging oxygen joins two acyl groups.",
    attack("Et","Cl","AcO⁻","CCC([O-])(Cl)OC(C)=O","Acetate adds through oxygen. Keep chlorine in the tetrahedral adduct."),
    collapse("Et","OAc","Cl","CCC(=O)OC(C)=O"));
  path("Double ethyl addition","Methyl acetate reacts with excess EtMgBr then water.","Draw the first adduct before methoxide leaves.","Both ethyl groups end on the same carbon.",
    attack("Me","OMe","Et⁻","COC(C)([O-])CC","Add ethyl to the ester and move the π pair to oxygen."),
    collapse("Me","Et","OMe","CCC(C)=O"),
    attack("Me","Et","Et⁻","CCC(C)([O-])CC","Add a second ethyl group to butan-2-one."),
    proton("Et₂C(Me)","CCC(C)(O)CC"));
  hub="enolate";
  Q`Most acidic site~Which has the lowest central methylene pKa?~Acetylacetone|Ethyl acetoacetate|Diethyl malonate|Propane~Compare the two flanking groups.~Two ketone carbonyls stabilize the anion most. Ester alkoxy donation weakens stabilization.~All 1,3-dicarbonyls are not equally acidic.`
  Q`Deuterium count~With repeated base-catalyzed exchange in excess D₂O, how many hydrogens of butan-2-one are α and exchangeable?~5|3|2|8~Check both sides of the carbonyl.~The adjacent methyl contributes three and methylene two. The terminal methyl is β.~Exchange is reversible on both sides.`
  Q`Kinetic capture~Which conditions favor deprotonation of the less substituted side of 2-methylcyclohexanone?~Add ketone to LDA at −78 °C|Warm dilute NaOEt in ethanol|Aqueous acid at reflux|Warm reversible equilibration~Prioritize speed over stability.~A bulky strong base abstracts the accessible proton rapidly at low temperature.~Equilibration favors the more substituted enolate.`
  Q`Haloform screen~Which alcohol gives a positive iodoform test after oxidation?~Pentan-2-ol|Pentan-3-ol|Pentan-1-ol|2-Methylbutan-2-ol~Look for a potential methyl ketone.~Pentan-2-ol oxidizes to pentan-2-one. Its methyl group undergoes repeated iodination and cleavage.~Secondary alcohol alone is insufficient.`
  Q`Alkylating partner~Which halide is best for simple malonic ester SN2 alkylation?~Benzyl bromide|Bromobenzene|tert-Butyl bromide|Vinyl bromide~Inspect the carbon bearing bromine.~The primary benzylic site supports backside attack. Aryl and vinyl sites resist it.~A benzyl carbon is outside the ring.`
  D`Methyl ketone cleavage~4-methylpentan-2-one~CC(=O)CC(C)C~use excess iodine and hydroxide then acidify; draw the carboxylic acid only~CC(C)CC(=O)O~Remove the carbon of the acetyl methyl.~Haloform cleavage removes CHI₃. Protonation yields 3-methylbutanoic acid.~Retain the original carbonyl carbon.`
  D`Malonate homologation~diethyl malonate~CCOC(=O)CC(=O)OCC~monoalkylate with NaOEt and 1-bromopropane then hydrolyze, acidify and heat~CCCCC(=O)O~Retain two malonate carbons.~Propyl attaches to the central carbon. Decarboxylation gives pentanoic acid.~Only one carboxyl carbon leaves.`
  D`Isolate the kinetic site~pentan-2-one~CC(=O)CCC~form the less hindered enolate with LDA at −78 °C and C-alkylate with MeI~CCC(=O)CCC~Extend the methyl end.~The terminal enolate attacks methyl iodide. The new ethyl and propyl groups flank C=O in hexan-3-one.~Avoid thermodynamic site selection.`
  D`Acidic bromination~cyclohexanone~O=C1CCCCC1~1) monobrominate with Br₂ in acetic acid, 2) eliminate HBr with heated base under E2 conditions using DBU~O=C1C(Br)CCCC1|O=C1C=CCCC1~Place bromine adjacent to C=O.~A is 2-bromocyclohexanone. β elimination gives the conjugated cyclohexenone.~Keep the carbonyl intact.`
  D`Acetoacetate extension~ethyl acetoacetate~CCOC(=O)CC(C)=O~1) monoalkylate at carbon with NaOEt and ethyl iodide, 2) hydrolyze and decarboxylate with hot aqueous acid~CCOC(=O)C(CC)C(C)=O|CC(=O)CCC~Trace the active methylene.~A has ethyl between the two carbonyls as a branch. B is pentan-2-one after CO₂ loss.~The ester portion is removed, not the ketone.`
  hub="conjugate";
  Q`Crossed aldol design~Which partner can serve as a nonenolizable aldehyde acceptor?~Benzaldehyde|Ethanal|Propanal|Phenylacetaldehyde~Find an α hydrogen.~The ipso carbon of benzaldehyde bears no H. This prevents self-enolization.~A benzylic CH₂ beside CHO is enolizable.`
  Q`Ring-size prediction~In OHC–(CH₂)₄–CHO, how many atoms form the favored intramolecular aldol ring?~5|4|6|7~Connect C2 and C6.~The cycle includes C2 through C6. The donor carbonyl remains outside.~Do not count both carbonyls in the ring.`
  Q`Claisen driving force~Why does a conventional self-Claisen require stoichiometric base before workup?~The β-keto ester is deprotonated|Ethoxide protonates the ester|Base permanently adds to oxygen|Water must be eliminated~Compare product and reactant acidity.~The doubly stabilized product enolate sequesters base and drives equilibrium.~Workup restores the acidic proton.`
  Q`Ring-forming sequence~Which processes define a Robinson annulation?~Michael addition then intramolecular aldol condensation|Two Diels–Alder reactions|Claisen then hydrolysis only|Wittig then ozonolysis~Build a 1,5-dicarbonyl first.~Conjugate addition sets the spacing. Aldol closure and dehydration give a cyclic enone.~Direct carbonyl addition misses the spacing.`
  Q`Soft attack~Which carbon in CH₃COCH=CHCH₃ receives methyl from Me₂CuLi in standard conjugate addition?~C4|C2|C3|C5~Number from the carbonyl end.~C3 is α and C4 is β. The soft nucleophile attacks β and workup restores the ketone.~C2 corresponds to direct addition.`
  D`Direct addition~methyl vinyl ketone~CC(=O)C=C~use MeLi at low temperature then water; give the 1,2-adduct~CC(C)(O)C=C~Leave the C=C intact.~Methyl attacks carbonyl carbon. Workup gives a tertiary allylic alcohol.~The conjugate isomer retains a ketone.`
  D`Conjugate delivery~cyclohex-2-en-1-one~O=C1C=CCCC1~use lithium diethylcuprate then aqueous workup~O=C1CC(CC)CCC1~Find the β carbon.~Ethyl adds at C3. Protonation and tautomerization yield 3-ethylcyclohexanone.~Do not attach ethyl at oxygen.`
  D`Dieckmann closure~diethyl adipate~CCOC(=O)CCCCC(=O)OCC~use NaOEt then mild acidic workup without heating~CCOC(=O)C1CCCC1=O~Count the chain between ester centers.~An α carbon attacks the distal ester. Loss of ethoxide forms a five-membered β-keto ester after workup.~No decarboxylation occurs here.`
  D`Aldol dehydration~ethanal~CC=O~1) perform cold self-aldol addition and isolate the neutral aldol, 2) dehydrate on warming~CC(O)CC=O|CC=CC=O~Mark the aldehyde that donates its enolate.~A is 3-hydroxybutanal. Loss of water gives but-2-enal.~The donor retains its carbonyl.`
  D`Claisen to ketone~ethyl propanoate~CCC(=O)OCC~1) self-Claisen with NaOEt then acidify, 2) hydrolyze and decarboxylate with hot aqueous acid~CCOC(=O)C(C)C(=O)CC|CCC(=O)CC~Preserve the α methyl substituent.~A is ethyl 2-methyl-3-oxopentanoate. Hydrolysis and loss of CO₂ give pentan-3-one.~Count the methyl branch after protonation.`
  hub="amines";
  Q`Aqueous basicity~Which base has the strongest conjugate acid in water?~Aniline|Methylamine|Piperidine|Dimethylamine~Invert the basicity order.~Aniline delocalizes its lone pair and is the weakest of these bases. Anilinium is consequently the strongest acid.~Strong bases give weak conjugate acids.`
  Q`Select a primary amine~Which target is accessible by standard Gabriel synthesis using an unhindered bromide?~2-Phenylethylamine|Diphenylamine|Aniline|tert-Butylamine~Plan an SN2 displacement.~PhCH₂CH₂Br is primary. Alkylation and deprotection release the primary amine.~Aryl halides resist standard SN2.`
  Q`Carbon accounting~How many carbons are in the primary amine formed by Hofmann rearrangement of cyclopentanecarboxamide?~5|4|6|7~Track the carbonyl carbon.~The cyclopentyl group migrates to N. The former carbonyl leaves as inorganic carbon.~Amide reduction would retain six carbons.`
  Q`Control overalkylation~Which route favors a secondary amine from benzaldehyde and methylamine using one equivalent of aldehyde?~Imine formation then selective reduction|Reduce the aldehyde completely before mixing|Exhaustive methylation of benzylamine|Acylate methylamine without reduction~Build C–N before hydride delivery.~Condensation joins the two fragments. Reduction of C=N produces N-methylbenzylamine.~Direct aldehyde reduction produces alcohol.`
  Q`Extraction~A mixture contains aniline and naphthalene in ether. Which sequence isolates neutral aniline?~Extract with dilute HCl then basify aqueous layer and reextract|Extract with NaOH then acidify aqueous layer|Evaporate the original mixture|Extract with brine only~Temporarily make an ammonium salt.~Acid transfers aniline to water. Base regenerates the neutral amine for ether extraction.~Naphthalene remains neutral.`
  D`Hofmann contraction~3-methylbutanamide~CC(C)CC(N)=O~use Br₂ and NaOH then isolate free amine~CC(C)CN~Remove one carbon.~Migration transfers isobutyl to nitrogen. Hydrolysis and decarboxylation give 2-methylpropan-1-amine.~Do not retain the carbonyl carbon.`
  D`Reductive coupling~cyclopentanone~O=C1CCCC1~react with ethylamine then NaBH(OAc)₃ and neutralize~CCNC1CCCC1~Attach nitrogen directly to the former ketone carbon.~Reduction of the imine gives N-ethylcyclopentylamine. One N–H remains.~Ethyl is bonded to nitrogen.`
  D`Elimination bias~N,N-dimethylpentan-2-amine~CC(N(C)C)CCC~use excess MeI then Ag₂O and water followed by heat; draw the major alkene~C=CCCC~Compare terminal and internal β sites.~Quaternization creates a bulky leaving group. Less hindered elimination favors pent-1-ene.~The usual Zaitsev prediction reverses.`
  D`Amide relay~ethylamine~CCN~1) use acetyl chloride with pyridine, 2) reduce with LiAlH₄ then water~CCNC(C)=O|CCNCC~Preserve both nitrogen substituents.~A is N-ethylacetamide. Its carbonyl becomes CH₂ in diethylamine.~Reduction keeps the C–N bond.`
  D`Aromatic protection~4-nitrotoluene~Cc1ccc([N+](=O)[O-])cc1~1) use Fe and HCl then neutralize, 2) acetylate with acetic anhydride~Cc1ccc(N)cc1|Cc1ccc(NC(C)=O)cc1~Reduce nitrogen before masking it.~A is p-toluidine. Nitrogen attacks the anhydride to give N-acetyl-p-toluidine.~Do not acylate the ring.`
  hub="spectra";
  Q`Ethyl quartet~C₉H₁₀O₂ shows an ester IR band, five aromatic H, a quartet near 4.4 ppm and a triplet near 1.4 ppm. Identify it.~Ethyl benzoate|Benzyl acetate|Methyl phenylacetate|Phenyl propanoate~Locate the deshielded CH₂.~The quartet and triplet imply ethyl. The CH₂ shift places it directly on oxygen, giving PhCOOEt.~An acyl-side CH₂ resonates farther upfield.`
  Q`Molecular ion pair~A monosubstituted benzene has molecular ions at nominal 156 and 158 of nearly equal intensity and five aromatic H. Identify it.~Bromobenzene|Chlorobenzene|Iodobenzene|Benzyl bromide~Subtract the mass of phenyl.~Phenyl contributes 77. The remaining 79 and 81 are bromine isotopes.~Chlorine gives roughly three to one.`
  Q`Aromatic aldehyde~C₈H₈O₂ has an aldehyde proton, one methoxy singlet and two aromatic doublets integrating to two H each. Select the structure.~4-Methoxybenzaldehyde|2-Methoxybenzaldehyde|Methyl benzoate|4-Hydroxyacetophenone~Use symmetry before assigning the carbonyl.~The aldehyde excludes ketone and ester. Two aromatic pairs identify para substitution.~Formula alone cannot distinguish the isomers.`
  Q`Heterocycle position~Under mild electrophilic substitution, which site of unsubstituted thiophene is usually favored and why?~C2 for greater σ-complex delocalization|C3 because sulfur is meta directing|Sulfur by permanent ring opening|C3 because only C3 bears H~Compare cation resonance contributors.~Attack next to sulfur spreads the positive charge over more favorable contributors. C2 and C5 are equivalent.~Benzene director labels do not transfer directly.`
  Q`Pyridine preference~Forced electrophilic nitration of pyridine favors which carbon and why?~C3 avoids a σ-complex contributor with positive charge on N|C2 because N donates its lone pair into the ring|C4 because N is an alkyl-like donor|All positions equally~Compare where the positive charge can appear.~C3 attack avoids placing the electron deficiency directly on electronegative nitrogen. The ring is strongly deactivated.~Nucleophilic substitution has different preferences.`
  D`Furan reduction~furan-2-carbaldehyde~O=Cc1ccco1~reduce with NaBH₄ then water to remove the aldehyde signal~OCc1ccco1~Track the exocyclic carbon.~Hydride addition followed by protonation gives furfuryl alcohol. The aromatic furan survives.~Retain the CH₂ between OH and ring.`
  D`Two carbonyls to one~ethyl 4-acetylbenzoate~CCOC(=O)c1ccc(C(C)=O)cc1~use NaBH₄ in ethanol briefly at room temperature then work up~CCOC(=O)c1ccc(C(C)O)cc1~Choose the carbonyl that reacts faster.~The ketone becomes a secondary alcohol. The ester retains its carbonyl IR band.~Do not reduce both groups.`
  D`Synthesize a styrene~4-bromobenzaldehyde~O=Cc1ccc(Br)cc1~1) use MeMgBr under carbonyl addition conditions then water, 2) dehydrate with POCl₃ and pyridine~CC(O)c1ccc(Br)cc1|C=Cc1ccc(Br)cc1~Use the methyl group to supply the terminal carbon.~A is the secondary benzylic alcohol. Elimination gives 4-bromostyrene with three vinyl H.~Retain the aryl bromide.`
  path("Identify a tertiary alcohol","Acetophenone reacts with EtMgBr then water. Explain disappearance of the carbonyl and appearance of a terminal methyl triplet.","Attach the ethyl carbon next to magnesium.","The original ketone methyl remains a singlet.",
    attack("Ph","Me","Et⁻","CCC(C)([O-])c1ccccc1","Ethyl transfer forms a tertiary alkoxide and leaves the original methyl intact."),
    proton("PhC(Me)(Et)","CCC(C)(O)c1ccccc1"));
  path("Identify the ethoxy group","Ethanoyl chloride reacts with sodium ethoxide. Reconstruct the ester with an OCH₂ quartet and acetyl singlet.","Preserve the ethyl–oxygen bond.","The intermediate retains chloride until collapse.",
    attack("Me","Cl","EtO⁻","CCOC(C)(Cl)[O-]","Ethoxide attacks the acyl carbon. Move the π pair to oxygen."),
    collapse("Me","OEt","Cl","CCOC(C)=O"));
})();
