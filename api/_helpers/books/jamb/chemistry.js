export default {
  id: "chemistry",
  subject: "Chemistry",
  title: "Chemistry",
  color: "#9A3412",
  tint: "#FEE2E2",
  tagline: "Atoms, bonding and the mole made clear: the repeated JAMB Chemistry calculations and concepts with diagrams and worked examples.",
  chapters: [
    {
      id: "atomic-structure",
      title: "Atomic Structure and the Periodic Table",
      goal: "After this chapter you can describe the atom, write electron configurations, explain isotopes and predict trends across the periodic table.",
      blocks: [
        { t: "p", x: "Every substance is built from atoms, and almost every Chemistry topic traces back to how electrons are arranged. JAMB asks about particles, configurations, isotopes and periodic trends every year, so this chapter is foundational." },
        { t: "table", head: ["Particle", "Charge", "Relative mass", "Where found"], rows: [
          ["Proton", "+1", "1", "Nucleus"],
          ["Neutron", "0", "1", "Nucleus"],
          ["Electron", "-1", "about 1/1840", "Shells around the nucleus"]
        ], cap: "Sub-atomic particles" },
        { t: "kp", title: "Key points: the atom", items: [
          "Atomic number (Z) = number of protons = number of electrons in a neutral atom.",
          "Mass number (A) = protons + neutrons. Neutrons = A - Z.",
          "Isotopes are atoms of the same element with the same Z but different mass numbers (different neutron numbers), e.g. chlorine-35 and chlorine-37.",
          "Relative atomic mass is the average mass of the isotopes, weighted by abundance.",
          "Shells hold at most 2, 8, 8 electrons in the first three shells (for the first 20 elements); the shell capacity is 2n^{2}.",
          "Valence electrons (outer shell) decide the chemical behaviour and the group number."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sodium atom with 11 protons in the nucleus and electrons in shells of 2, 8 and 1"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><circle cx="200" cy="140" r="108" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="200" cy="140" r="72" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="200" cy="140" r="36" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="200" cy="140" r="16" fill="#E4572E"/><text x="200" y="145" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#fff">11p</text><g fill="#1D4ED8"><circle cx="236" cy="140" r="6"/><circle cx="164" cy="140" r="6"/><circle cx="272" cy="140" r="6"/><circle cx="128" cy="140" r="6"/><circle cx="200" cy="68" r="6"/><circle cx="200" cy="212" r="6"/><circle cx="251" cy="89" r="6"/><circle cx="149" cy="191" r="6"/><circle cx="251" cy="191" r="6"/><circle cx="149" cy="89" r="6"/><circle cx="308" cy="140" r="6"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118"><text x="390" y="70" font-weight="bold" fill="#9A3412">Sodium, Z = 11</text><text x="390" y="104">Shell 1: 2 electrons</text><text x="390" y="130">Shell 2: 8 electrons</text><text x="390" y="156">Shell 3: 1 electron</text><text x="390" y="190" font-weight="bold">Configuration: 2, 8, 1</text><text x="390" y="216" fill="#8a7a66">1 outer electron: Group 1</text></g></svg>`, cap: "Electrons fill shells from the inside out. The outer shell count gives the group number." },
        { t: "ex", q: "An atom has mass number 27 and 14 neutrons. Find its atomic number and write its configuration.", steps: ["Protons = 27 - 14 = 13, so Z = 13 (aluminium).", "Electrons = 13: 2 in the first shell, 8 in the second, 3 in the third."], a: "Z = 13; configuration 2, 8, 3" },
        { t: "ex", q: "Chlorine consists of 75% chlorine-35 and 25% chlorine-37. Find its relative atomic mass.", steps: ["(75 × 35 + 25 × 37)/100 = (2625 + 925)/100.", "3550/100 = 35.5."], a: "35.5" },
        { t: "h", x: "The periodic table" },
        { t: "p", x: "Elements are arranged by increasing atomic number. Columns are groups (same number of outer electrons, similar chemistry); rows are periods (same number of shells)." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Periodic trends: across a period atomic radius decreases and ionisation energy increases; down a group radius increases and ionisation energy decreases"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="70" y="50" width="400" height="190" rx="10" fill="#FEE2E2" stroke="#9A3412" stroke-width="2.5"/><line x1="100" y1="80" x2="440" y2="80" stroke="#2FA36B" stroke-width="5"/><polygon points="452,80 432,70 432,90" fill="#2FA36B"/><text x="270" y="68" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#2FA36B">Across a period (left to right)</text><line x1="100" y1="110" x2="100" y2="225" stroke="#1D4ED8" stroke-width="5"/><polygon points="100,236 90,216 110,216" fill="#1D4ED8"/><text x="115" y="170" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">Down a group</text><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="200" y="128" font-weight="bold">Across:</text><text x="200" y="150">atomic radius decreases</text><text x="200" y="172">ionisation energy increases</text><text x="200" y="194">electronegativity increases</text><text x="200" y="216">metallic character decreases</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="490" y="128" font-weight="bold">Down:</text><text x="490" y="150">radius increases</text><text x="490" y="172">ionisation energy</text><text x="490" y="190">decreases</text><text x="490" y="212">metallic character</text><text x="490" y="230">increases</text></g></svg>`, cap: "Across a period the nuclear charge rises with the same shells, pulling electrons in. Down a group extra shells make atoms bigger." },
        { t: "kp", title: "Key points: groups to know", items: [
          "Group 1 alkali metals (Li, Na, K): one outer electron, very reactive, reactivity rises down the group, form +1 ions.",
          "Group 2 alkaline earth metals (Mg, Ca): two outer electrons, form +2 ions.",
          "Group 17 halogens (F, Cl, Br, I): seven outer electrons, form -1 ions, reactivity falls down the group.",
          "Group 18 noble gases: full outer shell, unreactive, exist as single atoms.",
          "Ionisation energy is the energy to remove one electron from a gaseous atom; it is high for noble gases and low for alkali metals."
        ] },
        { t: "trap", x: "Do not say reactivity rises down every group. It rises down Group 1 (metals lose electrons more easily) but falls down Group 17 (non-metals gain electrons less easily as the atom grows)." },
        { t: "jamb", x: "Typical items: protons, neutrons and electrons from notation, electron configuration, isotopes and relative atomic mass, ionisation energy trends and properties of Groups 1, 2, 17 and 18." },
        { t: "recap", items: ["Z = protons; A = protons + neutrons.", "Isotopes differ only in neutrons.", "Shell capacity 2, 8, 8; outer electrons give the group.", "Across a period radius falls; down a group radius rises."] },
        { t: "mcq", items: [
          { q: "An atom of element X has 17 protons and 18 neutrons. Its mass number is", o: ["17", "18", "35", "36"], a: 2, why: "A = 17 + 18 = 35." },
          { q: "The electron configuration of the element with atomic number 16 is", o: ["2, 8, 6", "2, 8, 8", "2, 6, 8", "2, 14"], a: 0, why: "16 electrons fill 2, then 8, leaving 6." },
          { q: "Isotopes of an element have the same", o: ["mass number", "number of neutrons", "number of protons", "relative density"], a: 2, why: "Isotopes share the atomic number (protons) but differ in neutrons." },
          { q: "Which property decreases across a period from left to right?", o: ["ionisation energy", "electronegativity", "atomic radius", "nuclear charge"], a: 2, why: "Rising nuclear charge pulls the same number of shells closer, so radius falls." }
        ] }
      ]
    },
    {
      id: "bonding",
      title: "Chemical Bonding and Structure",
      goal: "After this chapter you can identify ionic, covalent and metallic bonding and link bonding to properties.",
      blocks: [
        { t: "p", x: "Atoms bond to reach a stable, full outer shell (usually eight electrons, the octet rule; two for hydrogen and helium). The type of bond decides melting point, conductivity and solubility, and JAMB loves to ask which property fits which bond." },
        { t: "table", head: ["Bond", "How it forms", "Typical example"], rows: [
          ["Ionic (electrovalent)", "Electrons transferred from a metal to a non-metal, giving oppositely charged ions", "NaCl, MgO"],
          ["Covalent", "Pair(s) of electrons shared between non-metal atoms", "H₂O, CH₄, CO₂"],
          ["Dative (coordinate)", "Both shared electrons come from one atom", "NH₄⁺, H₃O⁺"],
          ["Metallic", "Positive ions in a sea of delocalised electrons", "Cu, Fe, Na"],
          ["Hydrogen bond", "Attraction between H bonded to F, O or N and a lone pair on a nearby molecule", "Between water molecules"]
        ], cap: "Types of chemical bond" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sodium gives one electron to chlorine, forming sodium and chloride ions held by electrostatic attraction"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><circle cx="130" cy="110" r="52" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><text x="130" y="116" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="bold" fill="#1D4ED8">Na</text><circle cx="270" cy="110" r="52" fill="#DCFCE7" stroke="#2FA36B" stroke-width="3"/><text x="270" y="116" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="bold" fill="#1d7a4e">Cl</text><path d="M182 100 C210 70 214 70 224 90" stroke="#E4572E" stroke-width="3" fill="none"/><polygon points="226,94 214,88 224,82" fill="#E4572E"/><circle cx="190" cy="104" r="6" fill="#E4572E"/><text x="200" y="52" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#E4572E">electron transferred</text><line x1="320" y1="110" x2="372" y2="110" stroke="#2b2118" stroke-width="3"/><polygon points="382,110 366,102 366,118" fill="#2b2118"/><circle cx="440" cy="110" r="40" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><text x="440" y="116" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold" fill="#1D4ED8">Na⁺</text><circle cx="536" cy="110" r="54" fill="#DCFCE7" stroke="#2FA36B" stroke-width="3"/><text x="536" y="116" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold" fill="#1d7a4e">Cl⁻</text><text x="488" y="190" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">opposite charges attract</text><text x="320" y="228" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">Metal loses electrons (forms a cation); non-metal gains them (forms an anion).</text></svg>`, cap: "In ionic bonding electrons move from metal to non-metal; the strong attraction between the ions holds the lattice together." },
        { t: "compare", left: { title: "Ionic compounds", items: ["High melting and boiling points.", "Conduct electricity when molten or dissolved, not as solids.", "Usually soluble in water, insoluble in organic solvents.", "Hard but brittle crystals."] }, right: { title: "Simple covalent compounds", items: ["Low melting and boiling points.", "Do not conduct electricity.", "Often insoluble in water, soluble in organic solvents (water, sugar and ethanol are exceptions).", "Soft or gases and liquids."] } },
        { t: "kp", title: "Key points: structure and properties", items: [
          "Giant covalent structures (diamond, graphite, silicon dioxide) have very high melting points because many strong bonds must break.",
          "Diamond is very hard and does not conduct; graphite has layers, is soft and slippery, and conducts because of free electrons.",
          "Metals conduct, are malleable and ductile because the electron sea lets layers slide.",
          "Water is liquid at room temperature and has a high boiling point for its size because of hydrogen bonding.",
          "A molecule with polar bonds can still be non-polar overall if it is symmetrical (CO₂, CH₄).",
          "Shapes: CH₄ tetrahedral, NH₃ pyramidal, H₂O bent (V-shaped), CO₂ linear."
        ] },
        { t: "ex", q: "Explain why magnesium chloride conducts electricity when molten but not as a solid.", steps: ["In the solid, ions are locked in the lattice and cannot move.", "When molten, the ions are free and carry charge."], a: "Ions are free to move only when molten (or dissolved)." },
        { t: "ex", q: "State the type of bonding in (a) potassium bromide and (b) hydrogen chloride.", steps: ["KBr: metal and non-metal, so electrons are transferred.", "HCl: two non-metals share a pair of electrons."], a: "(a) ionic (b) covalent" },
        { t: "trap", x: "Dissolved ammonia, sugar and ethanol are covalent and still dissolve in water; solubility alone does not prove ionic bonding. Check conductivity as well: ionic substances conduct when molten." },
        { t: "jamb", x: "Common items: identify the bond from the elements, properties of ionic and covalent compounds, why graphite conducts, shapes of molecules, hydrogen bonding in water, and dative bonds in NH₄⁺." },
        { t: "recap", items: ["Metal + non-metal gives ionic; non-metal + non-metal gives covalent.", "Ionic: high melting point and conducts when molten.", "Graphite conducts; diamond does not.", "Hydrogen bonds raise the boiling point of water."] },
        { t: "mcq", items: [
          { q: "Which compound has ionic bonding?", o: ["CO₂", "H₂O", "NaCl", "CH₄"], a: 2, why: "Sodium (metal) transfers an electron to chlorine (non-metal)." },
          { q: "Graphite conducts electricity because it has", o: ["free ions", "delocalised electrons", "hydrogen bonds", "a giant ionic lattice"], a: 1, why: "Each carbon uses three bonds, leaving one electron free to move." },
          { q: "The shape of the water molecule is", o: ["linear", "bent", "tetrahedral", "pyramidal"], a: 1, why: "Two bonding pairs and two lone pairs give a bent molecule." },
          { q: "In the ammonium ion, NH₄⁺, the fourth N-H bond is", o: ["ionic", "metallic", "dative", "a hydrogen bond"], a: 2, why: "Nitrogen donates both electrons of its lone pair to H⁺." }
        ] }
      ]
    },
    {
      id: "mole-concept",
      title: "The Mole and Stoichiometry",
      goal: "After this chapter you can use moles, molar mass, gas volumes and balanced equations to solve calculation questions.",
      blocks: [
        { t: "p", x: "The mole is the chemist's counting unit, and it appears in almost every calculation. One mole of any substance contains 6.02 × 10^{23} particles (Avogadro's number) and has a mass equal to its relative formula mass in grams." },
        { t: "formula", label: "Core mole relationships", f: "n = m/M;  n = V/22.4 (gas at s.t.p.);  n = C × V (solution, V in dm^{3})", note: "n = moles, m = mass in g, M = molar mass in g/mol, V = volume, C = concentration in mol/dm^{3}. At s.t.p. one mole of any gas occupies 22.4 dm^{3}." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mole triangle linking mass, molar mass, volume of gas, concentration and number of particles through the central quantity moles"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><circle cx="320" cy="150" r="52" fill="#9A3412"/><text x="320" y="158" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="bold" fill="#fff">moles</text><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="40" y="40" width="190" height="56" rx="10" fill="#FEE2E2" stroke="#9A3412" stroke-width="2"/><text x="135" y="64" fill="#2b2118">Mass (g)</text><text x="135" y="84" fill="#9A3412" font-weight="normal">n = m ÷ M</text><rect x="410" y="40" width="190" height="56" rx="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="505" y="64" fill="#2b2118">Gas volume (dm³ at s.t.p.)</text><text x="505" y="84" fill="#1D4ED8" font-weight="normal">n = V ÷ 22.4</text><rect x="40" y="204" width="190" height="56" rx="10" fill="#DCFCE7" stroke="#2FA36B" stroke-width="2"/><text x="135" y="228" fill="#2b2118">Solution</text><text x="135" y="248" fill="#1d7a4e" font-weight="normal">n = C × V (dm³)</text><rect x="410" y="204" width="190" height="56" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="505" y="228" fill="#2b2118">Particles</text><text x="505" y="248" fill="#B45309" font-weight="normal">n = N ÷ 6.02×10²³</text></g><g stroke="#8a7a66" stroke-width="2.5"><line x1="230" y1="80" x2="278" y2="120"/><line x1="410" y1="80" x2="362" y2="120"/><line x1="230" y1="220" x2="278" y2="180"/><line x1="410" y1="220" x2="362" y2="180"/></g></svg>`, cap: "Every mole calculation passes through moles: convert what you are given into moles, use the equation, then convert to what is asked." },
        { t: "steps", title: "Solve a stoichiometry question", items: [
          "Write and balance the equation.",
          "Convert the given quantity to moles (use n = m/M, V/22.4 or C × V).",
          "Use the mole ratio from the balanced equation.",
          "Convert moles of the wanted substance into mass, volume or concentration.",
          "Check units and significant figures."
        ] },
        { t: "ex", q: "Find the mass of 0.25 mol of calcium carbonate, CaCO₃ (Ca = 40, C = 12, O = 16).", steps: ["M = 40 + 12 + 3(16) = 100 g/mol.", "m = n × M = 0.25 × 100."], a: "25 g" },
        { t: "ex", q: "What volume of carbon dioxide at s.t.p. is produced when 10 g of CaCO₃ is heated? CaCO₃ → CaO + CO₂ (M of CaCO₃ = 100).", steps: ["Moles of CaCO₃ = 10/100 = 0.1.", "Mole ratio 1:1, so 0.1 mol CO₂.", "V = 0.1 × 22.4 = 2.24 dm³."], a: "2.24 dm³" },
        { t: "ex", q: "Calculate the concentration of a solution containing 4 g of NaOH (M = 40) in 500 cm³.", steps: ["n = 4/40 = 0.1 mol.", "V = 500 cm³ = 0.5 dm³.", "C = n/V = 0.1/0.5."], a: "0.2 mol/dm³" },
        { t: "ex", q: "Find the mass of magnesium oxide formed when 12 g of magnesium burns completely. 2Mg + O₂ → 2MgO (Mg = 24, O = 16).", steps: ["Moles of Mg = 12/24 = 0.5.", "Ratio 2:2, so 0.5 mol MgO.", "M of MgO = 40, so mass = 0.5 × 40."], a: "20 g" },
        { t: "h", x: "Percentage composition and empirical formula" },
        { t: "ex", q: "A compound contains 40% carbon, 6.7% hydrogen and 53.3% oxygen. Find its empirical formula (C = 12, H = 1, O = 16).", steps: ["Divide by atomic masses: C 40/12 = 3.33; H 6.7/1 = 6.7; O 53.3/16 = 3.33.", "Divide by the smallest (3.33): C 1, H 2, O 1."], a: "CH₂O" },
        { t: "kp", title: "Key points: stoichiometry", items: [
          "Empirical formula = simplest whole-number ratio of atoms; molecular formula = n × empirical formula.",
          "Percentage of an element = (mass of the element in one mole ÷ molar mass) × 100.",
          "Concentration can be in mol/dm³ or g/dm³; g/dm³ = mol/dm³ × molar mass.",
          "Limiting reagent: the reactant that runs out first determines how much product forms.",
          "Titration: for acid and base, use the mole ratio from the equation along with C × V on each side."
        ] },
        { t: "trap", x: "Volumes of solutions must be in dm³ (litres) in n = C × V. Dividing 500 cm³ by 1000 is the step students forget. Also the 22.4 dm³ value applies only to gases at s.t.p." },
        { t: "jamb", x: "Expect two to four calculation items per year: moles from mass, gas volume at s.t.p., concentration, percentage composition, empirical formula and titration. They are quick if you convert everything to moles first." },
        { t: "recap", items: ["n = m/M, n = V/22.4, n = C × V.", "Use the balanced equation's ratio.", "Convert cm³ to dm³ by dividing by 1000.", "Empirical formula: divide percentages by atomic masses, then by the smallest."] },
        { t: "mcq", items: [
          { q: "How many moles are in 36 g of water (H = 1, O = 16)?", o: ["1", "2", "3", "4"], a: 1, why: "M = 18, so n = 36/18 = 2." },
          { q: "The volume of 0.5 mol of a gas at s.t.p. is", o: ["5.6 dm³", "11.2 dm³", "22.4 dm³", "44.8 dm³"], a: 1, why: "0.5 × 22.4 = 11.2." },
          { q: "A solution has 0.2 mol of solute in 250 cm³. Its concentration is", o: ["0.05 mol/dm³", "0.5 mol/dm³", "0.8 mol/dm³", "5 mol/dm³"], a: 2, why: "C = 0.2 ÷ 0.25 = 0.8." },
          { q: "The mass of 3 mol of CO₂ (C = 12, O = 16) is", o: ["44 g", "88 g", "132 g", "176 g"], a: 2, why: "M = 44, so 3 × 44 = 132 g." }
        ] }
      ]
    }
  ]
};
