export default {
  id: "crs",
  subject: "CRS",
  title: "Christian Religious Studies",
  color: "#9A3412",
  tint: "#FFEDD5",
  tagline: "JAMB UTME CRS in key points: from Genesis to the early church, the prophets and Christian living, with timelines, lists and exam-style questions.",
  chapters: [
    {
      id: "creation-fall",
      title: "Creation, the Fall and Early Humanity",
      goal: "After this chapter you can describe God's work of creation, the first sin and its results, and the stories of Cain and Abel, Noah and Babel.",
      blocks: [
        { t: "p", x: "The Bible begins with God as the maker of everything. Genesis 1 to 3 teaches who God is, who human beings are, and how sin entered the world. The chapters that follow (Genesis 4 to 11) show how sin spread and how God still showed mercy." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The seven days of creation in Genesis 1: light, sky, land and plants, sun moon and stars, fish and birds, animals and people, rest"><rect x="6" y="6" width="628" height="288" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="19" y="24" width="140" height="106" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="89" y="54" font-size="16" font-weight="bold" fill="#9A3412">DAY 1</text><text x="89" y="84" font-size="15" fill="#2b2118">Light</text><rect x="173" y="24" width="140" height="106" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="243" y="54" font-size="16" font-weight="bold" fill="#9A3412">DAY 2</text><text x="243" y="84" font-size="15" fill="#2b2118">Sky</text><text x="243" y="106" font-size="13" fill="#8a7a66">(firmament)</text><rect x="327" y="24" width="140" height="106" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="397" y="54" font-size="16" font-weight="bold" fill="#9A3412">DAY 3</text><text x="397" y="84" font-size="15" fill="#2b2118">Land, seas</text><text x="397" y="106" font-size="15" fill="#2b2118">and plants</text><rect x="481" y="24" width="140" height="106" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="551" y="54" font-size="16" font-weight="bold" fill="#9A3412">DAY 4</text><text x="551" y="84" font-size="15" fill="#2b2118">Sun, moon</text><text x="551" y="106" font-size="15" fill="#2b2118">and stars</text><rect x="96" y="160" width="140" height="106" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="166" y="190" font-size="16" font-weight="bold" fill="#9A3412">DAY 5</text><text x="166" y="220" font-size="15" fill="#2b2118">Fish and</text><text x="166" y="242" font-size="15" fill="#2b2118">birds</text><rect x="250" y="160" width="140" height="106" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="320" y="190" font-size="16" font-weight="bold" fill="#9A3412">DAY 6</text><text x="320" y="220" font-size="15" fill="#2b2118">Land animals</text><text x="320" y="242" font-size="15" fill="#2b2118">and humans</text><rect x="404" y="160" width="140" height="106" rx="12" fill="#9A3412" stroke="#9A3412" stroke-width="3"/><text x="474" y="190" font-size="16" font-weight="bold" fill="#FFEDD5">DAY 7</text><text x="474" y="220" font-size="15" fill="#FFFFFF">God rests</text><text x="474" y="242" font-size="15" fill="#FFFFFF">(Sabbath)</text></g></svg>`, cap: "The order of creation in Genesis 1. Days 1 to 3 make the spaces; days 4 to 6 fill them." },
        { t: "kp", title: "Key points: creation (Genesis 1 and 2)", items: [
          "God created the heavens and the earth by his word; everything he made was called **good**, and human beings were made last (Gen 1:31).",
          "Human beings were made in the **image of God** (Gen 1:26-27) and were given authority to care for the earth (Gen 1:28).",
          "Genesis 2 tells the story again from the human side: God formed man from the dust and breathed life into him (Gen 2:7).",
          "God planted the garden in **Eden**, with the tree of life and the tree of the knowledge of good and evil in it (Gen 2:8-9).",
          "Man was told he could eat from every tree except the tree of the knowledge of good and evil (Gen 2:16-17).",
          "God made a helper for the man by forming the woman from his rib, and this is the root of marriage (Gen 2:21-24).",
          "God blessed the seventh day and made it holy, the origin of the **Sabbath** (Gen 2:2-3)."
        ] },
        { t: "def", term: "Image of God", x: "The special place of human beings in creation: they can think, choose, speak and relate to God, and so they must be treated with respect." },
        { t: "h", x: "The Fall (Genesis 3)" },
        { t: "steps", title: "How the first sin happened", items: [
          "The **serpent** questioned what God had said and told the woman she would not die (Gen 3:1-5).",
          "The woman saw that the fruit looked good, ate it and gave some to her husband, who also ate (Gen 3:6).",
          "Their eyes opened, they felt shame, sewed leaves for clothing and hid from God (Gen 3:7-8).",
          "God questioned them; the man blamed the woman and the woman blamed the serpent (Gen 3:9-13).",
          "God passed judgement and then expelled them from the garden (Gen 3:23-24)."
        ] },
        { t: "table", head: ["Who", "Result of the Fall"], rows: [
          ["The serpent", "Cursed above all animals; enmity between its offspring and the woman's offspring (Gen 3:14-15)"],
          ["The woman", "Pain in childbearing; her husband would rule over her (Gen 3:16)"],
          ["The man", "The ground cursed; hard work for food; return to dust at death (Gen 3:17-19)"],
          ["Both", "Shame, broken fellowship with God, and loss of the garden and the tree of life (Gen 3:23-24)"]
        ], cap: "Consequences of the first disobedience" },
        { t: "h", x: "Cain, Noah and Babel" },
        { t: "kp", title: "Key points: after Eden", items: [
          "**Cain and Abel** (Gen 4): Cain, a farmer, and Abel, a shepherd, brought offerings; God accepted Abel's. Cain became angry and killed his brother (Gen 4:8). He was driven out to wander (Gen 4:12-16).",
          "**Noah** (Gen 6-9): the earth was full of violence, but Noah found favour with God (Gen 6:8). He built the ark; his wife, his three sons Shem, Ham and Japheth and their wives went in with the animals.",
          "The rain fell forty days and forty nights (Gen 7:12). A dove returned with an olive leaf (Gen 8:11). Noah built an altar after leaving the ark (Gen 8:20).",
          "God made a covenant never again to destroy the earth by flood, with the **rainbow** as its sign (Gen 9:11-17).",
          "**Babel** (Gen 11:1-9): people built a city and a tower to make a name for themselves; God confused their language and scattered them."
        ] },
        { t: "trap", x: "Do not mix up the two sons. **Cain** (the farmer) killed **Abel** (the shepherd), not the other way round. Also, the sign of the covenant with Noah is the rainbow; the sign of the covenant with Abraham is circumcision." },
        { t: "jamb", x: "Typical items: what God created on a given day, the meaning of the image of God, the punishment given to the serpent, the woman and the man, who killed whom, the sign of the covenant with Noah, and why God scattered the people at Babel." },
        { t: "recap", items: ["God made all things good; people bear his image.", "Disobedience in Eden brought shame, pain, toil, death and exile.", "Cain killed Abel; Noah was saved from the flood; the rainbow is the sign.", "At Babel pride led to confusion of languages."] },
        { t: "mcq", items: [
          { q: "On which day did God create human beings?", o: ["The fifth day", "The sixth day", "The seventh day", "The third day"], a: 1, why: "Land animals and humans were made on the sixth day (Gen 1:24-31)." },
          { q: "The first murder in the Bible was committed by", o: ["Cain", "Lamech", "Esau", "Ham"], a: 0, why: "Cain killed his brother Abel (Gen 4:8)." },
          { q: "The sign of God's promise to Noah not to destroy the earth by flood was", o: ["circumcision", "the rainbow", "the Sabbath", "the ark"], a: 1, why: "God set the rainbow in the clouds as the sign (Gen 9:13)." },
          { q: "As a result of the Fall, the ground was cursed and the man had to", o: ["leave his wife", "work hard for his food", "live in the ark", "build a tower"], a: 1, why: "Toil and sweat for food came with the curse on the ground (Gen 3:17-19)." },
          { q: "The builders of the tower of Babel were punished by", o: ["a flood", "fire from heaven", "confusion of their language", "slavery"], a: 2, why: "God confused their speech and scattered them (Gen 11:7-9)." }
        ] }
      ]
    },
    {
      id: "patriarchs",
      title: "The Patriarchs: Abraham, Isaac, Jacob and Joseph",
      goal: "After this chapter you can tell the story of God's promise to Abraham and follow it through Isaac, Jacob and Joseph to Israel's move into Egypt.",
      blocks: [
        { t: "p", x: "The patriarchs are the fathers of the nation of Israel. God called Abraham, promised him land, descendants and blessing, and repeated the promise to his son and grandson. Joseph's story explains how the family came to live in Egypt." },
        { t: "h", x: "Abraham" },
        { t: "kp", title: "Key points: Abraham (Genesis 12 to 25)", items: [
          "God called **Abram** to leave his country and his father's house for a land God would show him; he went at the age of seventy-five (Gen 12:1-4).",
          "The promise had three parts: a **land**, a **great nation** and **blessing for all families of the earth** (Gen 12:1-3).",
          "In the covenant of Genesis 15, God showed him the stars and promised descendants as many; Abraham believed, and this was counted to him as righteousness (Gen 15:5-6).",
          "In Genesis 17 his name was changed from Abram to **Abraham**, Sarai became **Sarah**, and **circumcision** became the sign of the covenant.",
          "**Isaac** was born when Abraham was a hundred years old (Gen 21:5). Hagar's son **Ishmael** had been born earlier (Gen 16; Gen 21).",
          "God tested Abraham by asking him to offer Isaac; at the last moment God stopped him and provided a ram (Gen 22:1-14).",
          "Abraham bought the cave of Machpelah as a burial place for Sarah (Gen 23). His nephew **Lot** chose the plain near Sodom (Gen 13; Gen 19)."
        ] },
        { t: "h", x: "Isaac and Jacob" },
        { t: "kp", title: "Key points: Isaac and Jacob", items: [
          "Abraham's servant found **Rebekah** as a wife for Isaac at a well (Gen 24).",
          "Rebekah bore twins, **Esau** (the elder, a hunter) and **Jacob** (a quiet man who stayed in the tents) (Gen 25:24-28).",
          "Esau sold his **birthright** to Jacob for a meal of stew (Gen 25:29-34).",
          "With Rebekah's help, Jacob tricked the blind Isaac into giving him the **blessing** meant for Esau (Gen 27).",
          "Jacob fled to Haran and on the way dreamed of a ladder reaching heaven at **Bethel**, where God renewed the promise (Gen 28:10-22).",
          "He worked for his uncle **Laban**: seven years for Rachel, but was given Leah first, then worked seven more for Rachel (Gen 29:15-30).",
          "On his return he wrestled with a man at **Peniel** and was renamed **Israel** (Gen 32:22-30). He was reconciled with Esau (Gen 33)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The twelve sons of Jacob grouped by mother: Leah, Bilhah, Zilpah and Rachel"><rect x="6" y="6" width="628" height="288" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="320" y="36" font-size="18" font-weight="bold" fill="#9A3412">Jacob (Israel): twelve sons</text><rect x="14" y="58" width="148" height="222" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="88" y="84" font-size="15" font-weight="bold" fill="#9A3412">Leah (wife)</text><text x="88" y="116" font-size="15" fill="#2b2118">Reuben</text><text x="88" y="142" font-size="15" fill="#2b2118">Simeon</text><text x="88" y="168" font-size="15" fill="#2b2118">Levi</text><text x="88" y="194" font-size="15" fill="#2b2118">Judah</text><text x="88" y="220" font-size="15" fill="#2b2118">Issachar</text><text x="88" y="246" font-size="15" fill="#2b2118">Zebulun</text><rect x="168" y="58" width="148" height="222" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="242" y="84" font-size="14" font-weight="bold" fill="#9A3412">Bilhah</text><text x="242" y="102" font-size="12" fill="#8a7a66">(Rachel's maid)</text><text x="242" y="142" font-size="15" fill="#2b2118">Dan</text><text x="242" y="168" font-size="15" fill="#2b2118">Naphtali</text><rect x="322" y="58" width="148" height="222" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="396" y="84" font-size="14" font-weight="bold" fill="#9A3412">Zilpah</text><text x="396" y="102" font-size="12" fill="#8a7a66">(Leah's maid)</text><text x="396" y="142" font-size="15" fill="#2b2118">Gad</text><text x="396" y="168" font-size="15" fill="#2b2118">Asher</text><rect x="476" y="58" width="148" height="222" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="550" y="84" font-size="15" font-weight="bold" fill="#9A3412">Rachel (wife)</text><text x="550" y="142" font-size="15" fill="#2b2118">Joseph</text><text x="550" y="168" font-size="15" fill="#2b2118">Benjamin</text></g></svg>`, cap: "Jacob's twelve sons by his two wives and their maids (Gen 29 and 30; Gen 35:16-18). Dinah was his daughter by Leah." },
        { t: "h", x: "Joseph" },
        { t: "steps", title: "Joseph's story in order (Genesis 37 to 50)", items: [
          "Jacob loved Joseph most and gave him a coat; Joseph's dreams made his brothers hate him (Gen 37:3-11).",
          "The brothers sold him to traders for twenty pieces of silver, and he was taken to Egypt (Gen 37:28).",
          "In Potiphar's house he did well, but Potiphar's wife accused him falsely and he was put in prison (Gen 39).",
          "In prison he explained the dreams of Pharaoh's cupbearer and baker (Gen 40).",
          "He explained Pharaoh's dreams of seven fat and seven thin cows: seven years of plenty and seven of famine (Gen 41:25-36). Pharaoh made him governor.",
          "In the famine his brothers came to buy grain; after testing them, Joseph revealed himself and forgave them (Gen 45).",
          "Jacob and his family settled in **Goshen** (Gen 46 to 47). Joseph told his brothers that God meant it for good (Gen 50:20)."
        ] },
        { t: "trap", x: "Do not confuse **Jacob's two names and two roles**: Jacob is the father, Israel is his new name; the twelve tribes come from his sons. Also, Joseph's sons Ephraim and Manasseh were later counted as tribes (Gen 48). And Esau, not Jacob, was the elder twin." },
        { t: "jamb", x: "Typical items: the three parts of the promise to Abraham, the sign of the covenant, the test of Abraham, who sold his birthright, where Jacob dreamed of the ladder, what Jacob was renamed, and the interpretation of Pharaoh's dreams." },
        { t: "recap", items: ["Abraham: called, promised land, nation and blessing; circumcision is the sign.", "Isaac was the son of promise; Jacob received the blessing and was renamed Israel.", "Jacob had twelve sons by four women.", "Joseph was sold, rose to governor of Egypt and saved his family in the famine."] },
        { t: "mcq", items: [
          { q: "God changed Abram's name to Abraham, which was part of", o: ["the covenant of circumcision", "the call at Haran", "the flood", "the test on the mountain"], a: 0, why: "The renaming came with the covenant and circumcision in Genesis 17." },
          { q: "Esau lost his birthright to Jacob because he", o: ["killed Abel", "sold it for a meal", "left Canaan", "worshipped idols"], a: 1, why: "He sold it for stew (Gen 25:29-34)." },
          { q: "Jacob was renamed Israel after he", o: ["dreamed of a ladder", "wrestled with a man at Peniel", "left Laban", "met Joseph in Egypt"], a: 1, why: "The wrestling at Peniel (Gen 32:22-30)." },
          { q: "Joseph was sold by his brothers for", o: ["thirty pieces of silver", "twenty pieces of silver", "a basket of grain", "a coat"], a: 1, why: "Twenty pieces of silver (Gen 37:28). Thirty is the price of Judas's betrayal." },
          { q: "Joseph's two sons, counted later as tribes, were", o: ["Reuben and Simeon", "Dan and Gad", "Ephraim and Manasseh", "Judah and Levi"], a: 2, why: "Ephraim and Manasseh, born in Egypt (Gen 41:50-52; Gen 48)." }
        ] }
      ]
    },
    {
      id: "moses-exodus",
      title: "Moses, the Exodus, the Covenant and the Ten Commandments",
      goal: "After this chapter you can narrate the call of Moses, the plagues, the Passover, the journey to Sinai and the Ten Commandments.",
      blocks: [
        { t: "p", x: "After Joseph, the Israelites multiplied in Egypt and a new king made them slaves. God raised **Moses** to lead them out, to make a covenant with them at Mount Sinai, and to prepare them for the promised land." },
        { t: "kp", title: "Key points: the birth and call of Moses (Exodus 1 to 4)", items: [
          "Pharaoh ordered that Hebrew baby boys be thrown into the Nile (Ex 1:22). Moses' mother hid him in a basket and his sister Miriam watched.",
          "**Pharaoh's daughter** found him, took him as her son and named him Moses; his own mother nursed him (Ex 2:1-10).",
          "As a man he killed an Egyptian who was beating a Hebrew and fled to **Midian**, where he married Zipporah, daughter of Jethro (Ex 2:11-22).",
          "At the **burning bush** on Mount Horeb, God called him to bring Israel out of Egypt and gave his name as I AM (Ex 3:1-14).",
          "Moses doubted himself, so God allowed his brother **Aaron** to speak for him (Ex 4:10-16)."
        ] },
        { t: "table", head: ["Plague", "What happened"], rows: [
          ["1. Blood", "The Nile turned to blood"],
          ["2. Frogs", "Frogs covered the land"],
          ["3. Lice (gnats)", "Tiny insects on people and animals"],
          ["4. Flies", "Swarms of flies, but not in Goshen"],
          ["5. Livestock disease", "Egyptian animals died"],
          ["6. Boils", "Sores on people and animals"],
          ["7. Hail", "Storm destroyed crops"],
          ["8. Locusts", "They ate what the hail had left"],
          ["9. Darkness", "Thick darkness for three days"],
          ["10. Death of the firstborn", "Led Pharaoh to let Israel go"]
        ], cap: "The ten plagues (Exodus 7 to 12)" },
        { t: "kp", title: "Key points: Passover and the Red Sea", items: [
          "Each Israelite household killed a lamb and put its blood on the doorposts; the angel of death **passed over** those houses (Ex 12:1-13). Unleavened bread was eaten and the feast is kept every year.",
          "Pharaoh let them go at night but then chased them with chariots; God opened a path through the **Red Sea** and the Egyptians were drowned (Ex 14).",
          "Miriam led the women in a song of praise (Ex 15:20-21)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eight stages of the exodus journey, from slavery in Egypt to Mount Nebo"><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#9A3412"/></marker></defs><rect x="6" y="6" width="628" height="288" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="19" y="24" width="140" height="96" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="89" y="48" font-size="17" font-weight="bold" fill="#9A3412">1</text><text x="89" y="72" font-size="14" fill="#2b2118">Slavery</text><text x="89" y="92" font-size="14" fill="#2b2118">in Egypt</text><rect x="173" y="24" width="140" height="96" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="243" y="48" font-size="17" font-weight="bold" fill="#9A3412">2</text><text x="243" y="72" font-size="14" fill="#2b2118">Burning bush:</text><text x="243" y="92" font-size="14" fill="#2b2118">Moses called</text><rect x="327" y="24" width="140" height="96" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="397" y="48" font-size="17" font-weight="bold" fill="#9A3412">3</text><text x="397" y="72" font-size="14" fill="#2b2118">Ten plagues</text><text x="397" y="92" font-size="14" fill="#2b2118">and Passover</text><rect x="481" y="24" width="140" height="96" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="551" y="48" font-size="17" font-weight="bold" fill="#9A3412">4</text><text x="551" y="72" font-size="14" fill="#2b2118">Crossing of</text><text x="551" y="92" font-size="14" fill="#2b2118">the Red Sea</text><rect x="19" y="170" width="140" height="96" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="89" y="194" font-size="17" font-weight="bold" fill="#9A3412">5</text><text x="89" y="218" font-size="14" fill="#2b2118">Marah, manna,</text><text x="89" y="238" font-size="14" fill="#2b2118">water from rock</text><rect x="173" y="170" width="140" height="96" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="243" y="194" font-size="17" font-weight="bold" fill="#9A3412">6</text><text x="243" y="218" font-size="14" fill="#2b2118">Mount Sinai:</text><text x="243" y="238" font-size="14" fill="#2b2118">law and covenant</text><rect x="327" y="170" width="140" height="96" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="397" y="194" font-size="17" font-weight="bold" fill="#9A3412">7</text><text x="397" y="218" font-size="14" fill="#2b2118">Spies sent;</text><text x="397" y="238" font-size="14" fill="#2b2118">40 years' wandering</text><rect x="481" y="170" width="140" height="96" rx="12" fill="#9A3412" stroke="#9A3412" stroke-width="3"/><text x="551" y="194" font-size="17" font-weight="bold" fill="#FFEDD5">8</text><text x="551" y="218" font-size="14" fill="#FFFFFF">Mount Nebo:</text><text x="551" y="238" font-size="14" fill="#FFFFFF">Moses dies</text></g><g stroke="#9A3412" stroke-width="3" fill="none"><line x1="159" y1="72" x2="171" y2="72" marker-end="url(#ar)"/><line x1="313" y1="72" x2="325" y2="72" marker-end="url(#ar)"/><line x1="467" y1="72" x2="479" y2="72" marker-end="url(#ar)"/><path d="M551,120 L551,145 L89,145 L89,168" marker-end="url(#ar)"/><line x1="159" y1="218" x2="171" y2="218" marker-end="url(#ar)"/><line x1="313" y1="218" x2="325" y2="218" marker-end="url(#ar)"/><line x1="467" y1="218" x2="479" y2="218" marker-end="url(#ar)"/></g></svg>`, cap: "The journey in eight stages, read left to right along each row." },
        { t: "h", x: "Sinai and the Ten Commandments" },
        { t: "kp", title: "Key points: the covenant at Sinai (Exodus 19 to 24)", items: [
          "In the wilderness God gave water at **Marah** (Ex 15:23-25), **manna** and quails (Ex 16) and water from the rock (Ex 17:1-7).",
          "Jethro advised Moses to appoint capable men as judges over groups of people (Ex 18).",
          "At Sinai God offered a covenant: Israel would be his treasured people if they obeyed him (Ex 19:3-6). The people agreed.",
          "The **Ten Commandments** were given (Ex 20:1-17; also Deut 5). The first four deal with duty to God, the last six with duty to neighbour.",
          "While Moses was on the mountain the people made a **golden calf** with Aaron's help (Ex 32). Moses broke the tablets, then interceded for the people.",
          "God gave plans for the **tabernacle** and the ark, so that he could dwell among his people (Ex 25 to 31)."
        ] },
        { t: "table", head: ["No.", "Commandment (in short)", "Concerns"], rows: [
          ["1", "No other gods before God", "God"],
          ["2", "No carved images", "God"],
          ["3", "Do not misuse God's name", "God"],
          ["4", "Keep the Sabbath day holy", "God"],
          ["5", "Honour father and mother", "Neighbour"],
          ["6", "Do not murder", "Neighbour"],
          ["7", "Do not commit adultery", "Neighbour"],
          ["8", "Do not steal", "Neighbour"],
          ["9", "Do not give false witness", "Neighbour"],
          ["10", "Do not covet", "Neighbour"]
        ], cap: "The Ten Commandments (Exodus 20:1-17)" },
        { t: "kp", title: "Key points: the end of Moses' work", items: [
          "Twelve spies explored Canaan; ten gave a fearful report, but **Joshua and Caleb** urged the people to trust God (Num 13 to 14). That generation was made to wander for forty years.",
          "Moses was not allowed to enter the land. He saw it from Mount Nebo and died there (Deut 34:1-5). **Joshua** was appointed to lead the people in."
        ] },
        { t: "mnem", x: "First FOUR commandments face UP to God; the last SIX face ACROSS to people." },
        { t: "trap", x: "The covenant with **Abraham** has circumcision as its sign; the covenant at **Sinai** is linked with the Law and the Ten Commandments; the covenant with **Noah** has the rainbow. Do not swap them. Also, Moses did not enter Canaan: Joshua did." },
        { t: "jamb", x: "Typical items: how Moses was saved as a baby, the meaning of Passover, the number and order of plagues, who spoke for Moses, the commandment on the Sabbath, what happened while Moses was on the mountain, and who succeeded Moses." },
        { t: "recap", items: ["Moses was saved in a basket, raised in Pharaoh's house, called at the burning bush.", "Passover and the Red Sea crossing freed Israel.", "At Sinai Israel received the covenant and the Ten Commandments.", "Moses died on Nebo; Joshua took over."] },
        { t: "mcq", items: [
          { q: "Who spoke on behalf of Moses before Pharaoh?", o: ["Aaron", "Joshua", "Jethro", "Caleb"], a: 0, why: "Aaron was Moses' spokesman (Ex 4:14-16)." },
          { q: "The last of the ten plagues on Egypt was", o: ["darkness", "locusts", "hail", "the death of the firstborn"], a: 3, why: "The death of the firstborn made Pharaoh let Israel go (Ex 12)." },
          { q: "The Israelites made a golden calf while Moses was", o: ["in Midian", "on Mount Sinai", "at the Red Sea", "in Egypt"], a: 1, why: "Moses was on the mountain receiving the law (Ex 32)." },
          { q: "The Passover was kept in memory of", o: ["the flood", "God passing over Israelite houses", "the giving of manna", "the building of the temple"], a: 1, why: "The angel passed over houses marked with lamb's blood (Ex 12)." },
          { q: "Which two spies urged Israel to enter Canaan?", o: ["Aaron and Hur", "Joshua and Caleb", "Dan and Gad", "Eli and Samuel"], a: 1, why: "Joshua and Caleb trusted God (Num 14:6-9)." }
        ] }
      ]
    },
    {
      id: "joshua-judges",
      title: "Joshua and the Judges",
      goal: "After this chapter you can describe how Joshua led Israel into Canaan and how the judges, such as Deborah, Gideon and Samson, delivered the people.",
      blocks: [
        { t: "p", x: "After Moses, **Joshua** led Israel across the Jordan to take the land. After Joshua's death the people had no king; God raised leaders called **judges** to rescue them from enemies, and the book of Judges shows the same cycle again and again." },
        { t: "kp", title: "Key points: Joshua", items: [
          "God told Joshua to be strong and courageous and to keep the law (Josh 1:6-9).",
          "**Rahab**, a woman of Jericho, hid two spies and was spared when the city fell (Josh 2; Josh 6:25).",
          "The priests carried the ark and the Jordan stopped flowing so Israel crossed on dry ground (Josh 3). Twelve stones were set up as a memorial (Josh 4).",
          "**Jericho** fell when the people marched round it for seven days and shouted (Josh 6).",
          "**Achan** kept some forbidden treasure from Jericho, and Israel lost the battle at Ai until his sin was dealt with (Josh 7).",
          "The Gibeonites tricked Joshua into a treaty by pretending to come from far away (Josh 9).",
          "At Shechem Joshua renewed the covenant: 'as for me and my house, we will serve the LORD' (Josh 24:15). He died at the age of 110 (Josh 24:29)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The cycle in the book of Judges: Israel sins, enemies oppress, people cry out, God sends a judge, land has peace"><defs><marker id="ar2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#9A3412"/></marker></defs><rect x="6" y="6" width="628" height="288" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><rect x="245" y="23" width="150" height="44" rx="10" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="320" y="51" font-size="14" font-weight="bold" fill="#9A3412">1. Israel sins</text><rect x="435" y="99" width="150" height="44" rx="10" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="510" y="127" font-size="14" font-weight="bold" fill="#9A3412">2. Enemies oppress</text><rect x="363" y="200" width="150" height="44" rx="10" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="438" y="228" font-size="14" font-weight="bold" fill="#9A3412">3. People cry out</text><rect x="127" y="200" width="150" height="44" rx="10" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="202" y="228" font-size="13" font-weight="bold" fill="#9A3412">4. God sends a judge</text><rect x="55" y="99" width="150" height="44" rx="10" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="130" y="127" font-size="14" font-weight="bold" fill="#9A3412">5. Land has peace</text><text x="320" y="146" font-size="15" fill="#2b2118">The cycle</text><text x="320" y="166" font-size="15" fill="#2b2118">repeats in Judges</text></g><g stroke="#9A3412" stroke-width="3" fill="none"><line x1="395" y1="45" x2="500" y2="97" marker-end="url(#ar2)"/><line x1="505" y1="143" x2="465" y2="198" marker-end="url(#ar2)"/><line x1="363" y1="222" x2="279" y2="222" marker-end="url(#ar2)"/><line x1="170" y1="198" x2="135" y2="145" marker-end="url(#ar2)"/><line x1="140" y1="99" x2="243" y2="50" marker-end="url(#ar2)"/></g></svg>`, cap: "Every story of a judge follows this pattern." },
        { t: "kp", title: "Key points: the judges", items: [
          "Judges were military and civil leaders raised by God's Spirit; Othniel and Ehud are early examples (Judg 3).",
          "**Deborah** was a prophetess and judge. With **Barak** she led Israel against the army of Sisera, and **Jael** killed Sisera (Judg 4 to 5).",
          "**Gideon** was called by an angel while threshing wheat. He tested God with a fleece and, with only 300 men, defeated Midian using trumpets, jars and torches (Judg 6 to 7). He refused to become king (Judg 8:23).",
          "**Jephthah** made a rash vow before his battle with Ammon (Judg 11).",
          "**Samson** was a Nazirite from birth, dedicated to God, whose strength was linked to his uncut hair. He fought the Philistines; **Delilah** betrayed him, he was blinded, and he died bringing down the temple of Dagon (Judg 13 to 16)."
        ] },
        { t: "compare", left: { title: "Gideon", items: ["From the tribe of Manasseh, called to fight Midian.", "Reduced his army to 300.", "Won by trumpets, jars and torches.", "Refused the offer to be king."] }, right: { title: "Samson", items: ["A Nazirite, born to Manoah and his wife.", "Fought the Philistines alone.", "Betrayed by Delilah and blinded.", "Died with the Philistines in their temple."] } },
        { t: "trap", x: "Deborah and Gideon fought different enemies: Deborah against Sisera and the Canaanites, Gideon against the Midianites. Samson fought the Philistines. Also do not call Joshua a judge; he led Israel before the period of the judges." },
        { t: "jamb", x: "Typical items: who hid the spies, why Israel lost at Ai, what happened at the Jordan, which judge was a woman, how Gideon defeated Midian, the secret of Samson's strength and how he died." },
        { t: "recap", items: ["Joshua led Israel over the Jordan, took Jericho and renewed the covenant at Shechem.", "Judges: sin, oppression, cry for help, deliverer, peace.", "Deborah, Gideon and Samson delivered Israel from different enemies."] },
        { t: "mcq", items: [
          { q: "The woman of Jericho who protected the spies was", o: ["Rahab", "Delilah", "Jael", "Deborah"], a: 0, why: "Rahab hid them and was saved (Josh 2; Josh 6:25)." },
          { q: "Israel lost the first battle of Ai because of the sin of", o: ["Aaron", "Achan", "Gideon", "Eli"], a: 1, why: "Achan took forbidden things from Jericho (Josh 7)." },
          { q: "Gideon defeated the Midianites with an army of", o: ["300 men", "3,000 men", "30,000 men", "12 men"], a: 0, why: "God reduced his army to 300 (Judg 7)." },
          { q: "The only woman among the judges mentioned in this list was", o: ["Jael", "Delilah", "Deborah", "Rahab"], a: 2, why: "Deborah, a prophetess, judged Israel (Judg 4:4)." },
          { q: "Samson was betrayed to the Philistines by", o: ["Manoah", "Delilah", "Barak", "Jephthah"], a: 1, why: "Delilah learned the secret of his hair (Judg 16)." }
        ] }
      ]
    }
  ]
};
