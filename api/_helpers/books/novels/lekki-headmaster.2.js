export default {
  id: "lekki-headmaster",
  subject: "The Lekki Headmaster",
  title: "The Lekki Headmaster: Study Guide",
  color: "#831843",
  tint: "#FCE7F3",
  tagline: "Plot summary, character profiles, themes, style and 40+ practice questions for Kabir Alabi Garba's JAMB Use of English novel.",
  chapters: [
    {
      id: "plot-episodes",
      title: "The Plot in Episodes",
      goal: "After this chapter you can retell the story in order, name the main episodes and say what each one adds to Bepo's decision.",
      blocks: [
        { t: "p", x: "The novel is built from a chain of episodes, each one showing a different pressure on Bepo or a different side of Nigerian life. Study sites summarise the order of the middle episodes in slightly different ways, so this chapter gives you the **shape** of the story and the **meaning** of each episode. Fit the details to your own copy as you read." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plot arc of the novel: opening breakdown at assembly, rising pressures, the Badagry visit, the airport dream and the return to the assembly ground">
<rect width="640" height="300" fill="#FFFDF7"/>
<polyline points="40,230 140,200 240,150 340,100 440,70 540,150 600,215" fill="none" stroke="#831843" stroke-width="5"/>
<g fill="#831843"><circle cx="40" cy="230" r="8"/><circle cx="140" cy="200" r="8"/><circle cx="240" cy="150" r="8"/><circle cx="340" cy="100" r="8"/><circle cx="440" cy="70" r="10"/><circle cx="540" cy="150" r="8"/><circle cx="600" cy="215" r="8"/></g>
<g font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#2b2118"><text x="48" y="256">Breakdown at</text><text x="48" y="272">assembly</text><text x="140" y="226">Staff, parents,</text><text x="140" y="242">Fafore case</text><text x="240" y="176">Passport and</text><text x="240" y="192">Ibadan</text><text x="340" y="126">Migrants'</text><text x="340" y="142">stories</text><text x="440" y="46" fill="#831843">Badagry and the dream</text><text x="540" y="176">Decision</text><text x="596" y="242">Return to</text><text x="596" y="258">assembly ground</text></g>
<text x="320" y="24" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#8a7a66">Schematic: the middle episodes may appear in a different order in your copy.</text>
</svg>`, cap: "The story rises through pressures to a climax in the Badagry and dream episodes, then falls to the decision and the return." },
        { t: "h", x: "Movement one: the breakdown and the pressures" },
        { t: "kp", title: "Key points: opening episodes", items: [
          "The novel opens at the assembly ground of Stardom Schools, where Bepo, the much-loved principal, **breaks down in public**. This shows his inner conflict before we know its cause.",
          "Mrs. Grace Apeh, the Vice Principal, steadies the school, and Nurse Titi helps Bepo afterwards.",
          "Seri, his wife, living in the UK with their two daughters, presses him to join them.",
          "Staff-room talk about japa shows that many teachers are thinking of leaving, and that pay and transport are heavy burdens.",
          "Mr. Audu's joke names him 'The Lekki Headmaster', so the title is itself a sign of affection and respect."
        ] },
        { t: "h", x: "Movement two: tests of character" },
        { t: "kp", title: "Key points: the middle episodes", items: [
          "**The Fafore case:** a wealthy parent, Mr. Guta, wrongly accuses the English teacher, Mr. Fafore, of a grammar error. The management, led by Mrs. Gloss, is ready to sack Fafore. Bepo shows the sentence was correct and saves his job.",
          "**The prefect rivalry:** Banky and Tosh, SS2 pupils, quarrel in the contest for prefect, and the quarrel echoes their parents' rivalry.",
          "**Bibi Ladele's dream:** a young pupil's frightening dream leads to action against a teacher, and Mr. Ayesoro is moved out of the classroom.",
          "**The Ignatius family:** parents plan to relocate abroad, but a DNA test collapses the visa plan. Migration cannot fix family problems.",
          "**The passport trip to Ibadan:** at the passport office in Agodi-Gate, Bepo meets an agent, Tai, who profits from delays and a broken system.",
          "**Migrants' stories:** Sola in the UK and Akindele in the USA describe the heavy price of life abroad."
        ] },
        { t: "h", x: "Movement three: the climax and decision" },
        { t: "kp", title: "Key points: climax and ending", items: [
          "The staff **excursion to Badagry** takes Bepo to the Heritage Slavery Museum and the Point of No Return. The history of people taken away from home forces him to think about what leaving means.",
          "Bepo has a **dream** linked to the airport and to the Point of No Return, which makes the idea of leaving feel like a point of no return.",
          "At the airport, he **does not board the plane**.",
          "He returns to the school and to the assembly ground, where he declares that his mission is in Nigeria.",
          "Mrs. Gloss, who earlier acted from business motives, honours him at his send-off, which shows that his principles have won respect."
        ] },
        { t: "table", head: ["Episode", "What it shows", "Effect on Bepo"], rows: [
          ["Opening breakdown", "Hidden inner conflict", "Reader sees he is torn"],
          ["Fafore and Guta", "Competence versus money and arrogance", "He defends fairness at the risk of anger"],
          ["Banky and Tosh", "Adults' quarrels repeated in children", "He sees what young people learn from elders"],
          ["Ibadan passport racket", "Weak public services and corruption", "He sees why people flee"],
          ["Migrants' stories", "The hidden cost of life abroad", "He hears both sides"],
          ["Badagry and the dream", "History of forced leaving", "He faces the cost of leaving"],
          ["Airport and return", "Choice of duty over comfort", "He decides to stay"]
        ], cap: "Episodes and their effect" },
        { t: "ex", q: "In two sentences, retell the novel.", steps: ["Bepo, a loved principal in Lekki, is pulled between joining his family in the UK and staying to teach in Nigeria.", "After testing episodes and a visit to Badagry, he skips his flight and returns to his school."], a: "He chooses Nigeria and his mission as an educator." },
        { t: "trap", x: "Do not put the airport before Badagry or invent new events to fill gaps. If a question asks about order, use the logic of the story: the breakdown comes first, the decision and return come last. For the middle episodes, follow your own copy." },
        { t: "recap", items: ["Opens with Bepo's breakdown; ends with his return to the assembly ground.", "Middle: Fafore case, prefect rivalry, Bibi's dream, Ignatius DNA, Ibadan passport, migrants' stories.", "Climax: Badagry, the Point of No Return and the dream.", "Outcome: he stays."] },
        { t: "mcq", items: [
          { q: "The novel opens with Bepo", o: ["leaving for the airport", "breaking down at assembly", "opening a new school", "winning an award"], a: 1, why: "The opening shows his public breakdown at assembly." },
          { q: "Who wrongly accuses Mr. Fafore?", o: ["Mr. Guta", "Mr. Audu", "Mrs. Apeh", "Mr. Oyelana"], a: 0, why: "Mr. Guta, a wealthy parent, makes the false accusation." },
          { q: "The passport agent in Ibadan is", o: ["Tai", "Sola", "Akindele", "Banky"], a: 0, why: "Tai profits from the broken system." },
          { q: "At the end of the novel Bepo", o: ["boards the plane to the UK", "stays in Nigeria", "retires to Badagry", "becomes the MD"], a: 1, why: "He skips the flight and returns to the school." }
        ] }
      ]
    },
    {
      id: "themes-message",
      title: "Themes and the Author's Message",
      goal: "After this chapter you can name the main themes, support each with an episode and state the author's message in one sentence.",
      blocks: [
        { t: "p", x: "A theme is an idea that the story keeps returning to. In this novel the themes are linked: each one is a different angle on the same question, 'what do we owe our country, and what does it owe us?'" },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Themes of the novel around the central idea of duty versus departure">
<rect width="640" height="300" fill="#FFFDF7"/>
<circle cx="320" cy="150" r="58" fill="#831843"/>
<g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="320" y="146" font-size="15" font-weight="bold" fill="#fff">Duty versus</text><text x="320" y="166" font-size="15" font-weight="bold" fill="#fff">departure</text></g>
<g stroke="#831843" stroke-width="2"><line x1="270" y1="120" x2="170" y2="70"/><line x1="270" y1="180" x2="170" y2="230"/><line x1="320" y1="92" x2="320" y2="52"/><line x1="320" y1="208" x2="320" y2="248"/><line x1="370" y1="120" x2="470" y2="70"/><line x1="370" y1="180" x2="470" y2="230"/></g>
<g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2b2118">
<rect x="90" y="48" width="160" height="40" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="170" y="73">Migration (japa)</text>
<rect x="240" y="14" width="160" height="38" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="320" y="38">Patriotism</text>
<rect x="390" y="48" width="160" height="40" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="470" y="73">Integrity</text>
<rect x="90" y="212" width="160" height="40" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="170" y="237">Class and money</text>
<rect x="240" y="250" width="160" height="38" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="320" y="274">Education</text>
<rect x="390" y="212" width="160" height="40" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="470" y="237">Family and history</text></g>
</svg>`, cap: "Each theme is a different angle on the question of leaving or staying." },
        { t: "table", head: ["Theme", "Where it shows", "What the author suggests"], rows: [
          ["Migration (japa)", "Teachers' talk, Sola's and Akindele's stories, the Ignatius family", "Leaving can bring money but it also brings loss and hard labour"],
          ["Patriotism and duty", "Bepo's final decision to return", "Good citizens can improve their country from within"],
          ["Integrity and corruption", "The Ibadan passport racket; the Fafore case", "Honesty is costly but earns lasting respect"],
          ["Class and wealth", "Mr. Guta's arrogance; teachers who cannot afford Lekki", "Money can be used to bully the competent"],
          ["Education and teachers' welfare", "Fafore's poor pay; the school as a business", "Teachers are underpaid builders of the nation"],
          ["Family and sacrifice", "Seri's pressure; the long separation", "Love sometimes means hard compromises"],
          ["History and memory", "Badagry and the Point of No Return", "Leaving home has deep roots in Nigerian history"],
          ["Leadership", "Bepo versus Mrs. Gloss", "True leaders protect people, not only profit"]
        ], cap: "Themes, evidence and the author's suggestion" },
        { t: "kp", title: "Key points: the author's message", items: [
          "The central message: **service to one's country is worth more than comfort abroad**, if you can make a difference where you are.",
          "The novel does not mock those who leave; the stories of Sola and Akindele show that the choice is real and costly.",
          "It also criticises the systems that push good people out: delays, corruption, low pay and unfair treatment.",
          "Integrity, fairness and kindness are shown as the best form of leadership.",
          "The ending is hopeful: one principled person can renew an institution."
        ] },
        { t: "ex", q: "State the main theme of the Fafore and Guta episode.", steps: ["A rich parent attacks a teacher because he assumes money makes him right.", "Bepo proves the teacher correct, so the theme is competence and fairness against arrogance."], a: "Integrity and class: truth defeats wealth-backed arrogance" },
        { t: "ex", q: "Why does the author include the stories of Sola and Akindele?", steps: ["They show life abroad from people who actually left.", "They reveal the hidden costs, so Bepo's choice is informed."], a: "To show the real costs of migration" },
        { t: "tip", x: "In an exam, pick the theme that fits the key word of the question: 'why did Bepo...' usually points to duty or integrity; 'what does the passport office show' points to corruption; 'Badagry' points to history and the meaning of leaving." },
        { t: "trap", x: "Do not say the novel is against travelling. It is against leaving only because the system is broken, when you could instead help fix it. The author respects those who leave and calls attention to the reasons they go." },
        { t: "jamb", x: "JAMB questions on the novel are usually objective: they may name an episode and ask for the lesson, or name a theme and ask which episode illustrates it. Learn the table above in both directions." },
        { t: "recap", items: ["Core themes: migration, patriotism, integrity, class, education, family, history, leadership.", "Message: serve your country; do not abandon it only because the system is hard.", "The novel respects those who leave and still criticises the systems that push them out.", "The ending is hopeful."] },
        { t: "mcq", items: [
          { q: "The Ibadan passport racket mainly illustrates", o: ["corruption in public services", "the joy of travelling", "a school sports day", "a family wedding"], a: 0, why: "Tai profits from delays in a broken system." },
          { q: "The visit to Badagry mainly links the novel to", o: ["the history of forced leaving", "a cooking contest", "an election campaign", "a football match"], a: 0, why: "The Heritage Slavery Museum and Point of No Return raise the meaning of leaving home." },
          { q: "The author's central message is that", o: ["service to one's country matters", "everyone should emigrate", "teachers need not be paid", "wealth proves a person right"], a: 0, why: "The ending affirms duty and service." },
          { q: "Mr. Guta's behaviour in the Fafore episode shows the theme of", o: ["class and arrogance", "friendship", "sports", "romance"], a: 0, why: "He uses wealth to accuse and bully." }
        ] }
      ]
    },
    {
      id: "style-symbols",
      title: "Style, Language, Symbols and Narrative Technique",
      goal: "After this chapter you can describe how the author tells the story, name the main symbols and explain the use of humour and satire.",
      blocks: [
        { t: "p", x: "Style is the way the author uses language and structure to make meaning. For JAMB you will rarely be asked for long analysis, but you may be asked what a symbol stands for or what a device such as humour or irony is doing." },
        { t: "table", head: ["Feature", "Description", "Effect"], rows: [
          ["Realism", "Everyday Nigerian settings and problems: rent, transport, passport delays", "Readers recognise their own world"],
          ["Humour", "Nicknames, staff-room jokes, Mr. Audu's comic touches", "Eases tension and makes serious ideas easier to take in"],
          ["Satire", "Mild mockery of wealthy parents, school-as-business and the japa craze", "Draws attention to social faults"],
          ["Irony", "A wealthy school whose teachers cannot live nearby", "Points to inequality"],
          ["Pidgin and slang", "Words such as japa and everyday expressions", "Gives a true-to-life tone"],
          ["Short episodes", "The story moves through quick, self-contained scenes", "Keeps the pace fast and suits a school setting"]
        ], cap: "Features of the author's style" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Symbols in the novel: the assembly ground, the Point of No Return, the passport and the title nickname">
<rect width="640" height="280" fill="#FFFDF7"/>
<g font-family="Arial, Helvetica, sans-serif" text-anchor="middle">
<rect x="24" y="30" width="140" height="150" rx="12" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="94" y="62" font-size="15" font-weight="bold" fill="#831843">Assembly ground</text><text x="94" y="96" font-size="13" fill="#2b2118">Where the story</text><text x="94" y="114" font-size="13" fill="#2b2118">begins and ends:</text><text x="94" y="132" font-size="13" fill="#2b2118">Bepo's place of</text><text x="94" y="150" font-size="13" fill="#2b2118">mission</text>
<rect x="176" y="30" width="140" height="150" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="246" y="62" font-size="15" font-weight="bold" fill="#B45309">Point of No Return</text><text x="246" y="96" font-size="13" fill="#2b2118">A place of forced</text><text x="246" y="114" font-size="13" fill="#2b2118">departure: leaving</text><text x="246" y="132" font-size="13" fill="#2b2118">may be permanent</text>
<rect x="328" y="30" width="140" height="150" rx="12" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="398" y="62" font-size="15" font-weight="bold" fill="#15803D">Passport</text><text x="398" y="96" font-size="13" fill="#2b2118">The key to leaving</text><text x="398" y="114" font-size="13" fill="#2b2118">and to the system's</text><text x="398" y="132" font-size="13" fill="#2b2118">delays and tricks</text>
<rect x="480" y="30" width="140" height="150" rx="12" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="550" y="62" font-size="15" font-weight="bold" fill="#7C3AED">The title</text><text x="550" y="96" font-size="13" fill="#2b2118">'Lekki Headmaster':</text><text x="550" y="114" font-size="13" fill="#2b2118">affection, status</text><text x="550" y="132" font-size="13" fill="#2b2118">and duty</text>
<text x="320" y="238" font-size="14" fill="#8a7a66">Symbols turn objects and places into ideas.</text></g>
</svg>`, cap: "Four symbols and what each stands for." },
        { t: "kp", title: "Key points: symbols and devices", items: [
          "The **assembly ground** frames the novel: it is the first and last place, and stands for Bepo's mission and the school community.",
          "The **Point of No Return** at Badagry symbolises a one-way leaving; it gives the idea of japa a weight of history.",
          "The **passport** stands for the right to leave, and for the obstacles in public offices.",
          "The **title and nickname** show how a community honours a good leader.",
          "**Contrast** is used constantly: rich versus poor, those who leave versus those who stay, principle versus profit.",
          "**Dream** scenes (Bibi's dream, Bepo's dream) reveal fear and conscience."
        ] },
        { t: "kp", title: "Key points: narration (check your copy)", items: [
          "Study sites describe the novel as a straightforward story told in sequence with scenes in the school and wider Lagos.",
          "Confirm the point of view (who narrates) from your own copy before you answer a question on it.",
          "Notice that the author lets characters speak for themselves: dialogue carries much of the humour and the arguments."
        ] },
        { t: "ex", q: "What does the Point of No Return symbolise in the novel?", steps: ["It was a place from which captured Africans were taken away.", "It stands for leaving that may be permanent, linking the history of slavery with modern emigration."], a: "A one-way leaving: the weight of departing home" },
        { t: "ex", q: "Explain the irony in a rich Lekki school whose teachers cannot afford to live nearby.", steps: ["The school serves wealthy families, but pays staff little.", "The contrast shows inequality in the very place that teaches children."], a: "Wealth surrounds the teachers, yet they cannot share in it" },
        { t: "trap", x: "A symbol is an object or place that stands for an idea; a theme is the idea itself. Do not write 'the theme is the passport'. Say 'the passport symbolises the right to leave and the system's obstacles'." },
        { t: "jamb", x: "Typical questions: what a place or object stands for, why the author uses humour, which character is a source of humour (Mr. Audu), and what the title suggests." },
        { t: "recap", items: ["Style: realism, humour, satire and irony.", "Symbols: assembly ground, Point of No Return, passport, title.", "Contrast drives the story.", "Confirm the narrator's point of view in your own copy."] },
        { t: "mcq", items: [
          { q: "The Point of No Return mainly symbolises", o: ["a one-way leaving", "a sports field", "a new classroom", "a market"], a: 0, why: "It stands for forced and possibly permanent departure." },
          { q: "Who coined the nickname 'The Lekki Headmaster'?", o: ["Mr. Audu", "Mr. Guta", "Tai", "Banky"], a: 0, why: "Mr. Audu, the Fine Arts teacher, gave Bepo the nickname." },
          { q: "The author's use of humour mainly", o: ["eases tension and makes serious ideas easier to take in", "hides the plot", "makes the book longer", "has no effect"], a: 0, why: "Humour relaxes the reader while the serious themes come through." },
          { q: "The assembly ground is important because it", o: ["is where the story begins and ends", "is in Badagry", "is the passport office", "is Seri's workplace"], a: 0, why: "The novel opens and closes at the school's assembly ground." }
        ] }
      ]
    },
    {
      id: "exam-practice",
      title: "Exam Practice: 18 Questions, Answers and Method",
      goal: "After this chapter you can answer objective questions on the novel quickly, and you will know which parts of the guide to revise from your score.",
      blocks: [
        { t: "p", x: "The questions below mix characters, places, events and themes, as a JAMB paper does. Cover the answers, try each one, then read the explanation. A wrong answer tells you which chapter of this guide to reread." },
        { t: "fig", svg: `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Revision map linking question types to chapters of the guide">
<rect width="640" height="220" fill="#FFFDF7"/>
<g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">
<rect x="30" y="30" width="170" height="60" rx="10" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="115" y="56" fill="#2b2118">Who?</text><text x="115" y="76" font-weight="normal" fill="#2b2118" font-size="12">Characters chapter</text>
<rect x="235" y="30" width="170" height="60" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="56" fill="#2b2118">Where?</text><text x="320" y="76" font-weight="normal" fill="#2b2118" font-size="12">Setting chapter</text>
<rect x="440" y="30" width="170" height="60" rx="10" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="525" y="56" fill="#2b2118">What happened?</text><text x="525" y="76" font-weight="normal" fill="#2b2118" font-size="12">Plot chapter</text>
<rect x="132" y="120" width="170" height="60" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="217" y="146" fill="#2b2118">What lesson?</text><text x="217" y="166" font-weight="normal" fill="#2b2118" font-size="12">Themes chapter</text>
<rect x="338" y="120" width="170" height="60" rx="10" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="423" y="146" fill="#2b2118">What does it stand for?</text><text x="423" y="166" font-weight="normal" fill="#2b2118" font-size="12">Style chapter</text></g>
</svg>`, cap: "Match the question word to the chapter you should reread." },
        { t: "steps", title: "Answer an objective question on the novel", items: [
          "Read the question and decide whether it asks who, where, what, why or what it stands for.",
          "Recall the episode or character in one sentence before looking at the options.",
          "Cross out options that name the wrong place or person.",
          "Choose the option that fits both the episode and the theme.",
          "If unsure, pick the option that matches the author's message of duty, integrity and service."
        ] },
        { t: "mcq", items: [
          { q: "Which character is the principal of Stardom Schools?", o: ["Mr. Bepo Adewale", "Mr. Fafore", "Mr. Audu", "Mr. Guta"], a: 0, why: "Bepo Adewale is the principal." },
          { q: "Which place is the main setting?", o: ["Stardom Schools in Lekki", "A village near Jos", "A hospital in Abuja", "A market in Kano"], a: 0, why: "The action centres on Stardom Schools, Lekki." },
          { q: "Mr. Fafore teaches", o: ["English", "Physics", "Fine Arts", "Government"], a: 0, why: "He is the senior English teacher." },
          { q: "Who is the Managing Director?", o: ["Mrs. Ibidun Gloss", "Mrs. Grace Apeh", "Nurse Titi", "Seri"], a: 0, why: "Mrs. Ibidun Gloss, daughter of Chief David Aje, is the MD." },
          { q: "Bepo's wife and daughters live in", o: ["the UK", "Badagry", "Jos", "Ibadan"], a: 0, why: "His family is in the United Kingdom." },
          { q: "In which area of Lagos does Bepo rent his flat?", o: ["Ikeja", "Lekki", "Badagry", "Epe"], a: 0, why: "He lives in Ikeja but works in Lekki." },
          { q: "The passport trip takes Bepo to", o: ["Ibadan", "Abuja", "Port Harcourt", "Kano"], a: 0, why: "The passport office in the story is in Ibadan." },
          { q: "Who is the Vice Principal?", o: ["Mrs. Grace Apeh", "Mrs. Gloss", "Mrs. Ladele", "Mrs. Ignatius"], a: 0, why: "Mrs. Grace Apeh is the Vice Principal." },
          { q: "Which two students are rivals in the prefect contest?", o: ["Banky and Tosh", "Ikenna and Bibi", "Sola and Akindele", "Tai and Guta"], a: 0, why: "Banky and Tosh, both SS2 pupils, are rivals." },
          { q: "The Ignatius family's plan to relocate collapses after", o: ["a DNA test", "a flood", "a strike", "an election"], a: 0, why: "The DNA test collapses the visa plan." },
          { q: "Who is the teacher and pastor who counsels Bepo?", o: ["Mr. Ope Wande", "Mr. Audu", "Mr. Oyelana", "Mr. Amos"], a: 0, why: "Mr. Ope Wande teaches physics and is a pastor." },
          { q: "Which former teacher tells of life in the UK?", o: ["Sola", "Akindele", "Tai", "Tosh"], a: 0, why: "Sola is the former Stardom teacher now in the UK." },
          { q: "Which migrant describes heavy labour and lost status in the USA?", o: ["Akindele", "Sola", "Banky", "Guta"], a: 0, why: "Akindele is the older migrant in the USA." },
          { q: "The excursion that raises the meaning of leaving home is to", o: ["Badagry", "Jos", "Epe", "Abuja"], a: 0, why: "Badagry has the Heritage Slavery Museum and Point of No Return." },
          { q: "Who is moved out of the classroom after a pupil's dream?", o: ["Mr. Ayesoro", "Mr. Fafore", "Mr. Audu", "Mr. Amos"], a: 0, why: "Bibi Ladele's dream leads to action against Mr. Ayesoro." },
          { q: "The agent who profits from delays at the passport office is", o: ["Tai", "Mr. Guta", "Mr. Oyelana", "Banky"], a: 0, why: "Tai is the passport racketeer in Ibadan." },
          { q: "The final scene takes place at", o: ["the assembly ground", "the airport lounge in London", "a market in Ibadan", "the passport office"], a: 0, why: "Bepo returns to the assembly ground and declares his mission." },
          { q: "The lesson of the ending is that", o: ["service to one's country has value", "everyone should leave", "money solves everything", "teaching is pointless"], a: 0, why: "The ending affirms duty and service." }
        ] },
        { t: "tip", x: "Score yourself. 16 to 18: you are ready, now check the JAMB brochure for the exact recommended text. 12 to 15: reread the chapters of the questions you missed. Below 12: read the novel again, then use this guide to organise what you remember." },
        { t: "trap", x: "This guide is built from public summaries and is a study aid, not a substitute for the novel. If your copy differs on a name or the order of an episode, trust your copy and report the difference to your teacher." },
        { t: "recap", items: ["Who: Characters chapter; where: Setting chapter; what: Plot chapter; why: Themes chapter; symbols: Style chapter.", "Answer in four moves: type, recall, eliminate, choose.", "Check the JAMB brochure for the current recommended text.", "Read the novel itself at least once."] }
      ]
    }
  ]
};
