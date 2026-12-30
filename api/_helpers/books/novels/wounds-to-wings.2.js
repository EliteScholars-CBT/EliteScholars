import { HERO } from "../art/w2w.js";
// Wounds to Wings: study guide, part 2. Close reading of chapters 5 to 11, with pictures.
// Written in our own words from a reading of the book. Quotations are kept to a few words.
const F = "font-family=\"Arial, Helvetica, sans-serif\"";
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"><rect width="${w}" height="${h}" fill="#FAF7FF"/><g ${F} font-size="13" text-anchor="middle" fill="#2b2118">${inner}</g></svg>`;
const box = (x, y, w, h, fill, lines, color = "#2b2118", r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#5B21B6" stroke-opacity=".25"/>` + lines.map((t, i) => `<text x="${x + w / 2}" y="${y + h / 2 + (i - (lines.length - 1) / 2) * 16 + 4}" fill="${color}"${i === 0 && lines.length > 1 ? " font-weight=\"700\"" : ""}>${t}</text>`).join("");
const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#5B21B6" stroke-width="2.5" marker-end="url(#a)"/>`;
const defs = `<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5B21B6"/></marker></defs>`;

// Figure 1: the road from home to the hotel gate (chapter 5)
const figRoad = svg(640, 250, "Ade's night: from Uncle Deji's house to the hotel gate", defs +
  box(20, 20, 130, 56, "#EDE9FE", ["Chapter 5", "Thrown out"]) + arrow(150, 48, 185, 48) +
  box(188, 20, 130, 56, "#EDE9FE", ["Job hunt", "'Not hiring now'"]) + arrow(318, 48, 353, 48) +
  box(356, 20, 130, 56, "#EDE9FE", ["Mr Fredrick's flat", "Strangers live there"]) + arrow(486, 48, 521, 48) +
  box(524, 20, 100, 56, "#EDE9FE", ["Pathfinder", "Orphanage"]) +
  `<line x1="574" y1="76" x2="574" y2="118" stroke="#5B21B6" stroke-width="2.5" marker-end="url(#a)"/>` +
  box(524, 120, 100, 56, "#FDE68A", ["Jerry's", "offer"]) + arrow(524, 148, 489, 148) +
  box(356, 120, 130, 56, "#FECACA", ["Ade refuses", "Gun at his head"]) + arrow(356, 148, 321, 148) +
  box(188, 120, 130, 56, "#DDD6FE", ["Escape at night", "Runs for miles"]) + arrow(188, 148, 153, 148) +
  box(20, 120, 130, 56, "#BBF7D0", ["Hotel gate", "Hears Dominic"]) +
  `<text x="320" y="215" fill="#5B21B6" font-size="12.5">Two small events decide the rest of the book: he refuses Jerry, and he overhears a killer.</text>`);

// Figure 2: who is who in the courtroom (chapter 7)
const figCourt = svg(640, 270, "Who is who in the courtroom", defs +
  box(240, 12, 160, 44, "#FDE68A", ["The judge", "A woman, grey-haired"]) +
  box(40, 90, 170, 56, "#FECACA", ["Prosecution", "Barrister Tony Otche"]) +
  box(430, 90, 170, 56, "#BBF7D0", ["Defence", "Barrister Jide Bode"]) +
  box(40, 175, 170, 56, "#FECACA", ["Complainant", "Mr Dominic (accuser)"]) +
  box(215, 175, 100, 56, "#FECACA", ["Witness", "Zani"]) +
  box(430, 175, 170, 56, "#BBF7D0", ["Defendant", "Mrs Bunmi Akintunde"]) +
  `<line x1="125" y1="146" x2="125" y2="175" stroke="#5B21B6" stroke-width="2"/><line x1="515" y1="146" x2="515" y2="175" stroke="#5B21B6" stroke-width="2"/>` +
  box(320, 175, 100, 56, "#DDD6FE", ["Ade and", "Mr Nagoma"]) +
  `<text x="320" y="255" fill="#5B21B6" font-size="12.5">Red = against Mrs Bunmi. Green = for her. Purple = the two who change the case.</text>`);

// Figure 3: the poisoning story in order (chapter 8 flashback)
const figCase = svg(640, 210, "The poisoning case in order", defs +
  box(10, 20, 118, 66, "#EDE9FE", ["De-Classic Group", "wins a big contract"]) + arrow(128, 53, 150, 53) +
  box(152, 20, 118, 66, "#EDE9FE", ["Meeting at the", "hotel hall"]) + arrow(270, 53, 292, 53) +
  box(294, 20, 118, 66, "#EDE9FE", ["Mrs Bunmi serves", "the chilled wine"]) + arrow(412, 53, 434, 53) +
  box(436, 20, 118, 66, "#FECACA", ["Miss Clara", "reacts badly, dies"]) +
  `<line x1="495" y1="86" x2="495" y2="120" stroke="#5B21B6" stroke-width="2.5" marker-end="url(#a)"/>` +
  box(436, 122, 190, 60, "#FECACA", ["Mr Dominic reports it", "Mrs Bunmi is arrested"]) + arrow(436, 152, 400, 152) +
  box(210, 122, 190, 60, "#BBF7D0", ["Ade's recording and", "testimony clear her"]) +
  `<text x="110" y="148" fill="#5B21B6" font-size="12.5">Shares in the company were</text><text x="110" y="166" fill="#5B21B6" font-size="12.5">the claimed motive.</text>`);

// Figure 4: the seed and the fruit (chapter 9)
const figSeed = svg(640, 230, "The seed, water and fruit picture of love and marriage", defs +
  box(30, 70, 120, 70, "#BAE6FD", ["Water", "= love"]) + arrow(150, 105, 195, 105) +
  box(198, 70, 120, 70, "#FDE68A", ["Seed", "= the person"]) + arrow(318, 105, 363, 105) +
  box(366, 70, 130, 70, "#BBF7D0", ["Fruit", "= character and habits"]) +
  `<text x="560" y="95" fill="#2b2118" font-size="12.5">An apple seed</text><text x="560" y="113" fill="#2b2118" font-size="12.5">stays an apple</text><text x="560" y="131" fill="#2b2118" font-size="12.5">tree, however</text><text x="560" y="149" fill="#2b2118" font-size="12.5">much you water it.</text>` +
  `<text x="320" y="200" fill="#5B21B6" font-size="13">So choose well, then love by choice, not only by feeling.</text>`);

// Figure 5: how Jimmy is taught to change a habit (chapter 10)
const figHabit = svg(640, 270, "Ade's four steps for replacing a habit", defs +
  box(20, 20, 135, 70, "#FECACA", ["1. Do not fight", "Replace it"]) + arrow(155, 55, 178, 55) +
  box(180, 20, 135, 70, "#FDE68A", ["2. Choose a good", "habit (exercise)"]) + arrow(315, 55, 338, 55) +
  box(340, 20, 135, 70, "#DDD6FE", ["3. Say it as a want", "'I want to exercise'"]) + arrow(475, 55, 498, 55) +
  box(500, 20, 125, 70, "#BBF7D0", ["4. Do it at the", "same time daily"]) +
  box(20, 135, 285, 76, "#FEE2E2", ["On paper: the bad effects", "Burn the list. Make it ugly."]) +
  box(335, 135, 285, 76, "#DCFCE7", ["On paper: the good effects", "Keep it close. Read it aloud."]) +
  `<text x="320" y="245" fill="#5B21B6" font-size="12.5">Also: keep company with people who have reached the same goal.</text>`);

// Figure 6: the surgery team (chapter 11)
const figTeam = svg(640, 260, "The surgical team in chapter eleven", defs +
  box(240, 12, 160, 50, "#FDE68A", ["Dr Ade", "Leader and surgeon"]) +
  `<line x1="320" y1="62" x2="320" y2="90" stroke="#5B21B6" stroke-width="2"/><line x1="85" y1="90" x2="555" y2="90" stroke="#5B21B6" stroke-width="2"/>` +
  `<line x1="85" y1="90" x2="85" y2="112" stroke="#5B21B6" stroke-width="2"/><line x1="235" y1="90" x2="235" y2="112" stroke="#5B21B6" stroke-width="2"/><line x1="405" y1="90" x2="405" y2="112" stroke="#5B21B6" stroke-width="2"/><line x1="555" y1="90" x2="555" y2="112" stroke="#5B21B6" stroke-width="2"/>` +
  box(15, 112, 140, 64, "#EDE9FE", ["Dr Eze", "Ophthalmologist"]) + box(165, 112, 140, 64, "#EDE9FE", ["Dr Ahmad", "Anaesthesiologist"]) +
  box(335, 112, 140, 64, "#EDE9FE", ["Dr Amaka", "Retina specialist"]) + box(485, 112, 140, 64, "#EDE9FE", ["Dr John Kayode", "Surgical nurse"]) +
  `<text x="320" y="212" fill="#5B21B6" font-size="12.5">Patient: Mrs Deji, 62. Plan: four hours. Real time: five. Result: retina re-attached.</text>` +
  `<text x="320" y="236" fill="#2b2118" font-size="12.5">Odds Ade gave the team: about 30% that sight would return.</text>`);

// Figure 7: the journey map of places
const figMap = svg(640, 230, "Ade's journey through the places in the book", defs +
  box(10, 20, 98, 56, "#EDE9FE", ["Father's", "home"]) + arrow(108, 48, 120, 48) +
  box(122, 20, 98, 56, "#EDE9FE", ["Uncle Deji's", "house"]) + arrow(220, 48, 232, 48) +
  box(234, 20, 98, 56, "#EDE9FE", ["The streets", "and Jerry's"]) + arrow(332, 48, 344, 48) +
  box(346, 20, 98, 56, "#BBF7D0", ["Hotel gate", "Mr Nagoma"]) + arrow(444, 48, 456, 48) +
  box(458, 20, 98, 56, "#BBF7D0", ["Courtroom", "the verdict"]) +
  `<line x1="507" y1="76" x2="507" y2="118" stroke="#5B21B6" stroke-width="2.5" marker-end="url(#a)"/>` +
  box(458, 120, 98, 56, "#FDE68A", ["Medical", "school"]) + arrow(458, 148, 446, 148) +
  box(346, 120, 98, 56, "#FDE68A", ["Own hospital", "for the blind"]) + arrow(346, 148, 334, 148) +
  box(234, 120, 98, 56, "#DDD6FE", ["Prison", "Jimmy, Jerry"]) + arrow(234, 148, 222, 148) +
  box(122, 120, 98, 56, "#DDD6FE", ["Hospital ward", "Mrs Deji sees"]) +
  `<text x="320" y="208" fill="#5B21B6" font-size="12.5">Low points are purple-blue, rescue is green, success is gold.</text>`);

export default {
  chapters: [
    {
      id: "close-reading-5-7",
      hero: HERO["close-reading-5-7"],
      title: "Close Reading, Part One: Chapters 5 to 7",
      goal: "After this chapter you can give the detail examiners ask about in the orphanage, Jerry's house, the hotel gate and the courtroom, and name every person in the trial.",
      blocks: [
        { t: "fig", svg: figRoad, cap: "Chapter 5 in one picture: the road from eviction to the hotel gate." },
        { t: "h", x: "Chapter 5: Through the Milestone" },
        { t: "p", x: "Ade learns that no one, not even his uncle, would defend him, and he sees the moment as the best teacher life has given him. Rejected, he walks the city for hours. Mr Fredrick's flat has been let to strangers, and the agent does not know who Mr Fredrick is. Ade then tries small restaurants, shops and hotels for work. Each answer is the same polite refusal: they are not hiring now." },
        { t: "p", x: "Tired and hungry, he stops at a big building with a flower garden and a sign in golden letters: //Pathfinder Orphanage//. The name rings a bell. His father once told him how he met Ade's mother at a branch of this home, where she grew up. Ade sits on a bench and thinks that his father meeting his mother here was no mere coincidence. He reads his own suffering as a 'process' that leads to a 'purpose', and he decides not to give up on the process. He resolves to turn every bad thing he has lived through into a reason to prevent the same pain for others." },
        { t: "p", x: "Just as he rises to leave, a Honda with tinted windows stops. The driver is **Jerry**, his secondary-school friend. Jerry takes him to a house with cream walls and black sofas, feeds him spaghetti, and asks why Ade's uncle called him a drug dealer. Ade tells the story of the cocaine in his bag and the missing golden **bracelet**. Jerry answers lightly, then reveals that he is a cocaine dealer and an armed robber who does 'strategic robbery', and he offers Ade a place in the gang." },
        { t: "kp", title: "Why Ade says no", items: [
          "He asks Jerry to turn over a new leaf; Jerry asks why he should water a young plant when a mature tree is already offering fruit.",
          "Ade says easy success is a false picture and that every challenge prepares a person for the success he wants.",
          "He quotes Norman Cousins: the tragedy of life is what we let die inside us while we live.",
          "Jerry reminds him that Ade always won the javelin throw at school and would not miss a target with a gun. Ade rebukes him.",
          "At the door, a gun is pressed to Ade's head. Jerry orders his men to set him free."
        ] },
        { t: "p", x: "Ade runs for miles into the night and reaches a three-storey building with a white fence and a flickering light. It is a hotel. He hides behind the gate pillar, turns on the recorder of his phone to sing away his fear, and is startled when a huge man leaves the gate and gets into a car. Ade overhears him say that **Dominic Otche** has done his part and that everyone has been paid. The driver calls him 'the smart killer'. Ade falls asleep. Chapter 5 ends here." },
        { t: "h", x: "Chapter 6: Gratitude" },
        { t: "p", x: "At about 6:30 in the morning a gateman with a torch wakes him with the words 'Hey, Slumber.' He checks Ade's bag, finds only clothes, and softens when Ade says he is an orphan named Ade Deji. He gives him water and a bench. He teaches that the world is dangerous only because humans are in it, and that people, like books, should not be judged by their covers. He also quotes the Yoruba saying about closing your eyes to the bad ones: you might miss the good ones passing." },
        { t: "table", head: ["Fact about Mr Nagoma", "Detail"], rows: [
          ["Full name", "Nagoma Maikasua"],
          ["Home state", "Katsina State"],
          ["'Nagoma' means", "The tenth child"],
          ["'Maikasua' means", "A child born on a market day (it is his father's name)"],
          ["Real job", "Driver to Mrs Bunmi, who owns the hotel; he is also her mentee"],
          ["Why he is at the gate", "The gateman left because of threats while the trial went on"],
          ["His own business", "About 1,500 chickens and a water factory"],
          ["His offer to Ade", "Work at the water factory for now"],
          ["Breakfast", "Akara in bread, bought from a woman who brings it each morning"]
        ], cap: "Mr Nagoma at a glance. These details are the ones questions are built from." },
        { t: "p", x: "Mr Nagoma tells Ade that Mrs Bunmi is in prison. She had a business deal with two friends. One died, and the other accused her of murder. He says she is 'a leader, not a boss'. Her words to him: if you take longer to achieve what others achieved, you are paying the price for future generations. He also explains that poultry needs trained hands: when the farm was new, inexperienced staff let more than 200 chickens die, and he has since promised to hire only experienced people. Ade prostrates to thank him, and Mr Nagoma laughs and says we all need to be reminded to value our culture." },
        { t: "tip", x: "Names carry meaning in this book. If a question asks what 'Nagoma' means, the answer is 'tenth child'. The question about 'Maikasua' has a different answer: a child born on a market day." },
        { t: "h", x: "Chapter 7: The Verdict" },
        { t: "fig", svg: figCourt, cap: "The courtroom. Learn the colours: red for the accusers, green for Mrs Bunmi's side." },
        { t: "p", x: "A female judge in a black robe and a curly wig enters, and the court is called to order. Mr Nagoma, sitting beside Ade, points out Mrs Bunmi, who stands at the defendant's table. He tells Ade that she lost her husband twenty years after her marriage, that her two children live abroad (one in the United Kingdom, one in Canada), and that she is in her mid-forties. Then he points at the 'wicked man, a liar' sitting a few rows ahead: Dominic." },
        { t: "kp", title: "How the trial opens", items: [
          "Barrister **Tony Otche** speaks for the prosecution. Barrister **Jide Bode** speaks for the defendant, Mrs Bunmi Akintunde.",
          "The charge: she poisoned and murdered a mutual friend at their last meeting. The complainant who reported it to the police is Dominic.",
          "The prosecutor questions Mrs Bunmi with closed questions. The defence objects; the judge overrules the objection.",
          "Key facts: she declined a waiter's help to serve the drink, and she had the drink replaced after the meeting, but she did not drink from it herself. Her lawyer says she does not drink alcohol and replaced it to keep the hotel's sales records right.",
          "The prosecutor calls Zani, a room-service worker, to the stand. Mr Nagoma cries out in surprise: Zani is his betrayal."
        ] },
        { t: "p", x: "When Dominic turns round, Ade recognises him at once. He is the man who walked out of the gate that night, and he is smiling at someone else's fall. Ade whispers to Mr Nagoma, 'Mr Dominic is the murderer.' Outside, Mr Nagoma recalls that, on the night in question, Zani had volunteered to guard the gate for him, so he was away. Ade has no proof but his memory. Then he remembers that he had wanted to record a song on his Nokia phone. They scroll through his voice records and find a muffled audio. Mr Nagoma fears it is too unclear and that they could be sued for calumny. They return to the court as Barrister Jide finishes his speech." },
        { t: "p", x: "When the judge asks if any relative or friend wants to speak, Ade stands up. He knows the risk but chooses conscience over fear: not speaking would hurt him more. He is sworn in, tells the court how he overheard Dominic and a friend, and the bailiff helps play the recording. The noise in the court rises, Dominic's face fills with shame and his fist clenches. Mr Nagoma runs to hug Ade. The judge delivers her verdict. The chapter closes with Ade's words: 'We had a victory at last.'" },
        { t: "trap", x: "Two people share the surname Otche. **Barrister Tony Otche** is the prosecutor. **Dominic Otche** is the man who plotted the murder. The book keeps them separate. Do not mix them up." },
        { t: "trap", x: "The recording is not clear at first. Ade is not sure he even switched the recorder on. Do not say he planned to record Dominic." },
        { t: "recap", items: [
          "Ch5: bracelet and cocaine accusation, orphanage, Jerry's offer, gun, escape, Dominic overheard.",
          "Ch6: gateman is Mr Nagoma, a driver who offers work; Mrs Bunmi is in prison.",
          "Ch7: Tony Otche prosecutes, Jide Bode defends, Zani betrays; Ade's recording wins."
        ] },
        { t: "mcq", items: [
          { q: "What did Mrs Deji say she was looking for when she found the powder in Ade's bag?", o: ["A golden bracelet", "A phone", "Money", "A book"], a: 0, why: "Ade later tells Jerry that she was looking for her missing golden bracelet." },
          { q: "What did Ade see on the sign above the orphanage entrance?", o: ["Pathfinder Orphanage in golden letters", "Hope Home in red", "Bethel House in white", "No sign"], a: 0, why: "The sign names Pathfinder Orphanage in bold, golden letters." },
          { q: "Which sport did Jerry say Ade was good at in school?", o: ["Javelin", "Football", "Boxing", "Swimming"], a: 0, why: "Jerry teases that a javelin champion would not miss a target with a gun." },
          { q: "What does 'Nagoma' mean in Mr Nagoma's culture?", o: ["The tenth child", "A market day child", "A gateman", "A hunter"], a: 0, why: "He tells Ade it means the tenth child." },
          { q: "Who prosecutes Mrs Bunmi?", o: ["Barrister Tony Otche", "Barrister Jide Bode", "Mr Dominic", "Mr Fredrick"], a: 0, why: "Tony Otche prosecutes; Jide Bode defends." },
          { q: "In which country does one of Mrs Bunmi's children live?", o: ["Canada", "Ghana", "Germany", "Australia"], a: 0, why: "One lives in the UK and the other in Canada." }
        ] }
      ]
    },
    {
      id: "close-reading-8-11",
      hero: HERO["close-reading-8-11"],
      title: "Close Reading, Part Two: Chapters 8 to 11",
      goal: "After this chapter you can explain the poisoning case, the adoption, Mrs Bunmi's marriage lessons, Jimmy's habit plan and the eye surgery, with the names and numbers questions use.",
      blocks: [
        { t: "h", x: "Chapter 8: The Written Words" },
        { t: "fig", svg: figCase, cap: "The case that put Mrs Bunmi in prison, in the order it happened." },
        { t: "p", x: "A few days after the trial, Mrs Bunmi hosts a meeting at her house with Ade, Mr Nagoma, Barrister Jide and about five hotel workers. She says her time in detention taught her to value liberty and to see the difference between genuine and conditional love. The lawyer calls her an epitome of hope and integrity. Mr Nagoma answers in Hausa with a phrase of thanks." },
        { t: "p", x: "From the conversation we learn what led to the detention. Mrs Bunmi, Miss Clara and Mr Dominic were members of the **De-Classic Group**, a conglomerate. As the largest shareholder, Mrs Bunmi was the chairperson. On the day, they met in the hotel's conference hall to celebrate a private contract worth millions of dollars. Her celebration wine could not be chilled, so she ordered chilled bottles from the hotel and promised to replace them. Dominic complained about the hotel servers, but Mrs Bunmi volunteered to serve the drinks herself. They parted in good health. Then Dominic phoned to say Miss Clara was dead on arrival at hospital, that she reacted strangely to the drink, and the doctor confirmed poison. He had Mrs Bunmi arrested, claiming she killed her friend to increase her shares." },
        { t: "p", x: "The defence found no evidence and no witnesses, not even among hotel workers. The first trial was adjourned and the case leaned towards Dominic. Ade's chance recording and his courage were, in his own words, 'nothing short of a miracle'. Mrs Bunmi thanks everyone: Mr Nagoma as a brother, the staff as her best family, and Barrister Jide for his work. She says Ade did not merely save her life: he restored her reputation." },
        { t: "kp", title: "Barrister Jide's speech", items: [
          "Whatever we do affects others, including people we may never know.",
          "We should fight corruption and correct bad characters, because a corrupt mind can destroy other people's dreams.",
          "Silence towards corruption lets it continue. One eagle can scatter a peaceful gathering of chicks.",
          "We should love our neighbours, and correcting or advising them is one way to do it. Pity is what we show when we see woe come to them if they refuse to listen.",
          "When a soul is saved many are favoured; when a soul is killed, dreams are altered, such as those of a future author or a voice for the voiceless."
        ] },
        { t: "p", x: "Ade answers that if he had not acted, his conscience would have wounded him for years. When Mrs Bunmi asks him to tell his story, he is overwhelmed and cries. She stops him gently, says Mr Nagoma had told her everything, and asks to adopt him. Ade accepts. The legal process of adoption begins at once, with signatures from Ade, Mr Nagoma and Mrs Bunmi. A list of recommended books is bought, and a week later Ade is in classes to prepare for his renewed academic pursuit. A few months later he is admitted to one of the best universities in Nigeria to study medicine and surgery. After graduating and his induction, he continues as agreed with his new mother until he becomes a licensed ophthalmologist, then founds a private hospital that later becomes a subsidiary of a large healthcare group in which he holds significant shares." },
        { t: "h", x: "Chapter 9: The Four Letters of 'Love'" },
        { t: "p", x: "One Saturday morning Mrs Bunmi, Mr Nagoma and Ade set out to visit a prison and extend care to prisoners. They are still celebrating a recent achievement: the hospital is newly complete, built on a mission beyond its walls. Before they leave, Mrs Bunmi takes down a framed picture of Ade's graduation, and says the beauty of life is in a well-fulfilled purpose. In the car, she says that giving does not depend on having excess, and that asking 'How are you?' with love tells a person they have not been forgotten." },
        { t: "fig", svg: figSeed, cap: "Mrs Bunmi's picture of love: water cannot turn an apple seed into an orange." },
        { t: "kp", title: "What the car conversation teaches", items: [
          "Marriage is a lifetime, unlike a four-year degree: you can change a course, but a wrong marriage can destroy your peace.",
          "Use singlehood to prepare for your desire, not just to wait for it.",
          "The best husband or wife is not flawless, but is aware of and prepared to tolerate the other's flaws.",
          "Love is chosen and practised, not only felt. Emotion fades, and pity is often mistaken for love.",
          "Love all your neighbours, but you do not marry all your neighbours; only the flower that fits the vase belongs there.",
          "A man Ade heard on a podcast wrote the qualities he wanted in a wife and practised them himself first."
        ] },
        { t: "p", x: "At the supermarket a sign quoted in the name of Steve Jobs reads: eat your food like medicine so that you do not eat medicine as food. Ade recalls a Yoruba saying about pounding yam in a leaf and cooking soup in a nutshell: those who are meant to be filled will be, and the lesson is that many truths are ignored for their simplicity." },
        { t: "p", x: "Back in the car, Ade admits he once had a girlfriend in SS3 after the exams, because of friends' influence. A friend dared him to approach a girl and fetched her contact on paper. Ade approached her the next day to prove he was brave. The relationship ended within a month when their results came out, and he ended it after his mentor warned him. Mrs Bunmi calls this 'environmental influence' and names the early years the **Formative Phase**. She adds that temptation should strengthen rather than bring you down, and that the stage of focus is the stage to build potential." },
        { t: "p", x: "At a red light a boy sells oranges, and a girl with a bowl on her head looks very like Similoluwa. She approaches the car calling out cold drinks and Ade recognises her. 'Brother Ade!' she cries and drops her bowl. It is **Simi**, his cousin sister. He embraces her warmly and introduces her. Mrs Bunmi invites her into the car, and Simi agrees to come along on the prison visit." },
        { t: "h", x: "Chapter 10: The Cost of Freedom" },
        { t: "p", x: "At the prison they pass a checkpoint, show IDs and sign waivers. Two officers receive them: **Officer Otche**, who is fair-skinned and speaks first, and **Officer Duke**, who guides the visit. No videos or pictures are allowed, and tins and cans are removed from the gifts because inmates could use them as weapons. In the first cell room are four men in light blue: **Tope** (towering, fashion design), **Jimmy** (quiet, an artist), **Emeka** (humorous) and **Bayo** (reserved). Mrs Bunmi admires a drawing titled //Home Away from Home// with a padlock and a key, drawn by Jimmy the day he was reminded he would soon leave. He was sentenced to 15 years for possession of cocaine with intent to distribute." },
        { t: "fig", svg: figHabit, cap: "Ade's advice to Jimmy: a habit is replaced, not fought." },
        { t: "p", x: "Ade secretly shows Jimmy his ID as a doctor, and Jimmy confides that a little of the drug is still smuggled in. Ade says it is an addiction, a habit seated in the mind, and that changing the environment and avoiding triggers is not enough. He points out that Jimmy keeps saying the word 'cocaine' even as he says he does not want it, and the brain keeps processing it. So he should say what he wants, not what he does not want. Instead of 'I don't want cocaine', he should say 'I want to do more exercise', because exercise also produces dopamine. He should write the bad effects on one paper and burn it, write the good effects on another and read them aloud each day. Ade replaced film-watching with reading in the same way. Jimmy is happy and they pray together before Ade hurries on to catch up with his family." },
        { t: "p", x: "Moved by the faces behind the rails, Ade asks himself what message he will send out when he gets out there; an inmate answers with Gandhi's words that freedom is never dear at any price. In a special holding wing for high-risk profiles they meet a towering man with an unkempt afro who sits on the floor facing the wall. His bare back has healing scars and his left leg, damaged by bullets, shows circular scars and sutures. His gang members were dead on arrival at the hospital. He speaks only to his lawyer and will face trial on Monday. When Ade asks if he can still walk, the man stands with difficulty and turns. It is **Jerry**. He weeps: 'I failed my generation. I have killed my potential, all for the sake of my greed.' Simi hands the last gifts to Officer Duke, who throws them into the cell. Jerry falls and cries, 'Had I known!' The visit is over." },
        { t: "h", x: "Chapter 11: Collision" },
        { t: "p", x: "Simi walks Ade into their new home and weeps as she explains. Her mother has retinal detachment after a complicated surgery for **endophthalmitis**; the doctor was careless and the detachment affected both eyes. It has been almost a month since she lost her sight, and she worsened because they could not afford a second surgery. Mrs Deji's firm, her drink business, is afloat on loans and its management left her bankrupt. Simi says her father is now struggling with addiction and may be on the streets. David is abroad on a scholarship and has not called or texted." },
        { t: "kp", title: "The medical story in plain words", items: [
          "Endophthalmitis is a serious infection inside the eye that can cause permanent sight loss if treated wrongly.",
          "Before the first operation, the doctor told them there was a 60% chance of full vision and a 40% chance she would not recover it.",
          "For a while her sight was blurry, then swelling and floaters came. She later lost sight in both eyes, which the family took as the 40%.",
          "Only later did they learn it was retinal detachment, and the doctor said it was irreversible because they delayed treatment.",
          "Ade did a B-scan (ultrasound). It showed the retina separated from the pigment layer under it in both eyes."
        ] },
        { t: "fig", svg: figTeam, cap: "The team Ade gathered for Mrs Deji's operation." },
        { t: "p", x: "Ade tells Simi that her mother will see again, though he is not sure it is true, and asks her to keep it a secret throughout the surgery. Simi kneels and begs forgiveness for them all; Ade tells her that her mother is his mother just as her father is his uncle. He briefs the team on a 62-year-old patient with a complex retinal detachment and says they face a 30% chance of vision restoration. The strategies include scleral buckling, vitreous removal, membrane peeling and choice of gas tamponade. Dr Eze handles patient education and consent while Ade keeps his contact with the family to a minimum; the family believes Dr Eze is the angel sent to them." },
        { t: "p", x: "The operation takes an hour longer than the planned four hours but succeeds: the retina is re-attached and complications are prevented. In the recovery room Mrs Deji talks, her vital signs are stable, but there is no evidence yet of light perception. On the way to the ward Simi stops the stretcher; Ade's memories of his father's death, and the story of how his mother died shortly after giving birth to him, flood his mind. Mrs Deji speaks and recognises Simi's voice. In the ward Uncle Deji and Ade meet, and Uncle Deji weeps and embraces him. Over the next month her sight returns. When she hears 'Brother Ade' and learns the surgeon was Ade, she says she is sorry. Ade replies that she acted according to her perspective and thanks her for the pain, which contributed to his growth." },
        { t: "p", x: "Mr Nagoma tells Ade that beyond grades and achievements he has done the greatest thing: he brought hope back to the same home that cut the bond of family that held him. He calls Ade a transgenerational blessing. Uncle Deji says, 'I wish I had helped!' Back in his office, Ade receives a message from someone who says he has been consistent in building new habits and feels a renewed sense of purpose. The sender is not named in the passage, but the habit theme points to Jimmy. Ade smiles, looks at the ceiling and drifts into a nap, and the story ends." },
        { t: "tip", x: "When a question asks how Ade handles revenge, remember that he never chooses it. He helps the same woman who hurt him, keeps the surgery a secret from the family, and forgives her. That is how forgiveness shows in action." },
        { t: "trap", x: "Dr Eze is the family's 'angel', but Ade is the lead surgeon. Do not credit the operation to Dr Eze alone." },
        { t: "trap", x: "The odds change. The first doctor gave 60% for recovery and 40% against. Ade tells his team that there is about a 30% chance of vision restoration. Match the number to the person." },
        { t: "recap", items: [
          "Ch8: De-Classic Group, the celebration, Clara's death, adoption, medicine, ophthalmologist.",
          "Ch9: love picture, Formative Phase, Simi hawks drinks.",
          "Ch10: Jimmy and the replacement rule; Jerry in the high-risk wing.",
          "Ch11: endophthalmitis, retinal detachment, team, forgiveness, message from Jimmy."
        ] },
        { t: "mcq", items: [
          { q: "Which company group did Mrs Bunmi, Miss Clara and Mr Dominic belong to?", o: ["De-Classic Group", "Pathfinder Group", "Eagle Group", "Gold Star Group"], a: 0, why: "Mrs Bunmi was its chairperson and largest shareholder." },
          { q: "Why did Mrs Bunmi order chilled drinks from the hotel?", o: ["Her celebration wine could not be refrigerated", "The hotel had run out", "She did not trust the servers", "Dominic asked her to"], a: 0, why: "She promised to replace them with the ones she had brought." },
          { q: "What does Mrs Bunmi call the early stage of life when people are most easily influenced?", o: ["The Formative Phase", "The Golden Age", "The Training Stage", "The First Steps"], a: 0, why: "She names it the Formative Phase." },
          { q: "In Mrs Bunmi's picture, what does the water stand for?", o: ["Love", "Money", "Time", "Prayer"], a: 0, why: "Water is love; the fruit stands for other essential qualities." },
          { q: "What was the title of Jimmy's drawing?", o: ["Home Away from Home", "Freedom Soon", "Locked Out", "The Key"], a: 0, why: "It shows a padlock with a key inserted." },
          { q: "How long was Jimmy's sentence?", o: ["15 years", "5 years", "20 years", "Life"], a: 0, why: "He was convicted for cocaine possession with intent to distribute." },
          { q: "What replaces 'I don't want cocaine' in Ade's advice?", o: ["I want to do more exercise", "I want to sleep", "I want to be rich", "I want to forget"], a: 0, why: "Name the new habit you want." },
          { q: "What did the B-scan show?", o: ["Complete retinal detachment in both eyes", "A brain tumour", "A broken eye socket", "Cataracts"], a: 0, why: "The retina had separated from the underlying pigment layer." },
          { q: "How long was the surgery planned to take?", o: ["Four hours", "Two hours", "Six hours", "One hour"], a: 0, why: "It ran an extra hour." },
          { q: "What does the message Ade reads in his office say?", o: ["The sender has built new habits and found a renewed purpose", "Mrs Deji has left the hospital", "Jerry has been freed", "The hospital has lost money"], a: 0, why: "The sender thanks Ade and says his impact will bless his generation." }
        ] }
      ]
    },
    {
      id: "lessons-map",
      hero: HERO["lessons-map"],
      title: "Lessons, Sayings and Who Said Them",
      goal: "After this chapter you can match every major lesson and saying in chapters 5 to 11 to the speaker and the scene.",
      blocks: [
        { t: "fig", svg: figMap, cap: "Ade's journey from his father's home to the hospital ward, place by place." },
        { t: "table", head: ["Saying or lesson", "Said by", "Where"], rows: [
          ["Do not judge a person by his cover", "Mr Nagoma", "Ch 6, hotel gate"],
          ["Close your eyes to the bad and you may miss the good (Yoruba)", "Mr Nagoma, Ade", "Ch 6"],
          ["Everything will be okay in the end (John Lennon)", "Mr Nagoma", "Ch 6, repeated in Ch 8"],
          ["The tragedy of life is what dies inside us while we live (Norman Cousins)", "Ade", "Ch 5, to Jerry"],
          ["A leader, not a boss", "Mr Nagoma about Mrs Bunmi", "Ch 6"],
          ["Silence towards corruption lets it grow", "Barrister Jide", "Ch 8"],
          ["Love your neighbours, but do not marry all of them", "Mrs Bunmi, Mr Nagoma", "Ch 9"],
          ["Eat your food like medicine (sign credited to Steve Jobs)", "A supermarket sign", "Ch 9"],
          ["Pounding yam in a leaf and cooking soup in a nutshell (Yoruba)", "Ade recalls it", "Ch 9"],
          ["You do not fight a habit, you change it", "Ade", "Ch 10, to Jimmy"],
          ["Freedom is never dear at any price (Mahatma Gandhi)", "An inmate", "Ch 10"],
          ["You are a transgenerational blessing", "Mr Nagoma", "Ch 11"],
          ["She acted according to her perspective", "Ade about Mrs Deji", "Ch 11"]
        ], cap: "Sayings and where they come from. Questions often ask for the speaker or the chapter." },
        { t: "compare", left: { title: "Three who chose wrongly", items: ["Jerry: greed and crime; ends injured in prison", "Dominic: lies and murder; exposed in court", "Zani: betrayal for a price; exposed in court"] }, right: { title: "Three who chose rightly", items: ["Ade: refuses crime, speaks the truth", "Mr Nagoma: kindness and humility", "Mrs Bunmi: integrity and generosity"] } },
        { t: "kp", title: "Cause and effect in the second half", items: [
          "Ade refuses Jerry, so he runs to the hotel gate and overhears Dominic.",
          "Ade shares water and a bench with a kind gateman, so he meets Mrs Bunmi's family.",
          "Ade's phone recorder was on by accident, so the truth reaches the court.",
          "Ade speaks up, so Mrs Bunmi is cleared and adopts him.",
          "Ade studies medicine, so he can later save Mrs Deji's sight.",
          "Ade forgives, so the family bond is mended."
        ] },
        { t: "tip", x: "A good answer to 'what happens because of ...' has three parts: the event, the person, and what it leads to. Use the cause-and-effect list as your model." },
        { t: "recap", items: [
          "Sayings come from Mr Nagoma, Ade, Barrister Jide, Mrs Bunmi and Jimmy's lesson.",
          "Three chose wrongly and three chose rightly.",
          "Every rescue grows from a small act of honesty or kindness."
        ] },
        { t: "mcq", items: [
          { q: "Who quotes Norman Cousins to Jerry?", o: ["Ade", "Mr Nagoma", "Mrs Bunmi", "Jimmy"], a: 0, why: "Ade says it while rejecting Jerry's offer." },
          { q: "Who describes Mrs Bunmi as 'a leader, not a boss'?", o: ["Mr Nagoma", "Barrister Jide", "Ade", "Simi"], a: 0, why: "He says so in Chapter 6." },
          { q: "Who gives the speech comparing silence about corruption to an eagle among chicks?", o: ["Barrister Jide", "Mr Nagoma", "Mrs Bunmi", "The judge"], a: 0, why: "It is part of Barrister Jide's speech in Chapter 8." },
          { q: "Who calls Ade 'a transgenerational blessing'?", o: ["Mr Nagoma", "Dr Eze", "Simi", "Uncle Deji"], a: 0, why: "He says it after the surgery." },
          { q: "Which chapter has the supermarket sign about food and medicine?", o: ["Chapter 9", "Chapter 6", "Chapter 3", "Chapter 11"], a: 0, why: "It appears on the trip to the prison." },
          { q: "Whose gift scatters on the floor of Jerry's cell?", o: ["Simi's", "Mr Nagoma's", "Mrs Bunmi's", "Ade's"], a: 0, why: "Simi hands the last gift items to Officer Duke, who throws them into the cell." }
        ] }
      ]
    },
    {
      id: "names-and-numbers",
      hero: HERO["names-and-numbers"],
      title: "Names, Numbers and Spot-the-Difference",
      goal: "After this chapter you can answer quickly on who, where, how many and which, and avoid the traps where two names or numbers look alike.",
      blocks: [
        { t: "table", head: ["Number or name", "What it refers to"], rows: [
          ["Eight A's and a B", "Ade's WAEC result"],
          ["About nine months", "Uncle Deji's business trip abroad"],
          ["6:30 a.m.", "When Mr Nagoma wakes Ade"],
          ["1,500", "Mr Nagoma's chickens"],
          ["Twenty years", "Mrs Bunmi's marriage before her husband died"],
          ["Mid-forties", "Mrs Bunmi's age"],
          ["15 years", "Jimmy's sentence"],
          ["62", "Mrs Deji's age"],
          ["60% and 40%", "The first doctor's odds for her sight"],
          ["30%", "Ade's odds for restoring her sight"],
          ["Four hours plus one", "Planned and actual surgery time"]
        ], cap: "Numbers in the book. Cover the right column and test yourself." },
        { t: "table", head: ["These look alike", "Keep them apart"], rows: [
          ["Tony Otche and Dominic Otche", "Tony prosecutes; Dominic is the plotter"],
          ["Officer Otche and Barrister Otche", "Officer Otche is a prison officer; Tony is a lawyer"],
          ["Dr Amaka and Amaka the friend", "Dr Amaka is a retina specialist on the team"],
          ["Mrs Deji and Mrs Bunmi", "Mrs Deji hurts and is healed; Mrs Bunmi rescues and adopts"],
          ["Jerry and Jimmy", "Jerry is the robber from school; Jimmy is the prison artist"],
          ["Dr Eze and Ade", "Dr Eze is the family's 'angel'; Ade is the lead surgeon"]
        ], cap: "Pairs that cause wrong answers." },
        { t: "trap", x: "Mr Nagoma's age appears as 36 when Ade first learns about Mrs Bunmi, but the text later calls him about fifty in Chapter 9. If a question asks his age, check your own copy and the exact page." },
        { t: "tip", x: "Read your question for the person first, then the place, then the number. Most wrong answers come from choosing a right fact about the wrong person." },
        { t: "recap", items: [
          "Learn the numbers table: 15, 62, 60, 40, 30, 1,500.",
          "Keep the Otche names, the Amaka names and the J names apart.",
          "Check your own copy for small details such as ages."
        ] },
        { t: "mcq", items: [
          { q: "How many chickens does Mr Nagoma say he has?", o: ["About 1,500", "About 150", "About 5,000", "About 500"], a: 0, why: "He also owns a water factory." },
          { q: "Which officer guides the family through the prison?", o: ["Officer Duke", "Officer Otche", "Officer Jide", "Officer Tope"], a: 0, why: "Officer Otche checks IDs; Officer Duke leads the visit." },
          { q: "Who is Dr Amaka?", o: ["A retina specialist", "An anaesthesiologist", "A nurse", "A lawyer"], a: 0, why: "She is on Ade's surgical team." },
          { q: "What does Mrs Deji's first doctor say about her chance of regaining sight?", o: ["60% yes, 40% no", "100% yes", "30% yes", "50% yes"], a: 0, why: "The family later feels they got the 40%." },
          { q: "Who is Dr John Kayode?", o: ["A surgical nurse practitioner", "A judge", "An anaesthesiologist", "A pharmacist"], a: 0, why: "He is one of the surgical team members." },
          { q: "Who volunteered to secure the hotel gate for Mr Nagoma on the night Ade slept there?", o: ["Zani", "Simi", "Amaka", "Jerry"], a: 0, why: "Mr Nagoma recalls it when he sees Zani in court." }
        ] }
      ]
    }
  ]
};
