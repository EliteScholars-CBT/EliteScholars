export default {
  id: "physics",
  subject: "Physics",
  title: "Physics",
  color: "#B45309",
  tint: "#FEF3C7",
  tagline: "The JAMB UTME Physics syllabus made fast: laws, formulas, worked examples, diagrams and practice you can trust.",
  chapters: [
    {
      id: "equilibrium-circular-gravitation",
      title: "Equilibrium, Moments, Circular Motion and Gravitation",
      goal: "After this chapter you can apply the conditions for equilibrium, calculate moments, solve circular motion problems and use the law of gravitation.",
      blocks: [
        { t: "p", x: "These topics are about forces that balance and forces that bend a path. Most JAMB questions are one-line formula problems if you first draw the forces and name the pivot." },
        { t: "formula", label: "Moments and equilibrium", f: "Moment = force × perpendicular distance from the pivot;  Principle of moments: sum of clockwise moments = sum of anticlockwise moments", note: "A body is in equilibrium when the resultant force is zero and the resultant moment about any point is zero. The unit of moment is the newton metre (N m)." },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Uniform metre rule balanced on a pivot with a 4 newton force 30 centimetres left and an unknown force 20 centimetres right"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="90" y="120" width="460" height="14" rx="4" fill="#FDE68A" stroke="#B45309" stroke-width="2"/><polygon points="320,134 296,190 344,190" fill="#B45309"/><line x1="170" y1="70" x2="170" y2="118" stroke="#E4572E" stroke-width="4"/><polygon points="170,120 161,102 179,102" fill="#E4572E"/><line x1="470" y1="70" x2="470" y2="118" stroke="#2FA36B" stroke-width="4"/><polygon points="470,120 461,102 479,102" fill="#2FA36B"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold"><text x="170" y="60" text-anchor="middle" fill="#E4572E">4 N</text><text x="470" y="60" text-anchor="middle" fill="#2FA36B">F = ?</text><text x="320" y="214" text-anchor="middle" fill="#B45309">Pivot</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="245" y="156" text-anchor="middle">30 cm</text><text x="395" y="156" text-anchor="middle">20 cm</text><text x="320" y="238" text-anchor="middle">4 × 30 = F × 20, so F = 6 N</text></g></svg>`, cap: "At balance the anticlockwise moment equals the clockwise moment about the pivot." },
        { t: "ex", q: "A 4 N weight hangs 30 cm to the left of the pivot of a light rule. What force 20 cm to the right balances it?", steps: ["Anticlockwise moment = 4 × 30 = 120 N cm.", "F × 20 = 120."], a: "F = 6 N" },
        { t: "kp", title: "Key points: equilibrium", items: [
          "Three kinds of equilibrium: **stable** (returns after a small push), **unstable** (moves further away) and **neutral** (stays in its new position).",
          "A body is more stable with a **low centre of gravity** and a **wide base**.",
          "The **centre of gravity** of a uniform rod is at its midpoint; the weight acts there.",
          "A **couple** is two equal, opposite, parallel forces that give turning without translation; moment = force × distance between the forces.",
          "For three forces in equilibrium the forces, drawn head to tail, make a closed triangle."
        ] },
        { t: "h", x: "Circular motion" },
        { t: "formula", label: "Circular motion", f: "v = ωr;  ω = 2π/T = 2πf;  a = v²/r = ω²r;  F = mv²/r = mω²r", note: "The acceleration and the force point towards the centre (centripetal). The speed is constant but the velocity changes because its direction changes." },
        { t: "ex", q: "A 0.5 kg stone is whirled in a circle of radius 2 m at 4 m/s. Find the centripetal force.", steps: ["F = mv²/r = 0.5 × 16 / 2."], a: "4 N" },
        { t: "ex", q: "A wheel makes 5 revolutions per second. Find its angular speed.", steps: ["ω = 2πf = 2π × 5."], a: "10π ≈ 31.4 rad/s" },
        { t: "h", x: "Gravitation" },
        { t: "formula", label: "Newton's law of gravitation", f: "F = Gm_{1}m_{2}/r²;  g = GM/R²;  G = 6.67 × 10^{-11} N m² kg^{-2}", note: "Force between two masses is proportional to the product of the masses and inversely proportional to the square of the distance between their centres." },
        { t: "kp", title: "Key points: gravitation", items: [
          "g is about 10 m/s² (9.8) at Earth's surface and decreases as you go higher (inverse square).",
          "Mass is constant everywhere; **weight** (W = mg) changes with g.",
          "Doubling the distance cuts the gravitational force to a quarter.",
          "A satellite in orbit is in free fall: gravity provides the centripetal force, GMm/r² = mv²/r.",
          "**Escape velocity** from Earth is about 11.2 km/s; the **period** of a satellite increases with orbit radius.",
          "A **geostationary** satellite has a period of 24 hours, orbits above the equator and appears fixed in the sky."
        ] },
        { t: "ex", q: "The force between two masses is F. What is the force if the distance between them is trebled?", steps: ["F is proportional to 1/r².", "New force = F/3²."], a: "F/9" },
        { t: "trap", x: "In moments, use the perpendicular distance from the pivot to the line of action of the force, not just any length. In circular motion, centripetal force is not an extra force: it is the name for the inward resultant. And in gravitation, r is measured between centres, not surfaces." },
        { t: "jamb", x: "Expect a moments balance for a rule or seesaw, a stable or unstable equilibrium question, centripetal force or ω, the effect of changing distance on gravitational force, and a satellite or geostationary orbit question." },
        { t: "recap", items: ["Principle of moments: clockwise = anticlockwise.", "F = mv²/r; ω = 2πf.", "F = Gm₁m₂/r²: inverse square.", "Geostationary period = 24 h."] },
        { t: "mcq", items: [
          { q: "A force of 10 N acts 0.5 m from a pivot. The moment is", o: ["5 N m", "20 N m", "0.05 N m", "10.5 N m"], a: 0, why: "10 × 0.5 = 5 N m." },
          { q: "A body moves in a circle of radius 2 m with speed 6 m/s. Its centripetal acceleration is", o: ["18 m/s²", "3 m/s²", "12 m/s²", "36 m/s²"], a: 0, why: "v²/r = 36/2 = 18." },
          { q: "If the distance between two masses doubles, the gravitational force becomes", o: ["one quarter", "half", "double", "four times"], a: 0, why: "Inverse square: 1/2² = 1/4." },
          { q: "A body returns to its original position after a small tilt. Its equilibrium is", o: ["stable", "unstable", "neutral", "dynamic"], a: 0, why: "Returning means stable equilibrium." }
        ] }
      ]
    },
    {
      id: "electrostatics-magnetism",
      title: "Electric Fields, Capacitors and Magnetism",
      goal: "After this chapter you can use Coulomb's law, relate field and potential, work with capacitors and describe magnetic fields and forces.",
      blocks: [
        { t: "p", x: "Electric and magnetic fields are regions where forces act on charges or magnets. JAMB tests definitions, simple formulas and the direction of forces, so learn each law and its sketch." },
        { t: "formula", label: "Electrostatics formulas", f: "F = kq_{1}q_{2}/r²  (k = 9 × 10^{9} N m² C^{-2});  E = F/q;  V = W/q;  E = V/d (uniform field)", note: "Like charges repel; unlike charges attract. Electric field strength E is the force per unit positive charge, in N/C or V/m. Potential V is the work done per unit charge, in volts." },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electric field lines out of a positive charge and into a negative charge, and around a bar magnet from north to south outside"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g stroke="#B45309" stroke-width="2.5" fill="none"><path d="M105 135 C160 135 190 135 225 135"/><path d="M105 135 C140 100 190 100 225 135"/><path d="M105 135 C140 170 190 170 225 135"/><path d="M95 125 C100 70 230 70 235 125"/><path d="M95 145 C100 200 230 200 235 145"/></g><circle cx="95" cy="135" r="16" fill="#E4572E"/><circle cx="235" cy="135" r="16" fill="#1D4ED8"/><g font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="bold" fill="#fff" text-anchor="middle"><text x="95" y="142">+</text><text x="235" y="142">-</text></g><rect x="390" y="115" width="80" height="40" fill="#E4572E"/><rect x="470" y="115" width="80" height="40" fill="#1D4ED8"/><g font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold" fill="#fff" text-anchor="middle"><text x="430" y="142">N</text><text x="510" y="142">S</text></g><g stroke="#2b2118" stroke-width="2" fill="none"><path d="M400 115 C410 50 510 50 540 115"/><path d="M420 115 C430 80 490 80 520 115"/><path d="M400 155 C410 220 510 220 540 155"/><path d="M420 155 C430 190 490 190 520 155"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#2b2118" text-anchor="middle"><text x="165" y="40">Electric field: + to -</text><text x="470" y="40">Magnetic field: N to S outside</text></g></svg>`, cap: "Electric field lines run from positive to negative; magnetic field lines run from north to south outside the magnet." },
        { t: "ex", q: "Two charges of 2 μC and 3 μC are 0.3 m apart in air. Find the force between them.", steps: ["F = 9×10^{9} × 2×10^{-6} × 3×10^{-6} / 0.09.", "= 9×10^{9} × 6×10^{-12} / 0.09 = 0.054/0.09."], a: "0.6 N (repulsive)" },
        { t: "h", x: "Capacitors" },
        { t: "formula", label: "Capacitor formulas", f: "C = Q/V;  Energy W = ½CV² = ½QV;  Parallel: C = C_{1} + C_{2};  Series: 1/C = 1/C_{1} + 1/C_{2}", note: "Capacitance is the charge stored per unit potential difference, measured in farads (F). Capacitors in parallel add; in series the reciprocals add. This is the opposite of resistors." },
        { t: "ex", q: "Find the energy stored in a 10 μF capacitor charged to 200 V.", steps: ["W = ½ × 10×10^{-6} × 200² = ½ × 10^{-5} × 40,000."], a: "0.2 J" },
        { t: "ex", q: "Two capacitors of 6 μF and 3 μF are connected in series. Find the effective capacitance.", steps: ["1/C = 1/6 + 1/3 = 3/6 = 1/2."], a: "2 μF" },
        { t: "kp", title: "Key points: capacitance", items: [
          "A capacitor has two conducting plates separated by an insulator (the **dielectric**).",
          "Capacitance increases with larger plate area, smaller plate separation and a dielectric of higher permittivity: C = εA/d.",
          "A charged capacitor stores energy in its electric field and can be discharged through a resistor.",
          "The time constant of an RC circuit is RC; the bigger the RC, the slower the charge or discharge.",
          "Capacitors block steady (d.c.) current but pass changing (a.c.) current."
        ] },
        { t: "h", x: "Magnetism" },
        { t: "kp", title: "Key points: magnetic fields and forces", items: [
          "Like poles repel; unlike poles attract. A freely suspended magnet settles north-south.",
          "A current-carrying wire has a circular magnetic field around it: direction by the **right-hand grip rule** (thumb along current, fingers curl with the field).",
          "A solenoid gives a field like a bar magnet; its strength increases with more turns, more current or an iron core.",
          "A wire in a magnetic field feels a force F = BIL sin θ. Direction by **Fleming's left-hand rule** (First finger field, seCond finger current, thuMb motion).",
          "A moving charge in a field feels a force F = Bqv, which bends its path into a circle (radius r = mv/Bq).",
          "Magnetic materials: **soft iron** is easy to magnetise and demagnetise (electromagnets, transformer cores); **steel** is hard to magnetise and keeps magnetism (permanent magnets)."
        ] },
        { t: "ex", q: "A wire 0.5 m long carries 4 A at right angles to a field of 0.2 T. Find the force on it.", steps: ["F = BIL = 0.2 × 4 × 0.5."], a: "0.4 N" },
        { t: "trap", x: "Capacitors combine opposite to resistors: parallel adds, series uses reciprocals. Also, the left-hand rule is for motors (force on a current), the right-hand rule for generators (induced current). And do not mix up the units: μC is 10^{-6} C and μF is 10^{-6} F." },
        { t: "jamb", x: "Expect Coulomb's law, the field direction near charges, E = V/d, capacitors in series and parallel, energy stored, Fleming's left-hand rule and the choice of soft iron or steel." },
        { t: "recap", items: ["F = kq₁q₂/r²; E = F/q; E = V/d.", "C = Q/V; energy = ½CV².", "Parallel capacitors add; series reciprocals add.", "F = BIL; left-hand rule for motors."] },
        { t: "mcq", items: [
          { q: "The unit of capacitance is the", o: ["farad", "henry", "tesla", "weber"], a: 0, why: "Capacitance is measured in farads." },
          { q: "Two capacitors of 4 μF each are in parallel. The total capacitance is", o: ["8 μF", "2 μF", "4 μF", "16 μF"], a: 0, why: "Parallel capacitors add." },
          { q: "Material most suitable for the core of an electromagnet is", o: ["soft iron", "steel", "copper", "aluminium"], a: 0, why: "Soft iron magnetises and demagnetises easily." },
          { q: "A force on a current in a magnetic field is found with", o: ["Fleming's left-hand rule", "Fleming's right-hand rule", "Lenz's law", "Ohm's law"], a: 0, why: "The left-hand rule gives the motor force direction." }
        ] }
      ]
    },
    {
      id: "induction-ac",
      title: "Electromagnetic Induction, Transformers and A.C.",
      goal: "After this chapter you can apply Faraday's and Lenz's laws, explain generators and transformers and work with alternating current values.",
      blocks: [
        { t: "p", x: "A changing magnetic field produces an electric current. This single idea explains generators, transformers and induction coils, and it is a regular JAMB topic." },
        { t: "kp", title: "Key points: induction laws", items: [
          "**Faraday's law:** the induced e.m.f. is proportional to the rate of change of magnetic flux linked with the circuit (or the rate of cutting field lines).",
          "**Lenz's law:** the induced current flows in a direction that opposes the change producing it. This follows from conservation of energy.",
          "Induced e.m.f. increases with a stronger magnet, more turns of wire and faster motion.",
          "A straight wire cutting a field gives e = BLv. Direction by **Fleming's right-hand rule**.",
          "**Self-inductance** is the property by which a coil opposes a change of current through it; e = -L dI/dt, measured in henrys (H)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Transformer with a primary coil of 100 turns and secondary coil of 500 turns on an iron core stepping 12 volts up to 60 volts"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="230" y="50" width="180" height="160" fill="none" stroke="#6B7280" stroke-width="22"/><g stroke="#E4572E" stroke-width="5" fill="none"><path d="M230 84 h-40 M230 98 h-40 M230 112 h-40 M230 126 h-40 M230 140 h-40 M230 154 h-40 M230 168 h-40"/></g><g stroke="#2FA36B" stroke-width="5" fill="none"><path d="M410 84 h40 M410 98 h40 M410 112 h40 M410 126 h40 M410 140 h40 M410 154 h40 M410 168 h40 M410 182 h40 M410 70 h40"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><text x="120" y="100" fill="#E4572E">Primary</text><text x="120" y="122" fill="#E4572E">100 turns</text><text x="120" y="144" fill="#E4572E">12 V a.c.</text><text x="530" y="100" fill="#2FA36B">Secondary</text><text x="530" y="122" fill="#2FA36B">500 turns</text><text x="530" y="144" fill="#2FA36B">60 V</text><text x="320" y="232" fill="#2b2118">Vs/Vp = Ns/Np = Ip/Is (ideal)</text></g></svg>`, cap: "A step-up transformer has more turns on the secondary coil, so the voltage rises and the current falls." },
        { t: "h", x: "Transformers" },
        { t: "formula", label: "Ideal transformer", f: "V_{s}/V_{p} = N_{s}/N_{p} = I_{p}/I_{s};  efficiency = (power out / power in) × 100", note: "A step-up transformer has Ns > Np; a step-down has Ns < Np. A transformer works only on a.c., because only a changing current gives a changing flux." },
        { t: "ex", q: "A transformer has 200 turns on the primary and 1000 turns on the secondary. If the primary voltage is 24 V, find the secondary voltage.", steps: ["Vs = Vp × Ns/Np = 24 × 1000/200."], a: "120 V" },
        { t: "ex", q: "A 90% efficient transformer takes 500 W. Find the output power.", steps: ["Output = 0.9 × 500."], a: "450 W" },
        { t: "kp", title: "Key points: transformer losses", items: [
          "**Copper loss:** heating of the windings by current; reduced by thick, low-resistance wire.",
          "**Eddy currents:** heating in the core; reduced by a **laminated** core.",
          "**Hysteresis loss:** energy used in repeated magnetisation; reduced by a soft iron core.",
          "**Flux leakage:** not all flux links both coils; reduced by winding coils on top of each other on a closed core.",
          "Power is transmitted at high voltage so that the current is small and the **I²R heat loss** in cables is low."
        ] },
        { t: "h", x: "Alternating current" },
        { t: "formula", label: "A.C. values", f: "V_{rms} = V_{0}/√2 ≈ 0.707 V_{0};  I_{rms} = I_{0}/√2;  X_{L} = 2πfL;  X_{C} = 1/(2πfC);  Z = √(R² + (X_{L} - X_{C})²)", note: "The r.m.s. value is the d.c. value that gives the same heating. At resonance X_L = X_C, so Z = R and the current is greatest; f = 1/(2π√(LC))." },
        { t: "ex", q: "The peak voltage of a mains supply is 311 V. Find the r.m.s. voltage.", steps: ["Vrms = 311/√2 = 311/1.414."], a: "about 220 V" },
        { t: "ex", q: "Find the reactance of a 0.2 H inductor at 50 Hz (take π = 3.14).", steps: ["XL = 2πfL = 2 × 3.14 × 50 × 0.2."], a: "62.8 Ω" },
        { t: "kp", title: "Key points: a.c. circuits", items: [
          "In a pure resistor, voltage and current are in phase.",
          "In a pure inductor, the voltage **leads** the current by 90°. In a capacitor, the current leads the voltage by 90° (remember CIVIL: in C, I leads V; in L, V leads I).",
          "Inductive reactance rises with frequency; capacitive reactance falls with frequency.",
          "A **choke** (inductor) cuts a.c. with little loss of power; a series resistor would waste power as heat.",
          "A **dynamo** produces a.c. by rotating a coil in a magnetic field; slip rings keep the connection; a commutator makes the output d.c."
        ] },
        { t: "trap", x: "A transformer cannot step up power: if the voltage goes up, the current goes down. Also, the r.m.s. value is not the average value (the true average of a sine wave is zero over a cycle); and the phase rule is easy to reverse, so use CIVIL." },
        { t: "jamb", x: "Expect Lenz's law, transformer turns and voltage ratio, efficiency, reasons for laminating a core, r.m.s. from peak value, reactance and resonance, and the use of slip rings and commutators." },
        { t: "recap", items: ["Vs/Vp = Ns/Np.", "Vrms = V₀/√2.", "XL = 2πfL; XC = 1/(2πfC).", "Resonance when XL = XC."] },
        { t: "mcq", items: [
          { q: "A transformer works only with", o: ["a.c.", "d.c.", "both a.c. and d.c.", "static charge"], a: 0, why: "It needs a changing flux." },
          { q: "A transformer with 50 turns on the primary and 500 on the secondary on 10 V gives", o: ["100 V", "1 V", "50 V", "5000 V"], a: 0, why: "10 × 500/50 = 100 V." },
          { q: "A laminated core reduces", o: ["eddy currents", "copper loss", "flux leakage", "resistance"], a: 0, why: "Thin insulated layers break the paths of eddy currents." },
          { q: "The r.m.s. value of an a.c. whose peak is 10 A is about", o: ["7.07 A", "5 A", "14.1 A", "10 A"], a: 0, why: "10/√2 ≈ 7.07 A." }
        ] }
      ]
    },
    {
      id: "atomic-nuclear",
      title: "Atomic Structure, Radioactivity and Modern Physics",
      goal: "After this chapter you can describe atomic models, the photoelectric effect, radioactive decay, half-life and nuclear energy.",
      blocks: [
        { t: "p", x: "Modern physics is mostly facts and short calculations. Learn the three kinds of radiation, the decay equations and the half-life method, and you will collect easy marks." },
        { t: "kp", title: "Key points: atom and nucleus", items: [
          "**Rutherford's alpha scattering:** most alpha particles passed straight through (atom mostly empty); a few were deflected strongly; very few bounced back (small, dense, positive nucleus).",
          "The nucleus contains **protons** (positive) and **neutrons** (neutral). The atomic number Z is the number of protons; the mass number A is protons plus neutrons.",
          "**Isotopes** have the same Z but different A (same chemistry, different mass).",
          "**Bohr model:** electrons orbit in fixed energy levels; a photon is emitted or absorbed when an electron jumps between levels, with energy hf = E₂ - E₁.",
          "**Thomson** discovered the electron; the plum-pudding model was replaced by Rutherford's nuclear model."
        ] },
        { t: "table", head: ["Radiation", "Nature", "Charge", "Penetration", "Stopped by"], rows: [
          ["Alpha (α)", "Helium nucleus (2p + 2n)", "+2", "Weak, about 5 cm of air", "Paper, skin"],
          ["Beta (β)", "Fast electron", "-1", "Medium", "A few mm of aluminium"],
          ["Gamma (γ)", "Electromagnetic wave", "0", "Very strong", "Thick lead or concrete"]
        ], cap: "The three kinds of radiation. Alpha is the most strongly ionising and gamma the least; alpha is deflected least by a magnetic field because of its large mass." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Radioactive decay curve showing a sample falling from 80 to 40 to 20 to 10 over successive half-lives"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="80" y1="230" x2="560" y2="230" stroke="#2b2118" stroke-width="2"/><line x1="80" y1="230" x2="80" y2="30" stroke="#2b2118" stroke-width="2"/><path d="M80 50 C130 100 170 140 200 140 C250 180 290 190 320 190 C380 215 420 215 440 210 C480 222 520 224 560 226" fill="none" stroke="#B45309" stroke-width="4"/><g fill="#E4572E"><circle cx="80" cy="50" r="6"/><circle cx="200" cy="140" r="6"/><circle cx="320" cy="190" r="6"/><circle cx="440" cy="212" r="6"/></g><g stroke="#8a7a66" stroke-dasharray="5 4" stroke-width="1.5"><line x1="200" y1="140" x2="200" y2="230"/><line x1="320" y1="190" x2="320" y2="230"/><line x1="440" y1="212" x2="440" y2="230"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118" text-anchor="middle"><text x="200" y="250">1 half-life</text><text x="320" y="250">2 half-lives</text><text x="440" y="250">3 half-lives</text><text x="60" y="54" text-anchor="end">80</text><text x="180" y="130">40</text><text x="300" y="180">20</text><text x="420" y="202">10</text><text x="420" y="60" font-weight="bold" fill="#B45309">Activity halves every half-life</text></g></svg>`, cap: "After each half-life, half of the remaining radioactive nuclei are left." },
        { t: "h", x: "Radioactive decay" },
        { t: "formula", label: "Decay laws", f: "N = N_{0}(½)^{n},  n = t / T_{½};  A = λN;  λ = 0.693 / T_{½}", note: "The half-life T½ is the time for half of the nuclei to decay. The decay constant λ is the chance of decay per nucleus per second." },
        { t: "ex", q: "A sample of 80 g has a half-life of 6 hours. How much remains after 24 hours?", steps: ["n = 24/6 = 4 half-lives.", "80 × (1/2)^{4} = 80/16."], a: "5 g" },
        { t: "ex", q: "Write the decay of uranium-238 (Z = 92) by alpha emission.", steps: ["Alpha removes 4 from A and 2 from Z.", "A = 234, Z = 90, which is thorium."], a: "²³⁸U → ²³⁴Th + ⁴He" },
        { t: "ex", q: "Carbon-14 (Z = 6) emits a beta particle. Find the daughter nucleus.", steps: ["Beta emission: A unchanged, Z rises by 1 (a neutron becomes a proton).", "Z = 7 is nitrogen."], a: "¹⁴N (nitrogen-14)" },
        { t: "kp", title: "Key points: decay and uses", items: [
          "Alpha decay: A falls by 4, Z falls by 2. Beta decay: A unchanged, Z rises by 1. Gamma emission: no change in A or Z.",
          "Radioactive decay is **random and spontaneous**: it is not affected by temperature, pressure or chemical state.",
          "A **Geiger-Müller tube** detects radiation; a **cloud chamber** shows tracks (thick for alpha, thin wavy for beta).",
          "Uses: **carbon-14** dating of old organic material, **cobalt-60** gamma in cancer treatment and sterilising, **tracers** in medicine and industry, thickness gauges (beta), smoke detectors (alpha).",
          "Radiation is dangerous because it ionises body cells; protect with lead shielding, distance and short exposure time."
        ] },
        { t: "h", x: "Photoelectric effect and nuclear energy" },
        { t: "formula", label: "Photon and photoelectric equations", f: "E = hf = hc/λ;  hf = φ + ½mv²_{max};  E = mc²", note: "h = 6.63 × 10^{-34} J s. The work function φ is the minimum energy to free an electron; the threshold frequency is f₀ = φ/h." },
        { t: "ex", q: "Light of frequency 1.0 × 10^{15} Hz falls on a metal with work function 3.3 × 10^{-19} J. Find the maximum kinetic energy of the electrons (h = 6.6 × 10^{-34} J s).", steps: ["hf = 6.6×10^{-34} × 1.0×10^{15} = 6.6×10^{-19} J.", "KE = 6.6×10^{-19} - 3.3×10^{-19}."], a: "3.3 × 10^{-19} J" },
        { t: "kp", title: "Key points: photoelectric effect and nuclear energy", items: [
          "Electrons are emitted only if the frequency is above the **threshold frequency**, however bright the light. This supports the particle (photon) nature of light.",
          "Increasing the **intensity** increases the number of electrons (the current), not their maximum energy; increasing the **frequency** increases their maximum energy.",
          "**Fission:** a heavy nucleus (uranium-235) splits after capturing a neutron, releasing energy and more neutrons, giving a chain reaction (used in reactors and bombs).",
          "**Fusion:** light nuclei (hydrogen) join to form helium, releasing energy (the source of the Sun's energy); it needs very high temperatures.",
          "The energy comes from the **mass defect** (lost mass) by E = mc²."
        ] },
        { t: "trap", x: "In alpha decay the mass number falls by 4, but in beta decay it does not change. Also, a half-life is not half the life: after two half-lives a quarter remains, not none. And brighter light does not give faster photoelectrons; only higher frequency does." },
        { t: "jamb", x: "Expect a decay equation, a half-life calculation, the properties of alpha, beta and gamma, a photoelectric statement, fission and fusion, and one use of radioisotopes." },
        { t: "recap", items: ["Alpha: A - 4, Z - 2; beta: Z + 1.", "N = N₀(½)ⁿ with n = t/T½.", "hf = φ + KEmax.", "E = mc²: mass defect gives nuclear energy."] },
        { t: "mcq", items: [
          { q: "Which radiation is not deflected by an electric field?", o: ["Gamma", "Alpha", "Beta", "Cathode rays"], a: 0, why: "Gamma rays are uncharged waves." },
          { q: "A sample of half-life 10 days has 40 g. After 30 days the mass left is", o: ["5 g", "10 g", "20 g", "0 g"], a: 0, why: "3 half-lives: 40/8 = 5 g." },
          { q: "A nucleus loses an alpha particle. Its atomic number", o: ["falls by 2", "falls by 4", "rises by 1", "is unchanged"], a: 0, why: "An alpha particle carries 2 protons away." },
          { q: "The energy of the Sun comes from", o: ["nuclear fusion", "nuclear fission", "chemical burning", "radioactive decay"], a: 0, why: "Hydrogen nuclei fuse into helium." }
        ] }
      ]
    }
  ]
};
