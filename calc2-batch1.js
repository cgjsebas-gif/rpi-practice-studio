// Original questions. Load between course-registry.js and calc2.js.
StudioCourses.extend("calculus-2",{
  "parts": {
    "metadata": {
      "title": "Integration by parts and substitutions",
      "goal": "Match substitutions to differentials and reduce products by parts.",
      "note": "When an integral reappears, collect it algebraically. In a definite substitution change both bounds."
    },
    "items": [
      {
        "key": "set-1",
        "title": "Logarithmic moment",
        "prompt": "Evaluate $\\int_1^e x\\ln x\\,dx$.",
        "options": [
          "$(e^2-1)/4$",
          "$(e^2+1)/4$",
          "$e^2/4$",
          "$(e^2+1)/2$"
        ],
        "correct": "B",
        "mathKey": "(e^2+1)/4",
        "difficulty": "Foundational",
        "minutes": 4,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Which factor simplifies on differentiation?",
        "setup": "Use $u=\\ln x$, $dv=x\\,dx$.",
        "steps": [
          "Use $u=\\ln x$, $dv=x\\,dx$.",
          "The boundary product contributes $e^2/2$.",
          "Subtract $\\int_1^e x/2\\,dx=(e^2-1)/4$ to obtain $(e^2+1)/4$."
        ],
        "trap": "The logarithm vanishes at one, but the polynomial remainder does not.",
        "check": "Account for both endpoint contributions after integrating the polynomial.",
        "objective": "Logarithmic moment"
      },
      {
        "key": "set-2",
        "title": "Tabular decay",
        "prompt": "Find $\\int_0^1 x^2e^{-2x}\\,dx$.",
        "options": [
          "$(1-3e^{-2})/4$",
          "$(1-5e^{-2})/2$",
          "$5e^{-2}/4$",
          "$(1-5e^{-2})/4$"
        ],
        "correct": "D",
        "mathKey": "(1-5*exp(-2))/4",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Differentiate the polynomial to zero.",
        "setup": "Start with $dv=e^{-2x}\\,dx$. Each integration introduces a factor $-1/2$.",
        "steps": [
          "Start with $dv=e^{-2x}\\,dx$. Each integration introduces a factor $-1/2$.",
          "Two reductions give the primitive $-e^{-2x}(2x^2+2x+1)/4$.",
          "Subtract its value $-1/4$ at zero from $-5e^{-2}/4$ at one."
        ],
        "trap": "Keeping only the upper value loses the constant term from the last reduction.",
        "check": "Check each sign by differentiating the exponential factor once.",
        "objective": "Tabular decay"
      },
      {
        "key": "set-3",
        "title": "Cyclic forcing",
        "prompt": "Find $\\int_0^{\\pi}e^x\\sin x\\,dx$.",
        "options": [
          "$(e^{\\pi}+1)/2$",
          "$(e^{\\pi}-1)/2$",
          "$e^{\\pi}+1$",
          "$-(e^{\\pi}+1)/2$"
        ],
        "correct": "A",
        "mathKey": "(exp(pi)+1)/2",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "After two integrations the initial integral returns.",
        "setup": "Call the integral $I$ and the analogous cosine integral $J$. Integrate the exponential both times.",
        "steps": [
          "Call the integral $I$ and the analogous cosine integral $J$. Integrate the exponential both times.",
          "The sine boundary vanishes, so $I=-J$. The cosine boundary gives $J=-e^{\\pi}-1+I$.",
          "Thus $2I=e^{\\pi}+1$ and division gives $(e^{\\pi}+1)/2$."
        ],
        "trap": "The recurring integral must be moved to the left before solving.",
        "check": "Collect both copies of the unknown integral on the same side.",
        "objective": "Cyclic forcing"
      },
      {
        "key": "set-4",
        "title": "Inverse sine boundary",
        "prompt": "Evaluate $\\int_0^1 \\arcsin(x)\\,dx$ using a limiting upper bound.",
        "options": [
          "$\\pi/2+1$",
          "$\\pi/2$",
          "$\\pi/2-1$",
          "$1-\\pi/2$"
        ],
        "correct": "C",
        "mathKey": "pi/2-1",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "The derivative has an endpoint singularity.",
        "setup": "Work to $b<1$ with $u=\\arcsin x$ and $dv=dx$.",
        "steps": [
          "Work to $b<1$ with $u=\\arcsin x$ and $dv=dx$.",
          "Subtract $\\int_0^b x/\\sqrt{1-x^2}\\,dx=1-\\sqrt{1-b^2}$ from $b\\arcsin b$.",
          "As $b\\to1$ from below the difference tends to $\\pi/2-1$."
        ],
        "trap": "The square-root primitive contributes at zero even though it vanishes at one.",
        "check": "Keep the lower endpoint of the radical term until after evaluating the difference.",
        "objective": "Inverse sine boundary"
      },
      {
        "key": "set-5",
        "title": "Two changes of variable",
        "prompt": "Evaluate $\\int_0^{\\sqrt{e-1}}\\frac{x^3\\ln(1+x^2)}{1+x^2}\\,dx$.",
        "options": [
          "$1/2$",
          "$1/4$",
          "$3/4$",
          "$1$"
        ],
        "correct": "B",
        "mathKey": "1/4",
        "difficulty": "Challenge",
        "minutes": 12,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Separate a factor of $x\\,dx$ before substituting.",
        "setup": "Set $u=1+x^2$, so $x^2=u-1$ and $1\\le u\\le e$.",
        "steps": [
          "Set $u=1+x^2$, so $x^2=u-1$ and $1\\le u\\le e$.",
          "Split into half the difference of $\\int_1^e\\ln u\\,du$ and $\\int_1^e(\\ln u)/u\\,du$.",
          "Parts gives $[u\\ln u-u]_1^e=1$. The substitution $v=\\ln u$ gives $1/2$ for the second integral. Half their difference is $1/4$."
        ],
        "trap": "Replacing the entire numerator by the differential discards the residual $u-1$.",
        "check": "For the reciprocal term, substitute the logarithm itself.",
        "objective": "Two changes of variable"
      }
    ]
  },
  "trig": {
    "metadata": {
      "title": "Trigonometric integrals, substitution and partial fractions",
      "goal": "Reduce powers, radicals and rational functions to standard integrals.",
      "note": "Save an odd factor for substitution. For rational functions include every repeated power and a linear numerator over each irreducible quadratic."
    },
    "items": [
      {
        "key": "set-1",
        "title": "Odd cosine factor",
        "prompt": "Evaluate $\\int_0^{\\pi/2}\\sin^2 x\\cos^3 x\\,dx$.",
        "options": [
          "$1/3$",
          "$1/5$",
          "$2/15$",
          "$8/15$"
        ],
        "correct": "C",
        "mathKey": "2/15",
        "difficulty": "Foundational",
        "minutes": 4,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Keep one cosine for the differential.",
        "setup": "Let $u=\\sin x$ and convert the remaining cosine squared.",
        "steps": [
          "Let $u=\\sin x$ and convert the remaining cosine squared.",
          "The bounds become zero and one. Integrate $u^2-u^4$.",
          "Evaluate $[u^3/3-u^5/5]_0^1=2/15$."
        ],
        "trap": "Using a plus sign in the Pythagorean identity adds the two moments.",
        "check": "Expand the polynomial and integrate the two powers separately.",
        "objective": "Odd cosine factor"
      },
      {
        "key": "set-2",
        "title": "Back to the triangle",
        "prompt": "Compute $\\int_0^{3/2}\\frac{dx}{(9-x^2)^{3/2}}$.",
        "options": [
          "$1/(9\\sqrt{3})$",
          "$1/(3\\sqrt{3})$",
          "$1/18$",
          "$\\sqrt{3}/18$"
        ],
        "correct": "A",
        "mathKey": "1/(9*sqrt(3))",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Use an angle with positive cosine.",
        "setup": "Set $x=3\\sin\\theta$ and sketch a triangle with hypotenuse three.",
        "steps": [
          "Set $x=3\\sin\\theta$ and sketch a triangle with hypotenuse three.",
          "The differential cancels one cosine, leaving $\\sec^2\\theta/9$. Its primitive is $\\tan\\theta/9$.",
          "The adjacent side is $\\sqrt{9-x^2}$. At the upper bound the tangent is $1/\\sqrt{3}$ and at zero it is zero."
        ],
        "trap": "Using sine in place of tangent during back-substitution gives $1/18$.",
        "check": "Use opposite over adjacent for the transformed primitive.",
        "objective": "Back to the triangle"
      },
      {
        "key": "set-3",
        "title": "Even powers on a half period",
        "prompt": "Evaluate $\\int_0^{\\pi/2}\\sin^2 x\\cos^2 x\\,dx$.",
        "options": [
          "$\\pi/8$",
          "$\\pi/4$",
          "$\\pi/32$",
          "$\\pi/16$"
        ],
        "correct": "D",
        "mathKey": "pi/16",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Combine sine and cosine before reducing powers.",
        "setup": "Square $\\sin(2x)=2\\sin x\\cos x$.",
        "steps": [
          "Square $\\sin(2x)=2\\sin x\\cos x$.",
          "The integrand is $\\sin^2(2x)/4=(1-\\cos(4x))/8$.",
          "The oscillatory part integrates to zero. The constant contributes $(\\pi/2)/8=\\pi/16$."
        ],
        "trap": "The double-angle factor must also be squared.",
        "check": "Check whether the sine boundary term cancels over the interval.",
        "objective": "Even powers on a half period"
      },
      {
        "key": "set-4",
        "title": "Repeated pole",
        "prompt": "Evaluate $\\int_2^3\\frac{3x-1}{(x-1)^2}\\,dx$.",
        "options": [
          "$3\\ln2-1$",
          "$3\\ln2+1$",
          "$3\\ln2+2$",
          "$2\\ln2+3/2$"
        ],
        "correct": "B",
        "mathKey": "3*ln(2)+1",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Measure the numerator relative to the pole.",
        "setup": "Use $v=x-1$, with $1\\le v\\le2$.",
        "steps": [
          "Use $v=x-1$, with $1\\le v\\le2$.",
          "Write $(3v+2)/v^2=3/v+2/v^2$.",
          "Evaluate $[3\\ln v-2/v]_1^2=3\\ln2+1$."
        ],
        "trap": "The primitive of the reciprocal square is negative, but its definite integral here is positive.",
        "check": "Check the sign when evaluating the reciprocal primitive at the lower bound.",
        "objective": "Repeated pole"
      },
      {
        "key": "set-5",
        "title": "Linear and quadratic poles",
        "prompt": "Evaluate $\\int_0^1\\frac{3x^2+2x+3}{(x+1)^2(x^2+1)}\\,dx$.",
        "options": [
          "$\\ln2+\\pi/4$",
          "$1+\\pi/2$",
          "$1+\\pi/4$",
          "$1-\\pi/4$"
        ],
        "correct": "C",
        "mathKey": "1+pi/4",
        "difficulty": "Challenge",
        "minutes": 12,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Look for a sum of two quadratic denominators before solving a full system.",
        "setup": "Compare the numerator with $A(x^2+1)+B(x+1)^2$.",
        "steps": [
          "Compare the numerator with $A(x^2+1)+B(x+1)^2$.",
          "The linear coefficient gives $2B=2$ and the constant gives $A+B=3$. This also matches the quadratic coefficient.",
          "Integrate $2/(x+1)^2+1/(x^2+1)$. The endpoint differences are $1$ and $\\pi/4$."
        ],
        "trap": "A repeated linear factor needs a reciprocal-square term even if the simple-pole coefficient vanishes.",
        "check": "Compare coefficients of all three powers before integrating.",
        "objective": "Linear and quadratic poles"
      }
    ],
    "related": [
      "fractions"
    ]
  },
  "improper": {
    "metadata": {
      "title": "Improper integrals and engineering applications",
      "goal": "Check each singularity separately and build slice models for volume, force and work.",
      "note": "Split at every interior pole. For applications identify the slice measure, then multiply by the appropriate radius, pressure or lift distance."
    },
    "items": [
      {
        "key": "set-1",
        "title": "Endpoint threshold",
        "prompt": "For which real $p$ is $\\int_0^4 x^{-p}\\,dx$ finite, and what is its value there?",
        "options": [
          "$p<1$, $4^{1-p}/(1-p)$",
          "$p>1$, $4^{1-p}/(p-1)$",
          "$p<1$, $4^{1-p}/(p-1)$",
          "$p\\le1$, with $\\ln4$ at equality"
        ],
        "correct": "A",
        "difficulty": "Foundational",
        "minutes": 4,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Identify which end is improper.",
        "setup": "Integrate from $a>0$ to four before taking $a\\to0$ from above.",
        "steps": [
          "Integrate from $a>0$ to four before taking $a\\to0$ from above.",
          "For $p\\ne1$ the lower term $a^{1-p}/(1-p)$ vanishes precisely when $p<1$. The remaining value is $4^{1-p}/(1-p)$.",
          "At $p=1$ the difference $\\ln4-\\ln a$ diverges, and larger powers also diverge."
        ],
        "trap": "The threshold inequality reverses for a tail extending to infinity.",
        "check": "Handle the logarithmic case separately and check the sign of the power in the lower limit.",
        "objective": "Endpoint threshold"
      },
      {
        "key": "set-2",
        "title": "An interior pole",
        "prompt": "Classify $\\int_0^3\\frac{2x}{x^2-1}\\,dx$ as an ordinary improper integral.",
        "options": [
          "Converges to $\\ln8$",
          "Converges to zero by cancellation",
          "Diverges with both sides tending to positive infinity",
          "Diverges with left integral tending to negative infinity and right to positive infinity"
        ],
        "correct": "D",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Locate every zero of the denominator on the interval.",
        "setup": "Split at $x=1$ and take independent limits using the log of the absolute denominator.",
        "steps": [
          "Split at $x=1$ and take independent limits using the log of the absolute denominator.",
          "On the left $\\ln(1-b^2)-\\ln1\\to-\\infty$ as $b$ increases to one.",
          "On the right $\\ln8-\\ln(a^2-1)\\to\\infty$ as $a$ decreases to one. Both finite limits are required."
        ],
        "trap": "Subtracting only the outer endpoint values silently cancels divergent terms.",
        "check": "Track the two one-sided integrals independently. Check the sign of the integrand on each side.",
        "objective": "An interior pole"
      },
      {
        "key": "set-3",
        "title": "Infinite response tail",
        "prompt": "For $I=\\int_1^{\\infty}\\frac{x}{(x^2+4)^{3/2}}\\,dx$, select a valid comparison and value.",
        "options": [
          "Comparable to $1/x$, divergent",
          "Bounded above by $1/x^2$, $I=1/\\sqrt5$",
          "Bounded above by $1/x^2$, $I=2/\\sqrt5$",
          "Bounded below by $1/x^2$, $I=1/\\sqrt5$"
        ],
        "correct": "B",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Compare the entire denominator with the cube of the input.",
        "setup": "After bounding the tail, set $u=x^2+4$.",
        "steps": [
          "After bounding the tail, set $u=x^2+4$.",
          "For positive inputs the denominator exceeds $x^3$, so the integrable upper bound is $1/x^2$.",
          "The transformed integral is $\\frac12\\int_5^{\\infty}u^{-3/2}\\,du$. Evaluate $[-1/\\sqrt u]_5^{\\infty}=1/\\sqrt5$."
        ],
        "trap": "A lower bound by a convergent function would not prove convergence.",
        "check": "Use a separate upper limit and verify the factor relating the differential to the numerator.",
        "objective": "Infinite response tail"
      },
      {
        "key": "set-4",
        "title": "An offset spindle",
        "prompt": "Rotate the region between $y=x$ and $y=x^2$ for $0\\le x\\le1$ about $x=-1$. Find its volume.",
        "options": [
          "$\\pi/6$",
          "$\\pi/3$",
          "$\\pi/2$",
          "$\\pi/4$"
        ],
        "correct": "C",
        "mathKey": "pi/2",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "A vertical strip sweeps out a cylindrical shell.",
        "setup": "Use height $x-x^2$ and measure radius from the offset axis.",
        "steps": [
          "Use height $x-x^2$ and measure radius from the offset axis.",
          "The radius is $1+x$, giving $2\\pi\\int_0^1(x-x^3)\\,dx$.",
          "The difference $1/2-1/4$ times $2\\pi$ gives $\\pi/2$."
        ],
        "trap": "Using radius $x$ computes the volume about the wrong axis.",
        "check": "Expand the shell product before integrating. The offset changes only the radius.",
        "objective": "An offset spindle"
      },
      {
        "key": "set-5",
        "title": "Gate and pump",
        "prompt": "A full tank is 5 m long. At depth $y$ metres below the water surface its horizontal width is $4-y$ metres for $0\\le y\\le4$. Water has weight density $10$ kN/m³. Find the force on one vertical end in kN and the work to pump all water to 2 m above the surface in kJ, respectively.",
        "options": [
          "$320/3,1600/3$",
          "$640/3,4000/3$",
          "$320/3,800/3$",
          "$320/3,4000/3$"
        ],
        "correct": "D",
        "difficulty": "Challenge",
        "minutes": 12,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "The vertical gate strip and the horizontal water layer have different measures.",
        "setup": "Force uses pressure $10y$. Work uses layer weight times lift distance $y+2$.",
        "steps": [
          "Force uses pressure $10y$. Work uses layer weight times lift distance $y+2$.",
          "The gate force is $10\\int_0^4 y(4-y)\\,dy=320/3$.",
          "Work is $50\\int_0^4(4-y)(y+2)\\,dy=50(32/3+16)=4000/3$."
        ],
        "trap": "Lifting just to surface level omits two metres of travel for every layer.",
        "check": "Check that the length multiplies the water layer volume but does not enter the gate area.",
        "objective": "Gate and pump"
      }
    ],
    "related": [
      "volume"
    ]
  },
  "polar": {
    "metadata": {
      "title": "Parametric and polar curves",
      "goal": "Use parameter derivatives, speed and angular bounds to measure curves and regions.",
      "note": "Differentiate with respect to the parameter before dividing by horizontal speed. For common interiors integrate half the square of the smaller nonnegative radius."
    },
    "items": [
      {
        "key": "set-1",
        "title": "Tangent at a parameter",
        "prompt": "For $x=t^2+1$, $y=t^3-2t$, find the tangent at $t=2$.",
        "options": [
          "$y-4=10(x-5)$",
          "$y-4=\\frac52(x-5)$",
          "$y-4=\\frac25(x-5)$",
          "$y-5=\\frac52(x-4)$"
        ],
        "correct": "B",
        "difficulty": "Foundational",
        "minutes": 4,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Compute both coordinates before finding the slope.",
        "setup": "Use $(dy/dt)/(dx/dt)$ when the denominator is nonzero.",
        "steps": [
          "Use $(dy/dt)/(dx/dt)$ when the denominator is nonzero.",
          "The point is $(5,4)$. The two derivatives are $2t$ and $3t^2-2$.",
          "The slope is $10/4=5/2$, giving $y-4=(5/2)(x-5)$."
        ],
        "trap": "The vertical velocity alone does not give the line slope.",
        "check": "Evaluate both velocity components at the requested parameter before taking their ratio.",
        "objective": "Tangent at a parameter"
      },
      {
        "key": "set-2",
        "title": "Second derivative along a track",
        "prompt": "For $x=e^t$, $y=te^{2t}$, evaluate $d^2y/dx^2$ at $t=\\ln2$.",
        "options": [
          "$6+4\\ln2$",
          "$2+2\\ln2$",
          "$3+2\\ln2$",
          "$4+4\\ln2$"
        ],
        "correct": "C",
        "mathKey": "3+2*ln(2)",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "The derivative operator changes with the parameter.",
        "setup": "Apply $e^{-t}d/dt$ to the slope itself.",
        "steps": [
          "Apply $e^{-t}d/dt$ to the slope itself.",
          "The first derivative is $(1+2t)e^t$. Its derivative in time is $(3+2t)e^t$.",
          "Divide by $e^t$ again and substitute to obtain $3+2\\ln2$."
        ],
        "trap": "Stopping after the time derivative leaves an extra factor of two.",
        "check": "Apply the product rule to the slope before converting the second derivative.",
        "objective": "Second derivative along a track"
      },
      {
        "key": "set-3",
        "title": "Length of a bent rail",
        "prompt": "Find the length of $x=3t^2$, $y=2t^3$ on $0\\le t\\le1$.",
        "options": [
          "$4\\sqrt2-2$",
          "$4\\sqrt2$",
          "$\\sqrt{13}$",
          "$2\\sqrt2-1$"
        ],
        "correct": "A",
        "mathKey": "4*sqrt(2)-2",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Length accumulates speed along the path.",
        "setup": "Compute $\\sqrt{(6t)^2+(6t^2)^2}$ and use nonnegative time.",
        "steps": [
          "Compute $\\sqrt{(6t)^2+(6t^2)^2}$ and use nonnegative time.",
          "The speed simplifies to $6t\\sqrt{1+t^2}$. Put $u=1+t^2$.",
          "Evaluate $3\\int_1^2\\sqrt u\\,du=2(2\\sqrt2-1)$."
        ],
        "trap": "The straight chord has length $\\sqrt{13}$ and misses the bend.",
        "check": "The square root of a square yields an absolute value. Check the parameter interval.",
        "objective": "Length of a bent rail"
      },
      {
        "key": "set-4",
        "title": "One rose petal",
        "prompt": "Find the area of the single petal of $r=3\\cos(2\\theta)$ centered on the positive horizontal axis.",
        "options": [
          "$9\\pi/4$",
          "$9\\pi/16$",
          "$9\\pi/2$",
          "$9\\pi/8$"
        ],
        "correct": "D",
        "mathKey": "9*pi/8",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Locate the nearest zeros on either side of the axis.",
        "setup": "Use one continuous sweep between $-\\pi/4$ and $\\pi/4$.",
        "steps": [
          "Use one continuous sweep between $-\\pi/4$ and $\\pi/4$.",
          "The area is $\\frac92\\int_{-\\pi/4}^{\\pi/4}\\cos^2(2\\theta)\\,d\\theta$.",
          "The squared cosine averages one half over this interval, giving $(9/2)(\\pi/4)=9\\pi/8$."
        ],
        "trap": "Integrating only from zero to the positive zero counts half the petal.",
        "check": "Check that the two bounding rays correspond to consecutive zeros.",
        "objective": "One rose petal"
      },
      {
        "key": "set-5",
        "title": "Overlap of two disks",
        "prompt": "Find the area inside both $r=2\\sin\\theta$ and $r=2\\cos\\theta$.",
        "options": [
          "$\\pi/2+1$",
          "$\\pi/2-1$",
          "$\\pi/4-1/2$",
          "$\\pi-2$"
        ],
        "correct": "B",
        "mathKey": "pi/2-1",
        "difficulty": "Challenge",
        "minutes": 12,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Only first-quadrant rays cut both interiors.",
        "setup": "Equate the radii to find the switch and identify the smaller radius near zero.",
        "steps": [
          "Equate the radii to find the switch and identify the smaller radius near zero.",
          "The switch is at $\\pi/4$. Integrate half of $4\\sin^2\\theta$ from zero to $\\pi/4$ and half of $4\\cos^2\\theta$ from there to $\\pi/2$.",
          "By symmetry this is $4\\int_0^{\\pi/4}\\sin^2\\theta\\,d\\theta=\\pi/2-1$."
        ],
        "trap": "The larger radius gives the union along these rays, overcounting the lens.",
        "check": "Test a ray on each side of the intersection before using symmetry.",
        "objective": "Overlap of two disks"
      }
    ]
  },
  "comparison": {
    "metadata": {
      "title": "Sequences, series and comparison",
      "goal": "Distinguish term limits from sums and justify convergence using a suitable test.",
      "note": "Test the term limit first. For an integral comparison establish a positive, continuous, eventually decreasing function. In a telescoping sum inspect both ends of the finite expansion."
    },
    "items": [
      {
        "key": "set-1",
        "title": "A vanishing difference?",
        "prompt": "Find $\\lim_{n\\to\\infty}(\\sqrt{n^2+5n}-n)$.",
        "options": [
          "$0$",
          "$5$",
          "$5/2$",
          "$\\infty$"
        ],
        "correct": "C",
        "mathKey": "5/2",
        "difficulty": "Foundational",
        "minutes": 4,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "The two leading terms grow at the same rate.",
        "setup": "Multiply by the conjugate divided by itself.",
        "steps": [
          "Multiply by the conjugate divided by itself.",
          "Rationalization leaves $5n/(\\sqrt{n^2+5n}+n)$.",
          "Divide through by $n$ to get $5/(\\sqrt{1+5/n}+1)\\to5/2$."
        ],
        "trap": "Replacing the radical by its leading term before subtraction destroys the finite difference.",
        "check": "Divide numerator and denominator by the same positive power of the index.",
        "objective": "A vanishing difference?"
      },
      {
        "key": "set-2",
        "title": "Delayed geometric signal",
        "prompt": "Compute $\\sum_{n=2}^{\\infty}3(-2/5)^{n-1}$.",
        "options": [
          "$-6/7$",
          "$15/7$",
          "$-2$",
          "$12/35$"
        ],
        "correct": "A",
        "mathKey": "-6/7",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Write the actual first pulse.",
        "setup": "The common ratio is $-2/5$ and its magnitude is below one.",
        "steps": [
          "The common ratio is $-2/5$ and its magnitude is below one.",
          "At index two the first term is $-6/5$.",
          "Divide by $1-(-2/5)=7/5$ to obtain $-6/7$."
        ],
        "trap": "Taking the absolute ratio in the denominator sums the wrong progression.",
        "check": "Check the initial exponent, then keep the sign of the common ratio.",
        "objective": "Delayed geometric signal"
      },
      {
        "key": "set-3",
        "title": "Cancellation two places apart",
        "prompt": "Find $\\sum_{n=1}^{\\infty}\\frac{3}{n(n+2)}$.",
        "options": [
          "$3/2$",
          "$9/2$",
          "$3/4$",
          "$9/4$"
        ],
        "correct": "D",
        "mathKey": "9/4",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "The cancellation skips an index.",
        "setup": "Decompose into $A(1/n-1/(n+2))$ and match numerators.",
        "steps": [
          "Decompose into $A(1/n-1/(n+2))$ and match numerators.",
          "The coefficient is $3/2$. The partial sum is $\\frac32(1+1/2-1/(N+1)-1/(N+2))$.",
          "The last two terms vanish, leaving $9/4$."
        ],
        "trap": "Dropping the second uncanceled term gives $3/2$.",
        "check": "Expand four terms and check how many denominators survive at each end.",
        "objective": "Cancellation two places apart"
      },
      {
        "key": "set-4",
        "title": "Necessary or sufficient?",
        "prompt": "For $a_n=(1+3/n)^n/e^3$, classify $\\sum_{n=1}^{\\infty}a_n$ and identify the decisive fact.",
        "options": [
          "Converges because $a_n\\to0$",
          "Diverges because $a_n\\to1$",
          "Diverges because $a_n\\to e^3$",
          "Converges because $a_{n+1}/a_n\\to1$"
        ],
        "correct": "B",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Examine a single term before choosing a comparison.",
        "setup": "Take logs and use $\\lim_{u\\to0}\\ln(1+u)/u=1$.",
        "steps": [
          "Take logs and use $\\lim_{u\\to0}\\ln(1+u)/u=1$.",
          "We have $\\ln a_n=n\\ln(1+3/n)-3\\to0$, so $a_n\\to1$.",
          "A convergent series must have terms tending to zero. This series diverges."
        ],
        "trap": "A ratio limit of one is inconclusive even when the term test decides the question.",
        "check": "Convert the limit of the logarithm back to the limit of the original term.",
        "objective": "Necessary or sufficient?"
      },
      {
        "key": "set-5",
        "title": "Two independent thresholds",
        "prompt": "For real $p$, when do both $\\sum_{n=2}^{\\infty}\\frac1{n(\\ln n)^p}$ and $\\sum_{n=2}^{\\infty}n^{p-3}$ converge?",
        "options": [
          "$1\\le p<2$",
          "$p>1$",
          "$1<p<2$",
          "$1<p\\le2$"
        ],
        "correct": "C",
        "difficulty": "Challenge",
        "minutes": 12,
        "sourceTag": "MATH 1020 · Original practice · Engineering set 1",
        "source": "Original practice. Topic alignment with MIT OCW 18.01SC, OpenStax Calculus 2 and Paul’s Online Math Notes. No past exam item reproduced.",
        "hint": "Use the Integral Test for the logarithmic series and a power threshold for the other.",
        "setup": "The first integrand is positive, continuous and eventually decreasing since $\\ln x+p>0$ eventually. Substitute $u=\\ln x$.",
        "steps": [
          "The first integrand is positive, continuous and eventually decreasing since $\\ln x+p>0$ eventually. Substitute $u=\\ln x$.",
          "The transformed tail $\\int_{\\ln2}^{\\infty}u^{-p}\\,du$ converges precisely for $p>1$.",
          "The second exponent in the denominator is $3-p$, which must exceed one. Thus $p<2$ and the intersection is $1<p<2$."
        ],
        "trap": "At one the transformed integral diverges logarithmically. At two the second sum is harmonic.",
        "check": "Check both boundary parameters separately for harmonic divergence.",
        "objective": "Two independent thresholds"
      }
    ]
  }
});
