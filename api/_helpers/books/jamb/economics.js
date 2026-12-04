export default {
  id: "economics",
  subject: "Economics",
  title: "Economics",
  color: "#7C3AED",
  tint: "#EDE9FE",
  tagline: "Scarcity, demand and supply, costs and national income: the JAMB Economics core with graphs, formulas and worked calculations.",
  chapters: [
    {
      id: "basic-concepts",
      title: "Basic Concepts: Scarcity, Choice and Economic Systems",
      goal: "After this chapter you can define economics, explain scarcity, choice and opportunity cost, read a production possibility curve and compare economic systems.",
      blocks: [
        { t: "p", x: "Economics studies how individuals, firms and governments choose how to use limited resources to satisfy unlimited wants. Every JAMB paper begins here, because scarcity and choice underlie everything else." },
        { t: "def", term: "Scarcity", x: "The basic economic problem: resources are limited but human wants are unlimited, so not every want can be satisfied." },
        { t: "kp", title: "Key points: the basic problem", items: [
          "Scarcity forces **choice**; choosing one thing means giving up another.",
          "**Opportunity cost** is the value of the next best alternative given up.",
          "A **scale of preference** ranks wants from most to least important.",
          "Factors of production: land (reward: rent), labour (wages), capital (interest), entrepreneur (profit).",
          "Every society must decide what to produce, how to produce it and for whom.",
          "Free goods (air) are not scarce; economic goods (a bag of rice) are scarce and have a price."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Production possibility curve with points A, B on the curve, C inside and D outside"><rect x="14" y="10" width="612" height="300" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="90" y1="270" x2="560" y2="270" stroke="#2b2118" stroke-width="2"/><line x1="90" y1="270" x2="90" y2="40" stroke="#2b2118" stroke-width="2"/><path d="M90 70 Q250 90 340 160 Q420 220 520 270" fill="none" stroke="#7C3AED" stroke-width="4"/><path d="M90 70 Q250 90 340 160 Q420 220 520 270 L90 270 Z" fill="#EDE9FE" opacity="0.7"/><circle cx="180" cy="86" r="7" fill="#2FA36B"/><circle cx="400" cy="206" r="7" fill="#2FA36B"/><circle cx="220" cy="190" r="7" fill="#E4572E"/><circle cx="440" cy="110" r="7" fill="#1D4ED8"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="190" y="80" fill="#2FA36B">A</text><text x="410" y="200" fill="#2FA36B">B</text><text x="232" y="196" fill="#E4572E">C: inefficient</text><text x="452" y="108" fill="#1D4ED8">D: unattainable now</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118"><text x="300" y="296" text-anchor="middle">Capital goods</text><text x="36" y="160" transform="rotate(-90 36 160)" text-anchor="middle">Consumer goods</text><text x="330" y="60">Points on the curve: full use of resources.</text><text x="330" y="80">Moving from A to B costs consumer goods.</text></g></svg>`, cap: "The curve shows the maximum combinations of two goods. Inside it, resources are wasted; outside it, the economy cannot reach until it grows." },
        { t: "kp", title: "Key points: production possibility curve", items: [
          "A point on the curve means resources are fully and efficiently used.",
          "A point inside means unemployment or inefficiency; a point outside is unattainable with current resources.",
          "Moving along the curve shows opportunity cost.",
          "Economic growth (more resources, better technology) shifts the curve outward."
        ] },
        { t: "table", head: ["System", "Who decides", "Strength", "Weakness"], rows: [
          ["Traditional", "Custom and inheritance", "Stable, little conflict", "Slow progress"],
          ["Capitalist (market)", "Consumers and firms through prices", "Efficiency, choice, innovation", "Inequality, ignores public goods"],
          ["Socialist (command)", "Government planning", "Equity, public welfare", "Low efficiency, little incentive"],
          ["Mixed", "Market and government together", "Balances efficiency and equity", "Needs careful regulation (Nigeria's system)"]
        ], cap: "Economic systems" },
        { t: "ex", q: "A farmer can use his land for either 40 bags of maize or 25 bags of beans. What is the opportunity cost of one bag of beans if he chooses beans?", steps: ["Planting beans means giving up 40 bags of maize for 25 bags of beans.", "40/25 = 1.6 bags of maize per bag of beans."], a: "1.6 bags of maize (the forgone maize)" },
        { t: "trap", x: "Opportunity cost is the next best alternative given up, not everything given up and not the money spent. If you spend an evening at football practice rather than at a part-time job or revision, the cost is only the best of those alternatives." },
        { t: "jamb", x: "Typical items: definition of scarcity, opportunity cost, reward to a factor of production, features of the mixed economy, and interpreting a production possibility curve." },
        { t: "recap", items: ["Scarcity creates choice and opportunity cost.", "Land, labour, capital and entrepreneur earn rent, wages, interest and profit.", "On the PPC: points on = efficient, inside = waste, outside = unattainable.", "Nigeria operates a mixed economy."] },
        { t: "mcq", items: [
          { q: "The reward for land as a factor of production is", o: ["wages", "rent", "interest", "profit"], a: 1, why: "Land earns rent." },
          { q: "A point inside the production possibility curve shows", o: ["full employment", "unemployment of resources", "economic growth", "perfect efficiency"], a: 1, why: "Resources are not fully used." },
          { q: "Opportunity cost is best described as", o: ["the money price of a good", "the next best alternative forgone", "all alternatives forgone", "the cost of production"], a: 1, why: "It is the value of the best alternative given up." },
          { q: "An economic system with both private firms and government direction is", o: ["capitalist", "socialist", "mixed", "traditional"], a: 2, why: "A mixed economy combines the two." }
        ] }
      ]
    },
    {
      id: "demand-supply",
      title: "Demand, Supply and Price Determination",
      goal: "After this chapter you can explain the laws of demand and supply, shifts, equilibrium price and elasticity calculations.",
      blocks: [
        { t: "p", x: "Prices in a market economy are set by demand and supply. This is the most heavily examined topic in JAMB Economics, and many calculation questions use these ideas." },
        { t: "def", term: "Demand", x: "The quantity of a good consumers are willing and able to buy at each price over a given period. **Law of demand:** other things unchanged, a rise in price lowers the quantity demanded and a fall raises it." },
        { t: "def", term: "Supply", x: "The quantity of a good producers are willing and able to offer at each price. **Law of supply:** other things unchanged, a higher price increases the quantity supplied." },
        { t: "fig", svg: `<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demand and supply curves cross at equilibrium price 60 and quantity 40, with excess supply above and excess demand below"><rect x="14" y="10" width="612" height="310" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="90" y1="280" x2="560" y2="280" stroke="#2b2118" stroke-width="2"/><line x1="90" y1="280" x2="90" y2="40" stroke="#2b2118" stroke-width="2"/><line x1="120" y1="70" x2="500" y2="260" stroke="#1D4ED8" stroke-width="4"/><line x1="120" y1="260" x2="500" y2="70" stroke="#E4572E" stroke-width="4"/><circle cx="310" cy="165" r="8" fill="#7C3AED"/><line x1="90" y1="165" x2="310" y2="165" stroke="#7C3AED" stroke-width="2" stroke-dasharray="6 5"/><line x1="310" y1="165" x2="310" y2="280" stroke="#7C3AED" stroke-width="2" stroke-dasharray="6 5"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="505" y="266" fill="#1D4ED8">D</text><text x="505" y="74" fill="#E4572E">S</text><text x="322" y="156" fill="#7C3AED">E</text><text x="40" y="170" fill="#2b2118">P = 60</text><text x="292" y="300" fill="#2b2118">Q = 40</text><text x="330" y="120" fill="#E4572E" font-weight="normal">Above E: excess supply, price falls</text><text x="330" y="226" fill="#1D4ED8" font-weight="normal">Below E: excess demand, price rises</text></g><text x="320" y="318" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">Quantity</text><text x="40" y="60" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">Price</text></svg>`, cap: "Equilibrium is where demand equals supply. Above it unsold stock pushes price down; below it shortages push price up." },
        { t: "kp", title: "Key points: shifts", items: [
          "A change in the good's own price causes a **movement along** the curve (change in quantity demanded or supplied).",
          "Other factors cause a **shift** of the whole curve (change in demand or supply).",
          "Demand shifts with: income, tastes, price of substitutes and complements, population, expectations.",
          "Supply shifts with: cost of production, technology, taxes and subsidies, weather, number of sellers.",
          "Increase in demand: equilibrium price and quantity both rise. Increase in supply: price falls and quantity rises.",
          "Substitutes (tea/coffee): when one's price rises, demand for the other rises. Complements (car/petrol): when one's price rises, demand for the other falls."
        ] },
        { t: "table", head: ["Change", "Demand curve", "Equilibrium price", "Equilibrium quantity"], rows: [
          ["Demand rises", "Shifts right", "Rises", "Rises"],
          ["Demand falls", "Shifts left", "Falls", "Falls"],
          ["Supply rises", "Supply shifts right", "Falls", "Rises"],
          ["Supply falls", "Supply shifts left", "Rises", "Falls"]
        ], cap: "Effects of shifts on equilibrium" },
        { t: "ex", q: "Demand is Qd = 100 - P and supply is Qs = 2P - 20. Find the equilibrium price and quantity.", steps: ["Set Qd = Qs: 100 - P = 2P - 20.", "120 = 3P, so P = 40.", "Q = 100 - 40 = 60."], a: "Price 40; quantity 60" },
        { t: "h", x: "Price elasticity of demand" },
        { t: "formula", label: "Price elasticity of demand", f: "PED = (% change in quantity demanded) / (% change in price)", note: "Ignore the minus sign. PED > 1 is elastic, PED < 1 is inelastic, PED = 1 is unitary. Necessities (salt) are inelastic; luxuries are elastic." },
        { t: "ex", q: "When the price of a good rises from ₦200 to ₦250, quantity demanded falls from 400 to 300 units. Calculate the price elasticity of demand.", steps: ["% change in quantity = (100/400) × 100 = 25%.", "% change in price = (50/200) × 100 = 25%.", "PED = 25/25 = 1."], a: "PED = 1 (unitary elastic)" },
        { t: "ex", q: "A good has PED of 2.5. If its price rises by 4%, by how much does quantity demanded fall?", steps: ["% change in quantity = PED × % change in price = 2.5 × 4."], a: "10%" },
        { t: "kp", title: "Key points: elasticity and revenue", items: [
          "If demand is elastic, a price rise lowers total revenue; a price cut raises it.",
          "If demand is inelastic, a price rise raises total revenue.",
          "Total revenue = price × quantity.",
          "Income elasticity of demand is positive for normal goods and negative for inferior goods.",
          "Price elasticity of supply measures how fast quantity supplied reacts to price."
        ] },
        { t: "trap", x: "A change in the good's own price never shifts its demand curve. Students write \"price rise reduces demand\"; the correct wording is \"price rise reduces the quantity demanded\". Shifts come from non-price factors." },
        { t: "jamb", x: "Expect curve questions (what happens to price when supply increases), elasticity calculations, effects of tax and subsidy, and substitutes versus complements. Solve with a quick sketch." },
        { t: "recap", items: ["Own-price change: movement along the curve.", "Non-price factor: shift of the curve.", "Equilibrium: where Qd = Qs.", "PED = % change in Qd / % change in price."] },
        { t: "mcq", items: [
          { q: "If demand is Qd = 50 - P and supply is Qs = 2P - 10, the equilibrium price is", o: ["10", "20", "30", "40"], a: 1, why: "50 - P = 2P - 10 gives 60 = 3P, so P = 20." },
          { q: "An increase in the number of sellers will most likely", o: ["shift demand right", "shift supply right and lower price", "raise equilibrium price", "have no effect"], a: 1, why: "More sellers raise supply, which lowers equilibrium price." },
          { q: "When demand is inelastic, a rise in price will", o: ["lower total revenue", "raise total revenue", "leave revenue unchanged", "reduce supply"], a: 1, why: "Quantity falls proportionally less than the price rises." },
          { q: "Butter and margarine are", o: ["complements", "substitutes", "inferior goods", "public goods"], a: 1, why: "They can replace each other." }
        ] }
      ]
    },
    {
      id: "production-national-income",
      title: "Costs, Revenue and National Income",
      goal: "After this chapter you can calculate total, average and marginal cost, and compute GDP, GNP and national income using the correct formulas.",
      blocks: [
        { t: "p", x: "Firms aim to earn profit, which depends on their costs and revenue. At national level, economists measure total output as national income. Both topics reward formulas and careful arithmetic." },
        { t: "formula", label: "Cost and revenue formulas", f: "TC = TFC + TVC;  AC = TC/Q;  MC = change in TC / change in Q;  TR = P × Q;  Profit = TR - TC", note: "TFC = total fixed cost (does not change with output), TVC = total variable cost (rises with output)." },
        { t: "table", head: ["Output (Q)", "TFC", "TVC", "TC", "AC", "MC"], rows: [
          ["0", "100", "0", "100", "-", "-"],
          ["1", "100", "60", "160", "160", "60"],
          ["2", "100", "100", "200", "100", "40"],
          ["3", "100", "130", "230", "76.7", "30"],
          ["4", "100", "180", "280", "70", "50"],
          ["5", "100", "260", "360", "72", "80"]
        ], cap: "Cost schedule (naira). MC falls at first, then rises as diminishing returns set in." },
        { t: "fig", svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="U-shaped average cost curve with marginal cost curve crossing it at its lowest point"><rect x="14" y="10" width="612" height="300" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="90" y1="270" x2="560" y2="270" stroke="#2b2118" stroke-width="2"/><line x1="90" y1="270" x2="90" y2="40" stroke="#2b2118" stroke-width="2"/><path d="M120 70 Q220 200 330 210 Q440 215 520 100" fill="none" stroke="#7C3AED" stroke-width="4"/><path d="M120 190 Q200 235 280 212 Q330 205 360 190 Q430 150 500 50" fill="none" stroke="#E4572E" stroke-width="4"/><circle cx="330" cy="210" r="7" fill="#2FA36B"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="522" y="100" fill="#7C3AED">AC</text><text x="504" y="50" fill="#E4572E">MC</text><text x="346" y="236" fill="#2FA36B">MC cuts AC at its minimum</text></g><text x="320" y="296" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">Output</text><text x="46" y="60" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">Cost</text></svg>`, cap: "Marginal cost cuts average cost at the lowest point of the AC curve. When MC is below AC, AC falls; when MC is above AC, AC rises." },
        { t: "ex", q: "A firm sells 50 units at ₦80 each; its total cost is ₦3,200. Find total revenue and profit.", steps: ["TR = 50 × 80 = 4,000.", "Profit = 4,000 - 3,200."], a: "TR = ₦4,000; profit = ₦800" },
        { t: "ex", q: "Using the cost table, find the marginal cost of the fourth unit and the average cost at 4 units.", steps: ["MC = 280 - 230 = 50.", "AC = 280/4 = 70."], a: "MC = ₦50; AC = ₦70" },
        { t: "h", x: "National income" },
        { t: "formula", label: "National income formulas", f: "GDP = C + I + G + (X - M);  GNP = GDP + net income from abroad;  NNP = GNP - depreciation", note: "C = consumption, I = investment, G = government spending, X = exports, M = imports. National income = NNP at factor cost." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Steps from GDP to GNP to NNP: add net income from abroad, subtract depreciation"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="40" y="90" width="140" height="80" rx="12" fill="#EDE9FE" stroke="#7C3AED" stroke-width="3"/><text x="110" y="125" font-size="18" font-weight="bold" fill="#7C3AED">GDP</text><text x="110" y="148" font-size="12" fill="#2b2118">output inside the country</text><rect x="250" y="90" width="140" height="80" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><text x="320" y="125" font-size="18" font-weight="bold" fill="#1D4ED8">GNP</text><text x="320" y="148" font-size="12" fill="#2b2118">output by citizens</text><rect x="460" y="90" width="140" height="80" rx="12" fill="#DCFCE7" stroke="#065F46" stroke-width="3"/><text x="530" y="125" font-size="18" font-weight="bold" fill="#065F46">NNP</text><text x="530" y="148" font-size="12" fill="#2b2118">= national income</text><line x1="180" y1="130" x2="244" y2="130" stroke="#2b2118" stroke-width="3"/><polygon points="250,130 234,122 234,138" fill="#2b2118"/><text x="215" y="112" font-size="13" font-weight="bold" fill="#2FA36B">+ net factor income from abroad</text><line x1="390" y1="130" x2="454" y2="130" stroke="#2b2118" stroke-width="3"/><polygon points="460,130 444,122 444,138" fill="#2b2118"/><text x="425" y="112" font-size="13" font-weight="bold" fill="#E4572E">- depreciation</text></g><text x="320" y="230" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">Per capita income = national income / population</text></svg>`, cap: "GDP counts output inside the borders; GNP counts output by the country's citizens; subtract depreciation to reach NNP." },
        { t: "ex", q: "In an economy C = 600, I = 150, G = 200, X = 120 and M = 100 (all in billion naira). Find GDP.", steps: ["GDP = C + I + G + (X - M) = 600 + 150 + 200 + 20."], a: "₦970 billion" },
        { t: "ex", q: "GDP is ₦970 billion, net income from abroad is -₦30 billion and depreciation is ₦70 billion. Find GNP and NNP.", steps: ["GNP = 970 + (-30) = 940.", "NNP = 940 - 70 = 870."], a: "GNP = ₦940 billion; NNP = ₦870 billion" },
        { t: "ex", q: "A country has a national income of ₦9 trillion and a population of 200 million. Find the per capita income.", steps: ["9,000,000,000,000 ÷ 200,000,000 = 45,000."], a: "₦45,000 per person" },
        { t: "kp", title: "Key points: measuring and limits", items: [
          "Three methods: income, expenditure and output (value-added); double counting must be avoided.",
          "Real GDP removes the effect of inflation; nominal GDP does not.",
          "GDP leaves out unpaid work, the informal economy and environmental damage.",
          "Fixed costs (rent, salaries) remain even at zero output; variable costs (raw materials) change with output."
        ] },
        { t: "trap", x: "Do not mix up GDP and GNP. Output by foreign firms inside Nigeria counts in Nigeria's GDP but not its GNP; output by Nigerians abroad counts in GNP but not GDP." },
        { t: "jamb", x: "Frequent items: cost calculations (AC, MC, profit), GDP by expenditure, GNP from GDP, NNP, per capita income, and shapes of AC and MC curves." },
        { t: "recap", items: ["TC = TFC + TVC; AC = TC/Q; MC = change in TC / change in Q.", "MC crosses AC at the lowest point of AC.", "GNP = GDP + net income from abroad.", "NNP = GNP - depreciation."] },
        { t: "mcq", items: [
          { q: "If the total cost of producing 10 units is ₦500 and of 11 units ₦540, the marginal cost of the 11th unit is", o: ["₦40", "₦49", "₦50", "₦540"], a: 0, why: "540 - 500 = 40." },
          { q: "GNP equals GDP plus", o: ["depreciation", "net income from abroad", "imports", "government spending"], a: 1, why: "Net factor income from abroad is added." },
          { q: "If GNP is ₦1,000 million and depreciation is ₦150 million, NNP is", o: ["₦850 million", "₦1,150 million", "₦150 million", "₦1,000 million"], a: 0, why: "NNP = GNP - depreciation = 850." },
          { q: "Which cost does not change when output changes?", o: ["raw materials", "fixed cost", "variable cost", "marginal cost"], a: 1, why: "Fixed costs stay the same in the short run." }
        ] }
      ]
    }
  ]
};
