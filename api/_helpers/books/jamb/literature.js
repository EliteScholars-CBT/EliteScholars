export default {
  id: "literature",
  subject: "Literature",
  title: "Literature in English",
  color: "#831843",
  tint: "#FCE7F3",
  tagline: "The tools every Literature question needs: genres, figures of speech, poetry, drama and prose elements, plus a method for studying your prescribed texts.",
  chapters: [
    {
      id: "genres-devices",
      title: "Genres and Literary Devices",
      goal: "After this chapter you can name the three genres of literature and identify the common figures of speech and sound devices.",
      blocks: [
        { t: "p", x: "Literature is imaginative writing that uses language creatively to express ideas, feelings and experiences. Whatever texts your syllabus names, the questions test the same skills: spotting devices, naming a writer's purpose and explaining how language creates effect. Learn the vocabulary of this chapter and you can answer questions on any text." },
        { t: "p", x: "The prescribed books for JAMB Literature in English are chosen by JAMB and can change from year to year, so check the current syllabus for the exact list. This book does not summarise them; the guide at the end of the book shows how to study any text." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Literature divides into three genres: prose, poetry and drama, with their sub-types"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="240" y="26" width="160" height="44" rx="12" fill="#831843"/><text x="320" y="55" font-size="17" font-weight="bold" fill="#fff">LITERATURE</text><path d="M320 70 V92 M110 92 H530 M110 92 V112 M320 92 V112 M530 92 V112" stroke="#831843" stroke-width="3" fill="none"/><rect x="30" y="112" width="160" height="44" rx="12" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="110" y="140" font-size="16" font-weight="bold" fill="#831843">PROSE</text><rect x="240" y="112" width="160" height="44" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="140" font-size="16" font-weight="bold" fill="#B45309">POETRY</text><rect x="450" y="112" width="160" height="44" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="530" y="140" font-size="16" font-weight="bold" fill="#1D4ED8">DRAMA</text><g font-size="13" fill="#2b2118"><text x="110" y="184">novel, short story,</text><text x="110" y="204">biography, essay</text><text x="320" y="184">lyric, ode, elegy,</text><text x="320" y="204">sonnet, ballad, epic</text><text x="530" y="184">tragedy, comedy,</text><text x="530" y="204">tragicomedy, farce</text></g><text x="320" y="248" font-size="13" fill="#8a7a66">Prose is ordinary language; poetry is arranged in lines; drama is written to be performed.</text></g></svg>`, cap: "The three genres and their main forms." },
        { t: "h", x: "Figures of speech" },
        { t: "table", head: ["Device", "Meaning", "Example"], rows: [
          ["Simile", "Comparison using like or as", "She sang like a bird."],
          ["Metaphor", "Direct comparison without like or as", "The classroom was a beehive."],
          ["Personification", "Giving human qualities to non-human things", "The wind whispered through the trees."],
          ["Hyperbole", "Deliberate exaggeration", "I have told you a million times."],
          ["Irony", "The opposite of what is said or expected", "A fire station that burns down."],
          ["Paradox", "A statement that seems to contradict itself but contains truth", "Less is more."],
          ["Oxymoron", "Two opposite words together", "Deafening silence, bitter sweet."],
          ["Pun", "Play on words with double meaning", "Time flies like an arrow; fruit flies like a banana."],
          ["Apostrophe", "Addressing an absent person or a thing", "O Death, where is thy sting?"],
          ["Euphemism", "A mild word for an unpleasant one", "He passed away (died)."],
          ["Litotes", "Understatement using the negative", "He is not a bad singer."],
          ["Metonymy", "Naming something by a closely related thing", "The crown (the king or queen)."],
          ["Synecdoche", "A part stands for the whole", "All hands on deck."],
          ["Antithesis", "Contrasting ideas in balanced phrases", "To err is human; to forgive, divine."]
        ], cap: "Figures of speech you must know" },
        { t: "h", x: "Sound devices" },
        { t: "table", head: ["Device", "Meaning", "Example"], rows: [
          ["Alliteration", "Repeated consonant sounds at the start of words", "Peter picked a peck of pickled peppers."],
          ["Assonance", "Repeated vowel sounds inside words", "The rain in Spain stays mainly in the plain."],
          ["Onomatopoeia", "A word that imitates the sound it names", "buzz, hiss, thud, crackle"],
          ["Rhyme", "Matching end sounds", "night / light"],
          ["Repetition", "Repeating words or phrases for emphasis", "Never, never, never give up."],
          ["Refrain", "A line repeated at intervals in a poem or song", "The chorus of a song"]
        ], cap: "Sound devices" },
        { t: "kp", title: "Key points: telling similar devices apart", items: [
          "Simile uses **like or as**; metaphor states that one thing **is** another.",
          "Irony says or shows the opposite of what is meant; sarcasm is irony used to hurt.",
          "A paradox contains hidden truth; an oxymoron is just two clashing words side by side.",
          "Hyperbole exaggerates; litotes understates.",
          "Metonymy replaces a name with an associated thing; synecdoche replaces a whole with a part (or the reverse).",
          "To name a device, quote the words and explain its effect: what it makes the reader see, hear or feel."
        ] },
        { t: "ex", q: "Name the figure of speech in each: (a) \"The silent scream of the empty market\" (b) \"The stars danced above the village.\" (c) \"He is as brave as a lion.\"", steps: ["(a) Silent and scream clash: oxymoron.", "(b) Stars are given a human action: personification.", "(c) Uses as ... as: simile."], a: "(a) oxymoron (b) personification (c) simile" },
        { t: "trap", x: "A metaphor never uses like or as. \"The market was like a beehive\" is a simile; \"The market was a beehive\" is a metaphor. Questions often change just those two words." },
        { t: "tip", x: "When asked for the effect of a device, avoid saying only \"it makes the poem beautiful\". Say what it does: personification makes nature seem alive, hyperbole shows strong feeling, alliteration creates rhythm or sound mood." },
        { t: "jamb", x: "Expect at least a few items asking you to identify a device from a quotation, to tell simile from metaphor, and to name the genre or sub-genre of a described work." },
        { t: "recap", items: ["Three genres: prose, poetry, drama.", "Simile: like or as; metaphor: is.", "Irony, paradox, oxymoron and pun each play with meaning differently.", "Name the device, then state its effect."] },
        { t: "mcq", items: [
          { q: "\"Life is a long road with many bends.\" The figure of speech is", o: ["simile", "metaphor", "hyperbole", "irony"], a: 1, why: "Life is directly called a road, with no like or as." },
          { q: "\"The wind sang a lullaby to the sleeping village.\" This is", o: ["personification", "litotes", "pun", "oxymoron"], a: 0, why: "The wind is given the human action of singing." },
          { q: "\"I'm so hungry I could eat a horse.\" This is", o: ["understatement", "hyperbole", "euphemism", "paradox"], a: 1, why: "It deliberately exaggerates." },
          { q: "The repetition of the same consonant sound at the beginning of nearby words is", o: ["assonance", "alliteration", "rhyme", "refrain"], a: 1, why: "Alliteration repeats initial consonant sounds." }
        ] }
      ]
    },
    {
      id: "poetry",
      title: "Poetry: Forms, Structure and Appreciation",
      goal: "After this chapter you can identify poetic forms and stanzas, work out a rhyme scheme and write a clear appreciation of any poem.",
      blocks: [
        { t: "p", x: "Poetry compresses meaning into carefully chosen words, rhythm and images. In the exam you may be given a short unseen poem or asked about a prescribed one. Either way you need the same toolkit: form, structure, sound, imagery, tone and theme." },
        { t: "table", head: ["Form", "Description"], rows: [
          ["Lyric", "Short poem expressing personal feeling or thought"],
          ["Ode", "Long, serious poem praising a person, thing or idea"],
          ["Elegy", "Poem of mourning for the dead or for a loss"],
          ["Dirge", "A short, sad funeral song"],
          ["Sonnet", "Poem of 14 lines, usually in iambic pentameter"],
          ["Ballad", "Narrative poem or song telling a story, often in quatrains"],
          ["Epic", "Very long narrative poem about heroes and great deeds"],
          ["Epitaph", "Short verse written for a tombstone"],
          ["Haiku", "Three-line Japanese form of 5, 7 and 5 syllables"],
          ["Free verse", "Poetry with no fixed rhyme or metre"]
        ], cap: "Poetic forms" },
        { t: "kp", title: "Key points: stanza names", items: [
          "Couplet: 2 lines. Tercet: 3 lines. Quatrain: 4 lines. Quintain: 5 lines. Sestet: 6 lines. Octave: 8 lines.",
          "A **stanza** is a group of lines in a poem, like a paragraph in prose.",
          "A **verse** can mean one line or a stanza; use the word the question uses.",
          "Rhyme scheme is marked with letters: lines that rhyme share the same letter.",
          "Metre is the pattern of stressed and unstressed syllables; an iambic foot is unstressed + stressed (da-DUM), and pentameter has five feet."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rhyme scheme of a quatrain marked ABAB with matching colours, and the Shakespearean and Petrarchan sonnet patterns"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Georgia, serif" font-size="16" fill="#2b2118"><text x="40" y="52">The sun goes down behind the hill,</text><text x="40" y="82">the market stalls begin to close;</text><text x="40" y="112">the evening air is calm and still,</text><text x="40" y="142">and weary traders seek repose.</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold"><text x="360" y="52" fill="#1D4ED8">A  hill</text><text x="360" y="82" fill="#E4572E">B  close</text><text x="360" y="112" fill="#1D4ED8">A  still</text><text x="360" y="142" fill="#E4572E">B  repose</text></g><text x="480" y="98" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118">Rhyme scheme: ABAB</text><rect x="40" y="170" width="260" height="100" rx="12" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="170" y="196" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#831843">Shakespearean sonnet</text><text x="170" y="222" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">3 quatrains + 1 couplet</text><text x="170" y="246" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">ABAB CDCD EFEF GG</text><rect x="340" y="170" width="260" height="100" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="470" y="196" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#B45309">Petrarchan sonnet</text><text x="470" y="222" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">octave (8) + sestet (6)</text><text x="470" y="246" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#2b2118">ABBAABBA then CDECDE or CDCDCD</text></svg>`, cap: "Letters mark which lines rhyme. Both sonnet types have 14 lines but divide them differently." },
        { t: "h", x: "Appreciating a poem" },
        { t: "steps", title: "A five-step method for any unseen poem", items: [
          "Read it twice. Decide who is speaking (the persona) and to whom.",
          "State the subject and theme: what is it about, and what idea is it driving at?",
          "Find the tone and mood: grief, praise, anger, nostalgia, humour.",
          "Note the language: key images, figures of speech, sound devices and word choice.",
          "Explain the form: stanza pattern, rhyme and rhythm, and how they support the meaning."
        ] },
        { t: "kp", title: "Key points: tone, mood, theme and imagery", items: [
          "**Theme**: the central idea (for example, loss, injustice, the beauty of nature, endurance).",
          "**Tone**: the poet's attitude. **Mood**: the feeling created in the reader.",
          "**Imagery**: words that appeal to the senses (sight, sound, smell, taste, touch).",
          "**Persona**: the speaking voice in the poem, who may not be the poet.",
          "**Diction**: the poet's choice of words; formal, simple, harsh or gentle."
        ] },
        { t: "ex", q: "Work out the rhyme scheme of: \"Dark clouds rolled in from the west, / The farmers hurried home; / The birds went early to their nest, / And thunder shook the dome.\"", steps: ["Line 1 ends in west (A); line 2 in home (B).", "Line 3 ends in nest, which rhymes with west (A); line 4 ends in dome, which rhymes with home (B)."], a: "ABAB" },
        { t: "ex", q: "A poem describes a village after a flood: broken fences, silent fields and a lone child searching the mud. Suggest the theme and the mood.", steps: ["Images of destruction and a lost child suggest suffering and loss.", "The silent, empty scene creates sadness and loneliness."], a: "Theme: loss and suffering after disaster; mood: sad and sombre" },
        { t: "trap", x: "Do not confuse the poet with the persona. A poem written in the first person may speak as a character, so never write \"the poet's wife died\" unless the poem says it is autobiographical. Write \"the persona\" or \"the speaker\"." },
        { t: "jamb", x: "Unseen and prescribed poetry questions ask for the theme, the tone, the rhyme scheme, the form (sonnet, elegy, ode), the effect of a quoted image and the meaning of a phrase in context." },
        { t: "recap", items: ["Know the forms: lyric, ode, elegy, sonnet, ballad, epic.", "Rhyme scheme uses letters for matching end sounds.", "Tone is the poet's attitude; mood is the reader's feeling.", "Persona is not necessarily the poet."] },
        { t: "mcq", items: [
          { q: "A poem of mourning for the dead is a(n)", o: ["ode", "elegy", "ballad", "epic"], a: 1, why: "An elegy laments a death or a loss." },
          { q: "A stanza of four lines is a", o: ["couplet", "tercet", "quatrain", "sestet"], a: 2, why: "Quatrain means four lines." },
          { q: "A sonnet has", o: ["12 lines", "14 lines", "16 lines", "8 lines"], a: 1, why: "All sonnets have 14 lines." },
          { q: "The voice that speaks in a poem is the", o: ["persona", "theme", "metre", "refrain"], a: 0, why: "The persona is the speaker in the poem." }
        ] }
      ]
    },
    {
      id: "drama-prose",
      title: "Drama, Prose and Studying Your Set Texts",
      goal: "After this chapter you can describe plot structure, character types, point of view and dramatic terms, and use a template to study any prescribed novel or play.",
      blocks: [
        { t: "p", x: "Drama is literature written to be performed, and prose fiction is told by a narrator. Many JAMB questions on set texts depend on the same vocabulary: plot, character, setting, theme, point of view and style. Master the terms here and you can apply them to whatever texts are prescribed." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plot structure curve: exposition, rising action, climax, falling action and resolution"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><path d="M60 230 L110 218 Q220 190 300 120 L340 60 Q380 120 450 170 L580 220" fill="none" stroke="#831843" stroke-width="5" stroke-linejoin="round"/><circle cx="340" cy="60" r="9" fill="#E4572E"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold"><text x="60" y="256" fill="#1D4ED8">1 Exposition</text><text x="170" y="170" fill="#B45309">2 Rising action</text><text x="352" y="56" fill="#E4572E">3 Climax</text><text x="450" y="146" fill="#065F46">4 Falling action</text><text x="500" y="256" fill="#831843">5 Resolution</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#2b2118"><text x="60" y="274">setting and characters</text><text x="170" y="188" font-weight="normal">conflict grows</text><text x="352" y="76" font-weight="normal">turning point</text><text x="450" y="164" font-weight="normal">events unwind</text><text x="500" y="274">conflict settled</text></g></svg>`, cap: "Most stories rise from a set-up to a climax and then settle into an ending." },
        { t: "table", head: ["Term", "Meaning"], rows: [
          ["Plot", "The sequence of events in a story or play"],
          ["Protagonist", "The main character"],
          ["Antagonist", "The character or force that opposes the protagonist"],
          ["Flat character", "Simple, does not change"],
          ["Round character", "Complex, develops through the story"],
          ["Foil", "A character who contrasts with another to highlight traits"],
          ["Setting", "The time and place of the action"],
          ["Theme", "The central idea or message"],
          ["Flashback", "A scene from the past inserted into the present story"],
          ["Foreshadowing", "Hints about what will happen later"],
          ["Climax", "The moment of greatest tension or the turning point"],
          ["Denouement", "The final outcome after the climax"]
        ], cap: "Story elements" },
        { t: "compare", left: { title: "First-person narrator", items: ["Uses I; the narrator is a character.", "Gives personal, limited view.", "Feels close and believable.", "Cannot know other people's thoughts."] }, right: { title: "Third-person narrator", items: ["Uses he, she, they.", "Omniscient narrators know everyone's thoughts.", "Can show many places and characters.", "Feels more distant and objective."] } },
        { t: "h", x: "Drama" },
        { t: "kp", title: "Key points: dramatic terms", items: [
          "**Tragedy**: serious play in which the hero is brought to ruin, often by a flaw or fate.",
          "**Comedy**: play with a happy ending that usually provokes laughter.",
          "**Tragicomedy** mixes both; **farce** uses exaggerated, ridiculous situations.",
          "**Soliloquy**: a character speaks thoughts aloud when alone on stage.",
          "**Aside**: a remark to the audience that others on stage do not hear.",
          "**Monologue**: a long speech by one character to others; **dialogue** is conversation between characters.",
          "**Stage directions** tell actors and directors how to move, speak and where to stand.",
          "**Tragic hero**: a noble character with a flaw (**hamartia**); the audience feels **catharsis**, a release of pity and fear.",
          "Acts divide a play into major parts; scenes divide acts."
        ] },
        { t: "h", x: "How to study any set text" },
        { t: "p", x: "For each prescribed text, make one page of notes under these headings. If you can fill the page from memory, you are ready for most questions." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-box study template for a set text: plot summary, characters, setting, themes and style"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="30" y="30" width="180" height="100" rx="12" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="120" y="62" font-size="15" font-weight="bold" fill="#831843">1 Plot</text><text x="120" y="86" font-size="12" fill="#2b2118">six or seven key events</text><text x="120" y="104" font-size="12" fill="#2b2118">in order</text><rect x="230" y="30" width="180" height="100" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="62" font-size="15" font-weight="bold" fill="#B45309">2 Characters</text><text x="320" y="86" font-size="12" fill="#2b2118">who, role, traits,</text><text x="320" y="104" font-size="12" fill="#2b2118">one quotation each</text><rect x="430" y="30" width="180" height="100" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="520" y="62" font-size="15" font-weight="bold" fill="#1D4ED8">3 Setting</text><text x="520" y="86" font-size="12" fill="#2b2118">time and place,</text><text x="520" y="104" font-size="12" fill="#2b2118">and why it matters</text><rect x="130" y="150" width="180" height="100" rx="12" fill="#DCFCE7" stroke="#065F46" stroke-width="2"/><text x="220" y="182" font-size="15" font-weight="bold" fill="#065F46">4 Themes</text><text x="220" y="206" font-size="12" fill="#2b2118">three or four ideas</text><text x="220" y="224" font-size="12" fill="#2b2118">with an example each</text><rect x="330" y="150" width="180" height="100" rx="12" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="420" y="182" font-size="15" font-weight="bold" fill="#7C3AED">5 Style</text><text x="420" y="206" font-size="12" fill="#2b2118">narrator, language,</text><text x="420" y="224" font-size="12" fill="#2b2118">devices, tone</text></g></svg>`, cap: "Five boxes per text: plot, characters, setting, themes and style." },
        { t: "tip", x: "Read the text itself at least once. Summaries help you revise, but exam questions often quote a line and ask about its effect, which a summary cannot teach you." },
        { t: "trap", x: "Do not retell the whole story when a question asks about a theme or a character. State your point first, then support it with one or two precise events or quotations." },
        { t: "ex", q: "A novel opens with the narrator saying, \"I did not know then that this was the last time I would see my father.\" Which technique does this show?", steps: ["The line hints at a future event before it happens.", "That is foreshadowing; the narrator also uses the first person."], a: "Foreshadowing (first-person narration)" },
        { t: "ex", q: "In a play, a character alone on stage says aloud what she plans to do. What is this called?", steps: ["Speaking thoughts aloud while alone is a soliloquy."], a: "Soliloquy" },
        { t: "jamb", x: "Typical questions: point of view of a narrator, kind of character, dramatic terms (soliloquy, aside, tragic hero), the theme of a quoted passage and the significance of the setting. Questions on the prescribed texts reward specific evidence." },
        { t: "recap", items: ["Plot moves: exposition, rising action, climax, falling action, resolution.", "Protagonist versus antagonist; flat versus round characters.", "Soliloquy: alone on stage; aside: heard only by the audience.", "Use a five-box template for every set text."] },
        { t: "mcq", items: [
          { q: "The main character in a story is the", o: ["antagonist", "protagonist", "foil", "narrator"], a: 1, why: "The protagonist is the central character." },
          { q: "A character in a play speaks his thoughts aloud when alone on stage. This is a", o: ["soliloquy", "aside", "dialogue", "prologue"], a: 0, why: "Thoughts spoken aloud when alone is a soliloquy." },
          { q: "A scene from the past inserted into the main narrative is a", o: ["flashback", "foreshadowing", "denouement", "climax"], a: 0, why: "Flashback returns to earlier events." },
          { q: "A narrator who uses 'I' and takes part in the story is", o: ["third-person omniscient", "first-person", "an author's aside", "a foil"], a: 1, why: "'I' narration is first-person point of view." }
        ] }
      ]
    }
  ]
};
