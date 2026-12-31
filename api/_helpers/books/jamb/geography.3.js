export default {
  id: "geography",
  subject: "Geography",
  title: "Geography",
  color: "#15803D",
  tint: "#DCFCE7",
  tagline: "JAMB UTME Geography in key points: the earth, landforms, weather, maps, people and Nigeria, with labelled diagrams and worked calculations.",
  chapters: [
    {
      id: "population",
      title: "Population: Distribution, Density, Migration and Structure",
      goal: "After this chapter you can calculate density and growth, read a population pyramid, and explain the causes and effects of migration.",
      blocks: [
        { t: "p", x: "Population geography studies how many people live in an area, where they live, how their numbers change and what they are like by age and sex. Population is counted in a **census**, in Nigeria by the National Population Commission." },
        { t: "kp", title: "Key points: distribution and density", items: [
          "**Distribution** is how people are spread over the land; **density** is the average number of people per square kilometre.",
          "People crowd where there is fertile soil, water, flat land, good climate, minerals, jobs and transport: river valleys, coasts, cities and mining or industrial areas.",
          "They are few in deserts, thick forests, high mountains, swamps and very cold lands.",
          "Density is an **average**: it hides the difference between crowded towns and empty farmland inside the same area.",
          "In Nigeria, high densities occur in the Lagos area, Kano area, the Igbo heartland of the south-east and parts of the south-west; low densities occur in parts of the middle belt, Borno and the swamps."
        ] },
        { t: "formula", label: "Population density", f: "Density = Total population ÷ Land area (km²)", note: "Give the answer in persons per square kilometre." },
        { t: "ex", q: "A local government area has 1,200,000 people and an area of 600 km². Find the population density.", steps: ["Density = 1,200,000 ÷ 600."], a: "2,000 persons per km²" },
        { t: "formula", label: "Natural increase", f: "Natural increase = Birth rate - Death rate", note: "Rates are per 1,000 people per year. Divide by 10 to change to a percentage. Total change also includes migration: births - deaths + immigrants - emigrants." },
        { t: "ex", q: "A country has a birth rate of 38 per 1,000 and a death rate of 13 per 1,000. Find the natural increase as a percentage.", steps: ["38 - 13 = 25 per 1,000.", "25 ÷ 10 = 2.5 per cent."], a: "2.5 per cent a year" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three population pyramid shapes: expanding with wide base, stationary with straight sides, and contracting with narrow base"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><polygon points="117,50 112,50 100,100 70,150 36,210 198,210 164,150 134,100 122,50" fill="#DCFCE7" stroke="#15803D" stroke-width="3"/><polygon points="320,50 300,50 275,100 275,150 275,210 365,210 365,150 365,100 340,50" fill="#DCFCE7" stroke="#15803D" stroke-width="3"/><polygon points="523,50 505,50 492,90 482,130 482,170 495,210 551,210 564,170 564,130 554,90 541,50" fill="#DCFCE7" stroke="#15803D" stroke-width="3"/><g stroke="#14532D" stroke-width="1.5"><line x1="117" y1="50" x2="117" y2="210"/><line x1="320" y1="50" x2="320" y2="210"/><line x1="523" y1="50" x2="523" y2="210"/></g><g font-size="15" font-weight="bold" fill="#15803D"><text x="117" y="32">Expanding</text><text x="320" y="32">Stationary</text><text x="523" y="32">Contracting</text></g><g font-size="12" fill="#2b2118"><text x="117" y="230">wide base: high birth rate,</text><text x="117" y="245">many children, short life</text><text x="117" y="260">(Nigeria, many developing lands)</text><text x="320" y="230">similar numbers in each age</text><text x="320" y="245">group: low birth and death</text><text x="320" y="260">rates</text><text x="523" y="230">narrow base: falling births,</text><text x="523" y="245">many old people</text><text x="523" y="260">(Japan, Germany, Italy)</text></g><text x="30" y="55" font-size="11" fill="#6B7280" text-anchor="start">old</text><text x="30" y="205" font-size="11" fill="#6B7280" text-anchor="start">young</text></g></svg>`, cap: "Population pyramids. Males are drawn on the left and females on the right, with age groups going up the middle; the base shows the youngest." },
        { t: "kp", title: "Key points: age-sex structure", items: [
          "A **population pyramid** shows the percentage of males and females in each age group.",
          "Age groups: **young dependants** (0 to 14), **working age** (15 to 64), **old dependants** (65 and over).",
          "A wide base means rapid growth and a large youth population, which needs schools, health care and jobs.",
          "A top-heavy pyramid means an ageing population with high pension and health costs."
        ] },
        { t: "formula", label: "Dependency ratio", f: "Dependency ratio = (Number aged 0-14 + number aged 65 and over) ÷ Number aged 15-64 × 100" },
        { t: "ex", q: "A town has 400 children (0-14), 550 adults (15-64) and 50 elders (65+). Find the dependency ratio.", steps: ["Dependants = 400 + 50 = 450.", "Ratio = 450 ÷ 550 × 100 = 81.8."], a: "About 82 dependants per 100 workers" },
        { t: "h", x: "Migration" },
        { t: "compare", left: { title: "Push factors (leave the origin)", items: ["Unemployment and poverty", "Poor soil, drought, flood, erosion", "War, communal clashes, insecurity", "Lack of schools, hospitals, electricity"] }, right: { title: "Pull factors (attract to the destination)", items: ["Jobs and higher wages", "Better schools, health care and amenities", "Fertile land, mines, industries", "Peace and security, family and friends"] } },
        { t: "kp", title: "Key points: types and effects of migration", items: [
          "**Internal** (within a country) and **international** (across borders); **voluntary** and **forced** (refugees, displaced persons).",
          "**Rural-urban** migration is the most common in Nigeria; **seasonal** migration includes herders moving south in the dry season and farm workers moving to cocoa areas.",
          "Effects at the destination: crowding, housing shortage, slums, traffic, unemployment and crime, but also labour supply and growth.",
          "Effects at the origin: loss of young workers and low farm output, but money sent home (remittances).",
          "**Immigration** is entering a country; **emigration** is leaving it; the **net migration** is the difference."
        ] },
        { t: "kp", title: "Key points: census", items: [
          "A **census** is an official count of all people in a country at a given time, usually every ten years.",
          "**De facto** counts people where they are on census night; **de jure** counts them at their usual place of residence.",
          "Uses: planning schools, hospitals, housing, roads and the sharing of national resources.",
          "Problems: poor roads, suspicion and fear that figures affect resources or power, shortage of trained staff, and religious or cultural beliefs."
        ] },
        { t: "trap", x: "Density is people per unit of AREA, not per household or per kilometre of road. A high density does not always mean over-population: that depends on whether the resources can support the people. Also, immigration is people coming IN; emigration is people going OUT." },
        { t: "jamb", x: "Typical items: calculate density or natural increase; say which pyramid shape belongs to a developing country; give push or pull factors; name the effect of rural-urban drift; the meaning of dependency ratio; problems of census taking." },
        { t: "recap", items: ["Density = population ÷ area.", "Natural increase = birth rate - death rate.", "Expanding pyramids have wide bases (typical of developing countries).", "Migration is driven by push and pull factors and has effects at both ends."] },
        { t: "mcq", items: [
          { q: "A region has 50,000 people on 250 km². Its density is", o: ["20 per km²", "200 per km²", "2,000 per km²", "12,500 per km²"], a: 1, why: "50,000 ÷ 250 = 200 persons per km²." },
          { q: "A pyramid with a very wide base and narrow top shows", o: ["a falling birth rate", "an ageing population", "a high birth rate and fast growth", "no migration"], a: 2, why: "Many children are being born, so the youngest age group is large." },
          { q: "Which is a pull factor for rural-urban migration?", o: ["Drought", "Better paid jobs in town", "Soil erosion", "Poor roads"], a: 1, why: "Pull factors are attractions at the destination." },
          { q: "People who leave their country to settle elsewhere are", o: ["immigrants at the destination, emigrants at the origin", "only refugees", "internal migrants", "nomads"], a: 0, why: "The same person is an emigrant leaving and an immigrant arriving." },
          { q: "In an age-sex pyramid, the dependants are the", o: ["15 to 64 group", "0 to 14 and 65 and over", "males only", "females only"], a: 1, why: "The young and the old depend on the working-age group." }
        ] }
      ]
    },
    {
      id: "economic-geography",
      title: "Economic Geography: Agriculture, Mining, Industry, Power, Trade and Transport",
      goal: "After this chapter you can classify economic activities and describe farming systems, mineral resources, power, industries, trade and transport in Nigeria and West Africa.",
      blocks: [
        { t: "fig", svg: `<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four levels of economic activity: primary, secondary, tertiary and quaternary with examples"><rect x="14" y="10" width="612" height="230" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><defs><marker id="ea" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#14532D"/></marker></defs><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="28" y="50" width="130" height="130" rx="12" fill="#DCFCE7" stroke="#15803D" stroke-width="3"/><text x="93" y="76" font-size="15" font-weight="bold" fill="#15803D">Primary</text><text x="93" y="100" font-size="12" fill="#2b2118">takes from nature</text><text x="93" y="124" font-size="12" fill="#2b2118">farming, fishing,</text><text x="93" y="140" font-size="12" fill="#2b2118">mining, forestry</text><rect x="186" y="50" width="130" height="130" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="251" y="76" font-size="15" font-weight="bold" fill="#B45309">Secondary</text><text x="251" y="100" font-size="12" fill="#2b2118">makes and builds</text><text x="251" y="124" font-size="12" fill="#2b2118">manufacturing,</text><text x="251" y="140" font-size="12" fill="#2b2118">processing, building</text><rect x="344" y="50" width="130" height="130" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><text x="409" y="76" font-size="15" font-weight="bold" fill="#1D4ED8">Tertiary</text><text x="409" y="100" font-size="12" fill="#2b2118">services</text><text x="409" y="124" font-size="12" fill="#2b2118">trade, transport,</text><text x="409" y="140" font-size="12" fill="#2b2118">banking, teaching</text><rect x="502" y="50" width="110" height="130" rx="12" fill="#F3E8FF" stroke="#7E22CE" stroke-width="3"/><text x="557" y="76" font-size="15" font-weight="bold" fill="#7E22CE">Quaternary</text><text x="557" y="100" font-size="12" fill="#2b2118">knowledge</text><text x="557" y="124" font-size="12" fill="#2b2118">research, ICT,</text><text x="557" y="140" font-size="12" fill="#2b2118">consulting</text><g stroke="#14532D" stroke-width="3" marker-end="url(#ea)"><line x1="160" y1="115" x2="184" y2="115"/><line x1="318" y1="115" x2="342" y2="115"/><line x1="476" y1="115" x2="500" y2="115"/></g><text x="320" y="214" font-size="13" fill="#2b2118">Raw materials move to factories, products move to shops, and services support all the stages.</text></g></svg>`, cap: "Levels of economic activity. Primary activities supply the raw materials for secondary ones." },
        { t: "h", x: "Agriculture" },
        { t: "table", head: ["System", "Features", "Where"], rows: [
          ["Subsistence", "Small farms, family labour, simple tools, food mainly for the family", "Much of Nigeria"],
          ["Commercial", "Large farms, machines, hired labour, crops for sale", "Wheat belts, estates, poultry and dairy farms"],
          ["Shifting cultivation", "Farm a plot a few years, then move on to let it recover", "Forest and savanna with plenty of land"],
          ["Bush fallowing and crop rotation", "Plots rested or crops changed in sequence to restore fertility", "Widely in West Africa"],
          ["Plantation", "Big estate, one tree crop, processing on site, managers and wage labour", "Oil palm, rubber, cocoa, tea"],
          ["Mixed farming", "Crops and livestock together", "Northern Nigeria, temperate Europe"],
          ["Nomadic herding", "Herders move cattle to find pasture and water", "Sahel and savanna belts"],
          ["Irrigation", "Water supplied by canals, wells or pumps", "Kano River and Bakolori projects"]
        ], cap: "Farming systems" },
        { t: "kp", title: "Key points: Nigerian crops and problems", items: [
          "**Cocoa**: south-west (Ondo, Oyo, Ogun, Osun, Ekiti). **Oil palm**: south-east and south-south. **Rubber**: Edo and Delta. **Groundnut, cotton, millet, sorghum**: north. **Yam, cassava, maize**: middle belt and south.",
          "**Rice** is grown in river valleys and swamps (Niger and Benue, Kebbi, Ebonyi); **cattle** are reared mainly in the north.",
          "Problems of farming: land tenure and fragmentation, low capital, poor storage and roads, pests and disease, weak extension services, drought and flooding, drift of youths to towns.",
          "Solutions: credit to farmers, irrigation, improved seeds, mechanisation, rural roads, storage and processing."
        ] },
        { t: "h", x: "Mining and power" },
        { t: "table", head: ["Mineral", "Main area in Nigeria", "Use"], rows: [
          ["Crude oil and gas", "Niger Delta and offshore (first oil found at Oloibiri)", "Fuel, petrochemicals, main export earner"],
          ["Coal", "Enugu area", "Fuel, once used by railways"],
          ["Tin and columbite", "Jos Plateau", "Tin plating, steel alloys"],
          ["Limestone", "Nkalagu (Ebonyi), Ewekoro (Ogun), Sokoto", "Cement, lime"],
          ["Iron ore", "Itakpe (Kogi)", "Steel (Ajaokuta)"],
          ["Gold", "Zamfara, Osun and other states", "Jewellery, reserves"],
          ["Bitumen", "Ondo and Ogun area", "Roads"]
        ], cap: "Mineral resources" },
        { t: "kp", title: "Key points: power", items: [
          "**Hydroelectric** stations use water falling through turbines: Kainji and Jebba on the River Niger, Shiroro on the River Kaduna.",
          "**Thermal** stations burn gas, oil or coal: Egbin (Lagos), Sapele, Afam.",
          "Renewable sources: solar (suits the sunny north), wind, biogas, small hydro.",
          "Problems: poor maintenance, low water in the dry season, gas supply, vandalism and weak distribution."
        ] },
        { t: "h", x: "Industries, trade and transport" },
        { t: "kp", title: "Key points: industry location", items: [
          "Factors: raw materials, power, labour, market, capital, transport, government policy and water.",
          "**Weight-losing raw materials** (e.g. ores, sugar cane, palm fruit) are processed near the source; **footloose** industries (electronics, printing) can locate almost anywhere.",
          "**Import substitution** industries make goods at home that were once imported (textiles, cement, food and drinks).",
          "Industrial clusters: Lagos (Ikeja, Apapa), Kano, Port Harcourt, Kaduna, Aba and Onitsha."
        ] },
        { t: "compare", left: { title: "Visible trade", items: ["Goods that can be seen and counted", "Crude oil, cocoa, machines, cars, rice", "Recorded in the **balance of trade**"] }, right: { title: "Invisible trade", items: ["Services and payments", "Shipping, banking, insurance, tourism, remittances", "Counted in the **balance of payments**"] } },
        { t: "formula", label: "Balance of trade", f: "Balance of trade = Value of exports - Value of imports", note: "Positive (surplus) when exports exceed imports; negative (deficit) when imports exceed exports." },
        { t: "ex", q: "A country exports goods worth 800 million naira and imports goods worth 950 million naira. State its balance of trade.", steps: ["800 - 950 = -150 million."], a: "Deficit of 150 million naira" },
        { t: "table", head: ["Mode", "Advantages", "Disadvantages"], rows: [
          ["Road", "Door-to-door, flexible, cheap for short distance", "Accidents, bad roads, small loads"],
          ["Rail", "Carries heavy goods cheaply over long distance", "Fixed routes, high cost of building; limited network"],
          ["Water", "Cheapest for bulk cargo; ports at Apapa, Tin Can, Onne, Port Harcourt, Warri and Calabar", "Slow, needs deep ports; rivers silt up"],
          ["Air", "Fastest; good for urgent or valuable cargo", "Very costly, small loads"],
          ["Pipeline", "Carries oil and gas cheaply and safely", "Vandalism, spills, high building cost"]
        ], cap: "Modes of transport" },
        { t: "trap", x: "Do not call a plantation the same as subsistence farming: plantations are commercial and mostly tree crops. Also, crude oil is a primary product; the refined petrol and diesel come from a secondary (manufacturing) activity. Check whether a question asks for the balance of TRADE (goods) or PAYMENTS (goods and services)." },
        { t: "jamb", x: "Typical items: match a crop or mineral with its region, name a farming system from its description, the problems of agriculture or transport in Nigeria, locations of power stations, factors for industrial location, and the meaning of balance of trade." },
        { t: "recap", items: ["Primary, secondary, tertiary and quaternary activities.", "Cocoa in the south-west, groundnut in the north, oil palm in the south-east, oil in the Niger Delta, tin on the Jos Plateau.", "Hydro: Kainji, Jebba, Shiroro; thermal: Egbin, Sapele, Afam.", "Balance of trade = exports - imports."] },
        { t: "mcq", items: [
          { q: "Tin and columbite in Nigeria are mined mainly on the", o: ["Niger Delta", "Jos Plateau", "Chad Basin", "Sokoto plains"], a: 1, why: "Tin occurs in alluvial and weathered granite deposits on the Jos Plateau." },
          { q: "The Kainji Dam is on the River", o: ["Benue", "Kaduna", "Niger", "Cross"], a: 2, why: "Kainji (and Jebba downstream) are on the Niger; Shiroro is on the Kaduna." },
          { q: "Moving from one plot to another to allow the soil to recover is", o: ["plantation farming", "shifting cultivation", "mixed farming", "irrigation"], a: 1, why: "In shifting cultivation the farmer leaves exhausted land fallow." },
          { q: "A country with exports of 500 and imports of 420 has", o: ["a trade deficit of 80", "a trade surplus of 80", "a trade surplus of 920", "balanced trade"], a: 1, why: "500 - 420 = +80, a favourable balance." },
          { q: "Which mode of transport is best for carrying crude oil over a long distance by land?", o: ["Road tanker only", "Pipeline", "Air freight", "Canoe"], a: 1, why: "Pipelines move liquids cheaply and continuously." },
          { q: "Footloose industries are those that", o: ["must be near iron ore", "can be sited almost anywhere", "need a coastline", "process bulky crops"], a: 1, why: "Their raw materials are light and their products are valuable, so transport costs matter little." }
        ] }
      ]
    },
    {
      id: "nigeria-ecowas",
      title: "Regional Geography: Nigeria and ECOWAS",
      goal: "After this chapter you can describe Nigeria's relief, drainage and resources, and explain the aims and problems of ECOWAS.",
      blocks: [
        { t: "p", x: "Nigeria lies in West Africa between latitudes about 4°N and 14°N and longitudes about 3°E and 15°E. It is bordered by Benin on the west, Niger and Chad on the north, Cameroon on the east and the Atlantic Ocean (Gulf of Guinea) on the south." },
        { t: "h", x: "Relief" },
        { t: "table", head: ["Feature", "Location and notes"], rows: [
          ["Coastal lowlands and Niger Delta", "South; low, swampy, with lagoons and creeks; the Niger Delta is among the largest deltas in the world"],
          ["Western and Eastern uplands", "Yoruba hills (Idanre, Ife-Ilesha) in the west; Udi-Nsukka cuesta and Enugu escarpment in the east"],
          ["Niger-Benue trough", "Middle belt lowland shaped like a Y, where the two rivers meet at Lokoja"],
          ["Jos Plateau", "North-central; high, with tin, cool climate and many rivers rising there"],
          ["Sokoto plains and Chad basin", "North-west and north-east; low and flat, covered by sands and clay; Lake Chad in the north-east"],
          ["Adamawa and eastern highlands", "East border; Mambilla Plateau and Chappal Waddi, the highest point at about 2,400 m"],
          ["Obudu Plateau and Oban Hills", "South-east; part of the Cameroon highland edge"]
        ], cap: "Main relief regions of Nigeria" },
        { t: "kp", title: "Key points: drainage", items: [
          "Nigeria has two main drainage systems: rivers flowing to the **Atlantic Ocean** (Niger, Benue, Ogun, Osun, Cross River, Imo) and rivers flowing to **Lake Chad** (Komadugu-Yobe).",
          "The **Niger** rises in the Guinea highlands and flows through Mali and Niger Republic into Nigeria; the **Benue** comes from the Cameroon highlands and joins it at **Lokoja**.",
          "Major tributaries: **Kaduna** and **Sokoto-Rima** flow into the Niger; **Gongola** and **Katsina-Ala** flow into the Benue.",
          "Rivers have uses: water supply, irrigation, hydroelectric power, fishing, transport, tourism; problems include flooding, silting and pollution.",
          "Lake Chad has been shrinking because of reduced rainfall and heavy use of the water."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic sketch of the River Niger and River Benue joining at Lokoja and flowing south to the Atlantic Ocean, with Lake Chad in the north-east"><rect x="14" y="10" width="612" height="310" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><rect x="14" y="286" width="612" height="34" fill="#DBEAFE"/><text x="320" y="308" text-anchor="middle" font-size="14" font-weight="bold" fill="#1D4ED8">Atlantic Ocean (Gulf of Guinea)</text><g fill="none" stroke="#1D4ED8" stroke-width="5" stroke-linecap="round"><path d="M40 70 C 120 80, 170 120, 240 150 C 290 170, 320 180, 335 200"/><path d="M590 130 C 520 130, 470 170, 410 180 C 370 188, 345 195, 335 200"/><path d="M335 200 C 335 230, 320 255, 310 280"/><path d="M335 200 C 340 240, 350 260, 360 284"/></g><g fill="none" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"><path d="M250 60 C 245 100, 235 130, 230 148"/><path d="M110 40 C 125 60, 135 75, 150 100"/><path d="M500 80 C 480 100, 470 125, 455 150"/></g><ellipse cx="580" cy="46" rx="30" ry="18" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2"/><circle cx="335" cy="200" r="7" fill="#B45309"/><circle cx="150" cy="100" r="5" fill="#15803D"/><g font-size="13" fill="#2b2118"><text x="46" y="60" font-weight="bold" fill="#1D4ED8">River Niger</text><text x="470" y="160" font-weight="bold" fill="#1D4ED8">River Benue</text><text x="350" y="208" font-weight="bold" fill="#B45309">Lokoja (confluence)</text><text x="560" y="84" font-size="12" text-anchor="middle">Lake Chad</text><text x="256" y="84" font-size="12">Kaduna R.</text><text x="160" y="116" font-size="12">Kainji (dam)</text><text x="505" y="100" font-size="12">Gongola R.</text><text x="342" y="258" font-size="12">Niger Delta</text></g><text x="320" y="272" text-anchor="middle" font-size="11" fill="#6B7280">Schematic sketch, not to scale</text></g></svg>`, cap: "The Niger and the Benue form a Y-shape; the combined river flows south through the delta into the Atlantic." },
        { t: "h", x: "Resources" },
        { t: "kp", title: "Key points: natural resources of Nigeria", items: [
          "**Minerals**: crude oil and natural gas, coal, tin, columbite, limestone, iron ore, gold, bitumen (see the economic geography chapter).",
          "**Forest** products: timber (iroko, mahogany, obeche), rubber, palm produce, chewing sticks. Fish from the coast, lagoons, rivers and lakes.",
          "**Soil and water** for farming and irrigation; **climate** that supports a wide range of crops.",
          "Human resources: a large population providing both labour and a market."
        ] },
        { t: "h", x: "ECOWAS" },
        { t: "def", term: "ECOWAS", x: "The Economic Community of West African States, a regional body set up by the Treaty of Lagos on 28 May 1975 to promote economic co-operation and integration in West Africa. Its headquarters are in Abuja, Nigeria." },
        { t: "kp", title: "Key points: ECOWAS", items: [
          "Aims: remove trade barriers, set a common external tariff, allow free movement of people, goods and services, harmonise agriculture, transport and energy policies, and move towards a single currency.",
          "Organs include the Authority of Heads of State and Government, the Council of Ministers, the Commission, the Community Parliament, the Court of Justice and the Bank for Investment and Development.",
          "The community has played a peace-keeping role through its monitoring group **ECOMOG**, for example in Liberia and Sierra Leone.",
          "Members use English, French and Portuguese as official languages, so language is both an asset and a barrier.",
          "Problems: poor transport links, similar export crops (little to trade with each other), different currencies and colonial trade links, border and customs delays, political instability and unequal development.",
          "Membership has changed over time: Mauritania left in 2000, and Mali, Burkina Faso and Niger announced their exit from 2024."
        ] },
        { t: "trap", x: "Do not say the Niger and the Benue join at Onitsha or Port Harcourt: the confluence is at Lokoja in Kogi State. Another common mistake is thinking the highest point of Nigeria is on the Jos Plateau; it is Chappal Waddi on the eastern highlands. Remember also that ECOWAS was founded in Lagos but is headquartered in Abuja." },
        { t: "jamb", x: "Typical items: where the Niger and Benue meet, the highest point in Nigeria, the relief region in which Jos lies, the year or aims of ECOWAS, the headquarters of ECOWAS, the problem facing regional co-operation, and which rivers flow into Lake Chad." },
        { t: "recap", items: ["Relief: coastal lowlands, Niger-Benue trough, Jos Plateau, eastern highlands, Chad basin.", "The Niger and Benue meet at Lokoja and enter the sea through the Niger Delta.", "Resources: oil and gas, minerals, forests, fertile soil, water, people.", "ECOWAS: set up in 1975 at Lagos, aims at economic integration, HQ in Abuja."] },
        { t: "mcq", items: [
          { q: "The River Benue joins the River Niger at", o: ["Onitsha", "Lokoja", "Jebba", "Baro"], a: 1, why: "The confluence is at Lokoja, Kogi State." },
          { q: "The highest mountain in Nigeria is", o: ["Mount Cameroon", "Chappal Waddi", "Idanre Hill", "Zuma Rock"], a: 1, why: "Chappal Waddi lies on the eastern highlands near the Cameroon border; Mount Cameroon is in Cameroon." },
          { q: "ECOWAS was formed in", o: ["1960 at Accra", "1975 at Lagos", "1963 at Addis Ababa", "1991 at Abuja"], a: 1, why: "The Treaty of Lagos was signed in May 1975." },
          { q: "The Niger Delta lies in which relief region?", o: ["Coastal lowlands", "Jos Plateau", "Chad basin", "Eastern highlands"], a: 0, why: "It is a low swampy area on the Atlantic coast." },
          { q: "Which of these is NOT an aim of ECOWAS?", o: ["free movement of people", "a common external tariff", "regional economic integration", "world military control"], a: 3, why: "ECOWAS is a regional economic body; it does not aim at military control." }
        ] }
      ]
    }
  ]
};
