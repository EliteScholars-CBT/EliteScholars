export default {
  id: "economics",
  subject: "Economics",
  title: "Economics",
  color: "#7C3AED",
  tint: "#EDE9FE",
  tagline: "JAMB UTME Economics in key points: definitions, formulas, diagrams and practice for every repeated topic.",
  chapters: [
    {
      id: "elasticity-utility",
      title: "Elasticity, Utility and Consumer Behaviour",
      goal: "After this chapter you can calculate and interpret price, income and cross elasticity and explain total and marginal utility.",
      blocks: [
        { t: "p", x: "Elasticity measures how strongly buyers or sellers respond to a change. It is one of the most calculated topics in JAMB Economics, so learn the formulas and the meaning of each answer." },
        { t: "formula", label: "Elasticity formulas", f: "PED = % change in quantity demanded / % change in price;  YED = % change in quantity demanded / % change in income;  XED = % change in quantity of A / % change in price of B;  PES = % change in quantity supplied / % change in price", note: "Ignore the minus sign for PED when comparing size. Percentage change = (change / original) × 100." },
        { t: "table", head: ["PED value", "Name", "Meaning", "Example"], rows: [
          ["Greater than 1", "Elastic", "Quantity changes proportionally more than price", "Luxuries, goods with many substitutes"],
          ["Less than 1", "Inelastic", "Quantity changes proportionally less than price", "Salt, petrol, medicine"],
          ["Equal to 1", "Unitary", "Equal proportional change", "-"],
          ["0", "Perfectly inelastic", "Quantity does not change at all", "Life-saving drug"],
          ["Infinity", "Perfectly elastic", "Any price rise ends demand", "Product in perfect competition"]
        ], cap: "Price elasticity of demand" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two demand curves: a flat elastic curve and a steep inelastic curve"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g stroke="#2b2118" stroke-width="2"><line x1="70" y1="230" x2="290" y2="230"/><line x1="70" y1="230" x2="70" y2="40"/><line x1="370" y1="230" x2="590" y2="230"/><line x1="370" y1="230" x2="370" y2="40"/></g><line x1="90" y1="110" x2="270" y2="170" stroke="#7C3AED" stroke-width="4"/><line x1="440" y1="60" x2="500" y2="210" stroke="#E4572E" stroke-width="4"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><text x="180" y="30" fill="#7C3AED">Elastic demand (flat)</text><text x="480" y="30" fill="#E4572E">Inelastic demand (steep)</text><text x="180" y="254" fill="#2b2118">Quantity</text><text x="480" y="254" fill="#2b2118">Quantity</text><text x="44" y="140" fill="#2b2118">Price</text><text x="344" y="140" fill="#2b2118">Price</text><text x="180" y="200" font-weight="normal" fill="#8a7a66">small price change, big quantity change</text><text x="520" y="130" font-weight="normal" fill="#8a7a66">big price change,</text><text x="520" y="148" font-weight="normal" fill="#8a7a66">small quantity change</text></g></svg>`, cap: "A flatter demand curve is more elastic; a steeper one is more inelastic." },
        { t: "ex", q: "When the price of a good rises from ₦50 to ₦60, quantity demanded falls from 200 to 160. Find the price elasticity of demand.", steps: ["% change in price = 10/50 × 100 = 20%.", "% change in quantity = 40/200 × 100 = 20%.", "PED = 20/20 = 1."], a: "PED = 1 (unitary elasticity)" },
        { t: "ex", q: "A 10% rise in income raises demand for a good by 25%. Find the income elasticity and classify the good.", steps: ["YED = 25/10 = 2.5.", "It is positive and greater than 1."], a: "YED = 2.5: a normal good, and a luxury" },
        { t: "kp", title: "Key points: elasticity", items: [
          "**Factors for PED:** availability of substitutes, necessity or luxury, share of income spent, time period and habit.",
          "**YED:** positive for normal goods; negative for inferior goods (cheap cassava flour, used clothes); above 1 for luxuries.",
          "**XED:** positive for substitutes (Peak and Cowbell milk); negative for complements (car and petrol); zero for unrelated goods.",
          "**Total revenue rule:** if demand is elastic, a **price fall raises** total revenue; if inelastic, a **price rise raises** total revenue.",
          "A **tax on an inelastic good** raises more revenue because buyers do not cut back; producers pass most of the tax to consumers.",
          "**PES** is higher when producers have spare capacity, stocks are available and the time period is long; farm products are inelastic in the short run."
        ] },
        { t: "h", x: "Utility and consumer equilibrium" },
        { t: "kp", title: "Key points: utility", items: [
          "**Utility** is the satisfaction from consuming a good. **Total utility (TU)** is the total satisfaction; **marginal utility (MU)** is the extra satisfaction from one more unit.",
          "**Law of diminishing marginal utility:** as more of a good is consumed, the extra satisfaction from each additional unit falls.",
          "Total utility rises while MU is positive, reaches its maximum when MU = 0 and falls when MU is negative.",
          "**Consumer equilibrium (one good):** the consumer buys until marginal utility equals price (MU = P). For several goods: MU₁/P₁ = MU₂/P₂.",
          "**Consumer surplus** is the difference between what a consumer is willing to pay and what is actually paid.",
          "**Diamond-water paradox:** water has high total utility but low marginal utility (it is plentiful), so its price is low."
        ] },
        { t: "table", head: ["Units consumed", "Total utility", "Marginal utility"], rows: [
          ["1", "20", "20"],
          ["2", "36", "16"],
          ["3", "48", "12"],
          ["4", "56", "8"],
          ["5", "60", "4"],
          ["6", "60", "0"],
          ["7", "56", "-4"]
        ], cap: "Diminishing marginal utility: MU falls as units rise; TU is greatest where MU = 0 (the 6th unit)." },
        { t: "ex", q: "From the table, find the marginal utility of the 4th unit and the point of satiety.", steps: ["MU of 4th = TU₄ - TU₃ = 56 - 48 = 8.", "Satiety is where MU = 0, at the 6th unit."], a: "MU = 8; satiety at 6 units (TU = 60)" },
        { t: "trap", x: "Elasticity is a ratio of percentage changes, not changes in raw numbers. A steep demand curve is not automatically inelastic everywhere: elasticity varies along a straight-line curve. Also, MU is not TU: when TU is at its maximum, MU is zero, not maximum." },
        { t: "jamb", x: "Expect a PED or YED calculation, naming elastic or inelastic from a value, the sign of XED for substitutes or complements, the effect of price change on revenue, the factors of elasticity and the MU and TU relationship." },
        { t: "recap", items: ["PED = %ΔQ / %ΔP.", "Elastic if above 1; inelastic if below 1.", "Substitutes: XED positive; complements: negative.", "TU is maximum where MU = 0."] },
        { t: "mcq", items: [
          { q: "If a price rise causes a more than proportionate fall in quantity demanded, demand is", o: ["elastic", "inelastic", "unitary", "perfectly inelastic"], a: 0, why: "PED is greater than 1." },
          { q: "A negative cross elasticity of demand between two goods shows they are", o: ["complements", "substitutes", "inferior", "unrelated"], a: 0, why: "A price rise of one reduces demand for the other." },
          { q: "Total utility is highest when marginal utility is", o: ["zero", "maximum", "negative", "rising"], a: 0, why: "Beyond that, extra units reduce total satisfaction." },
          { q: "A rise in income lowers demand for a good. It is a(n)", o: ["inferior good", "luxury", "complement", "substitute"], a: 0, why: "Negative income elasticity marks an inferior good." }
        ] }
      ]
    },
    {
      id: "population-labour",
      title: "Population, Labour, Wages and Unemployment",
      goal: "After this chapter you can explain population concepts, the labour market, wage determination and the types and effects of unemployment.",
      blocks: [
        { t: "p", x: "People are both the producers and the consumers in an economy. JAMB asks about population size and structure, the supply and demand for labour, trade unions and unemployment." },
        { t: "kp", title: "Key points: population", items: [
          "**Population** is the total number of people living in an area. A **census** counts them; Nigeria's population is among the largest in Africa.",
          "**Birth rate** and **death rate** are measured per 1000 people per year. **Natural increase** = birth rate - death rate. **Migration** (immigration and emigration) also changes the total.",
          "**Optimum population** is the size that gives the highest output per head. **Over-population** is when the population is too large for resources (low output per head); **under-population** is when it is too small.",
          "**Dependency ratio:** the number of dependants (children under 15 and old people over 64) per 100 working-age people. A high ratio burdens the working population.",
          "**Population pyramid:** a broad base shows a young, fast-growing population (typical of developing countries); a narrow base shows ageing.",
          "**Causes of rapid growth:** high birth rate, falling death rate (better health care), early marriage and a preference for large families.",
          "**Effects:** pressure on food, housing, schools and jobs; but also a larger market and labour force."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid with a wide base narrowing to a small top, with age bands from 0 to 80 plus"><rect x="14" y="10" width="612" height="270" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" text-anchor="middle"><rect x="320" y="228" width="1" height="1"/><rect x="170" y="215" width="300" height="26" fill="#7C3AED"/><rect x="195" y="187" width="250" height="26" fill="#8B5CF6"/><rect x="225" y="159" width="190" height="26" fill="#A78BFA"/><rect x="250" y="131" width="140" height="26" fill="#C4B5FD"/><rect x="275" y="103" width="90" height="26" fill="#DDD6FE"/><rect x="295" y="75" width="50" height="26" fill="#EDE9FE" stroke="#7C3AED"/><text x="320" y="232" fill="#fff" font-weight="bold">0 - 14</text><text x="320" y="204" fill="#fff" font-weight="bold">15 - 29</text><text x="320" y="176" fill="#fff" font-weight="bold">30 - 44</text><text x="320" y="148" font-weight="bold">45 - 59</text><text x="320" y="120" font-weight="bold">60 - 74</text><text x="320" y="92" font-weight="bold">75+</text><text x="90" y="232" text-anchor="start" fill="#7C3AED" font-weight="bold">Wide base: many young</text><text x="490" y="92" text-anchor="start" fill="#7C3AED" font-weight="bold">Narrow top: few old</text><text x="320" y="268" font-weight="bold" fill="#7C3AED">Age groups (years): typical developing-country pyramid</text></g></svg>`, cap: "A wide base shows many children and a high birth rate; this means a high dependency ratio." },
        { t: "h", x: "The labour market" },
        { t: "kp", title: "Key points: labour and wages", items: [
          "**Labour force** (working population) is everyone aged 15 to 64 who is able and willing to work. Students, children, retirees and housewives are not part of it.",
          "**Occupational distribution:** primary (farming, fishing, mining), secondary (manufacturing, construction), tertiary (services: banking, teaching, transport). Developing countries have most workers in the primary sector.",
          "**Wage** is the reward for labour. **Nominal wage** is the money received; **real wage** is what the money can buy (nominal wage adjusted for prices).",
          "**Wage differences** arise from skill and training, danger, risk, bargaining power and the supply of that kind of labour.",
          "**Trade unions** bargain for pay and conditions. **Collective bargaining** is negotiation between unions and employers. Examples: NLC (Nigeria Labour Congress) and ASUU for university staff. Weapons: strikes and go-slow.",
          "**Labour mobility:** geographical (moving place) and occupational (changing job). It is limited by cost, family ties, lack of skills and housing.",
          "**Division of labour** (specialisation) raises output but can cause boredom, over-dependence and unemployment when machines replace workers."
        ] },
        { t: "ex", q: "A worker's money wage rises by 10% while prices rise by 15%. What happens to the real wage?", steps: ["Real wage rises only if the money wage rises faster than prices.", "Here prices rose faster."], a: "The real wage falls (about 4.3%)" },
        { t: "h", x: "Unemployment" },
        { t: "table", head: ["Type", "Cause", "Example"], rows: [
          ["Structural", "Decline of an industry or a mismatch of skills", "Textile workers after factory closures"],
          ["Cyclical (demand-deficient)", "Fall in total demand during recession", "Factory layoffs in a slump"],
          ["Frictional", "Time taken to move between jobs", "A graduate searching for a first job"],
          ["Seasonal", "Work depends on the time of year", "Farm workers in the off-season"],
          ["Technological", "Machines replace workers", "Automated production lines"],
          ["Disguised (underemployment)", "More workers than needed, adding no extra output", "Extra workers on a small family farm"]
        ], cap: "Types of unemployment" },
        { t: "kp", title: "Key points: unemployment", items: [
          "**Unemployment rate** = (number unemployed / labour force) × 100.",
          "**Effects:** lost output, falling income and demand, higher crime, poverty and brain drain.",
          "**Solutions:** skill acquisition and entrepreneurship, support for small businesses, agriculture and industrial development, vocational education, labour-intensive public works, a stable economy and job matching.",
          "**Full employment** does not mean zero unemployment; frictional and seasonal unemployment remain."
        ] },
        { t: "ex", q: "A country has a labour force of 80 million and 12 million are unemployed. Find the unemployment rate.", steps: ["12/80 × 100."], a: "15%" },
        { t: "trap", x: "Unemployed does not mean not working: only people who want and are able to work, and are looking for a job, count as unemployed. A retired person or a full-time student is outside the labour force. And a rise in money wage is not a rise in real wage if prices rise faster." },
        { t: "jamb", x: "Expect optimum population, dependency ratio, a population pyramid, real versus nominal wage, a trade union function, a type of unemployment and a measure to reduce unemployment." },
        { t: "recap", items: ["Natural increase = birth rate - death rate.", "Real wage = what the money wage can buy.", "Unemployment rate = unemployed ÷ labour force × 100.", "Types: structural, cyclical, frictional, seasonal, technological."] },
        { t: "mcq", items: [
          { q: "The population that gives the highest output per head is called", o: ["optimum population", "over-population", "dependent population", "working population"], a: 0, why: "That is the definition of optimum population." },
          { q: "Unemployment caused by a fall in total demand during a recession is", o: ["cyclical", "frictional", "seasonal", "structural"], a: 0, why: "It follows the business cycle." },
          { q: "Real wage refers to", o: ["the purchasing power of money wage", "the wage paid in cash", "the wage in dollars", "wages agreed by a union"], a: 0, why: "It adjusts the money wage for price changes." },
          { q: "Many workers in a small family farm adding nothing to output is", o: ["disguised unemployment", "frictional unemployment", "seasonal unemployment", "cyclical unemployment"], a: 0, why: "Extra labour has zero marginal product." }
        ] }
      ]
    },
    {
      id: "agriculture-industry-development",
      title: "Agriculture, Industry, Energy and Economic Development",
      goal: "After this chapter you can discuss Nigerian agriculture, industrialisation, the oil and gas sector, development planning and its problems.",
      blocks: [
        { t: "p", x: "Agriculture, industry and energy are the main productive sectors of the Nigerian economy. Learn the problems of each sector with one practical solution so you can answer short-answer-style questions." },
        { t: "kp", title: "Key points: agriculture", items: [
          "Agriculture supplies **food**, **raw materials** for industry, **jobs** (a large share of workers) and **foreign exchange** (cocoa, rubber, palm produce, groundnut and cotton).",
          "**Subsistence farming** (food for the family) uses simple tools and small farms; **commercial farming** produces for sale on a larger scale.",
          "**Problems:** land tenure and fragmentation, poor storage and roads, inadequate credit, pests and disease, unreliable rainfall and weak extension services, urban drift of the young, insecurity in some areas, and unstable prices.",
          "**Solutions:** land reform, irrigation, credit and insurance, mechanisation, improved seeds, storage and processing, extension services and guaranteed prices.",
          "**Marketing boards** (formerly cocoa, groundnut, palm produce) once bought produce at fixed prices to stabilise farmers' income; they were scrapped in 1986 under the Structural Adjustment Programme.",
          "**Agricultural programmes** include Operation Feed the Nation (OFN), the Green Revolution, DFRRI, ADPs and the Anchor Borrowers' Programme."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three sectors of an economy: primary raw materials, secondary manufacturing, tertiary services as flowing steps"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><rect x="30" y="60" width="170" height="130" rx="14" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="115" y="92" fill="#065F46">PRIMARY</text><text x="115" y="118" font-weight="normal" fill="#2b2118">farming, fishing,</text><text x="115" y="138" font-weight="normal" fill="#2b2118">mining, oil drilling</text><text x="115" y="170" font-weight="normal" fill="#8a7a66">raw materials</text><rect x="235" y="60" width="170" height="130" rx="14" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="92" fill="#B45309">SECONDARY</text><text x="320" y="118" font-weight="normal" fill="#2b2118">manufacturing,</text><text x="320" y="138" font-weight="normal" fill="#2b2118">construction, refining</text><text x="320" y="170" font-weight="normal" fill="#8a7a66">finished goods</text><rect x="440" y="60" width="170" height="130" rx="14" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="525" y="92" fill="#7C3AED">TERTIARY</text><text x="525" y="118" font-weight="normal" fill="#2b2118">banking, teaching,</text><text x="525" y="138" font-weight="normal" fill="#2b2118">transport, health</text><text x="525" y="170" font-weight="normal" fill="#8a7a66">services</text></g><g fill="#2b2118" stroke="#2b2118" stroke-width="3"><path d="M200 125 H231"/><polygon points="233,125 222,118 222,132"/><path d="M405 125 H436"/><polygon points="438,125 427,118 427,132"/></g><text x="320" y="232" font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="middle" fill="#2b2118">Developed economies have most workers in the tertiary sector.</text></svg>`, cap: "The three sectors: raw materials are processed into goods, which are then supported by services." },
        { t: "h", x: "Industry" },
        { t: "kp", title: "Key points: industrialisation", items: [
          "**Industrialisation** is the growth of manufacturing and processing. It raises incomes, creates jobs, adds value to raw materials and cuts dependence on imports.",
          "**Import substitution industrialisation (ISI):** producing at home goods that were imported (cement, textiles, beverages). **Export promotion:** producing for foreign markets.",
          "**Problems of industry in Nigeria:** poor and unreliable power supply, poor roads and ports, high cost of capital, low demand for local products, smuggling and dumping, multiple taxes, shortage of skilled workers, low technology and policy inconsistency.",
          "**Solutions:** steady electricity, improved infrastructure, cheap credit, incentives for local content, skills training, tariff and anti-dumping protection and special economic zones.",
          "**Types of industry:** extractive (oil, mining), manufacturing, construction, and distributive services.",
          "**Development institutions:** Bank of Industry (BOI), the Nigerian Export Promotion Council (NEPC), Standards Organisation of Nigeria (SON), the Small and Medium Enterprises Development Agency (SMEDAN), the Nigerian Export-Import Bank (NEXIM)."
        ] },
        { t: "h", x: "Energy and the oil and gas sector" },
        { t: "kp", title: "Key points: energy and oil", items: [
          "Nigeria is a leading oil producer in Africa and a member of **OPEC** (since 1971). Oil provides most government revenue and foreign exchange earnings.",
          "**Upstream** is exploration and production; **midstream** is transport and storage; **downstream** is refining and distribution.",
          "**Sources of energy:** crude oil, natural gas, coal, hydro-electric power (Kainji, Jebba, Shiroro), solar, wind and biomass.",
          "**Problems of the oil sector:** over-dependence on oil (Dutch disease), price fluctuations, pipeline vandalism, oil theft, spills and pollution in the Niger Delta, gas flaring and reliance on imported refined products.",
          "**Remedies:** diversify the economy, repair and build refineries, curb theft, compensate and clean up polluted areas, and invest in gas and renewables."
        ] },
        { t: "h", x: "Economic development and planning" },
        { t: "kp", title: "Key points: development", items: [
          "**Economic growth** is a rise in real national output over time. **Economic development** is growth plus better living standards (health, education, equality).",
          "**Indicators of development:** GDP per capita, life expectancy, literacy, access to clean water and the **Human Development Index (HDI)**.",
          "**Characteristics of underdeveloped countries:** low income per head, heavy reliance on agriculture and primary exports, high population growth, poor infrastructure, unemployment and unequal income distribution.",
          "**Development planning** sets targets and allocates resources over a period: Nigeria's plans included the 1962-68 plan, the Structural Adjustment Programme (1986), rolling plans, Vision 20:2020 and the Economic Recovery and Growth Plan.",
          "**Problems of planning:** inaccurate data, corruption, policy discontinuity, lack of funds and skilled planners, political instability.",
          "**Sources of finance for development:** taxes, borrowing, foreign aid, foreign direct investment and savings."
        ] },
        { t: "ex", q: "Distinguish between economic growth and economic development.", steps: ["Growth is the rise in output (GDP) over time.", "Development includes growth plus improvements in welfare, such as health, education and reduced poverty."], a: "Growth is a quantitative rise in output; development is growth plus better quality of life" },
        { t: "trap", x: "Economic growth is not the same as development: GDP can rise while most people stay poor. Do not mix up primary (raw materials) with secondary (manufacturing) production. And import substitution is not the same as banning imports: it is building local industries so the goods are made at home." },
        { t: "jamb", x: "Expect problems and solutions of agriculture and industry, the meaning of import substitution, upstream and downstream oil, OPEC, growth versus development, features of an underdeveloped economy and development planning." },
        { t: "recap", items: ["Agriculture: food, raw materials, jobs, foreign exchange.", "Import substitution: make at home what we import.", "Over-dependence on oil leaves the economy exposed.", "Development = growth + better living standards."] },
        { t: "mcq", items: [
          { q: "The production of goods locally in place of imports is called", o: ["import substitution", "export promotion", "dumping", "devaluation"], a: 0, why: "The goal is to replace imports with local output." },
          { q: "Which is a primary-sector activity?", o: ["Farming", "Banking", "Cement making", "Teaching"], a: 0, why: "Farming extracts from nature." },
          { q: "OPEC is an organisation of", o: ["oil-producing countries", "cocoa producers", "West African states", "world banks"], a: 0, why: "Nigeria joined in 1971." },
          { q: "A rise in GDP per head is a measure of", o: ["economic growth", "inflation", "unemployment", "devaluation"], a: 0, why: "It shows output per person rising." }
        ] }
      ]
    },
    {
      id: "index-numbers-data",
      title: "Economic Data, Index Numbers and International Organisations",
      goal: "After this chapter you can compute averages and index numbers, read basic economic data and identify the major international economic organisations.",
      blocks: [
        { t: "p", x: "Economics uses numbers to describe change. JAMB tests simple statistical measures, the consumer price index and the functions of organisations such as ECOWAS, the IMF and the World Bank." },
        { t: "formula", label: "Basic measures", f: "Mean = sum of values / number of values;  Percentage change = (new - old)/old × 100;  Index number = (current value / base-year value) × 100;  Real GDP = nominal GDP / price index × 100", note: "The base year always has an index of 100. An index of 125 means a 25% rise from the base year." },
        { t: "kp", title: "Key points: data and index numbers", items: [
          "**Mean (average)** adds all values and divides by the count. **Median** is the middle value. **Mode** is the most frequent value.",
          "The **Consumer Price Index (CPI)** measures the average change in the prices of a typical basket of goods and services bought by households; the **inflation rate** is the percentage change in the CPI.",
          "A **weighted index** gives more importance to items that take a larger share of spending (food has a large weight in Nigeria).",
          "**Real values** remove the effect of price changes; **nominal values** do not. Always use real values to compare output over time.",
          "**Per capita income** = national income / population.",
          "Data can be shown in **tables, bar charts, pie charts, line graphs and histograms**; a pie chart shows shares of a whole; a line graph shows trends."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph of price index rising from 100 in year 1 to 112, 125 and 140 over four years"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g stroke="#2b2118" stroke-width="2"><line x1="80" y1="220" x2="580" y2="220"/><line x1="80" y1="220" x2="80" y2="30"/></g><g stroke="#E9DFC9" stroke-width="1"><line x1="80" y1="170" x2="580" y2="170"/><line x1="80" y1="120" x2="580" y2="120"/><line x1="80" y1="70" x2="580" y2="70"/></g><polyline points="140,170 280,142 420,108 560,70" fill="none" stroke="#7C3AED" stroke-width="4"/><g fill="#E4572E"><circle cx="140" cy="170" r="7"/><circle cx="280" cy="142" r="7"/><circle cx="420" cy="108" r="7"/><circle cx="560" cy="70" r="7"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#2b2118" text-anchor="middle"><text x="140" y="154" fill="#7C3AED">100</text><text x="280" y="126" fill="#7C3AED">112</text><text x="420" y="92" fill="#7C3AED">125</text><text x="560" y="54" fill="#7C3AED">140</text><text x="140" y="242">Year 1 (base)</text><text x="280" y="242">Year 2</text><text x="420" y="242">Year 3</text><text x="560" y="242">Year 4</text></g></svg>`, cap: "A price index with base year 100: an index of 140 in year 4 means prices are 40% higher than in the base year." },
        { t: "ex", q: "The price index was 100 in 2020 and 125 in 2024. By what percentage did prices rise, and what is a ₦5,000 salary received in 2024 worth in 2020 prices?", steps: ["Prices rose by (125 - 100)/100 = 25%.", "Real value = 5,000 / 125 × 100."], a: "25% rise; the ₦5,000 is worth ₦4,000 in 2020 prices" },
        { t: "ex", q: "Find the mean of prices ₦120, ₦150, ₦130, ₦160 and ₦140.", steps: ["Sum = 700.", "700/5."], a: "₦140" },
        { t: "h", x: "International economic organisations" },
        { t: "table", head: ["Organisation", "Aim and function", "Key fact"], rows: [
          ["ECOWAS", "Economic integration and free movement in West Africa", "Founded 1975 in Lagos (Treaty of Lagos)"],
          ["OPEC", "Coordinate oil policies and stabilise prices", "Nigeria joined 1971; headquarters in Vienna"],
          ["IMF", "Short-term balance of payments support and exchange rate stability", "Lends to countries with payment problems"],
          ["World Bank", "Long-term loans for development projects", "Also called the International Bank for Reconstruction and Development"],
          ["WTO", "Rules for world trade and settling disputes", "Replaced GATT in 1995"],
          ["African Development Bank (AfDB)", "Finance development projects in Africa", "Headquarters in Abidjan (Côte d'Ivoire)"],
          ["African Union (AU)", "Political and economic unity of Africa", "Replaced the OAU in 2002"],
          ["UNCTAD", "Help developing countries in trade and development", "United Nations body"],
          ["AfCFTA", "A single African market through free trade", "Africa-wide free trade area"]
        ], cap: "Major international organisations" },
        { t: "kp", title: "Key points: trade blocs and integration", items: [
          "**Stages of integration:** free trade area (no tariffs among members), customs union (common external tariff), common market (free movement of labour and capital), economic union (common policies) and full economic and political union.",
          "**Benefits of integration:** bigger markets, economies of scale, trade creation, easier movement of labour and investment.",
          "**Problems:** loss of sovereignty, unequal gains, smuggling, language and currency differences and political conflicts.",
          "**Balance of payments** records a country's money transactions with the rest of the world; **balance of trade** compares visible exports and imports only (goods).",
          "Ways to correct a **deficit**: promote exports, restrict imports (tariffs, quotas), devalue the currency and use foreign exchange controls."
        ] },
        { t: "trap", x: "An index number is a comparison with the base year, not an absolute price: an index of 120 does not mean the price is 120 naira. And the median is not the mean. In international organisations, the IMF gives short-term balance of payments support, while the World Bank gives long-term development loans." },
        { t: "jamb", x: "Expect the mean, an index or percentage change calculation, the meaning of CPI, the functions of IMF, World Bank, ECOWAS and OPEC, stages of integration and the balance of trade versus balance of payments." },
        { t: "recap", items: ["Index = current/base × 100.", "CPI measures the cost of living.", "IMF: short-term; World Bank: long-term.", "Free trade area → customs union → common market → economic union."] },
        { t: "mcq", items: [
          { q: "A price index of 150 with base year 100 means prices have risen by", o: ["50%", "150%", "15%", "100%"], a: 0, why: "(150 - 100)/100 = 50%." },
          { q: "The body that gives short-term help with balance of payments problems is the", o: ["IMF", "World Bank", "AfDB", "WTO"], a: 0, why: "The IMF supports exchange rates and short-term deficits." },
          { q: "A group of countries with a common external tariff is a", o: ["customs union", "free trade area", "common market", "economic union"], a: 0, why: "The common external tariff defines a customs union." },
          { q: "The ECOWAS treaty was signed in", o: ["Lagos", "Abuja", "Accra", "Dakar"], a: 0, why: "The Treaty of Lagos was signed in 1975." }
        ] }
      ]
    }
  ]
};
