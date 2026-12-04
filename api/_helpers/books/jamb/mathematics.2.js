export default {
  id: "mathematics",
  subject: "Mathematics",
  title: "Mathematics",
  color: "#1D4ED8",
  tint: "#DBEAFE",
  tagline: "The JAMB UTME Mathematics syllabus made fast: every repeated topic with rules, shortcuts, worked examples, diagrams and practice you can trust.",
  chapters: [
    {
      id: "algebra",
      title: "Algebra: Equations, Quadratics, Variation and Inequalities",
      goal: "After this chapter you can solve linear, simultaneous and quadratic equations, handle variation and inequalities and change the subject of a formula.",
      blocks: [
        { t: "p", x: "Algebra carries more JAMB marks than any other part of Mathematics. The same few techniques solve nearly every question, so the aim is speed and accuracy: do the algebra in clean steps and check by substituting your answer back." },
        { t: "h", x: "Linear and simultaneous equations" },
        { t: "kp", title: "Key points: linear equations", items: [
          "Do the same thing to both sides to keep the equation balanced.",
          "Collect the unknowns on one side and the numbers on the other: 3x - 5 = 2x + 7 gives x = 12.",
          "For simultaneous equations use **elimination** (add or subtract to cancel one unknown) or **substitution** (rewrite one unknown from one equation).",
          "To change the subject of a formula, undo operations in reverse order: v = u + at gives t = (v - u)/a.",
          "Always check your answer in the original equation."
        ] },
        { t: "ex", q: "Solve 2x + y = 7 and x - y = 2.", steps: ["Add the two equations to eliminate y: 3x = 9, so x = 3.", "Put x = 3 in x - y = 2: y = 1.", "Check in 2x + y: 6 + 1 = 7."], a: "x = 3, y = 1" },
        { t: "ex", q: "Make r the subject: A = πr^{2}.", steps: ["Divide by π: r^{2} = A/π.", "Take the square root."], a: "r = √(A/π)" },
        { t: "h", x: "Quadratic equations" },
        { t: "formula", label: "Quadratic formula", f: "For ax^{2} + bx + c = 0:  x = (-b ± √(b^{2} - 4ac)) / 2a", note: "The discriminant b^{2} - 4ac decides the roots: positive, two real roots; zero, one repeated root; negative, no real roots. Sum of roots = -b/a; product of roots = c/a." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parabola y equals x squared minus 5x plus 6 crossing the x-axis at 2 and 3 with minimum at 2.5"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="70" y1="220" x2="540" y2="220" stroke="#2b2118" stroke-width="2"/><line x1="120" y1="30" x2="120" y2="250" stroke="#2b2118" stroke-width="2"/><polyline points="120,40 155,107.5 190,160 225,197.5 260,220 295,227.5 330,220 365,197.5 400,160 435,107.5 470,40" fill="none" stroke="#1D4ED8" stroke-width="4"/><circle cx="260" cy="220" r="6" fill="#E4572E"/><circle cx="330" cy="220" r="6" fill="#E4572E"/><circle cx="295" cy="227.5" r="6" fill="#2FA36B"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="246" y="208" fill="#E4572E">x = 2</text><text x="324" y="208" fill="#E4572E">x = 3</text><text x="250" y="256" fill="#2FA36B">minimum (2.5, -0.25)</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="128" y="50">y = 6 at x = 0</text><text x="400" y="80" font-weight="bold" fill="#1D4ED8">y = x² - 5x + 6</text><text x="400" y="104">Roots: where the curve</text><text x="400" y="124">meets the x-axis.</text></g></svg>`, cap: "The roots of x² - 5x + 6 = 0 are the x-values where the curve crosses the x-axis: 2 and 3. The turning point lies halfway between them." },
        { t: "ex", q: "Solve x^{2} - 5x + 6 = 0 by factorising.", steps: ["Find two numbers with product 6 and sum -5: -2 and -3.", "(x - 2)(x - 3) = 0, so x = 2 or x = 3."], a: "x = 2 or x = 3" },
        { t: "ex", q: "Solve 2x^{2} + 3x - 2 = 0 using the formula.", steps: ["a = 2, b = 3, c = -2. Discriminant = 9 + 16 = 25.", "x = (-3 ± 5)/4, so x = 2/4 or x = -8/4."], a: "x = 1/2 or x = -2" },
        { t: "ex", q: "Form the quadratic equation whose roots are 2 and -3.", steps: ["Sum of roots = 2 + (-3) = -1; product = 2 × (-3) = -6.", "x^{2} - (sum)x + product = 0."], a: "x^{2} + x - 6 = 0" },
        { t: "h", x: "Variation" },
        { t: "table", head: ["Type", "Statement", "Equation"], rows: [
          ["Direct", "y varies directly as x", "y = kx"],
          ["Direct square", "y varies as x squared", "y = kx^{2}"],
          ["Inverse", "y varies inversely as x", "y = k/x"],
          ["Joint", "y varies as x and z", "y = kxz"],
          ["Partial", "y has a constant part and a varying part", "y = a + kx"]
        ], cap: "Forms of variation" },
        { t: "steps", title: "Solve a variation problem", items: [
          "Write the equation with k.",
          "Use the given pair of values to find k.",
          "Rewrite the equation with the number k.",
          "Substitute the new value to find the answer."
        ] },
        { t: "ex", q: "y varies as x^{2}. If y = 12 when x = 2, find y when x = 5.", steps: ["y = kx^{2}: 12 = 4k, so k = 3.", "y = 3 × 25."], a: "75" },
        { t: "ex", q: "y varies inversely as x. If y = 6 when x = 4, find y when x = 8.", steps: ["y = k/x: 6 = k/4, so k = 24.", "y = 24/8."], a: "3" },
        { t: "h", x: "Inequalities" },
        { t: "kp", title: "Key points: inequalities", items: [
          "Solve like an equation, but **reverse the sign** when you multiply or divide by a negative number.",
          "3x - 4 > 8 gives 3x > 12, so x > 4.",
          "-2x ≥ 6 gives x ≤ -3 (the sign flips).",
          "On a number line an open circle means the end value is excluded (<, >) and a filled circle means included (≤, ≥).",
          "For two inequalities at once, find the values that satisfy both."
        ] },
        { t: "ex", q: "Solve 5 - 2x < 11.", steps: ["-2x < 6.", "Divide by -2 and reverse the sign: x > -3."], a: "x > -3" },
        { t: "trap", x: "When you divide both sides of an inequality by a negative number the sign must flip. Also, if a quadratic factorises to (x - 2)(x - 3) = 0, the roots are 2 and 3, not -2 and -3: change the sign of the number inside the bracket." },
        { t: "jamb", x: "Expect simultaneous equations, quadratic roots and their sum or product, variation with a value to find, changing the subject, and inequalities every year. Practise until you can finish each in under a minute and a half." },
        { t: "recap", items: ["Balance both sides; check by substitution.", "Quadratic formula with b^{2} - 4ac; sum of roots -b/a, product c/a.", "Variation: find k first, then use it.", "Reverse the inequality sign when multiplying or dividing by a negative."] },
        { t: "mcq", items: [
          { q: "Solve 3x - 5 = 2x + 7.", o: ["x = 2", "x = 12", "x = -2", "x = 7"], a: 1, why: "3x - 2x = 7 + 5, so x = 12." },
          { q: "The roots of x^{2} - 7x + 12 = 0 are", o: ["3 and 4", "-3 and -4", "2 and 6", "1 and 12"], a: 0, why: "(x - 3)(x - 4) = 0." },
          { q: "If y varies inversely as x and y = 5 when x = 2, then y when x = 10 is", o: ["1", "2", "25", "50"], a: 1, why: "k = 10, so y = 10/10 = 1." },
          { q: "Solve -3x > 12.", o: ["x > -4", "x < -4", "x > 4", "x < 4"], a: 1, why: "Dividing by -3 flips the sign: x < -4." }
        ] }
      ]
    },
    {
      id: "geometry-trigonometry",
      title: "Geometry, Mensuration and Trigonometry",
      goal: "After this chapter you can use angle facts and circle theorems, compute areas and volumes and solve right-angled triangle and bearing problems.",
      blocks: [
        { t: "p", x: "Geometry questions reward knowing a short list of facts and formulas. In this chapter we use π = 22/7 unless told otherwise, the same convention as JAMB." },
        { t: "h", x: "Angles and polygons" },
        { t: "kp", title: "Key points: angles", items: [
          "Angles on a straight line add to 180°; angles at a point add to 360°.",
          "Angles of a triangle add to 180°; an exterior angle equals the sum of the two opposite interior angles.",
          "Sum of interior angles of an n-sided polygon = (n - 2) × 180°.",
          "Each exterior angle of a regular polygon = 360°/n, and interior = 180° - exterior.",
          "Parallel lines: corresponding angles are equal, alternate angles are equal, co-interior angles add to 180°.",
          "A hexagon has interior angle sum 720° and each interior angle of a regular hexagon is 120°."
        ] },
        { t: "h", x: "Circle theorems" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle showing angle at the centre 80 degrees and angle at the circumference 40 degrees on the same arc"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><circle cx="320" cy="150" r="100" fill="#DBEAFE" fill-opacity="0.5" stroke="#1D4ED8" stroke-width="3"/><line x1="320" y1="150" x2="255.7" y2="226.6" stroke="#E4572E" stroke-width="3"/><line x1="320" y1="150" x2="384.3" y2="226.6" stroke="#E4572E" stroke-width="3"/><line x1="320" y1="50" x2="255.7" y2="226.6" stroke="#2FA36B" stroke-width="3"/><line x1="320" y1="50" x2="384.3" y2="226.6" stroke="#2FA36B" stroke-width="3"/><circle cx="320" cy="150" r="5" fill="#E4572E"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold"><text x="318" y="182" text-anchor="middle" fill="#E4572E">80°</text><text x="320" y="84" text-anchor="middle" fill="#2FA36B">40°</text><text x="240" y="246" fill="#2b2118">P</text><text x="388" y="246" fill="#2b2118">Q</text><text x="316" y="42" fill="#2b2118">R</text><text x="326" y="146" fill="#2b2118">O</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="450" y="80" font-weight="bold">Angle at the centre</text><text x="450" y="100">= 2 × angle at the</text><text x="450" y="120">circumference</text><text x="450" y="150" fill="#8a7a66">80° = 2 × 40°</text></g></svg>`, cap: "The angle POQ at the centre is twice the angle PRQ at the circumference when both stand on the same arc PQ." },
        { t: "kp", title: "Key points: circle theorems", items: [
          "The angle at the centre is twice the angle at the circumference on the same arc.",
          "Angles in the same segment are equal.",
          "The angle in a semicircle is 90°.",
          "Opposite angles of a cyclic quadrilateral add to 180°.",
          "A tangent is perpendicular to the radius at the point of contact; two tangents from one point are equal in length.",
          "The angle between a tangent and a chord equals the angle in the alternate segment."
        ] },
        { t: "ex", q: "In a cyclic quadrilateral ABCD, angle A = 78°. Find angle C.", steps: ["Opposite angles of a cyclic quadrilateral add to 180°.", "C = 180° - 78°."], a: "102°" },
        { t: "h", x: "Mensuration" },
        { t: "table", head: ["Shape", "Formula", "Worked value (π = 22/7)"], rows: [
          ["Circle area", "πr^{2}", "r = 7: 154 cm^{2}"],
          ["Circumference", "2πr", "r = 7: 44 cm"],
          ["Sector area", "(θ/360) × πr^{2}", "θ = 60°, r = 21: 231 cm^{2}"],
          ["Arc length", "(θ/360) × 2πr", "θ = 60°, r = 21: 22 cm"],
          ["Cylinder volume", "πr^{2}h", "r = 7, h = 10: 1540 cm^{3}"],
          ["Cone volume", "(1/3)πr^{2}h", "r = 7, h = 6: 308 cm^{3}"],
          ["Sphere volume", "(4/3)πr^{3}", "r = 3: 113.1 cm^{3} (π = 3.142)"],
          ["Triangle area", "(1/2) × base × height", "base 10, height 6: 30"],
          ["Trapezium area", "(1/2)(a + b)h", "a = 6, b = 10, h = 4: 32"]
        ], cap: "Area and volume formulas" },
        { t: "ex", q: "A sector of a circle of radius 21 cm has angle 60°. Find its area and its arc length (π = 22/7).", steps: ["Area = (60/360) × (22/7) × 441 = (1/6) × 1386 = 231.", "Arc = (1/6) × 2 × (22/7) × 21 = (1/6) × 132 = 22."], a: "Area 231 cm^{2}; arc 22 cm" },
        { t: "h", x: "Pythagoras and trigonometry" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right-angled triangle with sides labelled opposite, adjacent and hypotenuse for angle theta, with SOH CAH TOA"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><polygon points="100,230 340,230 340,70" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><rect x="320" y="210" width="20" height="20" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M150 230 A50 50 0 0 0 146 206" fill="none" stroke="#E4572E" stroke-width="3"/><g font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold"><text x="160" y="222" fill="#E4572E">θ</text><text x="345" y="155" fill="#2FA36B">opposite</text><text x="190" y="254" fill="#B45309">adjacent</text><text x="180" y="140" fill="#7C3AED" transform="rotate(-34 180 140)">hypotenuse</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#2b2118"><text x="450" y="90" font-weight="bold" fill="#1D4ED8">SOH CAH TOA</text><text x="450" y="124">sin θ = opposite / hypotenuse</text><text x="450" y="152">cos θ = adjacent / hypotenuse</text><text x="450" y="180">tan θ = opposite / adjacent</text><text x="450" y="216" fill="#8a7a66">Pythagoras: h² = o² + a²</text></g></svg>`, cap: "Label the sides from the angle you are working with: opposite is across from it, adjacent is next to it, the hypotenuse is the longest side." },
        { t: "table", head: ["Angle", "sin", "cos", "tan"], rows: [
          ["30°", "1/2", "√3/2", "1/√3"],
          ["45°", "1/√2", "1/√2", "1"],
          ["60°", "√3/2", "1/2", "√3"]
        ], cap: "Exact trigonometric values" },
        { t: "ex", q: "A ladder 13 m long leans against a wall with its foot 5 m from the wall. How high up the wall does it reach?", steps: ["Height^{2} = 13^{2} - 5^{2} = 169 - 25 = 144.", "Height = √144."], a: "12 m" },
        { t: "ex", q: "From a point 50 m from the foot of a tower, the angle of elevation of the top is 30°. Find the height of the tower (tan 30° = 0.5774).", steps: ["tan 30° = height / 50.", "Height = 50 × 0.5774."], a: "28.87 m (about 28.9 m)" },
        { t: "ex", q: "A ship sails 8 km east and then 6 km north. How far is it from the start, and what is the bearing of the finishing point from the start?", steps: ["Distance = √(8^{2} + 6^{2}) = √100 = 10 km.", "Bearing is measured clockwise from north: tan θ = 8/6, so θ = 53.1°."], a: "10 km, on a bearing of about 053°" },
        { t: "kp", title: "Key points: bearings and elevation", items: [
          "A bearing is measured **clockwise from North** and written with three figures (045°, 270°).",
          "The bearing of B from A and of A from B differ by 180°.",
          "Angle of elevation: looking **up** from the horizontal. Angle of depression: looking **down** from the horizontal.",
          "The angle of elevation of an object from A equals the angle of depression of A from the object (alternate angles)."
        ] },
        { t: "trap", x: "The bearing of A from B is not the same as the bearing of B from A. Draw a north line at the point you start from every time. Also, check your calculator is in degree mode for trigonometry." },
        { t: "jamb", x: "Common questions: polygon angles, circle theorem angles, sector area and arc length, volume of a cone or cylinder, Pythagoras problems, bearings and angles of elevation. Draw a clean diagram first." },
        { t: "recap", items: ["Interior angles of a polygon: (n - 2) × 180°.", "Angle at the centre = 2 × angle at the circumference.", "SOH CAH TOA for right-angled triangles.", "Bearings are clockwise from North, three figures."] },
        { t: "mcq", items: [
          { q: "The sum of the interior angles of a pentagon is", o: ["360°", "540°", "720°", "900°"], a: 1, why: "(5 - 2) × 180° = 540°." },
          { q: "The area of a circle of radius 7 cm (π = 22/7) is", o: ["44 cm^{2}", "154 cm^{2}", "308 cm^{2}", "49 cm^{2}"], a: 1, why: "(22/7) × 49 = 154." },
          { q: "In a right-angled triangle the hypotenuse is 10 and one side is 6. The third side is", o: ["4", "8", "12", "16"], a: 1, why: "√(100 - 36) = √64 = 8." },
          { q: "The angle in a semicircle is", o: ["45°", "60°", "90°", "180°"], a: 2, why: "A diameter subtends 90° at the circumference." }
        ] }
      ]
    },
    {
      id: "statistics-probability",
      title: "Statistics, Probability and Counting",
      goal: "After this chapter you can find mean, median, mode and standard deviation, read frequency tables, calculate probabilities and count arrangements.",
      blocks: [
        { t: "p", x: "Statistics and probability give some of the easiest marks in the paper. The skill is reading a table carefully and using the right formula." },
        { t: "h", x: "Measures of average and spread" },
        { t: "kp", title: "Key points: averages", items: [
          "**Mean** = sum of values divided by the number of values.",
          "**Median** = the middle value when the data is in order (average of the two middle values if the count is even).",
          "**Mode** = the most frequent value; there may be none, one or more than one.",
          "**Range** = largest value - smallest value.",
          "For a frequency table, mean = Σfx / Σf.",
          "Standard deviation = √(Σ(x - mean)^{2} / n); variance is the square of the standard deviation."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of frequencies: score 1 has 2, score 2 has 5, score 3 has 8, score 4 has 4, score 5 has 1"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="80" y1="240" x2="560" y2="240" stroke="#2b2118" stroke-width="2"/><line x1="80" y1="240" x2="80" y2="50" stroke="#2b2118" stroke-width="2"/><g fill="#93C5FD" stroke="#1D4ED8" stroke-width="2"><rect x="110" y="200" width="60" height="40"/><rect x="200" y="140" width="60" height="100"/><rect x="290" y="80" width="60" height="160" fill="#1D4ED8"/><rect x="380" y="160" width="60" height="80"/><rect x="470" y="220" width="60" height="20"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118" text-anchor="middle"><text x="140" y="262">1</text><text x="230" y="262">2</text><text x="320" y="262">3</text><text x="410" y="262">4</text><text x="500" y="262">5</text><text x="140" y="194">2</text><text x="230" y="134">5</text><text x="320" y="74" font-weight="bold">8</text><text x="410" y="154">4</text><text x="500" y="214">1</text><text x="320" y="286">Score</text></g><text x="40" y="150" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" transform="rotate(-90 40 150)" text-anchor="middle">Frequency</text><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="400" y="80" font-weight="bold" fill="#1D4ED8">Tallest bar = mode = 3</text><text x="400" y="104">Σf = 20, Σfx = 57</text><text x="400" y="128">mean = 57/20 = 2.85</text></g></svg>`, cap: "The tallest bar is the mode. Multiply each score by its frequency to find Σfx for the mean." },
        { t: "ex", q: "Find the mean, median and mode of 4, 7, 9, 12, 8 and of 2, 3, 3, 5, 3, 7.", steps: ["First set: sum 40, mean 40/5 = 8; ordered 4, 7, 8, 9, 12 gives median 8.", "Second set: mode is 3 (appears three times)."], a: "Mean 8, median 8; mode of the second set 3" },
        { t: "ex", q: "Scores 1, 2, 3, 4, 5 occur with frequencies 2, 5, 8, 4, 1. Find the mean and median.", steps: ["Σf = 20; Σfx = 2 + 10 + 24 + 16 + 5 = 57; mean = 57/20 = 2.85.", "Cumulative frequencies 2, 7, 15, 19, 20: the 10th and 11th values are both 3, so the median is 3."], a: "Mean 2.85; median 3" },
        { t: "ex", q: "Find the standard deviation of 2, 4, 4, 4, 5, 5, 7, 9.", steps: ["Mean = 40/8 = 5.", "Squared deviations: 9, 1, 1, 1, 0, 0, 4, 16 add to 32.", "Variance = 32/8 = 4; standard deviation = 2."], a: "2" },
        { t: "h", x: "Probability" },
        { t: "formula", label: "Probability rules", f: "P(event) = number of favourable outcomes / total outcomes;  P(A or B) = P(A) + P(B) for mutually exclusive events;  P(A and B) = P(A) × P(B) for independent events", note: "Probability lies between 0 (impossible) and 1 (certain). P(not A) = 1 - P(A)." },
        { t: "ex", q: "A bag holds 5 red, 3 blue and 2 green balls. Find P(red), and P(two reds) when two balls are drawn (a) with replacement (b) without replacement.", steps: ["P(red) = 5/10 = 1/2.", "With replacement: (1/2) × (1/2) = 1/4.", "Without replacement: 5/10 × 4/9 = 20/90 = 2/9."], a: "1/2; (a) 1/4 (b) 2/9" },
        { t: "ex", q: "Two fair dice are thrown. Find the probability that the sum is 7.", steps: ["The ways to make 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 ways.", "Total outcomes = 36."], a: "6/36 = 1/6" },
        { t: "ex", q: "From the same bag, two balls are drawn with replacement. Find P(at least one blue).", steps: ["P(no blue in a draw) = 7/10.", "P(no blue in two draws) = (7/10)^{2} = 0.49.", "P(at least one blue) = 1 - 0.49."], a: "0.51" },
        { t: "h", x: "Permutations and combinations" },
        { t: "formula", label: "Counting", f: "n! = n × (n - 1) × ... × 1;  nPr = n!/(n - r)!;  nCr = n!/(r!(n - r)!)", note: "Use permutations when order matters (arranging, ranking) and combinations when it does not (choosing a team)." },
        { t: "kp", title: "Key points: counting", items: [
          "5P2 = 5 × 4 = 20; 5C2 = 20/2 = 10.",
          "Arrangements of n different objects = n!: 4 people in a row can be arranged in 24 ways.",
          "Arrangements with repeated letters: divide by the factorial of each repeat. BOOK has 4 letters with O twice: 4!/2! = 12.",
          "nCr = nC(n - r): 10C8 = 10C2 = 45.",
          "Choosing a committee of 3 from 7 people is 7C3 = 35."
        ] },
        { t: "ex", q: "In how many ways can a captain and a vice-captain be chosen from 6 players?", steps: ["Order matters: captain and vice-captain are different roles.", "6P2 = 6 × 5."], a: "30" },
        { t: "trap", x: "In probability without replacement the second fraction changes: after one red ball leaves a bag of 10, only 4 reds remain among 9 balls. Also remember to subtract from 1 when the question asks for 'at least one'." },
        { t: "jamb", x: "Expect mean from a frequency table, median or mode from a list, a probability of one or two events, standard deviation, and one question on arrangements or selections." },
        { t: "recap", items: ["Mean = Σfx / Σf; median is the middle; mode is the most common.", "P(A and B) multiplies for independent events; P(A or B) adds for exclusive events.", "Without replacement: change the numerator and denominator.", "nPr when order matters; nCr when it does not."] },
        { t: "mcq", items: [
          { q: "The median of 3, 9, 5, 7, 1 is", o: ["5", "7", "3", "9"], a: 0, why: "Ordered: 1, 3, 5, 7, 9; the middle is 5." },
          { q: "A fair die is thrown. P(an even number) is", o: ["1/6", "1/3", "1/2", "2/3"], a: 2, why: "3 even numbers out of 6." },
          { q: "In how many ways can 3 books be arranged on a shelf?", o: ["3", "6", "9", "27"], a: 1, why: "3! = 6." },
          { q: "5C2 equals", o: ["5", "10", "20", "25"], a: 1, why: "5!/(2!3!) = 10." }
        ] }
      ]
    }
  ]
};
