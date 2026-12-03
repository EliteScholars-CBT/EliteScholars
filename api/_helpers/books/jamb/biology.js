export default {
  id: "biology",
  subject: "Biology",
  title: "Biology",
  color: "#065F46",
  tint: "#DCFCE7",
  tagline: "Cells, nutrition and inheritance: the repeated JAMB Biology topics with labelled diagrams, comparison tables and worked genetics crosses.",
  chapters: [
    {
      id: "cell-biology",
      title: "The Cell: Structure, Transport and Division",
      goal: "After this chapter you can label a plant and animal cell, explain diffusion, osmosis and active transport, and describe mitosis and meiosis.",
      blocks: [
        { t: "p", x: "The cell is the basic unit of life. All living things are made of cells, and JAMB asks about cell parts, how substances move in and out, and how cells divide in almost every paper." },
        { t: "table", head: ["Organelle", "Function", "In plant cell?", "In animal cell?"], rows: [
          ["Cell membrane", "Controls what enters and leaves", "Yes", "Yes"],
          ["Nucleus", "Contains DNA; controls the cell", "Yes", "Yes"],
          ["Cytoplasm", "Site of many chemical reactions", "Yes", "Yes"],
          ["Mitochondria", "Release energy by respiration", "Yes", "Yes"],
          ["Ribosomes", "Make proteins", "Yes", "Yes"],
          ["Cell wall (cellulose)", "Gives shape and support", "Yes", "No"],
          ["Chloroplasts", "Photosynthesis (contain chlorophyll)", "Yes", "No"],
          ["Large permanent vacuole", "Stores cell sap; keeps cell firm", "Yes", "No (small, temporary)"]
        ], cap: "Cell organelles and their jobs" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A plant cell with cell wall, membrane, nucleus, chloroplasts and vacuole labelled next to an animal cell with membrane, nucleus and mitochondria"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="40" y="50" width="250" height="200" rx="18" fill="#DCFCE7" stroke="#065F46" stroke-width="6"/><rect x="48" y="58" width="234" height="184" rx="14" fill="#F0FDF4" stroke="#2FA36B" stroke-width="2"/><ellipse cx="170" cy="150" rx="70" ry="52" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="170" y="154" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#1D4ED8">vacuole</text><circle cx="88" cy="96" r="22" fill="#FDE68A" stroke="#B45309" stroke-width="2"/><text x="88" y="100" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="#2b2118">nucleus</text><ellipse cx="238" cy="96" rx="20" ry="11" fill="#4ADE80" stroke="#065F46" stroke-width="2"/><ellipse cx="238" cy="206" rx="20" ry="11" fill="#4ADE80" stroke="#065F46" stroke-width="2"/><text x="165" y="40" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" fill="#065F46">Plant cell</text><text x="165" y="272" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#2b2118">cell wall (thick outline), chloroplasts (green)</text><ellipse cx="480" cy="150" rx="110" ry="92" fill="#FEE2E2" stroke="#9A3412" stroke-width="3"/><circle cx="480" cy="140" r="30" fill="#FDE68A" stroke="#B45309" stroke-width="2"/><text x="480" y="144" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#2b2118">nucleus</text><ellipse cx="420" cy="196" rx="20" ry="10" fill="#F9A8D4" stroke="#BE185D" stroke-width="2"/><ellipse cx="548" cy="104" rx="20" ry="10" fill="#F9A8D4" stroke="#BE185D" stroke-width="2"/><text x="480" y="40" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" fill="#9A3412">Animal cell</text><text x="480" y="272" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#2b2118">no wall, no chloroplasts; mitochondria (pink)</text></svg>`, cap: "Plant cells have a cell wall, chloroplasts and a large vacuole; animal cells have none of these." },
        { t: "h", x: "Movement of substances" },
        { t: "table", head: ["Process", "Direction", "Energy needed?", "Example"], rows: [
          ["Diffusion", "High to low concentration of particles", "No", "Oxygen entering a cell; smell spreading"],
          ["Osmosis", "Water moves from dilute (high water potential) to concentrated solution through a semi-permeable membrane", "No", "Root hair cells taking in water"],
          ["Active transport", "Low to high concentration, against the gradient", "Yes (ATP)", "Root hairs absorbing mineral ions"]
        ], cap: "How substances cross membranes" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plant cells in pure water become turgid, in equal concentration are normal, and in strong salt solution become plasmolysed"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="40" y="60" width="150" height="110" rx="14" fill="#DCFCE7" stroke="#065F46" stroke-width="5"/><rect x="50" y="70" width="130" height="90" rx="10" fill="#86EFAC" stroke="#2FA36B" stroke-width="2"/><text x="115" y="120" font-size="14" fill="#2b2118">full, firm</text><text x="115" y="40" font-size="15" font-weight="bold" fill="#1D4ED8">Pure water</text><text x="115" y="196" font-size="14" font-weight="bold" fill="#2FA36B">TURGID</text><text x="115" y="218" font-size="12" fill="#2b2118">water enters by osmosis</text><rect x="245" y="60" width="150" height="110" rx="14" fill="#DCFCE7" stroke="#065F46" stroke-width="5"/><rect x="258" y="74" width="124" height="82" rx="10" fill="#BBF7D0" stroke="#2FA36B" stroke-width="2"/><text x="320" y="120" font-size="14" fill="#2b2118">normal</text><text x="320" y="40" font-size="15" font-weight="bold" fill="#B45309">Same concentration</text><text x="320" y="196" font-size="14" font-weight="bold" fill="#8a7a66">FLACCID</text><text x="320" y="218" font-size="12" fill="#2b2118">no net movement</text><rect x="450" y="60" width="150" height="110" rx="14" fill="#DCFCE7" stroke="#065F46" stroke-width="5"/><ellipse cx="525" cy="115" rx="40" ry="32" fill="#FCA5A5" stroke="#9A3412" stroke-width="2"/><text x="525" y="120" font-size="13" fill="#2b2118">shrunken</text><text x="525" y="40" font-size="15" font-weight="bold" fill="#9A3412">Strong salt solution</text><text x="525" y="196" font-size="14" font-weight="bold" fill="#E4572E">PLASMOLYSED</text><text x="525" y="218" font-size="12" fill="#2b2118">water leaves by osmosis</text></g></svg>`, cap: "Plant cells survive in dilute solutions because the cell wall stops them bursting. In strong solutions the membrane pulls away (plasmolysis)." },
        { t: "ex", q: "Explain why a wilting plant recovers after watering.", steps: ["The soil water is more dilute than the cell sap, so water enters root cells by osmosis.", "The cells become turgid, pushing against the cell walls and holding the stem and leaves up."], a: "Osmosis makes the cells turgid, which restores support." },
        { t: "h", x: "Cell division" },
        { t: "compare", left: { title: "Mitosis", items: ["Produces 2 identical daughter cells.", "Chromosome number stays the same (diploid).", "Used for growth, repair and asexual reproduction.", "Occurs in body (somatic) cells."] }, right: { title: "Meiosis", items: ["Produces 4 genetically different cells.", "Chromosome number is halved (haploid).", "Used to make gametes (eggs, sperm, spores).", "Occurs in reproductive organs."] } },
        { t: "kp", title: "Key points: division", items: [
          "Mitosis stages: prophase, metaphase, anaphase, telophase (PMAT).",
          "Humans have 46 chromosomes (diploid, 2n); gametes have 23 (haploid, n).",
          "Fertilisation restores the diploid number: n + n = 2n.",
          "Crossing over in meiosis shuffles genes and causes variation."
        ] },
        { t: "mnem", x: "PMAT = Please Make A Tea: Prophase, Metaphase, Anaphase, Telophase." },
        { t: "trap", x: "Osmosis is a special case of diffusion for water only, and it needs a semi-permeable membrane. Do not say water moves \"from low to high concentration\" without saying of what: it moves from low solute concentration to high solute concentration." },
        { t: "jamb", x: "Expect questions on organelle function, plant versus animal cell, osmosis in potatoes and plant cells, active transport in root hairs, and mitosis versus meiosis." },
        { t: "recap", items: ["Plant cells have a wall, chloroplasts and a large vacuole.", "Diffusion and osmosis are passive; active transport needs energy.", "Mitosis: 2 identical cells; meiosis: 4 haploid cells.", "Plasmolysis happens in strong solutions."] },
        { t: "mcq", items: [
          { q: "The organelle that releases energy during respiration is the", o: ["nucleus", "ribosome", "mitochondrion", "vacuole"], a: 2, why: "Mitochondria are the sites of aerobic respiration." },
          { q: "Root hairs absorb mineral ions against a concentration gradient by", o: ["diffusion", "osmosis", "active transport", "transpiration"], a: 2, why: "Movement from low to high concentration needs energy: active transport." },
          { q: "Meiosis in a human cell with 46 chromosomes produces cells with", o: ["46 chromosomes", "23 chromosomes", "92 chromosomes", "12 chromosomes"], a: 1, why: "Meiosis halves the chromosome number." },
          { q: "A plant cell placed in a strong salt solution will", o: ["become turgid", "burst", "become plasmolysed", "stay the same"], a: 2, why: "Water leaves by osmosis, so the membrane pulls away from the wall." }
        ] }
      ]
    },
    {
      id: "nutrition-enzymes",
      title: "Nutrition, Enzymes and Photosynthesis",
      goal: "After this chapter you can list food classes and tests, explain how enzymes work and write the equation and factors of photosynthesis.",
      blocks: [
        { t: "p", x: "Living things need food for energy, growth and repair. Green plants make their own food by photosynthesis; animals feed on ready-made organic matter. Enzymes make these chemical changes fast enough to sustain life." },
        { t: "table", head: ["Food class", "Test", "Positive result", "Main use"], rows: [
          ["Starch", "Iodine solution", "Blue-black", "Energy store"],
          ["Reducing sugar (glucose)", "Benedict's solution, heat", "Blue to brick-red precipitate", "Quick energy"],
          ["Protein", "Biuret test (NaOH + CuSO₄)", "Purple/violet", "Growth and repair"],
          ["Fat/oil", "Ethanol emulsion test, or brown-paper test", "Milky white emulsion; translucent spot", "Energy store, insulation"],
          ["Vitamin C", "DCPIP", "Blue dye turns colourless", "Prevents scurvy"]
        ], cap: "Food tests" },
        { t: "kp", title: "Key points: balanced diet and deficiency", items: [
          "A balanced diet has carbohydrates, proteins, fats, vitamins, minerals, water and fibre in the right proportions.",
          "Kwashiorkor: protein deficiency (swollen belly, thin limbs). Marasmus: lack of all nutrients (wasting).",
          "Scurvy: lack of vitamin C. Rickets: lack of vitamin D or calcium. Night blindness: lack of vitamin A. Anaemia: lack of iron.",
          "Goitre: lack of iodine. Beriberi: lack of vitamin B₁."
        ] },
        { t: "h", x: "Enzymes" },
        { t: "def", term: "Enzyme", x: "A biological catalyst, made of protein, that speeds up a chemical reaction without being used up. Each enzyme acts on a specific substrate (lock-and-key)." },
        { t: "fig", svg: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lock and key: substrate fits the active site of an enzyme, forms a complex and releases products"><rect x="14" y="10" width="612" height="220" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><path d="M50 90 H150 V120 Q100 150 50 120 Z" fill="#86EFAC" stroke="#065F46" stroke-width="3"/><text x="100" y="80" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#065F46">enzyme</text><rect x="75" y="40" width="50" height="40" rx="6" fill="#FDE68A" stroke="#B45309" stroke-width="3"/><text x="100" y="64" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="#2b2118">substrate</text><line x1="170" y1="100" x2="214" y2="100" stroke="#2b2118" stroke-width="3"/><polygon points="224,100 208,92 208,108" fill="#2b2118"/><path d="M240 90 H340 V120 Q290 150 240 120 Z" fill="#86EFAC" stroke="#065F46" stroke-width="3"/><rect x="265" y="94" width="50" height="30" rx="6" fill="#FDE68A" stroke="#B45309" stroke-width="3"/><text x="290" y="82" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#2b2118">enzyme-substrate complex</text><line x1="360" y1="100" x2="404" y2="100" stroke="#2b2118" stroke-width="3"/><polygon points="414,100 398,92 398,108" fill="#2b2118"/><path d="M430 90 H530 V120 Q480 150 430 120 Z" fill="#86EFAC" stroke="#065F46" stroke-width="3"/><rect x="540" y="60" width="26" height="26" rx="5" fill="#FCA5A5" stroke="#9A3412" stroke-width="2"/><rect x="574" y="86" width="26" height="26" rx="5" fill="#FCA5A5" stroke="#9A3412" stroke-width="2"/><text x="520" y="60" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#9A3412">products</text><text x="320" y="200" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">The enzyme is unchanged and ready to work again.</text></svg>`, cap: "Only the substrate with the right shape fits the active site, which is why enzymes are specific." },
        { t: "kp", title: "Key points: enzyme behaviour", items: [
          "Enzymes work best at an optimum temperature (about 37 °C in humans) and pH.",
          "Cold slows enzymes (they are inactive but not destroyed); high heat denatures them permanently.",
          "Amylase breaks starch to maltose (mouth, pancreas); pepsin acts on protein in an acid stomach; lipase breaks fat to fatty acids and glycerol.",
          "Catalase breaks down hydrogen peroxide into water and oxygen."
        ] },
        { t: "h", x: "Photosynthesis" },
        { t: "formula", label: "Photosynthesis", f: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", note: "Needs light energy absorbed by chlorophyll. Carbon dioxide enters through the stomata, water through the roots, glucose is stored as starch, and oxygen is released." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leaf diagram showing sunlight, carbon dioxide and water entering and glucose and oxygen produced"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><path d="M210 210 C170 140 230 60 380 60 C400 120 340 200 210 210 Z" fill="#4ADE80" stroke="#065F46" stroke-width="4"/><path d="M210 210 L360 80" stroke="#065F46" stroke-width="3"/><g stroke="#F59E0B" stroke-width="4"><line x1="80" y1="40" x2="150" y2="85"/><line x1="60" y1="80" x2="140" y2="110"/><line x1="100" y1="20" x2="165" y2="70"/></g><circle cx="52" cy="30" r="22" fill="#FDE047" stroke="#F59E0B" stroke-width="3"/><text x="90" y="140" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#B45309">light</text><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="440" y="70" fill="#1D4ED8">CO₂ in (stomata)</text><text x="440" y="140" fill="#2FA36B">O₂ out</text><text x="440" y="190" fill="#B45309">glucose made, stored as starch</text><text x="150" y="250" fill="#1D4ED8">water up from the roots</text></g><line x1="436" y1="66" x2="370" y2="90" stroke="#1D4ED8" stroke-width="3"/><line x1="370" y1="130" x2="436" y2="136" stroke="#2FA36B" stroke-width="3"/></svg>`, cap: "Light, chlorophyll, carbon dioxide and water are all needed; glucose and oxygen come out." },
        { t: "kp", title: "Key points: photosynthesis", items: [
          "Limiting factors: light intensity, carbon dioxide concentration and temperature; the one in shortest supply limits the rate.",
          "Proof of light: a destarched leaf partly covered with foil gives no blue-black colour with iodine under the foil.",
          "Proof of chlorophyll: the white parts of a variegated leaf do not turn blue-black.",
          "Light reactions occur in the grana and the sugar-making stage in the stroma of the chloroplast.",
          "Respiration is the reverse in effect: glucose + oxygen → carbon dioxide + water + energy."
        ] },
        { t: "ex", q: "A student tests a leaf with iodine after light. Part under black paper stays brown and the exposed part turns blue-black. What does this prove?", steps: ["Blue-black means starch is present, so photosynthesis happened.", "The covered part had no light and made no starch."], a: "Light is necessary for photosynthesis (starch is produced only where light reached the leaf)." },
        { t: "trap", x: "Low temperature does not destroy enzymes; it only slows them. High temperature denatures them permanently. Questions often hide this difference." },
        { t: "jamb", x: "Favourite items: tests for food classes, deficiency diseases, effect of temperature and pH on enzymes, the photosynthesis equation and which gas is released, and leaf experiments with iodine." },
        { t: "recap", items: ["Starch + iodine gives blue-black; glucose + Benedict's gives brick-red.", "Enzymes are specific protein catalysts, denatured by heat.", "6CO₂ + 6H₂O gives glucose + 6O₂ in light.", "Limiting factors: light, CO₂ and temperature."] },
        { t: "mcq", items: [
          { q: "Which reagent turns blue-black in the presence of starch?", o: ["Benedict's solution", "Iodine solution", "Biuret reagent", "DCPIP"], a: 1, why: "Iodine is the starch test." },
          { q: "Lack of protein in the diet of children causes", o: ["scurvy", "rickets", "kwashiorkor", "goitre"], a: 2, why: "Kwashiorkor results from protein deficiency." },
          { q: "At very high temperatures an enzyme is", o: ["activated", "denatured", "made faster", "digested"], a: 1, why: "The protein changes shape permanently." },
          { q: "The gas released during photosynthesis is", o: ["carbon dioxide", "nitrogen", "oxygen", "hydrogen"], a: 2, why: "Water is split and oxygen is released." }
        ] }
      ]
    },
    {
      id: "genetics",
      title: "Genetics and Inheritance",
      goal: "After this chapter you can use Mendel's laws, Punnett squares and sex determination to solve inheritance questions.",
      blocks: [
        { t: "p", x: "Genetics explains why children resemble their parents yet differ from them. JAMB expects you to know the vocabulary, solve monohybrid crosses and understand sex-linked traits and blood groups." },
        { t: "table", head: ["Term", "Meaning"], rows: [
          ["Gene", "A section of DNA that codes for a characteristic"],
          ["Allele", "An alternative form of a gene (e.g. tall T or short t)"],
          ["Dominant", "Allele that shows its effect even with one copy (capital letter)"],
          ["Recessive", "Allele that shows only when two copies are present (lower-case letter)"],
          ["Homozygous", "Two identical alleles (TT or tt)"],
          ["Heterozygous", "Two different alleles (Tt)"],
          ["Genotype", "The alleles an organism has"],
          ["Phenotype", "The visible characteristic"]
        ], cap: "Genetics vocabulary" },
        { t: "p", x: "Mendel's first law (segregation) says the two alleles for a trait separate when gametes form, so each gamete carries only one. His second law (independent assortment) says genes for different traits are inherited independently." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Punnett square for Tt crossed with Tt giving TT, Tt, Tt and tt, a 3 to 1 ratio"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><text x="170" y="40" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" fill="#065F46">Tt  ×  Tt</text><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="140" y="84" font-size="18" font-weight="bold" fill="#1D4ED8">T</text><text x="210" y="84" font-size="18" font-weight="bold" fill="#1D4ED8">t</text><text x="84" y="132" font-size="18" font-weight="bold" fill="#9A3412">T</text><text x="84" y="202" font-size="18" font-weight="bold" fill="#9A3412">t</text><rect x="104" y="96" width="70" height="70" fill="#DCFCE7" stroke="#065F46" stroke-width="2"/><text x="139" y="140" font-size="20" font-weight="bold" fill="#2b2118">TT</text><rect x="174" y="96" width="70" height="70" fill="#DCFCE7" stroke="#065F46" stroke-width="2"/><text x="209" y="140" font-size="20" font-weight="bold" fill="#2b2118">Tt</text><rect x="104" y="166" width="70" height="70" fill="#DCFCE7" stroke="#065F46" stroke-width="2"/><text x="139" y="210" font-size="20" font-weight="bold" fill="#2b2118">Tt</text><rect x="174" y="166" width="70" height="70" fill="#FEE2E2" stroke="#9A3412" stroke-width="2"/><text x="209" y="210" font-size="20" font-weight="bold" fill="#2b2118">tt</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2b2118"><text x="310" y="110" font-weight="bold">Genotype ratio  1 TT : 2 Tt : 1 tt</text><text x="310" y="142" font-weight="bold">Phenotype ratio  3 tall : 1 short</text><text x="310" y="180">Three squares carry T (tall);</text><text x="310" y="202">only tt is short.</text><text x="310" y="236" fill="#8a7a66">Probability of a short plant = 1/4</text></g></svg>`, cap: "A monohybrid cross of two heterozygotes gives the 3:1 ratio Mendel observed." },
        { t: "steps", title: "Solve a monohybrid cross", items: [
          "Choose letters: capital for dominant, lower-case for recessive.",
          "Write the genotypes of the parents.",
          "Write the gametes each parent can make.",
          "Fill the Punnett square.",
          "Read the genotype and phenotype ratios, or the probability asked."
        ] },
        { t: "ex", q: "In pea plants tall (T) is dominant to short (t). A heterozygous tall plant is crossed with a short plant. Find the ratio of offspring.", steps: ["Parents: Tt × tt. Gametes: T, t and t, t.", "Offspring: Tt, Tt, tt, tt."], a: "1 tall (Tt) : 1 short (tt) = 50% tall, 50% short" },
        { t: "ex", q: "Two normal parents have an albino child (albinism is recessive, a). What are the parents' genotypes and the chance of another albino child?", steps: ["The child is aa, so each parent passed on one a.", "Normal parents must therefore be Aa and Aa.", "Aa × Aa gives 1 AA : 2 Aa : 1 aa."], a: "Both parents Aa; chance of an albino child is 1/4" },
        { t: "h", x: "Sex determination and blood groups" },
        { t: "kp", title: "Key points: sex and blood groups", items: [
          "Females are XX and males are XY. The father's sperm decides the sex: X gives a girl, Y gives a boy; the chance of each is 1/2.",
          "Sex-linked recessive traits (haemophilia, colour blindness) are carried on the X chromosome and appear more often in males, who have only one X.",
          "A carrier female (X^{H}X^{h}) usually looks normal but can pass the allele to her sons.",
          "ABO blood groups: alleles I^{A} and I^{B} are codominant and both dominate i. Group O is ii; group AB is I^{A}I^{B}.",
          "Sickle-cell: HbS HbS gives sickle-cell anaemia, HbA HbS gives sickle-cell trait (carrier) with some protection against malaria."
        ] },
        { t: "ex", q: "A carrier woman for haemophilia marries a normal man. What is the chance that a son has haemophilia?", steps: ["Mother X^{H}X^{h}, father X^{H}Y.", "Sons receive Y from the father and one X from the mother: X^{H}Y or X^{h}Y with equal chance."], a: "1/2 of sons (50%)" },
        { t: "ex", q: "A man of blood group A (I^{A}i) marries a woman of group B (I^{B}i). List the possible blood groups of their children.", steps: ["Gametes: I^{A}, i and I^{B}, i.", "Offspring: I^{A}I^{B}, I^{A}i, I^{B}i, ii."], a: "AB, A, B and O" },
        { t: "trap", x: "Dominant does not mean common or stronger. It only means the allele shows when present. Also, a 3:1 ratio is a trend over many offspring; it does not guarantee exactly one short child in every four." },
        { t: "jamb", x: "Regular questions: Punnett squares with 3:1 and 1:1 ratios, genotype versus phenotype, sex determination, haemophilia and colour blindness, ABO blood groups and sickle-cell." },
        { t: "recap", items: ["Dominant allele masks recessive in heterozygotes.", "Tt × Tt gives a 3:1 phenotype ratio.", "Father's gamete decides the child's sex.", "Sex-linked recessive traits show more often in males."] },
        { t: "mcq", items: [
          { q: "The genotype of a heterozygous tall plant is", o: ["TT", "Tt", "tt", "T"], a: 1, why: "Heterozygous means two different alleles." },
          { q: "Tt × Tt gives what fraction of short offspring?", o: ["0", "1/4", "1/2", "3/4"], a: 1, why: "Only tt is short, 1 of 4 squares." },
          { q: "The sex of a child is determined by the", o: ["mother's egg", "father's sperm", "mother's blood group", "environment"], a: 1, why: "Sperm carries X or Y; the egg always carries X." },
          { q: "A person with blood group O has the genotype", o: ["I^{A}I^{A}", "I^{A}i", "I^{B}I^{B}", "ii"], a: 3, why: "Group O is homozygous recessive, ii." }
        ] }
      ]
    }
  ]
};
