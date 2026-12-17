// Original practice based on the student's cumulative-final scope.
window.CalculusFinals = (() => {
  const subject="Calculus I", source="Calculus I final prep";
  sources.calcFinal={title:source,note:"Original practice based on the supplied final outline. The paper structure and point values are for practice."};
  function topic(id,unit,title,overview,detail,equation,variables,assumptions,objectives,mistakes,terms,prereqs,next,q){
    hubs.splice(hubs.findIndex(h=>h.course!==subject),0,{id,unit,title,course:subject,source:"calcFinal",overview,detail,equation,variables,assumptions,objectives,mistakes,terms,prereqs,next,application:objectives.join(" · "),examples:["A","B"].map(f=>"cf-"+f+"-"+q)});
  }
  topic("lhopital","1 · Limits","L’Hôpital’s rule","First test the quotient by direct substitution.","For a qualifying indeterminate quotient, differentiate numerator and denominator separately. Take the limit again. Check the form before every repeat. Rewrite products or differences as quotients first.",
    "lim f(x)/g(x) = lim f′(x)/g′(x) when the rule applies","Both limits use the same approach point and direction.","Require 0/0 or ∞/∞, differentiability nearby with g′ nonzero, and a resulting limit (possibly infinite).",
    ["Identify indeterminate forms","Justify each application","Evaluate the new limit"],["Using the quotient rule","Skipping the next form check"],["Indeterminate: the separate limits alone do not determine the ratio","L’H: write this above the equality and the form below"],["limits","derivatives"],["critical"],5);
  topic("sigma","4 · Accumulation","Sigma notation and finite sums","Read the index, first value, upper bound and summand before expanding.","Run through the integer indices inclusively. Separate sums term by term and multiply constants by the number of terms. For a shifted lower bound, subtract the omitted prefix.",
    "Σ(k=1…n) k = n(n+1)/2 ··· Σ(k=1…n) k² = n(n+1)(2n+1)/6","The index k is local to the sum.","For integer bounds a ≤ b there are b−a+1 terms.",
    ["Expand a finite sum","Write repeated terms in sigma notation","Handle shifted bounds"],["Dropping the first term","Counting a constant only once"],["Summand: expression added at each index","Index: integer that changes each step"],["functions"],["integration"],6);
  topic("ftc","4 · Accumulation","Fundamental Theorem of Calculus","Part 1 evaluates a definite integral. Part 2 differentiates an accumulation function.","For Part 1, find an antiderivative and subtract the lower endpoint value from the upper one. For Part 2, evaluate the integrand at each moving endpoint and multiply by that endpoint’s derivative. Subtract the lower contribution.",
    "∫[a,b] f(t) dt = F(b) − F(a) for F′ = f.   d/dx ∫[a,g(x)] f(t) dt = f(g(x))g′(x)","t is the integration variable and x controls the bound.","Use continuous integrands on the relevant interval. Part numbers follow your course outline.",
    ["Evaluate definite integrals","Differentiate moving bounds","Track the lower endpoint sign"],["Forgetting the chain factor","Using x inside a t integral unintentionally"],["Accumulation: signed integral from a reference point","Dummy variable: a symbol bound by the integral"],["integration","derivatives"],["integral-apps"],22);
  const forms=["A","B","C"], sets=[[],[],[]];
  const notation="Write each limit with its approach point. Place L’H over each equality where you apply the rule and the indeterminate form under it.";
  const integral="Include the differential on every integral. Use + C for indefinite integrals. If you change variables, change the bounds or substitute back before evaluating.";
  const derivative="Show the derivative notation, identify each rule and keep the inner derivative factors.";
  function group(hub,type,hint,setup,rows){
    rows.forEach(([prompt,solution,value,graph],i)=>{
      const n=sets[i].length+1, form=forms[i], title="Final "+form+" · "+n+" — "+type;
      const rule=hub==="lhopital"?notation:["integration","ftc","integral-apps"].includes(hub)?integral:hub==="derivatives"?derivative:"Show the reasoning behind each result. Use exact values and label intervals and endpoints.";
      const auto=Number.isFinite(value);
      const p={id:"cf-"+form+"-"+n,subject,hub,topic:hubs.find(h=>h.id===hub).title,subtopic:type,objective:type,type,
        title,prompt,solution,graph,calcForm:form,source:source+" · Original simulation "+form,sourceGroup:source,
        keywords:"calculus final exam "+form+" "+(hub==="lhopital"?"lhopital l'hopital L’Hôpital limits":"")+(hub==="ftc"?" FTC fundamental theorem":""),
        difficulty:[1,2,6,15].includes(n)?"Foundation":[4,12,14,19,23,24,25].includes(n)?"Integration":"Core",
        minutes:[1,2,6,15].includes(n)?3:[4,12,14,19,23,24,25].includes(n)?6:[3,8,9,11].includes(n)?4:5,
        kind:auto?"number":"rubric",value,units:"",relTol:0,absTol:1e-7,
        clarify:rule+(auto?" Enter the numerical result separately.":" Give the complete expression or all requested parts."),
        hint,setup,calculate:setup+" "+rule+" "+(hub==="integration"?"Differentiate your candidate to check it.":"Check the domain and signs before simplifying."),
        rubric:[rule,"Compare all parts with the worked solution when you choose to reveal it. Equivalent exact forms are acceptable."]};
      sets[i].push(p);
    });
  }
  group("functions","Standard angles and inverse trig","Locate each angle by quadrant. Inverse functions use principal values.","Use the unit circle. Arcsin takes values in [−π/2,π/2], arccos in [0,π] and arctan in (−π/2,π/2).",[
    ["Evaluate exactly in radians. Give sin(7π/6), cos(3π/4), tan(0) and arcsin(−√3/2).","The reference angles are π/6 and π/4. The signs in quadrants III and II give −1/2 and −√2/2. At zero, tan(0)=0. The principal angle with sine −√3/2 is −π/3."],
    ["Evaluate cos(5π/3), tan(3π/4), sin(π/2) and arccos(−√2/2) exactly.","Quadrant IV gives cos(5π/3)=1/2. In quadrant II, tan(3π/4)=−1. At π/2 the sine is 1. The angle in [0,π] with cosine −√2/2 is 3π/4."],
    ["Convert 315° to radians. Evaluate its sine and cosine, then find arctan(−√3) in radians.","315π/180=7π/4. The reference angle is π/4 in quadrant IV, giving −√2/2 and √2/2. The principal arctangent is −π/3."]
  ]);
  group("functions","Exponential and logarithmic equations","Establish the domain before solving.","Combine logarithms of positive arguments or express exponentials in a common base. Check the candidate in the original equation.",[
    ["Solve ln(x−1)+ln(x+1)=ln(8) over the reals.","Both arguments must be positive, so x>1. Then (x−1)(x+1)=8 gives x²=9. Only x=3 is admissible.",3],
    ["Solve 4^(x+1)=8^(2x−1).","Write both sides as powers of 2. Equality requires 2x+2=6x−3, hence x=5/4.",1.25],
    ["Solve ln(2x+3)−ln(x−1)=ln(7).","Require x>1. Then (2x+3)/(x−1)=7, giving 2x+3=7x−7. Thus x=2, which satisfies the domain.",2]
  ]);
  group("continuity","Limits and differentiability from a graph","Follow each branch toward the marked input. A filled point specifies the function value.","Compare both one-sided limits with f(a). For differentiability, also compare the left and right slopes. Consider only interior points.",[
    ["At x=0 report both one-sided limits, the two-sided limit and f(0). Is f continuous there? List every interior x where f is not differentiable.","Both branches approach 2, so lim(x→0⁻) f(x)=lim(x→0⁺) f(x)=lim(x→0) f(x)=2. The filled dot gives f(0)=−1. Continuity fails at 0. The corner at 2 also prevents differentiability. The list is 0, 2.",null,0],
    ["At x=−1 give both one-sided limits, the two-sided limit and f(−1). Classify the discontinuity and list all interior nondifferentiable inputs.","lim(x→−1⁻) f(x)=1 and lim(x→−1⁺) f(x)=−2. The limits disagree, so the two-sided limit does not exist. f(−1)=1. There is a jump at −1 and a corner at 1, so f is not differentiable at −1 and 1.",null,1],
    ["Find lim(x→1) f(x) and f(1). Give the value that restores continuity at 1. Where in the interior is the original f not differentiable?","Both sides approach −1, so lim(x→1) f(x)=−1. The filled point gives f(1)=2. Redefine f(1)=−1. The original graph has a corner at −2 and a removable discontinuity at 1, so both inputs fail differentiability.",null,2]
  ]);
  group("critical","Reading the graph of f′","The height is the derivative. The slope tells you how the derivative changes.","On (−4,4), mark zeros and sign changes of f′. Separately mark where f′ changes from rising to falling or vice versa.",[
    ["From f′, list interior critical numbers of f, intervals of increase and decrease, local extrema by x, concavity and inflection x-values.","f′ vanishes at −3, −1, 1, 3. f increases on (−3,−1) and (1,3), decreases on (−4,−3), (−1,1), (3,4). Minima at −3,1 and maxima at −1,3 follow from sign changes. f′ rises on (−4,−2),(0,2) so f is concave up there. It is concave down on (−2,0),(2,4). Inflections at −2,0,2.",null,3],
    ["Use f′ to classify all interior critical numbers of f. Give increasing and decreasing intervals, concavity and inflection x-values.","f′=0 at −2 and 2. It touches zero at −2 without changing sign, so no extremum there. f increases on (−4,2) and decreases on (2,4), with a maximum at 2. Falling f′ gives concave down on (−4,−2),(0,4). Rising f′ gives concave up on (−2,0). Inflections at −2,0.",null,4],
    ["Read f′. Identify critical numbers, increasing and decreasing intervals, local maxima and minima, concavity and inflection x-values of f.","Zeros occur at −2 and 2. f decreases on (−4,−2),(2,4) and increases on (−2,2), giving a minimum at −2 and maximum at 2. Rising f′ gives concave up on (−4,0), falling f′ gives concave down on (0,4). Inflection at 0.",null,5]
  ]);
  group("lhopital","L’Hôpital’s rule at a finite point","Check the limiting numerator and denominator separately.","Differentiate the top and bottom separately only after confirming the form.",[
    ["Evaluate lim(x→0) sin(5x)/(3x) using L’Hôpital’s rule.","lim(x→0) sin(5x)/(3x) [LH0] lim(x→0) 5cos(5x)/3 = 5/3.",5/3],
    ["Evaluate lim(x→1) ln(x)/(x²−1) using L’Hôpital’s rule.","lim(x→1) ln(x)/(x²−1) [LH0] lim(x→1) (1/x)/(2x) = 1/2.",.5],
    ["Evaluate lim(x→0) (e^(4x)−1)/sin(2x) using L’Hôpital’s rule.","lim(x→0) (e^(4x)−1)/sin(2x) [LH0] lim(x→0) 4e^(4x)/(2cos(2x)) = 2.",2]
  ]);
  group("sigma","Sigma notation and finite sums","Find the first and last terms and count them inclusively.","Expand or use linearity. For a shifted starting index subtract the omitted terms.",[
    ["Evaluate Σ(k=3…8) (2k−1). Show the expansion or a finite-sum identity.","The indices 3 through 8 give six terms. 5+7+9+11+13+15=60.",60],
    ["Write 4+9+16+⋯+100 in sigma notation and evaluate.","The squares run from 2² through 10². Σ(k=2…10) k² = 10·11·21/6 − 1 = 384."],
    ["Evaluate Σ(j=0…5) (3j²−2j+1).","There are six constant terms. The sum equals 3(55)−2(15)+6=141.",141]
  ]);
  group("derivatives","Tangent line equation","Find the height and the slope separately.","Use y−f(a)=f′(a)(x−a). Compute f′ before substituting.",[
    ["Write the tangent line to f(x)=x²ln x at x=1.","f(1)=0. By the product rule f′(x)=2x ln x+x, so f′(1)=1. Thus y−0=1(x−1), or y=x−1."],
    ["Find the tangent line to y=e^(2x)cos x at x=0.","f(0)=1 and f′(x)=e^(2x)(2cos x−sin x). Therefore f′(0)=2, giving y=1+2x."],
    ["Find the tangent line to f(x)=√(3x+1) at x=1.","f(1)=2. f′(x)=3/(2√(3x+1)), so f′(1)=3/4. The tangent line is y−2=(3/4)(x−1)."]
  ]);
  const diff=(name,hint,setup,rows)=>group("derivatives",name,hint,setup,rows);
  diff("Product rule","Keep one factor unchanged in each term.","For f=uv, write f′=u′v+uv′ and differentiate each factor.",[
    ["Differentiate f(x)=(x³−2x)sin x.","The factors have derivatives 3x²−2 and cos x. Thus f′(x)=(3x²−2)sin x+(x³−2x)cos x."],
    ["Find f′(1) if f(x)=(x²+3)e^(x−1).","f′(x)=2xe^(x−1)+(x²+3)e^(x−1). At 1 this gives 2+4=6.",6],
    ["Differentiate f(x)=√x ln x for x>0.","Use (√x)′=1/(2√x). Then f′(x)=ln x/(2√x)+√x/x=(ln x+2)/(2√x)."]
  ]);
  diff("Quotient rule","Keep the order of the subtraction fixed.","For f=u/v use f′=(u′v−uv′)/v².",[
    ["Find f′(1) for f(x)=(x²+1)/(x+2).","f′(x)=[2x(x+2)−(x²+1)]/(x+2)². At 1 the result is (6−2)/9=4/9.",4/9],
    ["Differentiate f(x)=cos x/(1+x²).","Use u′=−sin x and v′=2x. Thus f′(x)=[−(1+x²)sin x−2x cos x]/(1+x²)²."],
    ["Find f′(0) for f(x)=e^(3x)/(2−x).","f′(x)=[3e^(3x)(2−x)+e^(3x)]/(2−x)². At 0, f′(0)=7/4.",7/4]
  ]);
  diff("Nested chain rule","Identify the outermost operation first.","Work inward one layer at a time. Multiply the derivatives of the layers.",[
    ["Differentiate y=(1+sin(x²))⁵.","Use u=1+sin(x²), so du/dx=2x cos(x²). Then dy/dx=10x(1+sin(x²))⁴cos(x²)."],
    ["Differentiate y=√(1+e^(2x)).","Let u=1+e^(2x). Then dy/dx=(1/2)u^(−1/2)·2e^(2x)=e^(2x)/√(1+e^(2x))."],
    ["Differentiate y=cos³(2x−1).","Apply the cube, cosine and linear derivatives in order. dy/dx=3cos²(2x−1)·(−sin(2x−1))·2=−6cos²(2x−1)sin(2x−1)."]
  ]);
  diff("Exponential derivatives","Distinguish a constant base from a constant exponent.","For a positive constant a, differentiate a^u using ln(a) and u′.",[
    ["Differentiate y=3^(x²−x).","Set u=x²−x. Then u′=2x−1 and dy/dx=3^(x²−x)ln(3)(2x−1)."],
    ["Differentiate f(x)=x·2^(sin x).","The product gives f′(x)=2^(sin x)+x·2^(sin x)ln(2)cos x."],
    ["Find f′(0) for f(x)=e^(sin(4x)).","f′(x)=4cos(4x)e^(sin(4x)). At zero this is 4·1·1=4.",4]
  ]);
  diff("Logarithmic derivatives","A quotient or product inside a log can often be separated.","Use d(ln u)/dx=u′/u and the change-of-base formula for other bases.",[
    ["Find f′(1) for f(x)=ln((x²+1)/√x), x>0.","Write f=ln(x²+1)−(1/2)ln x. Then f′(x)=2x/(x²+1)−1/(2x), giving f′(1)=1/2.",.5],
    ["Differentiate y=log₅(1+x⁴).","Change base to ln(1+x⁴)/ln 5. The chain rule gives dy/dx=4x³/[(1+x⁴)ln 5]."],
    ["Differentiate f(x)=ln(ln(3x)) for x>1/3.","The outer layer contributes 1/ln(3x) and the inner contributes 3/(3x). Thus f′(x)=1/[x ln(3x)]."]
  ]);
  diff("Trigonometric derivatives","Track negative signs and angle multipliers.","Differentiate the trig functions with respect to the angle, then multiply by the derivative of the angle.",[
    ["Differentiate y=sec(3x)+cot(2x).","Using the secant and cotangent rules, dy/dx=3sec(3x)tan(3x)−2csc²(2x)."],
    ["Find f′(π/4) for f(x)=tan x−cos(2x).","f′(x)=sec²x+2sin(2x). At π/4 the terms are 2 and 2. Hence f′(π/4)=4.",4],
    ["Differentiate y=csc(x²)−sin(5x).","The inner derivatives are 2x and 5. Hence dy/dx=−2x csc(x²)cot(x²)−5cos(5x)."]
  ]);
  diff("Inverse trigonometric derivatives","Distinguish inverse trig notation from reciprocals.","Identify whether the denominator uses 1+u² or √(1−u²). Track the sign and u′.",[
    ["Find f′(0) for f(x)=arcsin(2x)+arctan(3x).","f′(x)=2/√(1−4x²)+3/(1+9x²). Thus f′(0)=5.",5],
    ["Differentiate f(x)=arccos(x³) for |x|<1.","The arccos rule carries a minus sign. With u=x³, f′(x)=−3x²/√(1−x⁶)."],
    ["Differentiate y=x arctan(x²).","Apply the product rule and differentiate the inner square. dy/dx=arctan(x²)+2x²/(1+x⁴)."]
  ]);
  const basic=(name,hint,setup,rows)=>group("integration",name,hint,setup,rows);
  basic("Basic integrals · powers and reciprocals","Rewrite roots and reciprocal powers using exponents.","Integrate term by term. Treat the exponent −1 separately.",[
    ["Find ∫(6x²−4/x+3) dx for x≠0.","The power rule gives 6x³/3 and the reciprocal term gives −4ln|x|. The result on either interval is 2x³−4ln|x|+3x+C."],
    ["Evaluate ∫(3√x−2/x²) dx for x>0.","Rewrite as ∫(3x^(1/2)−2x^(−2)) dx. Increase each exponent by one and divide by the new exponent to obtain 2x^(3/2)+2/x+C."],
    ["Find ∫(5x⁴+2/√x−1/x) dx for x>0.","Use powers 4 and −1/2 for the first two terms and the log rule for the last. The result is x⁵+4√x−ln x+C."]
  ]);
  basic("Basic integrals · trig and exponentials","Recall which derivatives produce the given terms.","Reverse the derivative rules and account for constant inner slopes.",[
    ["Find ∫(4e^(2x)+3cos x−sec²x) dx.","Divide the exponential coefficient by 2. The cosine and secant-square terms integrate to sine and tangent, giving 2e^(2x)+3sin x−tan x+C."],
    ["Find ∫(2^x−4sin x+sec x tan x) dx.","Since (2^x)′=2^x ln 2, divide by ln 2. Differentiate cosine and secant to check the other signs. The result is 2^x/ln 2+4cos x+sec x+C."],
    ["Find ∫(3e^(−x)+2csc²x−cos(3x)) dx.","The inner slopes are −1 and 3. Since (cot x)′=−csc²x, the result is −3e^(−x)−2cot x−sin(3x)/3+C."]
  ]);
  basic("Basic integrals · inverse trig patterns","Look for a sum of squares or a square root of a difference.","Rescale the variable to match the derivative of arctan or arcsin.",[
    ["Evaluate ∫ 1/(4+x²) dx.","Let u=x/2, dx=2 du. Then (1/2)∫ 1/(1+u²) du=(1/2)arctan(x/2)+C."],
    ["Evaluate ∫ 1/√(9−x²) dx for |x|<3.","Set u=x/3, dx=3 du. The denominator becomes 3√(1−u²), so ∫ 1/√(1−u²) du=arcsin(x/3)+C."],
    ["Find ∫ 6/(1+9x²) dx.","Set u=3x, du=3 dx. Then 2∫ 1/(1+u²) du=2arctan(3x)+C."]
  ]);
  basic("Indefinite integral by substitution","Look for an inner function whose derivative is also present.","Define u and du. Rewrite the entire integral in u before integrating.",[
    ["Find ∫ x³√(x⁴+5) dx.","Let u=x⁴+5, du=4x³ dx. Then (1/4)∫ u^(1/2) du=u^(3/2)/6+C=(x⁴+5)^(3/2)/6+C."],
    ["Find ∫ cos x/(2+sin x) dx.","Let u=2+sin x, du=cos x dx. Then ∫ 1/u du=ln|u|+C. Since u≥1, the result is ln(2+sin x)+C."],
    ["Find ∫ (ln x)³/x dx for x>0.","Let u=ln x, du=dx/x. Then ∫ u³ du=u⁴/4+C=(ln x)⁴/4+C."]
  ]);
  basic("Definite integral by substitution","Change both endpoints when switching variables.","Compute u at the old lower and upper bounds. Retain any constant factor from du.",[
    ["Evaluate ∫[0,1] 2x(x²+1)³ dx.","Let u=x²+1, du=2x dx. The limits become 1 and 2. Then ∫[1,2] u³ du=[u⁴/4]₁²=15/4.",15/4],
    ["Evaluate ∫[0,π/2] sin x cos³x dx.","Let u=cos x, du=−sin x dx. The bounds become 1 and 0. Thus −∫[1,0] u³ du=∫[0,1] u³ du=1/4.",.25],
    ["Evaluate ∫[1,e²] (ln x)²/x dx.","Let u=ln x, du=dx/x. The bounds become 0 and 2. Then ∫[0,2] u² du=[u³/3]₀²=8/3.",8/3]
  ]);
  group("ftc","FTC Part 1 · endpoint evaluation","Check whether the answer is signed accumulation or geometric area.","Find F with F′ equal to the integrand. Evaluate F(upper)−F(lower).",[
    ["Evaluate ∫[−1,2] (3x²−4x+1) dx.","An antiderivative is F(x)=x³−2x²+x. Then F(2)−F(−1)=2−(−4)=6.",6],
    ["Evaluate ∫[0,π/2] (3sin x+2cos x) dx.","F(x)=−3cos x+2sin x. Hence F(π/2)−F(0)=2−(−3)=5.",5],
    ["Evaluate ∫[4,1] (√x+1) dx.","F(x)=(2/3)x^(3/2)+x. The stated orientation gives F(1)−F(4)=5/3−28/3=−23/3.",-23/3]
  ]);
  group("ftc","FTC Part 1 · exact integrals","Recognize the standard derivative pattern.","Evaluate the antiderivative at both endpoints. Keep standard angles exact.",[
    ["Evaluate ∫[0,1] 1/(1+x²) dx exactly.","An antiderivative is arctan x. Thus arctan(1)−arctan(0)=π/4."],
    ["Evaluate ∫[1,e³] (2/x) dx.","F(x)=2ln x on the interval. Thus 2ln(e³)−2ln(1)=6.",6],
    ["Evaluate ∫[0,1/2] 1/√(1−x²) dx exactly.","An antiderivative is arcsin x. Subtracting the endpoint values gives arcsin(1/2)−arcsin(0)=π/6."]
  ]);
  group("ftc","FTC Part 2 · moving endpoint","Identify the dummy variable and the moving endpoint.","Evaluate the integrand at the moving bound, multiply by its derivative and account for orientation.",[
    ["Find F′(x) if F(x)=∫[1,x²] cos(t³) dt.","Set g(x)=x². Then F′(x)=cos((x²)³)·2x=2x cos(x⁶)."],
    ["Find F′(x) if F(x)=∫[sin x,2] √(1+t⁴) dt.","Reverse the bounds to put sin x on top. Then F′(x)=−√(1+sin⁴x)cos x."],
    ["Find F′(1) if F(x)=∫[0,ln x] e^(t²) dt.","F′(x)=e^((ln x)²)/x by the chain rule. Then F′(1)=e⁰/1=1.",1]
  ]);
  group("ftc","FTC Part 2 · two variable bounds","Each moving endpoint contributes a term.","Split at a fixed value into two integrals. Pay attention to the sign on the lower bound.",[
    ["Find F′(1) for F(x)=∫[x,x³] (1+t²) dt.","F′(x)=3x²(1+x⁶)−(1+x²). At 1 the two terms give 6−2=4.",4],
    ["Differentiate F(x)=∫[x²,2x] sin(t²) dt.","At the upper limit the contribution is 2sin(4x²). At the lower limit subtract 2x sin(x⁴). Thus F′(x)=2sin(4x²)−2x sin(x⁴)."],
    ["Find F′(0) for F(x)=∫[cos x,e^x] (t³+2) dt.","F′(x)=e^x(e^(3x)+2)+sin x(cos³x+2). At zero this is 1·3+0=3.",3]
  ]);
  group("integral-apps","Area between curves","Find every intersection and check which curve is on top between crossings.","Split wherever the upper function changes. Integrate upper minus lower on each interval.",[
    ["Compute the area enclosed by y=2x and y=x².","Solve 2x=x² for x=0,2. At x=1 the line is higher. Area=∫[0,2] (2x−x²) dx=[x²−x³/3]₀²=4/3.",4/3],
    ["Find the total area between y=x and y=x³ from x=−1 to x=1.","Intersections occur at −1,0,1. The cubic is higher on the left, the line on the right. Symmetry gives 2∫[0,1] (x−x³) dx=2(1/2−1/4)=1/2.",.5],
    ["Compute the area enclosed by y=4−x² and y=x+2.","Solve x²+x−2=0 to obtain −2 and 1. The parabola is higher between them. Area=∫[−2,1] (2−x−x²) dx=[2x−x²/2−x³/3] from −2 to 1 = 7/6+10/3=9/2.",4.5]
  ]);
  group("lhopital","Repeated L’Hôpital applications","One application may leave another indeterminate form.","Recheck the form before every differentiation. Label each qualifying equality independently.",[
    ["Use L’Hôpital’s rule to evaluate lim(x→0) (1−cos(3x))/x².","lim(x→0) (1−cos(3x))/x² [LH0] lim(x→0) 3sin(3x)/(2x) [LH0] lim(x→0) 9cos(3x)/2 = 9/2.",4.5],
    ["Evaluate lim(x→∞) x²/e^x using L’Hôpital’s rule.","lim(x→∞) x²/e^x [LHI] lim(x→∞) 2x/e^x [LHI] lim(x→∞) 2/e^x = 0.",0],
    ["Use L’Hôpital’s rule to evaluate lim(x→0) (e^(2x)−1−2x)/x².","lim(x→0) (e^(2x)−1−2x)/x² [LH0] lim(x→0) (2e^(2x)−2)/(2x) [LH0] lim(x→0) 4e^(2x)/2 = 2.",2]
  ]);
  bank.push(...sets.flat());
  // Each path lists successive vertices. Open dots replace the line at holes.
  const graphs=[
    {paths:[[[-4,-2],[0,2],[2,0],[4,2]]],holes:[[0,2]],dots:[[0,-1]]},
    {paths:[[[-4,-2],[-1,1]],[[-1,-2],[1,2],[4,-1]]],holes:[[-1,-2]],dots:[[-1,1]]},
    {paths:[[[-4,0],[-2,2],[1,-1],[4,-4]]],holes:[[1,-1]],dots:[[1,2]]},
    {paths:[[[-4,-2],[-2,2],[0,-2],[2,2],[4,-2]]]},
    {paths:[[[-4,2],[-2,0],[0,2],[4,-2]]]},
    {paths:[[[-4,-2],[0,2],[4,-2]]]}
  ];
  function visual(p){
    if(p.graph==null)return "";
    const {paths,holes=[],dots=[]}=graphs[p.graph],name=p.graph<3?"f":"f′";
    const x=a=>225+48*a,y=b=>164-32*b;
    const dot=([a,b],fill)=>'<circle cx="'+x(a)+'" cy="'+y(b)+'" r="6" stroke="var(--accent)" stroke-width="3" fill="'+fill+'"/>';
    let grid="";
    for(let k=-4;k<=4;k++){
      grid+='<path d="M'+x(k)+' 24V304 M18 '+y(k)+'H432" stroke="'+(k?'var(--line)':'currentColor')+'"/>';
      if(k)grid+='<text x="'+x(k)+'" y="182">'+k+'</text><text x="210" y="'+(y(k)+5)+'">'+k+'</text>';
    }
    return '<figure style="margin:1rem 0"><figcaption><b>Graph of '+name+'(x)</b></figcaption><svg role="img" aria-label="Graph of '+name+' against x. Coordinates follow below." viewBox="0 0 450 320" style="display:block;width:100%;max-width:540px;background:var(--surface);font:14px system-ui;text-anchor:middle;fill:currentColor">'+grid+
      '<text x="440" y="157">x</text><text x="226" y="16">'+name+'</text>'+
      paths.map(line=>'<polyline fill="none" stroke="var(--accent)" stroke-width="4" points="'+line.map(([a,b])=>x(a)+','+y(b)).join(' ')+'"/>').join("")+
      holes.map(v=>dot(v,"var(--surface)")).join("")+dots.map(v=>dot(v,"var(--accent)")).join("")+'</svg><details><summary>Graph coordinates</summary><p>Connect each list with straight segments. '+paths.map(line=>line.map(v=>'('+v+')').join(' → ')).join('. Separate path starting at ')+'. '+holes.map(v=>'Open circle at ('+v+'). ').join("")+dots.map(v=>'Filled point at ('+v+').').join("")+'</p></details></figure>';
  }
  function panel(course){
    if(course!==subject && course!=="All")return "";
    return '<details class="paper-picker panel" '+(course===subject?'open':'')+'><summary>Calculus I · Three practice finals</summary><p>25 written problems per form · 120 minutes · 16 derivative and integral computations. Original simulations based on your outline.</p>'+
      '<form class="actions" onsubmit="event.preventDefault();CalculusFinals.run(this)"><label>Paper<select name="formId"><option value="0">Final A</option><option value="1">Final B</option><option value="2">Final C</option></select></label><label>Session<select name="pace"><option value="guided">Guided practice</option><option value="timed">Timed · 2 hours</option></select></label><button class="primary">Start paper</button><button type="button" onclick="browseFinals()">Browse all 75</button></form>'+
      '<p class="small">Timed papers lock submitted responses and hide hints and formulas. Show your work in the text box or on paper. Derivative and integral answers are checked automatically, including equivalent expressions. Self-assess multipart graph and explanation questions.</p>'+
      '<details><summary>Scope and notation</summary><p>Review standard angles, inverse trig, exponential and log equations, tangent lines, graph analysis, L’Hôpital, derivative rules, finite sums, basic integrals, substitution, both FTC parts and area between curves. Other course topics stay in the regular library.</p><p>Use radians and exact values. The angle list was incomplete and the Lab 10 table was unavailable. These forms use common unit-circle values and standard introductory antiderivatives.</p><p>'+notation+' '+integral+' Use full derivative notation. Bounds in ∫[a,b] run from a to b.</p></details></details>';
  }
  // Typeset only the fixed, authored question bank. User work is escaped in app.js.
  function math(text){
    return text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/∫\[([^,]+),([^\]]+)\]/g,'<math><msubsup><mo>∫</mo><mtext>$1</mtext><mtext>$2</mtext></msubsup></math>')
      .replace(/Σ\(([^…]+)…([^)]*)\)/g,'<math displaystyle="true"><munderover><mo>∑</mo><mtext>$1</mtext><mtext>$2</mtext></munderover></math>')
      .replace(/lim\(([^)]+)\)/g,'<math displaystyle="true"><munder><mo>lim</mo><mtext>$1</mtext></munder></math>');
  }
  function solution(p){
    return math(p.solution).replace(/\[LH(0|I)\]/g,(_,k)=>'<span style="display:inline-grid;vertical-align:middle;text-align:center;line-height:1.15" aria-label="L’Hôpital, '+(k==="0"?"zero over zero":"infinity over infinity")+'"><small>L’H</small><b>=</b><small>'+(k==="0"?"0/0":"∞/∞")+'</small></span>');
  }
  function run(form){
    const timed=form.elements.pace.value==="timed";
    window.start(sets[Number(form.elements.formId.value)].map(p=>p.id),timed?"Practice exam":"Guided practice",timed?120:0);
  }
  return {panel,visual,solution,math,run,source};
})();
