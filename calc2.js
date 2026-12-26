StudioCourses.register({
  "name": "Calculus II",
  "slug": "calculus-2",
  "icon": "∫",
  "code": "MATH 1020",
  "tool": "math",
  "units": [
    {
      "key": "parts",
      "title": "Integration by parts",
      "requires": [],
      "goal": "Reduce an inverse-trig integral to a rational one.",
      "note": "Choose the factor whose derivative removes the inverse function. Keep boundary terms until both endpoints are evaluated.",
      "formula": "$\\int u\\,dv=uv-\\int v\\,du$",
      "term": "Boundary term: evaluate uv at the upper endpoint and subtract its lower value.",
      "condition": "Use differentiable factors on the full integration interval.",
      "use": "Separate an accumulated response from its rate of change.",
      "items": [
        {
          "key": "01",
          "title": "An inverse tangent moment",
          "prompt": "Evaluate $\\int_{0}^{1}x\\arctan(x)\\,dx$ exactly.",
          "options": [
            "$\\frac{\\pi}{8}-\\frac{1}{2}$",
            "$\\frac{\\pi}{4}-\\frac{1}{2}$",
            "$\\frac{1}{2}$",
            "$\\frac{\\pi}{4}-1$"
          ],
          "correct": "B",
          "hint": "Differentiate the inverse tangent rather than integrating it.",
          "setup": "Take $u=\\arctan(x)$ and $dv=x\\,dx$. Keep the factor of one half.",
          "check": "Rewrite the rational remainder as a constant minus a reciprocal quadratic.",
          "steps": [
            "The boundary term is $\\frac{\\pi}{8}$. Subtract half the integral of $\\frac{x^2}{1+x^2}$.",
            "Write the fraction as $1-\\frac{1}{1+x^2}$. Its integral from 0 to 1 is $1-\\frac{\\pi}{4}$.",
            "Subtract half of that result to get $\\frac{\\pi}{4}-\\frac{1}{2}$."
          ],
          "trap": "Dropping the reciprocal term loses a second contribution involving π."
        }
      ]
    },
    {
      "key": "trig",
      "title": "Trigonometric substitution",
      "requires": [],
      "goal": "Convert a radical integral into a trigonometric moment.",
      "note": "For a difference of squares use sine, then transform the bounds before integrating.",
      "formula": "$x=a\\sin\\theta,\\, dx=a\\cos\\theta\\,d\\theta$",
      "term": "Reference angle: choose a branch where cosine is nonnegative.",
      "condition": "Here a is positive and the angle is between −π/2 and π/2.",
      "use": "Evaluate moments of a circular cross section.",
      "items": [
        {
          "key": "01",
          "title": "Moment of a circular arc",
          "prompt": "Find $\\int_{0}^{\\sqrt{2}}\\frac{x^2}{\\sqrt{4-x^2}}\\,dx$.",
          "options": [
            "$\\frac{\\pi}{4}-\\frac{1}{2}$",
            "$\\frac{\\pi}{2}+1$",
            "$\\pi$",
            "$\\frac{\\pi}{2}-1$"
          ],
          "correct": "D",
          "hint": "The radical and the differential share a cosine.",
          "setup": "Set $x=2\\sin\\theta$. Convert the upper bound using the principal inverse sine.",
          "check": "Use the half-angle identity and check the coefficient of the double angle.",
          "steps": [
            "The bounds become 0 and π/4. The radical cancels the cosine factor in dx.",
            "Integrate $4\\sin^2\\theta=2-2\\cos(2\\theta)$ to get $2\\theta-\\sin(2\\theta)$.",
            "At π/4 this is π/2 − 1. The lower value vanishes."
          ],
          "trap": "Using π/2 as the upper angle integrates all the way to x = 2."
        }
      ]
    },
    {
      "key": "fractions",
      "title": "Partial fractions",
      "requires": [],
      "goal": "Resolve a repeated linear factor alongside an irreducible quadratic.",
      "note": "Include every power of a repeated factor and allow a linear numerator over each quadratic.",
      "formula": "$\\frac{A}{x-1}+\\frac{B}{(x-1)^2}+\\frac{Cx+D}{x^2+1}$",
      "term": "Multiplicity: the number of copies of a factor in the denominator.",
      "condition": "Divide first if the numerator degree reaches the denominator degree.",
      "use": "Decompose transfer functions into simpler responses.",
      "items": [
        {
          "key": "01",
          "title": "Four linked coefficients",
          "prompt": "For $\\frac{2x+2}{(x-1)^2(x^2+1)}=\\frac{A}{x-1}+\\frac{B}{(x-1)^2}+\\frac{Cx+D}{x^2+1}$, choose (A, B, C, D).",
          "options": [
            "(−1, 2, 1, 1)",
            "(1, 2, −1, 1)",
            "(−1, 2, 1, −1)",
            "(0, 2, 0, 0)"
          ],
          "correct": "C",
          "hint": "Multiply through by the entire denominator before substituting x = 1.",
          "setup": "Differentiate the cleared identity once at x = 1 to isolate A after finding B.",
          "check": "Compare the cubic and constant coefficients to determine C and D.",
          "steps": [
            "At x = 1 the cleared equation gives 4 = 2B, so B = 2.",
            "Differentiating there gives 2 = 2A + 2B, so A = −1.",
            "The cubic coefficient gives A + C = 0. The constant gives −A + B + D = 2, hence C = 1 and D = −1."
          ],
          "trap": "A repeated pole needs both first and second powers in its decomposition."
        }
      ]
    },
    {
      "key": "improper",
      "title": "Improper integrals",
      "requires": [],
      "goal": "Evaluate an integral with two independent improper endpoints.",
      "note": "Split at an interior point and require each one-sided limit to exist separately.",
      "formula": "$\\int_{1}^{\\infty}f(x)\\,dx=\\lim_{b\\to\\infty}\\int_{1}^{b}f(x)\\,dx$",
      "term": "Improper endpoint: a singularity or an infinite bound.",
      "condition": "Convergence at one endpoint cannot compensate for divergence at the other.",
      "use": "Test whether a rate yields finite cumulative exposure.",
      "items": [
        {
          "key": "01",
          "title": "Two bad endpoints",
          "prompt": "Determine convergence and value of $\\int_{0}^{\\infty}\\frac{1}{\\sqrt{x}(1+x)}\\,dx$.",
          "options": [
            "Converges to π",
            "Converges to π/2",
            "Diverges at zero",
            "Diverges at infinity"
          ],
          "correct": "A",
          "hint": "A square-root singularity can be integrable.",
          "setup": "Work on finite positive bounds. Let $u=\\sqrt{x}$ and include the differential.",
          "check": "Track the factor from dx and take each endpoint limit separately.",
          "steps": [
            "On [a,b] with a positive, x = u² gives the integrand $2/(1+u^2)$ in u.",
            "The antiderivative is $2\\arctan(u)$. Split at 1 and take limits at zero and infinity separately.",
            "The lower and upper pieces each give π/2, so the total is π."
          ],
          "trap": "Omitting the factor 2 from dx halves the result."
        }
      ]
    },
    {
      "key": "volume",
      "title": "Solids of revolution",
      "requires": [],
      "goal": "Construct cylindrical shells about a shifted vertical axis.",
      "note": "Radius measures distance to the axis. Height is the difference between the top and bottom curves.",
      "formula": "$V=2\\pi\\int_{a}^{b}r(x)h(x)\\,dx$",
      "term": "Shell: a thin cylindrical layer of circumference 2πr.",
      "condition": "The axis lies outside the interior of the region and shells do not overlap.",
      "use": "Estimate material volume in an axisymmetric vessel.",
      "items": [
        {
          "key": "01",
          "title": "Offset rotation",
          "prompt": "Rotate the region between $y=x$ and $y=x^2$ about $x=2$. What volume results?",
          "options": [
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{5\\pi}{6}$"
          ],
          "correct": "B",
          "hint": "Sketch the region before deciding how far a vertical slice travels.",
          "setup": "Find the two intersections. Measure from x to the line x = 2.",
          "check": "Multiply the shell circumference by the vertical height and integrate over x.",
          "steps": [
            "The intersections are 0 and 1. On that interval the height is $x-x^2$ and the radius is $2-x$.",
            "The volume is $2\\pi\\int_0^1(2x-3x^2+x^3)\\,dx$.",
            "The polynomial integral is 1 − 1 + 1/4, giving π/2."
          ],
          "trap": "Using x as the radius rotates the region about the wrong axis."
        }
      ]
    },
    {
      "key": "comparison",
      "title": "Positive series and comparison",
      "requires": [
        "improper"
      ],
      "goal": "Choose a useful comparison when the ratio test is inconclusive.",
      "note": "Compare dominant powers and confirm a finite positive ratio to a known series.",
      "formula": "$\\lim_{n\\to\\infty}\\frac{a_n}{b_n}=L$",
      "term": "Limit comparison: positive sequences with 0 < L < ∞ share convergence behavior.",
      "condition": "Both sequences must be eventually positive.",
      "use": "Decide if a long sequence of corrections has a finite total.",
      "items": [
        {
          "key": "01",
          "title": "A misleading ratio",
          "prompt": "Which conclusion and justification are valid for $\\sum_{n=1}^{\\infty}\\frac{\\sqrt{n^2+4}}{n^2+3}$?",
          "options": [
            "Converges because successive terms have ratio tending to 1",
            "Converges by comparison with 1/n²",
            "Diverges because the terms approach 1",
            "Diverges by limit comparison with 1/n"
          ],
          "correct": "D",
          "hint": "Estimate the order of the square root first.",
          "setup": "Multiply a typical term by n and divide numerator and denominator by n².",
          "check": "Distinguish a term tending to zero from a convergent sum.",
          "steps": [
            "The numerator grows like n and the denominator like n².",
            "The ratio to 1/n is $\\frac{\\sqrt{1+4/n^2}}{1+3/n^2}$, which tends to 1.",
            "The harmonic series diverges, so the given series diverges too."
          ],
          "trap": "A ratio-test limit of 1 decides neither convergence nor divergence."
        }
      ]
    },
    {
      "key": "alternating",
      "title": "Conditional convergence",
      "requires": [
        "comparison"
      ],
      "goal": "Test signed and absolute convergence separately.",
      "note": "Alternating magnitudes must eventually decrease to zero. Examine the positive series independently.",
      "formula": "$|R_N|\\le b_{N+1}$",
      "term": "Remainder: the sum after truncating at N terms.",
      "condition": "The next-term bound requires decreasing alternating magnitudes tending to zero.",
      "use": "Control oscillating truncation errors.",
      "items": [
        {
          "key": "01",
          "title": "Slowly shrinking oscillations",
          "prompt": "Classify $\\sum_{n=2}^{\\infty}(-1)^n\\frac{\\ln n}{n}$ and justify the classification.",
          "options": [
            "Absolute convergence since ln n grows more slowly than n",
            "Divergence because the first few magnitudes increase",
            "Conditional convergence by eventual decrease and divergent absolute sum",
            "Divergence since the absolute sum diverges"
          ],
          "correct": "C",
          "hint": "A finite number of early terms has no effect on convergence.",
          "setup": "Differentiate ln(x)/x. For the absolute sum compare with 1/n once ln n exceeds 1.",
          "check": "Check the limiting magnitude as well as its derivative.",
          "steps": [
            "The magnitude tends to zero. Its derivative $(1-\\ln x)/x^2$ is negative for x greater than e.",
            "The alternating series therefore converges.",
            "For n at least 3, ln(n)/n exceeds 1/n, so the absolute series diverges."
          ],
          "trap": "Requiring decrease from the very first term discards valid alternating series."
        }
      ]
    },
    {
      "key": "power",
      "title": "Power series and endpoints",
      "requires": [
        "alternating"
      ],
      "goal": "Find the radius and independently classify both endpoints.",
      "note": "Solve the strict ratio inequality first. Substitute each boundary value into the original series.",
      "formula": "$|x-a|<R$",
      "term": "Radius: distance from the center to either boundary.",
      "condition": "The open interval alone does not determine endpoint inclusion.",
      "use": "Locate the usable range of a series approximation.",
      "items": [
        {
          "key": "01",
          "title": "Which end survives?",
          "prompt": "For $\\sum_{n=1}^{\\infty}\\frac{(-1)^n(x-2)^n}{n3^n}$, find R and the exact interval of convergence.",
          "options": [
            "R = 3, (−1,5]",
            "R = 3, [−1,5)",
            "R = 3, (−1,5)",
            "R = 3, [−1,5]"
          ],
          "correct": "A",
          "hint": "Track both sign factors when plugging in the left endpoint.",
          "setup": "Set the absolute ratio limit |x−2|/3 below 1. Then substitute each endpoint.",
          "check": "Identify where signs cancel and where they alternate.",
          "steps": [
            "The strict inequality gives −1 < x < 5 and radius 3.",
            "At −1 the two factors of (−1)ⁿ cancel, giving the divergent harmonic series.",
            "At 5 the alternating harmonic series converges, so the interval is (−1,5]."
          ],
          "trap": "Forgetting the original alternating factor reverses which endpoint is included."
        }
      ]
    },
    {
      "key": "taylor",
      "title": "Maclaurin series and remainder",
      "requires": [
        "power"
      ],
      "goal": "Bound the error of a polynomial using a derivative maximum.",
      "note": "Use the first omitted derivative order and maximize its magnitude over the entire interval.",
      "formula": "$|R_n(x)|\\le\\frac{M|x|^{n+1}}{(n+1)!}$",
      "term": "M: an upper bound for the absolute derivative of order n + 1.",
      "condition": "The required derivative must exist and be bounded between the center and evaluation point.",
      "use": "Choose a polynomial degree for a numerical tolerance.",
      "items": [
        {
          "key": "01",
          "title": "Certifying an exponential",
          "prompt": "Use the degree-3 Maclaurin polynomial for $e^{-2x}$ at $x=1/4$. Which pair gives the approximation and the Lagrange bound from the exact maximum of the fourth derivative magnitude?",
          "options": [
            "29/48 and 1/6144",
            "79/48 and 1/384",
            "29/48 and 1/48",
            "29/48 and 1/384"
          ],
          "correct": "D",
          "hint": "Substitute −1/2 into the cubic expansion of the exponential.",
          "setup": "Compute the fourth derivative with respect to x before bounding it on [0,1/4].",
          "check": "Check the factorial and the chain rule independently.",
          "steps": [
            "The cubic gives $1-1/2+1/8-1/48=29/48$.",
            "The fourth derivative is $16e^{-2x}$, whose maximum on the interval is 16 at zero.",
            "The bound is $16(1/4)^4/24=1/384$."
          ],
          "trap": "Bounding the fourth derivative at the right endpoint underestimates the required maximum."
        }
      ]
    },
    {
      "key": "polar",
      "title": "Parametric and polar curves",
      "requires": [
        "trig"
      ],
      "goal": "Determine a polar tangent from its Cartesian parametrization.",
      "note": "Differentiate both coordinate products with respect to the angle before taking the slope ratio.",
      "formula": "$\\frac{dy}{dx}=\\frac{r'\\sin\\theta+r\\cos\\theta}{r'\\cos\\theta-r\\sin\\theta}$",
      "term": "Polar radius: signed distance used in x = r cos θ and y = r sin θ.",
      "condition": "The ratio assumes dx/dθ is nonzero at the requested angle.",
      "use": "Find the tangent direction of a rotating trajectory.",
      "items": [
        {
          "key": "01",
          "title": "A moving radius",
          "prompt": "For $r=2+\\cos\\theta$, determine the Cartesian tangent slope at $\\theta=\\pi/2$.",
          "options": [
            "−1",
            "1/2",
            "−1/2",
            "2"
          ],
          "correct": "B",
          "hint": "The radial derivative is only one part of the velocity.",
          "setup": "Use x = r cos θ and y = r sin θ. Apply the product rule to both.",
          "check": "Evaluate the coordinate derivatives before dividing.",
          "steps": [
            "At π/2, r = 2 and the radial derivative is −1.",
            "The product rule gives dx/dθ = −2 and dy/dθ = −1.",
            "The slope is (−1)/(−2) = 1/2."
          ],
          "trap": "The polar radial derivative alone is not the Cartesian slope."
        }
      ]
    }
  ]
});
