export default {
  id: "commerce",
  subject: "Commerce",
  title: "Commerce",
  color: "#0E7490",
  tint: "#CFFAFE",
  tagline: "Trade, banking, business units, finance and documents explained with chains, flows and worked sums.",
  chapters: [
    {
      id: "commerce-occupations",
      title: "Commerce and Occupations",
      goal: "After this chapter you can define commerce, classify occupations and explain how trade and aids to trade fit together.",
      blocks: [
        { t: "p", x: "People work to earn a living. The work a person does regularly for income is called an **occupation**. Commerce is the part of economic life that moves goods and services from the people who produce them to the people who use them." },
        { t: "def", term: "Commerce", x: "All the activities that remove the hindrances of person, place, time, risk and knowledge between producers and consumers. It is made up of **trade** and the **aids to trade**." },
        { t: "fig", svg: `<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Classification of occupations: industrial, commercial and services, with their branches"><rect x="14" y="10" width="612" height="310" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="240" y="24" width="160" height="40" rx="10" fill="#0E7490"/><text x="320" y="50" font-size="17" font-weight="bold" fill="#FFFFFF">OCCUPATIONS</text><g stroke="#0E7490" stroke-width="3"><line x1="320" y1="64" x2="320" y2="84"/><line x1="105" y1="84" x2="535" y2="84"/><line x1="105" y1="84" x2="105" y2="104"/><line x1="320" y1="84" x2="320" y2="104"/><line x1="535" y1="84" x2="535" y2="104"/></g><rect x="30" y="104" width="150" height="40" rx="10" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="105" y="130" font-size="16" font-weight="bold" fill="#0E7490">Industrial</text><rect x="245" y="104" width="150" height="40" rx="10" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="320" y="130" font-size="16" font-weight="bold" fill="#0E7490">Commercial</text><rect x="460" y="104" width="150" height="40" rx="10" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="535" y="130" font-size="16" font-weight="bold" fill="#0E7490">Services</text><g font-size="14" fill="#2b2118"><text x="105" y="176">Extractive</text><text x="105" y="194" font-size="12" fill="#8a7a66">mining, fishing, farming</text><text x="105" y="224">Manufacturing</text><text x="105" y="242" font-size="12" fill="#8a7a66">turns raw material into goods</text><text x="105" y="272">Construction</text><text x="105" y="290" font-size="12" fill="#8a7a66">roads, buildings, bridges</text><text x="320" y="176">Trade</text><text x="320" y="194" font-size="12" fill="#8a7a66">home and foreign</text><text x="320" y="224">Aids to trade</text><text x="320" y="242" font-size="12" fill="#8a7a66">banking, insurance, transport</text><text x="320" y="260" font-size="12" fill="#8a7a66">warehousing, advertising,</text><text x="320" y="276" font-size="12" fill="#8a7a66">communication</text><text x="535" y="176">Professional</text><text x="535" y="194" font-size="12" fill="#8a7a66">doctor, lawyer, teacher</text><text x="535" y="224">Direct and personal</text><text x="535" y="242" font-size="12" fill="#8a7a66">barber, tailor, driver</text></g></g></svg>`, cap: "Occupations fall into three groups. Commerce is the commercial group: trade plus the aids to trade." },
        { t: "kp", title: "Key points: kinds of occupation", items: [
          "**Industrial** occupations produce goods: extractive (taking from nature), manufacturing (changing form) and construction (building).",
          "**Commercial** occupations distribute goods: trade (buying and selling) and aids to trade.",
          "**Services** are skills sold directly to people. Professional services need long training and a licence, such as law, medicine and accountancy.",
          "Industry produces **form utility**; commerce adds **place, time and possession utility**.",
          "Extractive industry supplies raw materials, manufacturing makes finished goods, and commerce gets them to the buyer."
        ] },
        { t: "h", x: "The five hindrances commerce removes" },
        { t: "table", head: ["Hindrance", "Problem", "Which activity removes it"], rows: [
          ["Person", "Producer does not know or meet the consumer", "Trade (wholesalers and retailers)"],
          ["Place", "Goods are made far from buyers", "Transport"],
          ["Time", "Goods are made before they are needed", "Warehousing"],
          ["Risk", "Fire, theft, accident and loss", "Insurance"],
          ["Knowledge", "Buyers do not know the goods exist", "Advertising and communication"],
          ["Finance", "Payment and credit are difficult", "Banking"]
        ], cap: "Each aid to trade solves a particular hindrance" },
        { t: "mnem", x: "PPTRK: Person, Place, Time, Risk, Knowledge. Match each with Trade, Transport, Warehousing, Insurance, Advertising." },
        { t: "compare", left: { title: "Industry", items: ["Creates or changes goods.", "Adds form utility.", "Includes mining, farming, factories and building.", "Example: a flour mill."] }, right: { title: "Commerce", items: ["Moves goods from maker to user.", "Adds place, time and possession utility.", "Includes trade and aids to trade.", "Example: a distributor of flour."] } },
        { t: "trap", x: "Trade and commerce are not the same. Trade is only buying and selling. Commerce is bigger: it is trade together with banking, insurance, transport, warehousing, advertising and communication." },
        { t: "jamb", x: "Typical items: the definition of commerce, which of the listed occupations is commercial, and which aid to trade removes a named hindrance (for example, insurance removes the hindrance of risk)." },
        { t: "recap", items: ["Commerce = trade + aids to trade.", "Occupations are industrial, commercial or services.", "Extractive, manufacturing and construction are industrial.", "Aids to trade remove the hindrances of place, time, risk, knowledge and finance."] },
        { t: "mcq", items: [
          { q: "Which of these is an aid to trade?", o: ["Mining", "Insurance", "Teaching", "Building roads"], a: 1, why: "Insurance removes the hindrance of risk and is an aid to trade." },
          { q: "Warehousing removes the hindrance of", o: ["person", "place", "time", "knowledge"], a: 2, why: "Goods are stored until buyers need them, so the gap in time is closed." },
          { q: "A fisherman is in", o: ["manufacturing industry", "extractive industry", "construction", "commerce"], a: 1, why: "He takes a product directly from nature." },
          { q: "Commerce consists of", o: ["trade only", "industry and trade", "trade and aids to trade", "banking only"], a: 2, why: "Commerce is trade together with the aids to trade." },
          { q: "A lawyer provides a", o: ["commercial service", "professional service", "extractive service", "manufacturing service"], a: 1, why: "Law is a licensed profession that needs long training." }
        ] }
      ]
    },
    {
      id: "trade",
      title: "Trade: Home, Foreign, Wholesale and Retail",
      goal: "After this chapter you can describe home and foreign trade, trace the chain of distribution and calculate mark-up, margin and discounts.",
      blocks: [
        { t: "p", x: "Trade is the buying and selling of goods and services. It is divided by where it takes place (home or foreign) and by the quantity sold (wholesale or retail)." },
        { t: "compare", left: { title: "Home (internal) trade", items: ["Buying and selling inside one country.", "Uses one currency and one set of laws.", "Can be wholesale or retail.", "No customs duty."] }, right: { title: "Foreign (external) trade", items: ["Buying and selling between countries.", "Needs foreign exchange and documents.", "Import, export and entrepot (re-export).", "Customs duties and trade rules apply."] } },
        { t: "def", term: "Entrepot trade", x: "Goods are imported into a country and then exported again to a third country, usually with little change. The country acts as a middle trading centre." },
        { t: "kp", title: "Key points: foreign trade", items: [
          "**Visible trade** is in goods that can be seen and counted. **Invisible trade** is in services such as shipping, banking and tourism.",
          "**Balance of trade** = value of visible exports - value of visible imports.",
          "A **favourable** balance means exports are more than imports; an **unfavourable** one means imports are more.",
          "**Balance of payments** is wider: it records all money coming in and going out of a country, including services, gifts and loans.",
          "Reasons for foreign trade: no country has every resource, specialisation lowers cost, and consumers get more choice."
        ] },
        { t: "h", x: "Chain of distribution" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chain of distribution from producer to wholesaler to retailer to consumer, with the direct route shown as a shortcut"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><defs><marker id="ar" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#2b2118"/></marker></defs><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="26" y="90" width="118" height="60" rx="12" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="85" y="117" font-size="15" font-weight="bold" fill="#0E7490">Producer</text><text x="85" y="136" font-size="12" fill="#2b2118">makes goods</text><rect x="178" y="90" width="118" height="60" rx="12" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="237" y="117" font-size="15" font-weight="bold" fill="#0E7490">Wholesaler</text><text x="237" y="136" font-size="12" fill="#2b2118">buys in bulk</text><rect x="330" y="90" width="118" height="60" rx="12" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="389" y="117" font-size="15" font-weight="bold" fill="#0E7490">Retailer</text><text x="389" y="136" font-size="12" fill="#2b2118">sells in small lots</text><rect x="482" y="90" width="132" height="60" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="548" y="117" font-size="15" font-weight="bold" fill="#B45309">Consumer</text><text x="548" y="136" font-size="12" fill="#2b2118">uses the goods</text></g><g stroke="#2b2118" stroke-width="3" marker-end="url(#ar)"><line x1="144" y1="120" x2="174" y2="120"/><line x1="296" y1="120" x2="326" y2="120"/><line x1="448" y1="120" x2="478" y2="120"/></g><path d="M85 90 C85 30 548 30 548 86" fill="none" stroke="#B45309" stroke-width="3" stroke-dasharray="8 5" marker-end="url(#ar)"/><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#B45309" text-anchor="middle"><text x="316" y="52" font-weight="bold">Shortcut: direct selling (factory shop, online)</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" text-anchor="middle"><text x="237" y="190">Breaks bulk, stores, gives credit</text><text x="389" y="212">Stocks variety, serves the buyer</text></g></svg>`, cap: "The traditional chain has four links. Cutting out a middleman shortens the chain, but the middleman's work must still be done by someone." },
        { t: "compare", left: { title: "Wholesaler", items: ["Buys in large quantities from producers.", "Sells in smaller lots to retailers.", "Stores goods and often gives credit.", "Serves the producer by taking bulk and risk."] }, right: { title: "Retailer", items: ["Buys from wholesalers.", "Sells in small quantities to consumers.", "Is close to the buyer, with shops or markets.", "Gives advice, display and after-sales service."] } },
        { t: "kp", title: "Key points: types of retailer", items: [
          "**Hawkers and itinerant traders** carry goods about; **market stalls** and **kiosks** are small fixed outlets.",
          "**Supermarkets** use self-service in a large shop; **department stores** sell many lines under one roof in sections.",
          "**Chain (multiple) stores** are branches of one firm selling the same lines; **mail order and online shops** deliver to the door.",
          "**Vending machines** sell small items without a shop attendant.",
          "Reasons for removing the wholesaler: lower price, faster delivery and better contact with buyers. Reasons to keep him: storage, credit and finance for small shops."
        ] },
        { t: "h", x: "Pricing sums" },
        { t: "formula", label: "Mark-up and margin", f: "Mark-up % = (Profit / Cost price) × 100;  Margin % = (Profit / Selling price) × 100;  Selling price = Cost + Profit", note: "Mark-up uses cost as the base; margin uses selling price as the base, so margin is always smaller." },
        { t: "ex", q: "A trader buys a generator for ₦800,000 and sells it for ₦1,000,000. Find the profit, the mark-up and the margin.", steps: ["Profit = 1,000,000 - 800,000 = 200,000.", "Mark-up = 200,000 / 800,000 × 100 = 25%.", "Margin = 200,000 / 1,000,000 × 100 = 20%."], a: "Profit ₦200,000; mark-up 25%; margin 20%" },
        { t: "ex", q: "Goods are listed at ₦50,000. The wholesaler gives a 10% trade discount and a further 2% cash discount on the net price for prompt payment. How much is paid?", steps: ["Trade discount = 10% of 50,000 = 5,000, so net price = 45,000.", "Cash discount = 2% of 45,000 = 900.", "Amount paid = 45,000 - 900 = 44,100."], a: "₦44,100" },
        { t: "tip", x: "Trade discount is taken off the list price at once and is not recorded as a discount in the books. Cash discount is allowed only if the buyer pays within the agreed time." },
        { t: "trap", x: "Do not mix up mark-up and margin. If a question says profit is a percentage of cost it is mark-up; if of selling price it is margin. A 25% mark-up is a 20% margin, not 25%." },
        { t: "jamb", x: "Typical items: differences between wholesaler and retailer, the functions of the middleman, why someone would remove the wholesaler, balance of trade calculations, entrepot trade, and simple mark-up or discount sums." },
        { t: "recap", items: ["Home trade is within a country; foreign trade crosses borders.", "Chain of distribution: producer, wholesaler, retailer, consumer.", "Balance of trade = visible exports - visible imports.", "Mark-up is on cost; margin is on selling price; trade discount comes off the list price."] },
        { t: "mcq", items: [
          { q: "A country exports goods worth ₦90 billion and imports visible goods worth ₦120 billion. Its balance of trade is", o: ["₦30 billion favourable", "₦30 billion unfavourable", "₦210 billion favourable", "₦210 billion unfavourable"], a: 1, why: "90 - 120 = -30, so imports exceed exports and the balance is unfavourable." },
          { q: "Goods bought for ₦400 and sold for ₦500 give a mark-up of", o: ["20%", "25%", "100%", "80%"], a: 1, why: "Profit 100 / cost 400 × 100 = 25%." },
          { q: "Which of these is a function of the wholesaler to the retailer?", o: ["Making the goods", "Breaking bulk", "Advertising abroad", "Insuring the factory"], a: 1, why: "Wholesalers buy in bulk and sell in smaller lots." },
          { q: "Importing goods and re-exporting them to a third country is", o: ["entrepot trade", "visible trade", "home trade", "barter"], a: 0, why: "This is the definition of entrepot trade." },
          { q: "A shop with many departments under one roof is a", o: ["kiosk", "department store", "hawker", "vending machine"], a: 1, why: "Department stores sell many lines in separate sections." }
        ] }
      ]
    },
    {
      id: "banking-insurance",
      title: "Aids to Trade I: Banking and Insurance",
      goal: "After this chapter you can explain bank functions, accounts and cheques, and apply the principles of insurance.",
      blocks: [
        { t: "p", x: "Banks keep money safe and make payment easy. Insurance spreads the risk of loss across many people. Both let traders do business with more confidence." },
        { t: "kp", title: "Key points: functions of commercial banks", items: [
          "Accept **deposits** from the public and keep them safe.",
          "Grant **loans and overdrafts** to people and businesses.",
          "Provide **payment services**: cheques, transfers, cards, standing orders and direct debits.",
          "Offer foreign exchange, safe custody, financial advice and trade-related services such as letters of credit.",
          "Create credit: part of the money deposited is lent out, and the loan is deposited again, which grows the money supply."
        ] },
        { t: "table", head: ["Account", "Main features"], rows: [
          ["Current account", "Cheque book, withdrawals at any time, used by traders, usually earns no interest, overdraft possible"],
          ["Savings account", "Earns interest, limited withdrawals, meant for personal saving"],
          ["Fixed (time) deposit", "Money is locked for an agreed period, higher interest, early withdrawal is restricted"],
          ["Domiciliary account", "Holds foreign currency for people who earn or spend in foreign money"]
        ], cap: "Types of bank account" },
        { t: "compare", left: { title: "Overdraft", items: ["Spend more than the balance on a current account.", "Interest charged on the amount actually overdrawn.", "Short-term and flexible.", "Needs the bank's permission."] }, right: { title: "Loan", items: ["A fixed sum paid out at once.", "Interest charged on the whole sum.", "Repaid over an agreed period.", "Often needs collateral (security)."] } },
        { t: "kp", title: "Key points: cheques", items: [
          "A **cheque** is a written order to a bank to pay a stated sum from the drawer's account to the payee.",
          "**Open cheque**: can be cashed over the counter. **Crossed cheque**: two parallel lines mean it must be paid into a bank account, so it is safer.",
          "**Bearer cheque** is paid to whoever holds it. **Order cheque** is paid to the named person or as they direct.",
          "A **stale cheque** is older than about six months; a **dishonoured** cheque is refused, for example for lack of funds.",
          "A **post-dated** cheque carries a future date and cannot be paid before it."
        ] },
        { t: "ex", q: "A trader takes a loan of ₦200,000 at 12% simple interest a year for 2 years. How much interest does he pay, and what is the total repayment?", steps: ["Interest = Principal × Rate × Time / 100 = 200,000 × 12 × 2 / 100 = 48,000.", "Total = 200,000 + 48,000 = 248,000."], a: "Interest ₦48,000; total ₦248,000" },
        { t: "h", x: "Insurance" },
        { t: "def", term: "Insurance", x: "A contract in which the insurer agrees to pay the insured an agreed sum or compensation if a stated risk happens, in return for a payment called the **premium**. The written contract is the **policy**." },
        { t: "table", head: ["Principle", "Meaning"], rows: [
          ["Utmost good faith", "Both sides must tell all material facts truthfully"],
          ["Insurable interest", "The insured must suffer a real loss if the thing is lost or harmed"],
          ["Indemnity", "The insured is put back to the position before the loss, not made richer"],
          ["Contribution", "If insured with two insurers, each pays its share of the loss"],
          ["Subrogation", "After paying, the insurer takes over the insured's rights against the party who caused the loss"],
          ["Proximate cause", "The main cause of the loss must be a risk covered by the policy"]
        ], cap: "The six principles of insurance" },
        { t: "mnem", x: "I-U-C-S-P-I: Insurable interest, Utmost good faith, Contribution, Subrogation, Proximate cause, Indemnity. Or simply learn the table above in pairs." },
        { t: "kp", title: "Key points: types of insurance", items: [
          "**Life assurance** pays when the person dies or at the end of a term. It is not an indemnity because a life cannot be valued.",
          "**Fire, motor, burglary, marine and goods in transit** insurance are indemnity contracts.",
          "**Third-party** motor insurance covers injury or damage to other people, and is compulsory; **comprehensive** also covers the insured's own vehicle.",
          "Fidelity guarantee covers a business against dishonesty of its staff.",
          "Insurance is regulated in Nigeria and many people buy it through agents and brokers."
        ] },
        { t: "ex", q: "A building worth ₦10,000,000 is insured for ₦6,000,000 under a policy with an average clause. A fire causes damage of ₦4,000,000. How much does the insurer pay?", steps: ["Insured fraction = 6,000,000 / 10,000,000 = 6/10.", "Payment = 6/10 × 4,000,000 = 2,400,000."], a: "₦2,400,000 (the insured bears the rest because of under-insurance)" },
        { t: "trap", x: "Life assurance is not a contract of indemnity. Also, the insured cannot claim more than the actual loss, even if the sum insured is higher. Do not choose 'full sum insured' unless the property is totally destroyed and worth at least that sum." },
        { t: "jamb", x: "Typical items: the functions of a commercial bank, differences between open and crossed cheques, which type of account suits a trader, the principle of insurance illustrated by a short story (for example, an insurer paying a claim then suing the person who caused the fire is subrogation), and premium or claim calculations." },
        { t: "recap", items: ["Banks accept deposits, lend, and provide payment services.", "A crossed cheque must go into a bank account.", "Six principles: good faith, insurable interest, indemnity, contribution, subrogation, proximate cause.", "With under-insurance, claim = (sum insured / value) × loss."] },
        { t: "mcq", items: [
          { q: "A cheque with two parallel lines across it is", o: ["a bearer cheque", "an open cheque", "a crossed cheque", "a stale cheque"], a: 2, why: "Crossing means the cheque must be paid into a bank account." },
          { q: "An insurer pays the owner of a destroyed car and then claims against the careless driver who caused it. This is", o: ["contribution", "subrogation", "indemnity", "utmost good faith"], a: 1, why: "Subrogation lets the insurer step into the insured's legal rights." },
          { q: "Which account is best for a person who earns dollars?", o: ["Current account", "Savings account", "Domiciliary account", "Fixed deposit"], a: 2, why: "A domiciliary account holds foreign currency." },
          { q: "Which person has an insurable interest in a house?", o: ["A neighbour", "The owner", "A passer-by", "A newspaper seller"], a: 1, why: "Only the owner (or a mortgage holder) suffers a real loss if it burns." },
          { q: "Interest on ₦100,000 at 10% a year for 3 years, simple interest, is", o: ["₦10,000", "₦30,000", "₦33,100", "₦130,000"], a: 1, why: "100,000 × 10 × 3 / 100 = 30,000." }
        ] }
      ]
    }
  ]
};
