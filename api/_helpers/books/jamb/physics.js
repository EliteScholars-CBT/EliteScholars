export default {
  id: "physics",
  subject: "Physics",
  title: "Physics",
  color: "#B45309",
  tint: "#FEF3C7",
  tagline: "Measurement, motion and forces explained with diagrams, formulas and worked numerical examples in the style JAMB asks them.",
  chapters: [
    {
      id: "measurement-units",
      title: "Measurement, Units and Dimensions",
      goal: "After this chapter you can use SI units, tell scalars from vectors, convert units and check formulas using dimensions.",
      blocks: [
        { t: "p", x: "Physics begins with measurement. Every physical quantity is a number with a unit, and JAMB often tests whether you know the correct unit or can spot a wrong formula. This chapter is short but it protects marks in every later topic." },
        { t: "h", x: "Fundamental and derived quantities" },
        { t: "table", head: ["Fundamental quantity", "SI unit", "Symbol"], rows: [
          ["Length", "metre", "m"],
          ["Mass", "kilogram", "kg"],
          ["Time", "second", "s"],
          ["Electric current", "ampere", "A"],
          ["Temperature", "kelvin", "K"],
          ["Amount of substance", "mole", "mol"],
          ["Luminous intensity", "candela", "cd"]
        ], cap: "The seven base quantities of the SI system" },
        { t: "kp", title: "Key points: quantities", items: [
          "Derived quantities are built from the base ones: speed = length / time, so its unit is m/s.",
          "A **scalar** has size only (mass, time, speed, energy, temperature).",
          "A **vector** has size and direction (displacement, velocity, force, acceleration, momentum).",
          "Force: newton (N) = kg m/s^{2}. Energy and work: joule (J) = N m. Power: watt (W) = J/s. Pressure: pascal (Pa) = N/m^{2}.",
          "Prefixes: kilo (10^{3}), mega (10^{6}), giga (10^{9}), milli (10^{-3}), micro (10^{-6}), nano (10^{-9}).",
          "To convert 72 km/h to m/s, multiply by 1000/3600, i.e. divide by 3.6: 72 km/h = 20 m/s."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A scalar shown as a number only, and a vector shown as an arrow with length and direction"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="40" y="40" width="250" height="170" rx="14" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="165" y="76" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold" fill="#B45309">Scalar</text><text x="165" y="130" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="bold" fill="#2b2118">30 kg</text><text x="165" y="170" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">size only</text><text x="165" y="192" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">mass, time, speed, energy</text><rect x="350" y="40" width="250" height="170" rx="14" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><text x="475" y="76" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold" fill="#1D4ED8">Vector</text><line x1="390" y1="130" x2="545" y2="95" stroke="#E4572E" stroke-width="5"/><polygon points="560,92 540,86 544,105" fill="#E4572E"/><text x="475" y="168" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">size and direction</text><text x="475" y="192" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">force, velocity, displacement</text></svg>`, cap: "A vector is drawn as an arrow: the length shows the size and the arrowhead shows the direction." },
        { t: "ex", q: "Express 2.5 km in metres and 450 g in kilograms.", steps: ["2.5 km = 2.5 × 1000 m = 2500 m.", "450 g = 450 ÷ 1000 kg."], a: "2500 m and 0.45 kg" },
        { t: "ex", q: "Convert 90 km/h to m/s.", steps: ["Divide by 3.6: 90 ÷ 3.6."], a: "25 m/s" },
        { t: "h", x: "Dimensions" },
        { t: "p", x: "The dimension of a quantity shows how it is built from mass [M], length [L] and time [T]. Speed has dimension [L T^{-1}], acceleration [L T^{-2}] and force [M L T^{-2}]. Both sides of a correct equation must have the same dimensions." },
        { t: "ex", q: "Show that v = u + at is dimensionally consistent.", steps: ["[v] = L T^{-1} and [u] = L T^{-1}.", "[at] = (L T^{-2})(T) = L T^{-1}.", "Every term has dimension L T^{-1}."], a: "Both sides have dimension L T^{-1}, so the equation is consistent." },
        { t: "trap", x: "Matching dimensions proves an equation can be right but not that it is right. Numbers such as 1/2 have no dimension, so a formula like s = ut + (1/2)at^{2} passes the test but so would s = ut + 5at^{2}." },
        { t: "jamb", x: "Typical items: the SI unit of a derived quantity (pressure, power, work), which of a list is a vector, and conversions such as km/h to m/s. Learn the unit table until it is automatic." },
        { t: "recap", items: ["Seven base SI quantities; everything else is derived.", "Scalars have size only; vectors need direction too.", "N = kg m/s^{2}, J = N m, W = J/s, Pa = N/m^{2}.", "km/h to m/s: divide by 3.6."] },
        { t: "mcq", items: [
          { q: "Which of these is a vector quantity?", o: ["Speed", "Mass", "Momentum", "Energy"], a: 2, why: "Momentum has direction as well as size." },
          { q: "The SI unit of power is", o: ["joule", "watt", "newton", "pascal"], a: 1, why: "Power is energy per second: J/s = watt." },
          { q: "Convert 54 km/h to m/s.", o: ["10", "15", "20", "54"], a: 1, why: "54 ÷ 3.6 = 15." },
          { q: "The dimension of acceleration is", o: ["L T", "L T^{-1}", "L T^{-2}", "M L T^{-2}"], a: 2, why: "Acceleration is velocity per unit time: (L T^{-1})/T = L T^{-2}." }
        ] }
      ]
    },
    {
      id: "motion",
      title: "Motion in a Straight Line",
      goal: "After this chapter you can use the equations of uniform acceleration, read distance-time and velocity-time graphs and handle free fall.",
      blocks: [
        { t: "p", x: "Motion is the most heavily tested part of mechanics. The same four equations solve almost every question; the skill is choosing the right one and reading graphs correctly." },
        { t: "def", term: "Speed and velocity", x: "Speed is distance per unit time (scalar). Velocity is displacement per unit time (vector). Acceleration is the rate of change of velocity, a = (v - u)/t, measured in m/s^{2}." },
        { t: "formula", label: "Equations of uniform acceleration", f: "v = u + at;  s = ut + (1/2)at^{2};  v^{2} = u^{2} + 2as", note: "u = starting velocity, v = final velocity, a = acceleration, t = time, s = displacement. They work only when a is constant." },
        { t: "steps", title: "Choose the equation", items: [
          "List what you know (u, v, a, t, s) and what you want.",
          "If time is missing, use v^{2} = u^{2} + 2as.",
          "If s is missing, use v = u + at.",
          "If v is missing, use s = ut + (1/2)at^{2}.",
          "Check signs: take the direction of motion as positive; deceleration is negative a."
        ] },
        { t: "ex", q: "A car starts from rest and accelerates uniformly at 3 m/s^{2} for 8 s. Find its final velocity and the distance covered.", steps: ["v = u + at = 0 + 3 × 8 = 24 m/s.", "s = ut + (1/2)at^{2} = 0 + 0.5 × 3 × 64 = 96 m."], a: "24 m/s and 96 m" },
        { t: "ex", q: "A bus moving at 20 m/s brakes uniformly and stops in 100 m. Find the deceleration.", steps: ["v^{2} = u^{2} + 2as gives 0 = 400 + 2a(100).", "a = -400/200 = -2."], a: "2 m/s^{2} (deceleration)" },
        { t: "h", x: "Motion graphs" },
        { t: "fig", svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Velocity-time graph: velocity rises from 0 to 20 m/s in 5 s, stays constant until 15 s, then falls to 0 at 20 s, with areas marked"><rect x="14" y="10" width="612" height="300" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="80" y1="260" x2="590" y2="260" stroke="#2b2118" stroke-width="2"/><line x1="80" y1="260" x2="80" y2="40" stroke="#2b2118" stroke-width="2"/><polygon points="80,260 180,100 380,100 480,260" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><line x1="180" y1="100" x2="180" y2="260" stroke="#B45309" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="380" y1="100" x2="380" y2="260" stroke="#B45309" stroke-width="1.5" stroke-dasharray="5 4"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="50" y="104">20</text><text x="62" y="264">0</text><text x="174" y="282">5</text><text x="372" y="282">15</text><text x="474" y="282">20</text><text x="560" y="282">t (s)</text><text x="38" y="52">v (m/s)</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold"><text x="120" y="200" fill="#E4572E">speeding up</text><text x="215" y="160" fill="#1D4ED8">constant velocity</text><text x="390" y="200" fill="#2FA36B">slowing down</text></g><text x="215" y="300" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">Area under the graph = distance. Gradient = acceleration.</text></svg>`, cap: "In a velocity-time graph the gradient is the acceleration and the area under the line is the distance travelled." },
        { t: "kp", title: "Key points: graphs", items: [
          "Distance-time graph: gradient = speed. A horizontal line means at rest.",
          "Velocity-time graph: gradient = acceleration; area under the graph = distance.",
          "A horizontal line on a v-t graph means constant velocity (zero acceleration).",
          "A negative gradient on a v-t graph means deceleration.",
          "For the graph above, total distance = trapezium area = (1/2)(10 + 20) × 20 = 300 m."
        ] },
        { t: "ex", q: "Using the graph above, find the acceleration in the first 5 s and the total distance travelled.", steps: ["Acceleration = gradient = (20 - 0)/5 = 4 m/s^{2}.", "Area of trapezium with parallel sides 20 s and 10 s and height 20 m/s: (1/2)(20 + 10) × 20 = 300."], a: "4 m/s^{2}; 300 m" },
        { t: "h", x: "Free fall" },
        { t: "p", x: "An object moving only under gravity has constant downward acceleration g, about 10 m/s^{2} in JAMB questions (9.8 m/s^{2} in exact work), whatever its mass. Use the same equations with a = g (downward positive) or a = -g (upward positive)." },
        { t: "ex", q: "A stone is dropped from a cliff and takes 3 s to reach the ground. Taking g = 10 m/s^{2}, find the height and the speed on impact.", steps: ["u = 0, so s = (1/2)gt^{2} = 0.5 × 10 × 9 = 45 m.", "v = u + gt = 30 m/s."], a: "45 m and 30 m/s" },
        { t: "ex", q: "A ball is thrown vertically upward at 20 m/s. How high does it rise? (g = 10 m/s^{2})", steps: ["At the top v = 0. Using v^{2} = u^{2} + 2as with a = -10: 0 = 400 - 20s.", "s = 400/20."], a: "20 m" },
        { t: "trap", x: "At the highest point of a throw the velocity is zero but the acceleration is still g downward, not zero. Heavy and light objects fall together in a vacuum; air resistance is the only reason a feather falls slowly." },
        { t: "jamb", x: "Expect several motion questions each year: v = u + at problems, stopping distance, reading a v-t graph for acceleration or distance, and free-fall time or height." },
        { t: "recap", items: ["Three equations for uniform acceleration: choose by the missing variable.", "v-t graph: gradient = acceleration, area = distance.", "Free fall: a = g, about 10 m/s^{2}.", "At the top of a throw v = 0 but a = g."] },
        { t: "mcq", items: [
          { q: "A car accelerates from 10 m/s to 30 m/s in 5 s. Its acceleration is", o: ["2 m/s^{2}", "4 m/s^{2}", "6 m/s^{2}", "8 m/s^{2}"], a: 1, why: "a = (30 - 10)/5 = 4." },
          { q: "A body starts from rest with acceleration 2 m/s^{2}. The distance in 6 s is", o: ["12 m", "24 m", "36 m", "72 m"], a: 2, why: "s = (1/2)(2)(36) = 36." },
          { q: "The area under a velocity-time graph gives", o: ["acceleration", "distance travelled", "force", "speed"], a: 1, why: "Velocity multiplied by time is distance." },
          { q: "A stone is dropped and takes 2 s to hit the ground. Taking g = 10 m/s^{2}, the height is", o: ["10 m", "20 m", "40 m", "5 m"], a: 1, why: "s = (1/2)(10)(4) = 20." }
        ] }
      ]
    },
    {
      id: "newton-forces",
      title: "Newton's Laws, Momentum and Friction",
      goal: "After this chapter you can apply F = ma, conserve momentum in collisions and handle friction and weight problems.",
      blocks: [
        { t: "p", x: "A force is a push or a pull; it changes the speed, direction or shape of a body. Newton's three laws link force to motion, and momentum conservation solves collision questions quickly." },
        { t: "table", head: ["Law", "Statement", "Everyday example"], rows: [
          ["First (inertia)", "A body stays at rest or moves with constant velocity unless a resultant force acts on it.", "Passengers lurch forward when a bus brakes."],
          ["Second", "Resultant force = mass × acceleration, F = ma.", "A loaded truck accelerates more slowly than an empty one under the same engine force."],
          ["Third", "To every action there is an equal and opposite reaction (on a different body).", "A swimmer pushes the water back and moves forward."]
        ], cap: "Newton's laws of motion" },
        { t: "formula", label: "Force, weight and momentum", f: "F = ma;  W = mg;  momentum p = mv;  F = (mv - mu)/t", note: "Force in newtons, mass in kg, g about 10 m/s^{2}. Weight is a force; mass is not." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A block on a rough floor pulled by a 50 newton force with 20 newton friction and weight balanced by the normal reaction"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="40" y="200" width="560" height="30" fill="#E8DDC9"/><rect x="240" y="120" width="160" height="80" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="320" y="168" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold" fill="#2b2118">10 kg</text><line x1="400" y1="160" x2="540" y2="160" stroke="#2FA36B" stroke-width="5"/><polygon points="552,160 532,150 532,170" fill="#2FA36B"/><text x="480" y="148" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" fill="#2FA36B">pull 50 N</text><line x1="240" y1="160" x2="130" y2="160" stroke="#E4572E" stroke-width="5"/><polygon points="118,160 138,150 138,170" fill="#E4572E"/><text x="170" y="148" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" fill="#E4572E">friction 20 N</text><line x1="320" y1="120" x2="320" y2="50" stroke="#1D4ED8" stroke-width="4"/><polygon points="320,40 311,58 329,58" fill="#1D4ED8"/><text x="345" y="62" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">normal reaction 100 N</text><line x1="320" y1="200" x2="320" y2="250" stroke="#8a7a66" stroke-width="4"/><polygon points="320,260 311,244 329,244" fill="#8a7a66"/><text x="345" y="252" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#8a7a66">weight 100 N</text></svg>`, cap: "Vertical forces balance (100 N each way). Horizontally the resultant is 50 - 20 = 30 N, so a = 30/10 = 3 m/s^{2}." },
        { t: "ex", q: "Using the diagram, find the acceleration of the 10 kg block.", steps: ["Resultant force = 50 - 20 = 30 N.", "a = F/m = 30/10."], a: "3 m/s^{2}" },
        { t: "ex", q: "Find the weight of a 60 kg student (g = 10 m/s^{2}) and the force needed to give a 1200 kg car an acceleration of 2.5 m/s^{2}.", steps: ["W = mg = 60 × 10 = 600 N.", "F = ma = 1200 × 2.5 = 3000 N."], a: "600 N and 3000 N" },
        { t: "h", x: "Momentum and collisions" },
        { t: "def", term: "Conservation of linear momentum", x: "When no external force acts, the total momentum of a system before a collision equals the total momentum after it." },
        { t: "ex", q: "A 2 kg trolley moving at 6 m/s hits a stationary 4 kg trolley and they stick together. Find their common velocity.", steps: ["Momentum before = 2 × 6 + 4 × 0 = 12 kg m/s.", "After: (2 + 4)v = 12, so v = 2."], a: "2 m/s" },
        { t: "ex", q: "A 0.5 kg ball moving at 10 m/s is stopped by a wall in 0.05 s. Find the average force.", steps: ["Change in momentum = 0.5 × 10 - 0 = 5 kg m/s.", "F = 5/0.05 = 100."], a: "100 N" },
        { t: "h", x: "Friction" },
        { t: "kp", title: "Key points: friction", items: [
          "Friction opposes motion between two surfaces in contact and depends on how rough they are.",
          "Limiting friction F = μR, where R is the normal reaction and μ is the coefficient of friction.",
          "On level ground R = mg, so heavier objects have more friction.",
          "Friction is useful (walking, brakes, tyres) and harmful (wear, heat); lubrication and rollers reduce it.",
          "Friction does not depend on the area of contact for solids."
        ] },
        { t: "ex", q: "A 20 kg box is on the point of sliding when pulled by 60 N. Find the coefficient of limiting friction (g = 10 m/s^{2}).", steps: ["R = mg = 200 N.", "μ = F/R = 60/200."], a: "0.3" },
        { t: "trap", x: "Action and reaction act on different bodies, so they never cancel each other. A book on a table: its weight (pull of Earth on the book) and the table's reaction on the book balance because they act on the same body; they are not a Newton's third-law pair." },
        { t: "jamb", x: "Common items: F = ma numericals, momentum conservation with two bodies, weight versus mass, μ = F/R and the idea of resultant force. Check the units: mass in kg, force in N." },
        { t: "recap", items: ["F = ma; resultant force decides acceleration.", "Weight W = mg; mass stays the same everywhere.", "Momentum is conserved in a collision with no external force.", "Limiting friction F = μR."] },
        { t: "mcq", items: [
          { q: "A force of 24 N acts on a 6 kg mass. Its acceleration is", o: ["3 m/s^{2}", "4 m/s^{2}", "18 m/s^{2}", "144 m/s^{2}"], a: 1, why: "a = F/m = 24/6 = 4." },
          { q: "A 3 kg object moving at 4 m/s has momentum", o: ["7 kg m/s", "12 kg m/s", "0.75 kg m/s", "48 kg m/s"], a: 1, why: "p = mv = 3 × 4." },
          { q: "A 5 kg ball at 2 m/s sticks to a stationary 5 kg ball. The common velocity is", o: ["1 m/s", "2 m/s", "4 m/s", "10 m/s"], a: 0, why: "5 × 2 = 10 = (5 + 5)v, so v = 1." },
          { q: "If friction on a 40 kg block is 80 N when it is about to slide, the coefficient of friction is (g = 10 m/s^{2})", o: ["0.1", "0.2", "0.5", "2.0"], a: 1, why: "R = 400 N and μ = 80/400 = 0.2." }
        ] }
      ]
    }
  ]
};
