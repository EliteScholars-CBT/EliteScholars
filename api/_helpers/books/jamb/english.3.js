export default {
  id: "english",
  subject: "English",
  title: "Use of English",
  color: "#0369A1",
  tint: "#E0F2FE",
  tagline: "Every UTME candidate writes this paper: master comprehension, vocabulary, grammar, sounds and punctuation with exam-ready rules and worked examples.",
  chapters: [
    {
      id: "sentence-structure",
      title: "Sentence Structure: Phrases, Clauses, Sentence Types and the Passive",
      goal: "After this chapter you can identify phrases and clauses, classify sentences, and change sentences between active and passive voice.",
      blocks: [
        { t: "p", x: "Questions on sentence structure ask you to name a clause or phrase, identify the type of sentence, or rewrite a sentence in a different form. The key is to find the verb and ask what each group of words is doing." },
        { t: "kp", title: "Key points: phrases and clauses", items: [
          "A **phrase** is a group of words with no subject-verb pair of its own: noun phrase (//the old man//), verb phrase (//has been waiting//), prepositional phrase (//under the table//), adjectival and adverbial phrases.",
          "A **clause** has a subject and a finite verb. An **independent (main) clause** makes complete sense alone; a **dependent (subordinate) clause** does not.",
          "**Noun clause** acts as a noun (//What he said// surprised me). **Adjectival (relative) clause** describes a noun (the book //that I borrowed//). **Adverbial clause** shows time, place, reason, condition, concession or result (//Although it rained//, we left).",
          "A **relative clause** begins with who, whom, whose, which or that: use //who// for people, //which// for things, //that// for either.",
          "A **non-defining** relative clause is set off by commas and adds extra information; a **defining** clause has no commas because it identifies the noun."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four sentence types: simple one clause, compound two main clauses, complex main plus subordinate, compound-complex"><rect x="14" y="10" width="612" height="270" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="start"><g font-weight="bold" fill="#0369A1"><text x="34" y="46">SIMPLE</text><text x="34" y="106">COMPOUND</text><text x="34" y="166">COMPLEX</text><text x="34" y="226">COMPOUND-COMPLEX</text></g><g fill="#2b2118"><text x="190" y="46">Ada sang.   (one independent clause)</text><text x="190" y="106">Ada sang, and Tolu danced.   (two independent clauses, joined by a conjunction)</text><text x="190" y="166">Ada sang because she was happy.   (independent + dependent)</text><text x="190" y="226">Ada sang because she was happy, and Tolu danced.</text><text x="190" y="246" fill="#8a7a66">(two independent clauses + at least one dependent clause)</text></g></g><g fill="#E0F2FE" stroke="#0369A1" stroke-width="2"><rect x="190" y="58" width="90" height="10" rx="5"/><rect x="190" y="118" width="90" height="10" rx="5"/><rect x="290" y="118" width="90" height="10" rx="5"/><rect x="190" y="178" width="90" height="10" rx="5"/></g><g fill="#FEF3C7" stroke="#B45309" stroke-width="2"><rect x="290" y="178" width="90" height="10" rx="5"/></g></svg>`, cap: "Count the clauses: one is simple; two main clauses make a compound sentence; a main plus a dependent clause make a complex sentence." },
        { t: "table", head: ["Type", "Structure", "Example"], rows: [
          ["Simple", "One independent clause", "The students wrote the test."],
          ["Compound", "Two or more independent clauses joined by and, but, or, so", "The students wrote the test, but the results were delayed."],
          ["Complex", "One independent clause and one or more dependent clauses", "Although the test was hard, the students passed."],
          ["Compound-complex", "Two or more independent clauses and at least one dependent clause", "The students wrote the test, and they passed because they had prepared."]
        ], cap: "Sentence types by structure" },
        { t: "kp", title: "Key points: sentences by purpose", items: [
          "**Declarative** states a fact (//The door is open.//). **Interrogative** asks a question. **Imperative** gives a command or request (//Close the door.//). **Exclamatory** shows strong feeling (//What a day!//).",
          "A **minor sentence** has no verb (//Thank you.//, //Hello!//).",
          "A **sentence fragment** is an incomplete sentence presented as complete (//Because he was late.//): avoid it in formal writing.",
          "A **run-on (comma splice)** joins two main clauses with only a comma: //He was late, he missed the bus.// Fix with a full stop, semicolon or conjunction.",
          "**Parallel structure:** items in a list must have the same form (//She likes reading, swimming and cooking//, not //to cook//)."
        ] },
        { t: "h", x: "Active and passive voice" },
        { t: "kp", title: "Key points: the passive", items: [
          "In the **active voice** the subject does the action (//The teacher marked the scripts.//). In the **passive voice** the subject receives the action (//The scripts were marked by the teacher.//).",
          "**To form the passive:** make the object the new subject, use the correct form of **be** + the **past participle**, and put the old subject after **by** (it may be dropped).",
          "The **tense stays the same**: simple present //writes// becomes //is written//; simple past //wrote// becomes //was written//; present perfect //has written// becomes //has been written//; future //will write// becomes //will be written//; present continuous //is writing// becomes //is being written//.",
          "Use the passive when the doer is unknown or unimportant (//The window was broken//) or in formal and scientific writing.",
          "Only **transitive verbs** (those that take an object) can be passive. Verbs like //arrive//, //sleep// and //die// have no passive form."
        ] },
        { t: "ex", q: "Change to the passive: 'The prefect has locked the gate.'", steps: ["The object 'the gate' becomes the subject.", "has locked becomes has been locked.", "The doer follows by."], a: "The gate has been locked by the prefect." },
        { t: "ex", q: "Change to the passive: 'They are building a new library.'", steps: ["Present continuous passive: is/are being + past participle."], a: "A new library is being built (by them)." },
        { t: "ex", q: "Identify the clause in italics: 'The boy //who won the race// is my cousin.'", steps: ["It describes the noun 'boy' and starts with 'who'."], a: "Adjectival (relative) clause" },
        { t: "trap", x: "Do not change the tense when you turn a sentence into the passive: 'Ada sang a song' becomes 'A song was sung by Ada', not 'is sung'. Also avoid a comma splice: two complete sentences cannot be joined by a comma alone. And intransitive verbs (arrive, laugh, die) cannot be made passive." },
        { t: "jamb", x: "Expect questions that ask for the type of clause in italics, the correct passive of a sentence, whether a sentence is simple, compound or complex, and the correction of a sentence fragment or run-on." },
        { t: "recap", items: ["Clause = subject + finite verb; phrase has none.", "Simple, compound, complex, compound-complex.", "Passive = be + past participle; keep the tense.", "Fix a comma splice with a full stop, semicolon or conjunction."] },
        { t: "mcq", items: [
          { q: "'Although he was tired, he finished the work.' The sentence is", o: ["complex", "simple", "compound", "minor"], a: 0, why: "It has a dependent clause and a main clause." },
          { q: "The passive form of 'Tolu will write the letter' is", o: ["The letter will be written by Tolu", "The letter was written by Tolu", "The letter is written by Tolu", "The letter will write Tolu"], a: 0, why: "The future tense is kept: will be + past participle." },
          { q: "'The house that Jack built is old.' The clause 'that Jack built' is", o: ["an adjectival clause", "a noun clause", "an adverbial clause", "a main clause"], a: 0, why: "It describes the noun house." },
          { q: "Which sentence is a comma splice?", o: ["It rained, we stayed home.", "It rained, so we stayed home.", "It rained; we stayed home.", "Because it rained, we stayed home."], a: 0, why: "Two main clauses are joined by a comma only." }
        ] }
      ]
    },
    {
      id: "word-formation-spelling-punctuation",
      title: "Word Formation, Spelling and Punctuation",
      goal: "After this chapter you can build words with prefixes and suffixes, apply the main spelling rules and punctuate sentences correctly.",
      blocks: [
        { t: "p", x: "Accuracy in small details wins marks in the grammar and lexis questions. Learn the rules once and apply them every time." },
        { t: "table", head: ["Prefix", "Meaning", "Example"], rows: [
          ["un-, in-, im-, il-, ir-, dis-, non-", "not, opposite", "unhappy, incorrect, impossible, illegal, irregular, dislike"],
          ["re-", "again", "rewrite, rebuild"],
          ["pre-", "before", "prepaid, prehistoric"],
          ["post-", "after", "postpone, postgraduate"],
          ["mis-", "wrongly", "misunderstand, misspell"],
          ["over-, under-", "too much, too little", "overload, underpay"],
          ["anti-", "against", "antibiotic, anticlockwise"],
          ["inter-", "between", "international, interact"],
          ["sub-", "under", "submarine, subway"],
          ["bi-, tri-", "two, three", "bicycle, triangle"]
        ], cap: "Common prefixes" },
        { t: "table", head: ["Suffix", "Makes", "Example"], rows: [
          ["-tion, -sion, -ment, -ness, -ity, -ance, -ence", "nouns", "creation, decision, movement, kindness, ability, importance"],
          ["-er, -or, -ist, -ian", "a person who", "teacher, actor, artist, musician"],
          ["-ful, -less, -ous, -ive, -able, -ible, -al, -ic", "adjectives", "careful, careless, famous, active, readable, possible, national, heroic"],
          ["-ly", "adverbs", "quickly, happily"],
          ["-ize, -ise, -ify, -en", "verbs", "modernise, simplify, strengthen"],
          ["-hood, -ship, -dom", "state or condition", "childhood, friendship, freedom"]
        ], cap: "Common suffixes" },
        { t: "kp", title: "Key points: spelling rules", items: [
          "**Plurals:** add s to most nouns; add es after s, x, z, ch, sh (//boxes, churches//); change consonant + y to ies (//city, cities//) but vowel + y just adds s (//day, days//).",
          "**Plurals ending in o:** add es for some (//potatoes, heroes//), s for others (//photos, pianos//). Irregular plurals: //child, children//; //man, men//; //foot, feet//; //mouse, mice//; //tooth, teeth//.",
          "**Nouns ending in f or fe:** //leaf, leaves//; //knife, knives//; but //roof, roofs//; //chief, chiefs//.",
          "**Doubling the final consonant:** when a one-syllable word (or a stressed final syllable) ends in one vowel + one consonant, double the consonant before -ing or -ed (//run, running//; //begin, beginning//; //refer, referred//) but not //visit, visited// (the stress is on the first syllable).",
          "**Silent e:** drop the e before a suffix that starts with a vowel (//make, making//; //hope, hoping//), but keep it before a consonant (//hope, hopeful//).",
          "**i before e, except after c** (//believe, receive//). Exceptions: //weird, seize, neighbour, weigh//.",
          "**Words often misspelt:** //accommodation, necessary, separate, definitely, occurrence, privilege, government, environment, receipt, embarrass, parallel, committee//."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Punctuation marks with their uses: full stop, comma, semicolon, colon, apostrophe, hyphen, quotation marks"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><g font-weight="bold" font-size="26" fill="#0369A1" text-anchor="middle"><text x="50" y="52">.</text><text x="50" y="92">,</text><text x="50" y="132">;</text><text x="50" y="172">:</text><text x="50" y="212">'</text><text x="350" y="52">-</text><text x="350" y="92">" "</text><text x="350" y="132">?</text><text x="350" y="172">!</text><text x="350" y="212">( )</text></g><text x="80" y="48">Full stop: ends a statement</text><text x="80" y="88">Comma: lists, pauses, clauses</text><text x="80" y="128">Semicolon: links related main clauses</text><text x="80" y="168">Colon: introduces a list or explanation</text><text x="80" y="208">Apostrophe: possession, contraction</text><text x="380" y="48">Hyphen: joins words (well-known)</text><text x="380" y="88">Quotation marks: direct speech</text><text x="380" y="128">Question mark: direct questions</text><text x="380" y="168">Exclamation: strong feeling</text><text x="380" y="208">Brackets: extra information</text></g></svg>`, cap: "The main punctuation marks and the job each one does." },
        { t: "kp", title: "Key points: punctuation", items: [
          "**Comma:** separates items in a list, follows an introductory word or phrase (//However, we left.//), surrounds non-essential information and comes before a conjunction joining two main clauses (//We called, but nobody answered.//).",
          "**Semicolon:** joins two closely related main clauses without a conjunction (//It was late; we went home.//) and separates items in a complex list.",
          "**Colon:** introduces a list, an explanation or a quotation (//He bought three things: rice, beans and oil.//).",
          "**Apostrophe of possession:** singular noun + 's (//the boy's book//); plural ending in s + ' (//the boys' books//); irregular plural + 's (//the children's toys//). **Never** use an apostrophe for a simple plural (//apples//, not //apple's//).",
          "**Its and it's:** //its// shows possession (the dog wagged its tail); //it's// means it is or it has.",
          "**Direct speech:** quotation marks surround the words spoken, with a comma before them and the punctuation inside: //'I am ready,' she said.//",
          "**Capital letters:** the first word of a sentence, names, days, months, titles, countries, languages and the pronoun I; not seasons or compass directions."
        ] },
        { t: "ex", q: "Form the nouns from: happy, decide, move.", steps: ["happy + ness = happiness (y changes to i).", "decide + sion = decision.", "move + ment = movement."], a: "happiness, decision, movement" },
        { t: "ex", q: "Choose the correctly punctuated sentence: (a) The girls book is on the table. (b) The girl's book is on the table. (c) The girls' book is on the table (one girl owns it).", steps: ["One girl owns the book, so the apostrophe goes before the s."], a: "(b) The girl's book is on the table." },
        { t: "ex", q: "Correct the spelling: 'The goverment gave him a recieving certificate for his acommodation.'", steps: ["government has n; receiving follows i before e except after c; accommodation has two c and two m."], a: "government, receiving, accommodation" },
        { t: "trap", x: "'Its' and 'it's' are different: its is possessive, it's is a contraction. Never use an apostrophe to make a plural: 'tomato's' is wrong. Also, a semicolon is not a comma: do not use a comma to join two complete sentences, and put the full stop inside the quotation marks in direct speech." },
        { t: "jamb", x: "Expect the correct plural or spelling of a word, a word made with a prefix or suffix, a sentence with a correct apostrophe, the right choice between its and it's, and the correct use of the comma, colon and semicolon." },
        { t: "recap", items: ["Prefix changes meaning; suffix changes class.", "Drop the silent e before a vowel suffix.", "Apostrophe: possession or contraction, never a simple plural.", "Semicolon joins related main clauses."] },
        { t: "mcq", items: [
          { q: "The plural of 'child' is", o: ["children", "childs", "childrens", "childes"], a: 0, why: "It is an irregular plural." },
          { q: "Which sentence is correctly punctuated?", o: ["The dog wagged its tail.", "The dog wagged it's tail.", "The dog wagged its' tail.", "The dog wagged its tail's."], a: 0, why: "Its (no apostrophe) shows possession." },
          { q: "The correct spelling is", o: ["necessary", "neccessary", "necesary", "neccesary"], a: 0, why: "One c and two s." },
          { q: "The prefix that gives 'not' in the word 'impossible' is", o: ["im-", "-ible", "pos-", "-ssible"], a: 0, why: "Im- means not." }
        ] }
      ]
    },
    {
      id: "articles-confused-words",
      title: "Articles, Adjectives, Adverbs, Conditionals and Commonly Confused Words",
      goal: "After this chapter you can use articles and comparatives correctly, form conditional sentences and avoid commonly confused words and Nigerian English errors.",
      blocks: [
        { t: "p", x: "These items are small but frequent in the exam. A few firm rules remove most of the guesswork." },
        { t: "kp", title: "Key points: articles and determiners", items: [
          "**A** is used before a consonant **sound** (//a book, a university, a one-day trip//); **an** before a vowel **sound** (//an apple, an hour, an honest man//). It is the sound that counts, not the letter.",
          "**The** is used for a specific noun already known, unique things (//the sun, the Nile//), superlatives (//the best//), and nationalities (//the Yoruba//). No article is needed with plural or uncountable nouns in general (//Books are useful.//), languages (//I speak English//) or meals (//I had lunch//).",
          "**Some** and **any**: some in positive sentences, any in negatives and questions (//I have some money. I do not have any money.//).",
          "**Few** and **a few** are for countable nouns; **little** and **a little** for uncountable ones. //Few// and //little// mean almost none; //a few// and //a little// mean some.",
          "**Fewer** is for countable nouns (fewer students) and **less** for uncountable ones (less water).",
          "**Each, every, either, neither** take a singular verb (//Each of the boys is present.//)."
        ] },
        { t: "h", x: "Comparison of adjectives" },
        { t: "table", head: ["Positive", "Comparative", "Superlative"], rows: [
          ["tall", "taller", "tallest"],
          ["happy", "happier", "happiest"],
          ["beautiful", "more beautiful", "most beautiful"],
          ["good", "better", "best"],
          ["bad", "worse", "worst"],
          ["far", "farther or further", "farthest or furthest"],
          ["little", "less", "least"],
          ["much or many", "more", "most"]
        ], cap: "Regular and irregular comparison" },
        { t: "kp", title: "Key points: adjectives and adverbs", items: [
          "Use the **comparative** for two things (//Ada is taller than Bisi.//) and the **superlative** for three or more (//Ada is the tallest in the class.//).",
          "Never use a double comparative: //more better//, //most easiest// are wrong.",
          "**Absolute adjectives** such as //perfect, unique, dead, full// cannot be compared (not //more perfect//).",
          "An **adverb** modifies a verb, adjective or another adverb. Many end in -ly, but //fast, hard, late, well// are both adjective and adverb forms (note //hardly// means barely, not //with effort//).",
          "**Good** is an adjective (a good student); **well** is the adverb (He sings well)."
        ] },
        { t: "h", x: "Conditional sentences" },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three conditional types: real present, unreal present, unreal past, with if-clause and result clause patterns"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="start"><g font-weight="bold" fill="#0369A1"><text x="34" y="44">FIRST (real, likely)</text><text x="34" y="124">SECOND (unreal, present)</text><text x="34" y="204">THIRD (unreal, past)</text></g><g fill="#2b2118"><text x="34" y="68">If + present simple, will + verb</text><text x="34" y="90" fill="#8a7a66">If it rains, we will stay at home.</text><text x="34" y="148">If + past simple, would + verb</text><text x="34" y="170" fill="#8a7a66">If I were rich, I would travel the world.</text><text x="34" y="228">If + past perfect, would have + past participle</text><text x="34" y="250" fill="#8a7a66">If she had studied, she would have passed.</text></g></g><g stroke="#0369A1" stroke-width="2"><line x1="30" y1="100" x2="610" y2="100"/><line x1="30" y1="180" x2="610" y2="180"/></g></svg>`, cap: "Match the tense of the if-clause with the correct result clause." },
        { t: "kp", title: "Key points: conditionals", items: [
          "**Zero conditional:** if + present, present (general truths): //If you heat ice, it melts.//",
          "**First conditional:** a real possibility: if + present simple, will + verb.",
          "**Second conditional:** an unreal or unlikely present: if + past simple, would + verb. Use **were** for all persons in formal English (//If I were you...//).",
          "**Third conditional:** an unreal past: if + past perfect, would have + past participle.",
          "**Unless** means 'if not': //Unless you hurry, you will be late.// Do not use a second negative with unless.",
          "**Wish:** I wish + past simple (present regret): //I wish I knew the answer.// I wish + past perfect (past regret): //I wish I had studied.//"
        ] },
        { t: "h", x: "Commonly confused words" },
        { t: "table", head: ["Pair", "Meaning and example"], rows: [
          ["affect / effect", "affect (verb) = influence; effect (noun) = result: Smoking affects health; the effect is serious."],
          ["accept / except", "accept = receive; except = apart from: I accept all except the last."],
          ["principal / principle", "principal = head or main; principle = rule: The principal explained the principle."],
          ["stationary / stationery", "stationary = not moving; stationery = writing materials"],
          ["advice / advise", "advice (noun) = guidance; advise (verb) = to give guidance"],
          ["practice / practise", "practice (noun) and practise (verb) in British English"],
          ["lose / loose", "lose = fail to keep; loose = not tight"],
          ["quiet / quite", "quiet = silent; quite = fairly"],
          ["their / there / they're", "their = belonging to them; there = place; they're = they are"],
          ["lay / lie", "lay = put (lay, laid, laid); lie = recline (lie, lay, lain)"],
          ["borrow / lend", "borrow = take for a time; lend = give for a time"],
          ["bring / take", "bring = toward the speaker; take = away from the speaker"]
        ], cap: "Pairs that cause mistakes" },
        { t: "kp", title: "Key points: common Nigerian English errors", items: [
          "//I am coming// (meaning I will return) is local usage; in standard English say //I will be back//.",
          "Wrong: //He gave me a good advice//. Right: //He gave me good advice// or //a piece of advice//.",
          "Wrong: //I am having a headache//. Right: //I have a headache.// (State verbs such as have, know, like, want are not used in the continuous.)",
          "Wrong: //He is a man of timber and calibre//. Right: //He is a man of calibre.//",
          "Wrong: //The news are good//. Right: //The news is good.// (News, furniture, advice, information, equipment and luggage are uncountable.)",
          "Wrong: //She gave me many informations//. Right: //She gave me a lot of information.// (Information has no plural.)",
          "Wrong: //I have been here since two hours//. Right: //for two hours// (for = period; since = starting point)."
        ] },
        { t: "ex", q: "Choose the correct word: 'The new law will (affect/effect) the poor.'", steps: ["The word is used as a verb meaning influence."], a: "affect" },
        { t: "ex", q: "Complete: 'If I (be) you, I would apologise.'", steps: ["Second conditional: use were for all persons in formal English."], a: "were" },
        { t: "ex", q: "Fill the gap: 'She has ______ money left, so she cannot buy the book.' (few, a few, little, a little)", steps: ["Money is uncountable.", "The sense is negative: almost none."], a: "little" },
        { t: "trap", x: "Use 'an' before a vowel sound, not a vowel letter: an hour, a university. 'Fewer' goes with countable nouns, 'less' with uncountable ones. Do not use 'since' with a period of time (since two hours) or 'for' with a starting point. And news, information and advice are uncountable: 'a piece of advice', never 'an advice'." },
        { t: "jamb", x: "Expect a choice between a and an, few and little, comparative and superlative forms, the correct conditional sentence, a commonly confused word pair, and a sentence containing a typical Nigerian English error." },
        { t: "recap", items: ["A before consonant sound; an before vowel sound.", "Fewer for count nouns; less for uncountable.", "Third conditional: if + had + pp, would have + pp.", "Know the pairs: affect/effect, principal/principle, lose/loose."] },
        { t: "mcq", items: [
          { q: "She is ____ honest woman.", o: ["an", "a", "the", "no article"], a: 0, why: "Honest begins with a vowel sound." },
          { q: "If it had rained, the match ____ postponed.", o: ["would have been", "will be", "would be", "is"], a: 0, why: "Third conditional: would have + past participle." },
          { q: "The ______ of the school addressed the students.", o: ["principal", "principle", "principals'", "principled"], a: 0, why: "Principal means head." },
          { q: "The news ____ good.", o: ["is", "are", "were", "have been"], a: 0, why: "News is uncountable and takes a singular verb." }
        ] }
      ]
    },
    {
      id: "mixed-practice-strategy",
      title: "Mixed Revision Test and Exam-Day Strategy for Use of English",
      goal: "After this chapter you can answer mixed Use of English questions quickly and use a time plan and elimination method in the exam.",
      blocks: [
        { t: "p", x: "This chapter is a self-test across all the topics in the English book. Attempt every question without looking back, then read the explanation. If you miss a question, note the topic and revise that chapter." },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exam strategy flow: read, eliminate, choose, flag, return"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><rect x="30" y="60" width="104" height="80" rx="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="82" y="96" fill="#0369A1">READ</text><text x="82" y="118" font-weight="normal" font-size="12" fill="#2b2118">the whole question</text><rect x="150" y="60" width="104" height="80" rx="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="202" y="96" fill="#0369A1">ELIMINATE</text><text x="202" y="118" font-weight="normal" font-size="12" fill="#2b2118">two wrong options</text><rect x="270" y="60" width="104" height="80" rx="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="322" y="96" fill="#0369A1">CHOOSE</text><text x="322" y="118" font-weight="normal" font-size="12" fill="#2b2118">best remaining</text><rect x="390" y="60" width="104" height="80" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="442" y="96" fill="#B45309">FLAG</text><text x="442" y="118" font-weight="normal" font-size="12" fill="#2b2118">if over 1 minute</text><rect x="510" y="60" width="104" height="80" rx="12" fill="#0369A1"/><text x="562" y="96" fill="#fff">RETURN</text><text x="562" y="118" font-weight="normal" font-size="12" fill="#fff">with time left</text></g><g stroke="#2b2118" stroke-width="3" fill="#2b2118"><path d="M134 100 H146"/><path d="M254 100 H266"/><path d="M374 100 H386"/><path d="M494 100 H506"/></g><text x="320" y="190" font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="middle" fill="#2b2118">Answer every question: an unanswered question scores nothing.</text><text x="320" y="214" font-family="Arial, Helvetica, sans-serif" font-size="13" text-anchor="middle" fill="#8a7a66">Check the current JAMB brochure for the number of questions and time allowed.</text></svg>`, cap: "A repeatable routine for every question in the paper." },
        { t: "kp", title: "Key points: exam-day strategy", items: [
          "**Time plan:** divide the total time by the number of questions and note the pace per question; do not spend over a minute on one item. Check the current JAMB brochure for the exact numbers.",
          "**Comprehension first or last?** Read the passage once for the main idea, then answer questions in order, returning to the passage for evidence.",
          "**Lexis questions:** put each option into the sentence and read it aloud in your head; the best choice sounds natural and keeps the meaning.",
          "**Oral English:** say the word aloud softly, mark the stressed syllable and compare with the options; remember that stress changes meaning in pairs such as //record// (noun) and //record// (verb).",
          "**Grammar questions:** check subject-verb agreement, tense and the logic of the sentence before choosing.",
          "**Practise on CBT software** or this app so that the screen and timer feel familiar on exam day.",
          "**Sleep and food:** a rested mind makes fewer careless errors."
        ] },
        { t: "h", x: "Mixed revision test" },
        { t: "p", x: "Each question below carries its explanation. Read the question, decide the answer and then check." },
        { t: "mcq", items: [
          { q: "Choose the word opposite in meaning to 'generous'.", o: ["stingy", "kind", "rich", "gentle"], a: 0, why: "Stingy means unwilling to give." },
          { q: "The word 'abundant' means", o: ["plentiful", "scarce", "small", "weak"], a: 0, why: "Abundant means more than enough." },
          { q: "Choose the correct sentence.", o: ["Neither of the answers is correct.", "Neither of the answers are correct.", "Neither of the answers were correct.", "Neither answers is correct."], a: 0, why: "Neither takes a singular verb." },
          { q: "The sentence 'He said he would come tomorrow' in direct speech is", o: ["'I will come tomorrow,' he said.", "'I would come yesterday,' he said.", "'He will come,' he said.", "'I came tomorrow,' he said."], a: 0, why: "Would changes back to will in direct speech." },
          { q: "Which word has the stress on the second syllable?", o: ["reCEIVE", "TAble", "HAPpy", "WINdow"], a: 0, why: "Receive is stressed on -ceive." },
          { q: "Choose the word that rhymes with 'seize'.", o: ["please", "price", "size", "case"], a: 0, why: "Both end with the sound /iːz/." },
          { q: "'She is the best of the two students.' The correction is", o: ["better of the two", "most better", "more good", "the goodest"], a: 0, why: "Use the comparative for two things." },
          { q: "'He was too tired to continue.' The word 'too' shows", o: ["excess", "addition", "comparison", "contrast"], a: 0, why: "Too means more than what is needed." },
          { q: "Choose the correct tag: 'You have finished, ______?'", o: ["haven't you", "don't you", "aren't you", "didn't you"], a: 0, why: "The tag repeats the auxiliary have." },
          { q: "An idiom meaning 'to be very happy' is", o: ["on cloud nine", "under the weather", "in hot water", "down in the dumps"], a: 0, why: "On cloud nine means extremely happy." },
          { q: "The phrasal verb 'put off' means", o: ["postpone", "dress", "extinguish", "arrange"], a: 0, why: "Put off means to delay." },
          { q: "Choose the correct preposition: 'She is allergic ____ dust.'", o: ["to", "with", "of", "for"], a: 0, why: "The collocation is allergic to." }
        ] },
        { t: "ex", q: "Read: 'The farmer sold his crops at a high price because there was a shortage.' What is the main reason for the high price?", steps: ["The word because introduces the reason.", "The reason is the shortage."], a: "A shortage of crops" },
        { t: "ex", q: "Choose the best summary of: 'Reading builds vocabulary, improves writing and sharpens thinking.'", steps: ["Find the common thread: three benefits of reading."], a: "Reading has several benefits for the mind and language skills" },
        { t: "trap", x: "Do not leave answers blank; guessing after eliminating two options gives a good chance. Do not change an answer without a clear reason: first instincts based on rules are usually right. And never choose an option because it sounds difficult: JAMB usually tests simple rules and clear meaning." },
        { t: "jamb", x: "Expect a mix of lexis (synonym, antonym, idioms), structure (concord, tenses, reported speech, passive), oral English (stress, rhymes, vowels) and comprehension (main idea, inference, tone)." },
        { t: "recap", items: ["Read, eliminate, choose, flag, return.", "Put options into the sentence to test them.", "Answer every question.", "Revise the topic of every question you miss."] }
      ]
    }
  ]
};
