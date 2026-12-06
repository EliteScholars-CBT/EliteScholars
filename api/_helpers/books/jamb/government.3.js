export default {
  id: "government",
  subject: "Government",
  title: "Government",
  color: "#3F6212",
  tint: "#ECFCCB",
  tagline: "JAMB UTME Government in key points: concepts, Nigerian history, institutions, timelines and practice questions.",
  chapters: [
    {
      id: "constitution-rights",
      title: "Constitution, Rights, Citizenship and Democracy",
      goal: "After this chapter you can classify constitutions, explain constitutionalism and the rule of law, list fundamental human rights and describe citizenship and democracy.",
      blocks: [
        { t: "p", x: "A constitution is the supreme law that sets up the government and limits its power. JAMB asks for the types of constitution, the rights in the Nigerian constitution and the meaning of the rule of law and citizenship." },
        { t: "kp", title: "Key points: constitution", items: [
          "A **constitution** is a body of rules, written or unwritten, that sets out how a state is organised, the powers of its organs and the rights of citizens.",
          "**Written (codified)** constitutions are contained in a single document (Nigeria, USA). **Unwritten (uncodified)** constitutions come from conventions, custom and many documents (United Kingdom).",
          "**Rigid** constitutions are hard to amend (special majority needed: Nigeria, USA). **Flexible** constitutions are easy to amend by an ordinary law (UK).",
          "**Federal** constitutions share power between levels of government; **unitary** constitutions concentrate it in the centre.",
          "**Sources of the Nigerian constitution:** previous constitutions, court decisions, statutes, customs, the Lancaster House conferences and the Constituent Assembly.",
          "**Constitutionalism** is government according to the constitution, with limited powers, respect for rights and accountability.",
          "**Supremacy of the constitution:** any law that conflicts with it is void to the extent of the conflict."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pyramid showing the constitution at the top above laws, state laws and local by-laws, and a list of basic rights beside it"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><polygon points="170,30 110,240 230,240" fill="#ECFCCB" stroke="#3F6212" stroke-width="3"/><polygon points="170,30 150,100 190,100" fill="#3F6212"/><text x="170" y="86" fill="#fff" font-size="12">Constitution</text><text x="170" y="132" fill="#3F6212">Acts of the National Assembly</text><text x="170" y="178" fill="#3F6212">State laws</text><text x="170" y="218" fill="#3F6212">Local by-laws</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="320" y="48" font-weight="bold" fill="#3F6212">Fundamental rights (Chapter IV, 1999 Constitution)</text><text x="320" y="78">Right to life</text><text x="320" y="100">Dignity of the human person</text><text x="320" y="122">Personal liberty</text><text x="320" y="144">Fair hearing</text><text x="320" y="166">Private and family life</text><text x="320" y="188">Freedom of thought, conscience, religion</text><text x="320" y="210">Freedom of expression and the press</text><text x="320" y="232">Peaceful assembly and association; freedom of movement</text><text x="320" y="254" fill="#8a7a66">Freedom from discrimination; right to own property</text></g></svg>`, cap: "The constitution is supreme over every other law and guarantees rights that every citizen can enforce in court." },
        { t: "h", x: "Rule of law and fundamental rights" },
        { t: "kp", title: "Key points: rule of law and rights", items: [
          "**Rule of law** (A. V. Dicey): no one is above the law; everyone, including officials, is equal before the law; and no one is punished except for a breach of law proved in an ordinary court.",
          "**Conditions for the rule of law:** independent judiciary, equality before the law, fair hearing, a free press and respect for the constitution.",
          "**Limits on the rule of law:** state of emergency, diplomatic immunity, immunity for the President and governors while in office, and military rule.",
          "**Human rights** belong to every person simply because they are human. The **Universal Declaration of Human Rights** was adopted by the UN in 1948.",
          "**Enforcement of rights:** a person whose rights are violated can go to a High Court for redress; human rights bodies include the **National Human Rights Commission**.",
          "**Derogation:** some rights may be limited in the interest of defence, public safety, public order, morality or health, or during a state of emergency; the right to life may be limited only by a lawful sentence.",
          "**Duties of citizens:** obey laws, pay taxes, vote, defend the country, protect public property and be loyal."
        ] },
        { t: "h", x: "Citizenship" },
        { t: "kp", title: "Key points: citizenship", items: [
          "A **citizen** is a person with full legal membership of a state, with rights and duties. An **alien** is a foreigner.",
          "**Ways of acquiring Nigerian citizenship:** by **birth** (born in Nigeria of a parent who is a Nigerian), by **registration** (for example a woman married to a Nigerian man, or persons of Nigerian descent) and by **naturalisation** (a foreigner who meets residence and character requirements and is granted citizenship).",
          "**Loss of citizenship:** renouncing it, acquiring another citizenship (for some laws), or being deprived of a citizenship obtained by naturalisation or registration through fraud or disloyalty.",
          "**Dual citizenship** is allowed in Nigeria under the 1999 Constitution, but some offices (such as President) require citizenship by birth.",
          "**Rights of citizens:** vote and be voted for, movement, ownership of property, education and fair trial. **Duties:** loyalty and obedience to the law."
        ] },
        { t: "h", x: "Democracy" },
        { t: "kp", title: "Key points: democracy", items: [
          "**Democracy** means rule by the people through free elections. Abraham Lincoln called it government of the people, by the people and for the people.",
          "**Direct democracy** (Ancient Athens, referendum) means citizens decide issues themselves; **representative (indirect) democracy** means they elect people to decide for them (Nigeria).",
          "**Principles of democracy:** popular participation, free and fair elections, rule of law, majority rule with minority rights, accountability, freedom of speech and an independent judiciary.",
          "**Merits:** accountability, peaceful change of government, protection of rights, citizen participation. **Demerits:** slow decision making, cost of elections, rule by the less educated majority and possible election violence.",
          "**Fundamental objectives and directive principles of state policy** (Chapter II of the 1999 Constitution) guide government policy but are not enforceable in court.",
          "**Federal character principle** (Section 14) requires fair distribution of appointments across the states and ethnic groups; the **Federal Character Commission** monitors it."
        ] },
        { t: "ex", q: "State two ways in which a foreigner can become a Nigerian citizen.", steps: ["By naturalisation after meeting residence and character requirements.", "By registration (for example a foreign woman married to a Nigerian man)."], a: "Naturalisation and registration" },
        { t: "trap", x: "Chapter II of the constitution (directive principles) is not enforceable in court, but Chapter IV (fundamental rights) is. Do not mix them up. And the rule of law does not mean everyone is equal in wealth: it means everyone is equal before the law." },
        { t: "jamb", x: "Expect the types of constitution, rigid versus flexible, the rule of law, a fundamental right, ways to become a citizen, the principles of democracy and the meaning of federal character." },
        { t: "recap", items: ["Constitution is supreme; Nigeria's is written and rigid.", "Rule of law: nobody is above the law.", "Citizenship: birth, registration, naturalisation.", "Chapter II is not enforceable; Chapter IV is."] },
        { t: "mcq", items: [
          { q: "A constitution that is difficult to amend is called", o: ["rigid", "flexible", "unwritten", "unitary"], a: 0, why: "It needs a special procedure and majority." },
          { q: "The rule of law was popularised by", o: ["A. V. Dicey", "Montesquieu", "John Locke", "Plato"], a: 0, why: "Dicey set out its three principles." },
          { q: "Citizenship acquired by a foreigner after meeting residence requirements is by", o: ["naturalisation", "birth", "descent", "ancestry"], a: 0, why: "That is the process of naturalisation." },
          { q: "The fundamental rights of Nigerians are in Chapter", o: ["IV", "II", "I", "VI"], a: 0, why: "Chapter IV of the 1999 Constitution." }
        ] }
      ]
    },
    {
      id: "republics-military-rule",
      title: "Nigeria's Republics, Military Rule and the Civil War",
      goal: "After this chapter you can follow Nigeria's political history from independence to 1999, name the heads of government and explain the causes and effects of coups and the civil war.",
      blocks: [
        { t: "p", x: "Nigeria has moved between civilian and military rule. JAMB asks for dates, leaders and causes, so build a timeline and learn each cause and effect." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of Nigerian governments from independence in 1960 to the Fourth Republic in 1999"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="40" y1="150" x2="610" y2="150" stroke="#2b2118" stroke-width="3"/><g fill="#3F6212"><circle cx="60" cy="150" r="8"/><circle cx="130" cy="150" r="8"/><circle cx="200" cy="150" r="8"/><circle cx="270" cy="150" r="8"/><circle cx="340" cy="150" r="8"/><circle cx="410" cy="150" r="8"/><circle cx="480" cy="150" r="8"/><circle cx="550" cy="150" r="8"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#3F6212" text-anchor="middle"><text x="60" y="128">1960</text><text x="130" y="128">1966</text><text x="200" y="128">1967-70</text><text x="270" y="128">1975</text><text x="340" y="128">1979</text><text x="410" y="128">1983</text><text x="480" y="128">1993</text><text x="550" y="128">1999</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#2b2118" text-anchor="middle"><text x="60" y="176">Independence</text><text x="60" y="192">Balewa</text><text x="130" y="176">Coups</text><text x="130" y="192">Ironsi, Gowon</text><text x="200" y="176">Civil war</text><text x="200" y="192">Gowon</text><text x="270" y="176">Murtala</text><text x="270" y="192">then Obasanjo</text><text x="340" y="176">Second Republic</text><text x="340" y="192">Shagari</text><text x="410" y="176">Buhari</text><text x="410" y="192">then Babangida</text><text x="480" y="176">June 12 annulled</text><text x="480" y="192">Abacha</text><text x="550" y="176">Fourth Republic</text><text x="550" y="192">Obasanjo</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle"><rect x="40" y="60" width="110" height="26" rx="8" fill="#3F6212"/><text x="95" y="78">First Republic</text><rect x="300" y="60" width="90" height="26" rx="8" fill="#3F6212"/><text x="345" y="78">Second</text><rect x="500" y="60" width="110" height="26" rx="8" fill="#3F6212"/><text x="555" y="78">Fourth</text><rect x="160" y="228" width="130" height="26" rx="8" fill="#B45309"/><text x="225" y="246">Military 1966-79</text><rect x="400" y="228" width="190" height="26" rx="8" fill="#B45309"/><text x="495" y="246">Military 1983-99 (with Third Republic aborted)</text></g></svg>`, cap: "Civilian republics alternated with military regimes from 1960 to 1999." },
        { t: "table", head: ["Period", "Head of government", "Key events"], rows: [
          ["1960-1966", "Abubakar Tafawa Balewa (Prime Minister); Nnamdi Azikiwe (Governor-General, then President from 1963)", "Independence on 1 October 1960; Republic in 1963; Western Region crisis (1962-65); census and election disputes"],
          ["Jan 1966", "Major-General J. T. U. Aguiyi-Ironsi", "First coup (15 January 1966) led by Major Nzeogwu; Prime Minister and regional leaders killed; Unification Decree No. 34 of 1966"],
          ["1966-1975", "General Yakubu Gowon", "Counter-coup (29 July 1966); creation of 12 states (1967); civil war (6 July 1967 to 15 January 1970); '3Rs' after the war; NYSC (1973)"],
          ["1975-1976", "General Murtala Mohammed", "Coup July 1975; creation of 7 more states (total 19); Abuja chosen as new capital; killed in a coup attempt on 13 February 1976"],
          ["1976-1979", "General Olusegun Obasanjo", "UPE (1976), Land Use Act (1978), Constituent Assembly, handover to civilians on 1 October 1979"],
          ["1979-1983", "Alhaji Shehu Shagari", "Second Republic (presidential system, 1979 Constitution); disputed 1983 elections"],
          ["1983-1985", "Major-General Muhammadu Buhari", "Coup of 31 December 1983; War Against Indiscipline (WAI)"],
          ["1985-1993", "General Ibrahim Babangida", "Structural Adjustment Programme (1986); 21 states (1987), 30 states (1991); two-party system (SDP and NRC); the 12 June 1993 election annulled"],
          ["1993", "Ernest Shonekan (Interim National Government)", "Set up August 1993 and removed in November"],
          ["1993-1998", "General Sani Abacha", "PTF; 36 states (1996); death in June 1998"],
          ["1998-1999", "General Abdulsalami Abubakar", "Transition; election; handover to Obasanjo on 29 May 1999"],
          ["1999-2007", "Olusegun Obasanjo", "Fourth Republic begins; the 1999 Constitution"]
        ], cap: "Governments of Nigeria, 1960 to 1999" },
        { t: "kp", title: "Key points: causes and effects", items: [
          "**Causes of the first coup (1966):** corruption, election rigging, political violence (Western Region crisis), ethnic tension, the unpopular census, and the unequal sharing of resources.",
          "**Causes of the civil war:** the coups and counter-coup, killings of Igbo in the north, distrust over the Aburi Accord (January 1967), and the declaration of the Republic of **Biafra** by Lt-Col Odumegwu Ojukwu on 30 May 1967.",
          "**Effects of the war:** loss of lives, destruction, famine, the end of the secession, creation of more states, adoption of the **3Rs** (reconciliation, rehabilitation, reconstruction) and a strong federal centre.",
          "**Causes of military rule:** failure of civilian rule, corruption, political instability, ethnic tension and an army with the means to take power.",
          "**Features of military rule:** suspension of the constitution, rule by decree, banning of parties, detention without trial and a command structure.",
          "**Effects of military rule:** military ideas in governance, loss of rights, centralisation of power, corruption and state creation, but also some development projects.",
          "**Why June 12 matters:** the 12 June 1993 presidential election, widely seen as free and fair, was won by M. K. O. Abiola but annulled by Babangida, leading to crisis and the Abacha regime."
        ] },
        { t: "ex", q: "State three reasons why the Nigerian military intervened in politics in 1966.", steps: ["Corruption, election rigging and political violence by civilian leaders.", "Ethnic tension and the census crisis.", "Failure of civilian rule to maintain law and order."], a: "Corruption and election rigging; ethnic tension and political violence; a breakdown of law and order" },
        { t: "trap", x: "Do not mix up the leaders: Aguiyi-Ironsi took over after the January 1966 coup, Gowon after the July 1966 counter-coup. Murtala Mohammed created 7 states (to make 19), not 12; Gowon created 12 states. And the Second Republic (1979 to 1983) was presidential, unlike the parliamentary First Republic." },
        { t: "jamb", x: "Expect dates and leaders, the causes of the coups and civil war, the number of states at different times, 3Rs, the Aburi Accord, features of military rule and the June 12, 1993 election." },
        { t: "recap", items: ["1960 Balewa; 1966 Ironsi then Gowon.", "Civil war: 1967 to 1970.", "States: 12 (1967), 19 (1976), 21 (1987), 30 (1991), 36 (1996).", "Fourth Republic from 29 May 1999."] },
        { t: "mcq", items: [
          { q: "The first military head of state in Nigeria was", o: ["Aguiyi-Ironsi", "Yakubu Gowon", "Murtala Mohammed", "Sani Abacha"], a: 0, why: "Aguiyi-Ironsi took over in January 1966." },
          { q: "The civil war ended in", o: ["January 1970", "May 1967", "July 1966", "October 1975"], a: 0, why: "15 January 1970." },
          { q: "Nigeria had 36 states after the creation of 1996 under", o: ["Abacha", "Babangida", "Gowon", "Obasanjo"], a: 0, why: "Abacha added six states to make 36." },
          { q: "The 12 June 1993 presidential election was annulled by", o: ["Babangida", "Abacha", "Shonekan", "Buhari"], a: 0, why: "General Ibrahim Babangida annulled it." }
        ] }
      ]
    },
    {
      id: "institutions-nigeria",
      title: "The Legislature, Executive, Judiciary and Commissions in Nigeria",
      goal: "After this chapter you can describe the composition and functions of Nigeria's organs of government, the court hierarchy and the main agencies and commissions.",
      blocks: [
        { t: "p", x: "This chapter applies the separation of powers to the 1999 Constitution. Learn the numbers (senators, representatives), the courts in order and the main commissions with their functions." },
        { t: "table", head: ["Organ", "Composition", "Main functions"], rows: [
          ["Legislature (National Assembly)", "Senate (109: three per state and one for the FCT) and House of Representatives (360)", "Makes laws, approves the budget, confirms appointments, oversight and impeachment"],
          ["Executive", "President, Vice-President, ministers (at least one from each state) and civil service", "Enforces laws, runs the government, commander-in-chief, foreign policy, appoints officials"],
          ["Judiciary", "Supreme Court, Court of Appeal, Federal High Court, State High Courts and others", "Interprets laws, settles disputes, protects rights, punishes offenders"]
        ], cap: "Organs of government in Nigeria" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ladder of Nigerian courts from Supreme Court at the top to magistrate and customary courts at the bottom"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><rect x="220" y="26" width="200" height="40" rx="10" fill="#3F6212"/><text x="320" y="52" fill="#fff">Supreme Court</text><rect x="190" y="82" width="260" height="40" rx="10" fill="#65A30D"/><text x="320" y="108" fill="#fff">Court of Appeal</text><rect x="60" y="140" width="520" height="44" rx="10" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="320" y="160" fill="#3F6212">Federal High Court  |  State High Courts  |  National Industrial Court</text><text x="320" y="178" font-weight="normal" fill="#2b2118" font-size="13">also Sharia and Customary Courts of Appeal (state level)</text><rect x="100" y="202" width="440" height="40" rx="10" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="320" y="228" fill="#3F6212">Magistrate, District, Sharia and Customary Courts</text></g><g stroke="#2b2118" stroke-width="3"><path d="M320 66 V80"/><path d="M320 122 V138"/><path d="M320 184 V200"/></g><text x="320" y="270" font-family="Arial, Helvetica, sans-serif" font-size="13" text-anchor="middle" fill="#8a7a66">Appeals move up the ladder; the Supreme Court is the final court of appeal.</text></svg>`, cap: "Appeals move upward; the Supreme Court has the last word." },
        { t: "kp", title: "Key points: legislature and executive", items: [
          "**Qualifications:** President and Vice-President: citizen by birth, age 40 or more, member of a political party with a school certificate or equivalent. Governor: 35 years. Senator: 35 years. Representative: 30 years. Minimum voting age: 18.",
          "**Tenure:** four years for President, Governors and legislators; the President and Governors may serve a maximum of two terms.",
          "**Legislative process:** a bill passes first reading, second reading, committee stage, report stage and third reading, then goes to the other chamber and to the President for assent. If the President withholds assent, the National Assembly may override by a two-thirds majority of both chambers.",
          "**Impeachment:** the removal of a President or Governor for gross misconduct, by a two-thirds vote of the legislature after a panel investigation.",
          "**Functions of the executive:** implement laws, maintain law and order, conduct foreign relations, appoint senior officials, propose the budget, grant pardon and command the armed forces.",
          "The **Vice-President** and the **Deputy Governors** assist the President and Governors and take over if the office falls vacant.",
          "**Executive council:** the Federal Executive Council (President, Vice-President and ministers) and the National Economic Council advise on policy."
        ] },
        { t: "kp", title: "Key points: judiciary", items: [
          "**Independence of the judiciary:** security of tenure, fixed salaries paid from the Consolidated Revenue Fund, immunity from suit for judicial acts, a National Judicial Council that recommends judges' appointment and discipline, and non-interference by other organs.",
          "The **Chief Justice of Nigeria** heads the Supreme Court. The Supreme Court has original jurisdiction in disputes between the federation and a state, or between states.",
          "**Judicial review** is the power of the courts to declare an act of the legislature or executive unconstitutional.",
          "Types of law: **constitutional law, statute law, common law, customary law, Islamic (Sharia) law** and equity.",
          "**Election tribunals** hear petitions against election results; the Court of Appeal is the final court for National and State Assembly election petitions, while the Supreme Court is the final court for presidential and governorship petitions."
        ] },
        { t: "h", x: "Commissions and agencies" },
        { t: "table", head: ["Body", "Main function"], rows: [
          ["INEC (Independent National Electoral Commission)", "Registers voters, conducts elections, registers parties"],
          ["Code of Conduct Bureau and Tribunal", "Receives asset declarations; tries breaches of the code by public officers"],
          ["EFCC and ICPC", "Investigate and prosecute financial crimes and corruption"],
          ["National Human Rights Commission", "Promotes and protects human rights"],
          ["Public Complaints Commission", "Ombudsman: investigates citizens' complaints against government agencies"],
          ["Federal Character Commission", "Ensures fair distribution of posts among states and groups"],
          ["Revenue Mobilisation Allocation and Fiscal Commission", "Recommends how revenue is shared among levels of government"],
          ["Federal Civil Service Commission and Police Service Commission", "Appointment, promotion and discipline of civil servants and police"],
          ["Nigeria Police Force", "Maintains law and order, prevents crime"]
        ], cap: "Main constitutional bodies and agencies" },
        { t: "ex", q: "Name the body that conducts elections in Nigeria and state two of its functions.", steps: ["The body is INEC.", "It registers voters and political parties, conducts elections and announces results."], a: "INEC; registers voters and parties, conducts elections" },
        { t: "trap", x: "The Senate has 109 members (not 108 or 110) and the House has 360. Do not confuse the Supreme Court with the Court of Appeal. The Public Complaints Commission is the ombudsman, not the Code of Conduct Bureau. And the Federal Character Commission is not an election body." },
        { t: "jamb", x: "Expect the number of senators and representatives, qualifications for office, the legislative process, impeachment, judicial independence, the court hierarchy and the function of a named commission." },
        { t: "recap", items: ["Senate 109; House 360.", "Courts: Supreme, Appeal, High Courts, lower courts.", "Judicial review: courts can declare acts unconstitutional.", "INEC runs elections; EFCC and ICPC fight corruption."] },
        { t: "mcq", items: [
          { q: "The number of senators in the Nigerian Senate is", o: ["109", "108", "360", "36"], a: 0, why: "Three per state plus one for the FCT." },
          { q: "The final court of appeal in Nigeria is the", o: ["Supreme Court", "Court of Appeal", "Federal High Court", "Magistrate court"], a: 0, why: "It is at the top of the ladder." },
          { q: "The power of the courts to declare a law unconstitutional is", o: ["judicial review", "impeachment", "veto", "assent"], a: 0, why: "That is the definition of judicial review." },
          { q: "The ombudsman in Nigeria is the", o: ["Public Complaints Commission", "Code of Conduct Bureau", "INEC", "Police Service Commission"], a: 0, why: "It investigates complaints against officials." }
        ] }
      ]
    },
    {
      id: "national-problems-revision",
      title: "National Integration, Political Problems and Exam Revision",
      goal: "After this chapter you can explain national integration, ethnicity, corruption and electoral problems, and quickly revise the key ideas of the whole Government syllabus.",
      blocks: [
        { t: "p", x: "Many JAMB questions test why Nigeria faces problems of unity and good governance and what solutions exist. Give a cause, an effect and one remedy each time." },
        { t: "kp", title: "Key points: national integration", items: [
          "**National integration** is the process of bringing people of different ethnic, religious and cultural backgrounds into one united nation.",
          "**Obstacles:** ethnicity and tribalism, religious differences, unequal development, mistrust, unfair sharing of resources, the colonial legacy of amalgamation (1914) and poor leadership.",
          "**Measures to promote integration:** the **federal character principle**, the **National Youth Service Corps (NYSC)** (since 1973), unity schools, state creation, national symbols (anthem, flag, pledge), a common currency and language policy, inter-ethnic marriage, a **quota system** and the **zoning** of offices.",
          "**Nigerian values:** honesty, hard work, respect, tolerance and patriotism. **Patriotism** is love and loyalty to one's country.",
          "**Political culture** is the set of attitudes, beliefs and values about politics. **Political socialisation** is how people learn political values (family, school, peers, media, religion).",
          "**Political participation:** voting, joining parties, standing for office, attending rallies, paying taxes and contacting leaders."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Problem solution map: corruption, ethnicity, election malpractice and insecurity each linked to a remedy"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="30" y="30" width="170" height="46" rx="10" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="115" y="58" fill="#E4572E">Corruption</text><rect x="30" y="90" width="170" height="46" rx="10" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="115" y="118" fill="#E4572E">Ethnicity</text><rect x="30" y="150" width="170" height="46" rx="10" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="115" y="178" fill="#E4572E">Election malpractice</text><rect x="30" y="210" width="170" height="46" rx="10" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="115" y="238" fill="#E4572E">Insecurity</text><rect x="320" y="30" width="290" height="46" rx="10" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="465" y="58" fill="#3F6212">EFCC, ICPC, Code of Conduct, asset declaration</text><rect x="320" y="90" width="290" height="46" rx="10" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="465" y="118" fill="#3F6212">Federal character, NYSC, equal opportunity</text><rect x="320" y="150" width="290" height="46" rx="10" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="465" y="178" fill="#3F6212">Independent INEC, voter education, tribunals</text><rect x="320" y="210" width="290" height="46" rx="10" fill="#ECFCCB" stroke="#3F6212" stroke-width="2"/><text x="465" y="238" fill="#3F6212">Jobs, community policing, justice</text></g><g stroke="#2b2118" stroke-width="3" fill="#2b2118"><path d="M200 53 H306"/><polygon points="318,53 306,46 306,60"/><path d="M200 113 H306"/><polygon points="318,113 306,106 306,120"/><path d="M200 173 H306"/><polygon points="318,173 306,166 306,180"/><path d="M200 233 H306"/><polygon points="318,233 306,226 306,240"/></g></svg>`, cap: "Each political problem has institutions or policies aimed at solving it." },
        { t: "h", x: "Political problems and remedies" },
        { t: "kp", title: "Key points: problems of governance", items: [
          "**Corruption** is the abuse of public office for private gain (bribery, embezzlement, nepotism). It wastes funds, weakens institutions, scares investors and increases poverty. **Remedies:** strong anti-corruption agencies, an independent judiciary, transparency, whistle-blowing and punishment of offenders.",
          "**Electoral malpractice:** rigging, ballot snatching, vote buying, violence, multiple voting and falsifying results. **Remedies:** independent electoral body, electronic accreditation, voter education, secure ballot boxes, prompt trial of offenders.",
          "**Political instability:** coups, violence and constitutional crises. **Remedies:** strong democratic institutions, respect for the constitution and good governance.",
          "**Ethnic and religious conflicts:** distrust and violence. **Remedies:** federal character, equal opportunity, dialogue and tolerance.",
          "**Insecurity** (banditry, terrorism, kidnapping): affects farming, education and investment. **Remedies:** better equipment and training, intelligence, community policing, tackling poverty and unemployment.",
          "**Poor leadership and lack of accountability:** weak service delivery. **Remedies:** citizen participation, a free press and civil society pressure."
        ] },
        { t: "h", x: "Fast revision: ideas across the syllabus" },
        { t: "table", head: ["Concept", "One-line answer"], rows: [
          ["Power, authority, legitimacy", "Power is ability to make others obey; authority is legitimate power; legitimacy is acceptance by the governed"],
          ["Sovereignty", "Supreme and absolute power of the state, with internal and external aspects"],
          ["Separation of powers", "Montesquieu: legislature, executive, judiciary should be separate to prevent abuse"],
          ["Checks and balances", "Each organ limits the others (veto, judicial review, impeachment)"],
          ["Federalism", "Power shared between a central government and component units (Nigeria, USA)"],
          ["Unitary system", "Power concentrated in one central government (UK, Ghana)"],
          ["Presidential system", "President is head of state and head of government, elected separately"],
          ["Parliamentary system", "Prime minister comes from and is accountable to the legislature"],
          ["Pressure group", "Seeks to influence government without taking power (NLC, ASUU, NBA)"],
          ["Franchise", "The right to vote; universal adult suffrage at age 18"]
        ], cap: "Revision grid: the key terms in one place" },
        { t: "ex", q: "Give two causes and two remedies of electoral malpractice in Nigeria.", steps: ["Causes: desire to win at all costs, weak enforcement, poverty (vote buying) and a partisan electoral body.", "Remedies: an independent electoral commission and voter education; prosecution of offenders."], a: "Causes: win-at-all-costs politics and poverty; remedies: independent INEC and prosecution of offenders" },
        { t: "trap", x: "Federal character is a policy for fair sharing of posts, not a type of government. Authority is not the same as power: a thief with a gun has power but no authority. And do not confuse a pressure group with a political party: a pressure group does not contest elections to take over government." },
        { t: "jamb", x: "Expect questions on obstacles to national integration, the NYSC and federal character, corruption and its remedies, electoral malpractice, political culture and socialisation, and a mix of definitions from the syllabus." },
        { t: "recap", items: ["Integration: federal character, NYSC, unity schools.", "Corruption: abuse of office for private gain.", "Pressure groups seek influence, not office.", "Remedy pattern: independent institutions, education, enforcement."] },
        { t: "mcq", items: [
          { q: "The NYSC was established in", o: ["1973", "1960", "1966", "1999"], a: 0, why: "It was set up under General Gowon after the civil war." },
          { q: "The transmission of political values from one generation to another is", o: ["political socialisation", "political participation", "franchise", "political culture"], a: 0, why: "Family, school and media pass on political values." },
          { q: "Which is a pressure group?", o: ["Nigeria Labour Congress", "PDP", "INEC", "Supreme Court"], a: 0, why: "The NLC influences policy but does not seek office." },
          { q: "Legitimate power is called", o: ["authority", "force", "coercion", "influence"], a: 0, why: "Authority is power the people accept." }
        ] }
      ]
    }
  ]
};
