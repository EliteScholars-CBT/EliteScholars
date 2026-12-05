export default {
  id: "mathematics",
  subject: "Mathematics",
  title: "Mathematics",
  color: "#1D4ED8",
  tint: "#DBEAFE",
  tagline: "The JAMB UTME Mathematics syllabus made fast: every repeated topic with rules, shortcuts, worked examples, diagrams and practice you can trust.",
  chapters: [
    {
      id: "commercial-arithmetic",
      title: "Commercial Arithmetic: Percentages, Interest, Ratio and Rates",
      goal: "After this chapter you can handle profit and loss, discount, VAT, simple and compound interest, depreciation, ratio and proportion.",
      blocks: [
        { t: "p", x: "Money questions are among the easiest marks in JAMB Mathematics if you keep one rule: percentages are always taken of a stated base. Read which amount the percentage is of (cost price, original price, principal) before you calculate." },
        { t: "formula", label: "Profit, loss and percentage change", f: "Profit = SP - CP;  Profit % = (Profit / CP) × 100;  Loss % = (Loss / CP) × 100;  % change = (change / original) × 100", note: "CP is the cost price and SP the selling price. Percentage profit or loss is taken on the cost price unless the question says otherwise." },
        { t: "ex", q: "A trader buys a bag of rice for ₦8,000 and sells it for ₦10,000. Find his percentage profit.", steps: ["Profit = 10,000 - 8,000 = 2,000.", "Profit % = 2,000/8,000 × 100."], a: "25%" },
        { t: "ex", q: "A phone priced at ₦50,000 is sold at a 20% discount. Find the selling price.", steps: ["Discount = 20% of 50,000 = 10,000.", "Selling price = 50,000 - 10,000."], a: "₦40,000" },
        { t: "ex", q: "VAT is 7.5%. Find the VAT on goods worth ₦20,000 and the total price.", steps: ["VAT = 7.5/100 × 20,000 = 1,500.", "Total = 20,000 + 1,500."], a: "VAT ₦1,500; total ₦21,500" },
        { t: "ex", q: "A salesman earns 4% commission on sales of ₦600,000. Find his commission.", steps: ["4/100 × 600,000."], a: "₦24,000" },
        { t: "h", x: "Simple and compound interest" },
        { t: "formula", label: "Interest formulas", f: "Simple interest: I = PRT/100;  Compound interest: A = P(1 + R/100)^{n},  CI = A - P", note: "P is the principal, R the yearly rate in %, T or n the time in years. With simple interest the interest each year is the same; with compound interest interest is earned on interest too." },
        { t: "fig", svg: `<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart comparing simple and compound interest on 10000 naira at 10 percent over 1, 2 and 3 years"><rect x="14" y="10" width="612" height="270" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="70" y1="240" x2="560" y2="240" stroke="#2b2118" stroke-width="2"/><g stroke="#1D4ED8" stroke-width="2"><rect x="100" y="150" width="50" height="90" fill="#93C5FD"/><rect x="155" y="150" width="50" height="90" fill="#1D4ED8"/><rect x="250" y="130" width="50" height="110" fill="#93C5FD"/><rect x="305" y="121" width="50" height="119" fill="#1D4ED8"/><rect x="400" y="110" width="50" height="130" fill="#93C5FD"/><rect x="455" y="91" width="50" height="149" fill="#1D4ED8"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" text-anchor="middle"><text x="177" y="262">Year 1</text><text x="327" y="262">Year 2</text><text x="477" y="262">Year 3</text><text x="125" y="144">11,000</text><text x="180" y="144">11,000</text><text x="275" y="124">12,000</text><text x="330" y="115">12,100</text><text x="425" y="104">13,000</text><text x="480" y="85">13,310</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14"><rect x="70" y="30" width="14" height="14" fill="#93C5FD" stroke="#1D4ED8"/><text x="92" y="42" fill="#2b2118">Simple interest</text><rect x="230" y="30" width="14" height="14" fill="#1D4ED8"/><text x="252" y="42" fill="#2b2118">Compound interest</text><text x="410" y="42" fill="#8a7a66">P = ₦10,000, R = 10%</text></g></svg>`, cap: "Compound interest grows faster each year because interest is earned on earlier interest." },
        { t: "ex", q: "Find the simple interest on ₦50,000 for 3 years at 10% per annum.", steps: ["I = 50,000 × 10 × 3 / 100."], a: "₦15,000" },
        { t: "ex", q: "Find the compound interest on ₦10,000 for 2 years at 10% per annum.", steps: ["A = 10,000 × (1.1)^{2} = 10,000 × 1.21 = 12,100.", "CI = 12,100 - 10,000."], a: "₦2,100" },
        { t: "ex", q: "A machine worth ₦200,000 depreciates by 20% each year (reducing balance). Find its value after 2 years.", steps: ["Value after 1 year = 200,000 × 0.8 = 160,000.", "Value after 2 years = 160,000 × 0.8."], a: "₦128,000" },
        { t: "h", x: "Ratio, proportion and rates" },
        { t: "kp", title: "Key points: ratio and rates", items: [
          "To share an amount in the ratio a : b, divide it into (a + b) equal parts and take a parts and b parts.",
          "Direct proportion: more of one means more of the other (more goods, more cost). Inverse proportion: more of one means less of the other (more workers, less time).",
          "Speed = distance / time; average speed = total distance / total time, not the average of two speeds.",
          "Rate problems with workers: workers × days = constant (for the same job).",
          "To change a percentage to a decimal divide by 100; a quantity increased by 15% is multiplied by 1.15; decreased by 15% by 0.85."
        ] },
        { t: "ex", q: "Share ₦120 in the ratio 3 : 5.", steps: ["Total parts = 8; one part = 120/8 = 15.", "Shares: 3 × 15 and 5 × 15."], a: "₦45 and ₦75" },
        { t: "ex", q: "6 men can build a wall in 10 days. How long will 4 men take?", steps: ["Inverse proportion: men × days = 6 × 10 = 60.", "Days = 60/4."], a: "15 days" },
        { t: "ex", q: "A car travels 60 km at 30 km/h and returns the same 60 km at 60 km/h. Find the average speed for the whole journey.", steps: ["Times: 60/30 = 2 h and 60/60 = 1 h, total 3 h.", "Average speed = 120/3."], a: "40 km/h (not 45)" },
        { t: "trap", x: "Percentage profit is on the cost price, not the selling price. Also, a 20% increase followed by a 20% decrease does not bring you back: 100 × 1.2 × 0.8 = 96. And for average speed, never average the two speeds; divide total distance by total time." },
        { t: "jamb", x: "Expect profit or loss %, discount or VAT, simple interest, compound interest (usually 2 years), ratio sharing, direct or inverse proportion, and one average speed or work-rate question." },
        { t: "recap", items: ["Profit % = profit/CP × 100.", "I = PRT/100; A = P(1 + R/100)^{n}.", "Share in a ratio by dividing into total parts.", "Average speed = total distance / total time."] },
        { t: "mcq", items: [
          { q: "A shirt bought for ₦1,000 is sold at a loss of 15%. The selling price is", o: ["₦850", "₦900", "₦1,150", "₦150"], a: 0, why: "SP = 85% of 1,000 = ₦850." },
          { q: "The simple interest on ₦40,000 for 2 years at 5% per annum is", o: ["₦4,000", "₦2,000", "₦8,000", "₦4,200"], a: 0, why: "40,000 × 5 × 2 / 100 = 4,000." },
          { q: "Share 56 in the ratio 3 : 4. The larger part is", o: ["24", "28", "32", "35"], a: 2, why: "One part = 56/7 = 8, so the larger part is 4 × 8 = 32." },
          { q: "If 8 workers finish a job in 6 days, 12 workers finish it in", o: ["4 days", "9 days", "3 days", "12 days"], a: 0, why: "8 × 6 = 48 and 48/12 = 4." }
        ] }
      ]
    },
    {
      id: "coordinate-geometry",
      title: "Coordinate Geometry and Straight-Line Graphs",
      goal: "After this chapter you can find the gradient, midpoint and length of a line segment, write the equation of a straight line and use parallel and perpendicular gradients.",
      blocks: [
        { t: "p", x: "Coordinate geometry joins algebra and graphs. Every question comes from four formulas and the equation of a line. Practise plotting two points and reading off the answers." },
        { t: "formula", label: "Coordinate geometry formulas", f: "Gradient m = (y_{2} - y_{1}) / (x_{2} - x_{1});  Midpoint = ((x_{1} + x_{2})/2, (y_{1} + y_{2})/2);  Distance = √((x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2})", note: "A positive gradient slopes up to the right; a negative gradient slopes down; a horizontal line has gradient 0; a vertical line has no gradient (undefined)." },
        { t: "fig", svg: `<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line through A(1,2) and B(5,10) with midpoint M(3,6) on a coordinate grid"><rect x="14" y="10" width="612" height="270" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g stroke="#E9DFC9" stroke-width="1"><line x1="82" y1="30" x2="82" y2="250"/><line x1="104" y1="30" x2="104" y2="250"/><line x1="126" y1="30" x2="126" y2="250"/><line x1="148" y1="30" x2="148" y2="250"/><line x1="170" y1="30" x2="170" y2="250"/><line x1="192" y1="30" x2="192" y2="250"/></g><line x1="60" y1="250" x2="230" y2="250" stroke="#2b2118" stroke-width="2"/><line x1="60" y1="250" x2="60" y2="20" stroke="#2b2118" stroke-width="2"/><line x1="60" y1="250" x2="170" y2="30" stroke="#1D4ED8" stroke-width="4"/><circle cx="82" cy="206" r="6" fill="#E4572E"/><circle cx="126" cy="118" r="6" fill="#2FA36B"/><circle cx="170" cy="30" r="6" fill="#E4572E"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="90" y="204" fill="#E4572E">A(1, 2)</text><text x="134" y="122" fill="#2FA36B">M(3, 6)</text><text x="178" y="34" fill="#E4572E">B(5, 10)</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118"><text x="300" y="60" font-weight="bold" fill="#1D4ED8">Line AB</text><text x="300" y="90">Gradient = (10 - 2)/(5 - 1) = 2</text><text x="300" y="118">Midpoint = (3, 6)</text><text x="300" y="146">Length = √(4² + 8²) = √80 ≈ 8.94</text><text x="300" y="174">Equation: y = 2x</text><text x="300" y="202" fill="#8a7a66">y - 2 = 2(x - 1) gives y = 2x</text></g></svg>`, cap: "A line through two points: its gradient, midpoint, length and equation all come from the same coordinates." },
        { t: "ex", q: "Find the gradient, midpoint and length of the line joining A(1, 2) and B(5, 10).", steps: ["Gradient = (10 - 2)/(5 - 1) = 8/4 = 2.", "Midpoint = ((1 + 5)/2, (2 + 10)/2) = (3, 6).", "Length = √(4^{2} + 8^{2}) = √80 = 4√5."], a: "m = 2; midpoint (3, 6); length 4√5 (about 8.94)" },
        { t: "h", x: "Equation of a straight line" },
        { t: "kp", title: "Key points: equations of lines", items: [
          "**Gradient-intercept form:** y = mx + c, where c is the y-intercept (where the line crosses the y-axis).",
          "**Point-gradient form:** y - y_{1} = m(x - x_{1}), used when you know one point and the gradient.",
          "**Two-point form:** first find the gradient, then use point-gradient form with either point.",
          "**Parallel lines** have equal gradients: m_{1} = m_{2}.",
          "**Perpendicular lines** have gradients whose product is -1: m_{1} × m_{2} = -1, so m_{2} = -1/m_{1}.",
          "A line ax + by = c has gradient -a/b: rearrange to y = mx + c to read off the gradient."
        ] },
        { t: "ex", q: "Find the equation of the line through (2, 3) with gradient 4.", steps: ["y - 3 = 4(x - 2).", "y = 4x - 8 + 3 = 4x - 5."], a: "y = 4x - 5" },
        { t: "ex", q: "Find the gradient of a line perpendicular to 2y = 3x + 6.", steps: ["Rewrite y = (3/2)x + 3, so the gradient is 3/2.", "Perpendicular gradient = -1 ÷ (3/2) = -2/3."], a: "-2/3" },
        { t: "ex", q: "Find the equation of the line through (0, 1) and (3, 7).", steps: ["Gradient = (7 - 1)/(3 - 0) = 2.", "y-intercept is 1 (the point (0, 1)), so y = 2x + 1."], a: "y = 2x + 1" },
        { t: "ex", q: "Where does the line 3x + 2y = 12 cut the axes?", steps: ["x-axis: put y = 0, so 3x = 12 and x = 4.", "y-axis: put x = 0, so 2y = 12 and y = 6."], a: "(4, 0) and (0, 6)" },
        { t: "h", x: "Simultaneous equations on a graph" },
        { t: "kp", title: "Key points: graphs and intersections", items: [
          "The solution of two simultaneous linear equations is the point where their lines cross.",
          "Parallel lines never cross, so there is no solution; the same line twice gives infinitely many solutions.",
          "To find where a line meets a curve, substitute the line's y into the curve's equation and solve.",
          "To draw a line from its equation, find two points (the intercepts are quick) and join them with a ruler.",
          "A shaded region for an inequality such as y > 2x + 1 lies above the line y = 2x + 1; the boundary is dashed for strict inequalities."
        ] },
        { t: "trap", x: "Subtract coordinates in the same order in both numerator and denominator: (y_{2} - y_{1})/(x_{2} - x_{1}). Mixing the order flips the sign of the gradient. Also, the product of perpendicular gradients is -1, not 1: a gradient of 2 pairs with -1/2, not 1/2." },
        { t: "jamb", x: "Expect the gradient or equation of the line through two points, the midpoint, the distance between two points, the intercepts of a line, a parallel or perpendicular gradient question, and the point where two lines meet." },
        { t: "recap", items: ["m = (y₂ - y₁)/(x₂ - x₁); midpoint = average of the coordinates.", "y = mx + c; y - y₁ = m(x - x₁).", "Parallel: equal gradients; perpendicular: product -1.", "Intersection: solve the two equations together."] },
        { t: "mcq", items: [
          { q: "The gradient of the line through (1, 2) and (3, 8) is", o: ["3", "2", "1/3", "6"], a: 0, why: "(8 - 2)/(3 - 1) = 3." },
          { q: "The midpoint of (2, 4) and (8, 10) is", o: ["(5, 7)", "(10, 14)", "(6, 6)", "(3, 3)"], a: 0, why: "(10/2, 14/2) = (5, 7)." },
          { q: "A line parallel to y = 3x - 2 has gradient", o: ["3", "-3", "1/3", "-1/3"], a: 0, why: "Parallel lines have equal gradients." },
          { q: "The distance between (0, 0) and (6, 8) is", o: ["10", "14", "7", "2"], a: 0, why: "√(36 + 64) = √100 = 10." }
        ] }
      ]
    },
    {
      id: "sequences-matrices",
      title: "Sequences, Series and Matrices",
      goal: "After this chapter you can find terms and sums of arithmetic and geometric progressions and add, multiply and invert 2 by 2 matrices.",
      blocks: [
        { t: "p", x: "A sequence is a list of numbers following a rule; a series is the sum of the terms. Questions are formula-driven, so memorise the formulas and practise substituting carefully." },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arithmetic progression 3, 7, 11, 15 with common difference 4 and geometric progression 2, 6, 18, 54 with common ratio 3"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" text-anchor="middle"><text x="320" y="38" fill="#1D4ED8">Arithmetic progression: add the same number (d)</text><g fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"><rect x="70" y="52" width="70" height="44" rx="10"/><rect x="200" y="52" width="70" height="44" rx="10"/><rect x="330" y="52" width="70" height="44" rx="10"/><rect x="460" y="52" width="70" height="44" rx="10"/></g><g fill="#2b2118"><text x="105" y="81">3</text><text x="235" y="81">7</text><text x="365" y="81">11</text><text x="495" y="81">15</text></g><g font-size="14" fill="#1D4ED8"><text x="170" y="78">+4</text><text x="300" y="78">+4</text><text x="430" y="78">+4</text></g><text x="320" y="146" fill="#B45309">Geometric progression: multiply by the same number (r)</text><g fill="#FEF3C7" stroke="#B45309" stroke-width="2"><rect x="70" y="160" width="70" height="44" rx="10"/><rect x="200" y="160" width="70" height="44" rx="10"/><rect x="330" y="160" width="70" height="44" rx="10"/><rect x="460" y="160" width="70" height="44" rx="10"/></g><g fill="#2b2118"><text x="105" y="189">2</text><text x="235" y="189">6</text><text x="365" y="189">18</text><text x="495" y="189">54</text></g><g font-size="14" fill="#B45309"><text x="170" y="186">×3</text><text x="300" y="186">×3</text><text x="430" y="186">×3</text></g></g></svg>`, cap: "An AP changes by adding a constant; a GP changes by multiplying by a constant." },
        { t: "table", head: ["", "Arithmetic progression (AP)", "Geometric progression (GP)"], rows: [
          ["Rule", "Add the common difference d", "Multiply by the common ratio r"],
          ["nth term", "T_{n} = a + (n - 1)d", "T_{n} = ar^{n-1}"],
          ["Sum of n terms", "S_{n} = (n/2)[2a + (n - 1)d]", "S_{n} = a(r^{n} - 1)/(r - 1)  (r > 1)"],
          ["Sum to infinity", "Does not exist", "S_{∞} = a/(1 - r)  when -1 < r < 1"],
          ["Example", "3, 7, 11, 15, ...", "2, 6, 18, 54, ..."]
        ], cap: "Formulas for AP and GP" },
        { t: "ex", q: "Find the 10th term and the sum of the first 10 terms of the AP 3, 7, 11, ...", steps: ["a = 3, d = 4. T_{10} = 3 + 9 × 4 = 39.", "S_{10} = (10/2)(2 × 3 + 9 × 4) = 5 × 42."], a: "T₁₀ = 39; S₁₀ = 210" },
        { t: "ex", q: "Find the 5th term and the sum of the first 5 terms of the GP 2, 6, 18, ...", steps: ["a = 2, r = 3. T_{5} = 2 × 3^{4} = 162.", "S_{5} = 2(3^{5} - 1)/(3 - 1) = 2 × 242/2."], a: "T₅ = 162; S₅ = 242" },
        { t: "ex", q: "Find the sum to infinity of 8, 4, 2, 1, ...", steps: ["a = 8 and r = 1/2.", "S = 8/(1 - 1/2) = 8/(1/2)."], a: "16" },
        { t: "ex", q: "The 3rd term of an AP is 11 and the 7th term is 23. Find a and d.", steps: ["T_{7} - T_{3} = 4d = 12, so d = 3.", "a + 2d = 11, so a = 5."], a: "a = 5, d = 3" },
        { t: "h", x: "Matrices (2 by 2)" },
        { t: "kp", title: "Key points: matrices", items: [
          "A matrix is a rectangular array of numbers. We write a 2 by 2 matrix row by row: [a b / c d] means first row a, b and second row c, d.",
          "Add or subtract matrices of the same size by adding or subtracting matching entries; multiply by a number by multiplying every entry.",
          "To multiply, take **row × column**: the entry in row i, column j is row i of the first matrix times column j of the second.",
          "Matrix multiplication is **not commutative**: AB is usually not equal to BA.",
          "The **determinant** of [a b / c d] is ad - bc. If it is 0 the matrix is singular and has no inverse.",
          "The **inverse** of [a b / c d] is (1/(ad - bc)) × [d -b / -c a]."
        ] },
        { t: "ex", q: "Find A × B where A = [2 1 / 3 4] and B = [1 0 / 2 1].", steps: ["Row 1: (2×1 + 1×2, 2×0 + 1×1) = (4, 1).", "Row 2: (3×1 + 4×2, 3×0 + 4×1) = (11, 4)."], a: "[4 1 / 11 4]" },
        { t: "ex", q: "Find the determinant and the inverse of A = [2 1 / 3 4].", steps: ["Determinant = 2×4 - 1×3 = 5.", "Inverse = (1/5)[4 -1 / -3 2]."], a: "det A = 5; A⁻¹ = (1/5)[4 -1 / -3 2]" },
        { t: "ex", q: "Use matrices to solve 2x + y = 7 and 3x + 4y = 18.", steps: ["Determinant = 2×4 - 1×3 = 5.", "x = (4×7 - 1×18)/5 = 10/5 = 2.", "y = (2×18 - 3×7)/5 = 15/5 = 3."], a: "x = 2, y = 3" },
        { t: "trap", x: "In a GP the formula for T_{n} uses r^{n-1}, not r^{n}: the first term has power 0. Also, never swap the order of matrices when multiplying: AB and BA are usually different. And S-infinity exists only when the ratio is between -1 and 1." },
        { t: "jamb", x: "Expect the nth term of an AP or GP, the sum of an AP, the sum to infinity of a GP, finding a and d from two terms, a 2 by 2 matrix product, the determinant, the inverse and simultaneous equations using determinants." },
        { t: "recap", items: ["AP: Tₙ = a + (n - 1)d; Sₙ = (n/2)[2a + (n - 1)d].", "GP: Tₙ = ar^{n-1}; S∞ = a/(1 - r) for |r| < 1.", "Determinant = ad - bc.", "Inverse = (1/det) × [d -b / -c a]."] },
        { t: "mcq", items: [
          { q: "The 8th term of the AP 5, 9, 13, ... is", o: ["33", "37", "29", "41"], a: 0, why: "5 + 7 × 4 = 33." },
          { q: "The sum to infinity of 18, 6, 2, ... is", o: ["27", "24", "9", "54"], a: 0, why: "a = 18, r = 1/3, S = 18/(2/3) = 27." },
          { q: "The determinant of [3 2 / 1 4] is", o: ["10", "14", "5", "12"], a: 0, why: "3×4 - 2×1 = 10." },
          { q: "The next term of the GP 3, 6, 12, ... is", o: ["24", "18", "15", "36"], a: 0, why: "The common ratio is 2, so 12 × 2 = 24." }
        ] }
      ]
    },
    {
      id: "calculus",
      title: "Calculus: Differentiation and Integration",
      goal: "After this chapter you can differentiate polynomials, find stationary points and rates of change, and integrate simple functions with limits.",
      blocks: [
        { t: "p", x: "Calculus is the mathematics of change. Differentiation gives the gradient of a curve or a rate of change; integration reverses it and gives areas. JAMB uses only polynomial and simple power functions, so the rules below cover almost every question." },
        { t: "formula", label: "The two basic rules", f: "d/dx (ax^{n}) = nax^{n-1}   and   ∫ ax^{n} dx = a x^{n+1}/(n + 1) + c   (n ≠ -1)", note: "Differentiation lowers the power by 1 and multiplies by the old power. Integration raises the power by 1 and divides by the new power. The constant of integration c is needed for indefinite integrals." },
        { t: "kp", title: "Key points: differentiation", items: [
          "The derivative dy/dx gives the **gradient** of the curve at any point and the **rate of change** of y with respect to x.",
          "The derivative of a constant is 0; of ax is a; of x^{2} is 2x; of x^{3} is 3x^{2}.",
          "Differentiate each term of a polynomial separately: y = 3x^{2} - 12x + 5 gives dy/dx = 6x - 12.",
          "**Chain rule** for (ax + b)^{n}: the derivative is n × a × (ax + b)^{n-1}. So d/dx (3x + 1)^{4} = 12(3x + 1)^{3}.",
          "**Product rule:** d/dx (uv) = u dv/dx + v du/dx. **Quotient rule:** d/dx (u/v) = (v du/dx - u dv/dx)/v^{2}.",
          "A **stationary point** has dy/dx = 0. Then check the second derivative: positive means a minimum, negative a maximum."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of y equals 3x squared minus 12x plus 5 with minimum point at x equals 2 where the gradient is zero"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="60" y1="140" x2="560" y2="140" stroke="#2b2118" stroke-width="2"/><line x1="100" y1="30" x2="100" y2="270" stroke="#2b2118" stroke-width="2"/><polyline points="100,73 150,143 200,193 250,223 300,233 350,223 400,193 450,143 500,73" fill="none" stroke="#1D4ED8" stroke-width="4"/><line x1="240" y1="233" x2="360" y2="233" stroke="#E4572E" stroke-width="3" stroke-dasharray="6 4"/><circle cx="300" cy="233" r="7" fill="#E4572E"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="310" y="256" fill="#E4572E">Minimum (2, -7): gradient 0</text><text x="400" y="60" fill="#1D4ED8">y = 3x² - 12x + 5</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118"><text x="108" y="64">(0, 5)</text><text x="450" y="132">(4, 5)</text><text x="96" y="160" text-anchor="end">0</text></g></svg>`, cap: "At the turning point the tangent is horizontal, so the gradient dy/dx is zero." },
        { t: "ex", q: "Differentiate y = 4x^{3} - 5x^{2} + 7x - 9.", steps: ["Differentiate term by term: 12x^{2} - 10x + 7 - 0."], a: "dy/dx = 12x² - 10x + 7" },
        { t: "ex", q: "Find the gradient of y = x^{3} at x = 3.", steps: ["dy/dx = 3x^{2}.", "At x = 3: 3 × 9."], a: "27" },
        { t: "ex", q: "Find the stationary point of y = 3x^{2} - 12x + 5 and state whether it is a maximum or minimum.", steps: ["dy/dx = 6x - 12 = 0, so x = 2.", "y = 12 - 24 + 5 = -7.", "d²y/dx² = 6, which is positive, so it is a minimum."], a: "Minimum at (2, -7)" },
        { t: "ex", q: "A particle moves so that s = t^{3} - 6t^{2} + 9t metres. Find its velocity when t = 2 and the times when it is at rest.", steps: ["v = ds/dt = 3t^{2} - 12t + 9.", "At t = 2: 12 - 24 + 9 = -3 m/s.", "At rest v = 0: 3(t - 1)(t - 3) = 0."], a: "v = -3 m/s at t = 2; at rest when t = 1 s and t = 3 s" },
        { t: "h", x: "Integration" },
        { t: "kp", title: "Key points: integration", items: [
          "**Indefinite integral:** ∫(4x^{3} + 6x) dx = x^{4} + 3x^{2} + c.",
          "**Definite integral** with limits: ∫ from a to b of f(x) dx = F(b) - F(a), where F is the integral. The constant c cancels out.",
          "The definite integral gives the **area** between the curve, the x-axis and the lines x = a and x = b (area above the axis positive, below negative).",
          "Integration is the **reverse** of differentiation: differentiate your answer to check it.",
          "A constant integrates to a variable: ∫5 dx = 5x + c.",
          "Given a gradient function and one point, integrate and use the point to find c."
        ] },
        { t: "ex", q: "Evaluate ∫ from 1 to 3 of 2x dx.", steps: ["∫2x dx = x^{2}.", "Substitute the limits: 3^{2} - 1^{2} = 9 - 1."], a: "8" },
        { t: "ex", q: "Find the area under y = x^{2} from x = 0 to x = 3.", steps: ["∫x^{2} dx = x^{3}/3.", "Area = 27/3 - 0 = 9."], a: "9 square units" },
        { t: "ex", q: "The gradient of a curve is 2x + 3 and it passes through (1, 6). Find its equation.", steps: ["y = x^{2} + 3x + c.", "Put x = 1, y = 6: 1 + 3 + c = 6, so c = 2."], a: "y = x² + 3x + 2" },
        { t: "trap", x: "Do not forget the + c in an indefinite integral. In differentiation, do not leave the old power on: the derivative of x^{3} is 3x^{2}, not 3x^{3}. And when finding a maximum or minimum, solving dy/dx = 0 only gives the x-value; substitute back to get the y-value." },
        { t: "jamb", x: "Expect differentiation of a polynomial, the gradient at a point, a turning point and its nature, a rate or velocity question, an indefinite integral and a definite integral for area." },
        { t: "recap", items: ["d/dx(axⁿ) = naxⁿ⁻¹; ∫axⁿ dx = axⁿ⁺¹/(n + 1) + c.", "Stationary point: dy/dx = 0; second derivative decides max or min.", "Velocity is ds/dt; acceleration is dv/dt.", "Definite integral = F(b) - F(a) = area."] },
        { t: "mcq", items: [
          { q: "If y = 5x^{3}, then dy/dx is", o: ["15x²", "5x²", "15x³", "8x²"], a: 0, why: "3 × 5 = 15 and the power falls to 2." },
          { q: "∫6x² dx equals", o: ["2x³ + c", "12x + c", "6x³ + c", "3x³ + c"], a: 0, why: "6x³/3 = 2x³." },
          { q: "The gradient of y = x² + 4x at x = 1 is", o: ["6", "5", "4", "2"], a: 0, why: "dy/dx = 2x + 4 = 6." },
          { q: "∫ from 0 to 2 of 3x² dx equals", o: ["8", "6", "12", "4"], a: 0, why: "[x³] from 0 to 2 = 8." }
        ] }
      ]
    }
  ]
};
