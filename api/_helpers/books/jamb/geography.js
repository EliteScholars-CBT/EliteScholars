export default {
  id: "geography",
  subject: "Geography",
  title: "Geography",
  color: "#15803D",
  tint: "#DCFCE7",
  tagline: "JAMB UTME Geography in key points: the earth, landforms, weather, maps, people and Nigeria, with labelled diagrams and worked calculations.",
  chapters: [
    {
      id: "earth-solar-system",
      title: "The Earth and the Solar System",
      goal: "After this chapter you can describe the earth's structure and movements, use latitude and longitude, and calculate time differences from longitude.",
      blocks: [
        { t: "p", x: "The earth is one of eight planets that move round the sun in the solar system. It is slightly flattened at the poles, so its shape is called an **oblate spheroid** (almost a sphere). Its movements give us day and night, the seasons and the year." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-section of the earth showing crust, mantle, outer core and inner core"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><circle cx="170" cy="150" r="125" fill="#B45309"/><circle cx="170" cy="150" r="115" fill="#FDBA74" stroke="#B45309" stroke-width="2"/><circle cx="170" cy="150" r="72" fill="#FDE68A" stroke="#B45309" stroke-width="2"/><circle cx="170" cy="150" r="34" fill="#DC2626"/><g stroke="#14532D" stroke-width="2"><line x1="170" y1="150" x2="170" y2="150"/><line x1="290" y1="60" x2="360" y2="60"/><line x1="255" y1="105" x2="360" y2="115"/><line x1="215" y1="160" x2="360" y2="175"/><line x1="185" y1="150" x2="360" y2="235"/></g><g font-size="15" fill="#2b2118"><text x="368" y="58" font-weight="bold" fill="#B45309">Crust</text><text x="368" y="76" font-size="13">thin and solid, rocky outer skin</text><text x="368" y="113" font-weight="bold" fill="#B45309">Mantle</text><text x="368" y="131" font-size="13">thick, hot, slow-flowing rock (to about 2,900 km)</text><text x="368" y="173" font-weight="bold" fill="#B45309">Outer core</text><text x="368" y="191" font-size="13">liquid iron and nickel</text><text x="368" y="233" font-weight="bold" fill="#DC2626">Inner core</text><text x="368" y="251" font-size="13">solid iron and nickel, hottest part</text></g><text x="170" y="285" text-anchor="middle" font-size="12" fill="#6B7280">Crust drawn thicker than true scale</text></g></svg>`, cap: "Layers of the earth from the surface to the centre. The crust is very thin compared with the whole earth." },
        { t: "kp", title: "Key points: structure of the earth", items: [
          "The **crust** is thinnest under the oceans (a few kilometres) and thickest under high mountains (up to about 70 km).",
          "Continental crust is mainly **sial** (silica and aluminium, lighter); oceanic crust is mainly **sima** (silica and magnesium, denser).",
          "The **mantle** is the thickest layer; its upper part is partly molten (magma source).",
          "The **core** has a liquid outer part and a solid inner part, made of iron and nickel (**nife**).",
          "Temperature and pressure increase with depth."
        ] },
        { t: "h", x: "Latitude, longitude and time" },
        { t: "table", head: ["Line", "Value", "Meaning"], rows: [
          ["Equator", "0°", "Divides the earth into northern and southern hemispheres; longest line of latitude"],
          ["Tropic of Cancer", "23½°N", "Furthest north the overhead sun reaches (21 June)"],
          ["Tropic of Capricorn", "23½°S", "Furthest south the overhead sun reaches (22 December)"],
          ["Arctic and Antarctic Circles", "66½°N and 66½°S", "Limits of the polar day and night of 24 hours"],
          ["Prime meridian", "0°", "Passes through Greenwich, London; the base for Greenwich Mean Time (GMT)"],
          ["International Date Line", "about 180°", "Crossing it westwards you add a day; crossing eastwards you lose a day"]
        ], cap: "Important lines on the globe" },
        { t: "kp", title: "Key points: latitude and longitude", items: [
          "**Latitudes** are parallel circles running east-west; they are measured in degrees north or south of the equator.",
          "**Longitudes** (meridians) run from pole to pole; they are all the same length and meet at the poles.",
          "The earth turns 360° in 24 hours, so it turns **15° in 1 hour** and **1° in 4 minutes**.",
          "Places **east** of Greenwich are **ahead** of GMT; places **west** are **behind** (the sun rises in the east first).",
          "Nigeria uses the 15°E meridian for standard time, which is GMT + 1 (West African Time)."
        ] },
        { t: "formula", label: "Time difference from longitude", f: "Time difference (hours) = Difference in longitude ÷ 15", note: "If the two places are on opposite sides of Greenwich, add their longitudes; if on the same side, subtract. The place further east has the later time." },
        { t: "ex", q: "When it is 12 noon at Greenwich, what is the time at a town on longitude 45°E?", steps: ["Difference from Greenwich = 45°.", "Time difference = 45 ÷ 15 = 3 hours.", "The town is east, so it is ahead."], a: "3:00 p.m." },
        { t: "ex", q: "Town X is on 30°W and town Y is on 60°E. When it is 2:00 p.m. at Y, what is the time at X?", steps: ["The places are on opposite sides of Greenwich: 30 + 60 = 90°.", "Time difference = 90 ÷ 15 = 6 hours.", "X is west of Y, so it is behind: 2:00 p.m. minus 6 hours."], a: "8:00 a.m. on the same day" },
        { t: "h", x: "Movements of the earth and the seasons" },
        { t: "compare", left: { title: "Rotation", items: ["Spin on its axis, west to east", "Takes about 24 hours", "Causes day and night and the apparent east-to-west movement of the sun", "Causes tides together with the moon, and deflection of winds"] }, right: { title: "Revolution", items: ["Orbit round the sun, anticlockwise", "Takes 365¼ days (leap year every 4 years)", "With the tilt of the axis, causes the seasons", "Causes the changing length of day and night through the year"] } },
        { t: "table", head: ["Date", "Event", "Overhead sun at"], rows: [
          ["21 March", "March equinox: day and night equal everywhere", "Equator"],
          ["21 June", "June solstice: longest day in the north", "Tropic of Cancer"],
          ["23 September", "September equinox: day and night equal", "Equator"],
          ["22 December", "December solstice: shortest day in the north", "Tropic of Capricorn"]
        ], cap: "The earth's axis is tilted at 23½° from the vertical and always points the same way in space" },
        { t: "kp", title: "Key points: eclipses and the moon", items: [
          "A **solar eclipse** happens when the moon passes between the sun and the earth (at new moon).",
          "A **lunar eclipse** happens when the earth lies between the sun and the moon (at full moon).",
          "The moon orbits the earth in about 27 to 29 days and shows the same face to us."
        ] },
        { t: "mnem", x: "Time: 15 degrees is 1 hour. The sun rises in the east first, so East is Ahead (add) and West is behind (subtract). Think: East = Earlier in the day." },
        { t: "trap", x: "Do not mix up rotation and revolution. Rotation gives day and night; revolution (with the tilt) gives the seasons. The seasons are NOT caused by the earth being nearer to or further from the sun." },
        { t: "jamb", x: "Typical items: time difference or local time from two longitudes, the effect of rotation (day and night) versus revolution (seasons), where the sun is overhead on a given date, the layers of the earth, and what causes an eclipse." },
        { t: "recap", items: ["Earth layers: crust, mantle, outer core, inner core.", "15° of longitude = 1 hour; east is ahead, west is behind.", "Rotation: day and night. Revolution plus tilt: seasons.", "Overhead sun: equator in March and September, Tropic of Cancer in June, Tropic of Capricorn in December."] },
        { t: "mcq", items: [
          { q: "The earth rotates through 1° of longitude in", o: ["1 minute", "4 minutes", "15 minutes", "1 hour"], a: 1, why: "360° in 24 hours is 15° per hour, which is 4 minutes per degree." },
          { q: "When it is noon at Greenwich, the time at 60°W is", o: ["4:00 p.m.", "8:00 a.m.", "4:00 a.m.", "8:00 p.m."], a: 1, why: "60 ÷ 15 = 4 hours; west is behind, so 12 noon minus 4 hours is 8:00 a.m." },
          { q: "The seasons are caused mainly by", o: ["rotation of the earth", "revolution of the earth with the tilt of its axis", "the moon's gravity", "changes in the sun's heat output"], a: 1, why: "The axis tilts 23½° and stays fixed in direction while the earth orbits the sun." },
          { q: "The sun is overhead at the Tropic of Cancer on", o: ["21 March", "21 June", "23 September", "22 December"], a: 1, why: "The June solstice is when the northern hemisphere leans most towards the sun." },
          { q: "Which layer of the earth is liquid?", o: ["Crust", "Mantle", "Outer core", "Inner core"], a: 2, why: "The outer core is molten iron and nickel; the inner core is solid because of the great pressure." }
        ] }
      ]
    },
    {
      id: "rocks-landforms",
      title: "Rocks, Earth Movements and Weathering",
      goal: "After this chapter you can classify rocks, explain folding, faulting and volcanoes, and describe the types of weathering.",
      blocks: [
        { t: "p", x: "A rock is a natural mass of one or more minerals. Rocks are grouped by how they were formed. Forces inside the earth push, pull and break the crust to make mountains and valleys, while weathering at the surface slowly breaks rocks down." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rock cycle: igneous, sedimentary and metamorphic rocks linked by weathering, heat and pressure, and melting"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><defs><marker id="rc" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#14532D"/></marker></defs><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="240" y="24" width="160" height="50" rx="12" fill="#FECACA" stroke="#DC2626" stroke-width="3"/><text x="320" y="55" font-size="16" font-weight="bold" fill="#7F1D1D">Magma</text><rect x="40" y="130" width="160" height="56" rx="12" fill="#FDE68A" stroke="#B45309" stroke-width="3"/><text x="120" y="154" font-size="16" font-weight="bold" fill="#B45309">Igneous</text><text x="120" y="174" font-size="12" fill="#2b2118">granite, basalt</text><rect x="440" y="130" width="160" height="56" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><text x="520" y="154" font-size="16" font-weight="bold" fill="#1D4ED8">Sedimentary</text><text x="520" y="174" font-size="12" fill="#2b2118">sandstone, limestone</text><rect x="240" y="226" width="160" height="50" rx="12" fill="#DCFCE7" stroke="#15803D" stroke-width="3"/><text x="320" y="248" font-size="16" font-weight="bold" fill="#15803D">Metamorphic</text><text x="320" y="266" font-size="12" fill="#2b2118">marble, slate, gneiss</text><g stroke="#14532D" stroke-width="2.5" fill="none" marker-end="url(#rc)"><path d="M250 74 L150 128"/><path d="M200 158 L436 158"/><path d="M500 188 L400 236"/><path d="M130 188 L240 240"/><path d="M80 130 C 90 80, 200 40, 236 46" stroke-dasharray="5 4"/><path d="M570 130 C 560 80, 450 40, 404 46" stroke-dasharray="5 4"/><path d="M270 226 C 240 190, 230 120, 300 80" stroke-dasharray="5 4"/></g><g font-size="12" fill="#2b2118"><text x="165" y="92">cooling</text><text x="320" y="150">weathering, erosion, deposition</text><text x="476" y="222">heat and</text><text x="476" y="236">pressure</text><text x="152" y="228">heat and pressure</text><text x="120" y="60" fill="#7F1D1D">melting</text><text x="535" y="60" fill="#7F1D1D">melting</text></g></g></svg>`, cap: "The rock cycle. Solid lines are the main routes; dashed lines show any rock melting back to magma." },
        { t: "table", head: ["Type", "How formed", "Features", "Examples"], rows: [
          ["Igneous", "Cooling and hardening of magma or lava", "Hard, crystalline, no layers or fossils. **Intrusive** (cooled underground, large crystals); **extrusive** (cooled on the surface, tiny crystals)", "Granite (intrusive), basalt (extrusive)"],
          ["Sedimentary", "Layers of sediment compressed and cemented; some from plant or animal remains or chemical deposits", "Layered (bedding planes), often contain fossils, usually softer", "Sandstone, clay, shale, limestone, coal"],
          ["Metamorphic", "Existing rocks changed by great heat and pressure without melting", "Hard, often banded or foliated, no fossils", "Marble, slate, quartzite, gneiss"]
        ], cap: "The three rock groups" },
        { t: "table", head: ["Original rock", "Becomes"], rows: [["Limestone", "Marble"], ["Shale or clay", "Slate"], ["Sandstone", "Quartzite"], ["Granite", "Gneiss"], ["Coal", "Anthracite (and graphite)"]], cap: "Common metamorphic changes" },
        { t: "kp", title: "Key points: intrusive igneous forms", items: [
          "**Batholith**: huge dome of granite cooled deep underground.",
          "**Dyke**: magma cooled in a vertical crack that cuts across the bedding.",
          "**Sill**: magma cooled in a horizontal sheet between layers.",
          "Fossil fuels (coal, oil, gas) and useful rocks such as limestone are found in **sedimentary** rocks, not igneous ones."
        ] },
        { t: "h", x: "Earth movements" },
        { t: "kp", title: "Key points: folding and faulting", items: [
          "**Folding** happens when compression bends rock layers: an upfold is an **anticline**, a downfold is a **syncline**.",
          "Fold mountains are young and high: the Himalayas, Alps, Rockies and Andes.",
          "**Faulting** happens when rock breaks and the two sides move. In a **normal fault** tension pulls blocks apart; in a **reverse fault** compression pushes one block over the other.",
          "A **rift valley** is a block dropped between two parallel faults (the East African Rift, the Rhine valley).",
          "A **block mountain** (horst) is a block left standing between faults (the Vosges and Black Forest).",
          "The **plate tectonics** idea says the crust is split into plates that move; earthquakes and volcanoes cluster at plate boundaries."
        ] },
        { t: "kp", title: "Key points: volcanoes and earthquakes", items: [
          "A **volcano** is a vent through which lava, ash and gases reach the surface; the bowl at the top is the **crater**.",
          "Types by activity: **active** (erupts now, e.g. Mount Etna), **dormant** (quiet but may erupt), **extinct** (no longer erupts).",
          "Cone shapes: **shield** (gentle slopes, runny basalt lava), **composite** (steep, alternating ash and lava layers), **cinder** (small, loose ash).",
          "Mount Cameroon, near Nigeria, is an active volcano in West Africa.",
          "An **earthquake** is a shaking of the crust; the point of origin below ground is the **focus** and the point directly above on the surface is the **epicentre**. It is measured with a **seismograph**."
        ] },
        { t: "h", x: "Weathering" },
        { t: "def", term: "Weathering", x: "The breaking down of rocks where they lie, by weather, water, plants and animals, without any transport. Erosion, by contrast, involves removal by a moving agent." },
        { t: "compare", left: { title: "Physical (mechanical)", items: ["Rock breaks without changing its minerals", "**Exfoliation**: daily heating and cooling makes outer layers peel (hot deserts, granite domes)", "**Frost action**: water freezes in cracks and expands (cold climates)", "**Block disintegration** and pressure release"] }, right: { title: "Chemical and biological", items: ["Minerals change or dissolve", "**Carbonation**: rain with carbon dioxide dissolves limestone", "**Oxidation**: iron compounds rust, giving red colours", "**Hydrolysis** of feldspar to clay", "Biological: roots wedge cracks, burrowing animals, humus acids"] } },
        { t: "trap", x: "Weathering is not erosion. If no transport is involved, it is weathering. Also remember that chemical weathering is fastest in hot, wet climates (such as southern Nigeria), while frost action needs freezing temperatures." },
        { t: "jamb", x: "Typical items: match a rock with its group (granite, sandstone, marble), name the metamorphic form of a rock, identify the fold or fault landform, say which landform is a block mountain or rift valley, the difference between active and extinct volcanoes, and the type of weathering that dissolves limestone." },
        { t: "recap", items: ["Igneous, sedimentary and metamorphic rocks are linked in the rock cycle.", "Fossils and coal occur in sedimentary rocks.", "Folds: anticline and syncline; faults make rift valleys and block mountains.", "Weathering is breakdown in place: physical, chemical, biological."] },
        { t: "mcq", items: [
          { q: "Marble is formed from", o: ["sandstone", "limestone", "shale", "granite"], a: 1, why: "Heat and pressure change limestone into marble." },
          { q: "Which rock type usually contains fossils?", o: ["Igneous", "Metamorphic", "Sedimentary", "Basalt"], a: 2, why: "Remains of living things were buried in the layers of sediment; igneous and metamorphic processes would destroy them." },
          { q: "A block of land that has sunk between two parallel faults is a", o: ["horst", "rift valley", "anticline", "batholith"], a: 1, why: "The sunken block forms a rift valley; a raised block is a horst or block mountain." },
          { q: "The peeling of rock surfaces due to daily heating and cooling is", o: ["carbonation", "oxidation", "exfoliation", "hydrolysis"], a: 2, why: "Exfoliation is a physical weathering process in hot dry areas." },
          { q: "An upfold in rock layers is called a(n)", o: ["syncline", "anticline", "fault", "sill"], a: 1, why: "Anticlines are arches (upfolds) and synclines are troughs (downfolds)." }
        ] }
      ]
    },
    {
      id: "denudation-landforms",
      title: "Denudation: Rivers, Wind, Ice and Waves",
      goal: "After this chapter you can name the processes of erosion and the landforms made by rivers, wind, glaciers and waves.",
      blocks: [
        { t: "p", x: "Denudation is the wearing away of the land surface. Moving water, wind, ice and waves pick up loose material (erosion), carry it (transport) and drop it (deposition), making characteristic landforms in each environment." },
        { t: "kp", title: "Key points: how a river works", items: [
          "Erosion: **hydraulic action** (force of water), **abrasion** or corrasion (rocks scraping the bed), **attrition** (stones breaking each other into smaller, rounder pieces), **solution** (dissolving rock).",
          "Transport: **traction** (rolling large stones), **saltation** (bouncing), **suspension** (fine silt carried in the water), **solution**.",
          "Deposition happens when the river slows: on the inside of bends, at the mouth, and when the water volume falls.",
          "A river is a strong eroder when its volume and speed are high, especially in flood."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Long profile of a river from source in the highlands to mouth at the sea, divided into upper, middle and lower courses with typical landforms"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><path d="M40 70 C 120 74, 160 110, 220 150 C 260 176, 300 190, 380 212 C 460 230, 520 236, 600 240" fill="none" stroke="#1D4ED8" stroke-width="5"/><path d="M40 70 L40 262 L600 262 L600 240 C 520 236, 460 230, 380 212 C 300 190, 260 176, 220 150 C 160 110, 120 74, 40 70 Z" fill="#DCFCE7" stroke="none" opacity="0.7"/><line x1="213" y1="40" x2="213" y2="262" stroke="#6B7280" stroke-dasharray="5 4"/><line x1="410" y1="40" x2="410" y2="262" stroke="#6B7280" stroke-dasharray="5 4"/><g text-anchor="middle" font-size="15" font-weight="bold" fill="#14532D"><text x="125" y="34">UPPER COURSE</text><text x="312" y="34">MIDDLE COURSE</text><text x="508" y="34">LOWER COURSE</text></g><g font-size="12.5" fill="#2b2118"><text x="46" y="56">Source (highlands)</text><text x="54" y="228">V-shaped valley, rapids,</text><text x="54" y="244">waterfalls, gorges,</text><text x="54" y="260">interlocking spurs</text><text x="222" y="228">Wider valley, meanders,</text><text x="222" y="244">flood plain begins,</text><text x="222" y="260">tributaries join</text><text x="418" y="196">Wide flood plain, ox-bow lakes,</text><text x="418" y="212">levees, delta or estuary</text><text x="500" y="278" text-anchor="middle" fill="#1D4ED8" font-weight="bold">Mouth (sea)</text></g><text x="22" y="170" font-size="12" fill="#6B7280" transform="rotate(-90 22 170)">Height</text><text x="320" y="288" text-anchor="middle" font-size="12" fill="#6B7280">Distance from source</text></g></svg>`, cap: "Long profile of a river: steep and erosive near the source, gentle and depositional near the mouth." },
        { t: "table", head: ["Course", "Main work", "Landforms"], rows: [
          ["Upper", "Vertical erosion (down-cutting)", "V-shaped valley, interlocking spurs, waterfall and plunge pool, rapids, gorge"],
          ["Middle", "Lateral erosion and transport", "Meanders, river cliff and slip-off slope, wider valley"],
          ["Lower", "Deposition", "Flood plain, ox-bow lake, levee, delta, estuary"]
        ], cap: "Landforms along a river" },
        { t: "kp", title: "Key points: river landforms", items: [
          "**Waterfall**: water drops over a band of hard rock lying above soft rock which wears away faster; Niagara and Victoria Falls are famous; Nigeria has Kwa Falls (Cross River State) and Erin-Ijesha (Osun State).",
          "**Meander**: a bend; erosion on the outside (river cliff), deposition on the inside (slip-off slope).",
          "**Ox-bow lake**: a meander cut off when the river breaks through the narrow neck.",
          "**Levee**: raised bank built from silt dropped when a river floods.",
          "**Delta**: a fan of deposited silt at the mouth where the river slows; the Niger Delta is a major example. Types: arcuate (fan-shaped, Nile), bird's foot (Mississippi), cuspate.",
          "An **estuary** is a wide river mouth drowned by the sea, where tides remove silt (Thames)."
        ] },
        { t: "h", x: "Wind in hot deserts" },
        { t: "kp", title: "Key points: desert landforms", items: [
          "Processes: **deflation** (blowing away loose sand and dust), **abrasion** (sand-blasting rocks) and **attrition**.",
          "**Mushroom rock** (pedestal rock): rock cut thinner at the base, where wind-blown sand is heaviest.",
          "**Yardang**: ridge cut along the wind direction; **zeugen**: tabular rock ridge with softer layers cut away.",
          "**Inselberg**: isolated hill of resistant rock standing above a plain (Zuma Rock near Abuja is a well-known Nigerian example).",
          "**Barchan**: crescent sand dune with horns pointing away from the wind; **seif** (longitudinal) dunes lie parallel to the wind.",
          "**Loess**: fine wind-blown silt deposited far from the desert, forming fertile soil."
        ] },
        { t: "h", x: "Glaciers and waves" },
        { t: "compare", left: { title: "Glacial erosion landforms", items: ["**Cirque (corrie)**: armchair hollow where the ice began", "**Arete**: sharp ridge between two cirques", "**Pyramidal peak**: horn from three or more cirques", "**U-shaped valley** with a flat floor and steep sides", "**Hanging valley** and waterfall above the main valley"] }, right: { title: "Glacial deposition landforms", items: ["**Moraine**: rock debris (lateral, medial, terminal)", "**Drumlin**: smooth egg-shaped mound of till", "**Erratic**: boulder moved far from its source", "**Esker**: winding ridge of sand and gravel left by a stream under the ice"] } },
        { t: "kp", title: "Key points: coastal landforms", items: [
          "Wave erosion: hydraulic action, abrasion, attrition, solution. It makes **cliffs** with a **wave-cut platform** at the base.",
          "Sequence on a headland: **crack, cave, arch, stack, stump**.",
          "Deposition forms **beaches**; a **spit** is a ridge of sand joined to land at one end; a **bar** closes a bay and may form a **lagoon** (as along the Lagos coast); a **tombolo** joins an island to the mainland.",
          "**Limestone (karst) scenery**: swallow holes, caves, **stalactites** (hang down) and **stalagmites** (grow up) from dripping calcium carbonate."
        ] },
        { t: "mnem", x: "Stalactites hold TIGHT to the ceiling; stalagmites MIGHT reach it from the floor. Headland sequence: Crack, Cave, Arch, Stack, Stump." },
        { t: "trap", x: "A U-shaped valley is made by a glacier, a V-shaped valley by a river. Ox-bow lakes and deltas are depositional features, not erosional ones. Do not confuse an estuary (silt carried away) with a delta (silt built up)." },
        { t: "jamb", x: "Typical items: name the landform from a description (ox-bow lake, arete, stack, barchan), say which course of a river a feature belongs to, identify the process (abrasion, deflation), or pick the correct sequence of coastal landforms." },
        { t: "recap", items: ["River: erosion upstream, deposition downstream.", "Upper course: V-valley, waterfall; middle: meander; lower: flood plain, ox-bow, delta.", "Wind: deflation, abrasion; barchans, mushroom rocks, inselbergs.", "Ice: cirque, arete, U-valley, moraine. Sea: cave, arch, stack, spit."] },
        { t: "mcq", items: [
          { q: "An ox-bow lake is found in the", o: ["source region", "upper course", "lower course of a river", "glacial valley"], a: 2, why: "Big meanders and cut-offs develop on the flat flood plain of the lower course." },
          { q: "Blowing away of loose surface material by wind is", o: ["abrasion", "deflation", "attrition", "traction"], a: 1, why: "Deflation removes loose sand and dust; abrasion is the scraping action of wind-blown grains." },
          { q: "The correct order of landforms on a retreating headland is", o: ["arch, cave, stack, stump", "cave, crack, arch, stack", "crack, cave, arch, stack", "stack, arch, cave, crack"], a: 2, why: "A crack widens to a cave, the cave breaks through to form an arch, then the arch falls leaving a stack." },
          { q: "A crescent-shaped sand dune is a", o: ["seif", "barchan", "yardang", "loess"], a: 1, why: "A barchan has horns pointing downwind." },
          { q: "Which of these is a landform of glacial deposition?", o: ["Arete", "Cirque", "Drumlin", "Hanging valley"], a: 2, why: "A drumlin is a mound of till; the others are made by erosion." }
        ] }
      ]
    }
  ]
};
