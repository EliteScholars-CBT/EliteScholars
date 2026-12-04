export default {
  id: "english",
  subject: "English",
  title: "Use of English",
  color: "#0369A1",
  tint: "#E0F2FE",
  tagline: "Every UTME candidate writes this paper: master comprehension, vocabulary, grammar, sounds and punctuation with exam-ready rules and worked examples.",
  chapters: [
    {
      id: "concord-tenses",
      title: "Grammar: Concord, Tenses and Reported Speech",
      goal: "After this chapter you can make verbs agree with their subjects, choose the correct tense and convert direct speech to reported speech.",
      blocks: [
        { t: "p", x: "Lexis and structure questions test whether a sentence is grammatically correct. Most errors come from a small group of rules: subject-verb agreement (concord), tense choice, pronoun case and reported speech. Learn the rules below and you can fix nearly any sentence." },
        { t: "h", x: "Concord: subject and verb agreement" },
        { t: "kp", title: "Key points: concord", items: [
          "A singular subject takes a singular verb; a plural subject takes a plural verb: //The boy runs. The boys run.//",
          "Ignore words between the subject and the verb: //The box of oranges is heavy.// (subject: box)",
          "Subjects joined by **and** are plural: //Ade and Bisi are here.// Exception: one idea or one person, //Bread and butter is my breakfast.//",
          "Subjects joined by **or, nor, either...or, neither...nor** make the verb agree with the nearer subject: //Neither the teacher nor the students were late.//",
          "**Each, every, either, neither, everyone, somebody, nobody** are singular: //Everyone has arrived.//",
          "Collective nouns (team, class, committee) take a singular verb when seen as one unit and a plural verb when the members act separately.",
          "**Information, furniture, advice, news, equipment, luggage** are uncountable and singular: //The news is good.//",
          "**A number of** takes a plural verb; **the number of** takes a singular verb."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concord check: find the real subject, ignore words in between, and match the verb"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><text x="40" y="52" font-family="Georgia, serif" font-size="20" fill="#2b2118">The <tspan font-weight="bold" fill="#0369A1">list</tspan> of students <tspan font-weight="bold" fill="#E4572E">is</tspan> on the notice board.</text><rect x="75" y="62" width="42" height="6" fill="#0369A1"/><rect x="305" y="62" width="30" height="6" fill="#E4572E"/><path d="M96 72 C96 110 320 110 320 72" fill="none" stroke="#2FA36B" stroke-width="3"/><text x="208" y="128" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#2FA36B">subject and verb agree: list ... is</text><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="40" y="160" width="170" height="90" rx="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="125" y="188" font-size="14" font-weight="bold" fill="#0369A1">Step 1</text><text x="125" y="212" font-size="13" fill="#2b2118">Find the real subject</text><text x="125" y="232" font-size="13" fill="#2b2118">(who or what?)</text><rect x="235" y="160" width="170" height="90" rx="12" fill="#FDF0D5" stroke="#F2A93B" stroke-width="2"/><text x="320" y="188" font-size="14" font-weight="bold" fill="#8a5a00">Step 2</text><text x="320" y="212" font-size="13" fill="#2b2118">Cross out phrases</text><text x="320" y="232" font-size="13" fill="#2b2118">between subject and verb</text><rect x="430" y="160" width="170" height="90" rx="12" fill="#DDF3E8" stroke="#2FA36B" stroke-width="2"/><text x="515" y="188" font-size="14" font-weight="bold" fill="#1d7a4e">Step 3</text><text x="515" y="212" font-size="13" fill="#2b2118">Singular subject:</text><text x="515" y="232" font-size="13" fill="#2b2118">singular verb</text></g></svg>`, cap: "The words of students sit between the subject and the verb but do not change it." },
        { t: "ex", q: "Choose the correct form: \"The quality of the bags (A) were (B) was (C) are (D) have been\" poor.", steps: ["The real subject is quality (singular); of the bags is a phrase in between.", "A singular subject needs a singular verb."], a: "(B) was" },
        { t: "ex", q: "Correct: \"Neither the principal nor the teachers was present.\"", steps: ["With neither...nor the verb agrees with the nearer subject.", "The nearer subject is teachers (plural)."], a: "Neither the principal nor the teachers were present." },
        { t: "h", x: "Tenses" },
        { t: "table", head: ["Tense", "Form", "Use", "Example"], rows: [
          ["Simple present", "verb (s)", "Habits and facts", "She walks to school."],
          ["Present continuous", "am/is/are + verb-ing", "Happening now or planned future", "She is reading."],
          ["Present perfect", "has/have + past participle", "Past action with present result", "I have finished my work."],
          ["Simple past", "verb-ed / irregular", "Finished action at a definite time", "He arrived yesterday."],
          ["Past continuous", "was/were + verb-ing", "Action in progress in the past", "They were eating when I called."],
          ["Past perfect", "had + past participle", "Earlier of two past actions", "She had left before I came."],
          ["Simple future", "will + verb", "Future action or decision", "I will call you."]
        ], cap: "Main tenses" },
        { t: "fig", svg: `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline showing past perfect before simple past, then present perfect, now, and future"><rect x="14" y="10" width="612" height="200" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="40" y1="110" x2="600" y2="110" stroke="#2b2118" stroke-width="3"/><polygon points="612,110 596,102 596,118" fill="#2b2118"/><g fill="#0369A1"><circle cx="110" cy="110" r="9"/><circle cx="250" cy="110" r="9"/></g><circle cx="400" cy="110" r="11" fill="#E4572E"/><circle cx="540" cy="110" r="9" fill="#2FA36B"/><g font-family="Arial, Helvetica, sans-serif" font-size="13" text-anchor="middle" fill="#2b2118"><text x="110" y="82" font-weight="bold">Past perfect</text><text x="110" y="144">had left</text><text x="250" y="82" font-weight="bold">Simple past</text><text x="250" y="144">arrived</text><text x="400" y="82" font-weight="bold">NOW</text><text x="400" y="144">present perfect: has finished</text><text x="540" y="82" font-weight="bold">Future</text><text x="540" y="144">will come</text></g><text x="320" y="190" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">Past perfect is the earlier past: "She had left before I arrived."</text></svg>`, cap: "Past perfect is the earlier of two past events; present perfect links the past to now." },
        { t: "kp", title: "Key points: tense traps", items: [
          "Use **since** with a point in time (since 2020) and **for** with a length of time (for six years): //I have lived here since 2018.//",
          "Do not use the simple past with **already, just, yet, ever** where the present perfect is needed.",
          "After **if** with a present time idea, use the simple present, not will: //If it rains, we will stay.//",
          "Second conditional (unreal present): //If I were rich, I would travel.// Use **were** for all persons.",
          "Third conditional (unreal past): //If he had studied, he would have passed.//",
          "Sequence of tenses: after a past reporting verb, the following clause usually moves one step back in time."
        ] },
        { t: "h", x: "Direct and reported speech" },
        { t: "table", head: ["Direct speech", "Reported speech"], rows: [
          ["simple present (\"I am tired\")", "simple past (He said that he was tired.)"],
          ["present continuous (\"I am reading\")", "past continuous (He said he was reading.)"],
          ["simple past (\"I left\")", "past perfect (He said he had left.)"],
          ["will (\"I will go\")", "would (He said he would go.)"],
          ["can (\"I can swim\")", "could (He said he could swim.)"],
          ["now, today, here, this", "then, that day, there, that"],
          ["tomorrow, yesterday", "the next day, the day before"]
        ], cap: "Direct to reported speech" },
        { t: "ex", q: "Report: Amaka said, \"I will visit my aunt tomorrow.\"", steps: ["Will becomes would; I becomes she; tomorrow becomes the next day.", "My becomes her, because the speaker is now being reported."], a: "Amaka said that she would visit her aunt the next day." },
        { t: "ex", q: "Report: The teacher asked, \"Have you finished the exercise?\"", steps: ["Yes/no question: use if or whether, with normal word order.", "Present perfect moves back to past perfect."], a: "The teacher asked if/whether we had finished the exercise." },
        { t: "trap", x: "Do not use a question mark or inverted word order in reported questions. \"He asked where was I going\" is wrong; \"He asked where I was going\" is right." },
        { t: "jamb", x: "Expect many items such as: choose the option that best completes the sentence, identify the sentence with the correct concord, convert direct to reported speech, or pick the correct tense after a time word." },
        { t: "recap", items: ["Find the real subject first; ignore words in between.", "Neither...nor and either...or agree with the nearer subject.", "Past perfect marks the earlier past action.", "Reported speech moves tenses back and changes time words."] },
        { t: "mcq", items: [
          { q: "Choose the correct sentence.", o: ["The news are good.", "The news is good.", "The news were good.", "The news have been good."], a: 1, why: "News is uncountable and takes a singular verb." },
          { q: "She has lived in Lagos ______ 2015.", o: ["for", "since", "from", "during"], a: 1, why: "Since is used with a point in time." },
          { q: "If I ______ you, I would apologise.", o: ["am", "was", "were", "be"], a: 2, why: "The second conditional uses were for all persons." },
          { q: "He said, \"I am leaving now.\" In reported speech: He said that he ______ then.", o: ["is leaving", "was leaving", "will leave", "had left"], a: 1, why: "Present continuous becomes past continuous; now becomes then." }
        ] }
      ]
    },
    {
      id: "oral-english",
      title: "Oral English: Vowels, Consonants and Stress",
      goal: "After this chapter you can match words by vowel sound, tell voiced from voiceless consonants, find word stress and identify emphatic stress.",
      blocks: [
        { t: "p", x: "Oral English questions test the sounds of English, not spelling. You choose the word with the same vowel sound, the same consonant sound or the same stress pattern. Always say the words in your head and listen for the sound." },
        { t: "p", x: "JAMB uses phonetic symbols in some questions, so learn the key sounds below. Say each key word aloud and listen for the sound it shares with other words." },
        { t: "h", x: "Vowel sounds" },
        { t: "table", head: ["Symbol", "Key word", "Other words", "Type"], rows: [
          ["/iː/", "seat", "meet, field, key, people", "long"],
          ["/ɪ/", "sit", "bit, busy, women, myth", "short"],
          ["/e/", "bed", "head, said, friend, any", "short"],
          ["/æ/", "cat", "back, man, plait", "short"],
          ["/ɑː/", "car", "calm, heart, laugh (British)", "long"],
          ["/ɒ/", "pot", "watch, cough, want", "short"],
          ["/ɔː/", "port", "walk, four, saw, caught", "long"],
          ["/ʊ/", "put", "book, could, wolf", "short"],
          ["/uː/", "boot", "fruit, blue, shoe, group", "long"],
          ["/ʌ/", "cut", "love, blood, son, enough", "short"],
          ["/ɜː/", "bird", "word, learn, turn, earth", "long"],
          ["/ə/", "about", "teacher, banana, the", "weak (schwa)"]
        ], cap: "Pure vowels (monophthongs)" },
        { t: "table", head: ["Symbol", "Key word", "Other words"], rows: [
          ["/eɪ/", "day", "rain, eight, break, they"],
          ["/aɪ/", "buy", "high, eye, die, fly"],
          ["/ɔɪ/", "boy", "coin, toy, voice"],
          ["/aʊ/", "now", "house, cow, doubt"],
          ["/əʊ/", "go", "boat, toe, snow, though"],
          ["/ɪə/", "here", "beer, idea, pier"],
          ["/eə/", "hair", "care, bear, there, air"],
          ["/ʊə/", "tour", "poor, sure, pure"]
        ], cap: "Diphthongs (gliding vowels)" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Same sound, different spelling: the long ee sound in seat, meet, field and key"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><circle cx="320" cy="100" r="44" fill="#0369A1"/><text x="320" y="108" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="bold" fill="#fff">/iː/</text><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="40" y="170" width="110" height="50" rx="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="95" y="203" font-size="18" font-weight="bold" fill="#2b2118">s<tspan fill="#E4572E">ea</tspan>t</text><rect x="170" y="170" width="110" height="50" rx="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="225" y="203" font-size="18" font-weight="bold" fill="#2b2118">m<tspan fill="#E4572E">ee</tspan>t</text><rect x="300" y="170" width="110" height="50" rx="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="355" y="203" font-size="18" font-weight="bold" fill="#2b2118">f<tspan fill="#E4572E">ie</tspan>ld</text><rect x="430" y="170" width="110" height="50" rx="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="485" y="203" font-size="18" font-weight="bold" fill="#2b2118">k<tspan fill="#E4572E">ey</tspan></text></g><g stroke="#0369A1" stroke-width="2"><line x1="290" y1="135" x2="130" y2="170"/><line x1="305" y1="142" x2="225" y2="170"/><line x1="335" y1="142" x2="355" y2="170"/><line x1="350" y1="135" x2="470" y2="170"/></g><text x="320" y="40" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">Different spellings, one sound</text></svg>`, cap: "Oral English questions test the sound, not the spelling: ea, ee, ie and ey can all give /iː/." },
        { t: "ex", q: "Choose the word that has the same vowel sound as the letters \"ea\" in \"seat\": (A) bread (B) key (C) great (D) head", steps: ["Seat has the long /iː/ sound.", "Key has /iː/; bread and head have /e/ and great has /eɪ/."], a: "(B) key" },
        { t: "ex", q: "Which word has the same vowel sound as the letters \"or\" in \"word\"? (A) port (B) bird (C) bore (D) cord", steps: ["Word has /ɜː/.", "Bird has /ɜː/; the others have /ɔː/."], a: "(B) bird" },
        { t: "h", x: "Consonant sounds" },
        { t: "kp", title: "Key points: consonants", items: [
          "**Voiced** sounds make the throat vibrate (b, d, g, v, z, m, n, l, r); **voiceless** sounds do not (p, t, k, f, s).",
          "Pairs: /p/ and /b/, /t/ and /d/, /k/ and /g/, /f/ and /v/, /s/ and /z/, /θ/ (think) and /ð/ (this), /ʃ/ (ship) and /ʒ/ (measure), /tʃ/ (church) and /dʒ/ (judge).",
          "Silent letters: **k** in knife, **w** in wrist, **b** in debt and comb, **g** in gnome, **h** in hour, **l** in half and walk, **p** in psychology.",
          "The -ed ending is /t/ after voiceless sounds (walked), /d/ after voiced sounds (played) and /ɪd/ after t or d (wanted).",
          "The -s ending is /s/ after voiceless sounds (books), /z/ after voiced sounds (dogs) and /ɪz/ after s, z, sh, ch, j (buses)."
        ] },
        { t: "ex", q: "Which word has a different final sound from the others? (A) cats (B) books (C) dogs (D) maps", steps: ["Cats, books and maps end in the voiceless /s/.", "Dogs ends in the voiced /z/."], a: "(C) dogs" },
        { t: "h", x: "Stress and rhythm" },
        { t: "kp", title: "Key points: word stress", items: [
          "Stress is the extra force on one syllable of a word. It is shown in capitals in many exam questions: //eCOnomy//.",
          "Two-syllable nouns and adjectives are usually stressed on the first syllable (TAble, HAPpy); two-syllable verbs on the second (beGIN, reLAX).",
          "Some words change stress with their part of speech: a REcord (noun) but to reCORD (verb); a PREsent but to preSENT.",
          "Words ending in -tion, -sion, -ic, -ical, -ity are stressed on the syllable before the ending: eduCAtion, ecoNOMic, abILity.",
          "**Emphatic stress** is extra stress on a word to bring out a contrast or a special meaning, e.g. //Did you SEE him? (not just hear him)//"
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stress patterns of the words record as a noun and as a verb, and education"><rect x="14" y="10" width="612" height="220" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="130" y="40" font-size="14" font-weight="bold" fill="#0369A1">REcord (noun)</text><circle cx="100" cy="90" r="22" fill="#0369A1"/><circle cx="160" cy="95" r="12" fill="#BAE6FD"/><text x="100" y="95" font-size="12" fill="#fff" font-weight="bold">RE</text><text x="160" y="99" font-size="11" fill="#2b2118">cord</text><text x="330" y="40" font-size="14" font-weight="bold" fill="#E4572E">reCORD (verb)</text><circle cx="290" cy="95" r="12" fill="#FECACA"/><circle cx="350" cy="90" r="22" fill="#E4572E"/><text x="290" y="99" font-size="11" fill="#2b2118">re</text><text x="350" y="95" font-size="12" fill="#fff" font-weight="bold">CORD</text><text x="530" y="40" font-size="14" font-weight="bold" fill="#065F46">eduCAtion</text><circle cx="480" cy="95" r="10" fill="#BBF7D0"/><circle cx="520" cy="95" r="10" fill="#BBF7D0"/><circle cx="560" cy="88" r="22" fill="#065F46"/><circle cx="600" cy="95" r="10" fill="#BBF7D0"/></g><text x="320" y="170" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">Big dark circle = stressed syllable. Say the word and listen for the strongest beat.</text><text x="320" y="200" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#8a7a66">Words ending in -tion: stress falls on the syllable just before it.</text></svg>`, cap: "The same spelling can carry different stress when the part of speech changes." },
        { t: "ex", q: "Which syllable is stressed in \"photographer\" and in \"photograph\"?", steps: ["photograph: PHO-to-graph (first syllable).", "photographer: pho-TO-gra-pher (second syllable)."], a: "PHOtograph; phoTOgrapher" },
        { t: "ex", q: "In the sentence \"My BROTHER bought the car, not my sister\", what does the emphatic stress on BROTHER show?", steps: ["Stress on a word highlights it against an alternative.", "The alternative is sister."], a: "It was my brother (not my sister) who bought the car." },
        { t: "h", x: "Rhymes" },
        { t: "p", x: "Words rhyme when their last stressed vowel and everything after it sound the same: //light// and //night//, //reign// and //plane//, //heir// and //care//. Rhyme depends on sound, not spelling, so //rough// does not rhyme with //cough// but does with //stuff//." },
        { t: "trap", x: "Do not choose by spelling. \"Cough\", \"though\", \"through\" and \"rough\" look alike but all sound different. Say each option aloud before you answer." },
        { t: "jamb", x: "Each paper has several oral-form items: words with the same vowel or consonant sound, rhymes, stress position and emphatic stress. They are quick marks if you know the key sounds." },
        { t: "recap", items: ["Match sounds, not spellings.", "Learn the 12 pure vowels and the diphthongs with key words.", "-ed and -s endings change sound by the sound before them.", "Stress shifts with part of speech: REcord, reCORD."] },
        { t: "mcq", items: [
          { q: "Which word has the same vowel sound as \"boot\"?", o: ["book", "fruit", "cut", "port"], a: 1, why: "Boot and fruit share /uː/; book has /ʊ/." },
          { q: "Which word rhymes with \"plane\"?", o: ["plan", "reign", "paint", "plant"], a: 1, why: "Plane and reign both end in /eɪn/." },
          { q: "The -ed ending in \"walked\" is pronounced", o: ["/t/", "/d/", "/ɪd/", "/z/"], a: 0, why: "After the voiceless /k/ the ending is /t/." },
          { q: "In the word \"education\", the main stress falls on the", o: ["first syllable", "second syllable", "third syllable", "last syllable"], a: 2, why: "The syllable before -tion takes the stress: edu-CA-tion." }
        ] }
      ]
    },
    {
      id: "idioms-sentences",
      title: "Idioms, Phrasal Verbs, Prepositions and Sentence Types",
      goal: "After this chapter you can interpret common idioms and phrasal verbs, choose correct prepositions and classify sentences by structure.",
      blocks: [
        { t: "p", x: "An idiom is a group of words whose meaning is different from the meaning of the separate words. A phrasal verb is a verb plus a small word (up, off, out, on) that creates a new meaning. These are regular guests in JAMB papers, and the answer almost always comes from understanding the whole expression." },
        { t: "table", head: ["Idiom", "Meaning"], rows: [
          ["break the ice", "make people feel relaxed at the start of a meeting"],
          ["spill the beans", "reveal a secret"],
          ["a blessing in disguise", "something that seems bad but turns out good"],
          ["beat about the bush", "avoid coming to the point"],
          ["bite the bullet", "accept something unpleasant bravely"],
          ["hit the nail on the head", "say exactly the right thing"],
          ["once in a blue moon", "very rarely"],
          ["let the cat out of the bag", "reveal a secret by mistake"],
          ["under the weather", "slightly ill"],
          ["cost an arm and a leg", "be very expensive"],
          ["a piece of cake", "something very easy"],
          ["burn the midnight oil", "work or study late into the night"],
          ["call it a day", "stop working for the day"],
          ["on cloud nine", "extremely happy"],
          ["throw in the towel", "give up"]
        ], cap: "Common idioms" },
        { t: "table", head: ["Phrasal verb", "Meaning", "Example"], rows: [
          ["put off", "postpone", "The match was put off because of rain."],
          ["put up with", "tolerate", "I cannot put up with the noise."],
          ["look after", "take care of", "She looks after her grandmother."],
          ["look into", "investigate", "The police will look into the case."],
          ["give up", "stop trying", "Never give up on your dreams."],
          ["turn down", "refuse", "He turned down the offer."],
          ["carry on", "continue", "Please carry on reading."],
          ["call off", "cancel", "The strike was called off."],
          ["break down", "stop working", "The car broke down."],
          ["come across", "find by chance", "I came across an old photo."],
          ["get over", "recover from", "She has got over the illness."],
          ["run out of", "have no more", "We ran out of water."]
        ], cap: "Phrasal verbs" },
        { t: "fig", svg: `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The verb look changes meaning with the small word: look after means care for, look into means investigate, look up to means admire"><rect x="14" y="10" width="612" height="200" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="40" y="80" width="110" height="60" rx="14" fill="#0369A1"/><text x="95" y="118" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="bold" fill="#fff">look</text><g stroke="#0369A1" stroke-width="3"><line x1="150" y1="100" x2="250" y2="50"/><line x1="150" y1="110" x2="250" y2="110"/><line x1="150" y1="122" x2="250" y2="172"/></g><g font-family="Arial, Helvetica, sans-serif"><rect x="250" y="28" width="350" height="42" rx="10" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/><text x="266" y="55" font-size="15" fill="#2b2118"><tspan font-weight="bold" fill="#0369A1">look after</tspan> = take care of</text><rect x="250" y="90" width="350" height="42" rx="10" fill="#FDF0D5" stroke="#F2A93B" stroke-width="2"/><text x="266" y="117" font-size="15" fill="#2b2118"><tspan font-weight="bold" fill="#8a5a00">look into</tspan> = investigate</text><rect x="250" y="152" width="350" height="42" rx="10" fill="#DDF3E8" stroke="#2FA36B" stroke-width="2"/><text x="266" y="179" font-size="15" fill="#2b2118"><tspan font-weight="bold" fill="#1d7a4e">look up to</tspan> = admire</text></g></svg>`, cap: "The small word changes the meaning of the verb, so learn phrasal verbs as whole units." },
        { t: "ex", q: "Choose the meaning of the underlined idiom: \"He let the cat out of the bag about the surprise party.\" (A) cancelled (B) revealed the secret (C) arrived late (D) refused", steps: ["The idiom means to reveal a secret by mistake.", "That fits a surprise party."], a: "(B) revealed the secret" },
        { t: "ex", q: "Which word best replaces \"called off\": \"The football match was called off\"? (A) postponed (B) cancelled (C) started (D) watched", steps: ["Called off means cancelled."], a: "(B) cancelled" },
        { t: "h", x: "Prepositions" },
        { t: "kp", title: "Key points: preposition pairs", items: [
          "Adjective + preposition: **good at** maths, **afraid of** snakes, **interested in** music, **fond of** reading, **responsible for** the damage, **keen on** football.",
          "Verb + preposition: **depend on**, **belong to**, **agree with** a person but **agree to** a plan, **listen to**, **apologise for**, **complain about**.",
          "**In** is used with months, years, and large places (in May, in Lagos); **on** with days and dates (on Monday); **at** with clock times and small places (at 5 pm, at the gate).",
          "**Between** is for two things; **among** is for three or more.",
          "**Different from** (not different than) and **prefer A to B**.",
          "**Since** and **for** with perfect tenses; **during** and **throughout** for time spans."
        ] },
        { t: "ex", q: "Choose the correct preposition: \"The principal congratulated the team ______ their victory.\"", steps: ["Congratulate someone on something."], a: "on" },
        { t: "h", x: "Sentence types" },
        { t: "table", head: ["Type", "Structure", "Example"], rows: [
          ["Simple", "One main clause", "The bell rang."],
          ["Compound", "Two main clauses joined by and, but, or, so", "The bell rang, and the pupils ran out."],
          ["Complex", "Main clause + subordinate clause", "When the bell rang, the pupils ran out."],
          ["Compound-complex", "Two main clauses + a subordinate clause", "When the bell rang, the pupils ran out and the teachers followed."]
        ], cap: "Four sentence structures" },
        { t: "kp", title: "Key points: clauses and phrases", items: [
          "A **clause** has a subject and a verb; a **phrase** does not.",
          "A **main (independent) clause** makes sense alone; a **subordinate (dependent)** clause does not.",
          "Noun clauses act like nouns (//I know that he is late//), adjectival clauses describe nouns (//the man who called//), adverbial clauses say when, where, why or how (//because it rained//).",
          "Relative pronouns: **who** for people, **which** for things, **that** for either, **whose** for possession.",
          "A comma splice (joining two main clauses with only a comma) is wrong; use a full stop, a semicolon or a conjunction."
        ] },
        { t: "ex", q: "Identify the subordinate clause: \"Although it was raining, the match went on.\"", steps: ["The words Although it was raining cannot stand alone.", "It tells the condition of the match."], a: "\"Although it was raining\" (adverbial clause of concession)" },
        { t: "trap", x: "Do not translate an idiom word for word. \"It is raining cats and dogs\" is not about animals; it means it is raining heavily. In an exam, if the literal meaning is odd, the question wants the idiomatic meaning." },
        { t: "jamb", x: "Expect idiom and phrasal verb items with four meanings to choose from, preposition fill-in-the-gap items, and sentence questions that ask you to identify clause or sentence type." },
        { t: "recap", items: ["Idioms and phrasal verbs mean something different from their separate words.", "Learn adjective, verb and preposition pairs as units.", "In = months, years; on = days; at = times.", "Simple, compound, complex and compound-complex sentences differ by clause count."] },
        { t: "mcq", items: [
          { q: "\"She was over the moon about her result\" means she was", o: ["angry", "extremely happy", "tired", "confused"], a: 1, why: "Over the moon means delighted." },
          { q: "Choose the correct word: \"He is afraid ______ the dark.\"", o: ["from", "of", "with", "at"], a: 1, why: "Afraid of is the correct pair." },
          { q: "The football match was ______ because of the rain.", o: ["put off", "put on", "put in", "put up"], a: 0, why: "Put off means postponed." },
          { q: "\"Because it was late, we went home.\" The sentence is", o: ["simple", "compound", "complex", "a fragment"], a: 2, why: "It has a main clause and a subordinate clause." }
        ] }
      ]
    }
  ]
};
