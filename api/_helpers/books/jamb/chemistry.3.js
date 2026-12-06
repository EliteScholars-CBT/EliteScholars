export default {
  id: "chemistry",
  subject: "Chemistry",
  title: "Chemistry",
  color: "#9A3412",
  tint: "#FFEDD5",
  tagline: "The JAMB UTME Chemistry syllabus made fast: key facts, equations, worked examples, diagrams and practice you can trust.",
  chapters: [
    {
      id: "gases-solutions",
      title: "States of Matter, Gas Laws, Solutions and Solubility",
      goal: "After this chapter you can use the gas laws, explain kinetic theory, and work with solutions, solubility and colloids.",
      blocks: [
        { t: "p", x: "Gas and solution calculations are favourite JAMB questions. Convert to kelvin, keep units consistent, and decide first which law applies." },
        { t: "formula", label: "Gas laws", f: "Boyle: P₁V₁ = P₂V₂ (constant T);  Charles: V₁/T₁ = V₂/T₂ (constant P);  Combined: P₁V₁/T₁ = P₂V₂/T₂;  PV = nRT", note: "T must be in kelvin: K = °C + 273. At s.t.p. (0 °C, 760 mmHg) one mole of any gas occupies 22.4 dm³. R = 8.31 J mol⁻¹ K⁻¹." },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three boxes showing particles in a solid packed in order, a liquid close but random, and a gas far apart"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g fill="none" stroke="#9A3412" stroke-width="2.5"><rect x="40" y="50" width="160" height="130" rx="8"/><rect x="240" y="50" width="160" height="130" rx="8"/><rect x="440" y="50" width="160" height="130" rx="8"/></g><g fill="#9A3412"><circle cx="65" cy="75" r="10"/><circle cx="95" cy="75" r="10"/><circle cx="125" cy="75" r="10"/><circle cx="155" cy="75" r="10"/><circle cx="65" cy="105" r="10"/><circle cx="95" cy="105" r="10"/><circle cx="125" cy="105" r="10"/><circle cx="155" cy="105" r="10"/><circle cx="65" cy="135" r="10"/><circle cx="95" cy="135" r="10"/><circle cx="125" cy="135" r="10"/><circle cx="155" cy="135" r="10"/></g><g fill="#2563EB"><circle cx="265" cy="150" r="10"/><circle cx="292" cy="158" r="10"/><circle cx="322" cy="150" r="10"/><circle cx="352" cy="160" r="10"/><circle cx="378" cy="152" r="10"/><circle cx="276" cy="126" r="10"/><circle cx="310" cy="124" r="10"/><circle cx="342" cy="128" r="10"/><circle cx="288" cy="100" r="10"/><circle cx="330" cy="98" r="10"/></g><g fill="#2FA36B"><circle cx="470" cy="80" r="9"/><circle cx="560" cy="100" r="9"/><circle cx="500" cy="150" r="9"/><circle cx="580" cy="160" r="9"/><circle cx="530" cy="70" r="9"/><circle cx="465" cy="165" r="9"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle" fill="#2b2118"><text x="120" y="210">Solid: fixed, close</text><text x="320" y="210">Liquid: close, moving</text><text x="520" y="210">Gas: far apart, fast</text></g></svg>`, cap: "Particles are ordered in a solid, close but mobile in a liquid, and far apart and fast in a gas." },
        { t: "ex", q: "A gas occupies 200 cm³ at 27 °C and 760 mmHg. Find its volume at 127 °C and the same pressure.", steps: ["T₁ = 300 K, T₂ = 400 K.", "V₂ = 200 × 400/300."], a: "266.7 cm³" },
        { t: "ex", q: "A gas of volume 500 cm³ at 2 atm is compressed at constant temperature until the pressure is 4 atm. Find the new volume.", steps: ["Boyle: P₁V₁ = P₂V₂, so 2 × 500 = 4 × V₂.", "V₂ = 1000/4."], a: "250 cm³" },
        { t: "ex", q: "Find the volume of 0.5 mol of oxygen at s.t.p.", steps: ["0.5 × 22.4."], a: "11.2 dm³" },
        { t: "kp", title: "Key points: kinetic theory and diffusion", items: [
          "Gas particles move randomly, collide elastically and have negligible volume; pressure arises from collisions with the walls.",
          "A **real gas** behaves ideally at **high temperature and low pressure**.",
          "**Graham's law:** rate of diffusion is inversely proportional to the square root of the molar mass, so lighter gases diffuse faster (H₂ faster than O₂ by a factor of 4).",
          "**Dalton's law of partial pressures:** total pressure = sum of the pressures each gas would exert alone.",
          "**Avogadro's law:** equal volumes of gases at the same T and P contain the same number of molecules."
        ] },
        { t: "h", x: "Solutions and solubility" },
        { t: "kp", title: "Key points: solutions", items: [
          "**Solubility** is the mass of solute that saturates 100 g of solvent at a given temperature. Most solids dissolve more at higher temperature; gases dissolve less.",
          "A **saturated** solution holds the most solute possible; a **supersaturated** one holds more and crystallises if disturbed.",
          "**Like dissolves like:** polar solutes dissolve in polar solvents (salt in water); non-polar solutes dissolve in non-polar solvents (fat in hexane).",
          "**Concentration** = moles of solute / volume in dm³ (mol dm⁻³); mass concentration = mass / volume (g dm⁻³).",
          "**Colloids** (milk, fog, smoke) have particles 1-1000 nm; they scatter light (the Tyndall effect) and do not settle.",
          "A **suspension** (muddy water) settles on standing; a **true solution** (salt water) does not."
        ] },
        { t: "ex", q: "Find the concentration in mol/dm³ of 4 g of NaOH dissolved in 500 cm³ of solution. (Na = 23, O = 16, H = 1)", steps: ["Moles = 4/40 = 0.1 mol.", "Volume = 0.5 dm³; concentration = 0.1/0.5."], a: "0.2 mol/dm³" },
        { t: "ex", q: "The solubility of a salt at 20 °C is 30 g per 100 g water. How much dissolves in 250 g of water?", steps: ["30 × 250/100."], a: "75 g" },
        { t: "trap", x: "Always use kelvin in gas law questions: 27 °C is 300 K, not 27. And 22.4 dm³ per mole holds only at s.t.p. A saturated solution is not necessarily a concentrated one; a saturated solution of a poorly soluble salt can be very dilute." },
        { t: "jamb", x: "Expect Boyle's or Charles' law, a combined gas law calculation, volume of a gas at s.t.p., Graham's law, solubility curves, concentration in mol/dm³ and a colloid example." },
        { t: "recap", items: ["P₁V₁/T₁ = P₂V₂/T₂ with T in kelvin.", "1 mol of gas = 22.4 dm³ at s.t.p.", "Lighter gases diffuse faster.", "Concentration = moles ÷ volume (dm³)."] },
        { t: "mcq", items: [
          { q: "A fixed mass of gas at constant temperature has its pressure doubled. Its volume becomes", o: ["half", "double", "unchanged", "four times"], a: 0, why: "Boyle's law: P is inversely proportional to V." },
          { q: "The volume of 2 mol of a gas at s.t.p. is", o: ["44.8 dm³", "22.4 dm³", "11.2 dm³", "2 dm³"], a: 0, why: "2 × 22.4 = 44.8." },
          { q: "Which gas diffuses fastest?", o: ["Hydrogen", "Oxygen", "Nitrogen", "Carbon dioxide"], a: 0, why: "It has the smallest molar mass." },
          { q: "A mixture whose particles scatter a beam of light but do not settle is a", o: ["colloid", "suspension", "true solution", "precipitate"], a: 0, why: "That is the Tyndall effect of a colloid." }
        ] }
      ]
    },
    {
      id: "electrochemistry-redox",
      title: "Oxidation, Reduction and Electrochemistry",
      goal: "After this chapter you can assign oxidation numbers, balance simple redox ideas, explain electrolysis and use Faraday's laws and electrochemical cells.",
      blocks: [
        { t: "p", x: "Redox is about electron transfer. Once you can find oxidation numbers and name the electrode products in electrolysis, most questions become routine." },
        { t: "kp", title: "Key points: redox", items: [
          "**Oxidation** is loss of electrons (or gain of oxygen, or increase in oxidation number); **reduction** is gain of electrons. Remember OIL RIG.",
          "The **oxidising agent** is reduced; the **reducing agent** is oxidised.",
          "Oxidation number rules: uncombined element 0; simple ion = its charge; oxygen usually -2; hydrogen usually +1; the sum in a compound is 0.",
          "Example: in KMnO₄, K = +1 and O = -2 × 4 = -8, so Mn = +7. In K₂Cr₂O₇ Cr = +6.",
          "Common oxidising agents: KMnO₄, K₂Cr₂O₇, Cl₂, concentrated HNO₃. Common reducing agents: H₂, C, CO, metals, SO₂.",
          "A **disproportionation** reaction has one substance both oxidised and reduced (Cl₂ in NaOH)."
        ] },
        { t: "ex", q: "Find the oxidation number of sulphur in H₂SO₄.", steps: ["2(+1) + S + 4(-2) = 0.", "S = +6."], a: "+6" },
        { t: "ex", q: "In Zn + CuSO₄ → ZnSO₄ + Cu, identify the oxidising agent.", steps: ["Zn goes from 0 to +2 (oxidised).", "Cu²⁺ goes to 0 (reduced), so Cu²⁺ is the oxidising agent."], a: "CuSO₄ (the Cu²⁺ ion)" },
        { t: "h", x: "Electrolysis" },
        { t: "fig", svg: `<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electrolytic cell with battery, cathode where positive ions gain electrons and anode where negative ions lose electrons"><rect x="14" y="10" width="612" height="270" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="200" y="110" width="240" height="140" rx="10" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><rect x="250" y="70" width="14" height="140" fill="#6B7280"/><rect x="376" y="70" width="14" height="140" fill="#6B7280"/><path d="M257 70 V40 H150 V140 M383 70 V40 H490 V140" fill="none" stroke="#2b2118" stroke-width="3"/><rect x="120" y="140" width="60" height="30" fill="#FDE68A" stroke="#2b2118" stroke-width="2"/><text x="150" y="160" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2b2118">cell</text><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="257" y="238" text-anchor="middle" fill="#1D4ED8">Cathode (-)</text><text x="383" y="238" text-anchor="middle" fill="#E4572E">Anode (+)</text><text x="257" y="270" text-anchor="middle" fill="#2b2118">M⁺ + e⁻ → M</text><text x="383" y="270" text-anchor="middle" fill="#2b2118">X⁻ → X + e⁻</text><text x="320" y="100" text-anchor="middle" fill="#9A3412">Electrolyte</text></g></svg>`, cap: "Positive ions go to the cathode and are reduced; negative ions go to the anode and are oxidised." },
        { t: "kp", title: "Key points: electrolysis", items: [
          "An **electrolyte** conducts by moving ions; a non-electrolyte (sugar solution) does not. Strong electrolytes ionise fully.",
          "**Cathode** (negative): cations are reduced. **Anode** (positive): anions are oxidised. Remember: PANIC (Positive Anode, Negative Is Cathode) and AN OX, RED CAT.",
          "**Selective discharge:** the less reactive ion is discharged first (H⁺ before Na⁺ or K⁺; OH⁻ before SO₄²⁻ or NO₃⁻; Cl⁻ in concentrated solution before OH⁻).",
          "Electrolysis of **dilute H₂SO₄:** H₂ at the cathode and O₂ at the anode (volume ratio 2 : 1).",
          "Electrolysis of **brine:** H₂ at the cathode, Cl₂ at the anode, NaOH left in solution (the chlor-alkali process).",
          "**Electroplating:** object as cathode, plating metal as anode, a solution of its salt as electrolyte; purification of copper uses an impure copper anode."
        ] },
        { t: "formula", label: "Faraday's laws", f: "Q = It;  mass deposited m = (M × Q)/(n × F);  F = 96,500 C mol⁻¹", note: "One faraday is the charge of one mole of electrons. n is the number of electrons per ion (Cu²⁺ needs 2, Ag⁺ needs 1, Al³⁺ needs 3)." },
        { t: "ex", q: "Find the mass of copper deposited by 2 A passing for 965 s through CuSO₄. (Cu = 64, F = 96,500 C)", steps: ["Q = 2 × 965 = 1930 C.", "Moles of electrons = 1930/96,500 = 0.02; Cu²⁺ needs 2 e⁻, so 0.01 mol Cu.", "Mass = 0.01 × 64."], a: "0.64 g" },
        { t: "h", x: "Electrochemical cells" },
        { t: "kp", title: "Key points: cells and the electrochemical series", items: [
          "In a **galvanic (Daniell) cell** a more reactive metal (the anode, negative) dissolves and electrons flow through the wire to the less reactive metal (cathode, positive).",
          "A **salt bridge** completes the circuit and keeps the solutions neutral.",
          "Cell e.m.f. = E°(cathode) - E°(anode). A metal higher in the series displaces one lower.",
          "Zn²⁺/Zn = -0.76 V, Cu²⁺/Cu = +0.34 V, so the Zn-Cu cell gives +0.34 - (-0.76) = **1.10 V**.",
          "**Primary cells** (dry Leclanché) are not rechargeable; **secondary cells** (lead-acid, Ni-Cd) are rechargeable.",
          "**Corrosion** (rusting of iron) needs both oxygen and water; it is prevented by painting, galvanising (zinc), tin plating and sacrificial anodes (magnesium)."
        ] },
        { t: "trap", x: "Do not mix up the electrodes: in electrolysis the anode is positive, but in a galvanic cell the anode is negative (oxidation always occurs at the anode in both). Also, count electrons per ion in Faraday calculations: aluminium needs 3 faradays per mole." },
        { t: "jamb", x: "Expect oxidation numbers, naming the oxidising or reducing agent, products at electrodes, brine electrolysis, a Faraday mass calculation, cell e.m.f. and rust prevention." },
        { t: "recap", items: ["OIL RIG: oxidation is loss of electrons.", "Cathode reduces, anode oxidises.", "m = MQ/(nF), F = 96,500 C.", "E°cell = E°cathode - E°anode."] },
        { t: "mcq", items: [
          { q: "In which the oxidation number of manganese is +7?", o: ["KMnO₄", "MnO₂", "MnSO₄", "K₂MnO₄"], a: 0, why: "K +1, 4 O = -8, so Mn = +7." },
          { q: "During electrolysis of dilute sulphuric acid, the gas at the cathode is", o: ["hydrogen", "oxygen", "sulphur dioxide", "chlorine"], a: 0, why: "H⁺ is reduced to H₂ at the cathode." },
          { q: "In electroplating, the object to be plated is made the", o: ["cathode", "anode", "salt bridge", "electrolyte"], a: 0, why: "Metal ions are reduced onto the cathode." },
          { q: "Which prevents rusting by sacrificial protection?", o: ["Attaching magnesium", "Painting", "Oiling", "Tin plating"], a: 0, why: "Magnesium is more reactive and corrodes in place of iron." }
        ] }
      ]
    },
    {
      id: "metals-nonmetals",
      title: "Metals, Non-metals and Their Compounds",
      goal: "After this chapter you can recall the extraction of metals, the reactivity series and the preparation, tests and uses of important gases and compounds.",
      blocks: [
        { t: "p", x: "This chapter is mostly recall. Organise it by reactivity for metals and by preparation, test and use for gases, and revise it often." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reactivity series ladder from potassium at the top down to gold, with extraction methods shown at the side"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><rect x="70" y="24" width="230" height="30" rx="6" fill="#E4572E"/><text x="185" y="45" fill="#fff">Potassium K</text><rect x="70" y="58" width="230" height="30" rx="6" fill="#EA7A3C"/><text x="185" y="79" fill="#fff">Sodium Na, Calcium Ca</text><rect x="70" y="92" width="230" height="30" rx="6" fill="#F59E0B"/><text x="185" y="113" fill="#2b2118">Magnesium, Aluminium</text><rect x="70" y="126" width="230" height="30" rx="6" fill="#EAB308"/><text x="185" y="147" fill="#2b2118">Zinc, Iron</text><rect x="70" y="160" width="230" height="30" rx="6" fill="#A3A3A3"/><text x="185" y="181" fill="#2b2118">Tin, Lead</text><rect x="70" y="194" width="230" height="30" rx="6" fill="#B45309"/><text x="185" y="215" fill="#fff">Hydrogen, Copper</text><rect x="70" y="228" width="230" height="30" rx="6" fill="#FFC53D"/><text x="185" y="249" fill="#2b2118">Silver, Gold</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="330" y="55" font-weight="bold">Extracted by electrolysis</text><text x="330" y="75">(K, Na, Ca, Mg, Al: molten ore)</text><text x="330" y="150" font-weight="bold">Heated with carbon or CO</text><text x="330" y="170">(Zn, Fe, Sn, Pb)</text><text x="330" y="226" font-weight="bold">Found native or by heating</text><text x="330" y="246">(Cu sometimes, Ag, Au)</text><text x="330" y="276" fill="#8a7a66">More reactive: top; less reactive: bottom</text></g></svg>`, cap: "The reactivity series decides how a metal is extracted: reactive metals need electrolysis, middle metals carbon, unreactive metals occur uncombined." },
        { t: "table", head: ["Metal", "Ore", "Extraction"], rows: [
          ["Iron", "Haematite (Fe₂O₃)", "Blast furnace: carbon monoxide reduces the ore; limestone removes silica as slag"],
          ["Aluminium", "Bauxite (Al₂O₃)", "Electrolysis of the oxide dissolved in molten cryolite"],
          ["Sodium", "Rock salt (NaCl)", "Electrolysis of molten sodium chloride (Downs cell)"],
          ["Zinc", "Zinc blende (ZnS)", "Roast to oxide, then reduce with carbon"],
          ["Copper", "Copper pyrites (CuFeS₂)", "Roast, smelt and refine electrolytically"],
          ["Lead", "Galena (PbS)", "Roast to oxide, then reduce with carbon"]
        ], cap: "Common ores and extraction methods" },
        { t: "kp", title: "Key points: metals", items: [
          "Reactions with water: K, Na and Ca react with cold water; Mg reacts with steam; Zn and Fe react with steam (giving the oxide and hydrogen); Cu and below do not react.",
          "Reaction with dilute acids: metals above hydrogen displace hydrogen from dilute HCl or H₂SO₄ (Zn + 2HCl → ZnCl₂ + H₂).",
          "**Alloys:** brass (Cu + Zn), bronze (Cu + Sn), steel (Fe + C), solder (Sn + Pb), duralumin (Al + Cu + Mg).",
          "**Aluminium** is light, resists corrosion (oxide layer) and conducts well; it is used in cables, cooking pots and aircraft.",
          "**Flame tests:** Na yellow, K lilac, Ca brick-red, Cu blue-green.",
          "**Hard water** contains Ca²⁺ and Mg²⁺. Temporary hardness (bicarbonates) is removed by boiling; permanent hardness (sulphates, chlorides) by washing soda (sodium carbonate) or ion exchange."
        ] },
        { t: "h", x: "Important non-metals and gases" },
        { t: "table", head: ["Gas", "Laboratory preparation", "Test", "Use"], rows: [
          ["Hydrogen", "Zn + dilute HCl", "Burns with a pop", "Haber process, margarine, fuel"],
          ["Oxygen", "Heat H₂O₂ with MnO₂ catalyst", "Relights a glowing splint", "Welding, breathing, steel-making"],
          ["Carbon dioxide", "CaCO₃ + dilute HCl", "Turns lime water milky", "Fire extinguishers, fizzy drinks"],
          ["Chlorine", "MnO₂ + concentrated HCl, heat", "Bleaches damp litmus paper", "Water purification, bleach"],
          ["Ammonia", "NH₄Cl + Ca(OH)₂, heat", "Turns red litmus blue; dense white fumes with HCl", "Fertilisers, nitric acid"],
          ["Sulphur dioxide", "Cu + concentrated H₂SO₄", "Turns acidified K₂Cr₂O₇ from orange to green", "Bleach, sulphuric acid, preservative"]
        ], cap: "Gases: preparation, test and use" },
        { t: "kp", title: "Key points: industrial processes", items: [
          "**Haber process:** N₂ + 3H₂ ⇌ 2NH₃, iron catalyst, 450 °C, 200 atm.",
          "**Contact process (sulphuric acid):** S → SO₂ → SO₃ (V₂O₅ catalyst, 450 °C) → oleum → H₂SO₄.",
          "**Ostwald process (nitric acid):** ammonia is oxidised over a platinum catalyst to nitrogen monoxide, then to NO₂ and nitric acid.",
          "**Solvay process:** sodium carbonate from brine, ammonia and CO₂; limestone is the source of CO₂.",
          "**Acid rain** is caused by SO₂ and NO₂ dissolving in rain; **global warming** by CO₂ and methane; **ozone depletion** by CFCs."
        ] },
        { t: "ex", q: "Name the gas formed when dilute HCl is added to zinc and how you would test it.", steps: ["Zn + 2HCl → ZnCl₂ + H₂.", "Hold a burning splint at the mouth of the tube."], a: "Hydrogen; it burns with a squeaky pop" },
        { t: "trap", x: "CO₂ turns lime water milky, but excess CO₂ makes it clear again (soluble calcium hydrogencarbonate forms). And bleaching by chlorine needs moisture, since dry chlorine does not bleach. Do not use concentrated acid to dry ammonia: use quicklime." },
        { t: "jamb", x: "Expect ore names, blast furnace chemistry, gas tests, flame test colours, hard water removal, the Haber or Contact process conditions and an environmental question." },
        { t: "recap", items: ["Reactive metals: electrolysis; middle metals: carbon.", "Test H₂: pop; O₂: relights splint; CO₂: milky lime water.", "Haber: Fe, 450 °C, 200 atm.", "Boil to remove temporary hardness."] },
        { t: "mcq", items: [
          { q: "The ore from which aluminium is extracted is", o: ["bauxite", "haematite", "galena", "cassiterite"], a: 0, why: "Bauxite is hydrated aluminium oxide." },
          { q: "The catalyst in the Haber process is", o: ["iron", "platinum", "vanadium(V) oxide", "nickel"], a: 0, why: "Finely divided iron." },
          { q: "A flame test that gives a lilac colour indicates", o: ["potassium", "sodium", "calcium", "copper"], a: 0, why: "Potassium burns with a lilac flame." },
          { q: "Temporary hardness of water is removed by", o: ["boiling", "adding chlorine", "filtering", "adding sand"], a: 0, why: "Boiling decomposes the bicarbonates." }
        ] }
      ]
    },
    {
      id: "environment-practical",
      title: "Separation Techniques, Chemistry in Industry and the Environment",
      goal: "After this chapter you can choose a separation method, describe the petroleum industry, soaps and polymers, and discuss pollution and treatment.",
      blocks: [
        { t: "p", x: "This chapter links chemistry to everyday life and to practical work. JAMB asks which method separates which mixture and what each industrial product is used for." },
        { t: "table", head: ["Mixture", "Method", "Principle"], rows: [
          ["Sand and water", "Filtration", "Insoluble solid is trapped by the filter"],
          ["Salt from salt solution", "Evaporation or crystallisation", "Water evaporates, solid remains"],
          ["Water from salt solution", "Simple distillation", "Different boiling points; the vapour is condensed"],
          ["Ethanol and water", "Fractional distillation", "Boiling points close, fractionating column used"],
          ["Inks, plant pigments", "Chromatography", "Different solubility and attraction to the paper"],
          ["Iron filings and sulphur", "Magnet", "Magnetic and non-magnetic"],
          ["Immiscible liquids (oil, water)", "Separating funnel", "Different density, layers form"],
          ["Iodine or ammonium chloride", "Sublimation", "Solid changes to gas without melting"]
        ], cap: "Separation techniques and the physical property each uses" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fractional distillation tower for crude oil with fractions from refinery gas at the top to bitumen at the bottom"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="230" y="25" width="120" height="250" rx="14" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><g stroke="#9A3412" stroke-width="2"><line x1="230" y1="70" x2="350" y2="70"/><line x1="230" y1="115" x2="350" y2="115"/><line x1="230" y1="160" x2="350" y2="160"/><line x1="230" y1="205" x2="350" y2="205"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="370" y="48" font-weight="bold">Refinery gas (below 40 °C)</text><text x="370" y="93" font-weight="bold">Petrol (40 - 150 °C)</text><text x="370" y="138" font-weight="bold">Kerosene (150 - 250 °C)</text><text x="370" y="183" font-weight="bold">Diesel (250 - 350 °C)</text><text x="370" y="238" font-weight="bold">Bitumen, residue (over 350 °C)</text><text x="40" y="150" font-weight="bold" fill="#9A3412">Crude oil heated</text><text x="40" y="170" fill="#9A3412">enters here</text><text x="40" y="60" fill="#2FA36B">Cooler at the top</text><text x="40" y="260" fill="#E4572E">Hotter at the bottom</text></g><path d="M150 160 H228" stroke="#9A3412" stroke-width="3" fill="none"/><polygon points="228,160 214,153 214,167" fill="#9A3412"/></svg>`, cap: "In fractional distillation, small molecules with low boiling points rise to the top; large molecules stay near the bottom." },
        { t: "kp", title: "Key points: petroleum and fuels", items: [
          "Crude oil is separated by **fractional distillation** on the basis of boiling point.",
          "**Cracking** breaks long alkanes into shorter alkanes and alkenes (heat, catalyst) to make more petrol and raw materials for plastics.",
          "**Octane number** measures petrol quality; **tetraethyl lead** was banned because it pollutes air with lead.",
          "Nigerian petroleum is found mainly in the Niger Delta; natural gas (mainly methane) is a cleaner fuel; LPG is propane and butane.",
          "**Complete combustion** gives CO₂ and H₂O; **incomplete combustion** gives toxic carbon monoxide and soot."
        ] },
        { t: "h", x: "Soaps, detergents and polymers" },
        { t: "kp", title: "Key points: soap and polymers", items: [
          "**Soap** is made by **saponification**: fat or oil heated with sodium hydroxide gives soap (sodium salt of a fatty acid) and glycerol.",
          "Soap forms **scum** in hard water (insoluble calcium salts); **detergents** do not, but non-biodegradable ones cause foaming pollution.",
          "**Addition polymers** form from alkenes (polythene from ethene, PVC from chloroethene, polystyrene from styrene).",
          "**Condensation polymers** release a small molecule: nylon (polyamide) and terylene (polyester).",
          "**Natural polymers:** starch, cellulose, protein, rubber; **vulcanisation** (heating rubber with sulphur) makes rubber harder and more elastic.",
          "**Plastics** are **thermosetting** (cannot be remelted, e.g. bakelite) or **thermoplastic** (soften on heating, e.g. polythene)."
        ] },
        { t: "h", x: "Pollution and water treatment" },
        { t: "kp", title: "Key points: pollution and treatment", items: [
          "**Air pollutants:** CO (from car exhausts), SO₂ and NO₂ (acid rain), CFCs (ozone layer), particulates and lead compounds.",
          "**Water treatment:** screening, sedimentation with alum, filtration through sand, chlorination, then storage.",
          "**Eutrophication:** fertiliser runoff (nitrates, phosphates) feeds algae; when they die, bacteria use up oxygen and fish die.",
          "**Oil spills** harm aquatic life and farmland; they are cleaned by booms, skimmers and dispersants.",
          "Safe disposal: reduce, reuse and recycle; incineration of waste gives ash and gases; landfill must not leak into groundwater.",
          "**Biodegradable** materials rot by bacterial action; **non-biodegradable** materials (polythene) persist."
        ] },
        { t: "ex", q: "Name the separation method for a mixture of ethanol (b.p. 78 °C) and water (b.p. 100 °C).", steps: ["The boiling points are different but close, so a fractionating column is needed."], a: "Fractional distillation" },
        { t: "ex", q: "Name the products of saponification of palm oil with sodium hydroxide.", steps: ["Fat or oil + NaOH."], a: "Soap (sodium salt of fatty acids) and glycerol" },
        { t: "trap", x: "Simple distillation fails when boiling points are close: use fractional distillation. And filtration cannot separate a dissolved solid from water; evaporation or distillation is needed. Do not confuse cracking (breaking big molecules) with polymerisation (joining small ones)." },
        { t: "jamb", x: "Expect the right separation method for a given mixture, the fractions of crude oil in order, the meaning of cracking, saponification, addition and condensation polymers and the effects of a named pollutant." },
        { t: "recap", items: ["Distillation: different boiling points; filtration: insoluble solids.", "Cracking breaks big alkanes; polymerisation joins alkenes.", "Soap = fat + NaOH → soap + glycerol.", "Eutrophication: nitrates and phosphates deplete oxygen."] },
        { t: "mcq", items: [
          { q: "The process by which crude oil is separated into fractions is", o: ["fractional distillation", "filtration", "sublimation", "crystallisation"], a: 0, why: "Fractions differ in boiling point." },
          { q: "Soap is made by heating fat with", o: ["sodium hydroxide", "hydrochloric acid", "ethanol", "sulphur"], a: 0, why: "Alkaline hydrolysis, known as saponification." },
          { q: "Polythene is formed from", o: ["ethene", "ethane", "ethanol", "ethyne"], a: 0, why: "Addition polymerisation of ethene." },
          { q: "Excess fertiliser washing into a river causes", o: ["eutrophication", "acid rain", "ozone depletion", "global warming"], a: 0, why: "Nutrients cause algal blooms and oxygen loss." }
        ] }
      ]
    }
  ]
};
