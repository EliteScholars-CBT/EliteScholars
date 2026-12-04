export default {
  id: "accounting",
  subject: "Accounting",
  title: "Principles of Accounting",
  color: "#0F766E",
  tint: "#CCFBF1",
  tagline: "Double entry, final accounts and adjustments with worked ledgers and statements you can follow line by line.",
  chapters: [
    {
      id: "double-entry",
      title: "Double Entry, Ledger and Trial Balance",
      goal: "After this chapter you can apply the accounting equation, post transactions with debit and credit rules and prepare a trial balance.",
      blocks: [
        { t: "p", x: "Accounting records the financial transactions of a business so its owners can see where money came from and where it went. The whole subject rests on one idea: every transaction has two sides, and the books must show both." },
        { t: "formula", label: "The accounting equation", f: "Assets = Capital + Liabilities", note: "Assets are what the business owns, liabilities are what it owes, and capital is the owner's stake. Every transaction keeps both sides equal." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rules of debit and credit: assets and expenses increase on the debit side; liabilities, capital and income increase on the credit side"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="50" y="40" width="240" height="210" rx="12" fill="#CCFBF1" stroke="#0F766E" stroke-width="3"/><text x="170" y="72" font-size="20" font-weight="bold" fill="#0F766E">DEBIT (left)</text><text x="170" y="112" font-size="15" fill="#2b2118">Increases in assets</text><text x="170" y="140" font-size="15" fill="#2b2118">Increases in expenses</text><text x="170" y="168" font-size="15" fill="#2b2118">Decreases in liabilities</text><text x="170" y="196" font-size="15" fill="#2b2118">Decreases in capital</text><text x="170" y="230" font-size="13" fill="#8a7a66">Cash, stock, equipment, rent paid</text><rect x="350" y="40" width="240" height="210" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="470" y="72" font-size="20" font-weight="bold" fill="#B45309">CREDIT (right)</text><text x="470" y="112" font-size="15" fill="#2b2118">Increases in liabilities</text><text x="470" y="140" font-size="15" fill="#2b2118">Increases in capital</text><text x="470" y="168" font-size="15" fill="#2b2118">Increases in income</text><text x="470" y="196" font-size="15" fill="#2b2118">Decreases in assets</text><text x="470" y="230" font-size="13" fill="#8a7a66">Creditors, capital, sales</text></g><line x1="320" y1="40" x2="320" y2="250" stroke="#2b2118" stroke-width="2" stroke-dasharray="4 4"/></svg>`, cap: "Debit means the left side of the account and credit the right side. Which one increases an account depends on the type of account." },
        { t: "mnem", x: "DEAD CLIC: Debit Expenses, Assets, Drawings; Credit Liabilities, Income, Capital. These are the accounts that increase on that side." },
        { t: "kp", title: "Key points: double entry", items: [
          "Every transaction is recorded twice: once as a debit in one account and once as a credit in another, for the same amount.",
          "The **journal** is the book of original entry; the **ledger** holds the accounts.",
          "Purchases and sales of goods for cash go through the cash account; on credit, through the creditor's or debtor's account.",
          "Drawings (owner takes money or goods) reduce capital and are debited to the drawings account.",
          "A **debtor** owes the business money (an asset); a **creditor** is owed money by the business (a liability).",
          "The trial balance lists all ledger balances; if debit and credit totals agree, the posting is arithmetically correct."
        ] },
        { t: "ex", q: "Name the accounts debited and credited when the owner starts business with ₦100,000 cash, and when goods costing ₦30,000 are bought for cash.", steps: ["Starting capital: debit Cash (asset up), credit Capital (owner's stake up).", "Purchase for cash: debit Purchases (expense), credit Cash (asset down)."], a: "Dr Cash, Cr Capital ₦100,000; then Dr Purchases, Cr Cash ₦30,000" },
        { t: "h", x: "Trial balance" },
        { t: "p", x: "After posting these transactions: capital ₦100,000 cash; goods bought for cash ₦30,000; equipment bought on credit ₦40,000; goods sold for cash ₦50,000; rent paid ₦5,000, the account balances give a trial balance." },
        { t: "table", head: ["Account", "Debit (₦)", "Credit (₦)"], rows: [
          ["Cash (100,000 - 30,000 + 50,000 - 5,000)", "115,000", "-"],
          ["Capital", "-", "100,000"],
          ["Purchases", "30,000", "-"],
          ["Equipment", "40,000", "-"],
          ["Creditors", "-", "40,000"],
          ["Sales", "-", "50,000"],
          ["Rent", "5,000", "-"],
          ["Totals", "190,000", "190,000"]
        ], cap: "Trial balance: both columns equal ₦190,000" },
        { t: "kp", title: "Errors a trial balance does not reveal", items: [
          "**Omission**: a transaction left out completely.",
          "**Commission**: right amount posted to the wrong account of the same type.",
          "**Principle**: an item posted to the wrong class of account (e.g. equipment treated as an expense).",
          "**Compensating errors**: two mistakes of equal size that cancel.",
          "**Original entry** and **reversal** errors (wrong amount in both books, or debit and credit swapped)."
        ] },
        { t: "trap", x: "A balanced trial balance does not prove the books are correct. It only proves total debits equal total credits. Omission, commission, principle and compensating errors all leave it balanced." },
        { t: "jamb", x: "Typical items: the accounting equation, which account to debit and credit, items in the trial balance, errors not disclosed by it, and the difference between a debtor and a creditor." },
        { t: "recap", items: ["Assets = Capital + Liabilities.", "Debit assets and expenses increase; credit liabilities, capital and income increase.", "Trial balance totals must agree but may still hide errors.", "Debtors owe us; creditors are owed by us."] },
        { t: "mcq", items: [
          { q: "Goods sold on credit to Ade are recorded by debiting", o: ["Sales", "Cash", "Ade's account (debtor)", "Purchases"], a: 2, why: "Ade becomes a debtor and Sales is credited." },
          { q: "A business has assets of ₦500,000 and liabilities of ₦180,000. The capital is", o: ["₦180,000", "₦320,000", "₦500,000", "₦680,000"], a: 1, why: "Capital = 500,000 - 180,000." },
          { q: "Which of these errors would NOT be revealed by a trial balance?", o: ["one-sided entry", "compensating error", "wrong addition of an account", "a debit posted twice"], a: 1, why: "Compensating errors cancel out and leave the totals equal." },
          { q: "Drawings are", o: ["credited to cash", "debited to the drawings account", "an expense", "an asset"], a: 1, why: "Drawings reduce capital and are debited to the drawings account." }
        ] }
      ]
    },
    {
      id: "final-accounts",
      title: "Final Accounts: Trading, Profit and Loss and Balance Sheet",
      goal: "After this chapter you can prepare a trading account, profit and loss account and balance sheet and calculate gross and net profit.",
      blocks: [
        { t: "p", x: "At the end of the year a business prepares final accounts to show its profit and its financial position. The trading account finds gross profit, the profit and loss account finds net profit, and the balance sheet lists what it owns and owes on the last day." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flow from trial balance to trading account to profit and loss account to balance sheet"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="30" y="100" width="120" height="70" rx="12" fill="#E5E7EB" stroke="#6B7280" stroke-width="3"/><text x="90" y="130" font-size="14" font-weight="bold" fill="#2b2118">Trial</text><text x="90" y="150" font-size="14" font-weight="bold" fill="#2b2118">balance</text><rect x="180" y="100" width="130" height="70" rx="12" fill="#CCFBF1" stroke="#0F766E" stroke-width="3"/><text x="245" y="130" font-size="14" font-weight="bold" fill="#0F766E">Trading</text><text x="245" y="150" font-size="12" fill="#2b2118">gross profit</text><rect x="340" y="100" width="130" height="70" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/><text x="405" y="130" font-size="14" font-weight="bold" fill="#B45309">Profit and loss</text><text x="405" y="150" font-size="12" fill="#2b2118">net profit</text><rect x="500" y="100" width="110" height="70" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="3"/><text x="555" y="130" font-size="14" font-weight="bold" fill="#1D4ED8">Balance</text><text x="555" y="150" font-size="14" font-weight="bold" fill="#1D4ED8">sheet</text></g><g stroke="#2b2118" stroke-width="3"><line x1="150" y1="135" x2="172" y2="135"/><line x1="310" y1="135" x2="332" y2="135"/><line x1="470" y1="135" x2="492" y2="135"/></g><text x="320" y="230" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">Net profit joins the owner's capital on the balance sheet.</text></svg>`, cap: "Each statement feeds the next. The net profit is added to capital in the balance sheet." },
        { t: "formula", label: "Key profit formulas", f: "Net sales = Sales - Returns inwards;  Cost of goods sold = Opening stock + Net purchases - Closing stock;  Gross profit = Net sales - Cost of goods sold;  Net profit = Gross profit + Other income - Expenses", note: "Net purchases = Purchases - Returns outwards + Carriage inwards." },
        { t: "ex", q: "Sales ₦150,000; sales returns ₦5,000; opening stock ₦12,000; purchases ₦80,000; carriage inwards ₦3,000; purchases returns ₦4,000; closing stock ₦15,000. Salaries ₦20,000, rent ₦8,000, discount received ₦2,000. Find gross profit and net profit.", steps: [
          "Net sales = 150,000 - 5,000 = 145,000.",
          "Net purchases = 80,000 - 4,000 + 3,000 = 79,000.",
          "Cost of goods sold = 12,000 + 79,000 - 15,000 = 76,000.",
          "Gross profit = 145,000 - 76,000 = 69,000.",
          "Net profit = 69,000 + 2,000 - (20,000 + 8,000) = 43,000."
        ], a: "Gross profit ₦69,000; net profit ₦43,000" },
        { t: "table", head: ["Trading and profit and loss account (year ended 31 December)", "₦", "₦"], rows: [
          ["Sales", "150,000", "-"],
          ["Less: sales returns", "(5,000)", "145,000"],
          ["Opening stock", "12,000", "-"],
          ["Purchases", "80,000", "-"],
          ["Carriage inwards", "3,000", "-"],
          ["Less: purchases returns", "(4,000)", "-"],
          ["Goods available", "91,000", "-"],
          ["Less: closing stock", "(15,000)", "(76,000)"],
          ["Gross profit", "-", "69,000"],
          ["Add: discount received", "-", "2,000"],
          ["Less: salaries 20,000; rent 8,000", "-", "(28,000)"],
          ["Net profit", "-", "43,000"]
        ], cap: "The layout of the two accounts combined" },
        { t: "h", x: "The balance sheet" },
        { t: "kp", title: "Key points: balance sheet layout", items: [
          "Fixed (non-current) assets: land, buildings, equipment, vehicles.",
          "Current assets: closing stock, debtors, bank, cash, prepayments (listed from the least liquid).",
          "Current liabilities: creditors, bank overdraft, accruals; long-term liabilities: loans due after one year.",
          "Capital: opening capital + net profit - drawings.",
          "Working capital = current assets - current liabilities.",
          "Both sides of the balance sheet must total the same amount."
        ] },
        { t: "ex", q: "Opening capital ₦200,000; net profit ₦43,000; drawings ₦18,000. Find closing capital.", steps: ["200,000 + 43,000 - 18,000."], a: "₦225,000" },
        { t: "ex", q: "Current assets are stock ₦15,000, debtors ₦22,000 and cash ₦8,000; current liabilities are creditors ₦18,000. Find working capital and the current ratio.", steps: ["Current assets = 45,000.", "Working capital = 45,000 - 18,000 = 27,000.", "Current ratio = 45,000 / 18,000 = 2.5."], a: "Working capital ₦27,000; current ratio 2.5 : 1" },
        { t: "trap", x: "Closing stock is subtracted in the trading account and also appears as a current asset in the balance sheet. Students often forget one of these. Also, gross profit is not net profit: expenses such as rent and salaries come off only in the profit and loss account." },
        { t: "jamb", x: "Common calculations: cost of goods sold, gross profit, net profit, closing capital, working capital, and gross profit margin (gross profit / net sales × 100). Practise one full set of accounts until the layout is automatic." },
        { t: "recap", items: ["COGS = opening stock + net purchases - closing stock.", "Gross profit = net sales - COGS.", "Net profit = gross profit + other income - expenses.", "Closing capital = opening capital + net profit - drawings."] },
        { t: "mcq", items: [
          { q: "Opening stock ₦8,000; purchases ₦52,000; closing stock ₦10,000. The cost of goods sold is", o: ["₦50,000", "₦60,000", "₦70,000", "₦2,000"], a: 0, why: "8,000 + 52,000 - 10,000 = 50,000." },
          { q: "Sales ₦90,000 and cost of goods sold ₦60,000 give a gross profit of", o: ["₦30,000", "₦50,000", "₦150,000", "₦20,000"], a: 0, why: "90,000 - 60,000." },
          { q: "Net profit is found in the", o: ["trading account", "profit and loss account", "trial balance", "cash book"], a: 1, why: "Expenses are deducted in the profit and loss account." },
          { q: "Current assets ₦40,000 and current liabilities ₦25,000 give working capital of", o: ["₦15,000", "₦25,000", "₦40,000", "₦65,000"], a: 0, why: "40,000 - 25,000." }
        ] }
      ]
    },
    {
      id: "adjustments-bank",
      title: "Depreciation, Accruals and Bank Reconciliation",
      goal: "After this chapter you can compute depreciation, adjust for accruals and prepayments, and reconcile the cash book with a bank statement.",
      blocks: [
        { t: "p", x: "Before final accounts are prepared, adjustments make sure each expense belongs to the right year and that assets show a fair value. These topics also appear as short, calculation-based questions." },
        { t: "h", x: "Depreciation" },
        { t: "def", term: "Depreciation", x: "The fall in value of a fixed asset through use, wear and tear or the passing of time. It is charged as an expense each year; it does not mean cash is paid out." },
        { t: "formula", label: "Depreciation methods", f: "Straight line: annual charge = (Cost - Residual value) / Useful life;  Reducing balance: annual charge = rate % × net book value at start of the year", note: "Net book value (NBV) = cost - accumulated depreciation." },
        { t: "ex", q: "A machine costs ₦500,000, has a residual value of ₦50,000 and a life of 5 years. Find the annual straight-line depreciation and the NBV after 2 years.", steps: ["Annual charge = (500,000 - 50,000)/5 = 90,000.", "After 2 years accumulated depreciation = 180,000.", "NBV = 500,000 - 180,000."], a: "₦90,000 a year; NBV ₦320,000" },
        { t: "ex", q: "The same machine is depreciated at 20% on the reducing balance. Find the charge for years 1 and 2.", steps: ["Year 1: 20% × 500,000 = 100,000, NBV 400,000.", "Year 2: 20% × 400,000 = 80,000, NBV 320,000."], a: "Year 1: ₦100,000; year 2: ₦80,000" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Net book value of a machine falling year by year: straight line falls by equal steps, reducing balance falls by smaller steps each year"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="90" y1="250" x2="570" y2="250" stroke="#2b2118" stroke-width="2"/><line x1="90" y1="250" x2="90" y2="40" stroke="#2b2118" stroke-width="2"/><polyline points="110,60 210,102 310,144 410,186 510,228" fill="none" stroke="#0F766E" stroke-width="4"/><polyline points="110,60 210,100 310,132 410,158 510,178" fill="none" stroke="#B45309" stroke-width="4" stroke-dasharray="8 5"/><g fill="#0F766E"><circle cx="110" cy="60" r="5"/><circle cx="210" cy="102" r="5"/><circle cx="310" cy="144" r="5"/><circle cx="410" cy="186" r="5"/><circle cx="510" cy="228" r="5"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118"><text x="100" y="270">0</text><text x="200" y="270">1</text><text x="300" y="270">2</text><text x="400" y="270">3</text><text x="500" y="270">4 (years)</text><text x="388" y="92" fill="#0F766E" font-weight="bold">Straight line: equal steps</text><text x="388" y="112" fill="#B45309" font-weight="bold">Reducing balance: smaller steps</text></g><text x="40" y="60" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">NBV</text></svg>`, cap: "Straight line takes the same amount each year; reducing balance takes the most in the early years." },
        { t: "h", x: "Accruals and prepayments" },
        { t: "compare", left: { title: "Accrued expense", items: ["Expense incurred but not yet paid.", "Add to the expense in the profit and loss account.", "Shown as a current liability.", "Example: wages owed at year end."] }, right: { title: "Prepaid expense", items: ["Paid in advance for the next period.", "Deduct from the expense in the profit and loss account.", "Shown as a current asset.", "Example: rent paid for next year."] } },
        { t: "ex", q: "Rent paid in the year is ₦12,000, of which ₦3,000 is for next year. Wages paid are ₦40,000, and ₦5,000 is still owed. Find the expense to charge for each.", steps: ["Rent expense = 12,000 - 3,000 prepaid = 9,000.", "Wages expense = 40,000 + 5,000 accrued = 45,000."], a: "Rent ₦9,000; wages ₦45,000" },
        { t: "h", x: "Bank reconciliation" },
        { t: "p", x: "The cash book and the bank statement may differ at the same date because of timing and items one side has not yet recorded. A reconciliation explains the difference." },
        { t: "table", head: ["Item", "Where it appears first", "Action in reconciliation"], rows: [
          ["Unpresented cheque (issued, not yet cleared)", "Cash book", "Deduct from the statement balance"],
          ["Uncredited lodgement (deposited, not yet credited)", "Cash book", "Add to the statement balance"],
          ["Bank charges, interest or direct debits", "Bank statement", "Adjust the cash book first"],
          ["Direct credits (customer paid into the bank)", "Bank statement", "Adjust the cash book first"],
          ["Dishonoured cheque", "Bank statement", "Credit the cash book"]
        ], cap: "Reconciling items" },
        { t: "ex", q: "The cash book shows a bank balance of ₦85,000. Bank charges of ₦1,500 appear on the statement only. Cheques of ₦12,000 are unpresented and lodgements of ₦8,000 are not yet credited by the bank. Find the corrected cash book balance and the bank statement balance.", steps: ["Corrected cash book = 85,000 - 1,500 = 83,500.", "Bank statement = 83,500 + 12,000 (unpresented cheques) - 8,000 (uncredited lodgements) = 87,500.", "Check: 87,500 + 8,000 - 12,000 = 83,500."], a: "Corrected cash book ₦83,500; bank statement ₦87,500" },
        { t: "trap", x: "Unpresented cheques and uncredited lodgements are timing differences: they need no change in the cash book. Bank charges and direct credits are not yet in the cash book, so the cash book must be updated first." },
        { t: "jamb", x: "Expect questions on straight-line and reducing-balance depreciation, accruals and prepayments in the profit and loss account, and the reconciling items between a cash book and a bank statement." },
        { t: "recap", items: ["Straight line: (cost - residual) / life.", "Reducing balance: a percentage of the current NBV.", "Accruals add to expenses; prepayments reduce them.", "Update the cash book for bank-only items, then reconcile the timing items."] },
        { t: "mcq", items: [
          { q: "A van costs ₦1,200,000, has a residual value of ₦200,000 and a life of 5 years. Straight-line depreciation per year is", o: ["₦200,000", "₦240,000", "₦280,000", "₦1,000,000"], a: 0, why: "(1,200,000 - 200,000)/5 = 200,000." },
          { q: "An asset with NBV of ₦400,000 is depreciated at 10% on the reducing balance. The charge for the year is", o: ["₦40,000", "₦4,000", "₦400,000", "₦90,000"], a: 0, why: "10% × 400,000 = 40,000." },
          { q: "Wages accrued at the year end are shown in the balance sheet as", o: ["a current asset", "a current liability", "capital", "a fixed asset"], a: 1, why: "They are owed by the business." },
          { q: "Unpresented cheques are", o: ["added to the bank statement balance", "deducted from the bank statement balance", "entered in the cash book again", "ignored"], a: 1, why: "They reduce the true bank balance once cleared." }
        ] }
      ]
    }
  ]
};
