export default {
  id: "economics",
  subject: "Economics",
  title: "Economics",
  color: "#7C3AED",
  tint: "#EDE9FE",
  tagline: "JAMB UTME Economics in key points: definitions, formulas, diagrams and practice for every repeated topic.",
  chapters: [
    {
      id: "production-market-structures",
      title: "Production, Business Organisations and Market Structures",
      goal: "After this chapter you can explain factors of production, the types of business organisation and the main market structures.",
      blocks: [
        { t: "p", x: "Production is creating goods and services that satisfy wants. This chapter covers who produces, how firms are organised and how markets are structured. The definitions are heavily tested, so learn them word for word." },
        { t: "table", head: ["Factor", "Reward", "Example"], rows: [
          ["Land", "Rent", "Soil, rivers, forests, crude oil"],
          ["Labour", "Wages and salaries", "Teachers, farmers, drivers"],
          ["Capital", "Interest", "Machines, buildings, tools"],
          ["Entrepreneur", "Profit", "The person who organises production and takes risks"]
        ], cap: "Factors of production and their rewards" },
        { t: "kp", title: "Key points: production", items: [
          "**Primary production** extracts raw materials (farming, mining, fishing); **secondary** converts them into goods (manufacturing); **tertiary** provides services (banking, transport, teaching).",
          "**Division of labour** (specialisation) raises output and skill but makes work boring and creates dependence.",
          "The **law of diminishing returns**: if one factor is increased while the others are fixed, output eventually increases at a decreasing rate.",
          "Mobility of labour can be geographical (moving place) or occupational (changing job).",
          "Productivity = total output / total input; it rises with training, technology and better tools."
        ] },
        { t: "h", x: "Business organisations" },
        { t: "table", head: ["Type", "Owners", "Liability", "Key feature"], rows: [
          ["Sole proprietorship", "One person", "Unlimited", "Easy to start, owner keeps all profit"],
          ["Partnership", "2 to 20 persons", "Unlimited", "More capital and skills; disputes possible"],
          ["Private limited company", "2 to 50 shareholders", "Limited", "Shares not sold to the public"],
          ["Public limited company", "Unlimited shareholders", "Limited", "Shares sold on the stock exchange"],
          ["Co-operative society", "Members", "Limited", "Mutual help, one member one vote"],
          ["Public corporation", "Government", "State-owned", "Provides essential services (e.g. NNPC, NEPA in the past)"]
        ], cap: "Forms of business organisation" },
        { t: "h", x: "Market structures" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spectrum of market structures from perfect competition with many sellers to monopoly with one seller, with oligopoly and monopolistic competition in between"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><defs><linearGradient id="mk" x1="0" x2="1"><stop offset="0" stop-color="#2FA36B"/><stop offset="1" stop-color="#7C3AED"/></linearGradient></defs><rect x="50" y="60" width="540" height="30" rx="8" fill="url(#mk)"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#2b2118" text-anchor="middle"><text x="110" y="52" fill="#2FA36B">Perfect competition</text><text x="250" y="52">Monopolistic</text><text x="400" y="52">Oligopoly</text><text x="540" y="52" fill="#7C3AED">Monopoly</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" text-anchor="middle"><text x="110" y="125">Many sellers</text><text x="110" y="145">Identical goods</text><text x="110" y="165">Price taker</text><text x="110" y="185">e.g. open market yams</text><text x="250" y="125">Many sellers</text><text x="250" y="145">Differentiated goods</text><text x="250" y="165">Some price control</text><text x="250" y="185">e.g. soap, restaurants</text><text x="400" y="125">Few sellers</text><text x="400" y="145">Interdependent</text><text x="400" y="165">Price rigid</text><text x="400" y="185">e.g. telecoms, cement</text><text x="540" y="125">One seller</text><text x="540" y="145">No close substitutes</text><text x="540" y="165">Price maker</text><text x="540" y="185">e.g. a public utility</text><text x="320" y="240" fill="#8a7a66">More competition on the left; more control over price on the right.</text></g></svg>`, cap: "Market structures run from many sellers and no price control to a single seller who sets the price." },
        { t: "kp", title: "Key points: market structures", items: [
          "A **monopoly** has one seller, no close substitutes and barriers to entry; the monopolist sets price or output but not both.",
          "Price discrimination: charging different prices for the same product to different buyers (such as student and adult fares).",
          "In perfect competition, the firm's demand curve is horizontal and it earns only normal profit in the long run.",
          "A **monopsony** is a market with a single buyer; a **duopoly** has two sellers.",
          "Advertising and brand loyalty are common in monopolistic competition and oligopoly."
        ] },
        { t: "ex", q: "State two advantages and two disadvantages of a sole proprietorship.", steps: ["Advantages: easy to set up; owner takes all profit and makes quick decisions.", "Disadvantages: unlimited liability; limited capital and the business ends if the owner dies."], a: "Advantages: easy to set up, owner keeps all profit. Disadvantages: unlimited liability, limited capital." },
        { t: "ex", q: "A farmer gets 50 bags from one hectare. Adding fertiliser raises output to 80 bags, then to 90, then to 92. What law is shown?", steps: ["Each extra unit of fertiliser adds less than the one before: +30, +10, +2.", "Other factors (land) are fixed."], a: "The law of diminishing returns" },
        { t: "trap", x: "Limited liability protects shareholders only up to the money they invested; unlimited liability means personal property can be used to pay business debts. Do not confuse a private limited company with a private business: it still has shareholders and limited liability." },
        { t: "jamb", x: "Expect definitions of the factors and their rewards, the law of diminishing returns, advantages and disadvantages of division of labour, forms of business organisation, and the features of monopoly versus perfect competition." },
        { t: "recap", items: ["Land rent, labour wages, capital interest, enterprise profit.", "Sole trader and partnership have unlimited liability; companies have limited liability.", "Perfect competition: many sellers, identical goods; monopoly: one seller.", "Diminishing returns: extra output falls when one factor is fixed."] },
        { t: "mcq", items: [
          { q: "The reward for the factor labour is", o: ["rent", "interest", "wages", "profit"], a: 2, why: "Labour earns wages and salaries." },
          { q: "A market with only one seller is a", o: ["monopsony", "monopoly", "duopoly", "oligopoly"], a: 1, why: "A monopoly has a single seller." },
          { q: "Shareholders of a public limited company enjoy", o: ["unlimited liability", "limited liability", "no profit", "no control"], a: 1, why: "Their liability is limited to the amount invested." },
          { q: "Teaching and banking are examples of", o: ["primary production", "secondary production", "tertiary production", "subsistence farming"], a: 2, why: "They are services." }
        ] }
      ]
    },
    {
      id: "money-banking-public-finance",
      title: "Money, Banking, Inflation and Public Finance",
      goal: "After this chapter you can explain the functions of money, the roles of banks, inflation, and how governments raise and spend money.",
      blocks: [
        { t: "p", x: "Money and public finance questions are mostly definitions and lists, with one or two simple calculations. Learn the functions, types and effects in tidy lists." },
        { t: "kp", title: "Key points: money", items: [
          "Functions of money: **medium of exchange**, **unit of account**, **store of value**, **standard of deferred payment** and measure of value.",
          "Barter is the exchange of goods for goods; its problem is the **double coincidence of wants**.",
          "Qualities of good money: acceptability, durability, portability, divisibility, scarcity and stability in value.",
          "The quantity theory of money: MV = PT, so a rise in money supply with fixed output raises prices.",
          "Demand for money arises from the transactions, precautionary and speculative motives."
        ] },
        { t: "h", x: "Banking" },
        { t: "table", head: ["Institution", "Main functions"], rows: [
          ["Central Bank of Nigeria (CBN)", "Issues currency, banker to government and banks, lender of last resort, controls money supply and interest rates"],
          ["Commercial banks", "Accept deposits, give loans and overdrafts, transfer money, exchange foreign currency"],
          ["Development banks", "Give long-term loans for industry and agriculture (Bank of Industry)"],
          ["Mortgage banks", "Give loans for building and buying houses"],
          ["Microfinance banks", "Give small loans to small traders and farmers"],
          ["Stock exchange", "Market for buying and selling shares and bonds"]
        ], cap: "Financial institutions" },
        { t: "kp", title: "Key points: monetary policy", items: [
          "The CBN uses the **monetary policy rate**, the **cash reserve ratio** and open market operations to control credit.",
          "To reduce inflation the CBN raises interest rates and the cash reserve ratio, which cuts bank lending.",
          "To encourage spending in a recession it does the reverse.",
          "Types of account: savings, current (cheque), fixed deposit and domiciliary accounts."
        ] },
        { t: "h", x: "Inflation" },
        { t: "kp", title: "Key points: inflation", items: [
          "**Inflation** is a persistent rise in the general price level; **deflation** is a persistent fall.",
          "**Demand-pull** inflation: too much money chasing too few goods; **cost-push**: higher costs of production (fuel, wages).",
          "Effects: the real value of savings falls, fixed-income earners suffer, borrowers gain and lenders lose, exports become costly.",
          "Control: raise interest rates, cut government spending, raise taxes, increase output and control imports."
        ] },
        { t: "formula", label: "Inflation rate", f: "Inflation rate = ((CPI_{new} - CPI_{old}) / CPI_{old}) × 100%", note: "CPI is the consumer price index, which measures the price of a typical basket of goods." },
        { t: "ex", q: "The consumer price index rises from 120 to 138 in a year. Find the inflation rate.", steps: ["Change = 138 - 120 = 18.", "Rate = 18/120 × 100%."], a: "15%" },
        { t: "h", x: "Public finance" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Government revenue sources on the left flow into the government budget and out to public expenditure on the right"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="middle"><rect x="40" y="40" width="150" height="36" rx="8" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="115" y="63" fill="#2b2118">Taxes (PAYE, VAT)</text><rect x="40" y="90" width="150" height="36" rx="8" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="115" y="113" fill="#2b2118">Oil revenue</text><rect x="40" y="140" width="150" height="36" rx="8" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="115" y="163" fill="#2b2118">Fines, fees, grants</text><rect x="40" y="190" width="150" height="36" rx="8" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="115" y="213" fill="#2b2118">Borrowing</text><rect x="250" y="95" width="140" height="70" rx="12" fill="#7C3AED"/><text x="320" y="126" fill="#fff" font-weight="bold">Government</text><text x="320" y="146" fill="#fff" font-weight="bold">budget</text><rect x="450" y="40" width="150" height="36" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="525" y="63" fill="#2b2118">Education, health</text><rect x="450" y="90" width="150" height="36" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="525" y="113" fill="#2b2118">Roads, power</text><rect x="450" y="140" width="150" height="36" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="525" y="163" fill="#2b2118">Security, defence</text><rect x="450" y="190" width="150" height="36" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="525" y="213" fill="#2b2118">Salaries, debt service</text></g><g stroke="#2b2118" stroke-width="3"><line x1="190" y1="130" x2="248" y2="130"/><line x1="390" y1="130" x2="448" y2="130"/></g></svg>`, cap: "Public finance: what the government collects (revenue) and what it spends (expenditure)." },
        { t: "kp", title: "Key points: taxation", items: [
          "A **direct tax** is paid straight to government by the person it falls on (personal income tax, company tax); an **indirect tax** is added to prices (VAT, customs and excise duties).",
          "A **progressive** tax takes a larger share from higher incomes; **proportional** takes the same share; **regressive** takes a larger share from lower incomes.",
          "Canons of taxation (Adam Smith): equity, certainty, convenience and economy.",
          "A **budget surplus** means revenue exceeds expenditure; a **deficit** means expenditure exceeds revenue; a balanced budget means they are equal.",
          "Government borrows from internal sources (treasury bills, bonds) and external sources (World Bank, IMF)."
        ] },
        { t: "ex", q: "Government revenue is ₦8 trillion and expenditure is ₦10 trillion. State the budget position and size.", steps: ["Expenditure exceeds revenue.", "Gap = 10 - 8 = 2."], a: "A deficit of ₦2 trillion" },
        { t: "trap", x: "A direct tax can be shifted onto no one else, while an indirect tax can be passed on to the consumer. Also, inflation is a rise in the general level of prices, not in the price of one item; one expensive item does not mean there is inflation." },
        { t: "jamb", x: "Expect functions of money, functions of the CBN and commercial banks, causes and effects of inflation, direct versus indirect taxes, and budget surplus or deficit." },
        { t: "recap", items: ["Money: exchange, account, store of value, deferred payment.", "CBN is the banker to government and banks and controls money supply.", "Demand-pull and cost-push cause inflation.", "Revenue above spending is surplus; below is deficit."] },
        { t: "mcq", items: [
          { q: "A persistent rise in the general level of prices is", o: ["deflation", "inflation", "devaluation", "stagflation"], a: 1, why: "That is the definition of inflation." },
          { q: "Value Added Tax is an example of", o: ["a direct tax", "an indirect tax", "a progressive income tax", "a poll tax"], a: 1, why: "It is added to the price of goods and services." },
          { q: "The bank that acts as lender of last resort is the", o: ["commercial bank", "central bank", "mortgage bank", "microfinance bank"], a: 1, why: "The central bank lends to banks when no one else will." },
          { q: "A budget in which expenditure exceeds revenue is a", o: ["surplus budget", "balanced budget", "deficit budget", "capital budget"], a: 2, why: "Spending exceeds income." }
        ] }
      ]
    },
    {
      id: "trade-nigerian-economy",
      title: "International Trade, Development and the Nigerian Economy",
      goal: "After this chapter you can explain comparative advantage, the balance of payments, international organisations, and key features of the Nigerian economy.",
      blocks: [
        { t: "p", x: "International trade and the Nigerian economy together make up a large share of JAMB Economics questions. The ideas are mostly definitions and lists linked to Nigerian examples." },
        { t: "kp", title: "Key points: trade", items: [
          "**Comparative advantage**: a country should specialise in what it produces at a lower opportunity cost than others, then trade.",
          "**Absolute advantage**: a country produces a good with fewer resources than another.",
          "Visible trade is in goods (crude oil, cocoa); invisible trade is in services (banking, shipping, tourism).",
          "The **balance of trade** = value of visible exports - value of visible imports. A surplus is favourable; a deficit is unfavourable.",
          "The **balance of payments** records all transactions with the rest of the world: current account, capital account and financial account.",
          "Protection methods: tariffs, quotas, embargoes, subsidies and exchange control."
        ] },
        { t: "formula", label: "Terms of trade", f: "Terms of trade = (Index of export prices / Index of import prices) × 100", note: "A value above 100 means export prices have risen faster than import prices, so the country can buy more imports for the same exports." },
        { t: "ex", q: "Nigeria's visible exports are ₦15 billion and visible imports are ₦12 billion. Find the balance of trade.", steps: ["Balance = 15 - 12 = +3."], a: "A surplus of ₦3 billion" },
        { t: "ex", q: "Country A needs 4 workers for 1 tonne of rice and 2 for 1 tonne of cocoa; country B needs 6 for rice and 5 for cocoa. Which good should A export?", steps: ["A's opportunity cost of 1 rice = 2 cocoa; B's = 1.2 cocoa.", "A's opportunity cost of 1 cocoa = 0.5 rice; B's = 0.83 rice."], a: "A should export cocoa (lower opportunity cost); B should export rice" },
        { t: "h", x: "International organisations" },
        { t: "table", head: ["Organisation", "Purpose"], rows: [
          ["ECOWAS", "Economic integration of West African states: free movement, trade and a common market"],
          ["OPEC", "Organisation of Petroleum Exporting Countries: coordinates oil production and prices"],
          ["IMF", "Short-term loans and advice to countries with balance of payments problems"],
          ["World Bank", "Long-term loans for development projects"],
          ["WTO", "Rules and settlement of disputes in world trade"],
          ["AfDB", "African Development Bank: finances development in Africa"]
        ], cap: "International economic organisations" },
        { t: "h", x: "The Nigerian economy" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three sectors of the Nigerian economy: agriculture, industry and services, with examples"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><rect x="40" y="40" width="170" height="40" rx="10" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="125" y="66" fill="#065F46">Agriculture</text><rect x="235" y="40" width="170" height="40" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="66" fill="#B45309">Industry</text><rect x="430" y="40" width="170" height="40" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="515" y="66" fill="#7C3AED">Services</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" text-anchor="middle"><text x="125" y="115">cocoa, cassava, yam, rice</text><text x="125" y="137">livestock, fishing, forestry</text><text x="125" y="165" fill="#8a7a66">employs many people</text><text x="320" y="115">crude oil and gas, mining</text><text x="320" y="137">cement, textiles, food processing</text><text x="320" y="165" fill="#8a7a66">main source of foreign exchange</text><text x="515" y="115">banking, telecoms, transport</text><text x="515" y="137">education, trade, entertainment</text><text x="515" y="165" fill="#8a7a66">fast-growing sector</text><text x="320" y="215" font-weight="bold">Nigeria is a mixed economy that depends heavily on crude oil exports.</text></g></svg>`, cap: "The three sectors of the Nigerian economy." },
        { t: "kp", title: "Key points: Nigeria", items: [
          "Nigeria is a **mixed economy** with both private and public ownership; it is a developing country with a large population.",
          "Crude oil provides most government revenue and foreign exchange, which leaves the economy exposed to world oil price changes (the Dutch disease).",
          "Problems of agriculture: land tenure, poor storage, lack of credit, pests and poor roads; solutions: mechanisation, extension services, irrigation and agricultural banks.",
          "Problems of industrialisation: unstable power supply, poor infrastructure, high interest rates and competition from imports.",
          "Causes of unemployment: rapid population growth, lack of skills, rural-urban migration; the demographic structure shows a youthful population.",
          "Economic development means growth plus improvements in living standards, health and education; measured by GDP per capita, Human Development Index and life expectancy."
        ] },
        { t: "trap", x: "Economic growth is an increase in total output (GDP); economic development also includes better living standards, education and health. A country can grow without developing. Also, a surplus in the balance of trade does not always mean a surplus in the balance of payments." },
        { t: "jamb", x: "Expect comparative advantage, balance of trade calculations, ECOWAS, OPEC, IMF and World Bank roles, problems of agriculture and industry, the effect of oil on the economy, and the difference between growth and development." },
        { t: "recap", items: ["Comparative advantage: specialise where opportunity cost is lowest.", "Balance of trade = visible exports - visible imports.", "ECOWAS, OPEC, IMF, World Bank and WTO each have a distinct role.", "Growth is more output; development is better living standards."] },
        { t: "mcq", items: [
          { q: "The organisation that coordinates oil production among exporting countries is", o: ["ECOWAS", "OPEC", "IMF", "WTO"], a: 1, why: "OPEC stands for the Organisation of Petroleum Exporting Countries." },
          { q: "Exports ₦40m and imports ₦35m give a balance of trade of", o: ["₦5m deficit", "₦5m surplus", "₦75m surplus", "₦40m deficit"], a: 1, why: "40 - 35 = 5, a surplus." },
          { q: "Tourism and banking earnings are examples of", o: ["visible trade", "invisible trade", "barter", "protection"], a: 1, why: "Services are invisible trade." },
          { q: "The IMF mainly gives", o: ["short-term help for balance of payments problems", "loans for houses", "free goods", "food aid only"], a: 0, why: "It supports countries with temporary balance of payments difficulties." }
        ] }
      ]
    }
  ]
};
