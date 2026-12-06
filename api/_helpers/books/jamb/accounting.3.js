export default {
  id: "accounting",
  subject: "Principles of Accounts",
  title: "Principles of Accounts",
  color: "#0F766E",
  tint: "#CCFBF1",
  tagline: "JAMB UTME Principles of Accounts in key points: rules, layouts, worked figures and practice questions you can trust.",
  chapters: [
    {
      id: "errors-control-accounts",
      title: "Errors, Suspense Accounts and Control Accounts",
      goal: "After this chapter you can classify accounting errors, correct them with journal entries, use a suspense account and prepare control accounts.",
      blocks: [
        { t: "p", x: "A trial balance that agrees does not prove the books are right, because some errors do not affect the totals. This chapter shows which errors the trial balance reveals and how to correct each one." },
        { t: "table", head: ["Error", "Meaning", "Example", "Trial balance affected?"], rows: [
          ["Omission", "A transaction is left out completely", "A cash sale is never entered", "No"],
          ["Commission", "Entered in the wrong account of the same class", "Rent paid debited to Rates account", "No"],
          ["Principle", "Entered in the wrong class of account", "Purchase of a machine debited to Purchases", "No"],
          ["Original entry", "Wrong amount used in both accounts", "₦540 recorded as ₦450 on both sides", "No"],
          ["Compensating", "Two errors of equal amount that cancel", "Sales overcast by ₦100 and Rent understated by ₦100", "No"],
          ["Reversal", "Debit and credit sides swapped", "Cash paid recorded as cash received", "No"],
          ["Single-sided (one-sided) entry", "Only one side of the entry is posted", "Discount received credited but not debited", "Yes, so the totals differ"],
          ["Transposition in one account", "Digits swapped in one account only", "₦540 posted as ₦450 on the credit side only", "Yes, the difference is divisible by 9"]
        ], cap: "Types of accounting error" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flow chart for correcting an error: find the error, decide if it affects the trial balance, use suspense account if it does, otherwise journal entry"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="230" y="26" width="180" height="40" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="320" y="52" fill="#0F766E">Error discovered</text><polygon points="320,86 420,126 320,166 220,126" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="122" fill="#B45309">Did it make the</text><text x="320" y="140" fill="#B45309">trial balance disagree?</text><rect x="40" y="190" width="210" height="62" rx="10" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="145" y="214" fill="#E4572E">YES: one-sided error</text><text x="145" y="234" font-weight="normal" fill="#2b2118">correct through the suspense</text><text x="145" y="250" font-weight="normal" fill="#2b2118">account; it should clear to nil</text><rect x="390" y="190" width="210" height="62" rx="10" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="495" y="214" fill="#065F46">NO: two-sided error</text><text x="495" y="234" font-weight="normal" fill="#2b2118">correct with a journal entry;</text><text x="495" y="250" font-weight="normal" fill="#2b2118">no suspense account needed</text></g><g stroke="#2b2118" stroke-width="3" fill="none"><path d="M320 66 V84"/><path d="M240 140 L145 188"/><path d="M400 140 L495 188"/></g></svg>`, cap: "Decide first whether the error upset the trial balance; that decides the correction route." },
        { t: "kp", title: "Key points: correcting errors", items: [
          "A **suspense account** is a temporary account that holds the difference in a trial balance until the errors are found. If the credit side is short, the suspense account takes the credit; if the debit side is short, it takes the debit.",
          "After correction the suspense account must **balance to nil**; any figure left means an error remains.",
          "Correct two-sided errors with a **journal entry** (debit the correct account, credit the wrong one): no suspense account is needed.",
          "A correction that changes profit (for example understated an expense) means the net profit must be **recalculated**: add back what was wrongly deducted and subtract what should have been deducted.",
          "**Journal narration** explains the correction, for example: 'Being correction of purchase of machine wrongly debited to Purchases'.",
          "The **trial balance** only checks the arithmetic accuracy of posting, not correctness of principle or completeness."
        ] },
        { t: "ex", q: "A trial balance shows debit ₦125,400 and credit ₦125,000. The difference is put in a suspense account. Later it is found that discount received of ₦400 was debited to the creditor's account but the credit to Discount Received was omitted. State the suspense balance and the correction.", steps: ["Debit total exceeds credit total by ₦400, so the suspense account is credited with ₦400.", "To correct: credit Discount Received ₦400 and clear the suspense by debiting it ₦400."], a: "Suspense credit balance ₦400; Dr Suspense ₦400, Cr Discount Received ₦400" },
        { t: "ex", q: "Purchases of a machine for ₦2,000 were debited to the Purchases account. Give the correcting journal entry.", steps: ["The machine is an asset, so the Machinery account should be debited.", "Remove it from Purchases by crediting that account."], a: "Dr Machinery ₦2,000; Cr Purchases ₦2,000 (error of principle)" },
        { t: "h", x: "Control accounts" },
        { t: "kp", title: "Key points: control accounts", items: [
          "A **control (total) account** summarises many individual accounts in a ledger so the total of the individual balances can be checked.",
          "The **sales ledger control account** (debtors) is kept in the general ledger and agrees with the sum of the individual debtors' balances. The **purchases ledger control account** (creditors) works the same way for suppliers.",
          "**Sources:** total credit sales, cash from debtors, discounts allowed, returns inwards, bad debts and dishonoured cheques (all taken from the books of original entry).",
          "**Purposes:** detect errors and fraud, provide a quick total for debtors or creditors, and separate duties (the person keeping control accounts is different from the one keeping the personal accounts).",
          "Cash sales are **not** entered in the sales ledger control account because they do not create debtors."
        ] },
        { t: "table", head: ["Sales ledger control account: debit side", "₦", "Credit side", "₦"], rows: [
          ["Balance b/d (opening debtors)", "12,000", "Cash and cheques received", "70,000"],
          ["Credit sales", "80,000", "Discounts allowed", "1,500"],
          ["Dishonoured cheques", "-", "Returns inwards", "2,500"],
          ["-", "-", "Bad debts written off", "1,000"],
          ["-", "-", "Balance c/d (closing debtors)", "17,000"],
          ["Total", "92,000", "Total", "92,000"]
        ], cap: "Worked sales ledger control account: closing debtors = 12,000 + 80,000 - 70,000 - 1,500 - 2,500 - 1,000 = ₦17,000" },
        { t: "ex", q: "Opening creditors were ₦9,000, credit purchases ₦55,000, payments to creditors ₦50,000, discounts received ₦1,000 and returns outwards ₦2,000. Find closing creditors.", steps: ["Closing creditors = opening + purchases - payments - discounts - returns.", "9,000 + 55,000 - 50,000 - 1,000 - 2,000."], a: "₦11,000" },
        { t: "trap", x: "A trial balance that agrees does not mean there are no errors: omission, commission, principle, compensating, original entry and reversal errors do not disturb it. Also, a suspense account is not an asset or liability to keep: it must be cleared. And do not include cash sales in the sales ledger control account." },
        { t: "jamb", x: "Expect a list of errors not revealed by the trial balance, a correcting journal entry, the effect of a correction on profit, the purpose of a suspense account and the closing balance from a control account." },
        { t: "recap", items: ["Errors that do not affect the trial balance: omission, commission, principle, original entry, compensating, reversal.", "Suspense holds a difference temporarily and must clear to nil.", "Control account = opening + credit sales - receipts - allowances - returns - bad debts.", "Cash sales never enter the sales ledger control account."] },
        { t: "mcq", items: [
          { q: "Which error is NOT revealed by a trial balance?", o: ["Error of commission", "Casting error on one side", "A single-sided entry", "Wrong total in one account"], a: 0, why: "Both sides of an error of commission are posted for the same amount." },
          { q: "A trial balance difference is temporarily placed in the", o: ["suspense account", "capital account", "drawings account", "control account"], a: 0, why: "A suspense account holds the difference until errors are found." },
          { q: "The purchase of a van debited to Purchases is an error of", o: ["principle", "omission", "commission", "reversal"], a: 0, why: "A fixed asset was treated as an expense or stock item." },
          { q: "A sales ledger control account contains", o: ["credit sales", "cash sales", "purchases", "wages"], a: 0, why: "Only credit sales affect debtors." }
        ] }
      ]
    },
    {
      id: "incomplete-records",
      title: "Incomplete Records (Single Entry) and Petty Cash",
      goal: "After this chapter you can find profit from changes in capital, compute missing figures such as sales and purchases, use mark-up and margin and keep an imprest petty cash book.",
      blocks: [
        { t: "p", x: "Many small traders do not keep full double-entry books. When records are incomplete, you must work out the missing figures from what is known. The tools are the statement of affairs, the total accounts and the mark-up and margin relationships." },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Capital comparison method: opening capital plus profit plus additional capital minus drawings equals closing capital"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="30" y="60" width="120" height="70" rx="12" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="90" y="88" fill="#0F766E">Opening</text><text x="90" y="106" fill="#0F766E">capital</text><text x="90" y="124" font-weight="normal" fill="#2b2118">₦26,000</text><rect x="180" y="60" width="110" height="70" rx="12" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="235" y="88" fill="#065F46">+ Profit</text><text x="235" y="116" font-weight="normal" fill="#2b2118">₦10,000</text><rect x="320" y="60" width="130" height="70" rx="12" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="385" y="88" fill="#065F46">+ Extra capital</text><text x="385" y="116" font-weight="normal" fill="#2b2118">₦1,000</text><rect x="480" y="60" width="130" height="70" rx="12" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="545" y="88" fill="#E4572E">- Drawings</text><text x="545" y="116" font-weight="normal" fill="#2b2118">₦6,000</text><rect x="200" y="170" width="240" height="64" rx="14" fill="#0F766E"/><text x="320" y="196" fill="#fff">Closing capital</text><text x="320" y="218" fill="#fff">₦31,000</text></g><g stroke="#2b2118" stroke-width="3" fill="none"><path d="M90 132 L240 168"/><path d="M235 132 L290 168"/><path d="M385 132 L350 168"/><path d="M545 132 L420 168"/></g></svg>`, cap: "Closing capital = opening capital + profit + extra capital - drawings, so profit = closing - opening + drawings - extra capital." },
        { t: "kp", title: "Key points: statement of affairs and profit", items: [
          "A **statement of affairs** lists assets and liabilities at a date; **capital = assets - liabilities**. It replaces the balance sheet when books are incomplete.",
          "**Profit from the change in capital:** Profit = closing capital - opening capital + drawings - additional capital introduced.",
          "A **net loss** is found if the formula gives a negative answer.",
          "To prepare full **final accounts** from incomplete records, build the missing figures from total accounts and then produce the trading and profit and loss account.",
          "**Cash and bank summary:** list receipts and payments to find unknown items such as cash drawings or cash sales.",
          "Always check for **adjustments**: accruals, prepayments, depreciation and bad debts."
        ] },
        { t: "ex", q: "A trader's capital at 1 January was ₦26,000 and at 31 December ₦31,000. He took ₦6,000 as drawings and added ₦1,000 capital. Find the profit.", steps: ["Profit = 31,000 - 26,000 + 6,000 - 1,000."], a: "₦10,000" },
        { t: "h", x: "Finding missing figures" },
        { t: "kp", title: "Key points: total accounts", items: [
          "**Credit sales** (from the debtors account) = closing debtors + cash received from debtors (plus discounts, bad debts) - opening debtors.",
          "**Credit purchases** (from the creditors account) = closing creditors + payments to creditors (plus discounts) - opening creditors.",
          "**Cost of goods sold** = opening stock + purchases - closing stock.",
          "**Gross profit** = sales - cost of goods sold.",
          "**Mark-up** is gross profit as a percentage of **cost**; **margin** is gross profit as a percentage of **sales**.",
          "A mark-up of 25% means cost 100, sales 125, margin 20%. A margin of 20% means cost 80, sales 100, mark-up 25%."
        ] },
        { t: "table", head: ["Mark-up on cost", "Margin on sales", "Cost 100 sells at"], rows: [
          ["25% (1/4)", "20% (1/5)", "125"],
          ["50% (1/2)", "33⅓% (1/3)", "150"],
          ["100%", "50%", "200"],
          ["20% (1/5)", "16⅔% (1/6)", "120"]
        ], cap: "Mark-up and margin: GP ÷ cost versus GP ÷ sales" },
        { t: "ex", q: "Opening debtors ₦5,000, closing debtors ₦7,000, cash received from debtors ₦60,000. Find the credit sales.", steps: ["Debtors account: opening 5,000 + sales = 60,000 + closing 7,000.", "Sales = 60,000 + 7,000 - 5,000."], a: "₦62,000" },
        { t: "ex", q: "Cost of goods sold was ₦80,000 and the mark-up is 25% on cost. Find the sales and gross profit.", steps: ["Gross profit = 25% of 80,000 = 20,000.", "Sales = 80,000 + 20,000."], a: "Gross profit ₦20,000; sales ₦100,000" },
        { t: "h", x: "Petty cash and the imprest system" },
        { t: "kp", title: "Key points: petty cash", items: [
          "**Petty cash** is a small amount held for minor expenses (postage, fares, refreshments), kept by the **petty cashier**.",
          "Under the **imprest system** the cashier starts with a fixed float (the imprest) and is **reimbursed** at the end of the period with exactly the amount spent, restoring the float.",
          "The **petty cash book** has a receipts column and analysis columns (postage, travel, stationery, cleaning); a **voucher** supports every payment.",
          "Advantages: control over small spending, less cluttered main cash book, less chance of fraud.",
          "Example: float ₦5,000; total spent ₦3,200; reimbursement ₦3,200; closing balance ₦1,800 plus ₦3,200 = ₦5,000."
        ] },
        { t: "trap", x: "Mark-up is on cost; margin is on sales: do not mix them. Do not use total sales (cash plus credit) when you need credit sales for the debtors account. And remember that profit from changes in capital is before drawings: add drawings back." },
        { t: "jamb", x: "Expect profit from changes in capital, credit sales or purchases from total accounts, gross profit using mark-up or margin, the imprest system and the format of a statement of affairs." },
        { t: "recap", items: ["Capital = assets - liabilities.", "Profit = closing capital - opening capital + drawings - extra capital.", "Mark-up on cost; margin on sales.", "Imprest: fixed float, reimburse exactly what was spent."] },
        { t: "mcq", items: [
          { q: "Opening capital ₦40,000, closing capital ₦55,000, drawings ₦8,000, no extra capital. Profit is", o: ["₦23,000", "₦15,000", "₦7,000", "₦63,000"], a: 0, why: "55,000 - 40,000 + 8,000 = 23,000." },
          { q: "A mark-up of 50% on cost means a margin on sales of", o: ["33⅓%", "50%", "25%", "66⅔%"], a: 0, why: "Cost 100, sales 150, profit 50, 50/150 = 33⅓%." },
          { q: "A petty cashier starts with ₦2,000 and spends ₦1,350. The reimbursement is", o: ["₦1,350", "₦650", "₦2,000", "₦3,350"], a: 0, why: "The float is restored by the amount spent." },
          { q: "Capital equals", o: ["assets minus liabilities", "assets plus liabilities", "profit minus drawings", "stock plus debtors"], a: 0, why: "Capital is the owner's claim on the net assets." }
        ] }
      ]
    },
    {
      id: "manufacturing-stock",
      title: "Manufacturing Accounts and Stock Valuation",
      goal: "After this chapter you can prepare a manufacturing account, calculate prime cost and cost of production and value stock using FIFO, LIFO and average cost.",
      blocks: [
        { t: "p", x: "A manufacturer first finds the cost of making the goods in a manufacturing account, then transfers it to the trading account. The cost classification (prime cost, factory overhead) is the heart of this topic." },
        { t: "fig", svg: `<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Manufacturing account layout from raw materials to prime cost to cost of production to the trading account"><rect x="14" y="10" width="612" height="290" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="40" y="26" width="270" height="44" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="175" y="46" fill="#0F766E">Raw materials consumed</text><text x="175" y="62" font-weight="normal" font-size="12" fill="#2b2118">opening stock + purchases - closing stock</text><rect x="340" y="26" width="260" height="44" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="470" y="46" fill="#0F766E">+ Direct labour (factory wages)</text><text x="470" y="62" font-weight="normal" font-size="12" fill="#2b2118">+ direct expenses</text><rect x="170" y="96" width="300" height="44" rx="10" fill="#0F766E"/><text x="320" y="116" fill="#fff">PRIME COST</text><text x="320" y="132" font-weight="normal" font-size="12" fill="#fff">direct materials + direct labour + direct expenses</text><rect x="170" y="164" width="300" height="44" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="184" fill="#B45309">+ Factory overheads</text><text x="320" y="200" font-weight="normal" font-size="12" fill="#2b2118">rent, power, depreciation of machines, indirect wages</text><rect x="170" y="232" width="300" height="44" rx="10" fill="#0F766E"/><text x="320" y="252" fill="#fff">COST OF PRODUCTION</text><text x="320" y="268" font-weight="normal" font-size="12" fill="#fff">adjust for work in progress; goes to Trading A/c</text></g><g stroke="#2b2118" stroke-width="3" fill="none"><path d="M175 72 L250 94"/><path d="M470 72 L390 94"/><path d="M320 142 V162"/><path d="M320 210 V230"/></g></svg>`, cap: "The manufacturing account builds up prime cost, adds factory overheads and ends with the cost of production." },
        { t: "kp", title: "Key points: manufacturing account", items: [
          "**Prime cost** = direct materials + direct labour + direct expenses (costs directly traceable to the product).",
          "**Factory overheads (indirect costs)** include factory rent and rates, power, depreciation of factory machinery, indirect wages, and repairs.",
          "**Cost of production** = prime cost + factory overheads, adjusted for **work in progress**: add opening WIP, deduct closing WIP.",
          "**Factory profit** arises if finished goods are transferred to the trading account at a **market price** above cost; the difference goes to the profit and loss account.",
          "**Provision for unrealised profit** is needed if some transferred goods remain in closing stock (the profit on them has not yet been realised).",
          "**Administration and selling expenses** are not factory costs: they go to the profit and loss account."
        ] },
        { t: "table", head: ["Manufacturing account (₦)", "Amount"], rows: [
          ["Opening stock of raw materials", "5,000"],
          ["Add: purchases of raw materials", "40,000"],
          ["Less: closing stock of raw materials", "(7,000)"],
          ["Raw materials consumed", "38,000"],
          ["Direct labour", "20,000"],
          ["PRIME COST", "58,000"],
          ["Factory overheads", "12,000"],
          ["Add: opening work in progress", "3,000"],
          ["Less: closing work in progress", "(4,000)"],
          ["COST OF PRODUCTION", "69,000"]
        ], cap: "Worked manufacturing account: prime cost ₦58,000 and cost of production ₦69,000" },
        { t: "ex", q: "Direct materials ₦30,000, direct wages ₦15,000, factory overheads ₦9,000, opening WIP ₦2,000, closing WIP ₦1,500. Find the prime cost and the cost of production.", steps: ["Prime cost = 30,000 + 15,000 = 45,000.", "Cost of production = 45,000 + 9,000 + 2,000 - 1,500."], a: "Prime cost ₦45,000; cost of production ₦54,500" },
        { t: "h", x: "Stock valuation" },
        { t: "kp", title: "Key points: valuing stock", items: [
          "**Rule of prudence:** stock is valued at the **lower of cost and net realisable value (NRV)**. NRV = expected selling price - selling costs.",
          "**FIFO (first in, first out):** the oldest stock is issued first, so closing stock is valued at the **latest** prices. In rising prices FIFO gives the highest profit.",
          "**LIFO (last in, first out):** the newest stock is issued first, so closing stock is valued at **older** prices. In rising prices LIFO gives lower profit (not accepted under IFRS).",
          "**AVCO (weighted average cost):** each issue is at the average cost of all stock on hand; the average is recalculated after each purchase.",
          "**Stock taking** is a physical count; a **stock sheet** records quantities and values; the **stock card or bin card** records receipts and issues in quantity.",
          "**Effects of wrong valuation:** overstating closing stock raises profit and assets; understating lowers them; the error corrects itself in the following year."
        ] },
        { t: "table", head: ["Method", "Cost of goods sold (15 units)", "Closing stock (15 units)"], rows: [
          ["FIFO", "10 × ₦100 + 5 × ₦120 = ₦1,600", "15 × ₦120 = ₦1,800"],
          ["LIFO", "15 × ₦120 = ₦1,800", "10 × ₦100 + 5 × ₦120 = ₦1,600"],
          ["AVCO (₦113.33)", "15 × ₦113.33 = ₦1,700", "15 × ₦113.33 = ₦1,700"]
        ], cap: "Purchases: 10 units at ₦100 then 20 units at ₦120; 15 units sold. Total cost ₦3,400." },
        { t: "ex", q: "Stock cost ₦5,000 and could be sold for ₦5,600 less selling costs of ₦1,400. At what value is it shown on the balance sheet?", steps: ["NRV = 5,600 - 1,400 = 4,200.", "Lower of cost (5,000) and NRV (4,200)."], a: "₦4,200" },
        { t: "trap", x: "Do not include selling or administration expenses in the manufacturing account. Do not confuse prime cost (direct costs only) with cost of production (includes factory overheads). And remember that FIFO values closing stock at the latest prices, LIFO at the oldest." },
        { t: "jamb", x: "Expect prime cost and cost of production, the adjustment for work in progress, factory profit, stock valuation by FIFO or LIFO, the lower of cost and NRV rule and the effect of stock errors on profit." },
        { t: "recap", items: ["Prime cost = direct materials + labour + expenses.", "Cost of production = prime cost + overheads ± WIP.", "Value stock at the lower of cost and NRV.", "FIFO: closing stock at latest prices."] },
        { t: "mcq", items: [
          { q: "Prime cost includes", o: ["direct materials and direct labour", "factory rent", "office salaries", "selling expenses"], a: 0, why: "Prime cost consists of direct costs only." },
          { q: "Stock is valued at the lower of cost and", o: ["net realisable value", "selling price", "replacement price", "market share"], a: 0, why: "This follows the prudence concept." },
          { q: "In a period of rising prices, the method that gives the highest profit is", o: ["FIFO", "LIFO", "AVCO", "NRV"], a: 0, why: "Cost of goods sold uses older, lower prices." },
          { q: "Factory power expense is part of", o: ["factory overheads", "prime cost", "selling expenses", "drawings"], a: 0, why: "It is an indirect production cost." }
        ] }
      ]
    },
    {
      id: "bad-debts-bills-concepts",
      title: "Bad Debts, Bills of Exchange, Capital and Revenue Items, and Accounting Concepts",
      goal: "After this chapter you can account for bad and doubtful debts, use bills of exchange, separate capital from revenue items and apply the accounting concepts.",
      blocks: [
        { t: "p", x: "This chapter pulls together several topics that appear in almost every JAMB Accounts paper: the treatment of debts that may not be paid, the bill of exchange, the capital and revenue distinction, and the concepts that underlie the whole subject." },
        { t: "kp", title: "Key points: bad and doubtful debts", items: [
          "A **bad debt** is a debt that will never be paid. **Bad debts written off:** Dr Bad Debts, Cr Debtor; at the year end the Bad Debts account is transferred to the profit and loss account.",
          "**Bad debts recovered:** a debt previously written off is later paid. Dr Bank, Cr Bad Debts Recovered (income).",
          "A **provision for doubtful debts** is an estimate of debts that might not be paid; it is based on **prudence**. It is usually a percentage of debtors **after** deducting specific bad debts.",
          "Only the **change** in the provision is charged: an **increase** is an expense; a **decrease** is added to profit (credited to the P&L).",
          "On the balance sheet, the provision is **deducted from debtors** under current assets.",
          "A **provision for discount allowed** is estimated on good debtors in the same way."
        ] },
        { t: "table", head: ["Provision for doubtful debts", "Working"], rows: [
          ["Debtors at year end", "₦40,000"],
          ["Less bad debts written off", "(₦1,000)"],
          ["Debtors after bad debts", "₦39,000"],
          ["New provision at 5%", "₦1,950"],
          ["Old provision brought forward", "₦1,500"],
          ["Increase charged to profit and loss", "₦450"]
        ], cap: "Worked example: only the increase of ₦450 is charged; the balance sheet shows debtors ₦39,000 less provision ₦1,950 = ₦37,050." },
        { t: "ex", q: "Last year's provision was ₦2,400. This year the new provision is ₦1,800. What entry goes into the profit and loss account?", steps: ["The provision has fallen by 2,400 - 1,800 = 600.", "A reduction is a gain."], a: "₦600 is added to profit (a decrease in the provision)" },
        { t: "h", x: "Bills of exchange" },
        { t: "fig", svg: `<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bill of exchange: drawer draws on drawee who accepts and pays the payee on the due date"><rect x="14" y="10" width="612" height="230" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="30" y="50" width="150" height="70" rx="12" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="105" y="80" fill="#0F766E">DRAWER</text><text x="105" y="102" font-weight="normal" font-size="12" fill="#2b2118">creditor who writes the bill</text><rect x="245" y="50" width="150" height="70" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="80" fill="#B45309">DRAWEE</text><text x="320" y="102" font-weight="normal" font-size="12" fill="#2b2118">debtor who accepts it</text><rect x="460" y="50" width="150" height="70" rx="12" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="535" y="80" fill="#065F46">PAYEE</text><text x="535" y="102" font-weight="normal" font-size="12" fill="#2b2118">receives the money</text></g><g stroke="#2b2118" stroke-width="3" fill="#2b2118"><path d="M180 85 H243"/><polygon points="245,85 233,78 233,92"/><path d="M395 85 H458"/><polygon points="460,85 448,78 448,92"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118" text-anchor="middle"><text x="212" y="72">draws and sends</text><text x="427" y="72">pays on due date</text><text x="320" y="170" font-weight="bold" fill="#0F766E">Discounting: the holder sells the bill to a bank before it is due</text><text x="320" y="192">Face value ₦10,000, discount ₦300, cash received ₦9,700</text><text x="320" y="218" fill="#8a7a66">The drawer and payee are often the same person.</text></g></svg>`, cap: "A bill of exchange is a written order by the drawer to the drawee to pay a sum on a fixed date to the payee." },
        { t: "kp", title: "Key points: bills of exchange", items: [
          "A **bill of exchange** is a written, unconditional order by the **drawer** to the **drawee** to pay a fixed sum on a set date to the **payee** (often the drawer). When the drawee signs it, he **accepts** it.",
          "Types: **trade bill** (for goods) and **accommodation bill** (to help a friend raise money). A **promissory note** is a promise to pay, signed by the debtor.",
          "**Maturity:** the due date (for example 3 months after date). **Dishonour:** the drawee fails to pay; the holder may **note** the bill and recover from the drawer.",
          "**Discounting:** the holder sells the bill to a bank before maturity and receives less than face value; the difference is **discount** (an expense).",
          "**Endorsement:** the holder signs the back to transfer the bill to someone else; this is also called **negotiation**.",
          "**Entries:** drawer: when the bill is accepted, Dr Bills Receivable, Cr Debtor. Drawee: Dr Creditor, Cr Bills Payable. At maturity the drawer debits Bank and credits Bills Receivable; the drawee debits Bills Payable and credits Bank."
        ] },
        { t: "ex", q: "A bill for ₦20,000 is discounted by the holder at 4% of face value. Find the cash received.", steps: ["Discount = 4% of 20,000 = 800.", "Cash = 20,000 - 800."], a: "₦19,200 (discount ₦800 is an expense)" },
        { t: "h", x: "Capital and revenue items" },
        { t: "table", head: ["Capital expenditure", "Revenue expenditure"], rows: [
          ["Buys, improves or extends a fixed asset (a van, a building, installation)", "Day-to-day running costs (repairs, wages, rent, fuel)"],
          ["Benefits the business for more than one year", "Benefits the current year only"],
          ["Appears on the balance sheet", "Appears in the profit and loss account"],
          ["Cost of bringing the asset into use: delivery, legal fees, installation", "Maintenance and repair of an asset"],
          ["Example: ₦500,000 machine", "Example: ₦20,000 repair of the machine"]
        ], cap: "Capital versus revenue expenditure" },
        { t: "h", x: "Accounting concepts" },
        { t: "table", head: ["Concept", "Meaning"], rows: [
          ["Business entity", "The business is separate from its owner; private expenses are drawings"],
          ["Going concern", "The business will continue for the foreseeable future, so assets are not valued at break-up value"],
          ["Historical cost", "Assets are recorded at the price paid, not the market value"],
          ["Money measurement", "Only items measurable in money are recorded"],
          ["Duality (dual aspect)", "Every transaction has a debit and an equal credit"],
          ["Accruals (matching)", "Revenue and expenses are matched to the period they relate to, not when cash moves"],
          ["Prudence", "Do not overstate profit or assets: anticipate losses, not profits"],
          ["Consistency", "Use the same methods from period to period"],
          ["Materiality", "Trivial items need not follow strict rules"],
          ["Realisation", "Revenue is recognised when the sale is made (goods delivered), not when cash is received"],
          ["Periodicity", "Divide the life of the business into accounting periods, usually a year"]
        ], cap: "Accounting concepts and conventions" },
        { t: "trap", x: "The provision for doubtful debts is not the same as bad debts written off: bad debts are certain, the provision is an estimate. Only the change in provision is charged each year. Also, do not charge a repair to the asset account (it is revenue), and do not charge the purchase of a machine to expenses." },
        { t: "jamb", x: "Expect the double entry for bad debts and the provision, the parties to a bill of exchange, discounting, a capital versus revenue item, and the matching of a concept (prudence, consistency, going concern) to a situation." },
        { t: "recap", items: ["Provision: charge only the change.", "Bill: drawer, drawee, payee.", "Capital expenditure builds assets; revenue expenditure runs the business.", "Prudence: never overstate profit."] },
        { t: "mcq", items: [
          { q: "The person who accepts a bill of exchange is the", o: ["drawee", "drawer", "payee", "endorser"], a: 0, why: "The drawee signs to agree to pay." },
          { q: "Expenditure to repair a lorry is", o: ["revenue expenditure", "capital expenditure", "drawings", "capital"], a: 0, why: "It maintains the existing asset." },
          { q: "Valuing stock at the lower of cost and NRV follows the concept of", o: ["prudence", "going concern", "consistency", "duality"], a: 0, why: "Losses are anticipated; profits are not." },
          { q: "A provision for doubtful debts is shown on the balance sheet as a deduction from", o: ["debtors", "stock", "creditors", "capital"], a: 0, why: "It shows the debtors at the amount expected to be collected." }
        ] }
      ]
    }
  ]
};
