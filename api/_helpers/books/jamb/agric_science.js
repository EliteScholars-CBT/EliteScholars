export default {
  id: "agric_science",
  subject: "Agric Science",
  title: "Agricultural Science",
  color: "#4D7C0F",
  tint: "#ECFCCB",
  tagline: "From the soil to the market: crops, animals, tools and farm business explained with clear diagrams and worked calculations.",
  chapters: [
    {
      id: "agric-systems",
      title: "Agriculture in Nigeria and Farming Systems",
      goal: "After this chapter you can define agriculture, state its importance and problems in Nigeria, and distinguish the main farming systems.",
      blocks: [
        { t: "def", term: "Agriculture", x: "The science and art of growing crops and rearing animals (together with fishing and forestry) to provide food, raw materials and income. It is both a way of life and a business." },
        { t: "kp", title: "Branches of agriculture", items: [
          "**Crop production** (agronomy) and **animal production** (animal husbandry).",
          "**Fisheries** (catching and rearing fish) and **forestry** (managing trees and forest products).",
          "**Agricultural economics** (farm business, marketing, credit) and **agricultural extension** (taking new methods to farmers).",
          "**Agricultural engineering** (tools, machines, irrigation, storage) and **soil science**."
        ] },
        { t: "table", head: ["Importance of agriculture", "Explanation"], rows: [
          ["Food supply", "Provides staple foods and protein for the population."],
          ["Raw materials", "Cotton, cocoa, rubber and oil palm feed textile, food and other industries."],
          ["Employment", "A large share of Nigerians earn their living on farms or in farm-related trades."],
          ["Foreign exchange", "Export crops such as cocoa and rubber earn money from other countries."],
          ["Market for industry", "Farmers buy tools, fertilizers, drugs and feed made by industries."],
          ["Government revenue", "Taxes and export duties on produce, and development of rural areas."]
        ], cap: "Why agriculture matters to the nation" },
        { t: "kp", title: "Problems of agriculture in Nigeria", items: [
          "**Land tenure**: inheritance divides land into small, scattered plots that are hard to mechanise.",
          "**Shortage of capital**: banks lend slowly to farmers and most farmers are small-scale.",
          "**Poor storage, processing and transport**: bad roads and weak storage cause heavy post-harvest losses.",
          "**Pests, diseases and weather**: dependence on rainfall and poor disease control reduce yields.",
          "**Low technology**: use of hoes and cutlasses and poor access to improved seeds and breeds.",
          "**Ageing farmers**: many young people leave rural areas for towns."
        ] },
        { t: "h", x: "Farming systems and practices" },
        { t: "table", head: ["System", "Meaning", "Main feature"], rows: [
          ["Shifting cultivation", "Farmer clears land, farms it, then moves to new land.", "Needs plenty of land; low population."],
          ["Bush fallowing", "Same land is farmed for some years, then rested to regain fertility.", "Fallow period restores soil."],
          ["Crop rotation", "Different crops are grown on the same plot in a planned order.", "Controls pests and balances nutrients."],
          ["Mixed cropping", "Two or more crops on the same plot in one season.", "Spreads risk; when planted in rows it is intercropping."],
          ["Mixed farming", "Crops and livestock kept on the same farm.", "Manure for crops; crop residues for animals."],
          ["Monoculture", "Only one crop (or one animal type) on the farm.", "Easy to manage but high risk of pest outbreak."],
          ["Plantation farming", "Large estate of one tree crop under one management.", "Oil palm, rubber, cocoa estates."]
        ], cap: "Common farming systems" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-year crop rotation: yam, maize, cowpea, then cassava, repeating"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="50" y="40" width="210" height="80" rx="12" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="155" y="68" font-size="15" font-weight="bold" fill="#4D7C0F">YEAR 1: Yam</text><text x="155" y="92" font-size="13" fill="#2b2118">Root crop, uses much food</text><rect x="380" y="40" width="210" height="80" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="485" y="68" font-size="15" font-weight="bold" fill="#B45309">YEAR 2: Maize</text><text x="485" y="92" font-size="13" fill="#2b2118">Cereal, shallow roots</text><rect x="380" y="180" width="210" height="80" rx="12" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="485" y="208" font-size="15" font-weight="bold" fill="#4D7C0F">YEAR 3: Cowpea</text><text x="485" y="232" font-size="13" fill="#2b2118">Legume, adds nitrogen</text><rect x="50" y="180" width="210" height="80" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="155" y="208" font-size="15" font-weight="bold" fill="#B45309">YEAR 4: Cassava</text><text x="155" y="232" font-size="13" fill="#2b2118">Or a short fallow</text><text x="320" y="155" font-size="13" fill="#2b2118">then back to Year 1</text></g><g stroke="#2b2118" stroke-width="3" fill="#2b2118"><line x1="262" y1="80" x2="368" y2="80"/><polygon points="378,80 366,74 366,86" stroke="none"/><line x1="485" y1="122" x2="485" y2="168"/><polygon points="485,178 479,166 491,166" stroke="none"/><line x1="378" y1="220" x2="272" y2="220"/><polygon points="262,220 274,214 274,226" stroke="none"/><line x1="155" y1="178" x2="155" y2="132"/><polygon points="155,122 149,134 161,134" stroke="none"/></g></svg>`, cap: "A four-course crop rotation. A deep-rooted crop, a shallow-rooted crop and a legume follow each other so the plot is never drained in one way." },
        { t: "kp", title: "Why rotate crops?", items: [
          "Breaks the life cycle of pests and diseases that attack one crop.",
          "Legumes add nitrogen to the soil through root nodules.",
          "Deep-rooted and shallow-rooted crops use different soil layers.",
          "Helps weed control and reduces erosion when a cover crop is included.",
          "Keeps soil structure and organic matter in good condition."
        ] },
        { t: "ex", q: "A rectangular farm is 120 m long and 80 m wide. Find its area in hectares (1 hectare = 10,000 m squared).", steps: ["Area = 120 × 80 = 9,600 m squared.", "Hectares = 9,600 / 10,000 = 0.96."], a: "0.96 hectare" },
        { t: "trap", x: "Mixed cropping is not mixed farming. Mixed cropping is two or more crops on the same land at the same time; mixed farming is crops AND livestock on one farm. Also, bush fallowing keeps coming back to the same land after a rest, but shifting cultivation moves on to new land." },
        { t: "jamb", x: "JAMB asks for the definition of each system, the advantage of crop rotation, which system suits low population, which crops are legumes, and the importance and problems of agriculture. Questions often start: \"Which of the following is an advantage of...\"" },
        { t: "recap", items: ["Agriculture covers crops, animals, fish and forestry.", "It gives food, raw materials, jobs, foreign exchange and a market for industry.", "Bush fallowing rests the land; crop rotation changes crops on it.", "Mixed farming = crops + livestock; mixed cropping = several crops together."] },
        { t: "mcq", items: [
          { q: "A system in which farmers abandon land after some years and move to new land is", o: ["shifting cultivation", "crop rotation", "mixed farming", "monoculture"], a: 0, why: "Shifting cultivation moves the farm to fresh land when yields drop." },
          { q: "Which of these is a legume that can be included in a rotation to add nitrogen?", o: ["Maize", "Cowpea", "Yam", "Cassava"], a: 1, why: "Cowpea has root nodules with bacteria that fix nitrogen." },
          { q: "Growing crops and keeping livestock on the same farm is", o: ["monoculture", "mixed farming", "mixed cropping", "plantation farming"], a: 1, why: "That is the meaning of mixed farming." },
          { q: "Which of these is NOT a problem of agriculture in Nigeria?", o: ["Poor storage facilities", "Land fragmentation", "Use of improved seeds by all farmers", "Shortage of capital"], a: 2, why: "Many farmers lack improved seeds; so universal use is not a problem." },
          { q: "A farm 200 m by 100 m has an area of", o: ["2 hectares", "20 hectares", "0.2 hectare", "200 hectares"], a: 0, why: "200 × 100 = 20,000 m squared = 2 ha." }
        ] }
      ]
    },
    {
      id: "soil-formation",
      title: "Soil Formation, Profile and Properties",
      goal: "After this chapter you can explain how soil forms, label a soil profile and compare sand, silt, clay and loam.",
      blocks: [
        { t: "def", term: "Soil", x: "The loose upper layer of the earth made of weathered rock particles, organic matter (humus), water, air and living organisms. It supports plant growth." },
        { t: "h", x: "How soil forms" },
        { t: "p", x: "Soil forms when **parent rock** is broken down by weathering and mixed with decaying plant and animal matter. The process is slow and takes a very long time." },
        { t: "compare", left: { title: "Physical weathering", items: ["Rock breaks into smaller pieces with no change in chemistry.", "Caused by heating and cooling, running water, wind and ice.", "Roots growing in cracks also split rocks."] }, right: { title: "Chemical weathering", items: ["Minerals in the rock change into new substances.", "Includes solution, hydrolysis, oxidation and carbonation.", "Rainwater with dissolved carbon dioxide dissolves limestone."] } },
        { t: "kp", title: "Factors of soil formation", items: [
          "**Parent material**: gives the mineral content and texture.",
          "**Climate**: rainfall and temperature control the speed of weathering and leaching.",
          "**Topography**: steep land loses soil; low land collects water and soil.",
          "**Living organisms**: plants, earthworms and microbes add humus and mix the soil.",
          "**Time**: older soils are deeper and more developed."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soil profile showing topsoil, subsoil, weathered parent rock and bedrock"><rect x="14" y="10" width="612" height="300" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><rect x="40" y="30" width="240" height="70" fill="#5B3A1A"/><text x="160" y="72" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">A: TOPSOIL</text><rect x="40" y="100" width="240" height="70" fill="#A9743A"/><text x="160" y="142" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">B: SUBSOIL</text><rect x="40" y="170" width="240" height="60" fill="#D9C79A"/><text x="160" y="206" font-size="16" font-weight="bold" fill="#2b2118" text-anchor="middle">C: WEATHERED ROCK</text><rect x="40" y="230" width="240" height="60" fill="#9CA3AF"/><text x="160" y="266" font-size="16" font-weight="bold" fill="#2b2118" text-anchor="middle">R: BEDROCK</text><g font-size="14" fill="#2b2118"><text x="300" y="58">Dark, rich in humus and roots,</text><text x="300" y="76">most microbes; most fertile layer.</text><text x="300" y="128">Lighter; clay and minerals washed</text><text x="300" y="146">down from the topsoil; few roots.</text><text x="300" y="198">Broken parent rock; little humus.</text><text x="300" y="258">Solid unweathered rock below.</text></g></g><line x1="296" y1="36" x2="296" y2="164" stroke="#4D7C0F" stroke-width="3"/></svg>`, cap: "A soil profile is the vertical section from the surface down to bedrock. Each layer is called a horizon." },
        { t: "h", x: "Soil texture and classes" },
        { t: "table", head: ["Soil", "Particle size", "Water drainage", "Nutrient holding", "Workability"], rows: [
          ["Sand", "Largest (0.02 - 2 mm)", "Fast, drought-prone", "Poor", "Easy (light soil)"],
          ["Silt", "Medium (0.002 - 0.02 mm)", "Moderate", "Moderate", "Moderate"],
          ["Clay", "Smallest (below 0.002 mm)", "Slow, waterlogs", "Very good", "Hard (heavy soil)"],
          ["Loam", "Mixture of all three", "Good", "Good", "Easy; best for most crops"]
        ], cap: "Soil texture is the proportion of sand, silt and clay" },
        { t: "kp", title: "Other soil properties", items: [
          "**Structure**: how particles join into crumbs; a crumb structure is best for roots and air.",
          "**Porosity**: space between particles that holds air and water.",
          "**Capillarity**: upward movement of water through narrow pores; strongest in clay and silt, least in sand.",
          "**Water holding capacity** is high in clay and humus, low in sand.",
          "**Soil air** is needed by roots and microbes; waterlogging removes it.",
          "**Soil organisms** such as earthworms, bacteria and fungi break down organic matter."
        ] },
        { t: "ex", q: "A soil sample has 60% sand, 30% silt and 10% clay. Which of the three is the largest part, and how much is not sand?", steps: ["Sand is the largest at 60%.", "Not sand = 30% + 10% = 40%."], a: "Sand is the largest; 40% is not sand" },
        { t: "mnem", x: "Sand-Silt-Clay in order of size: big, middle, tiny. Sand drains fast, clay holds water: S for Speedy drainage, C for Clinging water." },
        { t: "trap", x: "Humus is not the same as topsoil. Humus is dark decayed organic matter; topsoil is the layer that contains it. Also, clay is the smallest particle but holds the most water, so a clay soil is sticky and may waterlog while sand dries quickly." },
        { t: "jamb", x: "Typical items: the layers of a soil profile, which soil drains fastest, which type has the best water retention, agents of weathering, and what a loam contains. Know which horizon is richest in humus." },
        { t: "recap", items: ["Weathering of parent rock plus humus makes soil.", "Horizons: A topsoil, B subsoil, C weathered rock, R bedrock.", "Sand drains fast; clay holds water and nutrients; loam is balanced.", "Crumb structure and good pore space help roots."] },
        { t: "mcq", items: [
          { q: "The layer of soil richest in humus is the", o: ["bedrock", "topsoil", "subsoil", "weathered rock"], a: 1, why: "The A horizon has decaying organic matter and roots." },
          { q: "Which soil has the largest particles?", o: ["Clay", "Silt", "Sand", "Loam"], a: 2, why: "Sand particles are the coarsest." },
          { q: "Break-up of rocks by temperature changes is", o: ["chemical weathering", "physical weathering", "leaching", "erosion"], a: 1, why: "Heating and cooling crack rock without changing its minerals." },
          { q: "A soil that drains poorly and is sticky when wet is most likely", o: ["sandy", "clayey", "loamy", "gravelly"], a: 1, why: "Clay has tiny pores that hold water." },
          { q: "Which factor is NOT a soil-forming factor?", o: ["Parent material", "Climate", "Time", "Market price"], a: 3, why: "Market price has nothing to do with soil formation." }
        ] }
      ]
    },
    {
      id: "soil-fertility",
      title: "Soil Fertility, pH, Erosion, Manures and Fertilizers",
      goal: "After this chapter you can explain how fertility is lost and kept, control erosion, and compare manures with fertilizers in simple calculations.",
      blocks: [
        { t: "def", term: "Soil fertility", x: "The ability of the soil to supply plants with enough nutrients, water and air in the right amounts for good yields." },
        { t: "kp", title: "Plant nutrients", items: [
          "**Macronutrients** (needed in large amounts): nitrogen, phosphorus, potassium, calcium, magnesium and sulphur; carbon, hydrogen and oxygen come from air and water.",
          "**Micronutrients** (needed in small amounts): iron, manganese, zinc, copper, boron, molybdenum and chlorine.",
          "Nitrogen gives leaf growth; phosphorus helps roots and early growth; potassium helps fruit, grain filling and disease resistance."
        ] },
        { t: "table", head: ["Deficiency sign", "Nutrient"], rows: [
          ["Pale yellow older leaves, stunted growth", "Nitrogen"],
          ["Purplish leaves, poor roots", "Phosphorus"],
          ["Scorched leaf edges", "Potassium"],
          ["Yellowing between veins of older leaves", "Magnesium"],
          ["Yellow young leaves with green veins", "Iron"]
        ], cap: "Common deficiency symptoms" },
        { t: "kp", title: "Ways fertility is lost and kept", items: [
          "**Lost by**: crop removal, leaching, erosion, bush burning, continuous cropping.",
          "**Kept by**: crop rotation with legumes, manuring and fertilizing, fallowing, mulching, cover crops and erosion control."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nitrogen cycle on the farm: air nitrogen fixed by legume nodules, taken by plants, eaten by animals, returned by manure and decay, lost by leaching and denitrification"><rect x="14" y="10" width="612" height="310" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="200" y="26" width="240" height="46" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><text x="320" y="55" font-size="15" font-weight="bold" fill="#1D4ED8">Nitrogen gas in air (N2)</text><rect x="30" y="140" width="170" height="60" rx="12" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="115" y="165" font-size="14" font-weight="bold" fill="#4D7C0F">Legume root nodules</text><text x="115" y="184" font-size="12" fill="#2b2118">fix nitrogen</text><rect x="235" y="140" width="170" height="60" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="320" y="165" font-size="14" font-weight="bold" fill="#B45309">Soil nitrate and</text><text x="320" y="184" font-size="14" font-weight="bold" fill="#B45309">ammonium</text><rect x="440" y="140" width="170" height="60" rx="12" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="3"/><text x="525" y="165" font-size="14" font-weight="bold" fill="#4D7C0F">Crops, then animals</text><text x="525" y="184" font-size="12" fill="#2b2118">eat nitrogen as protein</text><rect x="170" y="258" width="300" height="46" rx="12" fill="#E5E7EB" stroke="#6B7280" stroke-width="3"/><text x="320" y="286" font-size="14" font-weight="bold" fill="#2b2118">Manure, urine, dead plants and animals</text></g><g stroke="#2b2118" stroke-width="2.5" fill="none" font-family="Arial, Helvetica, sans-serif"><path d="M250 72 L130 138"/><path d="M200 170 L233 170"/><path d="M405 170 L438 170"/><path d="M525 202 L525 280 L472 280"/><path d="M168 280 L115 280 L115 202"/><path d="M290 258 L300 204" stroke-dasharray="5 4"/><path d="M360 138 L390 74" stroke-dasharray="5 4"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#2b2118"><text x="62" y="96">fixation</text><text x="520" y="236">waste and death</text><text x="55" y="250">decay</text><text x="250" y="236">decay</text><text x="400" y="108">denitrification (loss)</text><text x="421" y="132" text-anchor="middle">uptake</text></g></svg>`, cap: "The nitrogen cycle on a farm. Legumes add nitrogen; manure and decay return it; leaching and denitrification lose it." },
        { t: "h", x: "Soil pH and liming" },
        { t: "p", x: "pH measures acidity on a scale of 0 to 14. A pH of 7 is neutral, below 7 is acidic and above 7 is alkaline. Most crops grow best between pH 6 and 7. Heavy rainfall leaches calcium and makes soils acid; this is common in the humid south." },
        { t: "kp", title: "Liming", items: [
          "**Liming** is adding calcium materials such as limestone (calcium carbonate), quicklime or slaked lime to raise the pH of acid soils.",
          "It also supplies calcium, improves crumb structure and helps useful microbes.",
          "Too much lime makes some micronutrients unavailable."
        ] },
        { t: "h", x: "Soil erosion and conservation" },
        { t: "def", term: "Soil erosion", x: "The removal of topsoil by water, wind or other agents. Water erosion occurs as sheet, rill and gully erosion; wind erosion is common in dry northern areas." },
        { t: "compare", left: { title: "Causes of erosion", items: ["Heavy rain on bare soil.", "Steep slopes and ploughing up and down the slope.", "Overgrazing and bush burning.", "Deforestation and strong wind on dry soil."] }, right: { title: "Control measures", items: ["Contour ploughing and terracing.", "Cover crops, mulching and strip cropping.", "Planting trees and windbreaks.", "Controlled grazing and avoiding bush burning."] } },
        { t: "h", x: "Manures and fertilizers" },
        { t: "table", head: ["Feature", "Organic manure", "Inorganic fertilizer"], rows: [
          ["Source", "Plant and animal remains", "Factory-made chemicals"],
          ["Nutrient content", "Low and variable", "High and known"],
          ["Release", "Slow", "Fast"],
          ["Effect on structure", "Improves structure and water holding", "No effect on structure"],
          ["Bulk and cost", "Bulky; hard to transport", "Compact; easy to apply"],
          ["Examples", "Farmyard manure, poultry manure, compost, green manure", "Urea, NPK, single superphosphate, ammonium sulphate"]
        ], cap: "Manure versus fertilizer" },
        { t: "kp", title: "Fertilizer terms", items: [
          "**Straight fertilizer** supplies one major nutrient (urea, 46% N); **compound fertilizer** supplies two or more (NPK 15:15:15).",
          "NPK 15:15:15 means each 100 kg contains 15 kg nitrogen, 15 kg phosphorus oxide and 15 kg potassium oxide.",
          "Methods of application: broadcasting, side placement, ring application and foliar spray.",
          "**Green manure** is a crop, often a legume, ploughed in while still green."
        ] },
        { t: "ex", q: "A 50 kg bag of NPK 15:15:15 is applied to a field. How much nitrogen does the bag contain?", steps: ["Nitrogen share = 15%.", "15/100 × 50 = 7.5 kg."], a: "7.5 kg of nitrogen" },
        { t: "ex", q: "A farmer needs 92 kg of nitrogen for his field. Urea contains 46% nitrogen. How much urea is needed?", steps: ["Urea needed = 92 / 0.46.", "= 200 kg."], a: "200 kg of urea" },
        { t: "trap", x: "Liming raises pH; it does not add fertilizer nitrogen. Adding ammonium sulphate over many years makes soil more acid, so it should not be used where soil is already acid. Do not mix up leaching (nutrients washed down below the roots) with erosion (soil carried away over the surface)." },
        { t: "jamb", x: "Expect questions on nutrient deficiency signs, the meaning of NPK ratios, the pH of acid soils and the use of lime, methods of erosion control, advantages of organic manure, and the work of nitrogen-fixing bacteria." },
        { t: "recap", items: ["Nitrogen: leaves; phosphorus: roots; potassium: fruit and disease resistance.", "Acid soil pH is below 7; lime raises it.", "Erosion is controlled by cover, contours, terraces and trees.", "Manure improves structure; fertilizer gives quick nutrients."] },
        { t: "mcq", items: [
          { q: "Which material is used to correct soil acidity?", o: ["Urea", "Limestone", "Superphosphate", "Poultry manure"], a: 1, why: "Limestone (calcium carbonate) raises the pH." },
          { q: "A soil with pH 4.5 is", o: ["strongly acidic", "neutral", "alkaline", "saline"], a: 0, why: "pH below 7 is acidic; 4.5 is strongly so." },
          { q: "Which of these is a straight fertilizer?", o: ["NPK 15:15:15", "Urea", "Compost", "Farmyard manure"], a: 1, why: "Urea supplies only nitrogen." },
          { q: "Planting along the slope contours helps to control", o: ["pests", "erosion", "weeds only", "liming"], a: 1, why: "Contour rows slow the water and reduce soil loss." },
          { q: "Purple leaves and poor root growth suggest a lack of", o: ["nitrogen", "phosphorus", "calcium", "sodium"], a: 1, why: "Phosphorus deficiency gives purplish leaves and weak roots." },
          { q: "A 25 kg bag of NPK 20:10:10 contains how much nitrogen?", o: ["2.5 kg", "5 kg", "10 kg", "20 kg"], a: 1, why: "20/100 × 25 = 5 kg." }
        ] }
      ]
    }
  ]
};
