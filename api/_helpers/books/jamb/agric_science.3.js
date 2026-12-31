export default {
  id: "agric_science",
  subject: "Agric Science",
  title: "Agricultural Science",
  color: "#4D7C0F",
  tint: "#ECFCCB",
  tagline: "From the soil to the market: crops, animals, tools and farm business explained with clear diagrams and worked calculations.",
  chapters: [
    {
      id: "livestock-feeding",
      title: "Livestock Production: Cattle, Sheep, Goats, Pigs, Rabbits and Feeding",
      goal: "After this chapter you can name common breeds and products, trace food through a ruminant's stomach, and plan simple feeding.",
      blocks: [
        { t: "compare", left: { title: "Ruminants (cattle, sheep, goats)", items: ["Four-part stomach.", "Chew the cud (bring food back to the mouth).", "Digest grass and fibre with the help of microbes in the rumen.", "Eat mainly roughage."] }, right: { title: "Non-ruminants (pig, poultry, rabbit)", items: ["Single-chambered stomach (poultry also have a crop and gizzard).", "Do not chew the cud.", "Pigs and poultry need more concentrates; rabbits digest fibre in the caecum.", "Rabbits re-eat their soft droppings to gain nutrients."] } },
        { t: "fig", svg: `<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Path of food through a cow: mouth, oesophagus, rumen, reticulum, omasum, abomasum, small intestine, large intestine and anus, with cud returned to the mouth"><rect x="14" y="10" width="612" height="290" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="24" y="70" width="100" height="64" rx="10" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="74" y="97" font-size="14" font-weight="bold" fill="#4D7C0F">MOUTH</text><text x="74" y="116" font-size="11" fill="#2b2118">chews, saliva</text><rect x="142" y="70" width="100" height="64" rx="10" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="192" y="97" font-size="14" font-weight="bold" fill="#4D7C0F">OESOPHAGUS</text><text x="192" y="116" font-size="11" fill="#2b2118">food pipe</text><rect x="260" y="70" width="100" height="64" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="310" y="97" font-size="14" font-weight="bold" fill="#B45309">RUMEN</text><text x="310" y="116" font-size="11" fill="#2b2118">largest; microbes</text><rect x="378" y="70" width="100" height="64" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="428" y="97" font-size="14" font-weight="bold" fill="#B45309">RETICULUM</text><text x="428" y="116" font-size="11" fill="#2b2118">forms the cud</text><rect x="496" y="70" width="100" height="64" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="546" y="97" font-size="14" font-weight="bold" fill="#B45309">OMASUM</text><text x="546" y="116" font-size="11" fill="#2b2118">absorbs water</text><rect x="496" y="200" width="100" height="64" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="546" y="227" font-size="14" font-weight="bold" fill="#B45309">ABOMASUM</text><text x="546" y="246" font-size="11" fill="#2b2118">true stomach</text><rect x="378" y="200" width="100" height="64" rx="10" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="428" y="227" font-size="13" font-weight="bold" fill="#4D7C0F">SMALL</text><text x="428" y="244" font-size="13" font-weight="bold" fill="#4D7C0F">INTESTINE</text><rect x="260" y="200" width="100" height="64" rx="10" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="310" y="227" font-size="13" font-weight="bold" fill="#4D7C0F">LARGE</text><text x="310" y="244" font-size="13" font-weight="bold" fill="#4D7C0F">INTESTINE</text><rect x="142" y="200" width="100" height="64" rx="10" fill="#E5E7EB" stroke="#6B7280" stroke-width="3"/><text x="192" y="227" font-size="14" font-weight="bold" fill="#2b2118">ANUS</text><text x="192" y="246" font-size="11" fill="#2b2118">dung out</text><text x="250" y="30" font-size="13" fill="#2b2118">cud is returned to the mouth for a second chewing</text></g><g stroke="#2b2118" stroke-width="3" fill="#2b2118"><line x1="124" y1="102" x2="134" y2="102"/><polygon points="142,102 132,97 132,107" stroke="none"/><line x1="242" y1="102" x2="252" y2="102"/><polygon points="260,102 250,97 250,107" stroke="none"/><line x1="360" y1="102" x2="370" y2="102"/><polygon points="378,102 368,97 368,107" stroke="none"/><line x1="478" y1="102" x2="488" y2="102"/><polygon points="496,102 486,97 486,107" stroke="none"/><line x1="546" y1="134" x2="546" y2="190"/><polygon points="546,200 541,190 551,190" stroke="none"/><line x1="496" y1="232" x2="486" y2="232"/><polygon points="478,232 488,227 488,237" stroke="none"/><line x1="378" y1="232" x2="368" y2="232"/><polygon points="360,232 370,227 370,237" stroke="none"/><line x1="260" y1="232" x2="250" y2="232"/><polygon points="242,232 252,227 252,237" stroke="none"/><path d="M428 70 L428 44 L74 44 L74 62" fill="none" stroke-dasharray="6 4"/><polygon points="74,70 69,60 79,60" stroke="none"/></g></svg>`, cap: "Food goes first to the rumen and reticulum, comes back as cud for more chewing, then passes through the omasum to the abomasum, which digests like our own stomach." },
        { t: "table", head: ["Animal", "Local breeds", "Exotic breeds", "Main products"], rows: [
          ["Cattle", "White Fulani, Red Bororo, Sokoto Gudali; Muturu and N'Dama (trypanotolerant)", "Friesian (milk), Jersey, Hereford, Brahman", "Beef, milk, hides, manure, draught power"],
          ["Sheep", "Yankasa, Uda, Balami, West African Dwarf", "Merino (wool)", "Mutton, skins, manure"],
          ["Goats", "West African Dwarf, Red Sokoto, Sahel goat", "Saanen, Toggenburg (milk)", "Chevon, milk, skins"],
          ["Pigs", "Local black pig", "Large White, Landrace, Duroc, Hampshire", "Pork, bacon, lard"],
          ["Rabbits", "Local rabbit", "New Zealand White, Chinchilla, Flemish Giant, Californian", "Meat, fur, manure"]
        ], cap: "Breeds and products" },
        { t: "kp", title: "Feeds and feeding", items: [
          "**Nutrients**: carbohydrates and fats (energy), proteins (growth and repair), vitamins and minerals (health), water.",
          "**Roughages**: pasture, hay, silage, straw, crop residues; high in fibre.",
          "**Concentrates**: maize, brans, oilseed cakes and fish meal; high in energy or protein.",
          "**Supplements**: salt licks, bone meal and vitamin premixes.",
          "A **balanced ration** supplies all nutrients in the right amounts for 24 hours.",
          "**Hay** is dried grass; **silage** is green fodder pickled by fermentation in the absence of air."
        ] },
        { t: "table", head: ["System", "Description"], rows: [
          ["Extensive (free range)", "Animals graze freely over large land; cheap but low output, high disease risk."],
          ["Semi-intensive", "Animals are fenced or housed part of the time and fed supplements."],
          ["Intensive (zero grazing)", "Animals are kept in housing and feed is brought to them; high output but high cost."]
        ], cap: "Management systems" },
        { t: "ex", q: "A bullock weighs 400 kg alive. After slaughter its carcass weighs 220 kg. Find the dressing percentage.", steps: ["Dressing % = carcass weight / live weight × 100.", "220/400 × 100 = 55."], a: "55%" },
        { t: "ex", q: "A cow gives 12 litres of milk a day for 300 days. Find the lactation yield.", steps: ["12 × 300 = 3,600."], a: "3,600 litres" },
        { t: "trap", x: "Only the abomasum is the \"true stomach\" in a ruminant. The rumen is the largest part, but it is a fermentation chamber with microbes. Also, goats and sheep are not different in digestion: both are ruminants. Pigs are not ruminants, so they cannot use much fibre." },
        { t: "jamb", x: "Expect: parts of the ruminant stomach, a breed and its use (Friesian for milk, White Fulani for beef and milk), types of feed, difference between hay and silage, the term trypanotolerant, and dressing percentage." },
        { t: "recap", items: ["Ruminants have four stomach parts and chew the cud.", "Friesian is a dairy breed; Muturu and N'Dama resist sleeping sickness.", "Roughage is bulky; concentrate is rich.", "Dressing % = carcass / live weight x 100."] },
        { t: "mcq", items: [
          { q: "The first and largest compartment of a cow's stomach is the", o: ["rumen", "omasum", "abomasum", "reticulum"], a: 0, why: "The rumen holds food for microbial fermentation." },
          { q: "A dairy breed of cattle is the", o: ["Friesian", "Red Bororo", "Muturu", "Hereford"], a: 0, why: "Friesian cows give large quantities of milk." },
          { q: "Which of these is a non-ruminant?", o: ["Sheep", "Goat", "Pig", "Cattle"], a: 2, why: "A pig has a single stomach." },
          { q: "Green fodder preserved by fermentation is", o: ["hay", "silage", "concentrate", "straw"], a: 1, why: "Silage is made in the absence of air." },
          { q: "A bull weighs 500 kg and its carcass is 275 kg. The dressing percentage is", o: ["45%", "55%", "50%", "60%"], a: 1, why: "275/500 × 100 = 55." }
        ] }
      ]
    },
    {
      id: "poultry-fish",
      title: "Poultry and Fish Farming",
      goal: "After this chapter you can describe poultry breeds, housing, feeding and diseases, calculate feed conversion ratio and egg production, and outline fish pond management.",
      blocks: [
        { t: "kp", title: "Types and breeds of poultry", items: [
          "**Layers**: for eggs, such as Leghorn and Rhode Island Red; start laying at about 18 to 22 weeks.",
          "**Broilers**: for meat, quick-growing, ready at about 6 to 8 weeks.",
          "**Dual purpose** breeds give eggs and meat: Rhode Island Red, Plymouth Rock, Sussex.",
          "Other poultry: turkey, duck, guinea fowl and geese; local chickens are hardy but low in output."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three poultry housing systems: deep litter, battery cage and free range"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="30" y="30" width="180" height="160" rx="10" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><rect x="38" y="150" width="164" height="32" fill="#D9C79A"/><circle cx="70" cy="140" r="9" fill="#B45309"/><circle cx="110" cy="142" r="9" fill="#B45309"/><circle cx="150" cy="138" r="9" fill="#B45309"/><circle cx="185" cy="142" r="9" fill="#B45309"/><rect x="50" y="62" width="60" height="30" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="80" y="82" font-size="11" fill="#2b2118">nest</text><rect x="130" y="62" width="60" height="30" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="160" y="82" font-size="11" fill="#2b2118">feeder</text><text x="120" y="212" font-size="14" font-weight="bold" fill="#4D7C0F">DEEP LITTER</text><text x="120" y="230" font-size="12" fill="#2b2118">birds loose on thick litter</text><text x="120" y="246" font-size="12" fill="#2b2118">of shavings or husks</text><rect x="230" y="30" width="180" height="160" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><g fill="none" stroke="#6B7280" stroke-width="2"><rect x="250" y="48" width="140" height="36"/><rect x="250" y="94" width="140" height="36"/><rect x="250" y="140" width="140" height="36"/><line x1="297" y1="48" x2="297" y2="84"/><line x1="343" y1="48" x2="343" y2="84"/><line x1="297" y1="94" x2="297" y2="130"/><line x1="343" y1="94" x2="343" y2="130"/><line x1="297" y1="140" x2="297" y2="176"/><line x1="343" y1="140" x2="343" y2="176"/></g><g fill="#B45309"><circle cx="273" cy="72" r="7"/><circle cx="320" cy="72" r="7"/><circle cx="367" cy="72" r="7"/><circle cx="273" cy="118" r="7"/><circle cx="320" cy="118" r="7"/><circle cx="367" cy="118" r="7"/><circle cx="273" cy="164" r="7"/><circle cx="320" cy="164" r="7"/><circle cx="367" cy="164" r="7"/></g><text x="320" y="212" font-size="14" font-weight="bold" fill="#B45309">BATTERY CAGE</text><text x="320" y="230" font-size="12" fill="#2b2118">birds in tiers of wire cages;</text><text x="320" y="246" font-size="12" fill="#2b2118">eggs roll out, droppings fall</text><rect x="430" y="30" width="180" height="160" rx="10" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3" stroke-dasharray="8 5"/><rect x="450" y="48" width="60" height="44" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="480" y="75" font-size="11" fill="#2b2118">house</text><circle cx="540" cy="110" r="9" fill="#B45309"/><circle cx="500" cy="140" r="9" fill="#B45309"/><circle cx="575" cy="150" r="9" fill="#B45309"/><circle cx="545" cy="75" r="9" fill="#B45309"/><text x="520" y="212" font-size="14" font-weight="bold" fill="#4D7C0F">FREE RANGE</text><text x="520" y="230" font-size="12" fill="#2b2118">birds roam a large fenced run;</text><text x="520" y="246" font-size="12" fill="#2b2118">cheap but more risk and loss</text></g></svg>`, cap: "Three housing systems. Battery cages need the most capital but allow most birds per area; free range needs the most land." },
        { t: "kp", title: "Poultry management", items: [
          "**Brooding**: day-old chicks need heat in the first weeks (about 32 to 35 degrees Celsius at the start, reduced weekly), clean water, feed and a dry, clean litter.",
          "**Feeding**: chick mash, grower mash and layer mash for layers; starter and finisher for broilers.",
          "**Incubation**: chicken eggs hatch in 21 days; duck and turkey eggs in about 28 days.",
          "**Debeaking** and enough space reduce cannibalism and feather pecking.",
          "Remove wet litter, supply clean water, vaccinate on schedule and keep visitors away."
        ] },
        { t: "formula", label: "Poultry performance", f: "Feed conversion ratio (FCR) = Feed eaten / Weight gained;  Hen-day egg production % = Eggs laid / (Number of hens × days) × 100;  Mortality % = Birds died / Birds started × 100", note: "A lower FCR is better because less feed is used per kilogram gained." },
        { t: "ex", q: "A broiler eats 4.2 kg of feed and gains 2.0 kg in weight. Find the FCR.", steps: ["FCR = 4.2/2.0 = 2.1."], a: "FCR = 2.1" },
        { t: "ex", q: "A flock of 500 laying hens produces 400 eggs in one day. Find the hen-day production. If 25 of 1,000 chicks died, find the mortality.", steps: ["Hen-day = 400/500 × 100 = 80%.", "Mortality = 25/1,000 × 100 = 2.5%."], a: "80%; 2.5%" },
        { t: "table", head: ["Disease", "Cause", "Sign", "Control"], rows: [
          ["Newcastle disease", "Virus", "Twisted neck, greenish diarrhoea, gasping, sudden deaths", "Vaccination, biosecurity"],
          ["Gumboro (infectious bursal disease)", "Virus", "Young chicks droop, ruffled feathers, watery diarrhoea", "Vaccination"],
          ["Fowl pox", "Virus", "Scabs on comb and wattles", "Vaccination, mosquito control"],
          ["Coccidiosis", "Protozoa", "Bloody droppings in young birds", "Dry litter, anti-coccidial drugs"],
          ["Fowl typhoid", "Bacteria", "Yellow-green droppings, drooping", "Hygiene, antibiotics"]
        ], cap: "Main poultry diseases" },
        { t: "h", x: "Fish farming" },
        { t: "kp", title: "Fish farming (aquaculture)", items: [
          "Common species: **tilapia** and **catfish (Clarias)**; also carp.",
          "Pond site: a dependable water supply, clay or clay loam soil that holds water, gentle slope, away from flooding.",
          "Parts of a pond: dyke or embankment, inlet, outlet (drain or monk) and screens to stop fish escaping.",
          "Feeding with pellets, kitchen and farm waste; manure grows plankton that tilapia eat.",
          "Harvest by seining, draining or netting; preserve by smoking, drying, salting or freezing.",
          "Problems: poor water quality, predators and disease, high feed cost, theft."
        ] },
        { t: "trap", x: "A lower FCR is better, not worse: FCR 1.8 beats FCR 2.4. Do not confuse hen-day production, which uses the number of hens, with the number of eggs per day. Also vaccination prevents Newcastle disease; antibiotics do not cure a virus." },
        { t: "jamb", x: "JAMB sets items on housing systems (which gives the most birds per area), breeds and uses, incubation periods, feed conversion ratio, a disease with its cause or sign, and the features of a good fish pond site." },
        { t: "recap", items: ["Layers lay eggs; broilers make meat; dual purpose does both.", "Chicken eggs incubate for 21 days.", "FCR = feed eaten / weight gained; lower is better.", "Fish ponds need water, clay soil and a good drain."] },
        { t: "mcq", items: [
          { q: "A poultry breed kept for eggs is the", o: ["Leghorn", "Cornish", "Turkey", "Pekin"], a: 0, why: "Leghorns are noted egg layers." },
          { q: "Chicken eggs hatch after about", o: ["7 days", "14 days", "21 days", "35 days"], a: 2, why: "The normal incubation period is 21 days." },
          { q: "Bloody droppings in young chicks suggest", o: ["coccidiosis", "fowl pox", "Gumboro", "Newcastle disease"], a: 0, why: "Coccidiosis damages the gut and causes bloody droppings." },
          { q: "A bird eats 6 kg of feed and gains 2.5 kg. The FCR is", o: ["2.4", "3.5", "0.42", "8.5"], a: 0, why: "6/2.5 = 2.4." },
          { q: "A good site for a fish pond has", o: ["sandy soil", "clay soil and water supply", "no water", "steep slope"], a: 1, why: "Clay holds the water in the pond." }
        ] }
      ]
    },
    {
      id: "animal-health-breeding",
      title: "Animal Health, Reproduction, Genetics and Breeding",
      goal: "After this chapter you can name diseases and parasites with their control, give gestation periods, solve a monohybrid cross and distinguish breeding methods.",
      blocks: [
        { t: "table", head: ["Disease", "Animal", "Cause", "Control"], rows: [
          ["Foot and mouth", "Cattle, sheep, goats, pigs", "Virus", "Vaccination, quarantine"],
          ["Anthrax", "Cattle, sheep", "Bacteria", "Vaccination, burn or bury carcass"],
          ["Trypanosomiasis (nagana)", "Cattle", "Protozoa carried by tsetse fly", "Kill the fly, trypanocides, trypanotolerant breeds"],
          ["Contagious bovine pleuropneumonia", "Cattle", "Bacteria", "Vaccination"],
          ["Brucellosis", "Cattle, goats", "Bacteria; causes abortion", "Test and cull, vaccination"],
          ["Mastitis", "Dairy cows", "Infection of the udder", "Clean milking, treat early"],
          ["Bloat", "Ruminants", "Gas from wet green legumes", "Avoid wet legumes, give dry feed first"],
          ["Milk fever", "Dairy cows after calving", "Low blood calcium", "Calcium injection and balanced diet"]
        ], cap: "Common livestock diseases" },
        { t: "compare", left: { title: "External parasites", items: ["Ticks, lice, mites, fleas, tsetse flies.", "Live on the skin; suck blood and spread disease.", "Controlled by dipping, spraying and dusting."] }, right: { title: "Internal parasites", items: ["Liver fluke, roundworm, tapeworm, hookworm.", "Live in the gut, liver or lungs; cause poor growth and anaemia.", "Controlled by drenching (deworming), clean pasture and rotation grazing."] } },
        { t: "kp", title: "Disease prevention", items: [
          "**Vaccination** gives the animal immunity before it meets the germ.",
          "**Quarantine** keeps new or sick animals apart for a period.",
          "**Sanitation**: clean houses, water, feeders and disposal of dead animals.",
          "Good feeding, regular veterinary checks and isolation of sick animals.",
          "Signs of illness: dullness, loss of appetite, dull coat, discharge, fever and abnormal dung."
        ] },
        { t: "h", x: "Reproduction" },
        { t: "table", head: ["Animal", "Gestation or incubation", "Heat cycle"], rows: [
          ["Cattle", "About 9 months (280 to 285 days)", "About 21 days"],
          ["Sheep and goats", "About 5 months (about 150 days)", "About 17 to 21 days"],
          ["Pig", "About 114 days (3 months, 3 weeks, 3 days)", "About 21 days"],
          ["Rabbit", "About 1 month (28 to 32 days)", "Induced by mating"],
          ["Chicken (incubation)", "21 days", "-"]
        ], cap: "Reproductive periods" },
        { t: "kp", title: "Reproduction terms", items: [
          "**Oestrus (heat)**: the period a female accepts the male; **gestation** is the pregnancy.",
          "**Artificial insemination (AI)**: semen from a chosen male is placed in the female by a technician; it spreads good genes and avoids moving bulls.",
          "**Castration** removes the testes, making animals quieter and giving better meat; **weaning** is separating young from their mother's milk."
        ] },
        { t: "h", x: "Genetics" },
        { t: "kp", title: "Terms in genetics", items: [
          "**Gene**: a unit of inheritance on a chromosome; **allele**: one form of a gene.",
          "**Dominant** allele shows in the offspring when present; **recessive** shows only when two copies are present.",
          "**Homozygous**: two same alleles (TT or tt); **heterozygous**: two different alleles (Tt).",
          "**Genotype** is the genetic make-up; **phenotype** is the visible character.",
          "**Hybrid vigour (heterosis)**: crossbred offspring perform better than both parents.",
          "**Mutation**: a sudden change in a gene or chromosome."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Punnett square for a cross between two heterozygous tall plants Tt giving TT, Tt, Tt and tt"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="200" y="40" font-size="15" font-weight="bold" fill="#2b2118">Tt  x  Tt  (both tall, heterozygous)</text><text x="190" y="82" font-size="16" font-weight="bold" fill="#B45309">T</text><text x="290" y="82" font-size="16" font-weight="bold" fill="#B45309">t</text><text x="100" y="140" font-size="16" font-weight="bold" fill="#B45309">T</text><text x="100" y="230" font-size="16" font-weight="bold" fill="#B45309">t</text><rect x="140" y="95" width="100" height="85" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="190" y="145" font-size="20" font-weight="bold" fill="#4D7C0F">TT</text><rect x="240" y="95" width="100" height="85" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="290" y="145" font-size="20" font-weight="bold" fill="#4D7C0F">Tt</text><rect x="140" y="180" width="100" height="85" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="190" y="230" font-size="20" font-weight="bold" fill="#4D7C0F">Tt</text><rect x="240" y="180" width="100" height="85" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="290" y="230" font-size="20" font-weight="bold" fill="#B45309">tt</text><text x="500" y="120" font-size="15" fill="#2b2118">Genotype ratio</text><text x="500" y="142" font-size="16" font-weight="bold" fill="#4D7C0F">1 TT : 2 Tt : 1 tt</text><text x="500" y="185" font-size="15" fill="#2b2118">Phenotype ratio</text><text x="500" y="207" font-size="16" font-weight="bold" fill="#B45309">3 tall : 1 short</text></g></svg>`, cap: "Gametes from each parent are written along the top and side. T is dominant over t, so TT and Tt are tall and only tt is short." },
        { t: "ex", q: "A heterozygous tall plant (Tt) is crossed with a short plant (tt). What fraction of the offspring is short?", steps: ["Gametes of Tt: T and t. Gametes of tt: t and t.", "Offspring: Tt, Tt, tt, tt.", "Short (tt) = 2 out of 4."], a: "1/2 (50%) are short" },
        { t: "table", head: ["Breeding method", "Meaning", "Note"], rows: [
          ["Selection", "Choosing the best animals or plants as parents.", "Basis of all improvement."],
          ["Inbreeding", "Mating closely related animals.", "Fixes good traits but may cause weak offspring."],
          ["Outbreeding or outcrossing", "Mating unrelated animals of the same breed.", "Increases variety."],
          ["Crossbreeding", "Mating different breeds.", "May give hybrid vigour."],
          ["Grading up", "Mating local females repeatedly with pure-bred males of an improved breed.", "Raises quality of local stock."]
        ], cap: "Animal breeding methods" },
        { t: "kp", title: "Plant breeding", items: [
          "Aims: higher yield, disease and pest resistance, drought tolerance, early maturity, better quality.",
          "Methods: **selection**, **introduction** of varieties from elsewhere, **hybridisation** (crossing different parents) and **mutation breeding**.",
          "Improved seed is produced by research institutes such as IITA in Ibadan."
        ] },
        { t: "trap", x: "Genotype and phenotype are not the same: a tall plant may be TT or Tt, so its phenotype is tall but its genotype differs. Also, the 3:1 ratio is for phenotypes, whereas 1:2:1 is for genotypes. Vaccines prevent disease; drenching removes worms, and they are not interchangeable." },
        { t: "jamb", x: "Likely items: a disease and its causal organism, a parasite and its control, gestation periods, definition of genetic terms, a simple Punnett square, and which breeding method gives hybrid vigour." },
        { t: "recap", items: ["Vaccinate, quarantine and keep clean to prevent disease.", "Cattle carry for about 9 months; pigs for 114 days.", "Tt x Tt gives 3 dominant : 1 recessive.", "Crossbreeding can give hybrid vigour; inbreeding can fix traits but weakens stock."] },
        { t: "mcq", items: [
          { q: "Sleeping sickness (nagana) in cattle is spread by", o: ["tsetse fly", "tick", "mosquito only", "louse"], a: 0, why: "The tsetse fly carries the trypanosome." },
          { q: "Mating of unrelated animals of different breeds is", o: ["crossbreeding", "inbreeding", "culling", "castration"], a: 0, why: "Crossbreeding combines the traits of two breeds." },
          { q: "The offspring of Tt x Tt include what proportion of tt?", o: ["1/4", "1/2", "3/4", "all"], a: 0, why: "One of the four squares is tt." },
          { q: "Gestation in a sow is about", o: ["114 days", "21 days", "9 months", "5 months"], a: 0, why: "It is about 3 months, 3 weeks and 3 days." },
          { q: "Which controls ticks on cattle?", o: ["Dipping", "Drenching", "Vaccination", "Pasteurisation"], a: 0, why: "Dipping in acaricide kills external parasites." },
          { q: "An organism with genotype Tt is", o: ["homozygous", "heterozygous", "recessive", "mutated"], a: 1, why: "It has two different alleles." }
        ] }
      ]
    },
    {
      id: "agric-economics",
      title: "Agricultural Economics, Marketing and Extension",
      goal: "After this chapter you can keep simple farm accounts, explain marketing, cooperatives, credit, land tenure and extension, and name Nigerian agricultural institutions and programmes.",
      blocks: [
        { t: "kp", title: "Factors of production", items: [
          "**Land**: soil, water and natural resources; its reward is rent.",
          "**Labour**: human work; its reward is wages.",
          "**Capital**: tools, buildings, seeds and money; its reward is interest.",
          "**Management (entrepreneur)**: organises the other three; its reward is profit."
        ] },
        { t: "kp", title: "Farm records and accounts", items: [
          "Records: inventory, production, sales, labour, input and financial records.",
          "**Fixed costs** do not change with output (rent, depreciation); **variable costs** do (seed, feed, fertilizer, wages for casual labour).",
          "Records help to measure profit, plan, get loans and spot losses."
        ] },
        { t: "formula", label: "Farm business formulas", f: "Total revenue = Quantity sold × Price;  Gross margin = Total revenue - Total variable cost;  Net profit = Total revenue - (Fixed + Variable costs)", note: "Straight-line depreciation = (Cost - Scrap value) / Years of life." },
        { t: "ex", q: "A farmer sells 170 bags of maize at ₦5,000 a bag. Variable cost is ₦400,000 and fixed cost ₦150,000. Find revenue, gross margin and net profit.", steps: ["Revenue = 170 × 5,000 = ₦850,000.", "Gross margin = 850,000 - 400,000 = ₦450,000.", "Net profit = 850,000 - 550,000 = ₦300,000."], a: "Revenue ₦850,000; gross margin ₦450,000; net profit ₦300,000" },
        { t: "h", x: "Marketing" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Marketing chain from farmer to assembler to wholesaler to retailer to consumer"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="20" y="60" width="100" height="70" rx="10" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="70" y="90" font-size="14" font-weight="bold" fill="#4D7C0F">FARMER</text><text x="70" y="110" font-size="11" fill="#2b2118">produces</text><rect x="140" y="60" width="100" height="70" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="190" y="90" font-size="14" font-weight="bold" fill="#B45309">ASSEMBLER</text><text x="190" y="110" font-size="11" fill="#2b2118">buys, collects</text><rect x="260" y="60" width="100" height="70" rx="10" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="310" y="90" font-size="14" font-weight="bold" fill="#4D7C0F">WHOLESALER</text><text x="310" y="110" font-size="11" fill="#2b2118">stores, sells bulk</text><rect x="380" y="60" width="100" height="70" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="430" y="90" font-size="14" font-weight="bold" fill="#B45309">RETAILER</text><text x="430" y="110" font-size="11" fill="#2b2118">sells in small lots</text><rect x="500" y="60" width="100" height="70" rx="10" fill="#E5E7EB" stroke="#6B7280" stroke-width="3"/><text x="550" y="90" font-size="14" font-weight="bold" fill="#2b2118">CONSUMER</text><text x="550" y="110" font-size="11" fill="#2b2118">pays the final price</text><text x="320" y="175" font-size="13" fill="#2b2118">Goods move to the right; money moves back to the left.</text><text x="320" y="200" font-size="13" fill="#2b2118">Transport, storage, processing and profit raise the price at each step.</text></g><g stroke="#2b2118" stroke-width="3" fill="#2b2118"><line x1="120" y1="95" x2="132" y2="95"/><polygon points="140,95 130,90 130,100" stroke="none"/><line x1="240" y1="95" x2="252" y2="95"/><polygon points="260,95 250,90 250,100" stroke="none"/><line x1="360" y1="95" x2="372" y2="95"/><polygon points="380,95 370,90 370,100" stroke="none"/><line x1="480" y1="95" x2="492" y2="95"/><polygon points="500,95 490,90 490,100" stroke="none"/></g></svg>`, cap: "A typical marketing chain. Cooperatives and direct sales shorten it so farmers keep a larger share of the price." },
        { t: "kp", title: "Marketing functions and problems", items: [
          "Functions: assembling, grading, packaging, processing, storage, transport, financing and retailing.",
          "Farm produce is **perishable and seasonal**; prices fall at harvest and rise in the lean season.",
          "Problems: poor roads, weak storage, price swings, many middlemen, little market information.",
          "Marketing boards that once bought export crops were scrapped in the 1980s, so produce is now sold in an open market."
        ] },
        { t: "h", x: "Cooperatives and credit" },
        { t: "compare", left: { title: "Agricultural cooperatives", items: ["Voluntary group formed to help members.", "Types: producer, marketing, credit (thrift) and consumer societies.", "One member, one vote.", "Benefits: bulk buying, better prices, loans, shared machines."] }, right: { title: "Sources of farm credit", items: ["Informal: relatives, friends, local money lenders, thrift and rotating savings groups.", "Formal: commercial banks, Bank of Agriculture, cooperatives.", "Government schemes such as the Agricultural Credit Guarantee Scheme (1977).", "Problems: collateral, high interest, delays."] } },
        { t: "h", x: "Land tenure and reform" },
        { t: "table", head: ["Tenure", "Meaning"], rows: [
          ["Inheritance", "Land passes from parents to children; leads to fragmentation."],
          ["Communal ownership", "Land belongs to the community or family; heads allocate it."],
          ["Purchase", "Buying land outright."],
          ["Lease or tenancy", "Using land for a period for rent; sharecropping gives the owner part of the crop."],
          ["Gift", "Land given freely, for example to a relative."]
        ], cap: "Systems of land tenure" },
        { t: "p", x: "The **Land Use Act of 1978** vested land in each state in the Governor, to be held in trust for the people. Its aim was easier access to land for development and farming. **Land reform** aims to give farmers secure rights, reduce fragmentation and make land use more productive." },
        { t: "h", x: "Extension and institutions" },
        { t: "kp", title: "Agricultural extension", items: [
          "Extension agents teach farmers new methods and carry their problems back to researchers.",
          "**Individual methods**: farm and home visits. **Group methods**: demonstrations, field days, meetings. **Mass methods**: radio, television, posters, leaflets.",
          "Agricultural Development Programmes (ADPs) provide extension, inputs and training in the states."
        ] },
        { t: "table", head: ["Programme or institution", "Note"], rows: [
          ["Operation Feed the Nation (1976)", "Campaign to raise food production."],
          ["Green Revolution (1980)", "Programme to boost food crop output."],
          ["River Basin Development Authorities (1976)", "Irrigation and water for farming."],
          ["IITA, Ibadan", "International research on tropical crops."],
          ["CRIN (cocoa), NIFOR (oil palm), NRCRI (root crops)", "Research institutes in Nigeria."],
          ["NVRI, Vom", "Veterinary research and vaccines."],
          ["FAO", "Food and Agriculture Organization of the United Nations."]
        ], cap: "Some agricultural programmes and institutions" },
        { t: "trap", x: "Gross margin is not net profit: gross margin ignores fixed costs. Also, a cooperative is owned by members, not by an outside owner; and sharecropping means a tenant gives part of the harvest, not part of the land. Check dates carefully if you quote them." },
        { t: "jamb", x: "Typical questions: factors of production and their rewards, fixed against variable costs, profit calculations, functions of cooperatives, sources of credit, systems of land tenure, extension methods and the purpose of named research institutes." },
        { t: "recap", items: ["Land, labour, capital and management produce farm goods.", "Net profit = revenue - all costs; gross margin = revenue - variable cost.", "Cooperatives help members buy, sell and borrow together.", "Extension links research to the farmer."] },
        { t: "mcq", items: [
          { q: "The reward for land as a factor of production is", o: ["wages", "interest", "rent", "profit"], a: 2, why: "Land earns rent." },
          { q: "Which of these is a fixed cost?", o: ["Seed", "Feed", "Rent of land", "Fertilizer"], a: 2, why: "Rent stays the same whatever the output." },
          { q: "A farm has revenue ₦300,000, variable cost ₦120,000 and fixed cost ₦60,000. Net profit is", o: ["₦120,000", "₦180,000", "₦240,000", "₦60,000"], a: 0, why: "300,000 - 180,000 = 120,000." },
          { q: "A demonstration plot is an example of which extension method?", o: ["Mass method", "Group method", "Letter only", "Radio"], a: 1, why: "A demonstration teaches a group of farmers." },
          { q: "The Land Use Act of 1978 placed land in each state under the", o: ["Governor", "chief priest", "tenant", "farmer union"], a: 0, why: "The Governor holds it in trust for the people." }
        ] }
      ]
    }
  ]
};
