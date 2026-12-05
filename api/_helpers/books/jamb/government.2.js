export default {
  id: "government",
  subject: "Government",
  title: "Government",
  color: "#3F6212",
  tint: "#ECFCCB",
  tagline: "JAMB UTME Government in key points: concepts, Nigerian political history, institutions, timelines and practice for every repeated topic.",
  chapters: [
    {
      id: "parties-elections-pressure-groups",
      title: "Political Parties, Elections, Pressure Groups and Public Opinion",
      goal: "After this chapter you can explain the functions of political parties, electoral systems, the role of INEC and the work of pressure groups.",
      blocks: [
        { t: "p", x: "This chapter covers how citizens take part in politics. Learn the definitions and the lists of functions and types; each one is a favourite JAMB question." },
        { t: "kp", title: "Key points: political parties", items: [
          "A **political party** is an organised group of people with similar ideas who seek to win power through elections and form the government.",
          "Functions: selecting candidates, mobilising voters, forming the government or acting as the opposition, educating the public and aggregating interests.",
          "Types of party system: **one-party** (only one party allowed), **two-party** (two dominant parties, e.g. the USA) and **multi-party** (many parties, e.g. Nigeria today).",
          "A party manifesto is the written programme a party presents to voters during campaigns.",
          "Weaknesses in Nigerian parties include ethnic and regional bases, lack of internal democracy and money politics."
        ] },
        { t: "h", x: "Elections and electoral systems" },
        { t: "table", head: ["System", "How it works", "Merit", "Demerit"], rows: [
          ["Simple majority (first past the post)", "Candidate with the most votes wins, even without a majority", "Simple and cheap", "Many votes are wasted"],
          ["Absolute majority (two-round)", "Winner needs more than 50% or goes to a run-off", "Winner has wide support", "Costly and slow"],
          ["Proportional representation", "Seats shared in proportion to the votes won", "Fair to small parties", "Complex; can give weak coalitions"],
          ["Plurality with spread (Nigeria's presidential rule)", "Highest votes plus at least 25% in two-thirds of the states", "Encourages national spread", "Can lead to disputes"]
        ], cap: "Electoral systems" },
        { t: "kp", title: "Key points: elections", items: [
          "**Suffrage** is the right to vote; universal adult suffrage gives every adult citizen that right (18 and above in Nigeria).",
          "The Independent National Electoral Commission (**INEC**) registers voters, conducts elections, registers parties and announces results.",
          "A **by-election** fills a vacant seat; a **referendum** asks voters to decide directly on one issue; a **plebiscite** is similar and asks a region to decide its status.",
          "Electoral malpractices include rigging, thuggery, vote buying, ballot-box snatching and impersonation.",
          "Qualifications for voting: citizenship, age, sound mind and registration; disqualified persons include those of unsound mind or under sentence."
        ] },
        { t: "h", x: "Pressure groups" },
        { t: "kp", title: "Key points: pressure groups", items: [
          "A **pressure group** tries to influence government policy without seeking to form the government.",
          "Types: **interest groups** (NLC, NUT, NBA, NMA, Manufacturers Association) and **promotional groups** (human rights and environmental groups).",
          "Methods: lobbying, petitions, press campaigns, demonstrations, strikes and legal action.",
          "A pressure group differs from a party because it does not contest elections to hold office.",
          "Public opinion is the views of citizens on government and public issues; it is shown by the press, polls, protests and elections."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of a political party and a pressure group: the party seeks to win power through elections while the pressure group seeks to influence policy"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" text-anchor="middle"><rect x="40" y="30" width="250" height="40" rx="10" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="165" y="57" font-weight="bold" fill="#3F6212">Political party</text><rect x="350" y="30" width="250" height="40" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="475" y="57" font-weight="bold" fill="#7C3AED">Pressure group</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="55" y="105">Wants to win power</text><text x="55" y="135">Contests elections</text><text x="55" y="165">Has a manifesto for all issues</text><text x="55" y="195">Wants to form the government</text><text x="365" y="105">Wants to influence policy</text><text x="365" y="135">Does not contest elections</text><text x="365" y="165">Focuses on narrow interests</text><text x="365" y="195">Wants to stay out of office</text></g><line x1="320" y1="30" x2="320" y2="220" stroke="#8a7a66" stroke-width="2" stroke-dasharray="6 5"/></svg>`, cap: "A party wants power; a pressure group wants influence." },
        { t: "ex", q: "State three functions of INEC.", steps: ["Registering voters and political parties.", "Conducting and supervising elections.", "Announcing results and declaring winners."], a: "Register voters and parties; conduct elections; announce results" },
        { t: "ex", q: "Distinguish between a referendum and a by-election.", steps: ["A referendum asks voters to decide a single issue directly.", "A by-election fills a vacant seat between general elections."], a: "Referendum: vote on an issue. By-election: replaces a seat holder." },
        { t: "trap", x: "A pressure group does not put forward candidates to win government. If a group does contest elections, it has become a political party. Also, the NLC and NUT are interest (protective) groups, not political parties." },
        { t: "jamb", x: "Expect definitions of party, pressure group, suffrage, manifesto, referendum; functions of INEC; merits and demerits of electoral systems; and examples of pressure groups in Nigeria." },
        { t: "recap", items: ["Parties seek power; pressure groups seek influence.", "One-party, two-party and multi-party systems.", "INEC registers voters and conducts elections.", "Referendum decides an issue; by-election fills a vacancy."] },
        { t: "mcq", items: [
          { q: "A group that influences government policy without contesting elections is a", o: ["political party", "pressure group", "cabinet", "legislature"], a: 1, why: "It seeks influence, not office." },
          { q: "A written programme of a party for an election is its", o: ["constitution", "manifesto", "charter", "decree"], a: 1, why: "A manifesto sets out promises to the voters." },
          { q: "The right of every adult citizen to vote is", o: ["franchise only for men", "universal adult suffrage", "plebiscite", "referendum"], a: 1, why: "Universal adult suffrage gives all adults a vote." },
          { q: "The Nigeria Labour Congress is an example of", o: ["a political party", "an interest group", "a legislative house", "an electoral body"], a: 1, why: "It protects the interests of workers." }
        ] }
      ]
    },
    {
      id: "nigerian-political-history",
      title: "Colonial Rule, Nationalism and Constitutional Development in Nigeria",
      goal: "After this chapter you can explain indirect rule, the rise of nationalism and the main constitutions from 1914 to independence and after.",
      blocks: [
        { t: "p", x: "A large share of Nigerian Government questions comes from this period. Learn the timeline in order and attach one key fact to each date." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of Nigerian constitutions from 1914 amalgamation to 1999 constitution"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="40" y1="150" x2="600" y2="150" stroke="#3F6212" stroke-width="5"/><g fill="#3F6212"><circle cx="60" cy="150" r="9"/><circle cx="130" cy="150" r="9"/><circle cx="200" cy="150" r="9"/><circle cx="270" cy="150" r="9"/><circle cx="340" cy="150" r="9"/><circle cx="410" cy="150" r="9"/><circle cx="480" cy="150" r="9"/><circle cx="550" cy="150" r="9"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2b2118"><text x="60" y="130">1914</text><text x="130" y="130">1922</text><text x="200" y="130">1946</text><text x="270" y="130">1951</text><text x="340" y="130">1954</text><text x="410" y="130">1960</text><text x="480" y="130">1963</text><text x="550" y="130">1979</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="12" text-anchor="middle" fill="#2b2118"><text x="60" y="180">Amalgamation</text><text x="60" y="196">(Lugard)</text><text x="130" y="180">Clifford</text><text x="130" y="196">Constitution</text><text x="200" y="180">Richards</text><text x="200" y="196">Constitution</text><text x="270" y="180">Macpherson</text><text x="270" y="196">Constitution</text><text x="340" y="180">Lyttelton</text><text x="340" y="196">(federalism)</text><text x="410" y="180">Independence</text><text x="410" y="196">Constitution</text><text x="480" y="180">Republican</text><text x="480" y="196">Constitution</text><text x="550" y="180">Presidential</text><text x="550" y="196">Constitution</text></g><text x="320" y="260" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#8a7a66" text-anchor="middle">Later: 1989 and 1999 constitutions restored the presidential system.</text></svg>`, cap: "Milestones in Nigeria's constitutional development." },
        { t: "table", head: ["Year", "Constitution or event", "Key feature"], rows: [
          ["1914", "Amalgamation of the North and South by Lord Lugard", "One Nigeria under a Governor-General"],
          ["1922", "Clifford Constitution", "First elective principle: four elected members (3 Lagos, 1 Calabar); Legislative Council for the South"],
          ["1946", "Richards Constitution", "Regional Houses of Assembly, North included; introduced regionalism"],
          ["1951", "Macpherson Constitution", "Regional legislatures with more powers; wider elections"],
          ["1954", "Lyttelton Constitution", "Federal system; Lagos made federal territory"],
          ["1960", "Independence Constitution", "Parliamentary system; Queen as head of state; Governor-General"],
          ["1963", "Republican Constitution", "Nigeria became a republic; President replaced the Queen"],
          ["1979", "Presidential Constitution", "US-style executive president; ended military rule"]
        ], cap: "Constitutional timeline" },
        { t: "h", x: "Indirect rule and nationalism" },
        { t: "kp", title: "Key points: indirect rule", items: [
          "**Indirect rule** was the British system of governing through traditional rulers and institutions under British supervision, introduced by Lord Lugard.",
          "It succeeded in the North (emirate system, tax collection) because there was an existing hierarchy of chiefs.",
          "It failed in the East (no strong chiefs; Aba Women's Riot 1929) and met resistance in the West (Oba's power was limited by custom).",
          "It was cheap and kept the colonial administration small, but strengthened chiefs, widened the North-South gap and limited western education in the North."
        ] },
        { t: "kp", title: "Key points: nationalism", items: [
          "**Nationalism** is the desire of a people to rule themselves and be free of colonial control.",
          "Causes: racial discrimination, forced labour and taxation, the example of India and Ghana, the Second World War and returning ex-servicemen, and western education.",
          "Early leaders: Herbert Macaulay (Nigerian National Democratic Party, 1923), Nnamdi Azikiwe (NCNC), Obafemi Awolowo (Action Group) and Ahmadu Bello (Northern Peoples' Congress).",
          "Nigeria gained independence on **1 October 1960**; Sir Abubakar Tafawa Balewa was the first Prime Minister and Dr Nnamdi Azikiwe the first Governor-General, then President in 1963.",
          "The Nigeria Youth Movement (1934, Lagos) was the first truly nationalist organisation; the NCNC grew from the National Council of Nigeria and the Cameroons, formed in 1944."
        ] },
        { t: "h", x: "After independence" },
        { t: "kp", title: "Key points: military and civil rule", items: [
          "First Republic (1960 to 1966) ended with the first military coup on 15 January 1966; General Aguiyi-Ironsi became head of state.",
          "The civil war lasted from 1967 to 1970; the states structure began with the creation of 12 states in 1967.",
          "Second Republic (1979 to 1983) used the presidential system under President Shehu Shagari.",
          "The Fourth Republic began on 29 May 1999 under the 1999 Constitution, with Olusegun Obasanjo as president.",
          "Nigeria today has 36 states, the Federal Capital Territory and 774 local government areas."
        ] },
        { t: "ex", q: "Which constitution introduced the federal system in Nigeria?", steps: ["The 1954 Lyttelton Constitution created a federation with regional governments."], a: "The Lyttelton Constitution of 1954" },
        { t: "ex", q: "Why did indirect rule succeed in northern Nigeria but not in the east?", steps: ["The North had an established system of emirs and a tax structure.", "The East had no centralised chiefs, so warrant chiefs were resented."], a: "The north had existing hierarchy; the east had none." },
        { t: "trap", x: "Do not mix up the constitutions: Clifford (1922) gave the first elections, Richards (1946) introduced regionalism, Macpherson (1951) widened participation and Lyttelton (1954) set up federalism. Also, the Republican Constitution (1963) did not change the parliamentary system; the presidential system came in 1979." },
        { t: "jamb", x: "Expect the amalgamation of 1914, indirect rule, the features of each constitution, the causes of nationalism, nationalist leaders and parties, and the dates of independence and the republic." },
        { t: "recap", items: ["1914 amalgamation; 1922 Clifford; 1946 Richards; 1951 Macpherson; 1954 Lyttelton.", "Indirect rule worked best in the North.", "Independence on 1 October 1960; republic in 1963.", "Presidential system since 1979; Fourth Republic since 1999."] },
        { t: "mcq", items: [
          { q: "The amalgamation of Northern and Southern Nigeria took place in", o: ["1900", "1914", "1922", "1960"], a: 1, why: "Lord Lugard amalgamated the protectorates in 1914." },
          { q: "The Constitution that introduced the elective principle was the", o: ["Richards", "Macpherson", "Clifford", "Lyttelton"], a: 2, why: "The 1922 Clifford Constitution provided for elected members." },
          { q: "The British system of ruling through traditional rulers was", o: ["direct rule", "indirect rule", "assimilation", "association"], a: 1, why: "Indirect rule was introduced by Lord Lugard." },
          { q: "Nigeria became a republic in", o: ["1954", "1960", "1963", "1979"], a: 2, why: "The 1963 Republican Constitution ended the Queen's role." }
        ] }
      ]
    },
    {
      id: "administration-federalism-international",
      title: "Public Administration, Federalism and International Relations",
      goal: "After this chapter you can describe the civil service, local government, federalism and the roles of international organisations.",
      blocks: [
        { t: "p", x: "This chapter ties together how government works day to day with how Nigeria relates to other countries. Most questions ask for features, merits and examples, so organise each topic as a short list." },
        { t: "h", x: "The civil service" },
        { t: "kp", title: "Key points: the civil service", items: [
          "The **civil service** is the body of full-time, paid, non-political officials who carry out government policies.",
          "Features: permanence, neutrality (anonymity), impartiality, hierarchy and recruitment by merit.",
          "Functions: advising ministers, implementing policy, preparing budgets, and providing public services.",
          "The head of a ministry is the **Permanent Secretary** (civil servant); the **Minister** is a political appointee.",
          "Problems: corruption, red tape, low morale, political interference and poor funding."
        ] },
        { t: "h", x: "Local government" },
        { t: "kp", title: "Key points: local government", items: [
          "**Local government** is the government at the grassroots; Nigeria has 774 local government areas headed by a chairman.",
          "Functions: primary education, markets and motor parks, refuse collection, birth and death registration and rural roads.",
          "Revenue sources: statutory allocation from the Federation Account, rates, fines, market fees and licences.",
          "Problems: inadequate funds, state interference and poor personnel; decentralisation brings government closer to the people."
        ] },
        { t: "h", x: "Federalism" },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Federal system with powers divided between federal, state and local governments"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><rect x="220" y="30" width="200" height="50" rx="12" fill="#3F6212"/><text x="320" y="52" fill="#fff">Federal Government</text><text x="320" y="70" fill="#fff" font-size="12" font-weight="normal">defence, currency, foreign affairs</text><rect x="80" y="120" width="200" height="50" rx="12" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="180" y="142" fill="#3F6212">State Governments</text><text x="180" y="160" fill="#3F6212" font-size="12" font-weight="normal">education, health, agriculture</text><rect x="360" y="120" width="200" height="50" rx="12" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="460" y="142" fill="#3F6212">Local Governments</text><text x="460" y="160" fill="#3F6212" font-size="12" font-weight="normal">markets, roads, primary schools</text><text x="320" y="225" fill="#2b2118" font-weight="normal">Powers are shared by the constitution: no level can take away the others' powers.</text></g><g stroke="#2b2118" stroke-width="3"><line x1="290" y1="80" x2="200" y2="118"/><line x1="350" y1="80" x2="440" y2="118"/></g></svg>`, cap: "In a federation the constitution divides powers between the central and regional governments." },
        { t: "kp", title: "Key points: federalism", items: [
          "**Federalism** divides power between a central government and regional governments, each independent in its own area.",
          "Features: written and rigid constitution, supreme court as arbiter, division of powers (exclusive, concurrent and residual lists) and a bicameral legislature.",
          "Merits: suits large and diverse countries, protects minorities and brings government closer to the people.",
          "Demerits: costly, delays in decisions, overlapping powers and possible conflict between levels.",
          "The **unitary** system places all power in the central government, which may delegate some to local units (as in the UK and Ghana)."
        ] },
        { t: "h", x: "International relations" },
        { t: "table", head: ["Organisation", "Founded", "Key role"], rows: [
          ["United Nations (UN)", "1945", "World peace and security, human rights, development; main organs include the General Assembly and Security Council"],
          ["African Union (AU)", "2002 (replaced OAU of 1963)", "Unity, peace and development in Africa"],
          ["ECOWAS", "1975", "Economic integration in West Africa; peacekeeping through ECOMOG"],
          ["Commonwealth", "1931 and later", "Association of former British territories for co-operation"],
          ["OPEC", "1960", "Coordinates petroleum policies"],
          ["Non-Aligned Movement", "1961", "Countries staying neutral in the Cold War"]
        ], cap: "International organisations" },
        { t: "kp", title: "Key points: foreign policy", items: [
          "**Foreign policy** is a country's plan for dealing with other countries; its objectives are national security, economic growth and respect abroad.",
          "Nigeria's policy features: Africa as the centrepiece, non-alignment, good neighbourliness and support for decolonisation and against apartheid.",
          "The five permanent members of the UN Security Council are the USA, UK, France, Russia and China, each with a veto.",
          "Nigeria has contributed to peacekeeping in Liberia, Sierra Leone and elsewhere, and was a leading force against apartheid in South Africa."
        ] },
        { t: "ex", q: "State two differences between a federal and a unitary system.", steps: ["Federal: power is shared between levels by the constitution; unitary: power rests in the central government.", "Federal: a written, rigid constitution; unitary: may be flexible."], a: "Power sharing by constitution versus central control" },
        { t: "ex", q: "Name the permanent members of the UN Security Council.", steps: ["There are five, each holding a veto."], a: "USA, UK, France, Russia, China" },
        { t: "trap", x: "Do not confuse a minister with a permanent secretary: the minister is a politician who changes with the government, the permanent secretary is a career civil servant who stays. Also, the AU replaced the OAU in 2002; the OAU was formed in 1963." },
        { t: "jamb", x: "Expect features of the civil service, functions of local government, merits and demerits of federalism, the UN organs and Security Council, ECOWAS and the AU, and Nigeria's foreign policy." },
        { t: "recap", items: ["Civil servants are permanent, neutral and non-political.", "Local government handles grassroots services.", "Federalism shares power between levels by a written constitution.", "UN, AU, ECOWAS, Commonwealth and OPEC are key organisations."] },
        { t: "mcq", items: [
          { q: "The head of a ministry in the civil service is the", o: ["Minister", "Permanent Secretary", "Governor", "Chairman"], a: 1, why: "The Permanent Secretary is the top civil servant." },
          { q: "The African Union replaced the", o: ["UN", "ECOWAS", "OAU", "OPEC"], a: 2, why: "The OAU (1963) became the AU in 2002." },
          { q: "In a federation, powers are divided between", o: ["parties", "central and regional governments", "the courts and the press", "the civil service and army"], a: 1, why: "The constitution shares powers between levels." },
          { q: "Which is NOT a permanent member of the UN Security Council?", o: ["France", "China", "Nigeria", "Russia"], a: 2, why: "Nigeria is not a permanent member." }
        ] }
      ]
    }
  ]
};
