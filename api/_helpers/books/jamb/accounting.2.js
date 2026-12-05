export default {
  id: "accounting",
  subject: "Financial Accounting",
  title: "Financial Accounting",
  color: "#0F766E",
  tint: "#CCFBF1",
  tagline: "JAMB UTME Accounting in key points: partnership, club and company accounts and ratios with worked figures, layouts and practice.",
  chapters: [
    {
      id: "partnership-accounts",
      title: "Partnership Accounts: Appropriation, Capital and Current Accounts",
      goal: "After this chapter you can share a partnership's profit using the partnership agreement and prepare the appropriation and capital accounts.",
      blocks: [
        { t: "p", x: "A partnership is a business owned by two or more people who share profits and losses. The rules for sharing come from the partnership agreement; where there is no agreement, profits are shared equally with no interest and no salaries." },
        { t: "kp", title: "Key points: partnerships", items: [
          "A partnership has 2 to 20 partners (banks up to 10) with **unlimited liability**; a deed or agreement states how profit is shared.",
          "The **appropriation account** shows how net profit is shared after the profit and loss account.",
          "Common items in the agreement: **interest on capital**, **interest on drawings** (charged to the partner), **partners' salaries** and the **profit-sharing ratio**.",
          "Interest on capital and salaries are shares of profit, not expenses: they are shown in the appropriation account, not in the profit and loss account.",
          "**Fixed capital accounts** stay the same; profit shares, salaries, interest and drawings go through the **current accounts**.",
          "Without an agreement (Partnership Act): equal sharing, no salaries, no interest on capital, interest of 5% on loans from partners."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Appropriation account layout: net profit, less interest on capital, partners salaries, then balance shared in profit ratio"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="middle"><rect x="190" y="26" width="260" height="38" rx="10" fill="#0F766E"/><text x="320" y="50" fill="#fff" font-weight="bold">Net profit from P and L</text><rect x="190" y="92" width="260" height="38" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="320" y="116" fill="#2b2118">less Interest on capital</text><rect x="190" y="152" width="260" height="38" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="320" y="176" fill="#2b2118">less Partners' salaries</text><rect x="190" y="212" width="260" height="38" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="236" fill="#2b2118" font-weight="bold">Balance shared in the ratio</text></g><g stroke="#2b2118" stroke-width="3"><line x1="320" y1="64" x2="320" y2="90"/><line x1="320" y1="130" x2="320" y2="150"/><line x1="320" y1="190" x2="320" y2="210"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#8a7a66"><text x="470" y="116">add: interest on drawings</text><text x="470" y="176">(charged to partners)</text><text x="60" y="270">Current accounts receive these shares.</text></g></svg>`, cap: "The appropriation account shares net profit step by step: interest, salaries, then the balance in the ratio." },
        { t: "table", head: ["Item", "Partner A", "Partner B", "Total"], rows: [
          ["Capital", "N40,000", "N20,000", "N60,000"],
          ["Interest on capital (10%)", "N4,000", "N2,000", "N6,000"],
          ["Salary", "-", "N6,000", "N6,000"],
          ["Balance shared 3:2", "N22,800", "N15,200", "N38,000"],
          ["Total share of profit", "N26,800", "N23,200", "N50,000"]
        ], cap: "Worked example: net profit N50,000" },
        { t: "ex", q: "A and B share profits 3:2. Capital: A N40,000, B N20,000. Interest on capital 10%; B gets a salary of N6,000. Net profit is N50,000. Show how it is shared.", steps: ["Interest: A 4,000; B 2,000 (total 6,000).", "Salary: B 6,000. Total so far 12,000.", "Balance = 50,000 - 12,000 = 38,000, shared 3:2: A = 22,800, B = 15,200.", "A's share = 4,000 + 22,800 = 26,800; B's share = 2,000 + 6,000 + 15,200 = 23,200."], a: "A: N26,800; B: N23,200" },
        { t: "ex", q: "Without any agreement, P and Q make a profit of N30,000. How much does each get?", steps: ["No agreement means equal sharing, no salaries and no interest.", "30,000 / 2."], a: "N15,000 each" },
        { t: "h", x: "Admission, goodwill and retirement" },
        { t: "kp", title: "Key points: changes in a partnership", items: [
          "**Goodwill** is the value of a business over and above the value of its net assets (reputation, location, customers).",
          "When a partner is admitted or leaves, goodwill is valued and the old partners are credited in their old profit ratio.",
          "Goodwill is often written off immediately in the new ratio: debit the partners' capital accounts in the new ratio, credit them in the old ratio.",
          "A partner can **retire** or **die**: the partner is paid out of the partnership, often through a loan account.",
          "**Dissolution** ends the partnership: assets are sold, liabilities settled, and any balance shared among the partners."
        ] },
        { t: "ex", q: "A and B share profits equally and take C in for a one-third share. Goodwill is valued at N30,000. By how much is each old partner credited for goodwill?", steps: ["Old ratio is 1:1, so each old partner gets half of the goodwill.", "30,000 / 2 = 15,000 each."], a: "N15,000 for each of A and B" },
        { t: "trap", x: "Interest on drawings is charged to the partner (it increases profit shared) while interest on capital is given to the partner. Also, salaries and interest on capital appear in the appropriation account, never as expenses in the profit and loss account." },
        { t: "jamb", x: "Expect a profit-sharing calculation with interest and salary, the difference between fixed and fluctuating capital, what happens with no partnership agreement, and a goodwill question on admission." },
        { t: "recap", items: ["Appropriation account shares profit.", "Interest on capital and salaries are appropriations, not expenses.", "No agreement: equal shares, no interest on capital, no salaries.", "Goodwill is credited to old partners in the old ratio."] },
        { t: "mcq", items: [
          { q: "Interest on capital is shown in the", o: ["trading account", "profit and loss account", "appropriation account", "balance sheet only"], a: 2, why: "It is a share of profit, so it appears in the appropriation account." },
          { q: "Where there is no partnership agreement, profits are shared", o: ["in proportion to capital", "equally", "by age", "by salary"], a: 1, why: "The Partnership Act requires equal sharing." },
          { q: "Goodwill is best described as", o: ["a tangible asset", "the value of reputation over net assets", "cash in hand", "a current liability"], a: 1, why: "It is the extra value of the business beyond its net assets." },
          { q: "The maximum number of partners in an ordinary trading partnership is", o: ["5", "10", "20", "50"], a: 2, why: "Up to 20 partners are allowed." }
        ] }
      ]
    },
    {
      id: "club-accounts",
      title: "Accounts of Clubs, Societies and Non-Profit Organisations",
      goal: "After this chapter you can prepare a receipts and payments account, an income and expenditure account and a balance sheet with accumulated fund.",
      blocks: [
        { t: "p", x: "Clubs, churches, schools and societies do not trade for profit, so they do not use a profit and loss account. They use the receipts and payments account and the income and expenditure account." },
        { t: "table", head: ["Item", "Receipts and payments", "Income and expenditure"], rows: [
          ["Basis", "Cash basis: only cash received and paid", "Accrual basis: income earned and expenses incurred"],
          ["Starts with", "Opening cash and bank balance", "Nothing (no opening balance)"],
          ["Ends with", "Closing cash and bank balance", "Surplus or deficit"],
          ["Includes capital items", "Yes: buying equipment appears", "No: only revenue items"],
          ["Includes non-cash items", "No", "Yes: depreciation, accruals"]
        ], cap: "Two accounts compared" },
        { t: "kp", title: "Key points: club accounts", items: [
          "**Accumulated fund** is the capital of a club: assets minus liabilities at the start.",
          "**Surplus** (income greater than expenditure) increases the accumulated fund; **deficit** reduces it.",
          "A club that sells refreshments prepares a **bar trading account** and carries its profit or loss to the income and expenditure account.",
          "Subscriptions in arrears are owed by members; subscriptions in advance are paid before the year they belong to.",
          "Life membership fees are spread over several years or put in a capital fund.",
          "Entrance fees may be treated as income or capital depending on the rules."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Subscriptions for the year equal cash received, plus closing arrears and opening advance, minus opening arrears and closing advance"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="middle"><rect x="40" y="40" width="160" height="50" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="120" y="62" fill="#2b2118" font-weight="bold">Cash received</text><text x="120" y="80" fill="#2b2118">N52,000</text><rect x="240" y="40" width="160" height="50" rx="10" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="320" y="62" fill="#2b2118" font-weight="bold">+ Closing arrears</text><text x="320" y="80" fill="#2b2118">N6,000</text><rect x="440" y="40" width="160" height="50" rx="10" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="520" y="62" fill="#2b2118" font-weight="bold">+ Opening advance</text><text x="520" y="80" fill="#2b2118">N2,000</text><rect x="140" y="120" width="160" height="50" rx="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2"/><text x="220" y="142" fill="#2b2118" font-weight="bold">- Opening arrears</text><text x="220" y="160" fill="#2b2118">N4,000</text><rect x="340" y="120" width="160" height="50" rx="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2"/><text x="420" y="142" fill="#2b2118" font-weight="bold">- Closing advance</text><text x="420" y="160" fill="#2b2118">N3,000</text><rect x="190" y="205" width="260" height="46" rx="12" fill="#0F766E"/><text x="320" y="233" fill="#fff" font-weight="bold">Income for the year = N53,000</text></g></svg>`, cap: "Adjust the cash received for arrears and advances to find the subscriptions earned for the year." },
        { t: "formula", label: "Subscription adjustment", f: "Subscriptions for the year = cash received + closing arrears + opening advance - opening arrears - closing advance", note: "Arrears are owed to the club (a current asset); advance is a liability. Use this formula for any income item with accruals and prepayments." },
        { t: "ex", q: "A club received N52,000 in subscriptions. Opening arrears N4,000; opening advance N2,000; closing arrears N6,000; closing advance N3,000. Find the subscriptions for the year.", steps: ["Start with cash: 52,000.", "Add closing arrears 6,000 and opening advance 2,000: 60,000.", "Subtract opening arrears 4,000 and closing advance 3,000: 53,000."], a: "N53,000" },
        { t: "ex", q: "A club's assets are N600,000 and its liabilities N100,000 at the start of the year. Find the accumulated fund.", steps: ["Accumulated fund = assets - liabilities = 600,000 - 100,000."], a: "N500,000" },
        { t: "ex", q: "A club's bar sold goods for N80,000 and the cost of the goods was N55,000. Bar expenses were N10,000. Find the bar profit.", steps: ["Gross profit = 80,000 - 55,000 = 25,000.", "Net bar profit = 25,000 - 10,000."], a: "N15,000 (carried to the income and expenditure account)" },
        { t: "ex", q: "Total income is N120,000 and total expenditure is N135,000. State the result and its effect.", steps: ["Expenditure is greater than income.", "There is a deficit of 15,000."], a: "A deficit of N15,000; the accumulated fund falls by N15,000" },
        { t: "trap", x: "Do not treat the purchase of equipment as expenditure in the income and expenditure account; it is a capital item that goes in the balance sheet. Only the depreciation is charged. Also, a club has no 'capital' in the business sense: it has an accumulated fund." },
        { t: "jamb", x: "Expect the difference between the two accounts, a subscriptions adjustment, the accumulated fund calculation, the bar trading profit, and surplus versus deficit." },
        { t: "recap", items: ["Clubs use receipts and payments and income and expenditure accounts.", "Accumulated fund = assets - liabilities.", "Subscriptions: adjust cash for arrears and advance.", "Surplus adds to the fund; deficit reduces it."] },
        { t: "mcq", items: [
          { q: "The capital of a non-profit club is called the", o: ["share capital", "accumulated fund", "drawings", "goodwill"], a: 1, why: "It is the club's assets less liabilities." },
          { q: "An excess of expenditure over income is a", o: ["surplus", "deficit", "profit", "gain"], a: 1, why: "Expenditure greater than income gives a deficit." },
          { q: "Receipts and payments account is prepared on the", o: ["cash basis", "accrual basis only", "fair value basis", "historic basis"], a: 0, why: "It records actual cash received and paid." },
          { q: "Subscriptions paid before the year they relate to are", o: ["arrears", "advance", "accruals", "deposits"], a: 1, why: "Subscriptions in advance are received early." }
        ] }
      ]
    },
    {
      id: "company-accounts-ratios",
      title: "Company Accounts and Financial Ratios",
      goal: "After this chapter you can describe share capital and dividends, interpret the main ratios and judge a business's liquidity and profitability.",
      blocks: [
        { t: "p", x: "A company is a separate legal person owned by shareholders with limited liability. Its accounts show share capital and reserves instead of a single owner's capital, and ratios help owners and lenders judge how well it is doing." },
        { t: "table", head: ["Type", "Features"], rows: [
          ["Ordinary shares", "Dividend varies with profit; voting rights; carry the most risk"],
          ["Preference shares", "Fixed dividend paid first; usually no vote; may be cumulative or redeemable"],
          ["Debentures", "A loan to the company; carries interest (not dividend) paid before tax"],
          ["Authorised capital", "Maximum share capital the company may issue"],
          ["Issued capital", "Share capital actually issued"],
          ["Reserves", "Profit kept in the business (retained earnings, share premium)"]
        ], cap: "Company capital terms" },
        { t: "kp", title: "Key points: company accounts", items: [
          "A **dividend** is the part of profit paid to shareholders; it is shown in the appropriation account of a company.",
          "A **bonus (scrip) issue** gives free shares from reserves; a **rights issue** offers new shares to existing shareholders.",
          "**Debenture interest** is an expense charged before profit, but dividends are an appropriation of profit.",
          "**Share premium** arises when shares are issued above their face (nominal) value.",
          "Shareholders' funds = issued share capital + reserves.",
          "Directors prepare the accounts; auditors check them and report to shareholders."
        ] },
        { t: "ex", q: "A company has 500,000 ordinary shares of 50 kobo each and declares a 10% dividend. Find the dividend payable.", steps: ["Nominal value = 500,000 x N0.50 = N250,000.", "Dividend = 10% x 250,000."], a: "N25,000" },
        { t: "ex", q: "A company has N100,000 of 8% preference shares. Find the annual preference dividend.", steps: ["8% x 100,000."], a: "N8,000" },
        { t: "h", x: "Financial ratios" },
        { t: "table", head: ["Ratio", "Formula", "What it measures"], rows: [
          ["Current ratio", "Current assets / current liabilities", "Short-term liquidity (ideal about 2:1)"],
          ["Quick (acid test) ratio", "(Current assets - stock) / current liabilities", "Immediate liquidity (ideal about 1:1)"],
          ["Gross profit margin", "(Gross profit / sales) x 100%", "Profit on trading"],
          ["Net profit margin", "(Net profit / sales) x 100%", "Profit after all expenses"],
          ["Return on capital employed", "(Net profit / capital employed) x 100%", "Efficiency in using capital"],
          ["Stock turnover", "Cost of sales / average stock", "How fast stock is sold"],
          ["Debtors collection period", "(Debtors / credit sales) x 365 days", "How long customers take to pay"],
          ["Gearing", "Long-term loans / capital employed", "Dependence on borrowing"]
        ], cap: "Key accounting ratios" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three cards showing a current ratio of 2 to 1, a quick ratio of 1.33 to 1 and a gross profit margin of 20 percent from a worked example"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="36" y="36" width="176" height="150" rx="14" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/><text x="124" y="64" font-size="14" font-weight="bold" fill="#0F766E">Current ratio</text><text x="124" y="112" font-size="30" font-weight="bold" fill="#2b2118">2 : 1</text><text x="124" y="146" font-size="12" fill="#2b2118">90,000 / 45,000</text><rect x="232" y="36" width="176" height="150" rx="14" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="64" font-size="14" font-weight="bold" fill="#B45309">Quick ratio</text><text x="320" y="112" font-size="30" font-weight="bold" fill="#2b2118">1.33 : 1</text><text x="320" y="146" font-size="12" fill="#2b2118">(90,000 - 30,000) / 45,000</text><rect x="428" y="36" width="176" height="150" rx="14" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="516" y="64" font-size="14" font-weight="bold" fill="#7C3AED">Gross margin</text><text x="516" y="112" font-size="30" font-weight="bold" fill="#2b2118">20%</text><text x="516" y="146" font-size="12" fill="#2b2118">40,000 / 200,000 x 100</text><text x="320" y="224" font-size="13" fill="#8a7a66">Worked example: current assets 90,000, stock 30,000, current liabilities 45,000, sales 200,000, gross profit 40,000.</text></g></svg>`, cap: "Ratios from one worked set of figures." },
        { t: "ex", q: "Current assets are N90,000 (including stock N30,000) and current liabilities N45,000. Find the current ratio and quick ratio.", steps: ["Current ratio = 90,000 / 45,000 = 2.", "Quick ratio = (90,000 - 30,000) / 45,000 = 60,000 / 45,000."], a: "Current ratio 2:1; quick ratio 1.33:1" },
        { t: "ex", q: "Sales are N200,000 and gross profit is N40,000. Find the gross profit margin.", steps: ["40,000 / 200,000 x 100%."], a: "20%" },
        { t: "ex", q: "Net profit is N30,000 and capital employed is N250,000. Find the return on capital employed.", steps: ["30,000 / 250,000 x 100%."], a: "12%" },
        { t: "ex", q: "Cost of sales is N120,000, opening stock N20,000 and closing stock N30,000. Find the stock turnover.", steps: ["Average stock = (20,000 + 30,000) / 2 = 25,000.", "Stock turnover = 120,000 / 25,000."], a: "4.8 times a year" },
        { t: "trap", x: "A very high current ratio is not always good: it may mean too much idle cash or unsold stock. Also, the quick ratio removes stock because stock cannot be turned into cash quickly. Do not mix up gross margin (trading profit) with net margin (after all expenses)." },
        { t: "jamb", x: "Expect share and dividend calculations, the difference between ordinary and preference shares, debentures, the current ratio, quick ratio, gross profit margin, return on capital employed and stock turnover." },
        { t: "recap", items: ["Ordinary shares share the risk; preference shares have fixed dividends; debentures are loans.", "Current ratio = current assets / current liabilities.", "Quick ratio leaves out stock.", "Margins are profit divided by sales times 100."] },
        { t: "mcq", items: [
          { q: "The ratio that excludes stock from current assets is the", o: ["current ratio", "quick ratio", "gearing ratio", "gross margin"], a: 1, why: "Quick (acid test) ratio = (current assets - stock) / current liabilities." },
          { q: "Debenture holders receive", o: ["dividends", "interest", "bonus shares", "salaries"], a: 1, why: "Debentures are loans and earn interest." },
          { q: "Gross profit N30,000 on sales N150,000 gives a margin of", o: ["5%", "20%", "30%", "50%"], a: 1, why: "30,000 / 150,000 x 100 = 20%." },
          { q: "Which shares usually have a fixed rate of dividend?", o: ["Ordinary", "Preference", "Bonus", "Deferred"], a: 1, why: "Preference shares carry a fixed dividend paid before ordinary dividends." }
        ] }
      ]
    }
  ]
};
