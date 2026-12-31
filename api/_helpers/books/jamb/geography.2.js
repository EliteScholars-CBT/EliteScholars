export default {
  id: "geography",
  subject: "Geography",
  title: "Geography",
  color: "#15803D",
  tint: "#DCFCE7",
  tagline: "JAMB UTME Geography in key points: the earth, landforms, weather, maps, people and Nigeria, with labelled diagrams and worked calculations.",
  chapters: [
    {
      id: "weather-climate",
      title: "Weather and Climate",
      goal: "After this chapter you can name the elements and instruments of weather, explain pressure belts, winds and rainfall types, and describe West African and world climates.",
      blocks: [
        { t: "p", x: "**Weather** is the state of the atmosphere at a place over a short time (hours or days). **Climate** is the average weather of a place over a long period, usually 30 years or more. The main elements are temperature, rainfall, pressure, wind, humidity, cloud and sunshine." },
        { t: "table", head: ["Element", "Instrument", "Notes"], rows: [
          ["Temperature", "Thermometer; Six's maximum-minimum thermometer", "Read in a Stevenson screen"],
          ["Air pressure", "Barometer (mercury or aneroid)", "Falling pressure means rain is coming; unit: millibar (mb)"],
          ["Rainfall", "Rain gauge", "Placed in an open place; measured in mm"],
          ["Humidity", "Hygrometer, or wet and dry bulb thermometers", "The bigger the difference between the two bulbs, the drier the air"],
          ["Wind direction", "Wind vane", "Named after where the wind blows FROM"],
          ["Wind speed", "Anemometer", "Cups spin faster in stronger wind"],
          ["Sunshine", "Campbell-Stokes sunshine recorder", "Glass ball burns a trace on a card"]
        ], cap: "Weather elements and instruments" },
        { t: "kp", title: "Key points: the Stevenson screen", items: [
          "A white, wooden box with louvred sides, standing about 1.25 m above short grass.",
          "White paint reflects the sun; louvres let air flow but keep out direct sun and rain.",
          "The door opens away from the sun (to the north in the northern hemisphere)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pressure belts and surface winds from the north pole to the south pole"><rect x="14" y="10" width="612" height="300" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><defs><marker id="wa" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1D4ED8"/></marker></defs><g font-family="Arial, Helvetica, sans-serif"><g opacity="0.95"><rect x="150" y="24" width="440" height="24" fill="#FEE2E2"/><rect x="150" y="48" width="440" height="42" fill="#DBEAFE"/><rect x="150" y="90" width="440" height="46" fill="#FEE2E2"/><rect x="150" y="136" width="440" height="48" fill="#DBEAFE"/><rect x="150" y="184" width="440" height="46" fill="#FEE2E2"/><rect x="150" y="230" width="440" height="42" fill="#DBEAFE"/><rect x="150" y="272" width="440" height="24" fill="#FEE2E2"/></g><rect x="150" y="24" width="440" height="272" fill="none" stroke="#14532D" stroke-width="2"/><line x1="150" y1="160" x2="590" y2="160" stroke="#14532D" stroke-width="2" stroke-dasharray="6 4"/><g font-size="13" fill="#14532D" text-anchor="end" font-weight="bold"><text x="140" y="30">90°N</text><text x="140" y="73">60°N</text><text x="140" y="119">30°N</text><text x="140" y="164">0° Equator</text><text x="140" y="211">30°S</text><text x="140" y="255">60°S</text><text x="140" y="300">90°S</text></g><g font-size="13" fill="#2b2118"><text x="160" y="41">Polar high</text><text x="160" y="73">Sub-polar low</text><text x="160" y="117">Sub-tropical high</text><text x="160" y="178">Equatorial low (doldrums)</text><text x="160" y="211">Sub-tropical high</text><text x="160" y="255">Sub-polar low</text><text x="160" y="289">Polar high</text></g><g stroke="#1D4ED8" stroke-width="3" fill="none" marker-end="url(#wa)"><path d="M575 36 L535 56"/><path d="M380 100 L450 76"/><path d="M560 124 L520 150"/><path d="M560 196 L520 170"/><path d="M380 222 L450 246"/><path d="M575 288 L535 268"/></g><g font-size="12.5" fill="#1D4ED8" font-weight="bold"><text x="420" y="40">Polar easterlies</text><text x="300" y="104" fill="#1D4ED8">Westerlies</text><text x="415" y="136">NE trade winds</text><text x="415" y="206">SE trade winds</text><text x="300" y="248">Westerlies</text><text x="420" y="292">Polar easterlies</text></g></g></svg>`, cap: "The pressure belts and the winds that blow between them. Winds blow from high pressure to low pressure, and are turned by the earth's rotation (right in the north, left in the south)." },
        { t: "kp", title: "Key points: pressure and wind", items: [
          "Wind is air moving from a **high-pressure** area to a **low-pressure** area; the greater the pressure difference, the stronger the wind.",
          "The **trade winds** blow from the sub-tropical highs to the equatorial low: north-east trades in the north, south-east trades in the south.",
          "The **westerlies** blow from the sub-tropical highs towards the sub-polar lows.",
          "The pressure belts and the sun follow each other: they shift **north in June and south in December**.",
          "The line where the north-east and south-westerly (monsoon) air meet over West Africa is the **Inter-Tropical Discontinuity (ITD)**; it moves north and south with the sun.",
          "Local winds: **land and sea breezes** (sea breeze by day, land breeze by night) and **mountain and valley** breezes."
        ] },
        { t: "h", x: "Types of rainfall" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three rainfall types: convectional, relief and frontal"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><g><rect x="28" y="30" width="190" height="200" rx="10" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="123" y="52" font-size="15" font-weight="bold" fill="#15803D">Convectional</text><text x="123" y="72" font-size="11" fill="#2b2118">hot ground, air rises,</text><text x="123" y="86" font-size="11" fill="#2b2118">cools, cloud, heavy rain</text><ellipse cx="123" cy="116" rx="52" ry="20" fill="#9CA3AF"/><path d="M85 142 L82 166 M161 142 L158 166 M105 144 L102 166 M141 144 L138 166" stroke="#1D4ED8" stroke-width="3"/><path d="M123 198 L123 160" stroke="#DC2626" stroke-width="4" stroke-dasharray="6 4"/><path d="M111 168 L123 146 L135 168" fill="none" stroke="#DC2626" stroke-width="3"/><rect x="40" y="200" width="166" height="20" fill="#B45309"/><text x="123" y="214" font-size="11" fill="#FEF3C7">hot ground</text></g><g><rect x="225" y="30" width="190" height="200" rx="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="320" y="52" font-size="15" font-weight="bold" fill="#1D4ED8">Relief (orographic)</text><path d="M232 220 L330 100 L408 220 Z" fill="#B45309"/><path d="M240 140 C 270 135, 295 128, 312 118" stroke="#1D4ED8" stroke-width="3" fill="none"/><ellipse cx="322" cy="86" rx="38" ry="16" fill="#9CA3AF"/><path d="M308 104 L303 124 M326 104 L322 128" stroke="#1D4ED8" stroke-width="3"/><g text-anchor="start" font-size="10.5"><text x="234" y="150" fill="#1D4ED8" font-weight="bold">windward</text><text x="234" y="164" fill="#1D4ED8">(wet side)</text><text x="366" y="120" fill="#2b2118" font-weight="bold">leeward</text><text x="366" y="134" fill="#2b2118">(rain</text><text x="366" y="148" fill="#2b2118">shadow)</text></g></g><g><rect x="422" y="30" width="190" height="200" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="517" y="52" font-size="15" font-weight="bold" fill="#B45309">Frontal (cyclonic)</text><text x="517" y="72" font-size="11" fill="#2b2118">warm air is lifted over</text><text x="517" y="86" font-size="11" fill="#2b2118">cold air, cools, rains</text><polygon points="436,210 560,210 500,150 436,150" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2"/><text x="474" y="192" font-size="11" fill="#1E3A8A" font-weight="bold">cold air</text><path d="M596 196 L530 146 L490 124" stroke="#DC2626" stroke-width="4" fill="none"/><path d="M488 138 L488 122 L503 124" stroke="#DC2626" stroke-width="3" fill="none"/><text x="572" y="130" font-size="11" fill="#DC2626" font-weight="bold">warm air</text><ellipse cx="452" cy="112" rx="22" ry="12" fill="#9CA3AF"/><path d="M444 125 L441 142 M458 125 L455 142" stroke="#1D4ED8" stroke-width="3"/></g></g></svg>`, cap: "Convectional rain (heating from below), relief rain (air forced up a mountain) and frontal rain (warm air lifted over cold air)." },
        { t: "table", head: ["Type", "Cause", "Where common"], rows: [
          ["Convectional", "Strong heating makes moist air rise, cool and condense; often in the afternoon with thunder", "Equatorial regions and the tropics in the wet season"],
          ["Relief (orographic)", "Moist wind forced up high ground; the windward side is wet and the leeward side is a **rain shadow**", "Cameroon Mountain area, Jos Plateau, Western Ghats"],
          ["Frontal (cyclonic)", "Warm air meets cold air and is lifted over it", "Temperate lands such as north-west Europe"]
        ], cap: "Rainfall types" },
        { t: "h", x: "Climates" },
        { t: "compare", left: { title: "Tropical maritime air (mT)", items: ["South-west wind from the Atlantic", "Warm, moist, brings the rains", "Blows over West Africa from about March to October", "Reaches the coast first; stays longest in the south"] }, right: { title: "Tropical continental air (cT)", items: ["North-east wind from the Sahara", "Hot by day, dry and dusty, large day-night range", "Brings the **harmattan**, roughly November to March", "Visibility falls; lips and skin become dry"] } },
        { t: "table", head: ["Climate", "Features"], rows: [
          ["Equatorial", "Hot all year (about 27°C), very high rainfall in all months, high humidity; coastal south of Nigeria"],
          ["Tropical continental (savanna)", "Hot, one wet season (summer) and one long dry season; rainfall decreases away from the coast; Nigeria's middle and north"],
          ["Hot desert", "Very little rainfall, high day temperature, cold nights; Sahara"],
          ["Mediterranean", "Hot dry summer and mild wet winter; around the Mediterranean Sea, California, Cape Town area"],
          ["Temperate maritime", "Cool summers, mild winters, rain all year; western Europe including the British Isles"]
        ], cap: "Main world climates" },
        { t: "kp", title: "Key points: climate of southern and northern Nigeria", items: [
          "Southern Nigeria has a long rainy season (about March to October), often with a short break in August, and a **double rainfall maximum** in the far south.",
          "Northern Nigeria has a shorter rainy season (about May to September), a longer dry season and a large annual temperature range.",
          "Rainfall total and the length of the rainy season generally decrease northwards because the moist south-west winds weaken inland.",
          "The **Guinea coast** is wetter than the Sahel; the highest rainfall in the region is near the Niger Delta and Cameroon mountain area."
        ] },
        { t: "trap", x: "Wind direction is named by where the wind comes FROM, so a south-west wind blows from the south-west to the north-east. Also, the harmattan is dry, not wet: do not link it with the rains. And do not call weather and climate the same thing." },
        { t: "jamb", x: "Typical items: the instrument for a given element, which rainfall type occurs on a mountain, the name and cause of the harmattan, features of the equatorial or tropical climate, the direction of trade winds, and what the ITD is." },
        { t: "recap", items: ["Weather is short term; climate is the long-term average.", "Winds blow from high to low pressure; trade winds blow towards the equator.", "Rainfall types: convectional, relief, frontal.", "West Africa: wet south-west maritime air and dry north-east harmattan; the ITD moves with the sun."] },
        { t: "mcq", items: [
          { q: "The instrument used to measure wind speed is the", o: ["wind vane", "anemometer", "hygrometer", "barometer"], a: 1, why: "A wind vane gives direction; an anemometer gives speed." },
          { q: "Rainfall caused by air rising over a mountain range is", o: ["convectional", "relief", "frontal", "cyclonic"], a: 1, why: "Relief or orographic rain falls on the windward side." },
          { q: "The dry dusty wind that blows over West Africa from the Sahara is the", o: ["monsoon", "harmattan", "trade wind in the south", "sea breeze"], a: 1, why: "It is tropical continental air from the north-east." },
          { q: "A weather station thermometer is placed in a Stevenson screen to", o: ["keep it from falling", "shield it from direct sunshine and rain", "make it warmer", "record wind"], a: 1, why: "It must measure the air temperature in the shade." },
          { q: "The trade winds blow from", o: ["the equatorial low to the sub-tropical high", "the sub-tropical highs to the equatorial low", "the poles to the equator only", "the westerlies to the poles"], a: 1, why: "They blow from the high pressure at about 30° latitude towards the low pressure at the equator." }
        ] }
      ]
    },
    {
      id: "vegetation-soils",
      title: "Vegetation and Soils",
      goal: "After this chapter you can describe the main vegetation belts of the world and Nigeria, and explain soil formation, the soil profile and common soil types.",
      blocks: [
        { t: "p", x: "Natural vegetation is the plant cover that grows without human planting. Its type depends mainly on climate (rainfall and temperature) and on soils. Large regions with a similar plant and animal community are called **biomes**." },
        { t: "table", head: ["Biome", "Climate", "Typical vegetation"], rows: [
          ["Tropical rainforest", "Hot, rain all year", "Tall evergreen trees in layers, dense canopy, climbers"],
          ["Savanna", "Hot, wet and dry seasons", "Tall grass with scattered trees such as baobab and acacia"],
          ["Hot desert", "Very dry", "Cacti and thorny shrubs; plants store water"],
          ["Mediterranean", "Hot dry summer, wet winter", "Evergreen shrubs and trees with waxy leaves (olive, citrus)"],
          ["Temperate grassland", "Moderate rain, cold winter", "Grass: prairie, pampas, steppe, veld, downs"],
          ["Temperate deciduous forest", "Rain all year, cool", "Oak, beech; leaves fall in autumn"],
          ["Taiga and tundra", "Very cold", "Coniferous forest (taiga); mosses and lichens (tundra)"]
        ], cap: "World biomes" },
        { t: "h", x: "Vegetation zones of Nigeria" },
        { t: "table", head: ["Zone", "Position and rainfall", "Features"], rows: [
          ["Mangrove (saltwater swamp) and freshwater swamp forest", "Coastal creeks and Niger Delta; very wet", "Stilt roots, salt-tolerant trees; raffia palm in freshwater swamps"],
          ["Tropical rainforest", "Inland from the coast in the south; over about 1,500 mm", "Tall evergreen hardwoods: mahogany, iroko, obeche; layered canopy; little grass on the floor"],
          ["Guinea savanna", "Middle belt; about 1,000 to 1,500 mm", "Tall grass with tall trees; the largest zone; shea butter tree, locust bean"],
          ["Sudan savanna", "North; about 650 to 1,000 mm", "Shorter grass, thinner scattered trees such as acacia and baobab"],
          ["Sahel savanna", "Far north-east and north-west; below about 650 mm", "Short grass and thorny shrubs, near the desert"],
          ["Montane vegetation", "High ground (Jos Plateau, Obudu, Mambilla)", "Cool-climate grassland, small trees"]
        ], cap: "Vegetation belts run in east-west bands that change from south to north" },
        { t: "kp", title: "Key points: why vegetation changes northwards", items: [
          "Rainfall and the length of the wet season fall from the coast to the north, so forest gives way to savanna, then semi-desert.",
          "Rainforest trees are tall, with broad evergreen leaves; savanna trees are shorter, with thick bark, deep roots and small leaves for fire and drought.",
          "Human action (farming, grazing, bush burning, logging) has changed much of the natural vegetation, producing **derived savanna** in parts of the forest zone.",
          "Savanna lands are best for cattle rearing and for grain crops; the forest zone suits tree crops such as cocoa and oil palm."
        ] },
        { t: "h", x: "Soils" },
        { t: "def", term: "Soil", x: "The loose upper layer of the earth made of weathered rock, humus (rotted plant and animal matter), water, air and living organisms." },
        { t: "fig", svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soil profile showing humus layer, topsoil, subsoil, weathered rock and bedrock"><rect x="14" y="10" width="612" height="300" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><rect x="60" y="30" width="230" height="36" fill="#3F2A14"/><rect x="60" y="66" width="230" height="68" fill="#78502B"/><rect x="60" y="134" width="230" height="60" fill="#C08A4D"/><rect x="60" y="194" width="230" height="52" fill="#D6C7A8"/><rect x="60" y="246" width="230" height="50" fill="#9CA3AF"/><rect x="60" y="30" width="230" height="266" fill="none" stroke="#14532D" stroke-width="2"/><path d="M80 66 C 82 56, 86 56, 88 66 M120 66 C 122 56, 126 56, 128 66 M200 66 C 202 54, 206 54, 208 66" stroke="#15803D" stroke-width="3" fill="none"/><g stroke="#14532D" stroke-width="1.5"><line x1="290" y1="48" x2="330" y2="48"/><line x1="290" y1="100" x2="330" y2="100"/><line x1="290" y1="164" x2="330" y2="164"/><line x1="290" y1="220" x2="330" y2="220"/><line x1="290" y1="270" x2="330" y2="270"/></g><g font-size="14" fill="#2b2118"><text x="338" y="46" font-weight="bold" fill="#15803D">Horizon O/A: humus-rich layer</text><text x="338" y="62" font-size="12">dark, plant litter and humus</text><text x="338" y="98" font-weight="bold" fill="#15803D">Horizon A: topsoil</text><text x="338" y="114" font-size="12">humus and minerals, roots, most life; leaching begins</text><text x="338" y="162" font-weight="bold" fill="#15803D">Horizon B: subsoil</text><text x="338" y="178" font-size="12">minerals washed down from above, less humus</text><text x="338" y="218" font-weight="bold" fill="#15803D">Horizon C: weathered rock</text><text x="338" y="234" font-size="12">broken parent material</text><text x="338" y="268" font-weight="bold" fill="#15803D">Bedrock (R)</text><text x="338" y="284" font-size="12">unweathered parent rock</text></g></g></svg>`, cap: "A soil profile is a vertical section from the surface down to the bedrock. The layers are called horizons." },
        { t: "kp", title: "Key points: soil formation and properties", items: [
          "Factors: **parent rock**, **climate**, **relief** (slope), **organisms** and **time**.",
          "**Leaching**: rain washes soluble minerals downwards out of the topsoil (heavy in the wet tropics).",
          "**Humus** makes soil dark, holds water and supplies nutrients.",
          "**Sandy soil**: coarse, drains fast, poor in nutrients. **Clay**: fine, sticky, holds water, drains badly. **Loam**: a mixture of sand, silt and clay with humus; best for farming.",
          "Soil **pH** measures acidity; **soil texture** is the size of the particles; **structure** is how particles join in crumbs."
        ] },
        { t: "kp", title: "Key points: soils of Nigeria and conservation", items: [
          "**Ferruginous tropical soils** (savanna): reddish-brown, with an iron-rich layer; moderate fertility; widespread in the north and middle belt.",
          "**Ferrallitic soils** (forest): deep red, heavily leached, thin humus layer; farmers use shifting cultivation or tree crops.",
          "**Laterite** (hard iron-rich layer) forms when soil is baked after leaching and can be used for bricks and road building.",
          "**Alluvial soils** (river flood plains and deltas) and **hydromorphic** soils (swamps) are young and often fertile.",
          "**Soil erosion** is serious on slopes without cover (gullies in the south-east). Conservation: **terracing**, **contour ploughing**, **cover crops**, **crop rotation**, **afforestation**, **mulching** and avoiding overgrazing."
        ] },
        { t: "trap", x: "Humus is not the same as soil: it is only the organic part. Fertile soil is not simply dark red soil, because red lateritic soils in the rainforest are often poor after leaching. Do not mix up leaching (washing down) with erosion (removal from the surface)." },
        { t: "jamb", x: "Typical items: match a Nigerian vegetation zone with its rainfall or crops, name the characteristics of rainforest trees, identify the horizon of a soil profile, give the best soil for farming (loam), or choose a method of soil conservation for a given problem." },
        { t: "recap", items: ["Vegetation follows rainfall: mangrove, rainforest, guinea, sudan, sahel savanna from south to north.", "Profile: humus, topsoil, subsoil, weathered rock, bedrock.", "Loam is the best farming soil; sandy drains fast; clay holds water.", "Conserve soil by terracing, contour ploughing, cover crops and rotation."] },
        { t: "mcq", items: [
          { q: "The largest vegetation belt in Nigeria is the", o: ["mangrove swamp", "rainforest", "guinea savanna", "sahel savanna"], a: 2, why: "The guinea savanna covers most of the middle belt." },
          { q: "In the soil profile, the layer rich in humus is the", o: ["subsoil", "topsoil", "bedrock", "parent material"], a: 1, why: "Plant remains collect at the top and mix into the topsoil." },
          { q: "Washing of soluble minerals down from the topsoil is called", o: ["erosion", "leaching", "weathering", "deflation"], a: 1, why: "Leaching moves minerals down within the soil; erosion removes soil from the surface." },
          { q: "Which soil is generally best for crop farming?", o: ["Sandy soil", "Clay", "Loam", "Laterite crust"], a: 2, why: "Loam holds enough water, drains well and has plenty of humus." },
          { q: "Ploughing across the slope along lines of equal height is called", o: ["terracing", "mulching", "contour ploughing", "fallowing"], a: 2, why: "Contour ploughing slows runoff and cuts soil erosion." }
        ] }
      ]
    },
    {
      id: "map-work",
      title: "Map Work: Scale, Gradient, Contours and Bearings",
      goal: "After this chapter you can convert map scales, calculate distance, area and gradient, interpret contours and landforms, and give bearings.",
      blocks: [
        { t: "p", x: "A **topographic map** shows relief, drainage, settlements, roads and vegetation of an area using symbols and a grid. JAMB questions ask you to calculate from the map and to read landforms from the contours." },
        { t: "kp", title: "Key points: map scale", items: [
          "**Statement scale**: in words, e.g. 1 cm to 1 km.",
          "**Representative fraction (RF)**: e.g. 1:50,000 means 1 unit on the map is 50,000 of the same units on the ground. The larger the denominator, the smaller the scale.",
          "**Linear scale**: a line marked with ground distances.",
          "A large-scale map (1:10,000) shows small areas in much detail; a small-scale map (1:1,000,000) shows big areas in little detail."
        ] },
        { t: "formula", label: "Distance and scale", f: "Ground distance = Map distance × Scale denominator", note: "Convert units: 100,000 cm = 1 km. Area scales by the square: with 1:50,000, a 1 cm by 1 cm square on the map is 0.5 km by 0.5 km = 0.25 km²." },
        { t: "ex", q: "Two towns are 6.4 cm apart on a map of scale 1:50,000. Find the ground distance in kilometres.", steps: ["Ground distance = 6.4 × 50,000 = 320,000 cm.", "Convert: 320,000 ÷ 100,000 = 3.2 km."], a: "3.2 km" },
        { t: "ex", q: "Express 1 cm to 2 km as a representative fraction.", steps: ["2 km = 2 × 100,000 = 200,000 cm.", "1 cm on the map = 200,000 cm on the ground."], a: "RF = 1:200,000" },
        { t: "ex", q: "A rectangular farm measures 4 cm by 3 cm on a map of scale 1:25,000. Find its area in square kilometres.", steps: ["4 cm × 25,000 = 100,000 cm = 1 km.", "3 cm × 25,000 = 75,000 cm = 0.75 km.", "Area = 1 × 0.75."], a: "0.75 km²" },
        { t: "h", x: "Contours and relief" },
        { t: "fig", svg: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contour map of a hill with a steep slope and a gentle slope, and the cross-section below"><rect x="14" y="10" width="612" height="320" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><g fill="none" stroke="#B45309" stroke-width="2.5"><path d="M130 150 C 130 70, 260 40, 360 56 C 460 70, 520 120, 500 170 C 480 220, 350 240, 240 232 C 160 226, 130 200, 130 150 Z"/><path d="M150 150 C 155 100, 270 80, 340 92 C 410 104, 450 130, 440 165 C 430 195, 340 205, 270 200 C 190 196, 148 180, 150 150 Z"/><path d="M170 150 C 175 125, 290 118, 330 124 C 370 130, 395 145, 385 165 C 375 180, 320 182, 285 178 C 200 175, 168 168, 170 150 Z"/></g><circle cx="310" cy="152" r="5" fill="#14532D"/><text x="310" y="142" font-size="12" fill="#14532D" font-weight="bold" text-anchor="middle">300 m</text><g font-size="12" fill="#B45309" font-weight="bold"><text x="504" y="170">100 m</text><text x="446" y="172">200 m</text><text x="389" y="172">250 m</text></g><text x="520" y="96" font-size="12" fill="#2b2118">gentle slope</text><text x="520" y="110" font-size="12" fill="#2b2118">(wide spacing)</text><text x="24" y="100" font-size="12" fill="#2b2118">steep slope</text><text x="24" y="114" font-size="12" fill="#2b2118">(close together)</text><line x1="100" y1="262" x2="540" y2="262" stroke="#6B7280" stroke-dasharray="5 4"/><text x="100" y="256" font-size="11" fill="#6B7280">A</text><text x="540" y="256" font-size="11" fill="#6B7280">B</text><path d="M100 300 L130 298 L150 284 L170 274 L310 262 L385 274 L440 284 L500 298 L540 300 L540 312 L100 312 Z" fill="#DCFCE7" stroke="#15803D" stroke-width="3"/><text x="320" y="326" font-size="12" text-anchor="middle" fill="#2b2118">Cross-section A to B: steep on the left, gentle on the right</text></g></svg>`, cap: "Contour lines join places of equal height. Close lines mean steep slope; wide spacing means gentle slope." },
        { t: "kp", title: "Key points: reading contours", items: [
          "A **contour** joins points of equal height above sea level; the **contour interval** is the height difference between neighbouring lines.",
          "Lines close together = **steep slope**; wide apart = **gentle slope**; evenly spaced = **uniform slope**.",
          "**Spur** (ridge): contours bend like a V pointing **downhill**, towards lower ground. **Valley**: contours bend like a V pointing **uphill**, towards higher ground.",
          "**Escarpment** (cuesta): a steep scarp slope with close contours on one side and a gentle dip slope on the other.",
          "**Col or saddle**: low point between two peaks. **Conical hill**: circular contours; **plateau**: widely spaced contours at the top and close ones at the edge.",
          "Contours never cross, except on a cliff or an overhang."
        ] },
        { t: "formula", label: "Gradient", f: "Gradient = Vertical interval (VI) ÷ Horizontal equivalent (HE)", note: "Both must be in the same unit. It is usually written as 1 in n (1:n)." },
        { t: "ex", q: "Point A is 200 m and point B is 320 m above sea level. They are 3 km apart on the ground. Find the gradient.", steps: ["VI = 320 - 200 = 120 m.", "HE = 3 km = 3,000 m.", "Gradient = 120 ÷ 3,000 = 1/25."], a: "1 in 25" },
        { t: "h", x: "Direction, bearings and intervisibility" },
        { t: "kp", title: "Key points: direction", items: [
          "The eight compass points are N, NE, E, SE, S, SW, W, NW; map north is at the top unless an arrow shows otherwise.",
          "A **bearing** is the angle measured **clockwise from north**, written with three figures (e.g. 045°, 270°).",
          "**Back bearing**: add 180° if the bearing is less than 180°; subtract 180° if it is more than 180°.",
          "Grid references give **eastings first** (along the bottom, left to right), then **northings** (up the side): \"along the corridor, then up the stairs\".",
          "**Intervisibility**: two points can see each other if no higher ground lies between them on the cross-section line."
        ] },
        { t: "ex", q: "The bearing of B from A is 065°. What is the bearing of A from B?", steps: ["065° is less than 180°, so add 180°."], a: "245°" },
        { t: "ex", q: "The bearing of Q from P is 290°. Find the bearing of P from Q.", steps: ["290° is more than 180°, so subtract 180°."], a: "110°" },
        { t: "steps", title: "To draw a cross-section between two points", items: ["Draw a straight line A to B on the map and lay the edge of paper along it.", "Mark every contour crossing, with its height, on the paper edge.", "Draw a base line, mark a vertical scale of heights, and transfer the marks.", "Plot each height above its mark and join the points with a smooth line."] },
        { t: "trap", x: "In gradient, change the horizontal distance to the same unit as the height (kilometres to metres) before dividing. Also do not read bearings anticlockwise or from east: they are always clockwise from north. For area, remember to square the scale factor." },
        { t: "jamb", x: "Typical items: convert a statement scale to an RF, find ground distance from map distance, find the area of a rectangle, calculate gradient, give the bearing or back bearing of one point from another, say whether two stations are intervisible, name a landform from contour shapes, and decide the direction of river flow (rivers flow from high to low contours)." },
        { t: "recap", items: ["Ground distance = map distance × scale denominator.", "Gradient = VI ÷ HE, same units.", "Close contours are steep; V pointing downhill is a spur, uphill is a valley.", "Bearings: clockwise from north; back bearing is plus or minus 180°."] },
        { t: "mcq", items: [
          { q: "A map has a scale of 1:100,000. A road 7 cm long on the map is on the ground", o: ["0.7 km", "7 km", "70 km", "700 km"], a: 1, why: "7 × 100,000 = 700,000 cm = 7 km." },
          { q: "Contour lines that are very close together show", o: ["a gentle slope", "a steep slope", "a flat plain", "a river"], a: 1, why: "Height changes quickly over a short horizontal distance." },
          { q: "The vertical interval between two points is 50 m and the horizontal distance is 2 km. The gradient is", o: ["1 in 4", "1 in 40", "1 in 400", "1 in 25"], a: 1, why: "2 km = 2,000 m; 50 ÷ 2,000 = 1/40." },
          { q: "The back bearing of 300° is", o: ["120°", "030°", "210°", "480°"], a: 0, why: "300° is more than 180°, so subtract 180°: 120°." },
          { q: "On a contour map, V-shaped contours pointing towards higher ground indicate a", o: ["spur", "valley", "col", "summit"], a: 1, why: "Contours bend upstream, towards higher ground, to cross a valley." },
          { q: "A rectangle on a 1:50,000 map is 2 cm by 4 cm. Its area on the ground is", o: ["2 km²", "8 km²", "4 km²", "0.8 km²"], a: 0, why: "2 cm = 1 km and 4 cm = 2 km, so the area is 1 × 2 = 2 km²." }
        ] }
      ]
    }
  ]
};
