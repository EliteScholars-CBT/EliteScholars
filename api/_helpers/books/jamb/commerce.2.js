export default {
  id: "commerce",
  subject: "Commerce",
  title: "Commerce",
  color: "#0E7490",
  tint: "#CFFAFE",
  tagline: "Trade, banking, business units, finance and documents explained with chains, flows and worked sums.",
  chapters: [
    {
      id: "transport-warehouse-advert",
      title: "Aids to Trade II: Transport, Warehousing, Advertising and Communication",
      goal: "After this chapter you can compare the modes of transport and explain the roles of warehousing, advertising and communication.",
      blocks: [
        { t: "p", x: "Goods are of little use if they stay where they are made. Transport moves them, warehouses keep them until needed, advertising tells buyers about them and communication links everyone in the trade." },
        { t: "table", head: ["Mode", "Advantages", "Disadvantages", "Best for"], rows: [
          ["Road", "Door-to-door, flexible, cheap for short trips", "Slow over long distances, accidents, poor roads", "Most goods within Nigeria"],
          ["Rail", "Cheap for heavy bulk, safe, carries large loads", "Fixed routes, not door-to-door, needs good tracks", "Heavy goods over long distances"],
          ["Water (sea, river)", "Very cheap per tonne, carries huge loads", "Slow, ports are needed, weather delays", "Bulk imports and exports, crude oil, containers"],
          ["Air", "Fastest, safe for fragile items", "Costly, small loads, airports needed", "Perishables, urgent and high-value goods"],
          ["Pipeline", "Continuous, low running cost, safe", "Only for liquids and gases, fixed, costly to build", "Crude oil, gas, refined products"]
        ], cap: "Modes of transport compared" },
        { t: "tip", x: "To choose the mode in a question, find the key word: perishable or urgent means air; bulky and cheap means water or rail; door-to-door means road; liquid fuel means pipeline." },
        { t: "kp", title: "Key points: warehousing", items: [
          "A **warehouse** stores goods from the time they are made or imported until they are sold.",
          "It removes the hindrance of **time**, smooths supply when goods are seasonal (such as yams or cocoa) and protects goods from damage and theft.",
          "A **bonded warehouse** holds imported goods on which duty has not yet been paid; the goods are released after the duty is settled.",
          "A **warehouse receipt or warrant** proves ownership of goods in store and can be used to borrow money.",
          "Other functions: sorting, packing, grading, and sometimes breaking bulk for the wholesaler."
        ] },
        { t: "h", x: "Advertising" },
        { t: "def", term: "Advertising", x: "Any paid public message that informs buyers about goods or services and persuades them to buy. It removes the hindrance of **knowledge**." },
        { t: "compare", left: { title: "Informative advertising", items: ["Gives facts about a new product.", "Tells price, uses and where to buy.", "Common when a product is launched.", "Example: a new phone is announced."] }, right: { title: "Persuasive advertising", items: ["Aims to change the buyer's choice.", "Stresses why this brand is better.", "Common where competition is strong.", "Example: a soft drink slogan."] } },
        { t: "kp", title: "Key points: advertising media", items: [
          "**Print**: newspapers, magazines, posters, handbills and billboards.",
          "**Broadcast**: radio and television, which reach many people quickly.",
          "**Digital and social media**: reach chosen groups cheaply and allow quick response.",
          "**Others**: sponsorship, trade fairs, free samples and word of mouth.",
          "Benefits: more sales, lower cost per unit through bigger output, jobs for media and creative workers. Criticisms: raises cost, may mislead, and can push people to buy what they do not need."
        ] },
        { t: "h", x: "Communication" },
        { t: "kp", title: "Key points: communication in trade", items: [
          "**Post**: letters and parcels through the postal service, which is a public service in Nigeria.",
          "**Telephone and mobile networks**: voice, SMS and mobile data are now the main business tools.",
          "**Internet**: email, websites, online banking and messaging.",
          "**Telex, fax and telegram** are older, now rarely used.",
          "Good communication lets buyers and sellers agree prices, place orders and track goods, so it reduces the hindrance of knowledge and of distance."
        ] },
        { t: "trap", x: "Pipeline transport carries liquids and gases only; it cannot carry a bag of rice. Also, a bonded warehouse is for goods whose import duty is unpaid, not for goods that are exported." },
        { t: "jamb", x: "Typical items: the mode of transport that suits a described cargo, advantages and disadvantages of rail or road, what a bonded warehouse is, which medium suits a stated advertising need, and which hindrance each aid removes." },
        { t: "recap", items: ["Transport removes place; warehousing removes time; advertising removes knowledge.", "Road is flexible, rail and water are cheap for bulk, air is fast.", "Pipeline is for liquids and gases only.", "A bonded warehouse holds goods until duty is paid."] },
        { t: "mcq", items: [
          { q: "The cheapest way to move a very large load of crude oil overseas is by", o: ["air", "sea tanker", "road", "post"], a: 1, why: "Water transport has the lowest cost per tonne for huge, non-urgent loads." },
          { q: "Fresh flowers to be sold abroad within a day are best sent by", o: ["rail", "road", "air", "river"], a: 2, why: "Air is fastest and suits perishable goods." },
          { q: "Goods stored in a bonded warehouse are", o: ["goods waiting for export duty", "imported goods whose duty has not been paid", "damaged goods", "goods for the local market only"], a: 1, why: "They are released once the customs duty is paid." },
          { q: "An advertisement for a newly launched product that gives its price and uses is", o: ["informative", "persuasive", "competitive", "illegal"], a: 0, why: "It supplies facts to make the product known." },
          { q: "Warehousing mainly removes the hindrance of", o: ["place", "time", "person", "finance"], a: 1, why: "Goods are kept until they are needed." }
        ] }
      ]
    },
    {
      id: "business-units",
      title: "Business Units and Their Ownership",
      goal: "After this chapter you can compare the main forms of business ownership and share profits in a partnership.",
      blocks: [
        { t: "p", x: "Businesses are organised in different ways depending on who owns them, how much capital they need and who bears the risk. The law, in Nigeria the Companies and Allied Matters Act, regulates registered companies." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Business units arranged from private ownership to public ownership: sole proprietorship, partnership, cooperative, private company, public company, public enterprise"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="30" y="28" width="580" height="46" rx="10" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="320" y="57" font-size="17" font-weight="bold" fill="#0E7490">BUSINESS UNITS</text><g stroke="#0E7490" stroke-width="3"><line x1="320" y1="74" x2="320" y2="92"/><line x1="170" y1="92" x2="500" y2="92"/><line x1="170" y1="92" x2="170" y2="110"/><line x1="500" y1="92" x2="500" y2="110"/></g><rect x="40" y="110" width="260" height="40" rx="10" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="170" y="136" font-size="16" font-weight="bold" fill="#0E7490">Private sector</text><rect x="380" y="110" width="240" height="40" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="500" y="136" font-size="16" font-weight="bold" fill="#B45309">Public sector</text><g font-size="14" fill="#2b2118"><text x="170" y="180">Sole proprietorship</text><text x="170" y="204">Partnership</text><text x="170" y="228">Cooperative society</text><text x="170" y="252">Private limited company</text><text x="170" y="276">Public limited company</text><text x="500" y="180">Public corporations</text><text x="500" y="198" font-size="12" fill="#8a7a66">owned by government</text><text x="500" y="226">State-owned companies</text><text x="500" y="244" font-size="12" fill="#8a7a66">e.g. NNPC Ltd</text><text x="500" y="272">Run for public service</text></g></g></svg>`, cap: "Private-sector units are owned by individuals; public-sector units are owned by government. Public companies are in the private sector because the owners are private shareholders." },
        { t: "compare", left: { title: "Sole proprietorship", items: ["One owner who supplies capital and manages.", "Keeps all profits, bears all losses.", "Unlimited liability.", "Easy to start, ends when the owner dies or quits."] }, right: { title: "Partnership", items: ["Two or more people, usually up to 20.", "Capital, skills and risks are shared.", "Unlimited liability for general partners.", "Run under a partnership deed."] } },
        { t: "kp", title: "Key points: partnerships", items: [
          "A **partnership deed** states capital, profit-sharing ratio, interest on capital, salaries and drawings, and what happens if a partner leaves.",
          "If there is no deed, profits and losses are shared **equally**.",
          "A **sleeping (dormant) partner** supplies capital but takes no part in management; a **limited partner** is liable only up to the capital contributed.",
          "Disadvantages: disputes, limited capital, unlimited liability, and the death or exit of a partner can end the firm."
        ] },
        { t: "ex", q: "A and B share profits in the ratio 3 : 2. The net profit for the year is ₦50,000. How much does each receive?", steps: ["Total parts = 3 + 2 = 5.", "A: 3/5 × 50,000 = 30,000.", "B: 2/5 × 50,000 = 20,000."], a: "A ₦30,000; B ₦20,000" },
        { t: "h", x: "Companies" },
        { t: "compare", left: { title: "Private limited company", items: ["Name ends with Ltd.", "Cannot invite the public to buy shares.", "Shares are transferred with restrictions.", "Fewer legal disclosure rules."] }, right: { title: "Public limited company", items: ["Name ends with Plc.", "May invite the public to buy shares, normally through the stock exchange.", "Shares can be traded freely if listed.", "Must publish its accounts."] } },
        { t: "kp", title: "Key points: limited companies", items: [
          "A company is a **separate legal person**: it can own property, sue and be sued in its own name.",
          "Members have **limited liability**: they lose no more than the unpaid amount on their shares.",
          "It continues even when a shareholder dies (**perpetual succession**).",
          "A company is created by **registration** with the Corporate Affairs Commission (CAC), with a memorandum and articles of association.",
          "Shareholders elect **directors** to manage; the **annual general meeting** (AGM) approves accounts, dividends and appointments.",
          "A **dividend** is profit paid to shareholders; **debenture** holders are creditors, not owners, and receive interest."
        ] },
        { t: "table", head: ["Document", "What it contains"], rows: [
          ["Memorandum of association", "Company's external affairs: name, address, objects, share capital, liability"],
          ["Articles of association", "Internal rules: powers of directors, meetings, voting, dividends"],
          ["Certificate of incorporation", "Proof that the company has been legally registered"],
          ["Prospectus", "Public invitation to buy shares or debentures, giving details of the company"]
        ], cap: "Company formation documents" },
        { t: "h", x: "Cooperatives and public enterprises" },
        { t: "compare", left: { title: "Cooperative society", items: ["Members join together to help themselves.", "One member, one vote, regardless of shares.", "Surplus shared by patronage; interest on shares is limited.", "Types: consumer, producer, thrift and credit, marketing."] }, right: { title: "Public enterprise", items: ["Owned and financed by government.", "Aim is service, not only profit.", "Includes public corporations and parastatals.", "Examples: Nigerian Ports Authority, power and refinery companies."] } },
        { t: "trap", x: "In a cooperative, voting is by one man one vote, not by the number of shares held. In a company, votes follow shares. Also remember that a private limited company cannot sell shares to the general public, even though its name has Ltd." },
        { t: "jamb", x: "Typical items: which unit has unlimited liability, the effect of limited liability, which document is the public invitation to invest, the difference between shares and debentures, and features of a cooperative or public corporation." },
        { t: "recap", items: ["Sole trader and ordinary partners have unlimited liability.", "A company is a separate legal person with limited liability.", "Memorandum is external; articles are internal.", "Cooperatives use one member, one vote.", "Public enterprises are owned by government and aim at service."] },
        { t: "mcq", items: [
          { q: "Which business unit has a separate legal personality?", o: ["Sole proprietorship", "General partnership", "Limited company", "Dormant partner"], a: 2, why: "A registered company is a legal person apart from its owners." },
          { q: "A document that states the rules for running a company internally is the", o: ["memorandum of association", "articles of association", "prospectus", "certificate of origin"], a: 1, why: "The articles regulate the internal affairs of the company." },
          { q: "In a cooperative society, voting power depends on", o: ["number of shares held", "capital contributed", "one member, one vote", "age of the member"], a: 2, why: "This is the democratic rule of cooperatives." },
          { q: "A and B share profit in the ratio 2 : 1 and the profit is ₦90,000. A receives", o: ["₦30,000", "₦45,000", "₦60,000", "₦90,000"], a: 2, why: "2/3 × 90,000 = 60,000." },
          { q: "A debenture holder is", o: ["an owner of the company", "a creditor of the company", "a director", "a partner"], a: 1, why: "Debenture holders lend money and receive interest, not dividend." }
        ] }
      ]
    },
    {
      id: "finance-markets",
      title: "Finance and Capital Markets",
      goal: "After this chapter you can list sources of finance, compare shares and debentures and distinguish the money market from the capital market.",
      blocks: [
        { t: "p", x: "Every business needs money to start and to grow. Money for long-term use is called **capital**. Where it comes from decides who controls the business and how much it costs." },
        { t: "table", head: ["Source", "Short term", "Medium and long term"], rows: [
          ["Internal", "Trade credit, accruals", "Owner's savings, ploughed-back profit, sale of idle assets"],
          ["External, from lenders", "Overdraft, bank loan, commercial paper", "Term loans, debentures, mortgage, leasing, hire purchase"],
          ["External, from owners", "-", "Issue of shares, partners' capital"],
          ["Special", "-", "Grants, cooperative funds, development banks, microfinance"]
        ], cap: "Sources of business finance" },
        { t: "compare", left: { title: "Shares (equity)", items: ["Holder is part-owner of the company.", "Return is a dividend, which varies with profit.", "Votes at meetings (ordinary shares).", "Paid back only if the company is wound up."] }, right: { title: "Debentures", items: ["Holder is a creditor.", "Return is fixed interest, paid even without profit.", "No vote.", "Often secured on company assets and repaid on a fixed date."] } },
        { t: "kp", title: "Key points: kinds of shares", items: [
          "**Ordinary shares** get the dividend left after other claims, so the return can be high or nothing.",
          "**Preference shares** get a fixed dividend first, ahead of ordinary shareholders.",
          "**Authorised (nominal) capital** is the maximum a company may issue; **issued capital** is what it has actually offered.",
          "**Rights issue** offers new shares first to existing shareholders; **bonus issue** gives free shares from reserves.",
          "A **dividend** is declared by directors and approved at the AGM."
        ] },
        { t: "ex", q: "A company issues ₦500,000 of 8% debentures and has also issued 100,000 ordinary shares of ₦1 each on which it declares a 15% dividend. Find the yearly debenture interest and the dividend that holders of 5,000 shares receive.", steps: ["Debenture interest = 8% of 500,000 = 40,000.", "Dividend per share = 15% of ₦1 = ₦0.15.", "5,000 shares × 0.15 = 750."], a: "Debenture interest ₦40,000; dividend on 5,000 shares ₦750" },
        { t: "h", x: "The money market and the capital market" },
        { t: "fig", svg: `<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Financial market split into the money market for short-term funds and the capital market for long-term funds, with typical instruments and institutions"><rect x="14" y="10" width="612" height="290" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="190" y="24" width="260" height="40" rx="10" fill="#0E7490"/><text x="320" y="50" font-size="16" font-weight="bold" fill="#FFFFFF">FINANCIAL MARKET</text><g stroke="#0E7490" stroke-width="3"><line x1="320" y1="64" x2="320" y2="80"/><line x1="165" y1="80" x2="475" y2="80"/><line x1="165" y1="80" x2="165" y2="96"/><line x1="475" y1="80" x2="475" y2="96"/></g><rect x="30" y="96" width="270" height="42" rx="10" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="165" y="115" font-size="15" font-weight="bold" fill="#0E7490">MONEY MARKET</text><text x="165" y="131" font-size="12" fill="#2b2118">short term: up to one year</text><rect x="340" y="96" width="270" height="42" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="475" y="115" font-size="15" font-weight="bold" fill="#B45309">CAPITAL MARKET</text><text x="475" y="131" font-size="12" fill="#2b2118">long term: over one year</text><g font-size="14" fill="#2b2118"><text x="165" y="170" font-weight="bold">Instruments</text><text x="165" y="192">Treasury bills</text><text x="165" y="212">Commercial paper</text><text x="165" y="232">Bankers' acceptances</text><text x="165" y="252">Certificates of deposit</text><text x="475" y="170" font-weight="bold">Instruments</text><text x="475" y="192">Shares (equities)</text><text x="475" y="212">Debentures and bonds</text><text x="475" y="232">Government bonds</text><text x="475" y="252">Unit trusts</text></g><text x="165" y="282" font-size="13" fill="#0E7490" font-weight="bold">Banks, discount houses, CBN</text><text x="475" y="282" font-size="13" fill="#B45309" font-weight="bold">Stock exchange, issuing houses</text></g></svg>`, cap: "Short-term funds trade in the money market; long-term funds trade in the capital market. The stock exchange belongs to the capital market." },
        { t: "kp", title: "Key points: the stock exchange", items: [
          "In Nigeria the exchange is the **Nigerian Exchange (NGX)**, formerly the Nigerian Stock Exchange (NSE), based in Lagos. Textbooks and past papers still call it the NSE.",
          "The **primary market** is where new shares are issued to raise money for the company; the **secondary market** is where existing shares are resold between investors.",
          "Only **listed** securities are traded, and trading is done through licensed **stockbrokers**.",
          "Functions: raises long-term capital, makes shares easy to sell (liquidity), shows company values, and encourages saving and investment.",
          "The **Securities and Exchange Commission (SEC)** regulates the capital market in Nigeria."
        ] },
        { t: "kp", title: "Key points: the money market", items: [
          "A **treasury bill** is a short-term government borrowing, sold at a discount and paid back at face value on the due date.",
          "**Commercial paper** is a short-term promise by a company to pay.",
          "**Bankers' acceptance** is a bill of exchange that a bank has agreed to pay.",
          "Participants include commercial banks, discount houses and the Central Bank of Nigeria."
        ] },
        { t: "trap", x: "Dividend is paid on shares and interest on debentures; do not swap them. Also, the stock exchange does not give the company new money when shares are resold: only the primary market raises fresh funds." },
        { t: "jamb", x: "Typical items: differences between shares and debentures, which market deals in treasury bills, the functions of the stock exchange, primary versus secondary market, and a simple dividend or interest calculation." },
        { t: "recap", items: ["Shares give ownership and a variable dividend; debentures give a fixed interest and creditor status.", "Money market is short term; capital market is long term.", "The stock exchange is part of the capital market.", "New issues are in the primary market; resales are in the secondary market."] },
        { t: "mcq", items: [
          { q: "Treasury bills are traded in the", o: ["capital market", "money market", "commodity market", "stock exchange floor only"], a: 1, why: "They are short-term government securities." },
          { q: "A holder of a debenture receives", o: ["dividend", "interest", "rent", "commission"], a: 1, why: "Debenture holders are lenders and receive interest." },
          { q: "The resale of existing shares between investors takes place in the", o: ["primary market", "secondary market", "money market", "black market"], a: 1, why: "The secondary market handles trading of shares already issued." },
          { q: "Which body regulates the capital market in Nigeria?", o: ["NAFDAC", "SEC", "SON", "NIPOST"], a: 1, why: "The Securities and Exchange Commission supervises the market." },
          { q: "Which of these is an internal source of finance?", o: ["Bank overdraft", "Debentures", "Ploughed-back profit", "Rights issue"], a: 2, why: "Retained profit comes from within the business." }
        ] }
      ]
    }
  ]
};
