export default {
  id: "literature",
  subject: "Literature in English",
  title: "Literature in English",
  color: "#831843",
  tint: "#FCE7F3",
  tagline: "JAMB UTME Literature in English in key points: prose analysis, African and Nigerian writers, unseen passages and exam technique.",
  chapters: [
    {
      id: "prose-elements",
      title: "Elements of Prose: Plot, Character, Setting, Theme and Point of View",
      goal: "After this chapter you can analyse a novel or short story by its plot, characters, setting, theme, point of view and style.",
      blocks: [
        { t: "p", x: "Prose is writing in ordinary language, not verse. Every prose question asks about one of six elements. Learn them as a checklist you can apply to any text, including your set texts." },
        { t: "table", head: ["Element", "What it means", "Questions to ask"], rows: [
          ["Plot", "The sequence of events in the story", "What happens, and how are the events linked by cause and effect?"],
          ["Character", "The people in the story", "Who is the protagonist? What motivates each person? Does anyone change?"],
          ["Setting", "Time and place of the action", "Where and when? How does it affect mood and action?"],
          ["Theme", "The central idea or message", "What is the author saying about life, power, love, tradition or change?"],
          ["Point of view", "Who tells the story", "First person, third person limited or omniscient?"],
          ["Style", "How the author uses language", "Diction, imagery, tone, dialogue, proverbs"]
        ], cap: "The six elements of prose" },
        { t: "h", x: "Plot" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plot diagram: exposition, rising action, climax, falling action and resolution drawn as a rising and falling line"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><polyline points="50,210 150,190 250,140 340,60 430,130 520,190 590,205" fill="none" stroke="#831843" stroke-width="5"/><g fill="#831843"><circle cx="50" cy="210" r="7"/><circle cx="150" cy="190" r="7"/><circle cx="250" cy="140" r="7"/><circle cx="340" cy="60" r="9"/><circle cx="430" cy="130" r="7"/><circle cx="520" cy="190" r="7"/><circle cx="590" cy="205" r="7"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2b2118"><text x="100" y="240">Exposition</text><text x="250" y="170">Rising action</text><text x="340" y="42" fill="#831843">Climax</text><text x="470" y="170">Falling action</text><text x="580" y="235">Resolution</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#8a7a66" text-anchor="middle"><text x="100" y="256">characters and setting</text><text x="250" y="186">conflict builds</text><text x="340" y="78">turning point</text><text x="470" y="186">consequences</text><text x="580" y="251">outcome</text></g></svg>`, cap: "A typical plot rises through conflict to a climax, then falls to a resolution." },
        { t: "kp", title: "Key points: plot and structure", items: [
          "**Exposition** introduces characters and setting; **rising action** builds the conflict; the **climax** is the turning point; **falling action** shows the results; **resolution** (denouement) ends the story.",
          "**Conflict** may be internal (a character against himself), external (against another person, society or nature).",
          "A **flashback** goes back in time; **foreshadowing** hints at later events; **suspense** keeps the reader curious.",
          "A **linear** plot follows time in order; a **non-linear** plot jumps back and forth.",
          "A **sub-plot** is a secondary story that supports or contrasts with the main plot."
        ] },
        { t: "h", x: "Character, setting, theme and point of view" },
        { t: "kp", title: "Key points: character", items: [
          "The **protagonist** is the main character; the **antagonist** opposes him or her.",
          "A **round** character is complex and can change; a **flat** character has one trait and does not change.",
          "A **dynamic** character changes during the story; a **static** one stays the same.",
          "A **foil** contrasts with another character and highlights that character's traits.",
          "Authors reveal character by description, speech, action, other characters' comments and the narrator's explanation."
        ] },
        { t: "kp", title: "Key points: setting, theme, point of view", items: [
          "Setting includes time, place, social background and atmosphere; it can create mood or even act like a character.",
          "Theme is an idea about life that runs through the work (e.g. the clash of cultures, corruption, ambition, the position of women).",
          "**First-person** narration uses 'I' and shows only one mind; **third-person omniscient** knows all characters' thoughts; **third-person limited** follows one character.",
          "An **unreliable narrator** cannot be fully trusted.",
          "**Tone** is the author's attitude (ironic, sad, humorous); **mood** is the feeling created in the reader."
        ] },
        { t: "ex", q: "Name the turning point of a story and explain its importance.", steps: ["It is the climax, where the conflict reaches its highest point.", "After it, the outcome becomes clear and the action begins to resolve."], a: "The climax; the point after which events move toward the outcome" },
        { t: "ex", q: "A character who is simple, has one trait and never changes is called what?", steps: ["Complex and changing characters are round and dynamic.", "Simple and unchanging ones are flat and static."], a: "A flat (static) character" },
        { t: "trap", x: "Do not confuse the plot with a summary or with the theme. The plot is what happens; the theme is the idea behind it. Also, the narrator is not always the author: a first-person narrator is a created voice. Write 'the narrator' unless you are sure." },
        { t: "jamb", x: "Expect questions on a character's role, the setting's effect, the theme of a set book, the point of view, and the difference between plot and theme. Always support your answer with a reference from the text." },
        { t: "recap", items: ["Plot: exposition, rising action, climax, falling action, resolution.", "Round characters change; flat characters do not.", "Setting is time, place and atmosphere.", "Point of view: first person or third person."] },
        { t: "mcq", items: [
          { q: "The highest point of conflict in a story is the", o: ["exposition", "climax", "resolution", "setting"], a: 1, why: "The climax is the turning point." },
          { q: "A narrator who says 'I' is using the", o: ["first-person point of view", "third-person point of view", "omniscient view", "dramatic view"], a: 0, why: "The 'I' voice marks first-person narration." },
          { q: "A character used to contrast with another is a", o: ["protagonist", "foil", "chorus", "narrator"], a: 1, why: "A foil highlights another character through contrast." },
          { q: "A hint about events to come is", o: ["flashback", "foreshadowing", "irony", "satire"], a: 1, why: "Foreshadowing prepares the reader for later events." }
        ] }
      ]
    },
    {
      id: "african-nigerian-literature",
      title: "African and Nigerian Literature: Writers, Works and Movements",
      goal: "After this chapter you can name the major African and Nigerian writers, match them with their main works and describe the themes of African literature.",
      blocks: [
        { t: "p", x: "African literature is a core part of the syllabus. The questions often ask who wrote which book, in which genre, and what theme it carries. Learn the table below, then link each writer to a theme. Check your official JAMB syllabus and set-text list for the current year: the prescribed books change, so confirm them from JAMB itself." },
        { t: "table", head: ["Writer", "Genre", "Major works", "Notes"], rows: [
          ["Chinua Achebe", "Novel", "Things Fall Apart (1958), No Longer at Ease, Arrow of God, A Man of the People", "Father of the modern African novel; Igbo society and colonial change"],
          ["Wole Soyinka", "Drama, poetry", "The Lion and the Jewel, Death and the King's Horseman, The Trials of Brother Jero", "First African Nobel Prize in Literature (1986)"],
          ["J. P. Clark-Bekederemo", "Drama, poetry", "The Raft, Song of a Goat, Ozidi", "Ijaw writer; blends myth and modern issues"],
          ["Christopher Okigbo", "Poetry", "Labyrinths, Heavensgate", "Modernist Nigerian poet who died in the civil war"],
          ["Ola Rotimi", "Drama", "The Gods Are Not to Blame, Our Husband Has Gone Mad Again", "Adapts Greek tragedy to Yoruba setting"],
          ["Flora Nwapa", "Novel", "Efuru (1966)", "First Nigerian woman to publish a novel in English"],
          ["Buchi Emecheta", "Novel", "The Joys of Motherhood, The Bride Price", "Writes on the position of women"],
          ["Chimamanda Ngozi Adichie", "Novel", "Purple Hibiscus, Half of a Yellow Sun, Americanah", "Modern voice on war, family and identity"],
          ["Amos Tutuola", "Novel", "The Palm-Wine Drinkard (1952)", "Draws on Yoruba folktales"],
          ["Cyprian Ekwensi", "Novel", "People of the City, Jagua Nana", "Urban life in Lagos"],
          ["Ngugi wa Thiong'o", "Novel, drama", "A Grain of Wheat, Weep Not, Child", "Kenyan writer on colonial and post-colonial struggle"],
          ["Ama Ata Aidoo", "Drama, novel", "The Dilemma of a Ghost, Anowa", "Ghanaian writer, women and tradition"]
        ], cap: "Major African and Nigerian writers" },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of themes in African literature: culture conflict, colonialism, corruption, gender, tradition and modernity"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><circle cx="320" cy="135" r="55" fill="#831843"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="320" y="130" font-size="15" font-weight="bold" fill="#fff">Themes in</text><text x="320" y="150" font-size="15" font-weight="bold" fill="#fff">African literature</text></g><g stroke="#831843" stroke-width="2"><line x1="270" y1="110" x2="170" y2="70"/><line x1="270" y1="160" x2="170" y2="200"/><line x1="320" y1="80" x2="320" y2="50"/><line x1="320" y1="190" x2="320" y2="220"/><line x1="370" y1="110" x2="470" y2="70"/><line x1="370" y1="160" x2="470" y2="200"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2b2118"><rect x="90" y="48" width="160" height="34" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="170" y="70">Colonialism</text><rect x="90" y="188" width="160" height="34" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="170" y="210">Culture conflict</text><rect x="240" y="14" width="160" height="34" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="320" y="36">Tradition and change</text><rect x="240" y="222" width="160" height="34" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="320" y="244">Gender and family</text><rect x="390" y="48" width="160" height="34" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="470" y="70">Corruption, power</text><rect x="390" y="188" width="160" height="34" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="470" y="210">Identity, migration</text></g></svg>`, cap: "Common themes across African literature." },
        { t: "kp", title: "Key points: themes and movements", items: [
          "African literature often deals with **colonialism**, the clash between African tradition and western culture, corruption, the position of women, and identity.",
          "**Negritude** (Senghor, Cesaire, Diop) celebrated black culture and identity; Achebe and Soyinka questioned it for stressing racial pride over actual experience.",
          "**Oral literature** includes folktales, proverbs, myths, praise poetry (oriki), songs and riddles; it shapes written African literature.",
          "Proverbs in Achebe's novels are 'the palm-oil with which words are eaten': they carry wisdom and show Igbo values.",
          "The **Onitsha market literature** was cheap pamphlets of popular writing in Nigeria in the 1950s and 1960s.",
          "Nigerian drama grew from traditional festival and masque performance into modern theatre in English."
        ] },
        { t: "h", x: "Poets and drama in Nigeria" },
        { t: "kp", title: "Key points: poetry and drama", items: [
          "Nigerian poets include Okigbo, Soyinka (Idanre and Other Poems), Clark, Niyi Osundare (The Eye of the Earth) and Odia Ofeimun.",
          "Soyinka's drama uses Yoruba myth and ritual; The Lion and the Jewel contrasts the traditional (Baroka) with the modern (Lakunle) in a village.",
          "Rotimi's The Gods Are Not to Blame retells Oedipus: it shows that fate and human choices combine.",
          "Femi Osofisan and Tess Onwueme write plays with strong social and political criticism.",
          "A **tragedy** ends in the downfall of a hero; a **comedy** ends happily; a **tragicomedy** mixes both."
        ] },
        { t: "ex", q: "Name the author of Things Fall Apart and state its main theme.", steps: ["The author is Chinua Achebe.", "It shows the effect of colonialism and missionary Christianity on Igbo society."], a: "Chinua Achebe; the clash of tradition and colonial change" },
        { t: "ex", q: "Who was the first African to win the Nobel Prize in Literature, and in which year?", steps: ["Wole Soyinka won the prize in 1986."], a: "Wole Soyinka, 1986" },
        { t: "trap", x: "Do not mix up genres: Things Fall Apart is a novel, The Lion and the Jewel is a play and Labyrinths is a collection of poems. Check each book's genre in the table before you answer." },
        { t: "jamb", x: "Expect matching of authors with works, the genre of a text, a theme in an African novel, oral literature, and the idea of the clash between the old and the new. Check the official JAMB syllabus for the prescribed texts in your exam year." },
        { t: "recap", items: ["Achebe: Things Fall Apart; Soyinka: The Lion and the Jewel; Clark: The Raft.", "African themes: colonialism, culture conflict, corruption, gender.", "Oral literature feeds written African literature.", "Check each text's genre before answering."] },
        { t: "mcq", items: [
          { q: "Who wrote The Lion and the Jewel?", o: ["Chinua Achebe", "Wole Soyinka", "J. P. Clark", "Ola Rotimi"], a: 1, why: "It is a play by Wole Soyinka." },
          { q: "Flora Nwapa is known for being the first Nigerian woman to publish", o: ["a play", "a poem", "a novel in English", "an essay"], a: 2, why: "Efuru appeared in 1966." },
          { q: "Okigbo's Labyrinths is a work of", o: ["drama", "poetry", "prose", "biography"], a: 1, why: "It is a collection of poems." },
          { q: "Oriki is a form of", o: ["praise poetry", "novel", "tragedy", "essay"], a: 0, why: "Oriki is Yoruba praise poetry." }
        ] }
      ]
    },
    {
      id: "unseen-passages-technique",
      title: "Literary Appreciation: Unseen Passages, Tone, Imagery and Exam Technique",
      goal: "After this chapter you can analyse an unseen prose or poetry passage, identify tone, mood and imagery, and answer literature questions with evidence.",
      blocks: [
        { t: "p", x: "Literary appreciation tests whether you can read a passage you have never seen and say what it means, how it is written and how it feels. A method beats guesswork: use the same steps every time." },
        { t: "steps", title: "Read an unseen passage", items: [
          "Read the passage twice: once for the story or idea, once for the language.",
          "Say in one sentence what the passage is about: this is the subject.",
          "Find the attitude of the writer: this is the tone (and the mood it creates in you).",
          "Underline the images, devices and word choices that create that tone.",
          "Answer each question using a short quotation as evidence, then explain its effect."
        ] },
        { t: "table", head: ["Device", "Meaning", "Example"], rows: [
          ["Simile", "Comparison using like or as", "Her smile was like the morning sun."],
          ["Metaphor", "Direct comparison without like or as", "Time is a thief."],
          ["Personification", "Giving human qualities to things", "The wind whispered through the trees."],
          ["Hyperbole", "Deliberate exaggeration", "I have told you a million times."],
          ["Irony", "Saying one thing and meaning another, or an outcome opposite to what is expected", "A fire station burns down."],
          ["Alliteration", "Repeated opening consonant sounds", "Peter picked a peck of pickled peppers."],
          ["Onomatopoeia", "Words that imitate sounds", "buzz, hiss, crash"],
          ["Oxymoron", "Two opposites joined", "bitter sweet, deafening silence"],
          ["Pun", "Play on words with double meaning", "A bicycle cannot stand alone: it is two tired."],
          ["Symbolism", "An object stands for an idea", "A dove for peace"]
        ], cap: "Common literary devices" },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tone words arranged from happy to sad and gentle to harsh for describing a passage"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="320" y1="30" x2="320" y2="230" stroke="#8a7a66" stroke-width="2"/><line x1="40" y1="130" x2="600" y2="130" stroke="#8a7a66" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2b2118"><text x="480" y="60" fill="#B45309">cheerful, joyful</text><text x="480" y="85" fill="#B45309">humorous, hopeful</text><text x="160" y="60" fill="#831843">solemn, nostalgic</text><text x="160" y="85" fill="#831843">reflective, tender</text><text x="480" y="180" fill="#7C3AED">angry, sarcastic</text><text x="480" y="205" fill="#7C3AED">mocking, defiant</text><text x="160" y="180" fill="#1D4ED8">sad, mournful</text><text x="160" y="205" fill="#1D4ED8">bitter, despairing</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#8a7a66"><text x="326" y="44">energetic</text><text x="326" y="224">low energy</text><text x="48" y="122">gentle</text><text x="552" y="122">harsh</text></g></svg>`, cap: "Choose a tone word that matches the feeling and the writer's attitude." },
        { t: "kp", title: "Key points: tone, mood and imagery", items: [
          "**Tone** is the writer's attitude to the subject; **mood** is the atmosphere or feeling in the reader.",
          "**Imagery** is language that appeals to the senses: visual, auditory, tactile, taste and smell.",
          "**Diction** is the choice of words; formal, informal, simple or poetic diction create different effects.",
          "**Irony** can be verbal (saying the opposite), situational (outcome opposite to expectation) or dramatic (the audience knows more than the character).",
          "**Satire** uses humour and irony to criticise human weaknesses or society.",
          "In poetry, notice rhyme, rhythm, stanza form and enjambment (a sentence running on past the line end) too."
        ] },
        { t: "h", x: "Answering questions well" },
        { t: "kp", title: "Key points: exam technique", items: [
          "Read the whole question and note how many marks it carries.",
          "Quote briefly and then explain: **Point, Evidence, Explain** gives full marks.",
          "For 'the effect of' questions, say what the device does for the meaning or feeling, not just what it is.",
          "Avoid retelling the story: JAMB rewards analysis, not summary.",
          "In the objective paper, eliminate options that are too extreme or that the passage does not support."
        ] },
        { t: "ex", q: "Identify the device: 'The wind sang a lullaby to the sleeping village.'", steps: ["The wind is given a human action (singing).", "That makes it personification (with a gentle, calm mood)."], a: "Personification" },
        { t: "ex", q: "'Business was slow, so the shopkeeper had plenty of time to count his many customers: none.' What device is used?", steps: ["The statement says 'many customers' then 'none', creating a contrast humorous in effect.", "It is irony."], a: "Irony (verbal/humorous)" },
        { t: "ex", q: "State the tone: 'The hall was silent. No song, no cheer, only the soft sobs of the widow as the coffin passed.'", steps: ["Words like silent, sobs and coffin carry grief.", "The tone is mournful and sorrowful."], a: "Mournful (sorrowful)" },
        { t: "trap", x: "Tone is not the same as mood. Tone belongs to the writer, mood to the reader. Also, do not call every comparison a metaphor: if 'like' or 'as' is used it is a simile." },
        { t: "jamb", x: "Expect unseen prose and poetry passages with questions on tone, mood, device, theme, the meaning of a phrase and the writer's attitude. Practise the five steps on at least two passages every week." },
        { t: "recap", items: ["Read twice, find the subject, tone, devices and evidence.", "Simile uses like or as; metaphor does not.", "Tone is the writer's attitude; mood is the reader's feeling.", "Point, evidence, explain."] },
        { t: "mcq", items: [
          { q: "'Her voice was a silver bell' is an example of", o: ["simile", "metaphor", "irony", "pun"], a: 1, why: "It is a direct comparison without like or as." },
          { q: "The atmosphere or feeling a passage creates in the reader is its", o: ["tone", "mood", "plot", "theme"], a: 1, why: "Mood is the feeling created in the reader." },
          { q: "'Deafening silence' is an example of", o: ["oxymoron", "alliteration", "simile", "onomatopoeia"], a: 0, why: "Two opposite ideas are joined." },
          { q: "A work that uses humour to criticise society is", o: ["an elegy", "a satire", "a ballad", "a tragedy"], a: 1, why: "Satire mocks human weakness to expose it." }
        ] }
      ]
    }
  ]
};
