export default {
  id: "government",
  subject: "Government",
  title: "Government",
  color: "#3F6212",
  tint: "#F7FEE7",
  tagline: "From basic concepts to Nigerian constitutions, federalism, the military and world bodies: the key points, diagrams and practice questions you need for JAMB Government.",
  chapters: [
    {
      id: "basic-concepts",
      title: "Basic Concepts of Government",
      goal: "After this chapter you can define state, nation, government, power, authority, legitimacy and sovereignty and tell them apart in JAMB questions.",
      blocks: [
        { t: "p", x: "Government is the study of how societies are organised, who holds power, and how that power is used and limited. JAMB opens the syllabus with a few big words. Almost every later topic (federalism, military rule, elections) uses them, so learn them precisely now." },
        { t: "def", term: "State", x: "A politically organised community with a permanent population, a defined territory, a government and sovereignty. Nigeria is a state. Lagos or Kano, as units of a federation, are called 'states' in everyday speech but are not sovereign." },
        { t: "fig", svg: `<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The four elements of a state shown as pillars under a roof"><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118" text-anchor="middle"><polygon points="62,112 322,42 582,112" fill="#2b2118" opacity="0.18"/><polygon points="58,108 318,38 578,108" fill="#3F6212"/><text x="318" y="92" font-size="20" font-weight="bold" fill="#ffffff">THE STATE</text><rect x="84" y="129" width="108" height="150" rx="8" fill="#F3E9D6"/><rect x="80" y="125" width="108" height="150" rx="8" fill="#F7FEE7" stroke="#3F6212" stroke-width="2.5"/><rect x="209" y="129" width="108" height="150" rx="8" fill="#F3E9D6"/><rect x="205" y="125" width="108" height="150" rx="8" fill="#F7FEE7" stroke="#3F6212" stroke-width="2.5"/><rect x="334" y="129" width="108" height="150" rx="8" fill="#F3E9D6"/><rect x="330" y="125" width="108" height="150" rx="8" fill="#F7FEE7" stroke="#3F6212" stroke-width="2.5"/><rect x="459" y="129" width="108" height="150" rx="8" fill="#F3E9D6"/><rect x="455" y="125" width="108" height="150" rx="8" fill="#F7FEE7" stroke="#3F6212" stroke-width="2.5"/><text x="134" y="170" font-weight="bold" font-size="15">Population</text><text x="134" y="200" font-size="13">Permanent</text><text x="134" y="219" font-size="13">people</text><text x="259" y="170" font-weight="bold" font-size="15">Territory</text><text x="259" y="200" font-size="13">Defined land,</text><text x="259" y="219" font-size="13">sea and air</text><text x="384" y="170" font-weight="bold" font-size="15">Government</text><text x="384" y="200" font-size="13">Makes and</text><text x="384" y="219" font-size="13">enforces laws</text><text x="509" y="170" font-weight="bold" font-size="15">Sovereignty</text><text x="509" y="200" font-size="13">Supreme power,</text><text x="509" y="219" font-size="13">no outside ruler</text><rect x="58" y="275" width="520" height="30" rx="6" fill="#2b2118"/><text x="318" y="295" fill="#ffffff" font-size="14">Recognised by other states</text></g></svg>`, cap: "A state needs all four pillars. Remove sovereignty and you have a colony or a region, not a state." },
        { t: "kp", title: "State, nation, government, society", items: [
          "**State**: people + territory + government + sovereignty (a legal and political unit).",
          "**Nation**: people bound by shared language, history, culture or sense of identity. A nation can have no state (the Kurds) and a state can hold many nations (Nigeria).",
          "**Government**: the machinery or group of people who run the state at a given time. Governments change; the state continues.",
          "**Society**: any group of people living together under common rules; wider than the state.",
          "**Nation-state**: a state whose people mostly see themselves as one nation (Japan is the usual example).",
          "**Country** is a loose everyday word; JAMB prefers 'state'."
        ] },
        { t: "h", x: "Power, authority and legitimacy" },
        { t: "def", term: "Power", x: "The ability to make others do something they might not do voluntarily, by force, reward, persuasion or fear. Power can exist without right: a gunman has power but no authority." },
        { t: "def", term: "Authority", x: "Power that people accept as rightful. It is the **right to command** and be obeyed. A police officer's order to stop traffic is authority; a robber's order is only power." },
        { t: "def", term: "Legitimacy", x: "The popular acceptance of a government's right to rule. A government gets it from fair elections, constitutional procedure, good performance and respect for rights. A government that seized power by force may rule, but its legitimacy is weak." },
        { t: "table", head: ["Source of authority (Max Weber)", "Basis", "Example"], rows: [
          ["Traditional", "Custom, heredity, age-old practice", "An emir, an Oba, a king"],
          ["Charismatic", "Personal magnetism of a leader", "A popular nationalist or religious leader"],
          ["Legal-rational", "Law and procedure", "An elected President or a civil servant"]
        ], cap: "Weber's three types are a favourite JAMB question." },
        { t: "h", x: "Sovereignty" },
        { t: "def", term: "Sovereignty", x: "The supreme, final and independent authority of a state to make and enforce laws in its territory, free from outside control. Jean Bodin and later Thomas Hobbes and John Austin wrote about it." },
        { t: "kp", title: "Sovereignty: what to remember", items: [
          "**Internal sovereignty**: supreme over everyone inside the state. **External sovereignty**: independent of other states.",
          "**Legal sovereignty**: the body the law says has the final word (in Nigeria, the Constitution). **Political sovereignty**: the people whose will actually backs it.",
          "Features: absolute, permanent, indivisible, all-embracing, exclusive.",
          "A federal state does not divide sovereignty; it divides **powers** between levels of government.",
          "Nigeria gained external sovereignty on 1 October 1960."
        ] },
        { t: "table", head: ["Concept", "In one line", "Typical JAMB trap"], rows: [
          ["Power", "Ability to compel", "Confused with authority"],
          ["Authority", "Accepted, rightful power", "Not 'any power'"],
          ["Legitimacy", "Public acceptance of the right to rule", "Not the same as legality"],
          ["Sovereignty", "Supreme independent power of the state", "Not held by the government but by the state"]
        ] },
        { t: "h", x: "Other core ideas" },
        { t: "kp", title: "Rule of law, democracy and ideologies", items: [
          "**Rule of law** (A. V. Dicey): no one is above the law; everyone is equal before it; no punishment without trial by law.",
          "**Democracy** (Greek demos + kratos): rule by the people, directly or through elected representatives. Abraham Lincoln: 'government of the people, by the people, for the people'.",
          "**Capitalism**: private ownership and the market. **Socialism**: state or collective ownership to share wealth. **Communism**: classless, stateless society; wealth owned in common (Marx and Engels).",
          "**Feudalism**: land held from a lord in return for service. **Fascism**: extreme nationalism under one dictator, as in Italy under Mussolini.",
          "**Totalitarianism**: the state controls every part of life."
        ] },
        { t: "tip", x: "When two options both sound right, ask: is it about the **right** to rule (authority, legitimacy) or the **ability** (power)? JAMB often swaps these." },
        { t: "trap", x: "Do not say a state is the same as a government. A government (like the Tinubu or Buhari administration) is temporary; the state, Nigeria, is permanent." },
        { t: "jamb", x: "Expect 2 to 4 questions per paper from this chapter: definitions of state/nation/sovereignty, Weber's types of authority, and 'which is NOT an element of a state?' (answer types: constitution, political party, army)." },
        { t: "recap", items: ["A state has population, territory, government and sovereignty.", "Power is ability; authority is rightful power; legitimacy is acceptance.", "Weber: traditional, charismatic, legal-rational.", "Sovereignty is supreme and independent; it belongs to the state."] },
        { t: "mcq", items: [
          { q: "Which of these is NOT an essential element of a state?", o: ["Population", "Political party", "Territory", "Sovereignty"], a: 1, why: "The four elements are population, territory, government and sovereignty; parties are optional." },
          { q: "Power that is accepted by the people as rightful is called", o: ["Force", "Authority", "Influence", "Coercion"], a: 1, why: "Authority is legitimate, accepted power." },
          { q: "A ruler whose right to rule rests on custom and heredity exercises which type of authority?", o: ["Charismatic", "Legal-rational", "Traditional", "Military"], a: 2, why: "Weber's traditional authority rests on custom and inheritance." },
          { q: "The supreme and independent power of a state to make laws is", o: ["Legitimacy", "Sovereignty", "Citizenship", "Federalism"], a: 1, why: "This is the definition of sovereignty." }
        ] }
      ]
    },
    {
      id: "forms-of-government",
      title: "Forms and Systems of Government",
      goal: "After this chapter you can distinguish unitary, federal and confederal systems, and presidential from parliamentary systems, and give examples and merits of each.",
      blocks: [
        { t: "p", x: "Governments are classified in two main ways. **By the distribution of power** between central and local units: unitary, federal, confederal. **By the relationship between the executive and the legislature**: presidential or parliamentary. A third way is **by who rules**: monarchy, democracy, oligarchy, dictatorship." },
        { t: "fig", svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unitary government with power flowing down from the centre compared with a federal government where a constitution divides power between federal and state governments"><defs><marker id="a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2b2118"/></marker></defs><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118" text-anchor="middle"><rect x="14" y="14" width="296" height="332" rx="12" fill="#F7FEE7" stroke="#3F6212" stroke-width="2"/><rect x="330" y="14" width="296" height="332" rx="12" fill="#FFFDF7" stroke="#7A5CC7" stroke-width="2"/><text x="162" y="42" font-size="17" font-weight="bold" fill="#3F6212">UNITARY</text><rect x="72" y="62" width="180" height="54" rx="8" fill="#3F6212"/><text x="162" y="94" fill="#ffffff" font-weight="bold" font-size="15">Central government</text><line x1="162" y1="116" x2="80" y2="196" stroke="#2b2118" stroke-width="2.5" marker-end="url(#a2)"/><line x1="162" y1="116" x2="162" y2="196" stroke="#2b2118" stroke-width="2.5" marker-end="url(#a2)"/><line x1="162" y1="116" x2="244" y2="196" stroke="#2b2118" stroke-width="2.5" marker-end="url(#a2)"/><rect x="30" y="198" width="100" height="44" rx="8" fill="#F2A93B"/><rect x="112" y="198" width="100" height="44" rx="8" fill="#F2A93B" opacity="0"/><text x="80" y="226">Local unit</text><rect x="112" y="198" width="100" height="44" rx="8" fill="#F2A93B"/><text x="162" y="226">Local unit</text><rect x="194" y="198" width="100" height="44" rx="8" fill="#F2A93B"/><text x="244" y="226">Local unit</text><text x="162" y="276" font-size="13">Local units get powers</text><text x="162" y="296" font-size="13">by delegation and can be</text><text x="162" y="316" font-size="13">changed by the centre</text><text x="478" y="42" font-size="17" font-weight="bold" fill="#7A5CC7">FEDERAL</text><rect x="360" y="58" width="236" height="34" rx="8" fill="#7A5CC7"/><text x="478" y="80" fill="#ffffff" font-weight="bold">Written constitution</text><line x1="420" y1="92" x2="420" y2="128" stroke="#2b2118" stroke-width="2.5" marker-end="url(#a2)"/><line x1="536" y1="92" x2="536" y2="128" stroke="#2b2118" stroke-width="2.5" marker-end="url(#a2)"/><rect x="352" y="130" width="136" height="54" rx="8" fill="#3F6212"/><text x="420" y="153" fill="#ffffff" font-weight="bold">Federal</text><text x="420" y="171" fill="#ffffff" font-weight="bold">government</text><rect x="468" y="130" width="136" height="54" rx="8" fill="#2E86AB" opacity="0"/><rect x="500" y="130" width="104" height="54" rx="8" fill="#2E86AB"/><text x="552" y="153" fill="#ffffff" font-weight="bold">State</text><text x="552" y="171" fill="#ffffff" font-weight="bold">governments</text><line x1="488" y1="157" x2="500" y2="157" stroke="#2b2118" stroke-width="2.5"/><text x="420" y="214" font-size="13">Exclusive list</text><text x="552" y="214" font-size="13">Residual powers</text><text x="478" y="248" font-size="13" fill="#E4572E" font-weight="bold">Concurrent list: shared</text><text x="478" y="284" font-size="13">Each level is independent in</text><text x="478" y="304" font-size="13">its own sphere; neither can</text><text x="478" y="324" font-size="13">abolish the other</text></g></svg>`, cap: "Unitary: power flows down from one centre. Federal: a constitution splits power between co-equal levels." },
        { t: "table", head: ["", "Unitary", "Federal", "Confederal"], rows: [
          ["Where power lies", "Central government", "Shared by constitution", "Member states; centre is weak"],
          ["Local units", "Agents; can be abolished", "Have own powers and constitution-protected existence", "Sovereign states"],
          ["Constitution", "Often flexible", "Written, rigid, supreme", "Treaty or agreement"],
          ["Examples", "United Kingdom, France, Ghana", "Nigeria, USA, Canada, Germany", "Senegambia (1982-89); early USA (1781-89)"]
        ] },
        { t: "kp", title: "Unitary system", items: [
          "All major powers are in one central government; local governments exist at its pleasure.",
          "Merits: quick decisions, uniform laws, cheaper to run, strong national unity.",
          "Demerits: over-centralisation, neglect of local needs, can become dictatorial, delays in distant areas.",
          "Suited to small or fairly homogeneous societies.",
          "Nigeria was ruled as a unitary state under Decree No. 34 of 1966 (General Ironsi), which led to public anger."
        ] },
        { t: "kp", title: "Federal system", items: [
          "Power is divided between a federal government and state governments by a written constitution, with an independent court (the Supreme Court) to settle disputes.",
          "Merits: protects diversity and minorities, brings government close to the people, encourages competition and experiment among states.",
          "Demerits: costly (many governments), possible conflict between levels, overlap and delays, rich-poor gaps between states.",
          "Features: supremacy of the constitution, division of powers, rigid amendment, bicameral legislature, dual citizenship of nation and state in some federations.",
          "Nigeria's federal arrangement began in 1954 and has been central to politics since."
        ] },
        { t: "kp", title: "Confederation", items: [
          "A loose union of sovereign states which hand some limited powers (defence, foreign relations) to a common body.",
          "Member states can usually withdraw.",
          "The centre depends on the members for money and decisions.",
          "Weak, so most confederations turn into federations or break up."
        ] },
        { t: "h", x: "Presidential and parliamentary systems" },
        { t: "compare", left: { title: "Presidential (Nigeria, USA)", items: ["President is both head of state and head of government", "Elected directly by the people for a fixed term", "Strict separation of powers", "Ministers are not necessarily members of the legislature", "President cannot be removed by a vote of no confidence; only impeachment"] }, right: { title: "Parliamentary (UK, India)", items: ["Head of state (monarch or ceremonial president) is separate from head of government (Prime Minister)", "PM is leader of the majority party in parliament", "Fusion of powers: ministers are MPs", "Government can fall by a vote of no confidence", "PM can ask for early elections"] } },
        { t: "p", x: "Nigeria ran a parliamentary system from independence (1960) to 1966 with Abubakar Tafawa Balewa as Prime Minister. The presidential system returned with the 1979 Constitution and continues under the 1999 Constitution." },
        { t: "h", x: "Other forms of government" },
        { t: "table", head: ["Form", "Who rules", "Note"], rows: [
          ["Monarchy", "A king or queen, hereditary", "Absolute (Saudi Arabia, Eswatini) or constitutional (UK)"],
          ["Democracy", "The people, directly or by representation", "Direct in ancient Athens; representative today"],
          ["Oligarchy", "A small privileged group", "Rule of the few"],
          ["Aristocracy", "The 'best' or nobles", "Rule of a ruling class"],
          ["Dictatorship", "One person or party, not accountable", "Often by force; includes military regimes"],
          ["Theocracy", "Religious leaders", "Iran is a common example"]
        ] },
        { t: "tip", x: "To spot the system in a question: if the head of government can be removed by parliament's no-confidence vote, it is parliamentary. If he serves a fixed term and can only be impeached, it is presidential." },
        { t: "trap", x: "Do not confuse **federalism** with **presidentialism**. Federal/unitary is about territorial distribution of power; presidential/parliamentary is about executive-legislative relations. Nigeria is federal AND presidential." },
        { t: "jamb", x: "Popular: 'The system in which power is shared between central and component units is...' (federal); 'A feature of a unitary system is...' (a single source of power); 'Which of these is a confederation?'" },
        { t: "recap", items: ["Unitary: one centre. Federal: divided by constitution. Confederal: loose union of sovereign states.", "Presidential: fixed term, separation of powers. Parliamentary: PM from legislature, no-confidence.", "Nigeria is federal and presidential; it was federal and parliamentary from 1960 to 1966."] },
        { t: "mcq", items: [
          { q: "In a federal system, powers are divided between the central and regional governments by", o: ["The President", "A written constitution", "The Senate", "Local custom"], a: 1, why: "A supreme written constitution allocates powers." },
          { q: "The head of government in a parliamentary system is the", o: ["Monarch", "Chief Justice", "Prime Minister", "Speaker"], a: 2, why: "The PM leads the government; the monarch or ceremonial president is head of state." },
          { q: "Which of these is a feature of a confederation?", o: ["Strong central government", "Member states keep sovereignty", "Single citizenship", "Unitary police"], a: 1, why: "Members stay sovereign and the centre is weak." },
          { q: "Nigeria's system of government from 1960 to 1966 was", o: ["Presidential", "Military", "Parliamentary", "Confederal"], a: 2, why: "The Independence Constitution had a Prime Minister and a ceremonial head of state." }
        ] }
      ]
    },
    {
      id: "organs-of-government",
      title: "Organs of Government and Separation of Powers",
      goal: "After this chapter you can state the functions of the legislature, executive and judiciary, explain separation of powers and checks and balances, and apply rule of law and judicial independence.",
      blocks: [
        { t: "p", x: "Modern government works through three organs: the **legislature** makes laws, the **executive** carries them out, and the **judiciary** interprets them and settles disputes. Splitting these tasks reduces abuse of power." },
        { t: "fig", svg: `<svg viewBox="0 0 640 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle showing the legislature, executive and judiciary and the checks between them"><defs><marker id="a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2b2118"/></marker></defs><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118" text-anchor="middle"><line x1="265" y1="74" x2="130" y2="264" stroke="#2b2118" stroke-width="2.5" marker-start="url(#a3)" marker-end="url(#a3)"/><line x1="375" y1="74" x2="510" y2="264" stroke="#2b2118" stroke-width="2.5" marker-start="url(#a3)" marker-end="url(#a3)"/><line x1="232" y1="292" x2="408" y2="292" stroke="#2b2118" stroke-width="2.5" marker-start="url(#a3)" marker-end="url(#a3)"/><rect x="224" y="24" width="200" height="54" rx="10" fill="#2b2118" opacity="0.2"/><rect x="220" y="20" width="200" height="54" rx="10" fill="#2E86AB"/><text x="320" y="44" fill="#ffffff" font-weight="bold" font-size="16">LEGISLATURE</text><text x="320" y="63" fill="#ffffff" font-size="13">Makes laws</text><rect x="34" y="268" width="200" height="54" rx="10" fill="#2b2118" opacity="0.2"/><rect x="30" y="264" width="200" height="54" rx="10" fill="#3F6212"/><text x="130" y="288" fill="#ffffff" font-weight="bold" font-size="16">EXECUTIVE</text><text x="130" y="307" fill="#ffffff" font-size="13">Carries out laws</text><rect x="414" y="268" width="200" height="54" rx="10" fill="#2b2118" opacity="0.2"/><rect x="410" y="264" width="200" height="54" rx="10" fill="#F2A93B"/><text x="510" y="288" font-weight="bold" font-size="16">JUDICIARY</text><text x="510" y="307" font-size="13">Interprets laws</text><rect x="52" y="140" width="150" height="62" rx="6" fill="#FFFDF7"/><text x="127" y="160" font-size="13">Assent or veto of bills;</text><text x="127" y="178" font-size="13">legislature approves</text><text x="127" y="196" font-size="13">budget, can impeach</text><rect x="438" y="140" width="150" height="62" rx="6" fill="#FFFDF7"/><text x="513" y="160" font-size="13">Courts declare laws</text><text x="513" y="178" font-size="13">unconstitutional;</text><text x="513" y="196" font-size="13">Senate confirms judges</text><text x="320" y="278" font-size="13" font-weight="bold">Appoints judges</text><text x="320" y="338" font-size="13">Courts review executive acts</text><text x="320" y="362" font-size="13" fill="#8a7a66">Each organ checks the other two</text></g></svg>`, cap: "Checks and balances: arrows run both ways because each organ limits the others." },
        { t: "kp", title: "Functions of the three organs", items: [
          "**Legislature**: law-making, approving the budget, oversight of the executive, confirming appointments, representation, impeachment, constitutional amendment.",
          "**Executive**: implements laws, runs ministries and the civil service, makes policy, commands the armed forces, conducts foreign relations, proposes the budget, appoints officials.",
          "**Judiciary**: interprets the law, settles disputes, protects fundamental rights, punishes offenders, reviews the constitutionality of laws and acts (judicial review).",
          "Nigeria's legislature is the **National Assembly**: Senate (109) and House of Representatives (360), together 469 members.",
          "Executive power at federal level is vested in the **President** (and at state level in the **Governor**)."
        ] },
        { t: "def", term: "Separation of powers", x: "The doctrine that the three organs should be run by different persons and be independent, so power is not concentrated in one hand. It was developed by Baron de Montesquieu in his book //The Spirit of the Laws// (1748)." },
        { t: "def", term: "Checks and balances", x: "The ways each organ limits the others so none becomes too strong, for example presidential veto, legislative oversight, and judicial review." },
        { t: "table", head: ["Check", "By whom", "On whom"], rows: [
          ["Veto / refusal of assent to a bill", "Executive", "Legislature"],
          ["Override of veto (two-thirds of each house)", "Legislature", "Executive"],
          ["Approval of ministers and judges", "Senate", "Executive"],
          ["Impeachment of President, Governor, Judges", "Legislature", "Executive and judiciary"],
          ["Judicial review of laws and acts", "Courts", "Legislature and executive"],
          ["Appointing judges", "Executive (on advice of the National Judicial Council)", "Judiciary"]
        ], cap: "Learn the direction of each check." },
        { t: "h", x: "Legislature in Nigeria" },
        { t: "kp", title: "Bicameralism and the National Assembly", items: [
          "Bicameral = two chambers. Nigeria has the **Senate** (3 senators per state, 1 for the FCT = 109) and the **House of Representatives** (360 members, seats based on population).",
          "Bicameralism lets each house check the other, represents states equally (Senate) and the population (House) and slows hasty legislation.",
          "Presiding officers: **Senate President** and **Speaker** of the House.",
          "Each state also has a unicameral **House of Assembly**.",
          "Committees do detailed work: they scrutinise bills and conduct investigations."
        ] },
        { t: "h", x: "Judiciary and the rule of law" },
        { t: "kp", title: "Independence of the judiciary", items: [
          "Security of tenure (judges retire at a set age; removal only by a special process).",
          "Fixed salaries charged on the Consolidated Revenue Fund so the executive cannot cut them as punishment.",
          "Appointment by the National Judicial Council and confirmation by the Senate (federal level).",
          "Immunity from lawsuit for judicial acts; right to a fair hearing.",
          "Courts: Supreme Court at the top, then the Court of Appeal, Federal High Court, State High Courts, and lower courts (Magistrate, Customary, Sharia)."
        ] },
        { t: "tip", x: "For separation of powers questions, remember the thinker (Montesquieu), the doctrine for checking (checks and balances), and that **full** separation is impossible: ministers must carry out laws that the legislature makes." },
        { t: "trap", x: "In the presidential system there is separation of powers; in the parliamentary system there is **fusion** of powers (ministers sit in parliament). Do not reverse them." },
        { t: "jamb", x: "Typical: 'Montesquieu is associated with...', 'The power to declare a law unconstitutional belongs to the...', 'Which organ interprets the law?', and 'The principle that ensures no organ becomes too powerful is...'." },
        { t: "recap", items: ["Legislature makes, executive executes, judiciary interprets.", "Montesquieu proposed separation of powers.", "Checks and balances stop abuse.", "Nigeria: Senate 109, House 360; judiciary independent."] },
        { t: "mcq", items: [
          { q: "The doctrine of separation of powers is associated with", o: ["John Locke", "Montesquieu", "Karl Marx", "A. V. Dicey"], a: 1, why: "Montesquieu wrote it in The Spirit of the Laws (1748)." },
          { q: "The organ that interprets laws is the", o: ["Executive", "Legislature", "Judiciary", "Civil service"], a: 2, why: "Interpreting and applying law to disputes is the judiciary's role." },
          { q: "A bicameral legislature is one that has", o: ["One chamber", "Two chambers", "Three chambers", "No elected members"], a: 1, why: "Bi means two: Senate and House of Representatives." },
          { q: "Which is a check by the legislature on the executive?", o: ["Judicial review", "Impeachment", "Appointing judges", "Pardoning prisoners"], a: 1, why: "Legislatures may impeach the President or governors for gross misconduct." }
        ] }
      ]
    }
  ]
};
