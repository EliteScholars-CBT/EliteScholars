BLOG_POSTS.push({
  id: "jamb-physics-quick-formulas-and-unit-conversions-you-must-know",
  title: "JAMB Physics Formulas and Unit Conversions: A Quick Sheet That Avoids Unit Traps",
  category: "jamb",
  categoryLabel: "JAMB",
  author: "Michael Joseph",
  authorAvatar: "avatar_1",
  publishAt: "2027-03-01T06:00:00+01:00",
  readTime: 8,
  scene: "calculator",
  tags: ["JAMB Physics", "physics formulas", "unit conversion", "SI units", "UTME", "physics calculations", "JAMB tips"],
  excerpt: "A topic-by-topic formula sheet with the correct units, the conversions JAMB keeps testing, and a simple routine for spotting unit traps hidden in the options.",
  seo: {
    title: "JAMB Physics Formulas and Unit Conversions Sheet",
    description: "Key JAMB Physics formulas by topic with SI units, quick conversions (km/h, g/cm3, kWh, cm2) and worked examples that show how to dodge unit traps.",
    keywords: "JAMB physics formulas, physics unit conversion, SI units, km/h to m/s, g/cm3 to kg/m3, JAMB physics calculations, UTME physics"
  },
  faq: [
    { q: "Which JAMB Physics formulas should I memorise first?", a: "Start with the ones that appear in many topics: speed, v = u + at and its two partners, F = ma, pressure = force/area, density = mass/volume, work = force x distance, power = work/time, Q = mc(change in temperature), V = IR and P = IV. These cover a large share of the calculation questions." },
    { q: "Do I need to convert everything to SI units in JAMB Physics?", a: "Yes, unless the question asks for another unit or the formula is a ratio where the units cancel. The safest habit is to convert every quantity to SI (metres, kilograms, seconds, amperes, kelvin) before you substitute, then convert the answer if the options use something else." },
    { q: "How do I convert km/h to m/s quickly?", a: "Divide by 3.6. So 72 km/h is 72 / 3.6 = 20 m/s. To go back from m/s to km/h, multiply by 3.6." },
    { q: "What value of g should I use in JAMB Physics?", a: "Use the value printed in the question. If none is given, 10 m/s<sup>2</sup> or 9.8 m/s<sup>2</sup> are the usual school values, and the options will normally tell you which one the examiner intended. Check the official JAMB syllabus and past papers for the convention they use." },
    { q: "Why do JAMB options include the same number with different units?", a: "Because examiners know students slip on conversions. A wrong power of ten or a missing unit change produces a number that still appears as an option. Always check the unit written beside each option, not only the digits." }
  ],
  content: `
<h2>Why a formula sheet alone is not enough</h2>
<p>Most students who lose marks in JAMB Physics calculations did not forget the formula. They used the right formula with the wrong unit. A force in kilonewtons, a mass in grams or a time in minutes goes straight into the equation, and the answer comes out a thousand or sixty times too big or small. Then the examiner has that exact wrong answer waiting in option B or C.</p>
<p>So this sheet pairs every formula with its unit. Learn them together. And before every calculation, run this three-second check:</p>
<p>In order: underline every number and its unit, convert to SI, substitute and calculate, convert the answer to the unit used in the options, then ask whether the size is sensible.</p>
<p>Where a question prints values such as g, c (specific heat capacity) or the speed of light, use those values. The numbers below are the usual school ones.</p>

<h2>Mechanics: motion, force, work and energy</h2>
<table>
<thead><tr><th>Quantity</th><th>Formula</th><th>SI unit</th></tr></thead>
<tbody>
<tr><td>Speed</td><td>distance / time</td><td>m/s</td></tr>
<tr><td>Acceleration</td><td>a = (v - u) / t</td><td>m/s<sup>2</sup></td></tr>
<tr><td>Equations of motion</td><td>v = u + at ; s = ut + &frac12;at<sup>2</sup> ; v<sup>2</sup> = u<sup>2</sup> + 2as</td><td>m/s, m</td></tr>
<tr><td>Force</td><td>F = ma</td><td>newton (N)</td></tr>
<tr><td>Weight</td><td>W = mg</td><td>N</td></tr>
<tr><td>Momentum</td><td>p = mv</td><td>kg m/s</td></tr>
<tr><td>Work</td><td>W = Fd</td><td>joule (J)</td></tr>
<tr><td>Kinetic energy</td><td>&frac12;mv<sup>2</sup></td><td>J</td></tr>
<tr><td>Potential energy</td><td>mgh</td><td>J</td></tr>
<tr><td>Power</td><td>work / time</td><td>watt (W)</td></tr>
<tr><td>Pressure</td><td>force / area</td><td>pascal (Pa) = N/m<sup>2</sup></td></tr>
<tr><td>Density</td><td>mass / volume</td><td>kg/m<sup>3</sup></td></tr>
</tbody>
</table>
<p>Equations of motion only work for constant acceleration, and u is always the <em>starting</em> speed. A body "starting from rest" means u = 0. Write that down before anything else.</p>
[[qa A car starts from rest and reaches 72 km/h in 10 s with constant acceleration. Find its acceleration and the distance covered in that time.|Convert first: 72 km/h = 72 / 3.6 = 20 m/s ; Starting from rest so u = 0 ; a = (v - u) / t = 20 / 10 = 2 m/s2 ; s = ut + half of a t squared = 0 + 0.5 x 2 x 10 x 10 = 100 m|a = 2 m/s2 and s = 100 m]]
<p>If you had used 72 directly, you would have got a = 7.2 m/s<sup>2</sup> and s = 360 m, and both of those would very likely be sitting among the options.</p>

<h2>Heat, waves and light</h2>
<table>
<thead><tr><th>Quantity</th><th>Formula</th><th>SI unit</th></tr></thead>
<tbody>
<tr><td>Heat to change temperature</td><td>Q = mc(change in temperature)</td><td>J</td></tr>
<tr><td>Heat to change state</td><td>Q = mL</td><td>J</td></tr>
<tr><td>Wave speed</td><td>v = f x wavelength</td><td>m/s</td></tr>
<tr><td>Frequency and period</td><td>f = 1/T</td><td>hertz (Hz), s</td></tr>
<tr><td>Lens and mirror</td><td>1/f = 1/u + 1/v</td><td>m (or cm, if all three use cm)</td></tr>
<tr><td>Magnification</td><td>v / u</td><td>no unit</td></tr>
<tr><td>Refractive index</td><td>sin i / sin r</td><td>no unit</td></tr>
</tbody>
</table>
<p>Temperature has its own trap. A <em>change</em> of 20 degrees on the Celsius scale is also a change of 20 kelvin, so for Q = mc(change) you do not need to convert. But when a gas law question gives a temperature, you must use kelvin: K = degrees Celsius + 273.</p>
<p>For lens questions, the unit can stay as centimetres if u, v and f are all in centimetres, because the formula is built from reciprocals of the same length. Mixing metres and centimetres is the real danger.</p>
[[qa How much heat is needed to raise the temperature of 500 g of water by 20 degrees Celsius? (specific heat capacity of water = 4200 J/kg/K)|Convert mass: 500 g = 0.5 kg ; Temperature change = 20 K ; Q = mc(change) = 0.5 x 4200 x 20|Q = 42,000 J (42 kJ)]]

<h2>Electricity and magnetism</h2>
<table>
<thead><tr><th>Quantity</th><th>Formula</th><th>Unit</th></tr></thead>
<tbody>
<tr><td>Charge</td><td>Q = It</td><td>coulomb (C)</td></tr>
<tr><td>Ohm's law</td><td>V = IR</td><td>volt (V), ampere (A), ohm</td></tr>
<tr><td>Electrical power</td><td>P = IV = I<sup>2</sup>R = V<sup>2</sup>/R</td><td>W</td></tr>
<tr><td>Electrical energy</td><td>E = Pt = IVt</td><td>J, or kWh</td></tr>
<tr><td>Resistors in series</td><td>R = R<sub>1</sub> + R<sub>2</sub></td><td>ohm</td></tr>
<tr><td>Resistors in parallel</td><td>1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub></td><td>ohm</td></tr>
</tbody>
</table>
<p>With parallel resistors, always check that your answer is smaller than the smallest resistor. If it is bigger, you forgot to flip the fraction at the end.</p>
[[callout warn|The kilowatt-hour trap|A kWh is a unit of energy, not power. 1 kWh = 1000 W x 3600 s = 3,600,000 J. A 2 kW heater used for 3 hours uses 2 x 3 = 6 kWh, which is 6 x 3,600,000 = 21,600,000 J (21.6 MJ).]]

<h2>The conversions JAMB keeps testing</h2>
<p>These are the conversions that decide the answers. Memorise the left column as a habit, not as a list to recite.</p>
<table>
<thead><tr><th>Convert</th><th>Rule</th><th>Example</th></tr></thead>
<tbody>
<tr><td>km/h to m/s</td><td>divide by 3.6</td><td>36 km/h = 10 m/s</td></tr>
<tr><td>g to kg</td><td>divide by 1000</td><td>250 g = 0.25 kg</td></tr>
<tr><td>g/cm<sup>3</sup> to kg/m<sup>3</sup></td><td>multiply by 1000</td><td>2.7 g/cm<sup>3</sup> = 2700 kg/m<sup>3</sup></td></tr>
<tr><td>cm<sup>2</sup> to m<sup>2</sup></td><td>divide by 10,000</td><td>200 cm<sup>2</sup> = 0.02 m<sup>2</sup></td></tr>
<tr><td>cm<sup>3</sup> to m<sup>3</sup></td><td>divide by 1,000,000</td><td>500 cm<sup>3</sup> = 0.0005 m<sup>3</sup></td></tr>
<tr><td>litres to m<sup>3</sup></td><td>divide by 1000</td><td>20 litres = 0.02 m<sup>3</sup></td></tr>
<tr><td>minutes to seconds</td><td>multiply by 60</td><td>3 min = 180 s</td></tr>
<tr><td>kW to W, kJ to J, kV to V</td><td>multiply by 1000</td><td>2.5 kW = 2500 W</td></tr>
<tr><td>mA to A</td><td>divide by 1000</td><td>40 mA = 0.04 A</td></tr>
<tr><td>Celsius to kelvin</td><td>add 273</td><td>27 degrees C = 300 K</td></tr>
</tbody>
</table>
<p>The area and volume rows cause the most damage. Because 1 m = 100 cm, 1 m<sup>2</sup> is 100 x 100 = 10,000 cm<sup>2</sup>, not 100. Likewise 1 m<sup>3</sup> is 100 x 100 x 100 = 1,000,000 cm<sup>3</sup>.</p>
[[qa A force of 600 N acts on an area of 200 cm2. Find the pressure in kPa.|Convert area: 200 / 10000 = 0.02 m2 ; Pressure = force / area = 600 / 0.02 = 30,000 Pa ; Convert: 30,000 / 1000 = 30 kPa|Pressure = 30 kPa]]
<p>A student who divides 200 by 100 gets 2 m<sup>2</sup>, then a pressure of 300 Pa, and that is a typical wrong option.</p>

<h2>How to spot unit traps in the options</h2>
<p>When four options look alike, they are usually the same digits with a different power of ten or a different unit. That pattern is information. Use it.</p>
<p>The safer habits are simple. Convert to SI before substituting, read the unit beside each option and not just the digits, square the length factor for areas and cube it for volumes, and ask whether the answer is realistic (a car cannot really accelerate at 7.2 m/s<sup>2</sup> from a bad conversion of 72).</p>
<p>Three quick tests help:</p>
<ul>
<li><strong>Dimension test.</strong> If the answer should be a force, the units must reduce to kg m/s<sup>2</sup>. If they do not, a term is missing.</li>
<li><strong>Size test.</strong> A person weighs hundreds of newtons, not hundreds of thousands. A kettle is about a kilowatt or two. Rough real-life size removes absurd options.</li>
<li><strong>Last-digit test.</strong> JAMB numbers are designed to come out neat. A long decimal usually means a conversion was skipped.</li>
</ul>
<p>One more worked example, mixing density and conversion:</p>
[[qa A metal block has mass 2.7 kg and volume 1000 cm3. Find its density in kg/m3.|Convert volume: 1000 cm3 = 1000 / 1,000,000 = 0.001 m3 ; Density = mass / volume = 2.7 / 0.001 = 2700 kg/m3 ; Check in g/cm3: 2700 g / 1000 cm3 = 2.7 g/cm3 and 2.7 x 1000 = 2700|Density = 2700 kg/m3]]

<h2>Using this sheet in your revision</h2>
<p>Copy the tables by hand once. Then, instead of rereading them, cover the unit column and write it from memory. Do the same with the conversions. After that, take ten past-question calculations and write only the conversion line before you solve each one. Training the conversion line as a separate habit is what makes it automatic under exam pressure.</p>
<p>Also note the syllabus value of g and any constants that your practice paper prints, and keep using the same ones. Check the official JAMB syllabus and past papers for the current details instead of relying on a classmate's memory.</p>
[[checklist Copy the formula tables by hand and test yourself on the units ; Write the conversion rules for area and volume from memory ; Solve five past-question calculations and write the conversion line first ; Mark every wrong answer as a formula error or a unit error ; Repeat the unit-error questions tomorrow]]
`
},
{
  id: "mensuration-area-surface-area-and-volume-solved-for-waec-neco-and-jamb",
  title: "Mensuration Made Simple: Area, Surface Area and Volume Solved for WAEC, NECO and JAMB",
  category: "lessons",
  categoryLabel: "Lessons",
  author: "Michael Joseph",
  authorAvatar: "avatar_1",
  publishAt: "2027-03-03T06:00:00+01:00",
  readTime: 8,
  scene: "pencil",
  tags: ["mensuration", "area", "volume", "surface area", "cylinder", "cone", "sphere", "frustum", "WAEC Mathematics", "NECO Mathematics"],
  excerpt: "Every mensuration formula you need for plane shapes, cylinders, cones, spheres and frustums, with fully worked examples and the exact value of pi used in each.",
  seo: {
    title: "Mensuration: Area, Surface Area and Volume Solved",
    description: "Mensuration formulas and worked examples for WAEC, NECO and JAMB: plane shapes, cylinder, cone, sphere and frustum, with the value of pi stated.",
    keywords: "mensuration, area and volume formulas, surface area of cone, volume of frustum, cylinder volume, sphere volume, WAEC maths, NECO maths, JAMB maths"
  },
  faq: [
    { q: "Which value of pi should I use in WAEC, NECO and JAMB?", a: "Use the value the question gives. If it says take pi = 22/7, use that. If it says pi = 3.14, use that. If nothing is stated, the usual school choice is 22/7 when the radius is a multiple of 7, and a calculator value otherwise. Always write the value you used." },
    { q: "What is the difference between curved surface area and total surface area?", a: "Curved surface area is the side only. Total surface area adds the flat faces. For a closed cylinder, total = 2 pi r h + 2 pi r<sup>2</sup>. For a cone, total = pi r l + pi r<sup>2</sup>, where l is the slant height." },
    { q: "How do I find the slant height of a cone?", a: "Use Pythagoras on the right-angled triangle formed by the radius, the vertical height and the slant height: l<sup>2</sup> = r<sup>2</sup> + h<sup>2</sup>. For r = 7 and h = 24, l = 25." },
    { q: "How do I convert cm<sup>3</sup> to litres?", a: "1000 cm<sup>3</sup> equals 1 litre, so divide the volume in cm<sup>3</sup> by 1000. For example, 1540 cm<sup>3</sup> is 1.54 litres." },
    { q: "How is the volume of a frustum found?", a: "Either subtract the small cone removed from the top from the full cone, or use V = (pi h / 3)(R<sup>2</sup> + Rr + r<sup>2</sup>), where R and r are the two radii and h is the vertical height of the frustum. Both give the same answer." }
  ],
  content: `
<h2>Before the formulas: three habits that protect your marks</h2>
<p>Mensuration is mostly formula recall, and the formulas are short. What costs marks is carelessness around them. So fix these habits first.</p>
<ul>
<li><strong>State pi.</strong> In this post, pi = 22/7 in every worked example unless I say otherwise. In your exam, use whatever the question says, and write it down.</li>
<li><strong>Radius, not diameter.</strong> If the question gives the diameter, halve it before you do anything else.</li>
<li><strong>Same unit throughout.</strong> Convert all lengths to one unit first. Remember area units are squared and volume units are cubed.</li>
</ul>
<p><strong>Remember:</strong> area and surface area are in square units (cm<sup>2</sup>, m<sup>2</sup>); volume and capacity are in cubic units (cm<sup>3</sup>, m<sup>3</sup>). If your answer has the wrong power, something has gone wrong.</p>

<h2>Plane shapes: the formulas you must know</h2>
<table>
<thead><tr><th>Shape</th><th>Area</th><th>Perimeter</th></tr></thead>
<tbody>
<tr><td>Rectangle</td><td>l x w</td><td>2(l + w)</td></tr>
<tr><td>Square</td><td>s<sup>2</sup></td><td>4s</td></tr>
<tr><td>Triangle</td><td>&frac12; x base x height</td><td>sum of sides</td></tr>
<tr><td>Parallelogram</td><td>base x perpendicular height</td><td>2(a + b)</td></tr>
<tr><td>Trapezium</td><td>&frac12;(a + b) x h</td><td>sum of sides</td></tr>
<tr><td>Circle</td><td>pi r<sup>2</sup></td><td>2 pi r</td></tr>
<tr><td>Sector (angle x)</td><td>(x/360) x pi r<sup>2</sup></td><td>arc = (x/360) x 2 pi r, plus 2r</td></tr>
</tbody>
</table>
<p>The height of a triangle or trapezium is always the perpendicular height, not a slanted side. Examiners like to give the slanted side as a distraction.</p>
<p>Example: a trapezium has parallel sides 10 cm and 16 cm and the distance between them is 7 cm. Area = &frac12; x (10 + 16) x 7 = 13 x 7 = 91 cm<sup>2</sup>.</p>
[[qa A sector of a circle has radius 21 cm and angle 60 degrees. Find its arc length and its area. (pi = 22/7)|Fraction of the circle = 60 / 360 = 1/6 ; Arc length = 1/6 x 2 x 22/7 x 21 = 1/6 x 132 = 22 cm ; Area = 1/6 x 22/7 x 21 x 21 = 1/6 x 1386 = 231 cm2|Arc = 22 cm and area = 231 cm2]]

<h2>Cylinders: easy marks if you read carefully</h2>
<p>A cylinder is a circle stretched upwards. Its volume is the area of the circle times the height.</p>
<p><strong>Cylinder:</strong> V = pi r<sup>2</sup> h; curved area = 2 pi r h; total area = 2 pi r(r + h). A closed cylinder has two circular ends, an open one has one, and a pipe may have none.</p>
[[qa A closed cylinder has radius 7 cm and height 10 cm. Find its volume, curved surface area and total surface area. (pi = 22/7)|Volume = 22/7 x 7 x 7 x 10 = 22 x 7 x 10 = 1540 cm3 ; Curved area = 2 x 22/7 x 7 x 10 = 440 cm2 ; Total area = 2 x 22/7 x 7 x (7 + 10) = 44 x 17 = 748 cm2|V = 1540 cm3, curved area = 440 cm2, total area = 748 cm2]]
<p>Check: 440 plus two circles of area 22/7 x 49 = 154 each gives 440 + 308 = 748. Good. The questions often ask for capacity next: 1540 cm<sup>3</sup> = 1.54 litres.</p>
<p>Look out for "an open tank" or "a cup". The word open means you only count one circular end, so use 2 pi r h + pi r<sup>2</sup>.</p>

<h2>Cones: slant height and the 3 that students forget</h2>
<p>The cone has two heights: the vertical height h and the slant height l along the surface. Volume uses h. Curved area uses l. That is the classic trap.</p>
<p><strong>Cone:</strong> V = (1/3) pi r<sup>2</sup> h; curved area = pi r l; l<sup>2</sup> = r<sup>2</sup> + h<sup>2</sup>; total area = pi r l + pi r<sup>2</sup>. The one-third is because a cone holds exactly one third of the cylinder with the same base and height.</p>
[[qa A cone has base radius 7 cm and vertical height 24 cm. Find the slant height, volume, curved surface area and total surface area. (pi = 22/7)|l squared = 7 x 7 + 24 x 24 = 49 + 576 = 625 so l = 25 cm ; Volume = 1/3 x 22/7 x 49 x 24 = 22 x 7 x 8 = 1232 cm3 ; Curved area = 22/7 x 7 x 25 = 550 cm2 ; Base area = 22/7 x 49 = 154 cm2 so total = 550 + 154 = 704 cm2|l = 25 cm, V = 1232 cm3, curved area = 550 cm2, total area = 704 cm2]]
<p>The numbers 7, 24, 25 are a Pythagorean triple, and WAEC and NECO love such triples. If you spot 3, 4, 5 or 5, 12, 13 or 8, 15, 17, you can skip the square root.</p>

<h2>Spheres and hemispheres</h2>
<p>The sphere has one radius and two formulas: volume (4/3) pi r<sup>3</sup> and surface area 4 pi r<sup>2</sup>. A hemisphere is half of a sphere, so its volume is (2/3) pi r<sup>3</sup>. Its curved surface area is 2 pi r<sup>2</sup>, and if the flat circular face must be counted, add pi r<sup>2</sup> to get a total of 3 pi r<sup>2</sup>.</p>
[[qa Find the volume and surface area of a sphere of radius 21 cm. (pi = 22/7)|Volume = 4/3 x 22/7 x 21 x 21 x 21 = 4/3 x 22/7 x 9261 ; 9261 / 7 = 1323 and 1323 / 3 = 441 ; so V = 4 x 22 x 441 = 38,808 cm3 ; Surface area = 4 x 22/7 x 21 x 21 = 4 x 22 x 63 = 5,544 cm2|V = 38,808 cm3 and surface area = 5,544 cm2]]
<p>When a solid is melted and recast into another solid, the volume stays the same. Set the two volumes equal and solve. For instance, a solid sphere melted into small identical spheres of one-third the radius gives 27 small spheres, because volume scales with the cube of the radius (3<sup>3</sup> = 27).</p>

<h2>Frustums: cone minus cone</h2>
<p>A frustum is what remains when the top of a cone is cut off by a plane parallel to the base, like a bucket or a lampshade. The easiest method is to think of it as a big cone minus the small cone you removed. The two cones are similar, so their radii and heights are in the same ratio.</p>
[[qa A frustum has bottom radius 14 cm, top radius 7 cm and vertical height 12 cm. Find its volume. (pi = 22/7)|Similar triangles: the small cone has half the radius of the big one, so it has half the height too ; Let the small cone height be x. Then x / (x + 12) = 7 / 14 = 1/2 so 2x = x + 12 and x = 12 ; Big cone: radius 14, height 24, V = 1/3 x 22/7 x 196 x 24 = 4,928 cm3 ; Small cone: radius 7, height 12, V = 1/3 x 22/7 x 49 x 12 = 616 cm3 ; Frustum = 4,928 - 616 = 4,312 cm3|Volume = 4,312 cm3]]
<p>The shortcut formula gives the same answer: V = (pi h / 3)(R<sup>2</sup> + Rr + r<sup>2</sup>) = (22/7 x 12 / 3)(196 + 98 + 49) = (22/7 x 4)(343) = 22 x 4 x 49 = 4,312 cm<sup>3</sup>. If the formula is not in your head under pressure, the cone-minus-cone method always works.</p>
<p>For the curved surface of a frustum, use the same idea: curved area of the big cone minus the curved area of the small cone. Remember to use slant heights, not vertical heights.</p>

<h2>Common mistakes and a quick self-test</h2>
<ul>
<li>Using the diameter as the radius. This multiplies the area answer by 4.</li>
<li>Using the vertical height in pi r l.</li>
<li>Forgetting the one-third in cone volume.</li>
<li>Giving cm<sup>2</sup> for a volume.</li>
<li>Writing 22/7 in one line and 3.14 in the next. Pick one and keep it.</li>
</ul>
<p>Self-test: without looking, write the volume and curved area formulas for the cylinder, cone and sphere, and say which height the cone uses in each. Then solve a question where the diameter is given and the shape is open at the top. If you can do both, you are ready for most mensuration questions you will meet.</p>
[[checklist Write all the formulas from memory and check against this post ; Redo the cylinder, cone and sphere examples without looking ; Solve two questions where the diameter is given ; Solve one frustum question using the cone-minus-cone method ; Note the value of pi stated in each past question you try]]
`
},
{
  id: "how-to-study-several-subjects-in-one-week-without-mixing-them-up",
  title: "How to Study Several Subjects in One Week Without Mixing Them Up",
  category: "study-tips",
  categoryLabel: "Study Tips",
  author: "Michael Joseph",
  authorAvatar: "avatar_1",
  publishAt: "2027-03-05T06:00:00+01:00",
  readTime: 7,
  scene: "clock",
  tags: ["study timetable", "interleaving", "blocked practice", "multiple subjects", "exam revision", "study tips", "WAEC", "JAMB"],
  excerpt: "Should you study one subject for a whole day or switch between several? An honest look at interleaving versus blocking, with a sample weekly timetable for Nigerian students.",
  seo: {
    title: "How to Study Several Subjects in a Week Without Mixing Up",
    description: "Interleaving vs blocking explained honestly, plus switching costs and a sample weekly timetable for WAEC, NECO and JAMB students juggling many subjects.",
    keywords: "how to study many subjects, interleaving vs blocking, study timetable Nigeria, WAEC revision timetable, JAMB study plan, switching between subjects"
  },
  faq: [
    { q: "Is it better to study one subject a day or several subjects every day?", a: "A mix usually works best. Studying a single subject for long stretches feels productive, but spreading each subject across the week helps you remember it. Keep each study block focused on one subject, and rotate the subjects across days." },
    { q: "How long should one study block be before I switch subjects?", a: "About 45 to 60 minutes of focused work, then a short break, is a sensible starting point for most students. It is a practical guide rather than a rule, so adjust it if your attention drops sooner." },
    { q: "How do I stop mixing up formulas from Physics and Maths?", a: "Practise them in mixed sets so you have to decide which formula fits the question. Write the topic name at the top of each worked solution, and keep a separate formula page for each subject with units written beside every formula." },
    { q: "How many subjects should I study in a single day?", a: "Two or three is manageable for most students on a school day, and up to four on a weekend with longer blocks. Trying to touch six subjects in an evening leaves you with only thin, shallow sessions." },
    { q: "Does studying late at night help when I have many subjects?", a: "Not usually. Tired study is slow and easy to forget. Put the hardest subject in your best-energy slot, and protect your sleep, because the brain also needs it to hold on to what you studied." }
  ],
  content: `
<h2>The problem: seven subjects, one week, one brain</h2>
<p>A JAMB candidate has four subjects. A WAEC or NECO candidate may have eight or nine. Whichever you are, the same trouble appears: you sit down on Monday and give the whole evening to Chemistry, and by Friday you realise you have not touched Government or Biology. Or you try to touch everything every day and you finish each session with a muddle of half-learned facts.</p>
<p>There is no magic here, but there are two clear ideas worth understanding: <strong>blocking</strong> and <strong>interleaving</strong>.</p>

<h2>Blocking vs interleaving, honestly explained</h2>
<p><strong>Blocked practice</strong> means doing one kind of thing for a long time, for example, thirty quadratic equation questions in a row, or three hours of only Physics. <strong>Interleaved practice</strong> means mixing kinds: a few quadratics, then a few simultaneous equations, then a few from another topic, and coming back later.</p>
[[compare Blocked|Interleaved|Whole evening on one subject ; Thirty similar questions in a row ; Feels smooth and productive ; Easy to see progress|Subjects rotated across the week ; Mixed question sets within one subject ; Feels slower and harder ; Better at telling you which method to use]]
<p>Here is the honest part. Blocked practice <em>feels</em> better. You get quicker, you make fewer mistakes, and you finish the session pleased with yourself. Interleaved practice feels messy because you keep having to ask, "which method does this question need?" That difficulty is exactly the skill an exam tests, because in the exam nobody tells you which chapter a question comes from.</p>
<p>Studies on mixed practice, mostly in maths and in learning to tell similar things apart, have tended to find that students remember more later when problem types are mixed, even though it feels harder in the moment. The evidence is strongest for things like maths problem types and weaker for pure memorising of facts, and results vary with age, topic and how the study is done. So treat interleaving as a useful tool, not a miracle. I would not claim a specific percentage improvement, and you should be wary of anyone who does.</p>
[[callout key|What to take from this|Do not abandon blocking. Use a short block to learn a new topic. Then switch to mixed practice and spaced return visits once you can do the basic method.]]

<h2>The switching cost: why you should not flip every ten minutes</h2>
<p>Interleaving does not mean changing subject every few minutes. Each switch has a cost. Your mind needs time to drop the last topic and load the next one. If you jump between Chemistry, Maths and English every ten minutes, much of your session goes into reloading, and you never reach the deep part of a problem.</p>
<p>The workable compromise is to interleave at two levels:</p>
<ul>
<li><strong>Across the week.</strong> Every subject appears on several different days, so you revisit it before you forget it.</li>
<li><strong>Within a block.</strong> Each block of 45 to 60 minutes stays on one subject, but the practice questions inside it are mixed across topics from that subject.</li>
</ul>
<p>Keep the phone out of reach during the block. A single notification is a switch you did not choose.</p>

<h2>A sample weekly timetable</h2>
<p>This example is for a student with five core subjects (English, Mathematics, Physics, Chemistry, Biology) who has school during the day. It uses one main block on school evenings and longer blocks at the weekend. Adjust the subjects to your own combination, and put your hardest subject in the slot where you have the most energy.</p>
<table>
<thead><tr><th>Day</th><th>Block 1 (about 60 min)</th><th>Block 2 (about 45 min)</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Mathematics: new topic</td><td>English: comprehension or grammar</td></tr>
<tr><td>Tuesday</td><td>Physics: new topic</td><td>Biology: review of last week</td></tr>
<tr><td>Wednesday</td><td>Chemistry: new topic</td><td>Mathematics: mixed past questions</td></tr>
<tr><td>Thursday</td><td>Biology: new topic</td><td>Physics: mixed past questions</td></tr>
<tr><td>Friday</td><td>English: essay or lexis</td><td>Chemistry: mixed past questions</td></tr>
<tr><td>Saturday</td><td>Mathematics and Physics: timed mixed paper (2 blocks)</td><td>Chemistry and Biology: weak-topic repair (2 blocks)</td></tr>
<tr><td>Sunday</td><td>Light review of the week and plan for next week</td><td>Rest</td></tr>
</tbody>
</table>
<p>Notice the pattern. Each subject gets a "learn" slot and a "retrieve" slot a couple of days later. That gap is spacing: you return to a topic just as it is starting to fade, which makes the memory stronger than reading it twice in the same evening.</p>
[[timeline Day 0::Learn the topic in one focused block ; Day 2::Do mixed questions from memory, no notes ; Day 7::Redo the questions you got wrong ; Day 14::Attempt a timed paper that includes the topic]]
<p>If you have more than five subjects, do not add more blocks each evening. Share the slots instead. For example, alternate Government and Economics in the same slot on alternating weeks, and use Saturday for the subjects that have fallen behind.</p>

<h2>Stopping the mix-up: practical tricks</h2>
<p>Confusion happens when two ideas look alike. Examples: speed and velocity, osmosis and diffusion, mean and median, "affect" and "effect". Interleaving can actually help here, because seeing the ideas side by side forces you to notice the difference. Try these:</p>
<ul>
<li><strong>One exercise book per subject.</strong> Or one clearly labelled section. Never mix Physics and Chemistry notes on the same page.</li>
<li><strong>Write the subject and topic at the top of every solution.</strong> When you review later, you see what method you chose and why.</li>
<li><strong>Make contrast cards.</strong> A card with two columns: diffusion on one side, osmosis on the other, with the exact difference written down.</li>
<li><strong>Unit habit.</strong> Write units beside every formula. It stops you borrowing a formula from the wrong chapter.</li>
<li><strong>End-of-block recall.</strong> Close the book and write five things you remember. If you cannot, that block needs a second pass tomorrow.</li>
</ul>
[[qa A student has 3 hours on Saturday and four subjects to revise: Mathematics, Physics, Chemistry and Biology. How could the time be split to avoid both one huge block and constant switching?|Total time is 3 hours = 180 minutes ; Four subjects would give 45 minutes each, which is a sensible single block ; Put the two hardest subjects first while energy is high, with a 10 minute break after the second ; Inside each 45 minute block, mix topics from that subject only|Four blocks of about 40 to 45 minutes, one per subject, with a short break halfway]]

<h2>What to do when the week goes wrong</h2>
<p>NEPA light goes, a relative visits, school runs late. A timetable that collapses at the first disruption is a bad timetable. Build in one empty slot for catch-up, which is what Saturday's repair blocks are for. If you miss a session, do not try to pile two days into one. Slide the plan forward, drop the lowest-priority block and carry on.</p>
<p>Also review the plan every Sunday for five minutes. If a subject keeps getting skipped, either it is placed at a bad time or you are avoiding it because it is hard. Move it to your best slot and make the first task very small, such as five questions.</p>
[[checklist Choose your subjects and write them on one page ; Give each subject a learn slot and a retrieve slot this week ; Keep each block to one subject and mix topics inside it ; Put your phone in another room during blocks ; Schedule one catch-up slot and a five-minute Sunday review]]
`
});
