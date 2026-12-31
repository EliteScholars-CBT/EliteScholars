export default {
  id: "commerce",
  subject: "Commerce",
  title: "Commerce",
  color: "#0E7490",
  tint: "#CFFAFE",
  tagline: "Trade, banking, business units, finance and documents explained with chains, flows and worked sums.",
  chapters: [
    {
      id: "documents-terms",
      title: "Trade Documents and Terms of Trade",
      goal: "After this chapter you can follow a transaction from enquiry to payment, read an invoice, and explain bills of exchange, bills of lading and basic trade terms.",
      blocks: [
        { t: "p", x: "Trade documents are written records that prove what was ordered, sent and owed. They protect both buyer and seller and are the basis for payment and for settling disputes." },
        { t: "steps", title: "Home trade: from enquiry to payment", items: [
          "**Enquiry**: the buyer asks the seller for price, quality and delivery terms.",
          "**Quotation or price list**: the seller replies with prices and conditions.",
          "**Order**: the buyer sends a written order, which makes the purchase firm.",
          "**Delivery note** goes with the goods; the buyer checks and signs it.",
          "**Invoice**: the seller's bill showing goods, quantity, price, discount and total.",
          "**Statement of account** (monthly list of invoices, payments and balance), then **receipt** after payment."
        ] },
        { t: "table", head: ["Document", "Issued by", "Purpose"], rows: [
          ["Quotation", "Seller", "States price and terms to a particular enquirer"],
          ["Order", "Buyer", "Requests the goods and fixes the deal"],
          ["Invoice", "Seller", "Bill for goods sold on credit; records the amount owed"],
          ["Debit note", "Seller", "Raises the amount owed, for example undercharged goods"],
          ["Credit note", "Seller", "Reduces the amount owed, for example for returned or damaged goods"],
          ["Receipt", "Seller", "Proof that payment has been received"]
        ], cap: "Documents in home trade" },
        { t: "ex", q: "An invoice lists 40 bags of cement at ₦6,500 each. The seller allows 10% trade discount, and carriage of ₦9,000 is added. What is the amount due?", steps: ["Gross value = 40 × 6,500 = 260,000.", "Trade discount = 10% of 260,000 = 26,000, so net = 234,000.", "Add carriage: 234,000 + 9,000 = 243,000."], a: "₦243,000" },
        { t: "trap", x: "A credit note reduces what the buyer owes and a debit note increases it. Students swap them. Remember: the seller raises a credit note when giving the buyer a credit, for example for returned goods." },
        { t: "h", x: "Bills of exchange" },
        { t: "def", term: "Bill of exchange", x: "A written, unconditional order from one person (the **drawer**) to another (the **drawee**) to pay a fixed sum on demand or on a fixed future date to a named person (the **payee**). When the drawee signs it as agreed, it is **accepted**." },
        { t: "fig", svg: `<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="How a bill of exchange moves: the seller as drawer draws it on the buyer, the buyer accepts it, the seller holds it to maturity or discounts it at a bank, and the buyer pays on the due date"><rect x="14" y="10" width="612" height="310" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><defs><marker id="bx" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#2b2118"/></marker></defs><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="30" y="110" width="150" height="76" rx="12" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="105" y="140" font-size="16" font-weight="bold" fill="#0E7490">Seller</text><text x="105" y="160" font-size="13" fill="#2b2118">drawer and payee</text><rect x="460" y="110" width="150" height="76" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="535" y="140" font-size="16" font-weight="bold" fill="#B45309">Buyer</text><text x="535" y="160" font-size="13" fill="#2b2118">drawee</text><rect x="245" y="250" width="150" height="50" rx="12" fill="#E5E7EB" stroke="#6B7280" stroke-width="3"/><text x="320" y="272" font-size="15" font-weight="bold" fill="#2b2118">Bank</text><text x="320" y="290" font-size="12" fill="#2b2118">discounts the bill</text></g><g stroke="#2b2118" stroke-width="3" fill="none" marker-end="url(#bx)"><path d="M180 125 L456 125"/><path d="M456 150 L184 150" stroke="#0E7490"/><path d="M130 190 C140 240 190 270 241 275" stroke="#B45309"/><path d="M399 275 C470 270 520 240 530 192" stroke="#B45309"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" text-anchor="middle" fill="#2b2118"><text x="318" y="104" font-weight="bold">1. Seller draws the bill on the buyer</text><text x="318" y="172" font-weight="bold" fill="#0E7490">2. Buyer signs: ACCEPTED</text><text x="130" y="245" font-weight="bold" fill="#B45309">3. Needs cash early:</text><text x="130" y="262" fill="#B45309">sells it to the bank</text><text x="520" y="245" font-weight="bold" fill="#B45309">4. On due date the</text><text x="520" y="262" fill="#B45309">buyer pays the bank</text><text x="320" y="48" font-size="15" font-weight="bold" fill="#0E7490">Bill of exchange</text><text x="320" y="68" fill="#8a7a66">If the seller can wait, he keeps the bill and the buyer pays him on the due date.</text></g></svg>`, cap: "The seller gets cash at once by discounting the bill at a bank, which takes a small fee (the discount) and collects the full amount from the buyer later." },
        { t: "compare", left: { title: "Bill of exchange", items: ["Drawn by the creditor on the debtor.", "Needs the debtor's acceptance.", "Can be endorsed to another person.", "Can be discounted before maturity."] }, right: { title: "Promissory note", items: ["Written by the debtor promising to pay.", "Two parties only: maker and payee.", "No acceptance needed.", "Can also be endorsed."] } },
        { t: "h", x: "Foreign trade documents and terms" },
        { t: "table", head: ["Document", "Meaning and use"], rows: [
          ["Bill of lading", "Issued by the shipping company for goods at sea. It is a receipt for the goods, evidence of the contract of carriage and a document of title to the goods"],
          ["Air waybill", "The equivalent receipt and contract for goods sent by air; it is not a document of title"],
          ["Commercial invoice", "Seller's bill for export goods, used by customs to value them"],
          ["Packing list", "Shows what is in each package, weights and sizes"],
          ["Certificate of origin", "States the country where the goods were made"],
          ["Insurance certificate", "Shows the goods are insured while in transit"],
          ["Letter of credit", "A bank's promise to pay the exporter once the right documents are presented"],
          ["Form M", "Nigeria: importers register an import with an authorised bank on Form M before ordering goods"],
          ["NXP form", "Nigeria: exporters register non-oil exports with a bank and report proceeds on this form"]
        ], cap: "Foreign trade documents" },
        { t: "kp", title: "Key points: trade terms", items: [
          "**Ex-works (EXW)**: the buyer collects the goods from the seller's premises and bears nearly all cost and risk after that.",
          "**FOB (free on board)**: the seller pays to put the goods on the ship at the port of loading; the buyer pays freight and insurance from then on.",
          "**CIF (cost, insurance and freight)**: the seller pays the cost of goods, insurance and freight to the destination port.",
          "**C.O.D (cash on delivery)**: payment is made when the goods arrive. **CWO** means cash with order.",
          "**Cash discount** is for early payment. **Trade discount** is a reduction for a trader. **Carriage paid** means the seller pays the transport.",
          "**Consignment** means goods are sent to an agent who sells them for the owner and takes commission."
        ] },
        { t: "ex", q: "An agent sells goods worth ₦400,000 for a manufacturer on commission of 5%. How much does the agent earn and how much goes to the owner?", steps: ["Commission = 5% of 400,000 = 20,000.", "Owner receives 400,000 - 20,000 = 380,000."], a: "Commission ₦20,000; owner receives ₦380,000" },
        { t: "tip", x: "For FOB versus CIF, ask who pays for the sea freight and insurance. Under FOB, the buyer does. Under CIF, the seller does, up to the destination port." },
        { t: "jamb", x: "Typical items: the person who draws or accepts a bill of exchange, why a bill of lading is important, the meaning of FOB, CIF, C.O.D and ex-works, the difference between invoice and receipt, and which document a customs officer needs to value imports." },
        { t: "recap", items: ["Enquiry, quotation, order, delivery note, invoice, statement, receipt.", "Credit note reduces the debt; debit note increases it.", "A bill of exchange is drawn by the seller and accepted by the buyer.", "A bill of lading is a receipt, contract evidence and a document of title.", "FOB: buyer pays freight; CIF: seller pays cost, insurance and freight."] },
        { t: "mcq", items: [
          { q: "In a bill of exchange the person who writes the order to pay is the", o: ["drawee", "drawer", "acceptor", "endorsee"], a: 1, why: "The drawer (usually the seller) draws the bill; the drawee (buyer) accepts it." },
          { q: "A document issued by a shipping company as a receipt for goods and as proof of title is the", o: ["bill of lading", "invoice", "packing list", "credit note"], a: 0, why: "The bill of lading serves as receipt, contract evidence and document of title." },
          { q: "A trader returns damaged goods worth ₦12,000. The seller sends him a", o: ["debit note", "credit note", "quotation", "delivery note"], a: 1, why: "A credit note reduces what the buyer owes." },
          { q: "Under the term FOB the seller is responsible for the goods until they", o: ["leave the factory", "are loaded on the ship", "reach the buyer's shop", "are sold"], a: 1, why: "Risk and cost pass to the buyer once the goods are on board." },
          { q: "Selling a bill of exchange to a bank before it is due is called", o: ["acceptance", "endorsement", "discounting", "dishonour"], a: 2, why: "The bank buys it for less than face value and collects the full amount later." }
        ] }
      ]
    },
    {
      id: "consumer-ecommerce-institutions",
      title: "Consumer Protection, E-Commerce and Nigerian Trade Institutions",
      goal: "After this chapter you can state consumer rights, describe how e-commerce works and name what the main Nigerian trade institutions do.",
      blocks: [
        { t: "p", x: "A consumer is the final user of goods or services. Because sellers usually know more than buyers, laws and agencies exist to protect consumers from unsafe, fake or wrongly described products." },
        { t: "kp", title: "Key points: consumer rights and problems", items: [
          "Rights commonly listed: **safety**, **information**, **choice**, **to be heard**, **redress** (compensation) and consumer education.",
          "Common abuses: fake or substandard goods, hoarding, adulteration, wrong weights and measures, false advertising, and price rigging.",
          "A **warranty or guarantee** is a promise to repair or replace faulty goods within a time.",
          "The Latin rule //caveat emptor// (let the buyer beware) is now limited by laws that make sellers responsible for quality and honest description.",
          "**Consumer associations** educate buyers and speak for them; they can pressure producers and government."
        ] },
        { t: "table", head: ["Institution", "What it does"], rows: [
          ["Central Bank of Nigeria (CBN)", "The central bank: issues the naira, banker to government and to banks, regulates banks and the supply of money, manages foreign reserves"],
          ["Nigerian Exchange (NGX)", "The stock exchange, formerly the NSE; where listed shares and bonds are traded"],
          ["Securities and Exchange Commission (SEC)", "Regulates the capital market and protects investors"],
          ["NAFDAC", "National Agency for Food and Drug Administration and Control: regulates food, drugs, cosmetics, medical devices, packaged water and chemicals"],
          ["Standards Organisation of Nigeria (SON)", "Sets and enforces standards for goods; certifies quality products"],
          ["Federal Competition and Consumer Protection Commission (FCCPC)", "Protects consumers and promotes fair competition; it replaced the older Consumer Protection Council (CPC)"],
          ["Corporate Affairs Commission (CAC)", "Registers companies and business names"],
          ["Nigeria Customs Service", "Collects import and export duties and checks goods at the borders"],
          ["Nigerian Deposit Insurance Corporation (NDIC)", "Insures bank deposits up to a limit and supports bank stability"]
        ], cap: "Institutions the exam often names" },
        { t: "tip", x: "Old past questions refer to the Consumer Protection Council (CPC). Know that its work is now done by the FCCPC, so read the options carefully and pick the body whose duties match the question." },
        { t: "compare", left: { title: "NAFDAC", items: ["Focus: health products.", "Gives registration numbers to food, drugs and water.", "Checks counterfeit medicines.", "Example: a registered bottled water."] }, right: { title: "SON", items: ["Focus: product quality and standards.", "Sets standards for electrical items, building materials, etc.", "Runs a conformity assessment scheme for local products.", "Example: standard mark on a cable."] } },
        { t: "h", x: "E-commerce" },
        { t: "def", term: "E-commerce", x: "Buying and selling goods and services, and making payments, using the internet and electronic devices." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Steps of an online purchase: browse, order, pay electronically, seller confirms, goods delivered"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><defs><marker id="ec" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#2b2118"/></marker></defs><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="24" y="90" width="100" height="80" rx="12" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="74" y="122" font-size="14" font-weight="bold" fill="#0E7490">1. Browse</text><text x="74" y="142" font-size="12" fill="#2b2118">buyer views</text><text x="74" y="158" font-size="12" fill="#2b2118">website or app</text><rect x="148" y="90" width="100" height="80" rx="12" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="198" y="122" font-size="14" font-weight="bold" fill="#0E7490">2. Order</text><text x="198" y="142" font-size="12" fill="#2b2118">items go in</text><text x="198" y="158" font-size="12" fill="#2b2118">the cart</text><rect x="272" y="90" width="100" height="80" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="322" y="122" font-size="14" font-weight="bold" fill="#B45309">3. Pay</text><text x="322" y="142" font-size="12" fill="#2b2118">card, transfer</text><text x="322" y="158" font-size="12" fill="#2b2118">or mobile money</text><rect x="396" y="90" width="100" height="80" rx="12" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="446" y="122" font-size="14" font-weight="bold" fill="#0E7490">4. Confirm</text><text x="446" y="142" font-size="12" fill="#2b2118">seller sends</text><text x="446" y="158" font-size="12" fill="#2b2118">receipt, packs</text><rect x="520" y="90" width="100" height="80" rx="12" fill="#CFFAFE" stroke="#0E7490" stroke-width="3"/><text x="570" y="122" font-size="14" font-weight="bold" fill="#0E7490">5. Deliver</text><text x="570" y="142" font-size="12" fill="#2b2118">courier brings</text><text x="570" y="158" font-size="12" fill="#2b2118">the goods</text></g><g stroke="#2b2118" stroke-width="3" marker-end="url(#ec)"><line x1="124" y1="130" x2="144" y2="130"/><line x1="248" y1="130" x2="268" y2="130"/><line x1="372" y1="130" x2="392" y2="130"/><line x1="496" y1="130" x2="516" y2="130"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" text-anchor="middle"><text x="320" y="44" font-weight="bold" fill="#0E7490" font-size="15">An online purchase</text><text x="320" y="64" fill="#8a7a66">The seller needs no shop front; the buyer needs internet and a payment method.</text><text x="320" y="220">Online payment needs a safe site and a secret PIN or password.</text><text x="320" y="240" fill="#B45309" font-weight="bold">Risk: fraud, fake sellers, late delivery</text></g></svg>`, cap: "Most online purchases follow these five steps. The risk is mostly at the payment and delivery steps." },
        { t: "compare", left: { title: "Advantages of e-commerce", items: ["Shopping any time, from anywhere.", "Wider market for sellers at low cost.", "Easy price comparison.", "Quick payment and records."] }, right: { title: "Disadvantages", items: ["Fraud and fake sellers.", "Needs internet, power and a payment account.", "Buyer cannot touch or test the goods.", "Delivery delays and returns can be difficult."] } },
        { t: "kp", title: "Key points: electronic payment and tax", items: [
          "Methods: **debit card**, bank transfer, USSD and mobile banking, and wallet apps. Credit cards let the holder pay later.",
          "An **ATM** gives cash and balance enquiry; a **POS** terminal lets a shop take card payment.",
          "**Value added tax (VAT)** is a tax on the value added at each stage, finally borne by the consumer; the Nigerian rate is currently 7.5 percent.",
          "VAT is added to the price: price × 7.5 / 100 is the tax. For a ₦20,000 item, VAT is ₦1,500, so the buyer pays ₦21,500.",
          "Customs duty is charged on imports; excise duty is charged on certain goods made locally."
        ] },
        { t: "trap", x: "A consumer is a user, not necessarily a buyer, and consumer protection is not the same as price control. Also do not call NAFDAC a standards body for all goods: it covers regulated health and food products, while SON handles general product standards." },
        { t: "jamb", x: "Typical items: which agency checks drugs and packaged food, which agency sets standards, consumer rights, features and risks of e-commerce, and functions of the CBN. Questions on the CPC may appear in old papers." },
        { t: "recap", items: ["Consumer rights include safety, information, choice and redress.", "NAFDAC regulates food and drugs; SON sets product standards; FCCPC protects consumers and competition.", "CBN is the central bank; NGX (formerly NSE) is the stock exchange.", "E-commerce is online trade with electronic payment, and it carries fraud and delivery risks.", "VAT is currently 7.5 percent."] },
        { t: "mcq", items: [
          { q: "The agency responsible for registering and controlling packaged food and drugs in Nigeria is", o: ["SON", "NAFDAC", "CAC", "NDIC"], a: 1, why: "NAFDAC regulates food, drugs, cosmetics and packaged water." },
          { q: "The Central Bank of Nigeria is the", o: ["bank for companies only", "banker to the government and to other banks", "a private commercial bank", "agency for registering companies"], a: 1, why: "A central bank is the banker to government and banks and controls money supply." },
          { q: "Which of these is a disadvantage of e-commerce?", o: ["Wider market", "Convenience", "Risk of online fraud", "Lower cost of shops"], a: 2, why: "Fraud and fake sellers are among its main dangers." },
          { q: "VAT at 7.5% on goods priced ₦40,000 is", o: ["₦3,000", "₦300", "₦30,000", "₦7,500"], a: 0, why: "40,000 × 7.5 / 100 = 3,000." },
          { q: "The institution that sets and enforces product standards in Nigeria is", o: ["SON", "CBN", "NGX", "SEC"], a: 0, why: "The Standards Organisation of Nigeria sets quality standards for goods." }
        ] }
      ]
    }
  ]
};
