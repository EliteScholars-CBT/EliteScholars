export default {
  id: "literature",
  subject: "Literature in English",
  title: "Literature in English",
  color: "#831843",
  tint: "#FCE7F3",
  tagline: "JAMB UTME Literature in English in key points: periods, forms, devices, set-text technique and practice questions.",
  chapters: [
    {
      id: "periods-movements",
      title: "Literary Periods, Movements and Their Writers",
      goal: "After this chapter you can place major writers and works in their literary periods and name the features of each movement.",
      blocks: [
        { t: "p", x: "JAMB often asks which writer belongs to which period or movement, or which feature marks a period. Learn the order of the periods, one or two features and two or three well-known names for each." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of English literary periods from Renaissance to Postcolonial with key writers"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><line x1="40" y1="140" x2="610" y2="140" stroke="#2b2118" stroke-width="3"/><g font-family="Arial, Helvetica, sans-serif" font-size="12" text-anchor="middle"><g font-weight="bold" fill="#831843"><rect x="36" y="100" width="88" height="30" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="80" y="120">Renaissance</text><rect x="130" y="150" width="88" height="30" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="174" y="170">Neoclassical</text><rect x="224" y="100" width="88" height="30" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="268" y="120">Romantic</text><rect x="318" y="150" width="88" height="30" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="362" y="170">Victorian</text><rect x="412" y="100" width="88" height="30" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="456" y="120">Modern</text><rect x="506" y="150" width="100" height="30" rx="8" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="556" y="170">Postcolonial</text></g><g fill="#2b2118"><text x="80" y="80">c.1500-1660</text><text x="80" y="60">Shakespeare, Marlowe</text><text x="174" y="202">1660-1798</text><text x="174" y="222">Pope, Swift, Johnson</text><text x="268" y="80">1798-1837</text><text x="268" y="60">Wordsworth, Keats</text><text x="362" y="202">1837-1901</text><text x="362" y="222">Dickens, Hardy</text><text x="456" y="80">1900-1945</text><text x="456" y="60">Eliot, Woolf, Yeats</text><text x="556" y="202">after 1945</text><text x="556" y="222">Achebe, Soyinka</text></g></g></svg>`, cap: "The main English literary periods, in order, with the writers most often named in exams." },
        { t: "table", head: ["Period", "Features", "Writers and works"], rows: [
          ["Renaissance (c.1500-1660)", "Revival of learning, humanism, great drama, sonnets and epic poetry", "Shakespeare (Hamlet, Macbeth, Othello), Marlowe (Dr Faustus), Sidney, Spenser, Milton (Paradise Lost), Donne"],
          ["Neoclassical (1660-1798)", "Reason, order and wit; satire; formal couplets", "Alexander Pope, Jonathan Swift (Gulliver's Travels), Samuel Johnson, Daniel Defoe (Robinson Crusoe), Henry Fielding"],
          ["Romantic (1798-1837)", "Emotion, imagination, nature, the individual, the common man", "Wordsworth, Coleridge, Byron, Shelley, Keats, Blake; Jane Austen and Walter Scott in prose"],
          ["Victorian (1837-1901)", "Realism, social issues, industrial society, the long novel", "Charles Dickens, Thackeray, the Brontë sisters, George Eliot, Thomas Hardy, Tennyson, Robert Browning"],
          ["Modern (1900-1945)", "Experiment, fragmented form, stream of consciousness, doubt after war", "T. S. Eliot (The Waste Land), W. B. Yeats, Virginia Woolf, James Joyce, D. H. Lawrence, Joseph Conrad"],
          ["Postcolonial (after 1945)", "The voice of formerly colonised peoples; identity, culture clash and politics", "Chinua Achebe, Wole Soyinka, Ngugi wa Thiong'o, Derek Walcott, V. S. Naipaul, Chimamanda Adichie"]
        ], cap: "Major periods of English and world literature" },
        { t: "kp", title: "Key points: movements and terms", items: [
          "**Renaissance** means rebirth: renewed interest in classical Greek and Roman learning. **Humanism** puts human beings and their potential at the centre.",
          "**Neoclassicism** admired Greek and Roman rules, restraint and reason; the age is also called the **Augustan age** or the Age of Reason.",
          "**Romanticism** reacted against reason and industrial life; Wordsworth defined poetry as 'the spontaneous overflow of powerful feelings'.",
          "**Realism** shows ordinary life as it is, with detail and social truth; **naturalism** adds that environment and heredity decide character.",
          "**Modernism** broke with tradition: fragmentation, symbolism, free verse and the stream of consciousness (Woolf and Joyce).",
          "**Negritude** (Senghor, Césaire, Damas) celebrated African culture and black identity; **postcolonial literature** answers colonial portraits of Africa (Achebe's reply to Conrad's //Heart of Darkness//).",
          "**The Harlem Renaissance** (1920s) was a flowering of African American writing: Langston Hughes, Claude McKay, Countee Cullen, Zora Neale Hurston.",
          "**Oral literature** in Africa: folktales, proverbs, myths, epics, praise poetry, dirges and riddles, passed on by performance."
        ] },
        { t: "h", x: "Genres and who wrote what" },
        { t: "kp", title: "Key points: famous works by genre", items: [
          "**Epic:** Homer's //Iliad// and //Odyssey//, Virgil's //Aeneid//, Milton's //Paradise Lost//, //Sundiata// (Mali oral epic).",
          "**Tragedy:** Sophocles' //Oedipus Rex//, Shakespeare's //Hamlet// and //Macbeth//; **comedy:** Shakespeare's //A Midsummer Night's Dream// and //Twelfth Night//, Soyinka's //The Lion and the Jewel//.",
          "**Novel:** Defoe's //Robinson Crusoe// (often called the first English novel), Dickens' //Great Expectations//, Achebe's //Things Fall Apart//, Adichie's //Purple Hibiscus//.",
          "**Satire:** Swift's //Gulliver's Travels//, Orwell's //Animal Farm//, Soyinka's //The Trials of Brother Jero//.",
          "**Allegory:** //Animal Farm// (the Russian Revolution) and Bunyan's //The Pilgrim's Progress//."
        ] },
        { t: "ex", q: "Name the period of English literature in which Wordsworth and Keats wrote, and give one feature.", steps: ["Wordsworth and Keats are Romantic poets.", "A key feature is emphasis on emotion, imagination and nature."], a: "Romantic period; emphasis on feeling, imagination and nature" },
        { t: "trap", x: "Do not mix up Renaissance and Romantic: Renaissance is about 1500-1660 (Shakespeare), Romantic is about 1798-1837 (Wordsworth). The Harlem Renaissance is American, not European. And Negritude is a movement of French-speaking black writers, not a Nigerian movement." },
        { t: "jamb", x: "Expect the period of a named writer, a feature of the Romantic or Modern period, what Negritude is, the author of a named novel or play, and the genre of a named work." },
        { t: "recap", items: ["Order: Renaissance, Neoclassical, Romantic, Victorian, Modern, Postcolonial.", "Romantic: emotion, nature, imagination.", "Negritude: pride in African identity.", "Realism: life as it is."] },
        { t: "mcq", items: [
          { q: "Wordsworth and Coleridge belong to the", o: ["Romantic period", "Renaissance", "Victorian period", "Modern period"], a: 0, why: "They published Lyrical Ballads in 1798." },
          { q: "Negritude was associated with", o: ["Senghor and Césaire", "Dickens and Hardy", "Pope and Swift", "Eliot and Pound"], a: 0, why: "They were its founders." },
          { q: "Animal Farm is an example of", o: ["allegory", "epic", "ode", "sonnet"], a: 0, why: "The animals stand for historical figures and events." },
          { q: "The Waste Land is a work of the", o: ["Modern period", "Romantic period", "Victorian period", "Neoclassical period"], a: 0, why: "T. S. Eliot published it in 1922." }
        ] }
      ]
    },
    {
      id: "drama-in-depth",
      title: "Drama in Depth: Tragedy, Comedy, Techniques and African Drama",
      goal: "After this chapter you can identify the types of drama, describe the structure of a play and discuss dramatic techniques and major African plays.",
      blocks: [
        { t: "p", x: "Drama is written to be performed, so questions focus on plot structure, character, conflict and the techniques that create effect on stage. Link every point to a play you have studied." },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dramatic structure: exposition, rising action, climax, falling action and resolution as a rising and falling line"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><polyline points="50,200 150,170 260,120 340,50 440,120 530,170 590,200" fill="none" stroke="#831843" stroke-width="5" stroke-linejoin="round"/><g fill="#E4572E"><circle cx="50" cy="200" r="7"/><circle cx="260" cy="120" r="7"/><circle cx="340" cy="50" r="9"/><circle cx="440" cy="120" r="7"/><circle cx="590" cy="200" r="7"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2b2118"><text x="80" y="232">Exposition</text><text x="200" y="104" fill="#831843">Rising action</text><text x="340" y="32" fill="#E4572E">Climax</text><text x="480" y="104" fill="#831843">Falling action</text><text x="580" y="232">Resolution</text></g><g font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#8a7a66" text-anchor="middle"><text x="80" y="250">introduces characters</text><text x="340" y="250">turning point</text><text x="580" y="250">conflict resolved</text></g></svg>`, cap: "The classic shape of a play (Freytag's pyramid): tension builds to a climax, then falls to a resolution." },
        { t: "kp", title: "Key points: tragedy and comedy", items: [
          "**Tragedy** shows a noble hero's downfall, usually through a **tragic flaw (hamartia)** such as pride, ambition or jealousy, ending in suffering or death. It aims at **catharsis**: purging of pity and fear in the audience (Aristotle's //Poetics//).",
          "**Elements of Aristotle's tragedy:** plot, character, thought, diction, music and spectacle; plot is the most important.",
          "**Tragic hero:** a person of high rank (Macbeth, Hamlet, Oedipus), admirable but flawed, who gains our sympathy. **Peripeteia** is the reversal of fortune; **anagnorisis** is the moment of recognition.",
          "**Comedy** has a happy ending, often with marriage and the exposure of folly; types: **romantic comedy**, **comedy of manners**, **satirical comedy**, **farce** (absurd situations and slapstick) and **tragicomedy**.",
          "**Melodrama** uses exaggerated emotion and clear heroes and villains. **Absurd drama** (Beckett, Ionesco) presents a meaningless world with broken dialogue.",
          "**Historical plays** dramatise real events (Shakespeare's //Richard III//, Rotimi's //Ovonramwen Nogbaisi//)."
        ] },
        { t: "h", x: "Dramatic techniques" },
        { t: "table", head: ["Technique", "Meaning", "Effect"], rows: [
          ["Soliloquy", "A character speaks thoughts aloud, alone on stage (Hamlet's 'To be or not to be')", "Reveals inner thoughts and conflict"],
          ["Aside", "A brief remark to the audience unheard by others on stage", "Shares secrets and creates humour or suspense"],
          ["Monologue", "A long speech addressed to other characters", "Develops character or advances the plot"],
          ["Dramatic irony", "The audience knows more than the characters", "Creates tension, humour or pity"],
          ["Foreshadowing", "Hints at what will happen later", "Builds suspense and unity"],
          ["Flashback", "A scene from the past", "Gives background and explanation"],
          ["Chorus", "A group commenting on the action (Greek drama)", "Provides commentary and mood"],
          ["Comic relief", "A humorous scene inside a serious play (the Porter in Macbeth)", "Eases tension and heightens the tragedy by contrast"],
          ["Play within a play", "A performance inside the drama (Hamlet's 'The Mousetrap')", "Exposes truth or reflects the main theme"],
          ["Stage directions", "The playwright's notes on action and setting", "Guide actors, set and lighting"]
        ], cap: "Dramatic techniques you must recognise" },
        { t: "kp", title: "Key points: staging and structure", items: [
          "A play is divided into **acts** and **scenes**. A **prologue** opens and an **epilogue** closes some plays.",
          "**Unity of time, place and action** (the classical unities): the story takes place in one day, one location and one main plot.",
          "**Conflict** drives drama: between persons, between a person and society, with fate, or inside a character.",
          "The **protagonist** is the main character; the **antagonist** opposes him or her; a **foil** is a character who contrasts with another to highlight qualities.",
          "**Theatre elements:** setting, props, costume, lighting, sound, music, dance and mime. Elizabethan theatre (the Globe) had an open roof, a thrust stage and no scenery.",
          "**Epic theatre** (Bertolt Brecht) keeps the audience thinking, not simply feeling; Soyinka and Osofisan use song, dance and ritual in the African tradition."
        ] },
        { t: "h", x: "African and Nigerian drama" },
        { t: "table", head: ["Playwright", "Plays", "Notes"], rows: [
          ["Wole Soyinka", "The Lion and the Jewel; The Trials of Brother Jero; Death and the King's Horseman", "Nobel Prize for Literature 1986; mixes Yoruba tradition and modern life; comedy and tragedy"],
          ["J. P. Clark-Bekederemo", "Song of a Goat; The Raft; Ozidi", "Draws on Ijaw tradition and Greek tragic form"],
          ["Ola Rotimi", "The Gods Are Not to Blame; Our Husband Has Gone Mad Again; Ovonramwen Nogbaisi", "Retells Oedipus in a Yoruba setting; political satire"],
          ["Femi Osofisan", "Morountodun; Once Upon Four Robbers; Esu and the Vagabond Minstrels", "Uses folk forms to challenge injustice"],
          ["Athol Fugard", "The Island; Sizwe Bansi Is Dead", "South African apartheid protest drama"],
          ["Ama Ata Aidoo", "The Dilemma of a Ghost; Anowa", "Women, tradition and modernity (Ghana)"]
        ], cap: "African playwrights and plays" },
        { t: "ex", q: "Explain dramatic irony using an example from a play you have read.", steps: ["Define: the audience knows something the character does not.", "Example: in //Macbeth// the audience knows Macbeth has murdered Duncan while the other lords still welcome Macbeth as a loyal host.", "Effect: tension and pity or fear."], a: "The audience knows more than the characters, which builds tension (example: Macbeth hiding his guilt before the lords)" },
        { t: "trap", x: "A soliloquy is not an aside: a soliloquy is a long speech by a character alone on stage, an aside is a brief remark to the audience while others are present. And tragic flaw is not a weakness of the writer; it is the hero's own defect of character." },
        { t: "jamb", x: "Expect the elements of tragedy, the meaning of catharsis or hamartia, a named dramatic technique, the difference between soliloquy and aside, the author of a named play and a feature of Nigerian drama." },
        { t: "recap", items: ["Tragedy: flawed hero, downfall, catharsis.", "Comedy: happy ending.", "Soliloquy: alone; aside: to the audience.", "Dramatic irony: audience knows more."] },
        { t: "mcq", items: [
          { q: "The tragic flaw in a hero is called", o: ["hamartia", "catharsis", "peripeteia", "anagnorisis"], a: 0, why: "Hamartia means error or flaw." },
          { q: "The purging of emotions in the audience at the end of a tragedy is", o: ["catharsis", "climax", "farce", "irony"], a: 0, why: "Aristotle used this term." },
          { q: "The Gods Are Not to Blame was written by", o: ["Ola Rotimi", "Wole Soyinka", "J. P. Clark", "Femi Osofisan"], a: 0, why: "It retells the Oedipus story in a Yoruba setting." },
          { q: "A character speaking his thoughts alone on stage gives a", o: ["soliloquy", "chorus", "prologue", "epilogue"], a: 0, why: "A soliloquy reveals inner thoughts." }
        ] }
      ]
    },
    {
      id: "poetry-techniques",
      title: "Poetry Techniques: Figures of Speech, Sound, Imagery and Tone",
      goal: "After this chapter you can identify and explain figures of speech, sound devices and imagery, and analyse the tone and theme of a poem.",
      blocks: [
        { t: "p", x: "Most poetry questions ask you to name a device, say what it means and explain its effect. A good answer always has three parts: identify, explain and link to meaning." },
        { t: "table", head: ["Figure", "Meaning", "Example"], rows: [
          ["Simile", "Comparison using 'like' or 'as'", "Her smile was like sunrise."],
          ["Metaphor", "Direct comparison without 'like' or 'as'", "The classroom was a beehive."],
          ["Personification", "Giving human qualities to non-human things", "The wind whispered through the trees."],
          ["Hyperbole", "Deliberate exaggeration", "I have told you a million times."],
          ["Irony", "Saying the opposite of what is meant, or a contrast between expectation and outcome", "A fire station burns down."],
          ["Oxymoron", "Two opposite words together", "Deafening silence; bitter sweet"],
          ["Paradox", "A statement that seems to contradict itself but contains truth", "The child is father of the man."],
          ["Apostrophe", "Addressing an absent person, a thing or an idea", "O Death, where is thy sting?"],
          ["Metonymy", "Using a related name for the thing", "The crown for the king; the press for journalists"],
          ["Synecdoche", "A part stands for the whole", "All hands on deck."],
          ["Euphemism", "A mild word for an unpleasant one", "He passed away (died)."],
          ["Litotes", "Understatement by denying the opposite", "He is not a bad singer (he is good)."],
          ["Pun", "Play on words with double meaning", "A boiled egg is hard to beat."],
          ["Allusion", "Indirect reference to a person, event or text", "He met his Waterloo."],
          ["Antithesis", "Opposed ideas placed in balance", "To err is human, to forgive divine."]
        ], cap: "Figures of speech" },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rhyme scheme examples: couplet AABB, alternate ABAB, and the Shakespearean sonnet with fourteen lines"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="middle"><g font-weight="bold" fill="#831843"><text x="110" y="36">Couplets</text><text x="320" y="36">Alternate rhyme</text><text x="530" y="36">Shakespearean sonnet</text></g><g fill="#2b2118"><rect x="50" y="50" width="120" height="30" rx="6" fill="#FCE7F3"/><text x="110" y="70">line 1  A</text><rect x="50" y="86" width="120" height="30" rx="6" fill="#FCE7F3"/><text x="110" y="106">line 2  A</text><rect x="50" y="122" width="120" height="30" rx="6" fill="#FBCFE8"/><text x="110" y="142">line 3  B</text><rect x="50" y="158" width="120" height="30" rx="6" fill="#FBCFE8"/><text x="110" y="178">line 4  B</text><rect x="260" y="50" width="120" height="30" rx="6" fill="#FCE7F3"/><text x="320" y="70">line 1  A</text><rect x="260" y="86" width="120" height="30" rx="6" fill="#FBCFE8"/><text x="320" y="106">line 2  B</text><rect x="260" y="122" width="120" height="30" rx="6" fill="#FCE7F3"/><text x="320" y="142">line 3  A</text><rect x="260" y="158" width="120" height="30" rx="6" fill="#FBCFE8"/><text x="320" y="178">line 4  B</text><rect x="470" y="50" width="120" height="30" rx="6" fill="#FCE7F3"/><text x="530" y="70">ABAB  CDCD</text><rect x="470" y="86" width="120" height="30" rx="6" fill="#FBCFE8"/><text x="530" y="106">EFEF  GG</text><text x="530" y="140" font-weight="bold" fill="#831843">3 quatrains + couplet</text><text x="530" y="160">14 lines, iambic pentameter</text></g><text x="320" y="226" font-weight="bold" fill="#831843">Italian (Petrarchan) sonnet: octave ABBAABBA + sestet</text><text x="320" y="246" fill="#8a7a66">The volta (turn) comes at the start of the sestet or in the closing couplet.</text></g></svg>`, cap: "Rhyme schemes: each new rhyme sound gets the next letter." },
        { t: "kp", title: "Key points: sound and rhythm", items: [
          "**Alliteration:** repetition of initial consonant sounds (//Peter Piper picked//). **Assonance:** repetition of vowel sounds (//fleet feet sweep//). **Consonance:** repetition of consonant sounds inside or at the end of words.",
          "**Onomatopoeia:** words that imitate sounds (buzz, hiss, thud). **Repetition** and **refrain** (a repeated line) emphasise and create music.",
          "**Rhyme types:** end rhyme, internal rhyme, **half or slant rhyme** (similar but not exact), and **masculine** and **feminine** rhyme.",
          "**Metre:** the pattern of stressed and unstressed syllables. **Iamb** (da-DUM) is the commonest; **trochee** (DUM-da), **anapaest** (da-da-DUM) and **dactyl** (DUM-da-da) are others. **Pentameter** has five feet and **tetrameter** four.",
          "**Free verse** has no regular rhyme or metre; **blank verse** is unrhymed iambic pentameter (used in Shakespeare's plays and Milton's //Paradise Lost//).",
          "**Enjambment** carries a sentence over a line break; an **end-stopped** line ends with a pause. **Caesura** is a pause inside a line."
        ] },
        { t: "h", x: "Imagery, tone and theme" },
        { t: "kp", title: "Key points: imagery and meaning", items: [
          "**Imagery** is language that creates pictures for the senses: **visual**, **auditory**, **tactile**, **olfactory** and **gustatory**, plus **kinaesthetic** (movement).",
          "A **symbol** stands for an idea beyond itself (a dove for peace). A **motif** is a repeated image or idea.",
          "**Tone** is the poet's attitude to the subject (sad, angry, mocking, joyful); **mood** is the feeling created in the reader.",
          "**Diction** is word choice; **connotation** is the feelings a word suggests, **denotation** its dictionary meaning.",
          "**Persona** is the speaker in the poem, who may not be the poet. **Theme** is the central idea (love, loss, death, nature, war, freedom).",
          "**Subject matter** is what the poem is about; **theme** is what it says about it.",
          "**Stanza types:** couplet (2 lines), tercet (3), quatrain (4), sestet (6), octave (8)."
        ] },
        { t: "h", x: "Worked analysis" },
        { t: "ex", q: "Study these lines and identify two poetic devices: 'The river, a silver snake, slid softly to the sea; its whispering waves sang old songs of the hills.'", steps: ["'a silver snake' is a metaphor describing the river.", "'slid softly... sang' repeats the s sound: alliteration (and sibilance), giving a smooth, gentle feeling.", "'whispering waves sang' is personification."], a: "Metaphor (river as silver snake), alliteration of s, and personification (waves sing)" },
        { t: "ex", q: "State the tone and theme of: 'Though the rain had washed the road, hope walked on, bare-footed and unafraid.'", steps: ["Hope is described as a walker: personification.", "Despite hardship (rain, bare feet), the attitude is brave and optimistic."], a: "Tone: hopeful and determined; theme: perseverance and hope in hardship" },
        { t: "trap", x: "A simile uses 'like' or 'as'; a metaphor does not. Alliteration is repeated initial consonant sounds, not repeated letters in the middle. And tone is the poet's attitude, not the same as theme. Always quote the words, name the device and explain the effect." },
        { t: "jamb", x: "Expect questions on naming a figure of speech from a line, the rhyme scheme of a stanza, the meaning of enjambment or caesura, an image type, tone, mood and theme of an unseen poem." },
        { t: "recap", items: ["Simile uses like or as; metaphor does not.", "Alliteration: same first sound; assonance: same vowel sound.", "Tone is attitude; theme is central idea.", "Identify, explain, link to meaning."] },
        { t: "mcq", items: [
          { q: "'The wind whispered in the trees' is an example of", o: ["personification", "simile", "hyperbole", "irony"], a: 0, why: "The wind is given a human action." },
          { q: "A poem of fourteen lines is a", o: ["sonnet", "ode", "ballad", "elegy"], a: 0, why: "Both Petrarchan and Shakespearean sonnets have 14 lines." },
          { q: "Repetition of vowel sounds in nearby words is", o: ["assonance", "alliteration", "metonymy", "euphemism"], a: 0, why: "That is the definition of assonance." },
          { q: "A statement that seems self-contradictory but contains truth is a", o: ["paradox", "pun", "simile", "euphemism"], a: 0, why: "A paradox reveals truth in an apparent contradiction." }
        ] }
      ]
    },
    {
      id: "glossary-exam-technique",
      title: "Literary Terms Glossary and Exam Answering Technique",
      goal: "After this chapter you can define the key literary terms quickly and structure clear answers to objective and essay questions on set texts.",
      blocks: [
        { t: "p", x: "Success in Literature depends on knowing terms precisely and on tying every claim to the text. Use this chapter as a rapid-revision sheet and a guide to answering questions." },
        { t: "table", head: ["Term", "Meaning"], rows: [
          ["Plot", "The sequence of events in a story"],
          ["Subplot", "A secondary story running alongside the main plot"],
          ["Protagonist and antagonist", "The main character and the opposing force"],
          ["Round and flat characters", "A round character is complex and changes; a flat character is simple and fixed"],
          ["Foil", "A character who contrasts with another to bring out qualities"],
          ["Stock character", "A familiar type (the miser, the hypocrite)"],
          ["Setting", "The time and place of the action"],
          ["Narrator and point of view", "The voice that tells the story: first person, third person limited or omniscient"],
          ["Flashback", "A return to an earlier time"],
          ["Foreshadowing", "A hint of future events"],
          ["Suspense", "Tension created by uncertainty about what will happen"],
          ["Climax", "The turning point and highest tension"],
          ["Denouement", "The final resolution of the plot"],
          ["Irony: verbal, situational, dramatic", "Words that mean the opposite; outcome opposite to expectation; the audience knows more than characters"],
          ["Satire", "Mocking folly or vice to bring about change"],
          ["Allegory", "A story with a hidden meaning, in which characters and events stand for ideas"],
          ["Symbolism", "Use of an object or image to stand for an idea"],
          ["Theme", "The central message or idea of a work"],
          ["Motif", "A recurring element that develops a theme"],
          ["Tone and mood", "The writer's attitude and the feeling created in the reader"],
          ["Diction and style", "The choice of words, and the writer's characteristic manner of writing"],
          ["Pathos", "Quality that arouses pity or sadness"],
          ["Bathos", "A sudden fall from the sublime to the ridiculous"],
          ["Pun", "A play on the double meaning of words"],
          ["Stream of consciousness", "Narration that follows a character's flowing thoughts"],
          ["Epigraph", "A short quotation at the start of a book"],
          ["Genre", "A category of literature: prose, poetry or drama"]
        ], cap: "Rapid-revision glossary" },
        { t: "kp", title: "Key points: answering objective questions", items: [
          "**Read the whole question and every option** before choosing; JAMB often uses plausible wrong options.",
          "For **set-text questions**, recall who said what to whom, in which scene, and what it reveals. Know the major characters, their relationships and the key events in order.",
          "For **unseen passages**, read twice: first for the overall sense, then for tone, devices and meaning of words in context.",
          "For **word-in-context** items, replace the word with each option and see which gives the same meaning in the sentence.",
          "For **'which device'** questions, test the line: does it say like or as (simile)? Does it give human traits to a thing (personification)? Is something exaggerated (hyperbole)?",
          "**Eliminate** two wrong options first; then choose between the remaining two. Do not spend more than a minute on one question.",
          "Keep a **one-page summary** of each set text: plot, five key characters, three themes, setting, point of view and two key quotations."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-step answer structure: point, evidence, explanation, link"><rect x="14" y="10" width="612" height="240" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" text-anchor="middle"><rect x="30" y="50" width="130" height="100" rx="14" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="95" y="90" fill="#831843">POINT</text><text x="95" y="116" font-weight="normal" font-size="13" fill="#2b2118">make your claim</text><rect x="180" y="50" width="130" height="100" rx="14" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="245" y="90" fill="#831843">EVIDENCE</text><text x="245" y="116" font-weight="normal" font-size="13" fill="#2b2118">quote or event</text><rect x="330" y="50" width="130" height="100" rx="14" fill="#FCE7F3" stroke="#831843" stroke-width="2"/><text x="395" y="90" fill="#831843">EXPLAIN</text><text x="395" y="116" font-weight="normal" font-size="13" fill="#2b2118">how it shows it</text><rect x="480" y="50" width="130" height="100" rx="14" fill="#831843"/><text x="545" y="90" fill="#fff">LINK</text><text x="545" y="116" font-weight="normal" font-size="13" fill="#fff">to theme or question</text></g><g fill="#2b2118" stroke="#2b2118" stroke-width="3"><path d="M160 100 H176"/><path d="M310 100 H326"/><path d="M460 100 H476"/></g><text x="320" y="200" font-family="Arial, Helvetica, sans-serif" font-size="14" text-anchor="middle" fill="#2b2118">Use the PEEL pattern in every paragraph of a set-text essay.</text><text x="320" y="222" font-family="Arial, Helvetica, sans-serif" font-size="13" text-anchor="middle" fill="#8a7a66">One idea per paragraph, with a short quotation, never a retelling of the whole story.</text></svg>`, cap: "A reliable answer pattern: point, evidence, explanation, link." },
        { t: "h", x: "Common mistakes and how to avoid them" },
        { t: "compare", left: { title: "Do", items: ["Name the author, title and genre correctly.", "Quote briefly and explain the quotation.", "Use terms precisely (irony, symbol, tone).", "Answer the exact question asked.", "Revise a summary for each set text."] }, right: { title: "Avoid", items: ["Retelling the plot without analysis.", "Confusing characters from different texts.", "Calling every comparison a metaphor.", "Guessing the author of a text you have not read.", "Leaving objective questions blank; eliminate options and make your best choice."] } },
        { t: "ex", q: "Identify the device in: 'He is as brave as a lion.' Then say what the device adds.", steps: ["The words 'as brave as' make this a simile.", "It makes the idea of bravery clear and vivid by comparing it to a lion."], a: "Simile; it makes the hero's bravery vivid" },
        { t: "ex", q: "A character in a play says 'I am glad the guards are asleep' while the audience knows an enemy is entering the room. Name the technique.", steps: ["The audience knows what the character does not."], a: "Dramatic irony" },
        { t: "trap", x: "Do not answer a question about a text from general knowledge or from a film version: JAMB questions follow the book. Also, do not mix up pathos (pity) with bathos (anticlimax), or flat characters with minor characters; a major character can be flat." },
        { t: "jamb", x: "Expect definition-style questions on terms such as satire, allegory, foil, denouement and point of view, identification of devices in short extracts, and set-text questions on characters, themes and key events." },
        { t: "recap", items: ["Know each term's exact meaning.", "PEEL: point, evidence, explain, link.", "Read all options; eliminate; choose.", "Study one-page summaries of every set text."] },
        { t: "mcq", items: [
          { q: "A story in which characters and events stand for a hidden meaning is an", o: ["allegory", "epic", "elegy", "anecdote"], a: 0, why: "Allegory has a surface story and a deeper meaning." },
          { q: "A character who contrasts with another to highlight qualities is a", o: ["foil", "narrator", "chorus", "persona"], a: 0, why: "A foil sets off the other character." },
          { q: "The final resolution of a plot is called the", o: ["denouement", "exposition", "climax", "prologue"], a: 0, why: "It is the unravelling after the climax." },
          { q: "A narrator who knows everything about all the characters is", o: ["omniscient", "first person", "limited", "peripheral"], a: 0, why: "An omniscient narrator is all-knowing." }
        ] }
      ]
    }
  ]
};
