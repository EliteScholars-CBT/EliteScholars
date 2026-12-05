export default {
  id: "physics",
  subject: "Physics",
  title: "Physics",
  color: "#B45309",
  tint: "#FEF3C7",
  tagline: "JAMB UTME Physics in key points: formulas, units, worked examples, diagrams and practice for every repeated topic.",
  chapters: [
    {
      id: "work-energy-power",
      title: "Work, Energy, Power and Simple Machines",
      goal: "After this chapter you can calculate work, kinetic and potential energy, power and efficiency, and use the conservation of energy.",
      blocks: [
        { t: "p", x: "Energy questions in JAMB are short calculations. Learn the four formulas below, keep your units in SI (joules, watts, metres, kilograms) and the marks follow." },
        { t: "formula", label: "Work, energy and power", f: "Work = F × d (force in the direction of motion);  KE = (1/2)mv^{2};  PE = mgh;  Power = Work / time", note: "Unit of work and energy: joule (J). Unit of power: watt (W) = 1 J/s. Use g = 10 m/s^{2} unless told otherwise." },
        { t: "kp", title: "Key points", items: [
          "Work is done only when a force moves its point of application in the direction of the force.",
          "Energy cannot be created or destroyed, only changed from one form to another (**conservation of energy**).",
          "A falling object loses PE and gains the same amount of KE (ignoring air resistance): mgh = (1/2)mv^{2}, so v = √(2gh).",
          "Efficiency = (useful output / input) × 100%; it is always below 100%.",
          "1 kilowatt-hour (kWh) = 3,600,000 J; electricity bills are charged in kWh."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A ball falling from height h: potential energy falls while kinetic energy rises, total stays constant"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="60" y1="240" x2="300" y2="240" stroke="#2b2118" stroke-width="3"/><line x1="90" y1="50" x2="90" y2="240" stroke="#8a7a66" stroke-width="2" stroke-dasharray="6 5"/><circle cx="90" cy="60" r="14" fill="#B45309"/><circle cx="90" cy="150" r="14" fill="#B45309" fill-opacity="0.6"/><circle cx="90" cy="226" r="14" fill="#B45309" fill-opacity="0.3"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="116" y="64">top: all PE (mgh), KE = 0</text><text x="116" y="154">middle: PE and KE share</text><text x="116" y="224">ground: all KE, PE = 0</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><rect x="380" y="60" width="200" height="26" fill="#FDE68A" stroke="#B45309" stroke-width="2"/><text x="390" y="78" fill="#2b2118">Total = PE + KE (constant)</text><text x="380" y="120" fill="#B45309">PE = mgh</text><text x="380" y="146" fill="#2FA36B">KE = (1/2)mv²</text><text x="380" y="190" fill="#2b2118">v = √(2gh)</text></g></svg>`, cap: "As the ball falls, potential energy turns into kinetic energy; the total stays the same." },
        { t: "ex", q: "A 2 kg stone falls from a height of 20 m. Find its speed just before it hits the ground (g = 10 m/s^{2}).", steps: ["PE lost = mgh = 2 × 10 × 20 = 400 J = KE gained.", "(1/2) × 2 × v^{2} = 400, so v^{2} = 400."], a: "v = 20 m/s" },
        { t: "ex", q: "A man lifts a 50 kg load through 4 m in 10 s. Find the work done and his power (g = 10 m/s^{2}).", steps: ["Work = mgh = 50 × 10 × 4 = 2000 J.", "Power = 2000/10."], a: "2000 J; 200 W" },
        { t: "ex", q: "A machine takes in 800 J and gives out 600 J of useful work. Find its efficiency.", steps: ["Efficiency = 600/800 × 100%."], a: "75%" },
        { t: "h", x: "Simple machines" },
        { t: "table", head: ["Term", "Meaning", "Formula"], rows: [
          ["Mechanical advantage (MA)", "How many times the machine multiplies your effort", "Load / Effort"],
          ["Velocity ratio (VR)", "Distance moved by effort per unit distance moved by load", "Effort distance / Load distance"],
          ["Efficiency", "How well a machine uses input work", "(MA / VR) × 100%"],
          ["Lever", "Pivot (fulcrum) with effort and load arms", "Effort × effort arm = Load × load arm"],
          ["Inclined plane", "Ramp that trades distance for force", "VR = length of slope / height"],
          ["Pulley system", "Ropes and wheels", "VR = number of supporting rope sections"]
        ], cap: "Simple machine terms" },
        { t: "ex", q: "A machine with VR = 5 lifts a 400 N load with an effort of 100 N. Find the MA and the efficiency.", steps: ["MA = 400/100 = 4.", "Efficiency = (4/5) × 100%."], a: "MA 4; efficiency 80%" },
        { t: "trap", x: "Work is force times distance in the direction of the force. Carrying a bag horizontally at constant speed does zero work against gravity. Also, do not forget to convert grams to kilograms and minutes to seconds before using the formulas." },
        { t: "jamb", x: "Expect one KE or PE calculation, one power or efficiency question, and one lever or pulley question in most years." },
        { t: "recap", items: ["Work = F × d; power = work/time.", "KE = (1/2)mv^{2}; PE = mgh; energy is conserved.", "Efficiency = useful output/input × 100%.", "MA = load/effort; VR = effort distance/load distance."] },
        { t: "mcq", items: [
          { q: "The SI unit of power is the", o: ["joule", "newton", "watt", "pascal"], a: 2, why: "Power is measured in watts (joules per second)." },
          { q: "The kinetic energy of a 4 kg body moving at 5 m/s is", o: ["20 J", "50 J", "100 J", "10 J"], a: 1, why: "(1/2) × 4 × 25 = 50 J." },
          { q: "A machine has MA = 3 and VR = 4. Its efficiency is", o: ["33%", "60%", "75%", "133%"], a: 2, why: "3/4 × 100% = 75%." },
          { q: "A 10 kg mass is raised 3 m (g = 10 m/s^{2}). Its gain in potential energy is", o: ["30 J", "100 J", "300 J", "1000 J"], a: 2, why: "mgh = 10 × 10 × 3 = 300 J." }
        ] }
      ]
    },
    {
      id: "heat-gas-laws",
      title: "Heat, Temperature and the Gas Laws",
      goal: "After this chapter you can use specific heat capacity and latent heat, explain expansion and apply the gas laws with the Kelvin scale.",
      blocks: [
        { t: "p", x: "Heat is energy (measured in joules); temperature measures how hot something is. JAMB asks about mixtures, change of state and gas laws, so learn the formulas and the Kelvin conversion." },
        { t: "formula", label: "Heat formulas", f: "Q = mcΔθ  (heating or cooling);  Q = mL  (change of state);  T(K) = θ(°C) + 273", note: "c is the specific heat capacity (J/kg K); L is the specific latent heat (J/kg). Temperature changes in °C and K are the same size." },
        { t: "fig", svg: `<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Heating curve of ice to steam showing flat sections at melting and boiling points where latent heat is absorbed"><rect x="14" y="10" width="612" height="270" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="70" y1="240" x2="580" y2="240" stroke="#2b2118" stroke-width="2"/><line x1="70" y1="240" x2="70" y2="40" stroke="#2b2118" stroke-width="2"/><polyline points="70,220 150,180 220,180 330,110 420,110 500,60" fill="none" stroke="#B45309" stroke-width="4"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="150" y="170" font-weight="bold" fill="#0369A1">melting: ice to water</text><text x="300" y="100" font-weight="bold" fill="#E4572E">boiling: water to steam</text><text x="86" y="212">ice</text><text x="250" y="150">water</text><text x="480" y="52">steam</text><text x="300" y="264">Heat added</text><text x="30" y="150" transform="rotate(-90 30 150)">Temperature</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#8a7a66"><text x="150" y="196">0 °C, flat: Q = mL</text><text x="300" y="126">100 °C, flat: Q = mL</text></g></svg>`, cap: "During a change of state the temperature stays constant: the heat added breaks bonds (latent heat) instead of raising temperature." },
        { t: "kp", title: "Key points", items: [
          "Specific heat capacity of water is about 4200 J/kg K; specific latent heat of fusion of ice is about 336,000 J/kg.",
          "Conduction needs a material and works best in metals; convection occurs in fluids (heated fluid rises); radiation needs no medium.",
          "Dull black surfaces absorb and emit radiation best; shiny silver surfaces reflect it (the vacuum flask uses silvered walls and a vacuum).",
          "Solids, liquids and gases expand when heated; water is unusual because it is densest at 4 °C.",
          "Evaporation occurs at any temperature at the surface and causes cooling; boiling occurs at a fixed temperature throughout the liquid."
        ] },
        { t: "ex", q: "How much heat is needed to raise the temperature of 2 kg of water from 20 °C to 70 °C? (c = 4200 J/kg K)", steps: ["Q = mcΔθ = 2 × 4200 × 50."], a: "420,000 J" },
        { t: "ex", q: "Find the heat needed to melt 0.5 kg of ice at 0 °C (L = 336,000 J/kg).", steps: ["Q = mL = 0.5 × 336,000."], a: "168,000 J" },
        { t: "h", x: "The gas laws" },
        { t: "table", head: ["Law", "Held constant", "Relationship"], rows: [
          ["Boyle's law", "Temperature", "PV = constant, or P1V1 = P2V2"],
          ["Charles' law", "Pressure", "V/T = constant, or V1/T1 = V2/T2"],
          ["Pressure law", "Volume", "P/T = constant, or P1/T1 = P2/T2"],
          ["General gas law", "Mass of gas", "P1V1/T1 = P2V2/T2"]
        ], cap: "The gas laws (T must be in kelvin)" },
        { t: "ex", q: "A gas occupies 600 cm^{3} at a pressure of 100 kPa. What volume does it occupy at 150 kPa if the temperature is constant?", steps: ["Boyle: P1V1 = P2V2.", "100 × 600 = 150 × V2, so V2 = 60,000/150."], a: "400 cm^{3}" },
        { t: "ex", q: "A gas has volume 300 cm^{3} at 27 °C. Find its volume at 127 °C at constant pressure.", steps: ["Convert: T1 = 300 K, T2 = 400 K.", "V2 = 300 × 400/300."], a: "400 cm^{3}" },
        { t: "trap", x: "The gas laws only work with absolute temperature. Adding 273 is not optional: using 27 °C instead of 300 K gives a wrong answer every time. Also remember that the pressure and volume units must match on both sides." },
        { t: "jamb", x: "Common questions: Q = mcΔθ with a mixture, latent heat of melting, one gas-law calculation, the kelvin conversion, and the methods of heat transfer." },
        { t: "recap", items: ["Q = mcΔθ for heating; Q = mL for change of state.", "Temperature stays constant during a change of state.", "Boyle: PV constant; Charles: V/T constant; pressure law: P/T constant.", "Always convert to kelvin: T = θ + 273."] },
        { t: "mcq", items: [
          { q: "Heat energy needed to change a liquid to gas at constant temperature is called", o: ["specific heat capacity", "latent heat", "conduction", "expansion"], a: 1, why: "Latent heat changes state without a temperature change." },
          { q: "27 °C expressed in kelvin is", o: ["246 K", "273 K", "300 K", "327 K"], a: 2, why: "27 + 273 = 300 K." },
          { q: "Heat transfer through a vacuum is by", o: ["conduction", "convection", "radiation", "evaporation"], a: 2, why: "Only radiation needs no medium." },
          { q: "A gas at constant temperature has its pressure doubled. Its volume becomes", o: ["double", "half", "four times", "unchanged"], a: 1, why: "PV is constant, so V halves." }
        ] }
      ]
    },
    {
      id: "waves-light-electricity",
      title: "Waves, Light and Current Electricity",
      goal: "After this chapter you can use the wave equation, apply reflection and refraction, and solve circuit problems with Ohm's law.",
      blocks: [
        { t: "p", x: "This chapter joins three high-scoring topics. Each depends on a small set of equations you can master in an evening." },
        { t: "h", x: "Waves and sound" },
        { t: "formula", label: "Wave equation", f: "v = fλ  and  f = 1/T", note: "v is speed (m/s), f frequency (Hz), λ wavelength (m), T period (s). Sound travels at about 340 m/s in air; light at 3 × 10^{8} m/s." },
        { t: "kp", title: "Key points: waves", items: [
          "Transverse waves (light, water ripples) vibrate at right angles to the direction of travel; longitudinal waves (sound) vibrate along it.",
          "Sound needs a medium and is faster in solids than in liquids than in gases.",
          "An echo is sound reflected from a surface; the echo distance = (speed × time) / 2.",
          "Pitch depends on frequency; loudness depends on amplitude.",
          "Resonance occurs when a vibrating body forces another body to vibrate at its natural frequency."
        ] },
        { t: "ex", q: "A wave has frequency 50 Hz and wavelength 4 m. Find its speed and period.", steps: ["v = fλ = 50 × 4 = 200 m/s.", "T = 1/50."], a: "200 m/s; 0.02 s" },
        { t: "ex", q: "A boy hears an echo 3 s after shouting at a cliff. If sound travels at 340 m/s, how far away is the cliff?", steps: ["Distance travelled = 340 × 3 = 1020 m (there and back).", "Cliff distance = 1020/2."], a: "510 m" },
        { t: "h", x: "Light: reflection and refraction" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Light ray bending towards the normal as it enters glass from air, with angle of incidence i and angle of refraction r"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="40" y="150" width="360" height="120" fill="#BAE6FD" fill-opacity="0.6" stroke="#0369A1" stroke-width="2"/><line x1="220" y1="40" x2="220" y2="270" stroke="#8a7a66" stroke-width="2" stroke-dasharray="6 5"/><line x1="130" y1="50" x2="220" y2="150" stroke="#E4572E" stroke-width="4"/><line x1="220" y1="150" x2="280" y2="250" stroke="#E4572E" stroke-width="4"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold"><text x="150" y="110" fill="#E4572E">i</text><text x="236" y="190" fill="#E4572E">r</text><text x="228" y="60" fill="#8a7a66" font-size="13">normal</text><text x="60" y="260" fill="#0369A1">glass</text><text x="60" y="140" fill="#2b2118">air</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118"><text x="430" y="90" font-weight="bold" fill="#B45309">Snell's law</text><text x="430" y="120">n = sin i / sin r</text><text x="430" y="150">n = speed in air / speed in glass</text><text x="430" y="180" fill="#8a7a66">Entering a denser medium,</text><text x="430" y="200" fill="#8a7a66">the ray bends towards the normal.</text></g></svg>`, cap: "A ray entering glass slows down and bends towards the normal, so r is smaller than i." },
        { t: "kp", title: "Key points: light", items: [
          "Laws of reflection: the angle of incidence equals the angle of reflection; the incident ray, reflected ray and normal lie in one plane.",
          "A plane mirror forms a virtual, upright image the same size as the object and as far behind the mirror as the object is in front.",
          "Refractive index n = sin i / sin r = real depth / apparent depth.",
          "Total internal reflection happens when light goes from a denser to a less dense medium at an angle above the critical angle: sin C = 1/n.",
          "Converging (convex) lenses and concave mirrors can form real images; lens formula 1/f = 1/u + 1/v; magnification = v/u.",
          "Dispersion splits white light into red, orange, yellow, green, blue, indigo and violet; red bends least."
        ] },
        { t: "ex", q: "A ray passes from air into glass with i = 45° and r = 30°. Find the refractive index of glass (sin 45° = 0.707, sin 30° = 0.5).", steps: ["n = sin i / sin r = 0.707/0.5."], a: "1.41" },
        { t: "ex", q: "An object is 30 cm from a converging lens of focal length 10 cm. Find the image distance.", steps: ["1/v = 1/f - 1/u = 1/10 - 1/30 = 3/30 - 1/30 = 2/30.", "v = 15."], a: "15 cm (real image)" },
        { t: "h", x: "Current electricity" },
        { t: "formula", label: "Ohm's law and power", f: "V = IR;  P = IV = I^{2}R = V^{2}/R;  Energy = Pt", note: "Series resistors: R = R1 + R2 + ... Parallel resistors: 1/R = 1/R1 + 1/R2 + ... For two resistors in parallel, R = (R1 × R2)/(R1 + R2)." },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circuit with a cell, ammeter in series and two resistors in series, with a voltmeter across one resistor"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g fill="none" stroke="#2b2118" stroke-width="3"><polyline points="100,70 100,40 300,40"/><polyline points="300,40 500,40 500,200 100,200 100,130"/></g><line x1="80" y1="90" x2="120" y2="90" stroke="#2b2118" stroke-width="4"/><line x1="90" y1="110" x2="110" y2="110" stroke="#2b2118" stroke-width="4"/><rect x="170" y="190" width="80" height="20" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><rect x="340" y="190" width="80" height="20" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><circle cx="300" cy="40" r="20" fill="#fff" stroke="#2FA36B" stroke-width="3"/><circle cx="380" cy="120" r="20" fill="#fff" stroke="#7C3AED" stroke-width="3"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold"><text x="293" y="46" fill="#2FA36B">A</text><text x="373" y="126" fill="#7C3AED">V</text><text x="196" y="180" fill="#B45309">R1</text><text x="366" y="180" fill="#B45309">R2</text><text x="126" y="100" fill="#2b2118">cell</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="150" y="82">Series: the same current I flows</text><text x="150" y="102">through the ammeter and both resistors.</text></g></svg>`, cap: "In series the current is the same everywhere; the voltage is shared. Connect the ammeter in series and the voltmeter in parallel." },
        { t: "ex", q: "Two resistors of 6 Ω and 3 Ω are connected in parallel across a 12 V supply. Find the total resistance and the total current.", steps: ["R = (6 × 3)/(6 + 3) = 18/9 = 2 Ω.", "I = V/R = 12/2 = 6 A."], a: "2 Ω; 6 A" },
        { t: "ex", q: "An iron rated 1000 W works for 2 hours. How many kWh does it use, and what does it cost at ₦200 per kWh?", steps: ["Energy = 1 kW × 2 h = 2 kWh.", "Cost = 2 × 200."], a: "2 kWh; ₦400" },
        { t: "kp", title: "Key points: electricity", items: [
          "Current is the rate of flow of charge: I = Q/t (unit: ampere); potential difference is energy per unit charge (volt).",
          "EMF is the voltage of a cell with no current flowing; terminal voltage V = E - Ir.",
          "A fuse protects the live wire; it melts when the current is too high.",
          "In a house the live wire carries the voltage, the neutral completes the circuit and the earth wire protects against shocks.",
          "Resistance increases with length and decreases with cross-sectional area: R = ρL/A."
        ] },
        { t: "trap", x: "Never add parallel resistances directly; the total is always smaller than the smallest one. Also, power in kilowatts times hours gives kWh, so convert watts to kilowatts first." },
        { t: "jamb", x: "Expect the wave equation, a refraction or lens question, Ohm's law with series or parallel resistors, and a power or cost question." },
        { t: "recap", items: ["v = fλ; light bends towards the normal entering a denser medium.", "n = sin i / sin r; 1/f = 1/u + 1/v.", "V = IR; series add, parallel use reciprocals.", "Energy in kWh = power in kW × time in hours."] },
        { t: "mcq", items: [
          { q: "The frequency of a wave of period 0.05 s is", o: ["5 Hz", "20 Hz", "50 Hz", "0.05 Hz"], a: 1, why: "f = 1/T = 1/0.05 = 20 Hz." },
          { q: "A 12 Ω resistor carries 2 A. The voltage across it is", o: ["6 V", "10 V", "14 V", "24 V"], a: 3, why: "V = IR = 2 × 12 = 24 V." },
          { q: "Which colour of white light is bent least by a prism?", o: ["Violet", "Blue", "Green", "Red"], a: 3, why: "Red has the longest wavelength and is deviated least." },
          { q: "Sound waves are", o: ["transverse", "longitudinal", "electromagnetic", "polarised"], a: 1, why: "Particles vibrate along the direction of travel." }
        ] }
      ]
    }
  ]
};
