export default {
  id: "biology",
  subject: "Biology",
  title: "Biology",
  color: "#065F46",
  tint: "#D1FAE5",
  tagline: "JAMB UTME Biology in key points: structures, processes, labelled diagrams and practice for every repeated topic.",
  chapters: [
    {
      id: "transport-respiration-excretion",
      title: "Transport, Respiration and Excretion",
      goal: "After this chapter you can describe blood circulation, gaseous exchange, respiration and the work of the kidney.",
      blocks: [
        { t: "p", x: "These three systems move materials into, around and out of the body. JAMB asks for the parts, their jobs and the main equations, so learn the labelled diagrams as well as the words." },
        { t: "h", x: "The circulatory system" },
        { t: "kp", title: "Key points: blood and heart", items: [
          "Blood is made of plasma, red blood cells (carry oxygen as oxyhaemoglobin), white blood cells (fight infection) and platelets (clotting).",
          "Arteries carry blood **away** from the heart under high pressure with thick walls; veins carry blood **to** the heart, have valves and thinner walls; capillaries are one cell thick for exchange.",
          "The heart has four chambers: two thin-walled atria receive blood and two thick-walled ventricles pump it out; the left ventricle has the thickest wall.",
          "Double circulation: the right side pumps deoxygenated blood to the lungs; the left side pumps oxygenated blood to the body.",
          "Blood groups A, B, AB and O: O is the universal donor and AB the universal recipient."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Double circulation: blood flows from the right heart to the lungs and back, then from the left heart to the body and back"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="250" y="110" width="140" height="90" rx="20" fill="#FECACA" stroke="#B91C1C" stroke-width="3"/><line x1="320" y1="112" x2="320" y2="198" stroke="#B91C1C" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><text x="285" y="160" fill="#1D4ED8">Right</text><text x="355" y="160" fill="#B91C1C">Left</text><text x="110" y="52" fill="#065F46">LUNGS</text><text x="530" y="52" fill="#B45309">BODY</text></g><rect x="50" y="60" width="120" height="40" rx="10" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><rect x="470" y="60" width="120" height="40" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><g fill="none" stroke-width="4"><polyline points="285,110 285,80 170,80" stroke="#1D4ED8"/><polyline points="110,100 110,160 250,160" stroke="#B91C1C"/><polyline points="355,110 355,80 470,80" stroke="#B91C1C"/><polyline points="530,100 530,240 285,240 285,200" stroke="#1D4ED8"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118"><text x="190" y="72" fill="#1D4ED8">pulmonary artery: low oxygen</text><text x="60" y="190" fill="#B91C1C">pulmonary vein: oxygen-rich</text><text x="380" y="72" fill="#B91C1C">aorta: oxygen-rich</text><text x="330" y="262" fill="#1D4ED8">vena cava: low oxygen</text></g></svg>`, cap: "In double circulation blood passes through the heart twice on each complete trip around the body." },
        { t: "h", x: "Respiration and gaseous exchange" },
        { t: "formula", label: "Respiration equations", f: "Aerobic: C_{6}H_{12}O_{6} + 6O_{2} → 6CO_{2} + 6H_{2}O + energy (38 ATP);  Anaerobic (yeast): C_{6}H_{12}O_{6} → 2C_{2}H_{5}OH + 2CO_{2} + energy (2 ATP);  Anaerobic (muscle): glucose → lactic acid + energy", note: "Aerobic respiration releases far more energy. Lactic acid in muscles causes cramps and the oxygen debt after exercise." },
        { t: "kp", title: "Key points: breathing", items: [
          "Breathing in: the diaphragm contracts and flattens, the ribs move up and out, chest volume increases and pressure falls, so air enters.",
          "Breathing out is the reverse: the diaphragm relaxes and domes up, the ribs fall, and air is forced out.",
          "Alveoli are tiny air sacs with thin walls, a moist surface and a rich blood supply for fast gaseous exchange by diffusion.",
          "Inhaled air has about 21% oxygen and 0.04% carbon dioxide; exhaled air has about 16% oxygen and 4% carbon dioxide.",
          "In insects gas enters through spiracles into tracheae; in fish, gills with filaments take oxygen from water."
        ] },
        { t: "h", x: "Excretion" },
        { t: "table", head: ["Organ", "What it removes", "Product"], rows: [
          ["Kidneys", "Nitrogenous waste, excess water and salts", "Urine (urea)"],
          ["Lungs", "Carbon dioxide and water vapour", "Exhaled air"],
          ["Skin", "Water, salts and a little urea", "Sweat"],
          ["Liver", "Breaks down amino acids and old red cells", "Urea and bile pigments"]
        ], cap: "Excretory organs" },
        { t: "kp", title: "Key points: the kidney", items: [
          "The functional unit is the **nephron**: Bowman's capsule with a glomerulus, a convoluted tubule and the loop of Henle.",
          "Ultrafiltration in the glomerulus forces water, urea, salts and glucose out of the blood; large proteins and cells stay in.",
          "Selective reabsorption returns all the glucose, most water and useful salts to the blood.",
          "ADH from the pituitary gland controls how much water is reabsorbed; more ADH means more concentrated urine.",
          "Kidney failure can be treated by dialysis or a kidney transplant."
        ] },
        { t: "ex", q: "Why is the wall of the left ventricle thicker than that of the right ventricle?", steps: ["The left ventricle pumps blood to the whole body, which needs high pressure.", "The right ventricle only pumps blood to the nearby lungs."], a: "It must generate enough pressure to push blood around the whole body." },
        { t: "trap", x: "Arteries carry blood away from the heart and veins carry it to the heart, whatever the oxygen content. The pulmonary artery carries deoxygenated blood and the pulmonary vein carries oxygenated blood: the usual rule 'arteries oxygenated' has this exception." },
        { t: "jamb", x: "Common questions: blood vessels compared, labelled heart or nephron diagrams, equations for aerobic and anaerobic respiration, the mechanism of breathing, and the organs that excrete." },
        { t: "recap", items: ["Arteries away, veins to the heart; the left ventricle is the thickest.", "Aerobic: glucose + oxygen gives CO_{2} + water + lots of energy.", "Alveoli: thin, moist and well supplied with blood.", "Nephron: filtration, then selective reabsorption, then urine."] },
        { t: "mcq", items: [
          { q: "Which blood vessel carries oxygenated blood from the lungs to the heart?", o: ["Pulmonary artery", "Pulmonary vein", "Aorta", "Vena cava"], a: 1, why: "The pulmonary vein brings oxygen-rich blood to the left atrium." },
          { q: "Anaerobic respiration in yeast produces", o: ["lactic acid", "ethanol and carbon dioxide", "water only", "oxygen"], a: 1, why: "Yeast ferments glucose to ethanol and carbon dioxide." },
          { q: "The functional unit of the kidney is the", o: ["neurone", "alveolus", "nephron", "villus"], a: 2, why: "The nephron filters blood and forms urine." },
          { q: "During inhalation the diaphragm", o: ["relaxes and domes up", "contracts and flattens", "stays still", "moves upwards"], a: 1, why: "It contracts and flattens, increasing chest volume." }
        ] }
      ]
    },
    {
      id: "ecology",
      title: "Ecology: Ecosystems, Food Chains and Conservation",
      goal: "After this chapter you can describe ecosystems, food webs, the carbon and nitrogen cycles, and the effects of pollution and conservation.",
      blocks: [
        { t: "p", x: "Ecology studies how living things interact with each other and their environment. Many questions use Nigerian examples such as forests, savanna, mangroves and rivers, so link each idea to a place you know." },
        { t: "kp", title: "Key points: ecological terms", items: [
          "A **habitat** is where an organism lives; a **population** is organisms of one species in an area; a **community** is all the populations together; an **ecosystem** is the community plus the non-living environment.",
          "Producers (green plants) make food by photosynthesis; consumers eat others (primary, secondary, tertiary); decomposers (bacteria, fungi) break down dead matter.",
          "Energy flows one way from the sun through the food chain, and only about 10% passes to the next trophic level.",
          "Abiotic factors include temperature, light, rainfall, soil and pH; biotic factors include predators, competitors and disease.",
          "Symbiosis: mutualism (both benefit, e.g. nitrogen-fixing bacteria in legume roots), commensalism (one benefits, the other unharmed) and parasitism (one benefits at the cost of the other, e.g. tapeworm)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Food chain from grass to grasshopper to lizard to snake to eagle with the energy pyramid beside it"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="30" y="100" width="90" height="46" rx="10" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="75" y="128" fill="#065F46">Grass</text><rect x="150" y="100" width="100" height="46" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="200" y="128" fill="#B45309">Grasshopper</text><rect x="280" y="100" width="80" height="46" rx="10" fill="#FFEDD5" stroke="#9A3412" stroke-width="2"/><text x="320" y="128" fill="#9A3412">Lizard</text><rect x="390" y="100" width="80" height="46" rx="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2"/><text x="430" y="128" fill="#B91C1C">Snake</text><rect x="500" y="100" width="90" height="46" rx="10" fill="#EDE9FE" stroke="#6D28D9" stroke-width="2"/><text x="545" y="128" fill="#6D28D9">Eagle</text></g><g stroke="#2b2118" stroke-width="3"><line x1="120" y1="123" x2="148" y2="123"/><line x1="250" y1="123" x2="278" y2="123"/><line x1="360" y1="123" x2="388" y2="123"/><line x1="470" y1="123" x2="498" y2="123"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" text-anchor="middle"><text x="75" y="175">producer</text><text x="200" y="175">primary consumer</text><text x="320" y="175">secondary</text><text x="430" y="175">tertiary</text><text x="545" y="175">top consumer</text><text x="320" y="220" font-weight="bold" fill="#065F46">Arrows show the direction of energy flow; about 10% passes on at each step.</text></g></svg>`, cap: "A food chain: the arrow points from the food to the feeder, showing the flow of energy." },
        { t: "h", x: "Nutrient cycles" },
        { t: "steps", title: "The nitrogen cycle", items: [
          "Nitrogen-fixing bacteria (Rhizobium in legume roots) and lightning change atmospheric nitrogen into nitrates.",
          "Plants absorb nitrates and build proteins; animals get nitrogen by eating plants.",
          "Decomposers change dead matter and wastes into ammonia (ammonification).",
          "Nitrifying bacteria change ammonia to nitrites and then nitrates (nitrification).",
          "Denitrifying bacteria return nitrogen gas to the air."
        ] },
        { t: "kp", title: "Key points: the carbon cycle", items: [
          "Plants take carbon dioxide from the air for photosynthesis; animals and plants return it by respiration.",
          "Decomposition and the burning of fuels also release carbon dioxide.",
          "Carbon is passed along food chains as organic compounds; fossil fuels are carbon stored from ancient organisms.",
          "Excess carbon dioxide intensifies the greenhouse effect and global warming."
        ] },
        { t: "h", x: "Pollution and conservation" },
        { t: "table", head: ["Pollutant", "Source", "Effect"], rows: [
          ["Carbon dioxide", "Burning fuel, deforestation", "Global warming"],
          ["Sulphur dioxide", "Burning coal and oil, industry", "Acid rain, breathing problems"],
          ["Oil spill", "Pipeline leaks, tankers", "Kills aquatic life, destroys mangroves"],
          ["Fertiliser runoff", "Farms", "Eutrophication, fish deaths"],
          ["Plastics", "Waste dumped in drains", "Blocked drains, harm to animals"]
        ], cap: "Common pollutants" },
        { t: "kp", title: "Key points: conservation", items: [
          "**Conservation** is the wise use and protection of natural resources.",
          "Methods: game reserves and national parks (Yankari, Kainji), afforestation, controlled hunting and fishing, recycling, and crop rotation.",
          "Soil erosion is reduced by planting cover crops, terracing and contour ploughing.",
          "Overgrazing, bush burning and deforestation cause desertification in the northern states."
        ] },
        { t: "ex", q: "In the food chain grass → grasshopper → lizard → snake, name the producer and the secondary consumer.", steps: ["Producer: the green plant, grass.", "Primary consumer: grasshopper; secondary consumer: lizard."], a: "Producer: grass; secondary consumer: lizard" },
        { t: "ex", q: "If grass in a field stores 10,000 kJ of energy, roughly how much reaches the secondary consumer (10% transfer)?", steps: ["To the primary consumer: 1,000 kJ.", "To the secondary consumer: 100 kJ."], a: "About 100 kJ" },
        { t: "trap", x: "In a food chain the arrow points from the organism being eaten to the one that eats it, not the other way around. Also, decomposers are not a stage in the chain; they act on dead matter at every level." },
        { t: "jamb", x: "Expect a food-web question, definitions of habitat, population and community, the nitrogen cycle, types of symbiosis, pollution effects, and conservation methods." },
        { t: "recap", items: ["Energy flows one way; about 10% passes to the next level.", "Mutualism, commensalism and parasitism are the three symbioses.", "Nitrogen cycle: fixation, nitrification, ammonification, denitrification.", "Conserve by reserves, afforestation, recycling and controlled use."] },
        { t: "mcq", items: [
          { q: "Rhizobium in the roots of beans is an example of", o: ["parasitism", "mutualism", "commensalism", "predation"], a: 1, why: "Both partners benefit: nitrogen for the plant, food for the bacteria." },
          { q: "The organisms that break down dead matter are", o: ["producers", "primary consumers", "decomposers", "predators"], a: 2, why: "Bacteria and fungi decompose dead organisms and release nutrients." },
          { q: "Which gas mainly causes acid rain?", o: ["Carbon dioxide", "Sulphur dioxide", "Oxygen", "Nitrogen"], a: 1, why: "Sulphur dioxide dissolves in rainwater to form acids." },
          { q: "An ecosystem is made up of", o: ["only living things", "only non-living things", "living and non-living things interacting", "only plants"], a: 2, why: "It is the community plus its physical environment." }
        ] }
      ]
    },
    {
      id: "reproduction-evolution",
      title: "Reproduction, Growth, Evolution and Classification",
      goal: "After this chapter you can describe sexual reproduction in plants and humans, the stages of growth, the evidence for evolution and the classification of living things.",
      blocks: [
        { t: "p", x: "This chapter joins how organisms produce offspring with how living things are grouped and how they change over time." },
        { t: "h", x: "Reproduction in flowering plants" },
        { t: "kp", title: "Key points: flowers", items: [
          "The male part is the stamen (anther and filament); the female part is the carpel (stigma, style and ovary).",
          "**Pollination** is the transfer of pollen from the anther to the stigma; self-pollination is within one flower, cross-pollination is between flowers of different plants.",
          "Insect-pollinated flowers are brightly coloured and scented with sticky pollen; wind-pollinated flowers are small with feathery stigmas and light pollen.",
          "**Fertilisation**: the pollen tube grows down the style and the male nucleus joins the egg in the ovule. The ovule becomes the seed and the ovary becomes the fruit.",
          "Seed dispersal methods: wind (winged seeds), water (coconut), animals (hooks) and explosive mechanisms (pods of the flamboyant)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Labelled flower showing petal, stamen with anther and filament, carpel with stigma, style and ovary containing ovule, and sepal"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><path d="M320 250 L320 130" stroke="#065F46" stroke-width="6"/><ellipse cx="320" cy="215" rx="22" ry="30" fill="#D1FAE5" stroke="#065F46" stroke-width="3"/><circle cx="320" cy="220" r="7" fill="#B45309"/><path d="M320 185 L320 95" stroke="#065F46" stroke-width="5"/><ellipse cx="320" cy="85" rx="16" ry="12" fill="#FDE68A" stroke="#B45309" stroke-width="3"/><path d="M290 190 Q250 120 260 70 Q300 110 305 190 Z" fill="#FBCFE8" stroke="#BE185D" stroke-width="3"/><path d="M350 190 Q390 120 380 70 Q340 110 335 190 Z" fill="#FBCFE8" stroke="#BE185D" stroke-width="3"/><path d="M290 192 Q235 190 225 210 Q270 220 300 205" fill="#BBF7D0" stroke="#065F46" stroke-width="3"/><path d="M270 190 L255 120" stroke="#B45309" stroke-width="4"/><circle cx="254" cy="114" r="9" fill="#F59E0B" stroke="#B45309" stroke-width="3"/><path d="M370 190 L385 120" stroke="#B45309" stroke-width="4"/><circle cx="386" cy="114" r="9" fill="#F59E0B" stroke="#B45309" stroke-width="3"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#2b2118"><text x="400" y="86">stigma (receives pollen)</text><text x="340" y="150" fill="#8a7a66" font-weight="normal">style</text><text x="400" y="222">ovary with ovule</text><text x="60" y="108" fill="#B45309">anther (makes pollen)</text><text x="60" y="160" fill="#B45309" font-weight="normal">filament</text><text x="60" y="64" fill="#BE185D">petal (attracts insects)</text><text x="60" y="230" fill="#065F46">sepal (protects bud)</text></g></svg>`, cap: "A flower: the stamen is the male part, the carpel is the female part, and petals attract insects." },
        { t: "h", x: "Human reproduction" },
        { t: "kp", title: "Key points: humans", items: [
          "The male gamete is the sperm (made in the testes); the female gamete is the ovum (made in the ovaries).",
          "Fertilisation happens in the fallopian tube; the zygote divides and the embryo implants in the uterus wall.",
          "The placenta passes oxygen and food from mother to foetus and removes wastes; the umbilical cord connects them. Pregnancy lasts about 40 weeks.",
          "The menstrual cycle is about 28 days; ovulation occurs about day 14.",
          "Hormones: oestrogen and progesterone (female), testosterone (male). Family planning methods include condoms, pills and the rhythm method."
        ] },
        { t: "h", x: "Growth, evolution and classification" },
        { t: "table", head: ["Evidence for evolution", "Example"], rows: [
          ["Fossils", "Archaeopteryx links reptiles and birds"],
          ["Comparative anatomy", "Pentadactyl limb in humans, bats and whales (homologous structures)"],
          ["Vestigial organs", "Human appendix and tail bone"],
          ["Embryology", "Similar early embryos in vertebrates"],
          ["Adaptive radiation", "Darwin's finches with different beaks"]
        ], cap: "Evidence for evolution" },
        { t: "kp", title: "Key points: evolution and classification", items: [
          "**Natural selection** (Darwin): organisms vary, more are born than survive, the best-adapted survive and pass on their features.",
          "Lamarck's theory of inheritance of acquired characters is not supported by evidence.",
          "Classification order: Kingdom, Phylum, Class, Order, Family, Genus, Species.",
          "Binomial nomenclature: genus (capital) and species (small letter), italicised or underlined, e.g. //Homo sapiens//.",
          "The five kingdoms: Monera (bacteria), Protista, Fungi, Plantae and Animalia.",
          "Arthropods (insects, spiders, crabs) have jointed legs and an exoskeleton; insects have 6 legs and 3 body parts, spiders have 8 legs."
        ] },
        { t: "ex", q: "Arrange from largest to smallest group: genus, kingdom, family, species, class.", steps: ["Use the order Kingdom, Phylum, Class, Order, Family, Genus, Species."], a: "Kingdom, class, family, genus, species" },
        { t: "ex", q: "Name the part of the flower that develops into a fruit and the part that becomes the seed.", steps: ["After fertilisation the ovule develops into the seed.", "The ovary wall develops into the fruit."], a: "Ovary becomes the fruit; ovule becomes the seed" },
        { t: "trap", x: "Pollination and fertilisation are different: pollination is the arrival of pollen on the stigma, fertilisation is the fusion of the male and female nuclei. Also, scientific names are written with the genus in capital and the species in small letters, never both capitalised." },
        { t: "jamb", x: "Expect the parts of a flower, pollination versus fertilisation, the placenta, the menstrual cycle, evidence for evolution, Darwin versus Lamarck, and classification of animals." },
        { t: "recap", items: ["Pollination moves pollen to the stigma; fertilisation joins the gametes.", "Placenta: exchange between mother and foetus.", "Natural selection: the best adapted survive and reproduce.", "Kingdom, phylum, class, order, family, genus, species."] },
        { t: "mcq", items: [
          { q: "After fertilisation the ovule develops into the", o: ["fruit", "seed", "petal", "style"], a: 1, why: "The ovule becomes the seed and the ovary becomes the fruit." },
          { q: "Human fertilisation normally occurs in the", o: ["uterus", "vagina", "fallopian tube", "ovary"], a: 2, why: "The egg meets the sperm in the fallopian tube." },
          { q: "The scientific name //Homo sapiens// represents", o: ["family and class", "genus and species", "order and phylum", "kingdom and genus"], a: 1, why: "Homo is the genus and sapiens the species." },
          { q: "The pentadactyl limb of vertebrates is evidence of", o: ["use and disuse", "common ancestry", "mutation only", "pollination"], a: 1, why: "Homologous structures show descent from a common ancestor." }
        ] }
      ]
    }
  ]
};
