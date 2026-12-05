export default {
  id: "chemistry",
  subject: "Chemistry",
  title: "Chemistry",
  color: "#9A3412",
  tint: "#FFEDD5",
  tagline: "JAMB UTME Chemistry in key points: reactions, calculations, organic families, diagrams and practice for every repeated topic.",
  chapters: [
    {
      id: "acids-bases-salts",
      title: "Acids, Bases, Salts and Titration",
      goal: "After this chapter you can classify acids, bases and salts, use the pH scale and solve titration calculations.",
      blocks: [
        { t: "p", x: "Acids, bases and salts appear every year. The ideas are simple, but the calculation questions reward careful working with moles and volumes." },
        { t: "kp", title: "Key points", items: [
          "An **acid** produces H^{+} ions in water; a **base** accepts H^{+} ions; an **alkali** is a base that dissolves in water and produces OH^{-}.",
          "Strong acids (HCl, H_{2}SO_{4}, HNO_{3}) ionise almost completely; weak acids (ethanoic acid, carbonic acid) ionise only slightly.",
          "pH below 7 is acidic, 7 is neutral, above 7 is alkaline. pH = -log[H^{+}]; each pH step is a tenfold change in H^{+}.",
          "Acid + base gives salt + water (neutralisation): HCl + NaOH gives NaCl + H_{2}O.",
          "Acid + metal gives salt + hydrogen; acid + carbonate gives salt + water + carbon dioxide.",
          "An amphoteric oxide reacts with both acids and bases: Al_{2}O_{3}, ZnO and PbO."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="pH scale from 0 to 14 with acidic, neutral and alkaline regions and example substances"><rect x="14" y="10" width="612" height="200" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stop-color="#E4572E"/><stop offset="0.25" stop-color="#F5B83D"/><stop offset="0.5" stop-color="#2FA36B"/><stop offset="0.75" stop-color="#0369A1"/><stop offset="1" stop-color="#6D28D9"/></linearGradient></defs><rect x="50" y="70" width="540" height="40" rx="8" fill="url(#phg)"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118" text-anchor="middle"><text x="50" y="130">0</text><text x="140" y="130">2</text><text x="230" y="130">4</text><text x="320" y="130" font-weight="bold">7</text><text x="410" y="130">9</text><text x="500" y="130">12</text><text x="590" y="130">14</text><text x="130" y="55" font-weight="bold" fill="#E4572E">acidic</text><text x="320" y="55" font-weight="bold" fill="#2FA36B">neutral</text><text x="510" y="55" font-weight="bold" fill="#6D28D9">alkaline</text><text x="90" y="160">stomach acid</text><text x="230" y="160">lemon, vinegar</text><text x="320" y="160">pure water</text><text x="430" y="160">baking soda</text><text x="545" y="160">bleach, NaOH</text></g></svg>`, cap: "The pH scale: low numbers are acidic, 7 is neutral, high numbers are alkaline." },
        { t: "table", head: ["Indicator", "In acid", "In alkali"], rows: [
          ["Litmus", "Red", "Blue"],
          ["Methyl orange", "Red", "Yellow"],
          ["Phenolphthalein", "Colourless", "Pink"],
          ["Universal indicator", "Red to orange", "Blue to purple"]
        ], cap: "Common indicators" },
        { t: "h", x: "Types of salt" },
        { t: "table", head: ["Type", "How it forms", "Example"], rows: [
          ["Normal salt", "All replaceable H^{+} replaced", "NaCl, Na_{2}SO_{4}"],
          ["Acid salt", "Only some H^{+} replaced", "NaHSO_{4}, NaHCO_{3}"],
          ["Basic salt", "Contains OH^{-} as well as the anion", "Zn(OH)Cl"],
          ["Double salt", "Two simple salts crystallised together", "Alum: KAl(SO_{4})_{2}.12H_{2}O"],
          ["Complex salt", "Contains a complex ion", "K_{4}Fe(CN)_{6}"]
        ], cap: "Classification of salts" },
        { t: "h", x: "Titration calculations" },
        { t: "steps", title: "Solve a titration question", items: [
          "Write the balanced equation and read off the mole ratio.",
          "Find the moles of the substance you know: moles = concentration × volume in dm^{3}.",
          "Use the ratio to find the moles of the other substance.",
          "Divide moles by volume to find the unknown concentration."
        ] },
        { t: "formula", label: "Titration relation", f: "(C_{a} V_{a}) / (C_{b} V_{b}) = n_{a} / n_{b}", note: "C is concentration (mol/dm^{3}), V is volume and n is the coefficient in the balanced equation. The same units of volume can be used on both sides." },
        { t: "ex", q: "25.0 cm^{3} of NaOH solution needs 20.0 cm^{3} of 0.10 mol/dm^{3} HCl for neutralisation. Find the concentration of the NaOH.", steps: ["HCl + NaOH gives NaCl + H_{2}O, so the ratio is 1 : 1.", "Moles of HCl = 0.10 × 0.020 = 0.0020 mol, so moles of NaOH = 0.0020 mol.", "Concentration = 0.0020 / 0.025."], a: "0.080 mol/dm^{3}" },
        { t: "ex", q: "Find the pH of a 0.001 mol/dm^{3} solution of a strong acid HCl.", steps: ["[H^{+}] = 1 × 10^{-3} mol/dm^{3}.", "pH = -log(10^{-3})."], a: "pH = 3" },
        { t: "ex", q: "Calculate the mass of NaOH (Na = 23, O = 16, H = 1) needed to make 500 cm^{3} of 0.2 mol/dm^{3} solution.", steps: ["Moles = 0.2 × 0.5 = 0.1 mol.", "Molar mass of NaOH = 40 g/mol, so mass = 0.1 × 40."], a: "4 g" },
        { t: "trap", x: "Convert cm^{3} to dm^{3} (divide by 1000) before using concentration × volume to get moles, unless the same unit appears on both sides of the titration relation. Also, a strong acid is not the same as a concentrated acid: strength is about ionisation, concentration is about how much is dissolved." },
        { t: "jamb", x: "Expect one titration calculation, one pH or indicator question, one on the type of salt, and one on a named reaction such as acid + carbonate." },
        { t: "recap", items: ["Acids give H^{+}; alkalis give OH^{-}; pH 7 is neutral.", "Acid + base gives salt + water.", "Titration: use the balanced equation ratio and moles = C × V.", "Salts: normal, acid, basic, double and complex."] },
        { t: "mcq", items: [
          { q: "Phenolphthalein is pink in", o: ["acid", "alkali", "neutral solution", "all solutions"], a: 1, why: "It turns pink in alkaline solutions and is colourless in acid." },
          { q: "The pH of a solution with [H^{+}] = 10^{-5} mol/dm^{3} is", o: ["1", "5", "9", "14"], a: 1, why: "pH = -log(10^{-5}) = 5." },
          { q: "NaHCO_{3} is an example of", o: ["a normal salt", "an acid salt", "a basic salt", "a double salt"], a: 1, why: "Only one of the two replaceable hydrogens of carbonic acid has been replaced." },
          { q: "Which oxide is amphoteric?", o: ["CO_{2}", "Na_{2}O", "ZnO", "SO_{3}"], a: 2, why: "Zinc oxide reacts with both acids and alkalis." }
        ] }
      ]
    },
    {
      id: "rates-equilibrium-energy",
      title: "Reaction Rates, Equilibrium and Energy Changes",
      goal: "After this chapter you can explain what speeds up a reaction, apply Le Chatelier's principle and interpret energy-level diagrams.",
      blocks: [
        { t: "p", x: "These three ideas explain how reactions behave. Each is mostly about knowing a short list of factors and their effects." },
        { t: "h", x: "Rates of reaction" },
        { t: "kp", title: "Key points: rate", items: [
          "Rate is how fast reactants are used up or products formed: amount changed / time.",
          "Rate increases with higher **concentration**, higher **temperature**, larger **surface area** (finer powder), a **catalyst**, and (for gases) higher pressure.",
          "A catalyst speeds up a reaction without being used up, by giving a lower-energy path; it does not change the yield at equilibrium.",
          "Collision theory: particles must collide with enough energy (the activation energy) for a reaction to happen.",
          "A rate graph is steep at the start and flattens as reactants are used up."
        ] },
        { t: "h", x: "Energy changes" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Energy level diagrams for an exothermic reaction where products are lower than reactants and an endothermic reaction where products are higher"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g stroke="#2b2118" stroke-width="2"><line x1="40" y1="240" x2="40" y2="40"/><line x1="40" y1="240" x2="300" y2="240"/><line x1="350" y1="240" x2="350" y2="40"/><line x1="350" y1="240" x2="610" y2="240"/></g><g fill="none" stroke="#E4572E" stroke-width="4"><polyline points="60,100 110,100 160,50 210,150 260,150"/></g><g fill="none" stroke="#0369A1" stroke-width="4"><polyline points="370,170 420,170 470,60 520,100 580,100"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="60" y="30" font-weight="bold" fill="#E4572E">Exothermic: ΔH negative</text><text x="62" y="90">Reactants</text><text x="198" y="172">Products</text><text x="370" y="30" font-weight="bold" fill="#0369A1">Endothermic: ΔH positive</text><text x="372" y="190">Reactants</text><text x="515" y="125">Products</text><text x="130" y="262">Progress of reaction</text><text x="440" y="262">Progress of reaction</text></g></svg>`, cap: "In an exothermic reaction the products have less energy than the reactants (heat is given out); in an endothermic reaction they have more (heat is taken in)." },
        { t: "kp", title: "Key points: energy", items: [
          "**Exothermic**: gives out heat, ΔH negative, temperature rises (combustion, neutralisation, respiration).",
          "**Endothermic**: absorbs heat, ΔH positive, temperature falls (dissolving ammonium nitrate, photosynthesis, thermal decomposition).",
          "Breaking bonds takes in energy; making bonds gives out energy. ΔH = energy to break bonds - energy released on making bonds.",
          "Standard enthalpy of combustion is the heat given out when one mole of a substance burns completely in oxygen.",
          "Hess's law: the total enthalpy change is the same whichever route the reaction takes."
        ] },
        { t: "ex", q: "The combustion of 0.1 mol of methane releases 89 kJ. Find the enthalpy of combustion of methane per mole.", steps: ["Per mole = 89 / 0.1 = 890 kJ.", "Heat is released, so ΔH is negative."], a: "ΔH = -890 kJ/mol" },
        { t: "h", x: "Chemical equilibrium" },
        { t: "kp", title: "Key points: equilibrium", items: [
          "A reversible reaction reaches **equilibrium** when the forward and backward rates are equal; concentrations then stay constant.",
          "**Le Chatelier's principle**: if a condition is changed, the equilibrium shifts to oppose the change.",
          "Adding a reactant shifts the equilibrium to the right (more products); removing a product also shifts it to the right.",
          "Raising pressure favours the side with fewer gas molecules; raising temperature favours the endothermic direction.",
          "A catalyst gets the system to equilibrium faster but does not move the position of equilibrium."
        ] },
        { t: "formula", label: "Equilibrium constant", f: "For aA + bB ⇌ cC + dD:  K = [C]^{c}[D]^{d} / [A]^{a}[B]^{b}", note: "Square brackets mean concentration in mol/dm^{3}. A large K means products are favoured. Solids and pure liquids are left out of K." },
        { t: "ex", q: "In N_{2} + 3H_{2} ⇌ 2NH_{3} (exothermic), what happens to the yield of ammonia if the pressure is increased?", steps: ["Left side has 4 gas moles; right side has 2.", "Higher pressure shifts the equilibrium to the side with fewer moles."], a: "The yield of ammonia increases." },
        { t: "ex", q: "At equilibrium [N_{2}O_{4}] = 0.20 and [NO_{2}] = 0.40 mol/dm^{3} for N_{2}O_{4} ⇌ 2NO_{2}. Find K.", steps: ["K = [NO_{2}]^{2} / [N_{2}O_{4}] = 0.16 / 0.20."], a: "K = 0.8 mol/dm^{3}" },
        { t: "trap", x: "A catalyst changes the rate but not the position of equilibrium or the enthalpy change. Also, heating an exothermic equilibrium reduces the yield, even though it makes the reaction faster." },
        { t: "jamb", x: "Expect questions on factors affecting rate, a Le Chatelier prediction (often the Haber or Contact process), exothermic or endothermic classification from an energy diagram, and ΔH calculations." },
        { t: "recap", items: ["Rate rises with concentration, temperature, surface area and catalysts.", "Exothermic: ΔH negative; endothermic: ΔH positive.", "Le Chatelier: the system opposes any change.", "A catalyst does not shift equilibrium."] },
        { t: "mcq", items: [
          { q: "Which of these does NOT increase the rate of a reaction?", o: ["Raising the temperature", "Using a powder instead of lumps", "Adding a catalyst", "Lowering the concentration"], a: 3, why: "Lower concentration means fewer collisions, so a lower rate." },
          { q: "A reaction in which the temperature of the surroundings falls is", o: ["exothermic", "endothermic", "a combustion", "a neutralisation"], a: 1, why: "It absorbs heat from the surroundings." },
          { q: "A catalyst", o: ["shifts equilibrium to the right", "lowers the activation energy", "is used up", "changes ΔH"], a: 1, why: "It provides an alternative path with a lower activation energy." },
          { q: "Increasing pressure on 2SO_{2} + O_{2} ⇌ 2SO_{3} will", o: ["favour SO_{3}", "favour SO_{2}", "have no effect", "stop the reaction"], a: 0, why: "Three gas moles on the left, two on the right." }
        ] }
      ]
    },
    {
      id: "organic-chemistry",
      title: "Organic Chemistry: Hydrocarbons and Their Derivatives",
      goal: "After this chapter you can name and draw simple organic compounds, describe their reactions and recognise the main functional groups.",
      blocks: [
        { t: "p", x: "Organic chemistry is the chemistry of carbon compounds. JAMB tests naming, families, reactions and a few industrial uses, and the patterns repeat."},
        { t: "table", head: ["Family", "General formula", "Functional group", "First members"], rows: [
          ["Alkanes", "C_{n}H_{2n+2}", "C-C single bonds", "methane, ethane, propane, butane"],
          ["Alkenes", "C_{n}H_{2n}", "C=C double bond", "ethene, propene, butene"],
          ["Alkynes", "C_{n}H_{2n-2}", "C≡C triple bond", "ethyne, propyne"],
          ["Alkanols", "C_{n}H_{2n+1}OH", "-OH", "methanol, ethanol, propanol"],
          ["Alkanoic acids", "C_{n}H_{2n+1}COOH", "-COOH", "methanoic, ethanoic acid"],
          ["Alkanoates (esters)", "RCOOR'", "-COO-", "ethyl ethanoate"]
        ], cap: "Homologous series" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Structural formulas of ethane, ethene and ethanol drawn as bond diagrams"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold" fill="#2b2118" text-anchor="middle"><text x="110" y="40" fill="#9A3412">Ethane C₂H₆</text><text x="320" y="40" fill="#9A3412">Ethene C₂H₄</text><text x="530" y="40" fill="#9A3412">Ethanol C₂H₅OH</text></g><g stroke="#2b2118" stroke-width="3"><line x1="80" y1="130" x2="140" y2="130"/><line x1="80" y1="130" x2="80" y2="90"/><line x1="80" y1="130" x2="80" y2="170"/><line x1="80" y1="130" x2="50" y2="130"/><line x1="140" y1="130" x2="140" y2="90"/><line x1="140" y1="130" x2="140" y2="170"/><line x1="140" y1="130" x2="170" y2="130"/><line x1="290" y1="126" x2="350" y2="126"/><line x1="290" y1="134" x2="350" y2="134"/><line x1="290" y1="130" x2="260" y2="100"/><line x1="290" y1="130" x2="260" y2="160"/><line x1="350" y1="130" x2="380" y2="100"/><line x1="350" y1="130" x2="380" y2="160"/><line x1="490" y1="130" x2="550" y2="130"/><line x1="490" y1="130" x2="490" y2="90"/><line x1="490" y1="130" x2="490" y2="170"/><line x1="490" y1="130" x2="460" y2="130"/><line x1="550" y1="130" x2="550" y2="90"/><line x1="550" y1="130" x2="550" y2="170"/><line x1="550" y1="130" x2="580" y2="130"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#2b2118" text-anchor="middle"><text x="80" y="136" font-weight="bold">C</text><text x="140" y="136" font-weight="bold">C</text><text x="290" y="136" font-weight="bold">C</text><text x="350" y="136" font-weight="bold">C</text><text x="490" y="136" font-weight="bold">C</text><text x="550" y="136" font-weight="bold">C</text><text x="80" y="84">H</text><text x="80" y="188">H</text><text x="38" y="136">H</text><text x="140" y="84">H</text><text x="140" y="188">H</text><text x="182" y="136">H</text><text x="254" y="96">H</text><text x="254" y="172">H</text><text x="386" y="96">H</text><text x="386" y="172">H</text><text x="490" y="84">H</text><text x="490" y="188">H</text><text x="448" y="136">H</text><text x="550" y="84">H</text><text x="550" y="188">H</text><text x="592" y="136" fill="#E4572E" font-weight="bold">OH</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66" text-anchor="middle"><text x="110" y="226">single bonds: saturated</text><text x="320" y="226">C=C: unsaturated</text><text x="530" y="226">-OH group: alkanol</text></g></svg>`, cap: "Alkanes are saturated (single bonds only), alkenes are unsaturated (a C=C bond), and alkanols carry the -OH group." },
        { t: "kp", title: "Key points: hydrocarbons", items: [
          "Alkanes are saturated and react mainly by **substitution** with halogens in sunlight: CH_{4} + Cl_{2} gives CH_{3}Cl + HCl.",
          "Alkenes are unsaturated and react by **addition**: with bromine water (orange to colourless), hydrogen (hydrogenation) and steam (hydration).",
          "The bromine water test distinguishes alkenes (decolourise it) from alkanes (no change).",
          "Complete combustion gives CO_{2} and H_{2}O; incomplete combustion gives CO or soot.",
          "Ethene polymerises to polythene; this addition polymerisation is used to make plastic bags.",
          "Alkanes are obtained by the fractional distillation of crude oil; cracking breaks large alkanes into smaller alkanes and alkenes."
        ] },
        { t: "h", x: "Alkanols, alkanoic acids and esters" },
        { t: "kp", title: "Key points: derivatives", items: [
          "Ethanol is made by the fermentation of glucose with yeast: C_{6}H_{12}O_{6} gives 2C_{2}H_{5}OH + 2CO_{2}.",
          "Oxidation of ethanol gives ethanal and then ethanoic acid.",
          "Ethanol + ethanoic acid (with concentrated H_{2}SO_{4}) gives ethyl ethanoate + water: this is **esterification**.",
          "Esters have fruity smells and are used in perfumes and flavourings.",
          "Saponification: fat or oil + NaOH gives soap + glycerol."
        ] },
        { t: "ex", q: "Name the compound CH_{3}CH_{2}CH_{3} and state its general formula.", steps: ["Three carbons with single bonds: propane.", "Alkane general formula C_{n}H_{2n+2} with n = 3 gives C_{3}H_{8}."], a: "Propane, C_{3}H_{8}" },
        { t: "ex", q: "What is the molecular formula of the alkene with 5 carbon atoms?", steps: ["Alkene general formula C_{n}H_{2n}, n = 5."], a: "C_{5}H_{10} (pentene)" },
        { t: "ex", q: "Write the equation for the complete combustion of ethane.", steps: ["Start with C_{2}H_{6} + O_{2}.", "Balance: 2C_{2}H_{6} + 7O_{2} gives 4CO_{2} + 6H_{2}O."], a: "2C_{2}H_{6} + 7O_{2} → 4CO_{2} + 6H_{2}O" },
        { t: "trap", x: "Number the carbon chain from the end that gives the double bond or functional group the lowest number: CH_{3}CH=CHCH_{3} is but-2-ene, not but-3-ene. Also, alkenes react by addition, not substitution; do not mix the two." },
        { t: "jamb", x: "Expect naming and isomers of C_{4}H_{10} or C_{4}H_{8}, a test to distinguish alkenes, the fermentation of glucose, esterification, soap making and the uses of polymers." },
        { t: "recap", items: ["Alkanes C_{n}H_{2n+2} substitute; alkenes C_{n}H_{2n} add.", "Bromine water is decolourised by alkenes.", "Fermentation makes ethanol; oxidation gives ethanoic acid.", "Alcohol + acid gives ester + water; fat + NaOH gives soap."] },
        { t: "mcq", items: [
          { q: "The general formula of alkenes is", o: ["C_{n}H_{2n+2}", "C_{n}H_{2n}", "C_{n}H_{2n-2}", "C_{n}H_{n}"], a: 1, why: "One double bond removes two hydrogens from the alkane formula." },
          { q: "Which gas turns bromine water colourless?", o: ["Methane", "Ethane", "Ethene", "Propane"], a: 2, why: "Ethene is an alkene and reacts by addition." },
          { q: "The reaction of an alcohol with an acid to form an ester is called", o: ["hydrolysis", "esterification", "cracking", "polymerisation"], a: 1, why: "Alcohol + acid gives ester + water." },
          { q: "Fermentation of glucose by yeast produces ethanol and", o: ["oxygen", "hydrogen", "carbon dioxide", "methane"], a: 2, why: "C_{6}H_{12}O_{6} gives 2C_{2}H_{5}OH + 2CO_{2}." }
        ] }
      ]
    }
  ]
};
