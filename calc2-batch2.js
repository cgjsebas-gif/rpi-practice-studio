// Load after calc2-batch1.js and before calc2.js. Each item has one primary topic.
StudioCourses.extend("calculus-2",{
  "alternating": {
    "metadata": {
      "title": "Convergence tests and alternating series",
      "goal": "Choose a test that distinguishes absolute, conditional and divergent behavior.",
      "note": "First check the term limit. Test absolute values before applying the alternating test. A ratio or root limit of one is inconclusive.",
      "formula": "$\\lvert R_N\\rvert\\le b_{N+1}$",
      "term": "Remainder bound for alternating terms of decreasing magnitude tending to zero.",
      "condition": "Check eventual monotonicity and the limiting magnitude.",
      "use": "Certify truncation accuracy in an oscillating response model."
    },
    "items": [
      {
        "key": "study-1",
        "title": "A comparison with a shifted denominator",
        "prompt": "Classify $\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n^2+3n}$.",
        "options": [
          "Absolute convergence by comparison with $1/n^2$",
          "Conditional convergence because the absolute series is harmonic",
          "Divergence by the ratio test",
          "Divergence because the terms do not approach zero"
        ],
        "correct": "A",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "A comparison with a shifted denominator",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Inspect the unsigned terms first.",
        "setup": "Compare $1/(n^2+3n)$ with a reciprocal power.",
        "check": "Check the direction of the inequality after taking reciprocals.",
        "steps": [
          "For every positive index the absolute term is at most $1/n^2$.",
          "The bounding series converges, so the signed series converges absolutely."
        ],
        "trap": "Alternating signs alone do not establish conditional convergence.",
        "format": "classification",
        "expected": "absolute",
        "guide": "Enter absolute, conditional or divergent."
      },
      {
        "key": "study-2",
        "title": "When the ratio stalls",
        "prompt": "Classify $\\sum_{n=2}^{\\infty}(-1)^n\\frac{\\sqrt{n^2+4}}{n^2}$ and justify the conclusion.",
        "options": [
          "Absolute convergence by comparison with $1/n^2$",
          "Divergence by the ratio test",
          "Conditional convergence by alternating and limit comparison tests",
          "Divergence because the magnitudes do not vanish"
        ],
        "correct": "C",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "When the ratio stalls",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Factor out the dominant power under the radical.",
        "setup": "Write the magnitude as $b_n=\\sqrt{1+4/n^2}/n$.",
        "check": "Examine both factors for monotonicity, then compare with the harmonic series.",
        "steps": [
          "Both positive factors decrease and their product tends to zero. The alternating series converges.",
          "Since $nb_n\\to1$, the absolute series diverges by limit comparison with $1/n$. This is conditional convergence."
        ],
        "trap": "The radical grows like the index. Treating it as bounded changes the comparison power."
      },
      {
        "key": "study-3",
        "title": "Factorial competition",
        "prompt": "For $a_n=\\frac{(n!)^2}{(2n)!}3^n$, find the limit of $a_{n+1}/a_n$ and classify $\\sum_{n=1}^{\\infty}a_n$.",
        "options": [
          "$3/2$, divergent",
          "$3/4$, convergent",
          "$1/4$, convergent",
          "$3$, divergent"
        ],
        "correct": "B",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Factorial competition",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Write the next even factorial in terms of the current one.",
        "setup": "Expand $(2n+2)!$ before canceling factorials.",
        "check": "Count how many linear factors remain in each part of the ratio.",
        "steps": [
          "The consecutive ratio is $3(n+1)^2/((2n+2)(2n+1))$.",
          "The leading coefficients give $3/4<1$, so the series converges."
        ],
        "trap": "Advancing the even factorial introduces two factors. Keeping only one distorts the growth rate."
      },
      {
        "key": "study-4",
        "title": "A variable base raised to a square",
        "prompt": "Apply the Root Test to $\\sum_{n=1}^{\\infty}2^n(\\frac{n}{n+1})^{n^2}$. Give the root limit and verdict.",
        "options": [
          "$2$, divergent",
          "$0$, convergent",
          "$1$, inconclusive",
          "$2/e$, convergent"
        ],
        "correct": "D",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "A variable base raised to a square",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Taking a root still leaves a variable exponent.",
        "setup": "Take the positive $n$th root of the entire term.",
        "check": "Rewrite the powered fraction using $1+1/n$.",
        "steps": [
          "The root is $2(1+1/n)^{-n}$.",
          "Its limit is $2/e<1$, proving convergence."
        ],
        "trap": "Taking the limit of the base first ignores an indeterminate power."
      },
      {
        "key": "study-5",
        "title": "Guaranteed precision",
        "prompt": "For $\\sum_{n=1}^{\\infty}(-1)^{n+1}/(2n+1)^2$, find the least $N$ for which the standard next-term bound guarantees absolute error below $10^{-4}$. Does $S_N$ overestimate or underestimate?",
        "options": [
          "$50$, underestimate",
          "$49$, overestimate",
          "$49$, underestimate",
          "$48$, underestimate"
        ],
        "correct": "B",
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Guaranteed precision",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Use the index immediately following the last retained term.",
        "setup": "The magnitudes decrease to zero. Write the first omitted denominator in terms of $N$.",
        "check": "Check the strict inequality and the sign of the omitted term separately.",
        "steps": [
          "Require $1/(2N+3)^2<10^{-4}$, hence $2N+3>100$. The smallest integer is $49$.",
          "Term 50 is negative, so the remaining sum is negative and the partial sum overestimates."
        ],
        "trap": "Using the last retained magnitude instead of the first omitted one costs an unnecessary term."
      }
    ]
  },
  "power": {
    "metadata": {
      "title": "Power series and endpoints",
      "goal": "Compute radii and test each endpoint after every operation.",
      "note": "Find the open interval first. Check both boundary series by substitution. Differentiating or integrating preserves a positive radius but can change either endpoint.",
      "formula": "$\\sum_{n=0}^{\\infty}a_n(x-c)^n$",
      "term": "The center is c and the radius measures distance from c.",
      "condition": "Use termwise calculus in the open interval. Test boundary values separately.",
      "use": "Determine the range of a local sensor calibration."
    },
    "items": [
      {
        "key": "study-1",
        "title": "Shifted geometric expansion",
        "prompt": "Find the radius and real interval of convergence of $\\sum_{n=0}^{\\infty}((x+2)/3)^n$.",
        "options": [
          "$R=3$, $[-5,1]$",
          "$R=3$, $(-1,5)$",
          "$R=3$, $(-5,1)$",
          "$R=1/3$, $(-7/3,-5/3)$"
        ],
        "correct": "C",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Shifted geometric expansion",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Locate the center before finding the edges.",
        "setup": "Force the magnitude of the common ratio below one.",
        "check": "Test the terms themselves at the two candidate endpoints.",
        "steps": [
          "The inequality $-3<x+2<3$ gives $-5<x<1$ and radius three.",
          "At $-5$ the terms alternate between unit values. At $1$ they equal one. Neither tends to zero, so both endpoints fail."
        ],
        "trap": "The plus sign inside the power places the center at negative two.",
        "format": "interval",
        "expected": [
          3,
          -5,
          1
        ],
        "brackets": "()",
        "guide": "Enter radius and interval, for example 2; [0,4)."
      },
      {
        "key": "study-2",
        "title": "Sign reversal at the left edge",
        "prompt": "Find the radius and interval of $\\sum_{n=1}^{\\infty}\\frac{(-1)^n(x-3)^n}{2^n\\sqrt n}$.",
        "options": [
          "$R=2$, $(1,5]$",
          "$R=2$, $[1,5)$",
          "$R=2$, $(1,5)$",
          "$R=2$, $[1,5]$"
        ],
        "correct": "A",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Sign reversal at the left edge",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Track both sources of sign changes.",
        "setup": "Find where the absolute ratio tends to less than one.",
        "check": "At each boundary multiply the two sign factors before choosing a test.",
        "steps": [
          "The absolute ratio tends to $\\lvert x-3\\rvert/2$, giving radius two and interior $(1,5)$.",
          "At $1$ the signs cancel and $\\sum 1/\\sqrt n$ diverges. At $5$ the alternating magnitudes decrease to zero, so the interval is $(1,5]$."
        ],
        "trap": "The prefactor reverses which endpoint alternates.",
        "format": "interval",
        "expected": [
          2,
          1,
          5
        ],
        "brackets": "(]",
        "guide": "Enter radius and interval, for example 2; [0,4)."
      },
      {
        "key": "study-3",
        "title": "After differentiation",
        "prompt": "Let $F(x)=\\sum_{n=1}^{\\infty}(x-1)^n/(4^n n^2)$. Find the radius and interval of the termwise derivative series.",
        "options": [
          "$R=4$, $[-3,5]$",
          "$R=4$, $(-3,5)$",
          "$R=4$, $(-3,5]$",
          "$R=4$, $[-3,5)$"
        ],
        "correct": "D",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "After differentiation",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Differentiate the powers before testing endpoints.",
        "setup": "The differentiated term has exponent $n-1$. Keep the scale factor from the denominator.",
        "check": "Identify the surviving power of the index.",
        "steps": [
          "The derivative terms are $((x-1)/4)^{n-1}/(4n)$, giving radius four.",
          "At $-3$ the alternating harmonic multiple converges. At $5$ the positive harmonic multiple diverges, leaving $[-3,5)$."
        ],
        "trap": "Both original endpoints converge absolutely. The derivative loses one power of the index.",
        "format": "interval",
        "expected": [
          4,
          -3,
          5
        ],
        "brackets": "[)",
        "guide": "Enter radius and interval, for example 2; [0,4)."
      },
      {
        "key": "study-4",
        "title": "An integrated response",
        "prompt": "Integrate $\\sum_{n=1}^{\\infty}(t+1)^n/(2^n n)$ term by term from $-1$ to $x$. Find the new radius and interval.",
        "options": [
          "$R=2$, $[-3,1)$",
          "$R=2$, $[-3,1]$",
          "$R=2$, $(-3,1]$",
          "$R=2$, $(-3,1)$"
        ],
        "correct": "B",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "An integrated response",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Look for the extra denominator produced by integration.",
        "setup": "Integrate the power of $t+1$ and evaluate the lower bound.",
        "check": "Compare the two endpoint magnitudes to a convergent reciprocal power.",
        "steps": [
          "The integrated term is $(x+1)^{n+1}/(2^n n(n+1))$. The radius remains two.",
          "At $-3$ the term is $2(-1)^{n+1}/(n(n+1))$. At $1$ it is $2/(n(n+1))$. Both converge absolutely by comparison with $2/n^2$, giving $[-3,1]$."
        ],
        "trap": "Retaining the original right endpoint exclusion overlooks the extra factor from integration.",
        "format": "interval",
        "expected": [
          2,
          -3,
          1
        ],
        "brackets": "[]",
        "guide": "Enter radius and interval, for example 2; [0,4)."
      },
      {
        "key": "study-5",
        "title": "Sparse even powers",
        "prompt": "Find the radius and real interval for $\\sum_{n=2}^{\\infty}\\frac{(-1)^n(x-2)^{2n}}{9^n\\ln n}$.",
        "options": [
          "$R=9$, $[-7,11]$",
          "$R=3$, $[-1,5)$",
          "$R=3$, $(-1,5)$",
          "$R=3$, $[-1,5]$"
        ],
        "correct": "D",
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Sparse even powers",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Treat the squared displacement as one variable.",
        "setup": "Apply the ratio test and then solve the inequality in the original variable.",
        "check": "At both edges consider what an even exponent does to a negative base.",
        "steps": [
          "The absolute ratio tends to $(x-2)^2/9$ because $\\ln n/\\ln(n+1)\\to1$. Thus the radius is three.",
          "At $-1$ the factor $(-3)^{2n}/9^n$ equals one. At $5$ the same holds for $3^{2n}/9^n$. Both yield the alternating series with decreasing magnitudes $1/\\ln n\\to0$, so both endpoints belong."
        ],
        "trap": "The left endpoint does not reverse alternating signs when every displacement power is even.",
        "format": "interval",
        "expected": [
          3,
          -1,
          5
        ],
        "brackets": "[]",
        "guide": "Enter radius and interval, for example 2; [0,4)."
      }
    ]
  },
  "taylor": {
    "metadata": {
      "title": "Taylor series and error bounds",
      "goal": "Build expansions, identify the first surviving power and bound truncation error.",
      "note": "Substitute into known series before truncating. Keep enough terms to resolve cancellation. For the Lagrange bound maximize the absolute next derivative over the full interval.",
      "formula": "$\\lvert R_n(x)\\rvert\\le\\frac{M\\lvert x-a\\rvert^{n+1}}{(n+1)!}$",
      "term": "M bounds the absolute derivative of order n plus one between a and x.",
      "condition": "Use a differentiable expansion with a bounded next derivative.",
      "use": "Estimate errors in nonlinear response approximations."
    },
    "items": [
      {
        "key": "study-1",
        "title": "A filtered exponential",
        "prompt": "Find the coefficient of $x^6$ in the Maclaurin series of $x^2 e^{-3x}$.",
        "options": [
          "$27/8$",
          "$-27/8$",
          "$81/720$",
          "$81$"
        ],
        "correct": "A",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "A filtered exponential",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Account for the outside power before choosing an index.",
        "setup": "Write the general term as $x^2(-3x)^k/k!$.",
        "check": "Check parity before evaluating the factorial.",
        "steps": [
          "Matching exponents requires $k+2=6$, so $k=4$.",
          "The coefficient is $(-3)^4/4!=81/24=27/8$."
        ],
        "trap": "The factorial uses the exponential series index, not the final exponent.",
        "mathKey": "27/8"
      },
      {
        "key": "study-2",
        "title": "Recovering a logarithm",
        "prompt": "Starting from the geometric expansion of $1/(1-x)$, find the coefficient of $x^8$ in $\\ln(1+x^2)/(1-x)$.",
        "options": [
          "$-1/4$",
          "$25/12$",
          "$7/12$",
          "$5/6$"
        ],
        "correct": "C",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Recovering a logarithm",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Any eligible even logarithm power can contribute.",
        "setup": "Integrate the geometric expansion for $1/(1+t)$ and substitute $t=x^2$.",
        "check": "Match each logarithm power with the complementary geometric power.",
        "steps": [
          "The logarithm contributes $x^2-x^4/2+x^6/3-x^8/4$ through degree eight.",
          "The geometric coefficients are all one, giving $1-1/2+1/3-1/4=7/12$."
        ],
        "trap": "Taking just the degree-eight logarithm term misses three lower-degree products.",
        "mathKey": "7/12"
      },
      {
        "key": "study-3",
        "title": "Fifth-order cancellation",
        "prompt": "Evaluate $\\lim_{x\\to0}\\frac{\\sin x-x\\cos x-x^3/3}{x^5}$.",
        "options": [
          "$1/30$",
          "$-1/30$",
          "$1/120$",
          "$-1/24$"
        ],
        "correct": "B",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Fifth-order cancellation",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Keep the cosine expansion through degree four.",
        "setup": "Place the series for sine and for $x\\cos x$ in columns by degree.",
        "check": "Subtract the entire second column, including its fifth-degree contribution.",
        "steps": [
          "The linear terms cancel and the cubic coefficient is $-1/6+1/2=1/3$, canceled by the explicit cubic.",
          "The fifth-degree coefficient is $1/120-1/24=-1/30$. Higher powers vanish after division and passage to the limit."
        ],
        "trap": "Keeping only the fifth-order sine term misses the outside factor of the cosine.",
        "mathKey": "-1/30"
      },
      {
        "key": "study-4",
        "title": "A Gaussian integral without a primitive in elementary functions",
        "prompt": "Approximate $\\int_0^{1/2}e^{-x^2}\\,dx$ using the first three nonzero series terms. Give the estimate and first omitted integrated term magnitude, in that order.",
        "options": [
          "$443/960,1/768$",
          "$11/24,1/320$",
          "$223/480,1/5376$",
          "$443/960,1/5376$"
        ],
        "correct": "D",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "A Gaussian integral without a primitive in elementary functions",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Integrate each power before measuring the error.",
        "setup": "Use $1-x^2+x^4/2-x^6/6$ through the first omitted term.",
        "check": "Include the incremented exponent in every integrated denominator.",
        "steps": [
          "The exponential series converges uniformly on this interval. The estimate is $1/2-1/24+1/320=443/960$.",
          "The next magnitude is $(1/2)^7/(6\\cdot7)=1/5376$. The integrated terms decrease in magnitude, so this bounds the error."
        ],
        "trap": "The value of the omitted integrand at the upper endpoint is not its integrated contribution.",
        "format": "tuple",
        "expected": [
          0.46145833333333336,
          0.00018601190476190475
        ],
        "guide": "Enter 2 comma-separated numbers in the requested order."
      },
      {
        "key": "study-5",
        "title": "Two independent error budgets",
        "prompt": "Approximate $e^{1/2}+\\arctan(1/2)$ using the degree-four Maclaurin polynomial for the exponential and degree five for arctangent. With $e^{1/2}<5/3$, find the sum of the Lagrange bound using $M=5/3$ and the alternating next-term bound, respectively applied to the two functions.",
        "options": [
          "$1/3840+1/896$",
          "$1/2304+1/896$",
          "$1/2304+1/160$",
          "$1/2304+1/128$"
        ],
        "correct": "B",
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Two independent error budgets",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Use a separate remainder theorem for each expansion.",
        "setup": "The next exponential degree is five. Arctangent has only odd powers.",
        "check": "For each bound use the denominator belonging to the first omitted power.",
        "steps": [
          "The exponential bound is $(5/3)(1/2)^5/5!=1/2304$.",
          "The arctangent terms alternate and decrease at one half, so the next magnitude is $(1/2)^7/7=1/896$. Add the two bounds to obtain $1/2304+1/896$."
        ],
        "trap": "Using the derivative at zero as a maximum underestimates the exponential remainder.",
        "mathKey": "1/2304+1/896"
      }
    ]
  },
  "vectors": {
    "metadata": {
      "title": "Vectors, space curves and geometry",
      "goal": "Use projections, normals and velocity to describe geometry and motion in space.",
      "note": "Complete squares for spheres and inspect coordinate traces for quadrics. A cross product supplies a normal to two independent directions. Integrate velocity componentwise and use the initial position.",
      "formula": "$\\vec T(t)=\\frac{\\vec r'(t)}{\\lVert\\vec r'(t)\\rVert}$",
      "term": "The unit tangent gives direction. Speed is the norm of velocity.",
      "condition": "The tangent requires nonzero velocity. A plane normal must be nonzero.",
      "use": "Find a tool path, its direction and the distance traveled.",
      "requires": [
        "polar"
      ]
    },
    "items": [
      {
        "key": "study-1",
        "title": "Sphere clearance",
        "prompt": "A spherical enclosure satisfies $x^2+y^2+z^2-4x+6y-2z=11$. Find the shortest distance from $P=(8,5,1)$ to its surface.",
        "options": [
          "$10$",
          "$15$",
          "$5$",
          "$10-\\sqrt{11}$"
        ],
        "correct": "C",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "Sphere clearance",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Complete one square for each coordinate.",
        "setup": "Measure the distance to the center first, then decide whether the point is inside.",
        "check": "Remember to balance the constants added in completing the squares.",
        "steps": [
          "The equation becomes $(x-2)^2+(y+3)^2+(z-1)^2=25$, so the center is $(2,-3,1)$ and radius five.",
          "The displacement to the point is $(6,8,0)$ of length ten. Subtract the radius to obtain five."
        ],
        "trap": "The original right side is not the squared radius until the linear terms are removed.",
        "mathKey": "5"
      },
      {
        "key": "study-2",
        "title": "Plane through a guide line",
        "prompt": "A plane contains the line $(x,y,z)=(1,0,2)+t(1,2,-1)$ and the point $(1,1,3)$. Which is its equation?",
        "options": [
          "$3x-y+z=5$",
          "$3x+y+z=5$",
          "$3x-y+z=0$",
          "$x+2y-z=-1$"
        ],
        "correct": "A",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Plane through a guide line",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Construct two independent in-plane directions.",
        "setup": "Subtract the line base point from the off-line point. Cross that displacement with the line direction in either order.",
        "check": "Verify that the normal has zero dot product with both directions.",
        "steps": [
          "The directions are $(1,2,-1)$ and $(0,1,1)$. Their cross product in this order is $(3,-1,1)$.",
          "Dotting the normal with the base point gives five, so $3x-y+z=5$."
        ],
        "trap": "A direction along the line is not a normal to a plane containing the line."
      },
      {
        "key": "study-3",
        "title": "A quadric cut by a plane",
        "prompt": "For $x^2/4+y^2/9-z^2=1$, identify the surface and give the area enclosed by its trace at $z=\\sqrt3$.",
        "options": [
          "Two-sheet hyperboloid, $24\\pi$",
          "One-sheet hyperboloid, $6\\pi$",
          "Elliptic cone, $18\\pi$",
          "One-sheet hyperboloid, $24\\pi$"
        ],
        "correct": "D",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "A quadric cut by a plane",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Look for a nonempty waist at height zero.",
        "setup": "Move the vertical term to the right and normalize the selected trace to one.",
        "check": "Use semiaxes, not their squares, in the ellipse area.",
        "steps": [
          "Every horizontal section has positive right side $1+z^2$, with a minimum at zero. The surface is a one-sheet hyperboloid.",
          "At the specified height the right side is four. The semiaxes are four and six, so the area is $24\\pi$."
        ],
        "trap": "The waist has area $6\\pi$, but both semiaxes double at the requested height."
      },
      {
        "key": "study-4",
        "title": "Reconstruct a trajectory",
        "prompt": "A probe has $\\vec r(0)=(1,0,-1)$ and $\\vec v(t)=(2t,2,3t^2)$. Find $\\vec r(1)$ followed by the unit tangent $\\vec T(1)$.",
        "options": [
          "$(1,2,1)$ and $(2,2,3)/\\sqrt{17}$",
          "$(2,2,0)$ and $(2,2,3)/\\sqrt{17}$",
          "$(2,2,0)$ and $(1,1,0)/\\sqrt2$",
          "$(3,2,2)$ and $(2,2,3)/17$"
        ],
        "correct": "B",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Reconstruct a trajectory",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Position and direction use different operations on velocity.",
        "setup": "Integrate each velocity component from zero to one. Normalize the final velocity separately.",
        "check": "Add the initial position once and verify the tangent has norm one.",
        "steps": [
          "The integrated displacement is $(1,2,1)$, so the final position is $(2,2,0)$.",
          "The final velocity is $(2,2,3)$ of norm $\\sqrt{17}$, giving $(2,2,3)/\\sqrt{17}$."
        ],
        "trap": "Normalizing the position gives a radial direction that need not be tangent.",
        "format": "tuple",
        "expected": [
          2,
          2,
          0,
          0.48507125007266594,
          0.48507125007266594,
          0.7276068751089989
        ],
        "guide": "Enter 6 comma-separated numbers in the requested order."
      },
      {
        "key": "study-5",
        "title": "Variable-pitch spiral",
        "prompt": "Find the exact distance traveled along $\\vec r(t)=(t\\cos t,t\\sin t,t^2/2)$ for $0\\le t\\le2$.",
        "options": [
          "$3$",
          "$3+\\frac{\\ln(3+2\\sqrt2)}{\\sqrt2}$",
          "$3+\\frac{\\ln(3+2\\sqrt2)}{2\\sqrt2}$",
          "$2\\sqrt2$"
        ],
        "correct": "C",
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Variable-pitch spiral",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Differentiate both rotating coordinates using the product rule.",
        "setup": "Expand the squared velocity before taking a square root.",
        "check": "The mixed sine-cosine terms cancel. A scaled tangent substitution handles the remaining radical.",
        "steps": [
          "Velocity is $(\\cos t-t\\sin t,\\sin t+t\\cos t,t)$. Squaring and adding gives $1+2t^2$.",
          "Set $u=\\sqrt2 t$. The length is $\\int_0^{2\\sqrt2}\\sqrt{1+u^2}\\,du/\\sqrt2$. A primitive before scaling is $(u\\sqrt{1+u^2}+\\ln(u+\\sqrt{1+u^2}))/2$.",
          "The lower value vanishes. The upper value after scaling is $3+\\ln(3+2\\sqrt2)/(2\\sqrt2)$."
        ],
        "trap": "The straight displacement $2\\sqrt2$ ignores the winding of the track.",
        "mathKey": "3+ln(3+2*sqrt(2))/(2*sqrt(2))"
      }
    ],
    "newUnit": true
  },
  "partials": {
    "metadata": {
      "title": "Multivariable functions and partial derivatives",
      "goal": "Analyze domains, limits, local planes and coupled rates.",
      "note": "A level curve fixes the output. Compare paths to disprove a limit. Differentiate with other coordinates held fixed and include every dependency in a total derivative.",
      "formula": "$dz=f_x\\,dx+f_y\\,dy$",
      "term": "The differential is the linear part of the change in z.",
      "condition": "Linearization requires differentiability at the base point. Continuous mixed partials near it suffice for equality of mixed orders.",
      "use": "Estimate sensor readings and rates when several inputs change together.",
      "requires": [
        "vectors"
      ]
    },
    "items": [
      {
        "key": "study-1",
        "title": "A restricted sensor field",
        "prompt": "Let $f(x,y)=\\ln(9-x^2-4y^2)$. Which pair describes its domain and the level $f=\\ln5$?",
        "options": [
          "$x^2+4y^2<9$ and $x^2+4y^2=4$",
          "$x^2+4y^2\\le9$ and $x^2+4y^2=4$",
          "$x^2+4y^2<9$ and $x^2+4y^2=5$",
          "$x^2+4y^2>9$ and $x^2+4y^2=14$"
        ],
        "correct": "A",
        "difficulty": "Foundational",
        "minutes": 4,
        "objective": "A restricted sensor field",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "The logarithm requires a strictly positive argument.",
        "setup": "Use one inequality for the domain and one equation for the level.",
        "check": "Exponentiate the level equation before rearranging it.",
        "steps": [
          "The argument is positive precisely when $x^2+4y^2<9$.",
          "To obtain $\\ln5$, the argument must be five. Rearranging gives $x^2+4y^2=4$."
        ],
        "trap": "Including the outer ellipse would require a logarithm of zero."
      },
      {
        "key": "study-2",
        "title": "A limit that passes every straight-line test",
        "prompt": "For $f(x,y)=x^2y/(x^4+y^2)$ away from the origin, determine the limit at the origin and justify it.",
        "options": [
          "Zero because every line gives zero",
          "One half because $y=x^2$ gives one half",
          "Zero because the numerator has degree three and the denominator has a quadratic term",
          "Does not exist because $y=0$ and $y=x^2$ give different limits"
        ],
        "correct": "D",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "A limit that passes every straight-line test",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Balance the two terms in the denominator.",
        "setup": "Compare the horizontal axis with a path $y=kx^2$.",
        "check": "Cancel a common power before taking the limit on the curved path.",
        "steps": [
          "Along $y=0$ the value is zero. Along $y=kx^2$ it is $k/(1+k^2)$ for nonzero $x$.",
          "Taking $k=1$ gives one half, different from zero. The limit does not exist."
        ],
        "trap": "Agreement on every straight line cannot establish a multivariable limit."
      },
      {
        "key": "study-3",
        "title": "Competing mixed orders",
        "prompt": "Let $f=x^2e^{xy}+y^3$. At $(1,0)$ find $(f_x,f_{xy},f_{yx})$, differentiating left to right in the subscripts.",
        "options": [
          "$(2,2,2)$",
          "$(2,3,3)$",
          "$(2,3,2)$",
          "$(0,1,1)$"
        ],
        "correct": "B",
        "difficulty": "Exam-Level",
        "minutes": 7,
        "objective": "Competing mixed orders",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Retain the variables until after taking all requested derivatives.",
        "setup": "Compute the first partials separately and check whether Clairaut’s theorem applies.",
        "check": "Include the derivative of the exponential when differentiating the product.",
        "steps": [
          "We have $f_x=(2x+x^2y)e^{xy}$, so $f_x(1,0)=2$. Also $f_y=x^3e^{xy}+3y^2$.",
          "Differentiating the latter in $x$ gives $(3x^2+x^3y)e^{xy}$, equal to three at the point. All derivatives are continuous, so the other mixed order also gives three."
        ],
        "trap": "Substituting zero for the second coordinate too early removes terms needed for the mixed derivative.",
        "format": "tuple",
        "expected": [
          2,
          3,
          3
        ],
        "guide": "Enter 3 comma-separated numbers in the requested order."
      },
      {
        "key": "study-4",
        "title": "Tangent-plane estimate",
        "prompt": "Use the tangent plane to $z=\\sqrt{4+x^2+2y^2}$ at $(2,2)$ to approximate the height at $(2.04,1.97)$.",
        "options": [
          "$4.05$",
          "$4.01$",
          "$3.99$",
          "$3.98$"
        ],
        "correct": "C",
        "difficulty": "Exam-Level",
        "minutes": 8,
        "objective": "Tangent-plane estimate",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Keep the second increment signed.",
        "setup": "Find the base height and both slopes, then form the linear change.",
        "check": "The derivative of the second squared term includes its coefficient.",
        "steps": [
          "At the base the height is four, with slopes $x/z=1/2$ and $2y/z=1$. The plane is $z=4+(x-2)/2+(y-2)$.",
          "The predicted change is $0.04/2-0.03=-0.01$, yielding $3.99$."
        ],
        "trap": "Taking the magnitude of the negative increment changes a decrease into an increase.",
        "mathKey": "3.99"
      },
      {
        "key": "study-5",
        "title": "Coupled acceleration of a reading",
        "prompt": "Let $z=x^2y+\\ln y$ along $x=t^2+1$, $y=e^{2t}$. Find $d^2z/dt^2$ at $t=0$ using the multivariable chain rule.",
        "options": [
          "$4$",
          "$12$",
          "$0$",
          "$8$"
        ],
        "correct": "D",
        "difficulty": "Challenge",
        "minutes": 12,
        "objective": "Coupled acceleration of a reading",
        "sourceTag": "MATH 1020 · Original practice · Engineering set 2",
        "source": "Original practice aligned with RPI MATH 1020. Topic references include OpenStax Calculus 2 and 3, MIT OCW and Paul’s Online Math Notes.",
        "hint": "Second derivatives include changes in both the gradient and the input rates.",
        "setup": "Differentiate $z'=z_x x'+z_y y'$ once more. Retain the input accelerations.",
        "check": "Evaluate each factor at zero only after forming all product terms.",
        "steps": [
          "At $(1,1)$ the gradient is $(2,2)$. The input rates are $(0,2)$ and accelerations $(2,4)$.",
          "Since $x'=0$, only $z_{yy}(y')^2$ survives among the second-partial terms. With $z_{yy}=-1/y^2$ this gives $-4$.",
          "The acceleration terms add $2(2)+2(4)=12$. The total is $-4+12=8$."
        ],
        "trap": "Using only the gradient times input acceleration misses the curvature of the logarithm.",
        "mathKey": "8"
      }
    ],
    "newUnit": true
  }
});
