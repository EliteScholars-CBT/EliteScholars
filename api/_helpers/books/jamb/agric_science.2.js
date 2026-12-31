export default {
  id: "agric_science",
  subject: "Agric Science",
  title: "Agricultural Science",
  color: "#4D7C0F",
  tint: "#ECFCCB",
  tagline: "From the soil to the market: crops, animals, tools and farm business explained with clear diagrams and worked calculations.",
  chapters: [
    {
      id: "crop-production",
      title: "Crop Production, Pests and Storage",
      goal: "After this chapter you can classify crops, describe the farm operations from land preparation to storage, calculate plant population and germination, and name common pests and diseases with their control.",
      blocks: [
        { t: "table", head: ["Group", "Examples", "Notes"], rows: [
          ["Cereals", "Maize, rice, sorghum, millet", "Grasses grown for grain; mainly carbohydrate."],
          ["Root and tuber crops", "Yam, cassava, cocoyam, sweet potato", "Underground storage organs; mostly carbohydrate."],
          ["Legumes (pulses)", "Cowpea, groundnut, soybean", "Protein-rich; fix nitrogen in root nodules."],
          ["Tree and cash crops", "Cocoa, oil palm, rubber, cotton, coffee, kola", "Grown mainly for sale or export."],
          ["Vegetables", "Tomato, okra, pepper, amaranth, garden egg", "Provide vitamins and minerals."],
          ["Fibre, oil and sugar crops", "Cotton (fibre); oil palm and soybean (oil); sugarcane (sugar)", "Raw materials for industry."]
        ], cap: "Classification of crops" },
        { t: "kp", title: "Propagation", items: [
          "**By seed**: maize, rice, cowpea, groundnut, tomato (raised in a nursery and transplanted).",
          "**Vegetative**: yam setts or minisetts, cassava stem cuttings, sweet potato vines, sugarcane stem cuttings, plantain suckers.",
          "Vegetative parts give plants identical to the parent but may carry disease from it; use healthy planting material.",
          "A **nursery** protects young seedlings of cocoa, oil palm, tomato and pepper before transplanting."
        ] },
        { t: "steps", title: "Order of field operations", items: [
          "Land clearing: remove bush, trees and stumps.",
          "Ploughing and harrowing, then ridging or mounding where needed.",
          "Planting at the right time and spacing; replace missing stands (gap filling or supplying).",
          "Thinning, weeding, fertilizer application and mulching.",
          "Pest and disease control throughout growth.",
          "Harvesting, drying, processing and storage."
        ] },
        { t: "formula", label: "Plant population and germination", f: "Plant population per hectare = 10,000 m squared / (row spacing × plant spacing, in m);  Percentage germination = (seeds germinated / seeds sown) × 100", note: "Use the same units: convert centimetres to metres before dividing." },
        { t: "ex", q: "Maize is planted at 75 cm between rows and 25 cm between plants. Find the plant population per hectare.", steps: ["75 cm = 0.75 m and 25 cm = 0.25 m.", "Area per stand = 0.75 × 0.25 = 0.1875 m squared.", "Population = 10,000 / 0.1875 = 53,333 plants."], a: "About 53,333 plants per hectare" },
        { t: "ex", q: "Out of 200 seeds placed on wet cloth, 170 germinated. Find the percentage germination.", steps: ["170/200 × 100 = 85."], a: "85%" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Complete metamorphosis life cycle of an insect pest: egg, larva, pupa, adult"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><ellipse cx="320" cy="55" rx="85" ry="32" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="320" y="52" font-size="15" font-weight="bold" fill="#4D7C0F">1. EGG</text><text x="320" y="70" font-size="12" fill="#2b2118">laid on leaves</text><ellipse cx="540" cy="150" rx="85" ry="38" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="540" y="144" font-size="15" font-weight="bold" fill="#B45309">2. LARVA</text><text x="540" y="162" font-size="12" fill="#2b2118">caterpillar: eats crop</text><ellipse cx="320" cy="245" rx="85" ry="32" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="320" y="242" font-size="15" font-weight="bold" fill="#4D7C0F">3. PUPA</text><text x="320" y="260" font-size="12" fill="#2b2118">resting stage</text><ellipse cx="100" cy="150" rx="85" ry="38" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="100" y="144" font-size="15" font-weight="bold" fill="#B45309">4. ADULT</text><text x="100" y="162" font-size="12" fill="#2b2118">moth or beetle mates</text></g><g stroke="#2b2118" stroke-width="3" fill="#2b2118"><line x1="395" y1="68" x2="470" y2="115"/><polygon points="480,121 466,121 472,110" stroke="none"/><line x1="500" y1="188" x2="395" y2="232"/><polygon points="386,236 398,226 402,238" stroke="none"/><line x1="245" y1="232" x2="140" y2="188"/><polygon points="132,185 144,184 138,196" stroke="none"/><line x1="130" y1="115" x2="245" y2="68"/><polygon points="254,64 243,60 241,72" stroke="none"/></g></svg>`, cap: "Complete metamorphosis (egg, larva, pupa, adult) as in moths, beetles and flies. In grasshoppers there is no pupa: egg, nymph, adult." },
        { t: "table", head: ["Pest or disease", "Crop", "Cause or carrier", "Control"], rows: [
          ["Stem borer", "Maize, sorghum", "Moth larva tunnels in the stem", "Early planting, clean farm, insecticide"],
          ["Weevil", "Stored grains and cowpea", "Beetle", "Dry well, clean store, fumigate"],
          ["Cassava mosaic", "Cassava", "Virus spread by whitefly", "Resistant varieties, clean cuttings"],
          ["Black pod", "Cocoa", "Fungus in wet weather", "Remove infected pods, fungicide"],
          ["Swollen shoot", "Cocoa", "Virus spread by mealybugs", "Cut out infected trees"],
          ["Maize streak", "Maize", "Virus spread by leafhoppers", "Resistant varieties, early planting"],
          ["Groundnut rosette", "Groundnut", "Virus spread by aphids", "Early planting, control aphids"]
        ], cap: "Some pests and diseases and their control" },
        { t: "kp", title: "Methods of pest control", items: [
          "**Cultural**: crop rotation, early planting, clean weeding, destroying crop residues.",
          "**Biological**: use of natural enemies such as predators and parasites.",
          "**Chemical**: insecticides, fungicides, herbicides, rodenticides; follow label and safety rules.",
          "**Physical or mechanical**: hand picking, traps, scarecrows, burning infected plants.",
          "**Legal**: quarantine laws that stop pests entering a country.",
          "Use of **resistant varieties** is one of the cheapest long-term controls."
        ] },
        { t: "kp", title: "Harvesting and storage", items: [
          "Harvest at maturity: grains when dry, yam when leaves yellow and dry, cocoa when pods ripen.",
          "Dry grains well before storing; moist grain gets mouldy and attracts weevils.",
          "Storage structures: crib, barn, silo, rhombus, yam barn and cellar.",
          "Tubers such as cassava rot quickly, so they are processed (garri, flour) or sold fresh."
        ] },
        { t: "trap", x: "The larva, not the adult moth, usually damages the crop in complete metamorphosis. Also, a **weed** is any unwanted plant, not only wild grass, and a volunteer maize plant in a bean field is a weed. Do not confuse insecticides (kill insects) with herbicides (kill weeds) and fungicides (kill fungi)." },
        { t: "jamb", x: "JAMB likes: the group a crop belongs to, parts used for propagation, plant population calculations, percentage germination, pest-disease pairs (such as cassava mosaic and whitefly), and the stage of insect life cycle that does the damage." },
        { t: "recap", items: ["Cereals, tubers, legumes, tree crops and vegetables are the main groups.", "Population = 10,000 / (row x plant spacing in metres).", "Egg, larva, pupa, adult: the larva eats most.", "Dry grain well and store it in a clean, ventilated structure."] },
        { t: "mcq", items: [
          { q: "Which of these is propagated by stem cuttings?", o: ["Maize", "Cassava", "Cowpea", "Rice"], a: 1, why: "Cassava is planted from stem cuttings." },
          { q: "Plant spacing of 50 cm by 50 cm gives a population per hectare of", o: ["20,000", "40,000", "10,000", "50,000"], a: 1, why: "0.5 × 0.5 = 0.25 m squared; 10,000/0.25 = 40,000." },
          { q: "Cocoa swollen shoot is spread by", o: ["whitefly", "mealybugs", "aphids", "leafhoppers"], a: 1, why: "Mealybugs carry the swollen shoot virus." },
          { q: "In which stage of its life cycle does a moth chiefly damage crops?", o: ["Egg", "Larva", "Pupa", "Adult"], a: 1, why: "The caterpillar feeds heavily on the plant." },
          { q: "The legume among these crops is", o: ["millet", "soybean", "yam", "sugarcane"], a: 1, why: "Soybean belongs to the legume family." }
        ] }
      ]
    },
    {
      id: "farm-tools-machinery",
      title: "Farm Tools, Machinery and Farm Power",
      goal: "After this chapter you can name common farm tools and implements with their uses, label a plough, and calculate work rate.",
      blocks: [
        { t: "table", head: ["Tool", "Use"], rows: [
          ["Hoe", "Weeding, heaping mounds and ridges, planting."],
          ["Cutlass (machete)", "Clearing bush, cutting stems and harvesting."],
          ["Spade and shovel", "Digging holes and moving soil or manure."],
          ["Rake", "Levelling seedbeds and gathering weeds and leaves."],
          ["Garden fork", "Loosening soil and turning compost."],
          ["Trowel", "Transplanting seedlings and digging small holes."],
          ["Wheelbarrow", "Carrying loads such as manure and produce."],
          ["Sickle", "Harvesting grains and cutting grass."],
          ["Watering can", "Watering nurseries and vegetables."],
          ["Pickaxe", "Breaking hard ground and stony soil."]
        ], cap: "Hand tools and their uses" },
        { t: "kp", title: "Machinery and implements", items: [
          "**Tractor**: the main source of mechanical power; pulls ploughs and harrows and drives equipment through the power take-off (PTO).",
          "**Plough**: first tillage; cuts, lifts and turns the soil (mouldboard plough or disc plough).",
          "**Harrow**: second tillage; breaks clods and makes a fine seedbed.",
          "**Ridger**: makes ridges; **planter or seed drill**: places seeds at an even depth and spacing.",
          "**Sprayer**: applies chemicals; **combine harvester**: cuts, threshes and cleans grain in one pass.",
          "**Trailer** carries produce; **cultivator** weeds between rows."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side view of a mouldboard plough with labelled parts: beam, coulter, share, mouldboard, landside, frog and handle"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="30" y="215" width="580" height="60" fill="#A9743A"/><text x="540" y="250" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#FFFFFF">soil</text><g stroke="#2b2118" stroke-width="2"><rect x="90" y="85" width="330" height="14" fill="#4D7C0F"/><line x1="330" y1="99" x2="360" y2="215" stroke-width="14" stroke="#B45309"/><path d="M360 215 L300 222 L355 222 Z" fill="#6B7280"/><path d="M340 150 Q400 150 400 215 L360 215 Z" fill="#ECFCCB"/><rect x="340" y="212" width="75" height="8" fill="#9CA3AF"/><line x1="200" y1="99" x2="228" y2="205" stroke-width="5" stroke="#6B7280"/><line x1="420" y1="92" x2="520" y2="50" stroke-width="8" stroke="#78350F"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118"><circle cx="90" cy="92" r="5" fill="#B45309"/><text x="40" y="76">hitch to tractor</text><text x="200" y="76">BEAM</text><text x="150" y="140">COULTER (cuts</text><text x="150" y="156">the furrow slice)</text><text x="420" y="130">MOULDBOARD (turns</text><text x="420" y="146">the slice over)</text><text x="238" y="196">SHARE (cuts under)</text><text x="350" y="108">FROG</text><text x="430" y="238">LANDSIDE</text><text x="500" y="44">HANDLE</text></g></svg>`, cap: "A simple side view of a mouldboard plough. The share cuts the soil from below, the mouldboard turns it, the coulter cuts it from the side and the landside keeps the plough steady." },
        { t: "kp", title: "Farm power", items: [
          "**Human power**: used for small farms and hand tools; slow and tiring.",
          "**Animal power**: oxen and donkeys pull ploughs and carts, common in the north.",
          "**Mechanical power**: tractors and engines; fast but costly to buy and maintain.",
          "**Renewable sources**: solar for pumps and dryers, wind for water pumping, water for mills."
        ] },
        { t: "compare", left: { title: "Advantages of mechanisation", items: ["Saves time and labour.", "Allows large farms to be worked quickly.", "Work done at the right time.", "Better and even tillage."] }, right: { title: "Problems of mechanisation", items: ["High cost of machines and spare parts.", "Small, scattered farms and stumps.", "Shortage of skilled operators.", "Fuel and repair costs."] } },
        { t: "ex", q: "A plough cuts a width of 0.9 m and moves at 5 km/h. Field efficiency is 80%. How many hectares does it plough per hour, and how long will 9 hectares take?", steps: ["Distance per hour = 5,000 m.", "Area = 0.9 × 5,000 × 0.8 = 3,600 m squared = 0.36 ha per hour.", "Time = 9 / 0.36 = 25 hours."], a: "0.36 ha per hour; 25 hours for 9 ha" },
        { t: "kp", title: "Care and maintenance of tools", items: [
          "Clean tools after use and remove soil.",
          "Sharpen cutting edges; oil or grease moving parts and metal surfaces to prevent rust.",
          "Repair or replace broken handles; paint or oil metal parts.",
          "Store in a dry, covered place; hang tools or keep them in racks.",
          "For tractors: check oil, water, tyre pressure and filters regularly."
        ] },
        { t: "kp", title: "Irrigation methods", items: [
          "**Surface (flood or furrow)**: water flows over the field; cheap but wastes water.",
          "**Sprinkler**: water is sprayed like rain; suits many crops and uneven land.",
          "**Drip**: water drips at the root of each plant; saves water most."
        ] },
        { t: "trap", x: "Ploughing is called primary tillage and harrowing secondary tillage. Students reverse them. Also a hoe is a hand tool but a harrow is an implement pulled by a tractor or animal: do not write them as the same kind of equipment." },
        { t: "jamb", x: "Typical questions: the use of a named tool (rake, trowel, cutlass), an operation done by a machine (threshing by a combine), the order ploughing then harrowing, maintenance of tools and a simple area-per-hour calculation." },
        { t: "recap", items: ["Plough first, harrow second, then plant.", "Cutlass clears, hoe weeds, rake levels, trowel transplants.", "Drip irrigation uses the least water.", "Oil, clean, sharpen and shelter tools."] },
        { t: "mcq", items: [
          { q: "The farm tool used for transplanting seedlings is a", o: ["trowel", "cutlass", "pickaxe", "sickle"], a: 0, why: "A trowel digs small holes for seedlings." },
          { q: "The part of a plough that cuts the soil from below is the", o: ["coulter", "share", "landside", "beam"], a: 1, why: "The share undercuts the furrow slice." },
          { q: "A harrow is used to", o: ["turn the first soil", "break clods into a fine seedbed", "harvest grain", "spray chemicals"], a: 1, why: "Harrowing is secondary tillage." },
          { q: "Which irrigation method wastes the least water?", o: ["Flood", "Furrow", "Drip", "Overflowing"], a: 2, why: "Drip gives water directly at the roots." },
          { q: "Moving parts of farm machines are oiled to", o: ["prevent rust and friction", "make them heavier", "remove soil", "change colour"], a: 0, why: "Lubrication reduces wear and rusting." }
        ] }
      ]
    },
    {
      id: "ecology-forestry",
      title: "Agricultural Ecology, Climate, Forestry and Wildlife",
      goal: "After this chapter you can relate climate and ecological zones to crops, read basic weather instruments, and explain forestry and wildlife conservation.",
      blocks: [
        { t: "def", term: "Ecology", x: "The study of how living things (plants, animals and microbes) relate to each other and to their physical environment. A community together with its environment is an **ecosystem**." },
        { t: "kp", title: "Ecology terms", items: [
          "**Biotic factors**: living things such as crops, pests, weeds and soil organisms.",
          "**Abiotic factors**: non-living things such as rainfall, temperature, light, soil and wind.",
          "**Habitat**: the place where an organism lives; a **food chain** shows who eats whom, for example grass, grasshopper, bird, hawk.",
          "Green plants are **producers**; animals are **consumers**; bacteria and fungi are **decomposers**."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vegetation belts of Nigeria from the coast in the south to the Sahel in the north with typical crops; rainfall decreases northwards"><rect x="14" y="10" width="612" height="300" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><rect x="40" y="30" width="400" height="44" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="2"/><text x="52" y="58" font-size="14" font-weight="bold" fill="#4D7C0F">SAHEL: millet, grazing</text><rect x="40" y="74" width="400" height="44" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="52" y="102" font-size="14" font-weight="bold" fill="#B45309">SUDAN SAVANNA: millet, sorghum, groundnut, cotton</text><rect x="40" y="118" width="400" height="44" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="2"/><text x="52" y="146" font-size="14" font-weight="bold" fill="#4D7C0F">GUINEA SAVANNA: yam, maize, rice, cotton</text><rect x="40" y="162" width="400" height="44" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="52" y="190" font-size="14" font-weight="bold" fill="#B45309">DERIVED SAVANNA: cassava, maize, yam</text><rect x="40" y="206" width="400" height="44" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="2"/><text x="52" y="234" font-size="14" font-weight="bold" fill="#4D7C0F">RAINFOREST: cocoa, oil palm, rubber, yam</text><rect x="40" y="250" width="400" height="44" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="52" y="278" font-size="14" font-weight="bold" fill="#1D4ED8">COASTAL SWAMP AND MANGROVE: fish, rice</text><line x1="520" y1="270" x2="520" y2="44" stroke="#2b2118" stroke-width="3"/><polygon points="520,32 512,48 528,48" fill="#2b2118"/><text x="540" y="150" font-size="13" fill="#2b2118">NORTH</text><text x="540" y="268" font-size="13" fill="#2b2118">SOUTH</text><text x="470" y="62" font-size="11" fill="#2b2118" text-anchor="middle">drier</text><text x="470" y="244" font-size="11" fill="#2b2118" text-anchor="middle">wetter</text></g></svg>`, cap: "Vegetation belts run in bands from the wet south to the dry north. Rainfall and length of the rainy season decrease northwards, so crops change from tree crops to cereals and grazing." },
        { t: "table", head: ["Weather element", "Instrument", "Unit or note"], rows: [
          ["Rainfall", "Rain gauge", "Millimetres"],
          ["Temperature", "Thermometer (maximum and minimum)", "Degrees Celsius; kept in a Stevenson screen"],
          ["Relative humidity", "Hygrometer or wet and dry bulb", "Per cent"],
          ["Wind speed", "Anemometer", "Metres per second or km/h"],
          ["Wind direction", "Wind vane", "Compass direction"],
          ["Atmospheric pressure", "Barometer", "Millibars"],
          ["Sunshine", "Sunshine recorder", "Hours"]
        ], cap: "Weather elements and instruments" },
        { t: "kp", title: "Climate and farming", items: [
          "Nigeria has a **rainy season** and a **dry season**; the dry season includes the harmattan, a dry, dusty, cool wind from the north-east.",
          "Rainfall decides what crops can be grown and when to plant; planting too early before steady rain may fail.",
          "High humidity favours fungal diseases such as black pod; dry weather suits grain drying and harvesting.",
          "Strong winds and heavy rain damage crops and cause erosion; drought causes crop failure."
        ] },
        { t: "h", x: "Forestry" },
        { t: "kp", title: "Importance and conservation of forests", items: [
          "**Uses**: timber, poles, fuelwood, fruits, medicines, chewing sticks, fibres and gums.",
          "**Protection**: control erosion, regulate rainfall and local climate, and shelter wildlife.",
          "**Causes of loss**: logging, farming, bush burning, fuelwood cutting, urban growth.",
          "**Conservation**: afforestation (planting trees where none grew), reforestation (replanting cut forest), forest reserves, controlled felling, laws and the **taungya system**, where farmers grow food crops among young trees.",
          "Common timber trees: iroko, mahogany, obeche, afara, sapele and, from plantations, teak and gmelina."
        ] },
        { t: "h", x: "Wildlife" },
        { t: "p", x: "Wildlife means wild animals and plants. They give meat, tourism income, skins and genetic variety, and keep nature in balance. Threats include hunting, habitat loss and bush burning." },
        { t: "kp", title: "Wildlife conservation", items: [
          "Create **game reserves and national parks**, such as Yankari, Kainji Lake and Old Oyo.",
          "Enforce hunting laws, licences and **closed seasons**.",
          "Protect habitats and breed endangered species.",
          "Educate communities and involve them in conservation."
        ] },
        { t: "trap", x: "Afforestation and reforestation are not the same: afforestation plants trees on land that had no forest, reforestation replants land that was forest. Also, the harmattan is a dry-season wind and brings dry air, not rain." },
        { t: "jamb", x: "JAMB asks which crop belongs to which zone, the instrument for a given weather element, the meaning of the taungya system, and ways of conserving forests and wildlife." },
        { t: "recap", items: ["Rainfall decreases from south to north.", "Rain gauge, anemometer, barometer, hygrometer and thermometer measure weather.", "Forests give timber and protect soil and climate.", "Reserves, closed seasons and education conserve wildlife."] },
        { t: "mcq", items: [
          { q: "The instrument for measuring wind speed is the", o: ["anemometer", "barometer", "rain gauge", "wind vane"], a: 0, why: "An anemometer records wind speed." },
          { q: "Cocoa and oil palm grow best in the", o: ["Sahel", "rainforest zone", "Sudan savanna", "desert"], a: 1, why: "They need high rainfall and humidity." },
          { q: "Planting food crops between young forest trees is the", o: ["taungya system", "mulching system", "ley farming", "sharecropping"], a: 0, why: "Farmers tend trees while growing crops." },
          { q: "Which of these is a national park in Nigeria?", o: ["Kainji Lake", "Eko Atlantic", "Third Mainland", "Lekki Port"], a: 0, why: "Kainji Lake is one of Nigeria's national parks." },
          { q: "Replanting trees in a cut forest is", o: ["afforestation", "reforestation", "deforestation", "taungya"], a: 1, why: "Reforestation restores a forest that was removed." }
        ] }
      ]
    }
  ]
};
