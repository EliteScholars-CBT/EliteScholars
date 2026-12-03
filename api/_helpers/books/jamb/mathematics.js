export default {
  id: "mathematics",
  subject: "Mathematics",
  title: "Mathematics",
  color: "#1D4ED8",
  tint: "#DBEAFE",
  tagline: "The JAMB UTME Mathematics syllabus made fast: every repeated topic with rules, shortcuts, worked examples, diagrams and practice you can trust.",
  chapters: [
    {
      id: "number-bases-fractions",
      title: "Number Bases, Fractions and Decimals",
      goal: "After this chapter you can convert between number bases, work with fractions and decimals, round correctly and find HCF and LCM quickly.",
      blocks: [
        { t: "p", x: "Number and numeration is the first topic on the JAMB Mathematics syllabus and it feeds every later topic. Questions here are short and fast, so they are the safest marks on the paper. Learn the methods below until you can do them without thinking." },
        { t: "h", x: "Number bases" },
        { t: "p", x: "We count in base ten because we have ten digits (0 to 9). A base-n number uses digits 0 to n-1, and each place is worth a power of n. In base two the places are 1, 2, 4, 8, 16, ... from the right. Write the base as a small subscript: 1101_{2} means 1101 in base two." },
        { t: "kp", title: "Key points: bases", items: [
          "To change to base ten: multiply each digit by its place value (a power of the base) and add.",
          "To change from base ten: divide repeatedly by the new base and read the remainders from bottom to top.",
          "Base 2 and base 8 link directly: one octal digit = three binary digits (4 = 100, 5 = 101, 7 = 111).",
          "To add or subtract in base n, work in base ten and convert back, or carry in groups of n.",
          "The largest digit allowed in base n is n - 1. A digit 5 can never appear in base 5.",
          "If the base is unknown, form an equation: 34_{x} = 3x + 4."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Repeated division of 47 by 2 gives remainders that read 101111 from bottom to top">
<rect x="14" y="10" width="612" height="310" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/>
<text x="40" y="38" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" fill="#1D4ED8">Change 47 (base ten) to base two</text>
<g font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#2b2118">
<text x="70" y="75">2</text><line x1="88" y1="55" x2="88" y2="85" stroke="#2b2118" stroke-width="2"/><line x1="88" y1="55" x2="140" y2="55" stroke="#2b2118" stroke-width="2"/><text x="100" y="75">47</text><text x="230" y="75" fill="#E4572E" font-weight="bold">remainder 1</text>
<text x="70" y="119">2</text><line x1="88" y1="99" x2="88" y2="129" stroke="#2b2118" stroke-width="2"/><line x1="88" y1="99" x2="140" y2="99" stroke="#2b2118" stroke-width="2"/><text x="100" y="119">23</text><text x="230" y="119" fill="#E4572E" font-weight="bold">remainder 1</text>
<text x="70" y="163">2</text><line x1="88" y1="143" x2="88" y2="173" stroke="#2b2118" stroke-width="2"/><line x1="88" y1="143" x2="140" y2="143" stroke="#2b2118" stroke-width="2"/><text x="100" y="163">11</text><text x="230" y="163" fill="#E4572E" font-weight="bold">remainder 1</text>
<text x="70" y="207">2</text><line x1="88" y1="187" x2="88" y2="217" stroke="#2b2118" stroke-width="2"/><line x1="88" y1="187" x2="140" y2="187" stroke="#2b2118" stroke-width="2"/><text x="106" y="207">5</text><text x="230" y="207" fill="#E4572E" font-weight="bold">remainder 1</text>
<text x="70" y="251">2</text><line x1="88" y1="231" x2="88" y2="261" stroke="#2b2118" stroke-width="2"/><line x1="88" y1="231" x2="140" y2="231" stroke="#2b2118" stroke-width="2"/><text x="106" y="251">2</text><text x="230" y="251" fill="#2FA36B" font-weight="bold">remainder 0</text>
<text x="70" y="295">2</text><line x1="88" y1="275" x2="88" y2="305" stroke="#2b2118" stroke-width="2"/><line x1="88" y1="275" x2="140" y2="275" stroke="#2b2118" stroke-width="2"/><text x="106" y="295">1</text><text x="230" y="295" fill="#E4572E" font-weight="bold">remainder 1</text>
</g>
<line x1="400" y1="290" x2="400" y2="62" stroke="#1D4ED8" stroke-width="4"/><polygon points="400,52 390,72 410,72" fill="#1D4ED8"/>
<rect x="430" y="110" width="180" height="110" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
<text x="520" y="140" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118">Read the remainders</text>
<text x="520" y="162" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118">upward:</text>
<text x="520" y="200" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="bold" fill="#1D4ED8">101111</text>
</svg>`, cap: "Divide by the new base until you reach 0. The first remainder is the last digit, so read the column from the bottom up: 47 = 101111 in base two." },
        { t: "ex", q: "Convert 1101_{2} to base ten.", steps: ["Place values from the right: 1, 2, 4, 8.", "1 × 8 + 1 × 4 + 0 × 2 + 1 × 1 = 8 + 4 + 0 + 1"], a: "13" },
        { t: "ex", q: "Convert 354_{8} to base two.", steps: ["Write each octal digit as three binary digits: 3 = 011, 5 = 101, 4 = 100.", "Join them: 011101100 and drop the leading zero."], a: "11101100_{2} (check: 3 × 64 + 5 × 8 + 4 = 236 = 128 + 64 + 32 + 8 + 4)" },
        { t: "ex", q: "Add 234_{5} and 143_{5}, leaving the answer in base five.", steps: ["234_{5} = 2 × 25 + 3 × 5 + 4 = 69 and 143_{5} = 25 + 20 + 3 = 48.", "Sum in base ten = 117.", "117 ÷ 5 = 23 r 2; 23 ÷ 5 = 4 r 3; 4 ÷ 5 = 0 r 4. Read upward: 432."], a: "432_{5}" },
        { t: "ex", q: "If 34_{x} = 28 in base ten, find x.", steps: ["34_{x} = 3x + 4.", "3x + 4 = 28, so 3x = 24."], a: "x = 8" },
        { t: "trap", x: "In base conversion never divide the digits of the answer again. When you divide 47 by 2 you divide 47, then the quotient 23, then 11 and so on, and the remainders are your digits. Also never read the remainders from top to bottom." },
        { t: "jamb", x: "JAMB asks about one base question nearly every year: convert from base ten, add or subtract in another base, or find an unknown base. Base two and base eight are the favourites. Treat it as 1 or 2 marks you must not lose." },
        { t: "h", x: "Fractions and decimals" },
        { t: "kp", title: "Key points: fractions", items: [
          "Add or subtract fractions with a common denominator (use the LCM of the denominators).",
          "To multiply, multiply tops and bottoms. To divide, flip the second fraction and multiply.",
          "Change a mixed number to an improper fraction before multiplying or dividing: 2 1/3 = 7/3.",
          "BODMAS: Brackets, Of, Division, Multiplication, Addition, Subtraction, in that order.",
          "A recurring decimal is a fraction: for 0.̇ style repeats, 0.363636... = 36/99 = 4/11 (put the repeating block over as many 9s as it has digits).",
          "To compare fractions, convert to decimals or cross-multiply."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line from minus 3 to 4 with minus 3/2, one half, root 2 and 11/4 marked">
<rect x="14" y="10" width="612" height="210" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/>
<line x1="60" y1="120" x2="600" y2="120" stroke="#2b2118" stroke-width="3"/>
<polygon points="610,120 594,113 594,127" fill="#2b2118"/><polygon points="50,120 66,113 66,127" fill="#2b2118"/>
<g stroke="#2b2118" stroke-width="2"><line x1="90" y1="112" x2="90" y2="128"/><line x1="160" y1="112" x2="160" y2="128"/><line x1="230" y1="112" x2="230" y2="128"/><line x1="300" y1="112" x2="300" y2="128"/><line x1="370" y1="112" x2="370" y2="128"/><line x1="440" y1="112" x2="440" y2="128"/><line x1="510" y1="112" x2="510" y2="128"/><line x1="580" y1="112" x2="580" y2="128"/></g>
<g font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#2b2118" text-anchor="middle"><text x="90" y="150">-3</text><text x="160" y="150">-2</text><text x="230" y="150">-1</text><text x="300" y="150">0</text><text x="370" y="150">1</text><text x="440" y="150">2</text><text x="510" y="150">3</text><text x="580" y="150">4</text></g>
<circle cx="195" cy="120" r="7" fill="#E4572E"/><circle cx="335" cy="120" r="7" fill="#2E86AB"/><circle cx="399" cy="120" r="7" fill="#2FA36B"/><circle cx="492" cy="120" r="7" fill="#7A5CC7"/>
<g font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" text-anchor="middle"><text x="195" y="90" fill="#E4572E">-3/2</text><text x="335" y="90" fill="#2E86AB">1/2</text><text x="399" y="64" fill="#2FA36B">√2 ≈ 1.41</text><text x="492" y="90" fill="#7A5CC7">11/4</text></g>
<text x="320" y="200" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">Every real number has exactly one place on the line; bigger numbers lie to the right.</text>
</svg>`, cap: "Fractions, negatives and surds all sit on the same number line. 11/4 = 2.75 lies between 2 and 3; -3/2 lies halfway between -2 and -1." },
        { t: "ex", q: "Simplify 2 1/3 ÷ 1 3/4.", steps: ["2 1/3 = 7/3 and 1 3/4 = 7/4.", "7/3 ÷ 7/4 = 7/3 × 4/7 = 4/3."], a: "4/3 or 1 1/3" },
        { t: "ex", q: "Evaluate 0.0036 ÷ 0.12.", steps: ["Multiply top and bottom by 10000: 36/1200.", "36/1200 = 3/100."], a: "0.03" },
        { t: "ex", q: "Express 0.363636... as a fraction in its lowest terms.", steps: ["The repeating block 36 has two digits, so the fraction is 36/99.", "Divide top and bottom by 9."], a: "4/11" },
        { t: "h", x: "Approximation, standard form, HCF and LCM" },
        { t: "kp", title: "Key points: rounding and standard form", items: [
          "Decimal places count digits after the point. Significant figures count from the first non-zero digit.",
          "To round, look at the next digit: 5 or more rounds up, 4 or less leaves the digit.",
          "0.004052 to 2 significant figures is 0.0041 (leading zeros do not count).",
          "Standard form is A × 10^{n} with 1 ≤ A < 10. 0.000456 = 4.56 × 10^{-4} and 52000 = 5.2 × 10^{4}.",
          "HCF = product of the common prime factors with the smallest powers; LCM = product of all prime factors with the highest powers.",
          "For two numbers, HCF × LCM = product of the two numbers."
        ] },
        { t: "ex", q: "Find the HCF and LCM of 12, 18 and 30.", steps: ["12 = 2^{2} × 3; 18 = 2 × 3^{2}; 30 = 2 × 3 × 5.", "HCF = 2 × 3 = 6.", "LCM = 2^{2} × 3^{2} × 5 = 180."], a: "HCF = 6, LCM = 180" },
        { t: "tip", x: "Word problems that say 'at the same time again', 'all together', or 'smallest number divisible by' want the LCM. Problems that say 'largest equal groups', 'greatest length that divides' want the HCF." },
        { t: "recap", items: ["Base conversion: multiply by place values going to base ten; divide repeatedly going from base ten.", "Fractions: flip and multiply to divide; BODMAS rules the order.", "Standard form: one non-zero digit before the point.", "HCF uses smallest powers, LCM uses largest powers."] },
        { t: "mcq", items: [
          { q: "Convert 10110_{2} to base ten.", o: ["20", "22", "24", "26"], a: 1, why: "16 + 4 + 2 = 22." },
          { q: "Express 87 in base eight.", o: ["127_{8}", "172_{8}", "217_{8}", "271_{8}"], a: 0, why: "87 = 1 × 64 + 2 × 8 + 7, so 127." },
          { q: "Simplify 2 1/2 ÷ 1 1/4.", o: ["2", "1/2", "3 1/8", "2 1/2"], a: 0, why: "5/2 × 4/5 = 2." },
          { q: "Write 0.00372 in standard form.", o: ["3.72 × 10^{-3}", "3.72 × 10^{-2}", "37.2 × 10^{-4}", "3.72 × 10^{3}"], a: 0, why: "Move the point 3 places right to get 3.72, so the power is -3." },
          { q: "The LCM of 8, 12 and 18 is", o: ["36", "72", "144", "24"], a: 1, why: "8 = 2^{3}, 12 = 2^{2} × 3, 18 = 2 × 3^{2}; LCM = 2^{3} × 3^{2} = 72." }
        ] }
      ]
    },
    {
      id: "indices-surds-logs",
      title: "Indices, Surds and Logarithms",
      goal: "After this chapter you can apply the laws of indices, simplify and rationalise surds, and use logarithm laws to solve equations.",
      blocks: [
        { t: "p", x: "Indices, surds and logarithms are three views of the same idea: powers. JAMB repeats these questions every year, usually three or four of them, and the same few rules solve nearly all. Know the laws cold." },
        { t: "h", x: "Laws of indices" },
        { t: "formula", label: "Laws of indices", f: "a^{m} × a^{n} = a^{m+n};  a^{m} ÷ a^{n} = a^{m-n};  (a^{m})^{n} = a^{mn}", note: "The base a must be the same for the first two laws." },
        { t: "formula", label: "Special indices", f: "a^{0} = 1;  a^{-n} = 1/a^{n};  a^{m/n} = (n-th root of a)^{m}", note: "a^{1/2} = √a, a^{1/3} = cube root of a. Take the root first, then the power." },
        { t: "kp", title: "Key points: indices", items: [
          "Same base, multiply: add the powers. Same base, divide: subtract the powers.",
          "A power raised to a power: multiply the powers.",
          "Anything (except 0) to the power 0 is 1.",
          "A negative power means reciprocal: 2^{-3} = 1/8.",
          "For fractional powers take the root first: 27^{2/3} = (cube root of 27)^{2} = 3^{2} = 9.",
          "To solve an equation with the unknown in the power, write both sides with the same base, then equate powers."
        ] },
        { t: "ex", q: "Evaluate 16^{3/4}.", steps: ["Fourth root of 16 is 2.", "2^{3} = 8."], a: "8" },
        { t: "ex", q: "Solve 3^{2x-1} = 27.", steps: ["27 = 3^{3}.", "2x - 1 = 3, so 2x = 4."], a: "x = 2" },
        { t: "ex", q: "Simplify 2^{3} × 2^{-5} ÷ 2^{-1}.", steps: ["Add and subtract powers: 3 + (-5) - (-1) = -1.", "2^{-1} = 1/2."], a: "1/2" },
        { t: "ex", q: "Solve 4^{x} = 8.", steps: ["Write both with base 2: 2^{2x} = 2^{3}.", "2x = 3."], a: "x = 3/2" },
        { t: "trap", x: "(a + b)^{2} is NOT a^{2} + b^{2}, and 2^{3} × 3^{3} cannot be written as 6^{6}. The multiplication law needs the same base. 2^{3} × 3^{3} = (2 × 3)^{3} = 216 is a different law (same power)." },
        { t: "h", x: "Surds" },
        { t: "def", term: "Surd", x: "A root that cannot be written as an exact fraction, such as √2, √3 or √5. √4 = 2 is NOT a surd. Surds have never-ending, non-repeating decimals." },
        { t: "kp", title: "Key points: surds", items: [
          "√a × √b = √(ab) and √a ÷ √b = √(a/b).",
          "To simplify, pull out the biggest square factor: √72 = √(36 × 2) = 6√2.",
          "You can add or subtract only like surds: 5√2 + 2√2 = 7√2, but √2 + √3 stays as it is.",
          "To rationalise a/√b, multiply top and bottom by √b.",
          "To rationalise a/(p + √q), multiply top and bottom by the conjugate (p - √q).",
          "Conjugate pairs multiply to a rational number: (p + √q)(p - √q) = p^{2} - q."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right triangle with legs 1 and 1 and hypotenuse root 2, and a second triangle with legs 1 and root 2 and hypotenuse root 3">
<rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/>
<polygon points="70,210 200,210 70,80" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/>
<rect x="70" y="190" width="20" height="20" fill="none" stroke="#2b2118" stroke-width="2"/>
<text x="135" y="235" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#2b2118">1</text>
<text x="48" y="150" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#2b2118">1</text>
<text x="150" y="132" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" fill="#E4572E">√2</text>
<polygon points="330,210 460,210 330,80" fill="#FEF3C7" stroke="#F2A93B" stroke-width="3"/>
<polygon points="330,80 330,210 340,210" fill="none"/>
<polygon points="330,210 330,100 400,40" fill="none"/>
<text x="285" y="235" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">Pythagoras: 1^2 + 1^2 = 2</text>
<text x="330" y="60" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">so the slant side is √2</text>
<text x="500" y="120" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118">√72 = √36 × √2</text>
<text x="500" y="146" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" fill="#1D4ED8">= 6√2</text>
</svg>`, cap: "A square of side 1 has diagonal √2 (Pythagoras). Surds are exact lengths: leave them in root form rather than rounding." },
        { t: "ex", q: "Simplify √75 - √12.", steps: ["√75 = 5√3 and √12 = 2√3.", "5√3 - 2√3 = 3√3."], a: "3√3" },
        { t: "ex", q: "Rationalise 1/(3 - √2).", steps: ["Multiply top and bottom by (3 + √2).", "Bottom: (3 - √2)(3 + √2) = 9 - 2 = 7.", "Top: 3 + √2."], a: "(3 + √2)/7" },
        { t: "ex", q: "Simplify (√3 + 1)/(√3 - 1).", steps: ["Multiply by (√3 + 1)/(√3 + 1).", "Top: (√3 + 1)^{2} = 3 + 2√3 + 1 = 4 + 2√3.", "Bottom: 3 - 1 = 2.", "(4 + 2√3)/2 = 2 + √3."], a: "2 + √3" },
        { t: "ex", q: "Express 6/√3 in its simplest form.", steps: ["Multiply top and bottom by √3: 6√3/3."], a: "2√3" },
        { t: "h", x: "Logarithms" },
        { t: "def", term: "Logarithm", x: "The logarithm of a number to a base is the power to which the base must be raised to give that number. If a^{b} = c then log_{a} c = b." },
        { t: "fig", svg: `<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Index form a to the power b equals c matches logarithm form log base a of c equals b, with example 2 cubed equals 8">
<rect x="14" y="10" width="612" height="230" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/>
<rect x="40" y="40" width="230" height="80" rx="14" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/>
<rect x="370" y="40" width="230" height="80" rx="14" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/>
<text x="155" y="90" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#2b2118"><tspan fill="#2E86AB" font-weight="bold">a</tspan><tspan dy="-10" font-size="16" fill="#E4572E" font-weight="bold">b</tspan><tspan dy="10"> = </tspan><tspan fill="#2FA36B" font-weight="bold">c</tspan></text>
<text x="485" y="90" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#2b2118">log<tspan dy="8" font-size="16" fill="#2E86AB" font-weight="bold">a</tspan><tspan dy="-8" fill="#2FA36B" font-weight="bold"> c</tspan><tspan> = </tspan><tspan fill="#E4572E" font-weight="bold">b</tspan></text>
<line x1="276" y1="70" x2="364" y2="70" stroke="#2b2118" stroke-width="3"/><polygon points="366,70 352,62 352,78" fill="#2b2118"/><polygon points="274,70 288,62 288,78" fill="#2b2118"/>
<text x="320" y="58" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">same fact</text>
<text x="155" y="148" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">index form</text>
<text x="485" y="148" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">log form</text>
<text x="155" y="200" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#2b2118">2<tspan dy="-10" font-size="15">3</tspan><tspan dy="10"> = 8</tspan></text>
<text x="485" y="200" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#2b2118">log<tspan dy="7" font-size="15">2</tspan><tspan dy="-7"> 8 = 3</tspan></text>
<text x="320" y="224" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">blue = base, red = power, green = the number</text>
</svg>`, cap: "Translate between the two forms by following the colours: the base stays the base, the power becomes the answer of the log." },
        { t: "formula", label: "Laws of logarithms", f: "log(xy) = log x + log y;  log(x/y) = log x - log y;  log(x^{n}) = n log x", note: "All logs must have the same base. Also log_{a} a = 1, log_{a} 1 = 0, and log_{a} x = log x / log a (change of base)." },
        { t: "kp", title: "Key points: logarithms", items: [
          "log_{a} a = 1 and log_{a} 1 = 0 for every base a.",
          "log x with no base written means base 10: log 100 = 2, log 0.001 = -3.",
          "The log of a product is the sum of the logs; of a quotient, the difference.",
          "A power comes down as a multiplier: log 8 = log 2^{3} = 3 log 2.",
          "You cannot take the log of zero or a negative number.",
          "To solve log equations, combine into a single log and remove the logs (or convert to index form)."
        ] },
        { t: "ex", q: "Evaluate log_{2} 32 - log_{2} 4.", steps: ["log_{2} 32 = 5 and log_{2} 4 = 2.", "5 - 2 = 3. (Or log_{2} (32/4) = log_{2} 8 = 3.)"], a: "3" },
        { t: "ex", q: "Given log 2 = 0.3010, find log 5.", steps: ["5 = 10 ÷ 2.", "log 5 = log 10 - log 2 = 1 - 0.3010."], a: "0.6990" },
        { t: "ex", q: "Solve log_{x} 64 = 3.", steps: ["Index form: x^{3} = 64."], a: "x = 4" },
        { t: "ex", q: "Solve log (x + 1) + log (x - 1) = log 15.", steps: ["Combine: log (x + 1)(x - 1) = log 15.", "x^{2} - 1 = 15, so x^{2} = 16 and x = ±4.", "Reject x = -4 because log (-3) does not exist."], a: "x = 4" },
        { t: "ex", q: "Simplify log 25 + log 4.", steps: ["log (25 × 4) = log 100 = 2."], a: "2" },
        { t: "fig", svg: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graphs of y equals 2 to the x and y equals log base 2 of x reflected in the line y equals x">
<rect x="14" y="10" width="612" height="320" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/>
<g stroke="#F3E9D6" stroke-width="1"><line x1="145" y1="35" x2="145" y2="305"/><line x1="190" y1="35" x2="190" y2="305"/><line x1="235" y1="35" x2="235" y2="305"/><line x1="280" y1="35" x2="280" y2="305"/><line x1="325" y1="35" x2="325" y2="305"/><line x1="55" y1="215" x2="325" y2="215"/><line x1="55" y1="170" x2="325" y2="170"/><line x1="55" y1="125" x2="325" y2="125"/><line x1="55" y1="80" x2="325" y2="80"/></g>
<line x1="55" y1="260" x2="335" y2="260" stroke="#2b2118" stroke-width="2"/><line x1="100" y1="305" x2="100" y2="30" stroke="#2b2118" stroke-width="2"/>
<line x1="55" y1="305" x2="325" y2="35" stroke="#8a7a66" stroke-width="2" stroke-dasharray="6 5"/>
<polyline points="55,237.5 77.5,228.2 100,215 122.5,196.4 145,170 167.5,132.6 190,80 203.5,38.6" fill="none" stroke="#E4572E" stroke-width="3"/>
<polyline points="110,305 122.5,305 131.5,283.2 145,260 190,215 235,188.7 280,170 325,155.6" fill="none" stroke="#1D4ED8" stroke-width="3"/>
<circle cx="100" cy="215" r="5" fill="#E4572E"/><circle cx="145" cy="260" r="5" fill="#1D4ED8"/>
<g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="141" y="278">1</text><text x="186" y="278">2</text><text x="231" y="278">3</text><text x="276" y="278">4</text><text x="321" y="278">5</text><text x="82" y="219">1</text><text x="82" y="174">2</text><text x="82" y="129">3</text><text x="82" y="84">4</text><text x="340" y="265">x</text><text x="106" y="44">y</text></g>
<text x="362" y="90" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" fill="#E4572E">y = 2 to the power x</text>
<text x="362" y="120" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" fill="#1D4ED8">y = log base 2 of x</text>
<text x="362" y="150" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#8a7a66">dashed: y = x</text>
<text x="362" y="200" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118">Mirror images in y = x.</text>
<text x="362" y="224" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118">Red cuts the y-axis at 1;</text>
<text x="362" y="248" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118">blue cuts the x-axis at 1.</text>
</svg>`, cap: "The log graph is the exponential graph reflected in y = x. It never touches the y-axis because log of zero does not exist." },
        { t: "jamb", x: "Expect questions like 'evaluate 27^{2/3}', 'simplify (√3 + √2)(√3 - √2)', 'rationalise ...', 'if log_{x} 8 = 3 find x', and 'solve 2^{x+1} = 32'. They rarely need long working; the trick is to rewrite everything in the same base. Logarithm table questions (reading log of 4.56) now appear less than before, but know that the whole-number part of the log (the characteristic) comes from the position of the decimal point." },
        { t: "recap", items: ["Same base: multiply adds powers, divide subtracts powers, power of a power multiplies.", "Negative power = reciprocal; fractional power = root.", "Rationalise using the conjugate; (p + √q)(p - √q) = p^{2} - q.", "log_{a} c = b means a^{b} = c; add logs for products, subtract for quotients."] },
        { t: "mcq", items: [
          { q: "Evaluate 16^{3/4}.", o: ["4", "8", "12", "64"], a: 1, why: "Fourth root of 16 is 2 and 2^{3} = 8." },
          { q: "Simplify √75 - √12.", o: ["3√3", "7√3", "√63", "3"], a: 0, why: "5√3 - 2√3 = 3√3." },
          { q: "Rationalise 4/(√5 - 1).", o: ["√5 + 1", "√5 - 1", "4(√5 + 1)", "(√5 + 1)/4"], a: 0, why: "4(√5 + 1)/(5 - 1) = √5 + 1." },
          { q: "Evaluate log_{2} 32 - log_{2} 4.", o: ["3", "8", "2", "28"], a: 0, why: "5 - 2 = 3." },
          { q: "If 2^{x+1} = 32, then x equals", o: ["3", "4", "5", "16"], a: 1, why: "32 = 2^{5}, so x + 1 = 5 and x = 4." }
        ] }
      ]
    },
    {
      id: "sets",
      title: "Sets and Venn Diagrams",
      goal: "After this chapter you can use set notation, count subsets and solve two-set and three-set Venn diagram problems.",
      blocks: [
        { t: "p", x: "A set is a well-defined collection of objects. JAMB loves Venn diagram word problems: they look long but follow one routine. Start from the middle (the overlap) and work outwards." },
        { t: "def", term: "Set", x: "A collection of distinct objects called elements or members, written inside curly brackets, e.g. A = {2, 4, 6, 8}. We write 4 ∈ A for 'is a member of' and 5 ∉ A for 'is not a member of'." },
        { t: "table", head: ["Symbol", "Meaning", "Example"], rows: [
          ["∪", "union: in A or B or both", "{1, 2} ∪ {2, 3} = {1, 2, 3}"],
          ["∩", "intersection: in both A and B", "{1, 2} ∩ {2, 3} = {2}"],
          ["A'", "complement: in the universal set U but not in A", "U = {1, 2, 3}, A = {1} gives A' = {2, 3}"],
          ["A \\ B", "A without B (difference)", "{1, 2, 3} \\ {2} = {1, 3}"],
          ["⊂", "is a subset of", "{1, 2} ⊂ {1, 2, 3}"],
          ["∅ or { }", "the empty set", "Even primes greater than 2"],
          ["n(A)", "number of elements in A", "n({a, b, c}) = 3"]
        ], cap: "Set notation that JAMB uses" },
        { t: "kp", title: "Key points: sets", items: [
          "A set with n elements has 2^{n} subsets; 2^{n} - 1 of them are proper subsets (everything except the set itself).",
          "The empty set is a subset of every set, and it has no elements: n(∅) = 0.",
          "n(A ∪ B) = n(A) + n(B) - n(A ∩ B).",
          "Disjoint sets have nothing in common: A ∩ B = ∅.",
          "De Morgan: (A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'.",
          "{0} is not the empty set: it has one element, zero.",
          "Repeated elements are counted once: {a, a, b} = {a, b}."
        ] },
        { t: "ex", q: "A = {1, 2, 3, 4, 5, 6} and B = {2, 4, 6, 8}. Find A ∩ B, A ∪ B and A \\ B.", steps: ["Common elements: 2, 4, 6.", "All elements together without repeats: 1, 2, 3, 4, 5, 6, 8.", "In A but not in B: 1, 3, 5."], a: "A ∩ B = {2, 4, 6}; A ∪ B = {1, 2, 3, 4, 5, 6, 8}; A \\ B = {1, 3, 5}" },
        { t: "ex", q: "How many subsets has {a, b, c, d}? How many are proper?", steps: ["2^{4} = 16 subsets.", "Proper subsets exclude the set itself: 16 - 1 = 15."], a: "16 subsets, 15 proper subsets" },
        { t: "h", x: "Two-set problems" },
        { t: "steps", title: "How to solve a Venn problem", items: [
          "Draw a rectangle for U and the right number of overlapping circles.",
          "Fill the innermost region first (the 'both' or 'all three' number).",
          "Subtract it from each set total to get the 'only' regions.",
          "Add all regions; whatever remains of the total goes outside the circles ('neither').",
          "Answer the question by adding the correct regions, reading the wording carefully (only, at least, exactly)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Venn diagram of 60 students: 25 football only, 10 both, 18 basketball only, 7 neither">
<rect x="30" y="20" width="580" height="310" rx="12" fill="#FFFDF7" stroke="#2b2118" stroke-width="2"/>
<text x="46" y="46" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" fill="#2b2118">U = 60</text>
<circle cx="240" cy="185" r="105" fill="#2E86AB" fill-opacity="0.35" stroke="#2E86AB" stroke-width="3"/>
<circle cx="370" cy="185" r="105" fill="#F2A93B" fill-opacity="0.4" stroke="#F2A93B" stroke-width="3"/>
<g font-family="Arial, Helvetica, sans-serif" fill="#2b2118" text-anchor="middle">
<text x="190" y="70" font-size="16" font-weight="bold" fill="#2E86AB">Football (35)</text>
<text x="430" y="70" font-size="16" font-weight="bold" fill="#b87310">Basketball (28)</text>
<text x="188" y="195" font-size="30" font-weight="bold">25</text>
<text x="305" y="195" font-size="30" font-weight="bold">10</text>
<text x="425" y="195" font-size="30" font-weight="bold">18</text>
<text x="560" y="300" font-size="26" font-weight="bold">7</text>
<text x="560" y="274" font-size="14">neither</text>
<text x="188" y="218" font-size="13">football only</text>
<text x="305" y="218" font-size="13">both</text>
<text x="425" y="218" font-size="13">basketball only</text>
</g>
</svg>`, cap: "Start with the 10 in the overlap, then 35 - 10 = 25 and 28 - 10 = 18. 25 + 10 + 18 = 53, so 60 - 53 = 7 play neither." },
        { t: "ex", q: "In a class of 60, 35 play football, 28 play basketball and 10 play both. How many play neither?", steps: ["n(F ∪ B) = 35 + 28 - 10 = 53.", "Neither = 60 - 53."], a: "7" },
        { t: "ex", q: "In a class of 40, 25 speak Yoruba, 20 speak Hausa and 5 speak neither. How many speak both?", steps: ["Those who speak at least one language = 40 - 5 = 35.", "35 = 25 + 20 - both, so both = 45 - 35."], a: "10" },
        { t: "h", x: "Three-set problems" },
        { t: "p", x: "For three sets the key formula is n(A ∪ B ∪ C) = n(A) + n(B) + n(C) - n(A ∩ B) - n(B ∩ C) - n(A ∩ C) + n(A ∩ B ∩ C). In practice, JAMB expects you to draw the diagram and fill it in from the centre." },
        { t: "fig", svg: `<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-set Venn diagram for 100 students with Mathematics, Physics and Chemistry regions filled in">
<rect x="30" y="14" width="580" height="326" rx="12" fill="#FFFDF7" stroke="#2b2118" stroke-width="2"/>
<text x="46" y="40" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" fill="#2b2118">U = 100</text>
<circle cx="260" cy="140" r="88" fill="#1D4ED8" fill-opacity="0.3" stroke="#1D4ED8" stroke-width="3"/>
<circle cx="360" cy="140" r="88" fill="#E4572E" fill-opacity="0.3" stroke="#E4572E" stroke-width="3"/>
<circle cx="310" cy="226" r="88" fill="#2FA36B" fill-opacity="0.3" stroke="#2FA36B" stroke-width="3"/>
<g font-family="Arial, Helvetica, sans-serif" fill="#2b2118" text-anchor="middle" font-size="22" font-weight="bold">
<text x="222" y="130">28</text><text x="398" y="130">20</text><text x="310" y="276">13</text>
<text x="310" y="110">10</text><text x="262" y="200">7</text><text x="358" y="200">5</text><text x="310" y="168">5</text>
<text x="565" y="310">12</text>
</g>
<g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold">
<text x="48" y="86" fill="#1D4ED8">Maths (50)</text>
<text x="592" y="86" text-anchor="end" fill="#E4572E">Physics (40)</text>
<text x="310" y="330" text-anchor="middle" fill="#2FA36B">Chemistry (30)</text>
<text x="565" y="286" text-anchor="middle" fill="#2b2118" font-size="14" font-weight="normal">neither</text>
</g>
</svg>`, cap: "Fill the triple overlap (5) first, then the three pairs minus 5, then the 'only' regions. Regions add to 88, so 12 take none of the subjects." },
        { t: "ex", q: "Of 100 students, 50 take Maths, 40 Physics and 30 Chemistry; 15 take Maths and Physics, 10 Physics and Chemistry, 12 Maths and Chemistry, and 5 take all three. How many take none, and how many take Maths only?", steps: ["Union = 50 + 40 + 30 - 15 - 10 - 12 + 5 = 88, so none = 100 - 88 = 12.", "Maths only = 50 - (15 - 5) - (12 - 5) - 5 = 50 - 10 - 7 - 5 = 28."], a: "12 take none; 28 take Maths only" },
        { t: "trap", x: "In a three-set problem, the pair totals (like 15 for Maths and Physics) already include the students who take all three subjects. Subtract the triple overlap before writing a number in a pair-only region." },
        { t: "tip", x: "Read the question word by word: 'only Maths' excludes overlaps; 'Maths' alone usually means all of the Maths circle; 'at least two' means pair regions plus the centre; 'exactly one' means the three 'only' regions." },
        { t: "jamb", x: "Venn word problems (50-100 students, two or three subjects) appear nearly every year. Others ask for the number of subsets, to list A ∩ B, or to shade a region such as (A ∪ B)'. Practise reading the shaded region from a diagram." },
        { t: "recap", items: ["n(A ∪ B) = n(A) + n(B) - n(A ∩ B).", "A set of n elements has 2^{n} subsets.", "Fill the middle of the Venn diagram first.", "Everything outside the circles but inside U is 'neither'."] },
        { t: "mcq", items: [
          { q: "How many subsets does {a, b, c, d, e} have?", o: ["10", "25", "32", "31"], a: 2, why: "2^{5} = 32." },
          { q: "If n(P) = 18, n(Q) = 14 and n(P ∪ Q) = 25, find n(P ∩ Q).", o: ["7", "11", "32", "4"], a: 0, why: "n(P ∩ Q) = 18 + 14 - 25 = 7." },
          { q: "In a class of 50, 30 offer Physics, 25 offer Chemistry and 10 offer neither. How many offer both?", o: ["5", "10", "15", "20"], a: 2, why: "Union = 40, so both = 30 + 25 - 40 = 15." },
          { q: "U = {1, 2, ..., 10}, A = {2, 4, 6, 8, 10}, B = {1, 2, 3, 4, 5}. Find (A ∪ B)'.", o: ["{7, 9}", "{7}", "{9}", "{6, 8, 10}"], a: 0, why: "A ∪ B = {1, 2, 3, 4, 5, 6, 8, 10}; the elements of U left out are 7 and 9." }
        ] }
      ]
    }
  ]
};
