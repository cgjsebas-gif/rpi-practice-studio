(()=>{
 const {add}=RoundSeven;
 const display=v=>"$"+String(v).replace(/\^\(([^()]+)\)/g,"^{$1}").replaceAll("*","·").replaceAll("pi","π").replace(/sqrt\((\d+)\)/g,"\\sqrt{$1}").replace(/\b(ln|exp|cos|sin|tan)\b/g,"\\$1")+"$";
 function Q(title,prompt,hint,a,x,why,b,y,how,trap){
   const checkpoints=[[a,x,why],[b,y,how]].map(([ask,key,reason])=>({ask,tool:"math",mathKey:String(key),reason:reason+" This gives "+display(key)+"."}));
   add(h,title,prompt,hint,checkpoints.map(s=>s.reason),trap,{kind:"calculusSteps",tool:"math",type:"Multi-step calculus",checkpoints});
 }
 let h;
 for(let k=2;k<=12;k++){
   const q=k*k,b=k+1,d=2*k,m=d+1;
   h="functions";
   Q("Inverse calibration",`For $f(x)=(${k}x+1)/(x−2)$ invert the calibration at output ${m}.`,"Clear the denominator first.",
     "Which output is impossible?",k,"The equation y(x−2)=kx+1 cannot hold for y="+k+" because −"+d+" is not one.",
     "Which input gives the requested output?",(2*m+1)+"/"+(m-k),"Collect x terms to get x=(2y+1)/(y−"+k+").","Exclude x=2 from the original domain.");
   Q("Exponential clock",`A culture starts at ${k} mg and triples every ${b} hours under exponential growth.`,"Count complete tripling periods.",
     "Find the continuous rate per hour.","ln(3)/"+b,"Set exp(rate × "+b+") equal to 3 and take logs.",
     "Find its mass after "+2*b+" hours in mg.",9*k,"Two periods multiply the initial amount by nine.","The rate is logarithmic.");
   Q("Two log bases",`Solve $log_2(x)+log_4(x)=${3*k}$ for x.`,"Express both terms in base two.",
     "Find log base 2 of x.",d,"The second log is half the first. Divide the total by 3/2.",
     "Find x.",4**k,"Raise two to the first result.","Changing the base also changes the coefficient.");
   Q("Shifted radical",`Let $f(x)=√(${k}x−1)+${b}$.`,"Start with the radicand.",
     "Find the least admissible x.","1/"+k,"Set the radicand to zero.",
     "Find the input producing output "+m+".",(q+1)+"/"+k,"Subtract the vertical shift, square, add one and divide by "+k+".","Isolate the root before squaring.");
   Q("Logistic threshold",`A sensor follows $S(t)=${10*k}/(1+${k}e^{−t})$ for t≥0.`,"Divide the numerator by the target reading.",
     "Find the limiting reading.",10*k,"The exponential vanishes at infinity.",
     "When does the sensor reach 80% of the limit?","ln("+4*k+")","The denominator must equal 5/4. Isolate exp(−t)=1/"+4*k+" and take logs.","Use the limit as the percentage base.");
   Q("Inverse angle",`An acute angle θ satisfies $tan θ=${k}/3$.`,"Construct a right triangle.",
     "Find cos θ.","3/sqrt("+(q+9)+")","The adjacent leg is 3 and the hypotenuse is √"+(q+9)+".",
     "Find sin(2θ).",6*k+"/"+(q+9),"Use twice the product of the leg ratios.","The angle is in quadrant one.");
   h="limits";
   Q("Removable discontinuity",`Analyze $(x^2−${q})/(x−${k})$ as x tends to ${k}.`,"Factor a difference of squares.",
     "Enter the simplified expression in x away from the hole.","x+"+k,"Cancel the factor x−"+k+" only off the hole.",
     "Find the limit.",d,"Substitute into the remaining linear factor.","The original quotient has no value there.");
   Q("Scaling at infinity",`As x→∞ consider $√(x^2+${k}x)−x$.`,"Rationalize and divide by x.",
     "What is the numerator after rationalizing and dividing both parts by x?",k,"The square terms cancel, leaving "+k+"x before division.",
     "Find the limit.",k+"/2","The denominator becomes √(1+"+k+"/x)+1 and tends to two.","Use x positive on this tail.");
   Q("Trigonometric squeeze",`Evaluate $sin^2(${k}x)/(1−cos x)$ as x→0.`,"Normalize each part by x².",
     "Find the limit of the numerator divided by x².",q,"The standard sine limit supplies a factor "+k+" before squaring.",
     "Find the original limit.",2*q,"The denominator divided by x² tends to 1/2 by the half-angle identity.","Square the inner scale.");
   Q("Asymptote correction",`Let $f(x)=(${k}x^2+5x+1)/(x+2)$. Analyze x→∞.`,"Use polynomial division.",
     "Find the asymptotic slope.",k,"The leading terms give "+k+"x.",
     "Find the limit of f(x) minus that slope times x.",5-d,"Subtract the leading product. The remaining numerator is ("+(5-d)+")x+1 over x+2.","The lower term in the divisor affects the intercept.");
   Q("Bounded modulation",`For nonzero x take $g(x)=${k}x^2 sin(1/x)$.`,"Use the absolute sine bound.",
     "Find the sharp uniform coefficient C in |g(x)|≤Cx².",k,"Sine attains both extremes at reciprocal arguments.",
     "Find the limit of g(x)/x as x approaches zero.",0,"Its absolute value is bounded by "+k+" times the magnitude of x.","The oscillating factor alone has no limit.");
   Q("Reciprocal gap",`Find the limit as x→0 of $(1/(${k}+x)−1/${k})/x$.`,"Use a common denominator.",
     "After combining the two inner fractions over "+k+"("+k+"+x), give their numerator.","-x","The constant terms cancel in "+k+"−("+k+"+x).",
     "Find the quotient limit.","-1/"+q,"Cancel x and take the reciprocal of the remaining product with its negative sign.","Keep the original subtraction order.");
   h="continuity";
   Q("Smooth junction",`Join $x^2+${k}$ on x≤${k} to $mx+c$ on the right, differentiably.`,"Match derivatives and values.",
     "Find m.",d,"The left derivative is twice the junction coordinate.",
     "Find c.",k-q,"Subtract m times the junction coordinate from the left value "+(q+k)+".","Equal values alone do not remove a corner.");
   Q("Filled sinc",`Extend $f(x)=sin(${k}x)/x$ continuously through zero.`,"Use the standard sine limit.",
     "Find f(0).",k,"Multiply and divide by the inner scale.",
     "Find the derivative of the extension at zero.",0,"The sine expansion gives a constant plus terms of order x², so the difference quotient tends to zero.","Even symmetry alone does not guarantee differentiability.");
   Q("Two seams",`Use ${k} for x<0, ax+b for 0≤x≤2 and $x^2+${d}$ for x>2. Require continuity.`,"Start at zero.",
     "Find b.",k,"At zero the middle expression reduces to b.",
     "Find a.",(k+4)+"/2","Set 2a+b equal to "+(4+d)+" and solve.","Both seams constrain the same line.");
   Q("Cancel a jump",`For x≠${k} define f as $(x−${k})/abs(x−${k})+a$ left of ${k} and just the sign quotient on the right.`,"Identify the two signs.",
     "Find the right limit.",1,"Positive displacements equal their absolute values.",
     "Choose a so a continuous extension exists.",2,"The left limit is −1+a. Set it to one.","The added constant applies only on the left.");
   Q("Tangent patch",`Join $e^{${k}x}$ for x≤0 to $1+ax+bx^2$ for x>0 with matching first and second derivatives.`,"Compare derivatives at zero.",
     "Find a.",k,"The exponential derivative at zero equals its rate.",
     "Find b.",q+"/2","Match the second derivatives 2b and "+q+".","Do not forget the quadratic coefficient doubles.");
   Q("A missing constant",`Require $(x^2+${k}x+c)/(x−1)$ to have a removable defect at one.`,"Force a numerator zero.",
     "Find c.",-b,"The numerator at one is "+b+"+c.",
     "Find the continuous fill value.",k+2,"Factor the numerator as (x−1)(x+"+b+") and evaluate the second factor.","A zero numerator must cancel the full pole.");
   h="derivatives";
   Q("Damped signal",`For $y=x^2 e^{−${k}x}$ analyze its positive stationary point.`,"Keep the exponential factored.",
     "Enter dy/dx in x.","x*(2-"+k+"*x)*exp(-"+k+"*x)","Use product and chain rules.",
     "Find the positive stationary x.","2/"+k,"The exponential never vanishes. Solve the linear factor away from zero.","Exclude the origin.");
   Q("Moving tangent",`Find the tangent to $y=ln(1+${k}x^2)$ at x=1.`,"Differentiate the inside.",
     "Find the slope.",d+"/"+b,"Divide the derivative of the argument by its value.",
     "Find the y-intercept.","ln("+b+")-"+d+"/"+b,"Subtract slope times one from the function value.","Use the tangent line, not the curve at zero.");
   Q("Oscillating quotient",`For $y=sin(${k}x)/(1+x^2)$ compute derivatives at zero.`,"Multiply through by the denominator.",
     "Find y′(0).",k,"Differentiating the product at zero leaves y′(0) equal to the sine slope.",
     "Find y″(0).",0,"A second derivative gives y″(0)+2y(0)=0 and y(0)=0.","Differentiate before substituting.");
   Q("Nested powers",`Differentiate $f(x)=(1+${k}x^2)^3$.`,"Track the inner slope.",
     "Enter f′(x).",6*k+"*x*(1+"+k+"*x^2)^2","Multiply three times the squared bracket by "+d+"x.",
     "Evaluate f′(−1).",-6*k*b*b,"Substitute −1. The bracket is positive and the outer x is negative.","Keep the sign on the linear factor.");
   Q("Implicit ellipse",`Follow $x^2+${k}y^2=${b}$ near (1,1).`,"Differentiate with y dependent on x.",
     "Find dy/dx at the point.","-1/"+k,"Solve x+"+k+"yy′=0.",
     "Find the second derivative there.",-b+"/"+q,"Differentiate again to get 1+"+k+"((y′)²+yy″)=0. Insert the slope.","Differentiate both factors of yy′.");
   Q("Inverse response",`For $f(x)=x^3+${k}x$ find the inverse slope at input ${b}.`,"Find the original input first.",
     "Find the positive preimage.",1,"Substitution gives the target and the positive derivative guarantees uniqueness.",
     "Find the inverse slope.","1/"+(k+3),"Take the reciprocal of 3x²+"+k+" at the preimage.","Do not evaluate the derivative at the output.");


   const F=(title,p,hint,a,x,s,z,y,w,trap)=>Q(title,p,hint,a,x,s,z,y,w,trap);
   h="critical";
   F("Cubic turning points",`For $f(x)=x^3−${3*q}x$ locate both extrema.`,"Use the sign of the derivative.","Local maximum x?",-k,"3(x²−"+q+") changes from positive to negative at the negative root.","Local minimum value?",-2*k*q,"At the positive root the derivative changes back. Substitute into the cubic.","Report the value second, not its location.");
   F("Cost floor",`Minimize $x+${q}/x$ on x>0.`,"Compare the two positive terms.","Stationary input?",k,"Solve 1−"+q+"/x²=0 on the positive axis.","Global minimum?",d,"The derivative switches from negative to positive where both terms agree.","Exclude the negative root.");
   F("Log envelope",`Maximize $ln(x)/x^{${k}}$ for x>0.`,"Factor the derivative.","Find ln(x) at the peak.","1/"+k,"The derivative has sign 1−"+k+" ln(x).","Maximum height?","1/("+k+"*exp(1))","The sign switches from positive to negative and the denominator there equals e.","Use natural logs.");
   F("Even quartic",`Find the range of $x^4−${2*q}x^2$ on [0,${d}].`,"Complete a square in x².","Minimum?",-q*q,"The square (x²−"+q+")² vanishes at the interior critical point. Subtract the constant.","Maximum?",8*q*q,"Compare the endpoint squares. The right endpoint has the larger absolute displacement in x².","Include endpoints.");
   F("Enclosure",`A rectangular pen along a wall uses ${4*k} m of fencing on three sides.`,"Eliminate the side parallel to the wall.","Optimal perpendicular side in m?",k,"Area is width times ("+4*k+"−2 width). Its derivative falls to zero at one quarter of the fence length.","Maximum area in m²?",2*q,"Multiply this width by the remaining fence length after two widths.","Only three sides use fence.");
   F("Inflection slope",`For $f(x)=x^3−${3*k}x^2+x$ analyze the inflection tangent.`,"Look for a sign change in curvature.","Inflection x?",k,"The second derivative 6x−"+6*k+" crosses zero.","Slope there?",1-3*q,"Evaluate 3x²−"+6*k+"x+1 there.","A zero second derivative need not mean a horizontal tangent.");
   h="related";
   F("Expanding bubble",`A sphere has radius ${k} cm and volume increasing at ${4*q*b}π cm³/s.`,"Differentiate V=4πr³/3.","Radius rate in cm/s?",b,"Divide volume rate by 4πr².","Area rate in cm²/s?",8*k*b+"*pi","Differentiate 4πr² to get 8πr times radius rate.","Area rate and volume rate have different units.");
   F("Sliding ladder",`A ${5*k} m ladder has its foot ${3*k} m from a vertical wall, moving outward at ${b} m/s.`,"The length stays fixed.","Height in m?",4*k,"Use the positive square root of length squared minus base squared.","Signed height rate in m/s?",-3*b+"/4","Differentiate the squared lengths. Multiply foot speed by minus base over height.","A falling tip has negative velocity.");
   F("Conical tank",`In a cone with vertex down, water depth is ${d} m, radius half the depth, inflow ${q*b}π m³/min.`,"Write volume as πh³/12.","Free surface area in m²?",q+"*pi","Square half the depth and multiply by π.","Depth rate in m/min?",b,"The derivative of volume with respect to depth equals the surface area. Divide inflow by area.","The radius changes too.");
   F("Tracking beacon",`A beacon travels horizontally at ${k} m/s at height ${b} m. Its horizontal distance from you is ${b} m and increasing.`,"Use tan θ = distance divided by height for angle from vertical.","Rate of tan θ per second?",k+"/"+b,"Divide speed by constant height.","Angular rate in rad/s?",k+"/"+(2*b),"Divide the tangent rate by 1+tan²θ, here 2.","Measure from vertical.");
   F("Shrinking box",`A cube of edge ${k} cm loses ${3*q*b} cm³/min of volume.`,"Relate volume and total edge length to one side.","Signed edge rate in cm/min?",-b,"Divide negative volume rate by three times edge squared.","Signed total edge rate in cm/min?",-12*b,"Sum the rates of twelve identical edges.","Count edges, not faces.");
   F("Product constraint",`A gas obeys PV=${q*b}. At V=${k}, volume increases at ${k} units/s. Use consistent units.`,"Differentiate the constant product.","Pressure?",k*b,"Divide the invariant by volume.","Signed pressure rate per second?",-k*b,"Solve VP′=−PV′ and use V′/V=1 per second.","Do not hold pressure constant.");
   h="approximation";
   F("Root estimate",`Linearize √x at ${q} to estimate √${q+1}.`,"Use the tangent line.","Slope?","1/"+d,"The derivative is one over twice the root.","Linear estimate?",k+"+1/"+d,"Add the slope times a unit increment to the initial root.","Enter the tangent estimate, not the true root.");
   F("Secant match",`Apply the mean value theorem to $x^3$ on [0,${k}].`,"The polynomial is smooth.","Average slope?",q,"Divide the endpoint cube by the interval length.","Interior matching x?",k+"/sqrt(3)","Set 3x² equal to that slope and choose the positive root.","Reject the negative solution.");
   F("Log mean",`For ln(x) on [1,${b}] find the point guaranteed by the mean value theorem.`,"Use the positive domain.","Secant slope?","ln("+b+")/"+k,"Subtract ln(1) and divide by interval length.","Matching x?",k+"/ln("+b+")","Solve 1/x equal to that slope.","Invert the whole ratio.");
   F("Error budget",`On [0,1], f(0)=${k}, f′(0)=${b}, and |f″|≤${d}. Estimate f(1/2).`,"Use a first-degree Taylor polynomial.","Linear estimate?",k+"+"+b+"/2","Multiply the slope by one half and add the intercept.","Standard Taylor remainder bound?",k+"/4","Multiply the curvature bound by the squared displacement and divide by two.","Square the displacement.");
   F("Reciprocal bias",`Use a tangent at x=${k} to estimate 1/${b} for f(x)=1/x.`,"The reciprocal is convex here.","Linear estimate?",(k-1)+"/"+q,"Add −1/x² times the unit step to 1/x at the base.","Actual minus estimate?","1/"+(q*b),"Use common denominator "+q*b+" and subtract. The numerator reduces to one.","Convexity implies an underestimate.");
   F("Rolle between roots",`For $f(x)=(x−${k})(x−${k+4})$ use Rolle’s theorem between its roots.`,"Both endpoint values vanish.","Interior stationary x?",k+2,"The derivative is twice x minus the sum of the roots.","Find f there.",-4,"The displacements are +2 and −2.","A zero slope does not imply zero height.");


   h="integration";
   F("Log substitution",`Integrate $x/(1+${k}x^2)$ from 0 to 1 using u equal to the denominator.`,"Differentiate the denominator.","Upper u bound?",b,"Evaluate u at one.","Integral?","ln("+b+")/"+d,"Replace x dx by du/"+d+" and integrate 1/u from 1.","Change both bounds.");
   F("Exponential nesting",`Integrate $e^x(e^x+1)^{${k}}$ from 0 to ln 2 with u=eˣ+1.`,"The derivative is the prefactor.","Lower u bound?",2,"The exponential at zero is one.","Integral?",(3**b-2**b)+"/"+b,"Integrate u to the given power from 2 to 3. Subtract endpoint powers and divide by "+b+".","Do not keep the x bounds.");
   F("Radical area",`Integrate $x√(${q}−x^2)$ from 0 to ${k}. Let u be the radicand.`,"Watch the orientation.","Initial u?",q,"Set x to zero.","Integral?",k*q+"/3","Reverse bounds to absorb the minus in −du/2. The primitive of √u is two thirds of u to power 3/2.","Keep the factor one half.");
   F("Initial condition",`F′(x)=${d}x+1 and F(1)=${k}. Recover F(2).`,"Find the primitive first.","Enter F(0).",-1,"The primitive is "+k+"x²+x+C. Subtract the nonconstant terms at one.","Enter F(2).",4*k+1,"Insert two in the primitive including its constant.","An initial value at one need not equal C.");
   F("Scaled arctangent",`Integrate $1/(${q}+x^2)$ from 0 to ${k} with u=x/${k}.`,"Factor out the constant square.","Factor multiplying du/(1+u²)?","1/"+k,"dx contributes "+k+" while the denominator contributes "+q+".","Integral?","pi/"+(4*k),"Multiply arctan(1)−arctan(0) by the scale.","Scale dx too.");
   F("Trigonometric power",`Integrate $sin(x)cos^{${k}}(x)$ from 0 to π/3 with u=cos x.`,"Reverse the bounds.","Lower u bound after reversal?","1/2","Cosine at π/3 is one half.","Integral?","(1-1/"+2**b+")/"+b,"Evaluate u raised to "+b+" divided by "+b+" between one half and one.","The negative differential reverses the order.");
   h="integral-apps";
   F("Return trip",`Velocity is t−${k} m/s for 0≤t≤${3*k} seconds.`,"Separate the two triangular regions.","Signed displacement in m?",3*q+"/2","Subtract the initial triangle of area "+q+"/2 from the later triangle of area "+2*q+".","Total distance in m?",5*q+"/2","Add the magnitudes instead.","Negative velocity still contributes to distance.");
   F("Parabolic lens",`Find the finite area between y=${k}x and y=x².`,"Factor their difference.","Nonzero intersection x?",k,"Solve x("+k+"−x)=0.","Area?",q*k+"/6","Integrate line minus parabola from zero to the intersection. The endpoint gives the cube times (1/2−1/3).","Use the upper curve first.");
   F("Washer gap",`Rotate the strip between y=x+${k} and y=${k} for 0≤x≤1 around the x-axis.`,"Subtract squared radii.","Enter cross-sectional area divided by π in x.","x^2+"+d+"*x","Expand the outer square and cancel the inner square.","Volume?",`pi*(${k}+1/3)`,"Integrate both powers from zero to one and restore π.","Squaring the difference loses a cross term.");
   F("Shell moment",`Rotate the region below y=${k}−x above the x-axis from 0 to ${k} about the y-axis.`,"Use vertical shells.","Enter radius times height in x.","x*("+k+"-x)","Radius is x, height is the line value.","Volume?",k*q+"*pi/3","Multiply the integral of the product by 2π. Its two terms give the cube times 1/2−1/3.","Include circumference.");
   F("Spring calibration",`An ideal spring needs ${d} N at extension 2 m. Stretch from 1 to 3 m.`,"Use Hooke’s law.","Stiffness in N/m?",k,"Divide force by displacement.","Work supplied in J?",4*k,"Integrate stiffness times extension. Multiply stiffness by (9−1)/2.","Use the starting extension.");
   F("Mean concentration",`Concentration C(t)=${k}+3t² mg/L over 0≤t≤${k} hours.`,"First compute accumulated exposure.","Exposure in mg·h/L?",q+k*q,"Evaluate "+k+"t+t³ at the endpoints.","Average concentration in mg/L?",k+q,"Divide exposure by duration.","The endpoint value is not the mean.");
   h="lhopital";
   F("Exponential residual",`Evaluate $(e^{${k}x}−1−${k}x)/x^2$ as x→0.`,"Each 0/0 stage permits L’Hôpital.","Numerator derivative at zero?",0,"The first derivative is "+k+" times the exponential minus "+k+".","Limit?",q+"/2","The denominator derivative also vanishes. A second application gives the squared rate over 2.","Check the new form first.");
   F("Log power",`As x→0 from above find $(1+${k}x)^{1/x}$.`,"Take logs to get a 0/0 quotient.","Limit of its natural log?",k,"L’Hôpital gives "+k+"/(1+"+k+"x) at the limit.","Original limit?","exp("+k+")","Exponentiate by continuity.","Undo the logarithm.");
   F("Sine residual",`Evaluate $(${k}x−sin(${k}x))/x^3$ as x→0.`,"The first two derivatives still give 0/0.","Third derivative of numerator at zero?",q*k,"Successive terms are rate times (1−cos), squared rate times sine and cubed rate times cosine.","Limit?",q*k+"/6","Apply L’Hôpital three times to successive 0/0 forms. The denominator becomes 6.","Keep all three chain factors.");
   F("Competing logs",`Evaluate ln(1+${k}x)/ln(1+${b}x) as x→0.`,"The ratio is 0/0.","Denominator derivative at zero?",b,"Divide the inner slope by the argument at zero.","Limit?",k+"/"+b,"L’Hôpital divides the two inner slopes because both arguments approach one.","Differentiate separately.");
   F("Vanishing product",`As x→∞ evaluate x sin(${k}/x) using sin(${k}/x)/(1/x).`,"This quotient is 0/0.","After differentiating, what constant multiplies cos("+k+"/x) in the simplified ratio?",k,"Both derivatives contain −1/x². Cancel them.","Limit?",k,"L’Hôpital now gives the coefficient times cos(0).","Use radians.");
   F("Polynomial decay",`As x→∞ evaluate $x^{${k}}/e^x$.`,"Each positive power gives ∞/∞.","Least derivative count making the numerator constant?",k,"Each differentiation lowers the degree by one.","Limit?",0,"After repeated L’Hôpital a fixed factorial is divided by an unbounded exponential.","The denominator remains exponential.");
   h="sigma";
   F("Arithmetic accumulation",`Sum 3j+${k} for j=0 through ${d}.`,"Count the zero index.","Term count?",m,"Include both endpoints.","Sum?",4*k*m,"The mean term is the middle term, "+4*k+". Multiply by the count.","Do not omit j=0.");
   F("Square expansion",`Sum (j+1)² for j=1 through ${k}.`,"Shift the index.","Largest squared term?",b*b,"Insert the last index.","Sum?",b*(b+1)*(2*b+1)/6-1,"Use n(n+1)(2n+1)/6 with n="+b+" and subtract 1².","The first square is four.");
   F("Telescope",`Sum 1/[j(j+1)] for j=${k} through ${d}.`,"Write each term as a difference.","First positive fraction in 1/j−1/(j+1)?","1/"+k,"Insert the lower bound.","Sum?","1/"+k+"-1/"+m,"All interior fractions cancel. Subtract the reciprocal one index past the upper bound.","Check the last negative term.");
   F("Alternating pairs",`Sum (−1)^j j from j=1 through ${m}.`,"Pair consecutive terms starting at one.","Subtotal through "+d+"?",k,"Each odd-even pair contributes one.","Full sum?",-b,"Subtract the unpaired odd index.","Odd indices carry negative signs.");
   F("Binary weights",`Sum 3·2^j for j=2 through ${k+2}.`,"Shift the geometric series.","Term count?",b,"Subtract the first index from the last and add one.","Sum?",12*(2**b-1),"Multiply the first term 12 by (2 to the term count minus one)/(2−1).","Start with exponent two.");
   F("Nested counts",`For i=1 through ${k}, sum the integers from 1 to i, then add those row totals.`,"Use triangular numbers.","Last row total?",k*b/2,"Pair first and last entries to get i(i+1)/2.","Grand total?",k*b*(k+2)/6,"Sum (i²+i)/2 using the square and linear sum formulas. Factor n(n+1)(n+2)/6.","Rows have different lengths.");
   h="ftc";
   F("Moving window",`F(x) integrates t² from x to ${k}x.`,"Apply the chain rule at each endpoint.","Upper endpoint contribution to F′(1)?",k*q,"Square the upper endpoint and multiply by its speed.","F′(1)?",q*k-1,"Subtract the lower contribution of one.","The lower bound also moves.");
   F("Reversed accumulation",`F(x) integrates 1/(1+t²) from ${k}x² to 10.`,"The upper endpoint is fixed.","Speed of lower endpoint at one?",d,"Differentiate the scaled square.","F′(1)?",-d+"/"+(1+q),"Multiply speed by the negative integrand at the lower bound.","Reverse the sign.");
   F("Accumulated slope",`F(x) integrates sin(${k}t) from 0 to x².`,"Differentiate the upper endpoint.","Enter F′ in x.",`2*x*sin(${k}*x^2)`,"Evaluate the integrand at x² and multiply by 2x.","F′(√(π/"+d+"))?",`2*sqrt(pi/${d})`,"The sine argument becomes π/2.","Do not differentiate the integrand first.");
   F("Curvature of area",`F(x) integrates ln(1+${k}t²) from 0 to x.`,"Use FTC then chain rule.","F′(1)?","ln("+b+")","Evaluate the integrand at one.","F″(1)?",d+"/"+b,"Divide the derivative of the inner expression by its value.","The second derivative needs one ordinary differentiation.");
   F("Symmetric expansion",`F(x) integrates t³+${k} from −x to x.`,"Separate odd and even terms.","F(1)?",d,"Odd terms cancel. Multiply the constant by interval length.","F′(1)?",d,"The length is 2x so its derivative is two. Multiply by the constant.","The negative lower speed adds a term.");
   F("Composite inverse",`F(x) integrates eᵗ from 0 to ln(${k}x) for x>0.`,"The exponential undoes the logarithm.","F(1)?",k-1,"Evaluate the exponential at both endpoints and subtract.","F′(1)?",k,"Multiply the upper value by the derivative 1/x at one.","Subtract the lower value only for F.");
 }


 for(const [key,title,p,a,x,s,z,y,w,trap] of [
 ["functions","Folded inverse","Restrict f(x)=(x−5)²+2 to x≤5.","Minimum output?",2,"The square vanishes at five.","Preimage of 18?",1,"Subtract two and take the negative root displacement −4.","Observe the branch."],
 ["limits","Floor boundary","At x=3 consider floor(x)+floor(−x).","Left limit?",-1,"Immediately below three the terms are 2 and −3.","Value at three?",0,"At three the terms cancel.","Floor rounds down."],
 ["related","Light cone","A disk radius grows at 2 cm/s. Its circumference is 12π cm.","Radius in cm?",6,"Divide circumference by 2π.","Area rate in cm²/s?","24*pi","Multiply circumference by radial speed.","Keep π."],
 ["approximation","Differential volume","Estimate a cube’s volume increase as its edge grows from 10 to 10.1 m.","Derivative at 10?",300,"Differentiate the cube and evaluate.","Linear increase in m³?",30,"Multiply by the change 0.1.","Ignore higher powers of the increment."],
 ["integral-apps","Wire balance","A wire on [0,3] has density 2x kg/m with x in meters.","Mass in kg?",9,"Integrate 2x from zero to three.","Center of mass in m?",2,"Integrate 2x² to get 18 and divide by mass.","Weight the moment by position."],
 ["lhopital","Cosine ratio","At zero analyze (1−cos(3x))/(1−cos(4x)).","Denominator second derivative at zero?",16,"Differentiate twice to obtain 16cos(4x).","Limit?","9/16","L’Hôpital twice on successive 0/0 forms gives the ratio of squared rates.","Square both frequencies."],
 ["sigma","Cubes","Sum j³ from 4 through 10.","Subtotal for 1 through 3?",36,"Add 1, 8 and 27.","Requested sum?",2989,"Square the triangular number 55 then subtract the subtotal.","Exclude only the first three."],
 ["ftc","Nested area","G(x) integrates F(t) from zero to x where F(t) integrates u² from zero to t.","G′(3)?",9,"FTC gives F(3). Evaluate t³/3 at three.","G″(2)?",4,"FTC again returns x² at two.","Apply one theorem per layer."]
 ]){h=key;Q(title,p,s,a,x,s,z,y,w,trap)}
})();

