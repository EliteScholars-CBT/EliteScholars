export default {
  id: "crs",
  subject: "CRS",
  title: "Christian Religious Studies",
  color: "#9A3412",
  tint: "#FFEDD5",
  tagline: "JAMB UTME CRS in key points: from Genesis to the early church, the prophets and Christian living, with timelines, lists and exam-style questions.",
  chapters: [
    {
      id: "monarchy",
      title: "The Monarchy: Samuel, Saul, David, Solomon and the Divided Kingdom",
      goal: "After this chapter you can describe the rise of Israel's kings, the achievements and failures of Saul, David and Solomon, and the split of the kingdom.",
      blocks: [
        { t: "p", x: "Israel asked for a king to be like the nations around them. Three kings ruled the united kingdom: Saul, David and Solomon. After Solomon the kingdom split into two, and both parts later fell to foreign powers." },
        { t: "kp", title: "Key points: Samuel and Saul", items: [
          "**Samuel** was the answer to the prayer of **Hannah**, who dedicated him to God at Shiloh (1 Sam 1). God called him by name as a boy while he served under the priest **Eli** (1 Sam 3).",
          "The elders asked Samuel for a king because his sons did not walk in his ways (1 Sam 8). Samuel warned them what a king would cost, but God allowed it.",
          "**Saul**, son of Kish from the tribe of Benjamin, was anointed first king (1 Sam 9 to 10).",
          "Saul disobeyed by offering the sacrifice himself instead of waiting for Samuel (1 Sam 13), and by sparing the Amalekite king **Agag** and the best animals (1 Sam 15). God rejected him as king.",
          "Saul died in battle with the Philistines on Mount Gilboa (1 Sam 31)."
        ] },
        { t: "kp", title: "Key points: David", items: [
          "Samuel anointed **David**, the youngest son of Jesse of Bethlehem, a shepherd boy (1 Sam 16).",
          "David killed the Philistine giant **Goliath** with a sling and a stone (1 Sam 17). **Jonathan**, Saul's son, became his close friend, but Saul grew jealous and hunted him.",
          "David became king of Judah at Hebron, then of all Israel, and captured **Jerusalem** as his capital (2 Sam 5). He brought the ark there (2 Sam 6).",
          "God promised that David's house and throne would last for ever (2 Sam 7). This is the root of the hope for a Messiah from David's line.",
          "David's great sin was adultery with **Bathsheba** and the arranged death of her husband **Uriah**. The prophet **Nathan** rebuked him with a story and David repented (2 Sam 11 to 12).",
          "His son **Absalom** rebelled and was killed (2 Sam 15 to 18). David reigned forty years (2 Sam 5:4)."
        ] },
        { t: "kp", title: "Key points: Solomon", items: [
          "At Gibeon Solomon asked God for an understanding mind to govern wisely; God also gave him riches and honour (1 Kings 3:5-14). His judgement between two women claiming one baby is the famous example (1 Kings 3:16-28).",
          "He built the **temple** in Jerusalem, which took seven years (1 Kings 6:38), and dedicated it with prayer (1 Kings 8).",
          "The **Queen of Sheba** visited and was amazed at his wisdom (1 Kings 10).",
          "He married many foreign wives who turned his heart to other gods (1 Kings 11:1-8). God said the kingdom would be torn from his house."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of Israel's kings: Saul, David and Solomon in the united kingdom, then Israel in the north falling to Assyria in 722 BC and Judah in the south falling to Babylon in 586 BC"><rect x="6" y="6" width="628" height="288" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="320" y="34" font-size="15" font-weight="bold" fill="#2b2118">The united kingdom</text><rect x="24" y="46" width="150" height="56" rx="10" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="99" y="70" font-size="16" font-weight="bold" fill="#9A3412">Saul</text><text x="99" y="90" font-size="12" fill="#2b2118">Benjamin, Gilboa</text><rect x="178" y="46" width="150" height="56" rx="10" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="253" y="70" font-size="16" font-weight="bold" fill="#9A3412">David</text><text x="253" y="90" font-size="12" fill="#2b2118">40 years, Jerusalem</text><rect x="332" y="46" width="150" height="56" rx="10" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="407" y="70" font-size="16" font-weight="bold" fill="#9A3412">Solomon</text><text x="407" y="90" font-size="12" fill="#2b2118">40 years, temple</text><rect x="486" y="46" width="130" height="56" rx="10" fill="#9A3412" stroke="#9A3412" stroke-width="3"/><text x="551" y="70" font-size="14" font-weight="bold" fill="#FFFFFF">Kingdom splits</text><text x="551" y="90" font-size="12" fill="#FFEDD5">about 930 BC</text><text x="320" y="140" font-size="15" font-weight="bold" fill="#2b2118">After the split</text></g><g font-family="Arial, Helvetica, sans-serif"><rect x="24" y="158" width="400" height="44" rx="10" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="38" y="186" font-size="14" font-weight="bold" fill="#9A3412">Israel (north): 10 tribes, Jeroboam</text><rect x="424" y="158" width="190" height="44" rx="10" fill="#9A3412"/><text x="519" y="186" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Assyria, 722 BC</text><rect x="24" y="218" width="480" height="44" rx="10" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="38" y="246" font-size="14" font-weight="bold" fill="#9A3412">Judah (south): Rehoboam, Jerusalem</text><rect x="504" y="218" width="110" height="44" rx="10" fill="#9A3412"/><text x="559" y="246" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Babylon, 586 BC</text></g></svg>`, cap: "The north was ended by Assyria; the south lasted longer but fell to Babylon. Dates are approximate." },
        { t: "kp", title: "Key points: the divided kingdom", items: [
          "After Solomon died, his son **Rehoboam** answered the people's request for lighter burdens harshly, and ten tribes broke away under **Jeroboam** (1 Kings 12).",
          "The north was called **Israel** (later with Samaria as capital); the south was **Judah**, with Jerusalem, and kept the house of David.",
          "Jeroboam set up golden calves at **Bethel and Dan** so that the people would not go to Jerusalem to worship (1 Kings 12:28-30).",
          "**Ahab** and his wife **Jezebel** led the north into Baal worship; the prophet Elijah opposed them.",
          "Samaria fell to Assyria (2 Kings 17) and Jerusalem fell to Babylon (2 Kings 25). Good Judean kings such as **Hezekiah** and **Josiah** led reforms."
        ] },
        { t: "trap", x: "Do not say David built the temple: he planned it and gathered materials, but **Solomon** built it. Also Saul was the first king, David the second, and the kingdom divided under Solomon's son Rehoboam, not under Solomon himself." },
        { t: "jamb", x: "Typical items: who anointed Saul and David, Saul's two disobediences, who rebuked David after the Bathsheba affair, what Solomon asked from God, who built the temple, why Israel asked for a king and what caused the split of the kingdom." },
        { t: "recap", items: ["Samuel anointed Saul, then David.", "Saul was rejected for disobedience; David was a man after God's heart but sinned and repented.", "Solomon asked for wisdom and built the temple but was led astray by foreign wives.", "Rehoboam's harshness split the kingdom into Israel and Judah."] },
        { t: "mcq", items: [
          { q: "The prophet who anointed David as king was", o: ["Nathan", "Samuel", "Elijah", "Eli"], a: 1, why: "Samuel anointed David at Bethlehem (1 Sam 16)." },
          { q: "The prophet who confronted David over Bathsheba was", o: ["Nathan", "Isaiah", "Amos", "Samuel"], a: 0, why: "Nathan told David the story of the poor man's lamb (2 Sam 12)." },
          { q: "Solomon asked God for", o: ["long life", "wealth", "wisdom to govern", "victory over enemies"], a: 2, why: "He asked for an understanding mind (1 Kings 3:9)." },
          { q: "The kingdom of Israel divided after the death of Solomon because", o: ["Rehoboam answered the people harshly", "Jeroboam was killed", "the temple burnt down", "Assyria attacked"], a: 0, why: "Rehoboam rejected the elders' advice (1 Kings 12)." },
          { q: "Jeroboam placed golden calves at", o: ["Hebron and Gilgal", "Bethel and Dan", "Shiloh and Gibeon", "Jericho and Ai"], a: 1, why: "These were the northern worship centres (1 Kings 12:29)." }
        ] }
      ]
    },
    {
      id: "prophets",
      title: "The Prophets and Their Messages",
      goal: "After this chapter you can match Elijah, Amos, Hosea, Isaiah, Jeremiah and other prophets with their times, calls and messages.",
      blocks: [
        { t: "p", x: "A prophet is a person who speaks for God. Prophets did not only predict the future; they called the king and the people back to God, defended the poor and warned of judgement. Most of the prophets on the syllabus lived while the kingdoms were still standing or just before they fell." },
        { t: "kp", title: "Key points: Elijah (1 Kings 17 to 2 Kings 2)", items: [
          "He lived in the northern kingdom in the days of Ahab and Jezebel and announced a drought (1 Kings 17:1).",
          "He was fed by ravens at the brook Cherith, then lodged with the **widow of Zarephath**, whose oil and flour did not run out and whose son he raised (1 Kings 17).",
          "At **Mount Carmel** he challenged the 450 prophets of Baal; fire from God burned his sacrifice and the people declared that the LORD is God (1 Kings 18).",
          "Afraid of Jezebel, he fled to Horeb, where God spoke in a still small voice (1 Kings 19).",
          "He condemned Ahab for taking **Naboth's vineyard** by murder (1 Kings 21).",
          "He was taken up in a whirlwind and his servant **Elisha** received a share of his spirit (2 Kings 2)."
        ] },
        { t: "kp", title: "Key points: Amos and Hosea (eighth century BC, northern kingdom)", items: [
          "**Amos** was a herdsman and tree farmer from Tekoa in Judah, sent to prophesy to Israel in the days of Jeroboam II (Amos 1:1; Amos 7:14-15).",
          "His message was **social justice**: the rich cheated the poor and sold the needy; empty worship was rejected. 'Let justice roll down like waters' (Amos 5:24).",
          "He used visions such as the plumb line (Amos 7:7-9) and the basket of summer fruit (Amos 8:1-2). The priest Amaziah told him to go home (Amos 7:10-17).",
          "**Hosea** was told to marry **Gomer**, who was unfaithful; this pictured Israel's unfaithfulness to God (Hos 1 to 3). His children's names carried messages, such as Jezreel, Lo-Ruhamah and Lo-Ammi.",
          "Hosea's central message is God's **steadfast love** and the call to repentance, even though Israel had gone after Baal."
        ] },
        { t: "kp", title: "Key points: Isaiah and Jeremiah (Judah)", items: [
          "**Isaiah** saw the Lord in the temple in the year King Uzziah died; his lips were cleansed and he answered 'Here am I, send me' (Isa 6).",
          "He told King Ahaz of a sign called **Immanuel** (Isa 7:14) and spoke of a child called Prince of Peace (Isa 9:6). The suffering servant passage is in Isaiah 53. Christians read these as pointing to Jesus.",
          "He advised Hezekiah during the Assyrian threat (Isa 36 to 39).",
          "**Jeremiah** was called while young and objected that he could not speak (Jer 1:4-10). He preached before and during the fall of Jerusalem and was called the weeping prophet.",
          "He used signs: the potter's house (Jer 18), a yoke on his neck (Jer 27 to 28), and he bought a field as a sign of hope (Jer 32).",
          "He wrote to the exiles in Babylon to settle and pray for the city (Jer 29), and promised a **new covenant** written on hearts (Jer 31:31-34). He was thrown into a cistern for his message (Jer 38)."
        ] },
        { t: "table", head: ["Prophet", "Place and time", "Main message"], rows: [
          ["Elijah", "North, 9th century BC, Ahab", "Worship the LORD alone, not Baal"],
          ["Amos", "North, 8th century BC", "Justice for the poor; judgement on empty religion"],
          ["Hosea", "North, 8th century BC", "God's faithful love; return to him"],
          ["Isaiah", "Judah, 8th century BC", "God is holy; trust him, not alliances; hope of a coming king"],
          ["Jeremiah", "Judah, before and after 586 BC", "Repent; exile is coming; hope of a new covenant"],
          ["Ezekiel", "Exile in Babylon", "Personal responsibility; dry bones coming to life (Ezek 37)"],
          ["Jonah", "Sent to Nineveh", "God's mercy reaches even enemies who repent"],
          ["Nehemiah", "Leader after the exile", "Rebuilt Jerusalem's wall and called people back to the law"]
        ], cap: "Quick comparison. Check your syllabus for the exact list of prophets set for your year." },
        { t: "mnem", x: "Amos = justice, Hosea = love, Isaiah = holiness, Jeremiah = new covenant, Elijah = Baal on Carmel." },
        { t: "trap", x: "Amos and Hosea both preached to the north in the same century, but Amos is the herdsman of justice and Hosea is the husband of Gomer with a message of love. Isaiah and Jeremiah both worked in Judah but Isaiah belongs to the Assyrian period and Jeremiah to the Babylonian one." },
        { t: "jamb", x: "Typical items: which prophet challenged the prophets of Baal, who married an unfaithful wife, who was a herdsman, who saw the Lord in the temple, who spoke of the new covenant, and the meaning of symbols such as the plumb line and the potter's house." },
        { t: "recap", items: ["Elijah confronted Ahab and Baal at Carmel.", "Amos demanded justice; Hosea showed God's love through Gomer.", "Isaiah was called in the temple and spoke of Immanuel; Jeremiah promised a new covenant.", "Prophets called people back to God, warned of judgement and offered hope."] },
        { t: "mcq", items: [
          { q: "Elijah challenged the prophets of Baal on Mount", o: ["Sinai", "Carmel", "Nebo", "Zion"], a: 1, why: "The contest was on Mount Carmel (1 Kings 18)." },
          { q: "The prophet whose marriage to Gomer pictured Israel's unfaithfulness was", o: ["Amos", "Isaiah", "Hosea", "Jeremiah"], a: 2, why: "Hosea 1 to 3." },
          { q: "Which prophet stressed that justice should roll down like waters?", o: ["Amos", "Elijah", "Ezekiel", "Jonah"], a: 0, why: "Amos 5:24." },
          { q: "Isaiah was called to be a prophet in", o: ["the year King Uzziah died", "the reign of Ahab", "the exile in Babylon", "the days of Solomon"], a: 0, why: "Isaiah 6:1." },
          { q: "The promise of a new covenant is found in the book of", o: ["Jeremiah", "Amos", "Hosea", "Judges"], a: 0, why: "Jeremiah 31:31-34." }
        ] }
      ]
    },
    {
      id: "jesus-birth-ministry",
      title: "Jesus Christ: Birth, Baptism, Temptation, Ministry, Parables and Miracles",
      goal: "After this chapter you can narrate the early life of Jesus, his baptism and temptation, the Sermon on the Mount and the main parables and miracles.",
      blocks: [
        { t: "p", x: "Christians believe Jesus is the Son of God and the promised Messiah. The four Gospels (Matthew, Mark, Luke and John) tell his story. Luke and Matthew give the birth accounts; Mark begins with his baptism." },
        { t: "kp", title: "Key points: birth and early life", items: [
          "The angel **Gabriel** told **Mary** in Nazareth that she would bear a son called Jesus (Luke 1:26-38). An angel told **Joseph** in a dream to take Mary as wife (Matt 1:18-25).",
          "Because of a census, they travelled to **Bethlehem**, where Jesus was born and laid in a manger (Luke 2:1-7). **Shepherds** were told by angels (Luke 2:8-20).",
          "Eight days later he was circumcised; **Simeon** and **Anna** recognised him in the temple (Luke 2:21-38).",
          "**Wise men** (Magi) from the east followed a star to worship him; King **Herod** tried to kill him, and the family fled to Egypt (Matt 2).",
          "At twelve, Jesus stayed behind in the temple, talking with teachers (Luke 2:41-52)."
        ] },
        { t: "kp", title: "Key points: baptism and temptation", items: [
          "**John the Baptist**, the son of Zechariah and Elizabeth, preached repentance in the wilderness (Matt 3:1-12).",
          "Jesus was baptised by John in the Jordan; the Spirit came down like a dove and a voice from heaven called him the beloved Son (Matt 3:13-17).",
          "The Spirit led him into the wilderness, where he fasted forty days and was tempted by the devil (Matt 4:1-11)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The three temptations of Jesus in Matthew 4: bread from stones, jump from the temple, power over kingdoms, each answered from Deuteronomy"><rect x="6" y="6" width="628" height="268" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="320" y="34" font-size="16" font-weight="bold" fill="#2b2118">The three temptations (Matthew 4:1-11)</text><rect x="14" y="52" width="190" height="200" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="109" y="82" font-size="16" font-weight="bold" fill="#9A3412">1. Bread</text><text x="109" y="116" font-size="14" fill="#2b2118">Turn stones into</text><text x="109" y="136" font-size="14" fill="#2b2118">bread</text><text x="109" y="170" font-size="13" fill="#8a7a66">Test: hunger</text><text x="109" y="212" font-size="14" font-weight="bold" fill="#9A3412">Reply from</text><text x="109" y="232" font-size="14" font-weight="bold" fill="#9A3412">Deut 8:3</text><rect x="225" y="52" width="190" height="200" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="320" y="82" font-size="16" font-weight="bold" fill="#9A3412">2. Temple</text><text x="320" y="116" font-size="14" fill="#2b2118">Jump from the</text><text x="320" y="136" font-size="14" fill="#2b2118">temple top</text><text x="320" y="170" font-size="13" fill="#8a7a66">Test: showing off</text><text x="320" y="212" font-size="14" font-weight="bold" fill="#9A3412">Reply from</text><text x="320" y="232" font-size="14" font-weight="bold" fill="#9A3412">Deut 6:16</text><rect x="436" y="52" width="190" height="200" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="531" y="82" font-size="16" font-weight="bold" fill="#9A3412">3. Kingdoms</text><text x="531" y="116" font-size="14" fill="#2b2118">Rule the world if</text><text x="531" y="136" font-size="14" fill="#2b2118">he worships Satan</text><text x="531" y="170" font-size="13" fill="#8a7a66">Test: power</text><text x="531" y="212" font-size="14" font-weight="bold" fill="#9A3412">Reply from</text><text x="531" y="232" font-size="14" font-weight="bold" fill="#9A3412">Deut 6:13</text></g></svg>`, cap: "Order as in Matthew. Jesus answered each one from the Scriptures." },
        { t: "kp", title: "Key points: ministry and the Sermon on the Mount", items: [
          "Jesus began in Galilee, calling fishermen **Simon Peter, Andrew, James and John** (Matt 4:18-22), and later appointed **twelve apostles** (Mark 3:13-19).",
          "The **Sermon on the Mount** (Matt 5 to 7) includes the **Beatitudes** (Matt 5:3-12), salt and light (Matt 5:13-16), teaching on anger, adultery, oaths and love for enemies (Matt 5:21-48), giving, prayer and fasting (Matt 6:1-18).",
          "The **Lord's Prayer** is in Matthew 6:9-13. Jesus warned against worrying and told people to seek first God's kingdom (Matt 6:25-33).",
          "The **golden rule** is in Matthew 7:12; the wise and foolish builders (house on rock and on sand) end the sermon (Matt 7:24-27)."
        ] },
        { t: "table", head: ["Parable", "Main lesson", "Where"], rows: [
          ["The sower", "How people receive God's word", "Matt 13:1-23"],
          ["The good Samaritan", "Love your neighbour, whoever he is", "Luke 10:25-37"],
          ["The lost sheep", "God rejoices over one sinner who repents", "Luke 15:1-7"],
          ["The prodigal son", "The father's forgiving love", "Luke 15:11-32"],
          ["The rich fool", "Greed and the danger of wealth", "Luke 12:16-21"],
          ["The talents", "Use gifts faithfully", "Matt 25:14-30"],
          ["The ten virgins", "Be ready for the Lord's return", "Matt 25:1-13"],
          ["The unforgiving servant", "Forgive as God forgives you", "Matt 18:21-35"],
          ["Pharisee and tax collector", "Humility in prayer", "Luke 18:9-14"]
        ], cap: "Some parables set for study" },
        { t: "kp", title: "Key points: miracles of Jesus", items: [
          "**Nature miracles**: water turned into wine at Cana (John 2:1-11), calming the storm (Mark 4:35-41), feeding the five thousand (John 6:1-14), walking on water (Matt 14:22-33).",
          "**Healings**: the paralysed man let down through a roof (Mark 2:1-12), blind Bartimaeus (Mark 10:46-52), the ten lepers, of whom only one, a Samaritan, returned to give thanks (Luke 17:11-19), the centurion's servant (Matt 8:5-13).",
          "**Raising the dead**: Jairus' daughter (Mark 5:21-43), the widow's son at Nain (Luke 7:11-17), and **Lazarus** (John 11).",
          "**Casting out evil spirits**: the man living among the tombs (Mark 5:1-20).",
          "The miracles showed Jesus' power, compassion and the arrival of God's kingdom, and called for faith."
        ] },
        { t: "trap", x: "The temptation order differs: Matthew puts the temple second and the kingdoms third, while Luke reverses these two. Also **John the Baptist** is not John the apostle, and Mary the mother of Jesus is not Mary Magdalene. Jesus was baptised to identify with people, not because he needed forgiveness." },
        { t: "jamb", x: "Typical items: the angel who spoke to Mary, the place of birth, who visited the baby, what Jesus quoted when tempted, what the Beatitudes say, which parable teaches neighbourly love, and which miracle took place at Cana." },
        { t: "recap", items: ["Jesus was born in Bethlehem to Mary, announced by Gabriel.", "He was baptised by John and tempted for forty days.", "The Sermon on the Mount sets out kingdom values.", "Parables teach by stories; miracles show power and compassion."] },
        { t: "mcq", items: [
          { q: "The angel who announced the birth of Jesus to Mary was", o: ["Michael", "Gabriel", "Raphael", "Uriel"], a: 1, why: "Gabriel (Luke 1:26-38)." },
          { q: "Jesus' first miracle in John's Gospel was at", o: ["Cana", "Nain", "Bethany", "Capernaum"], a: 0, why: "He turned water into wine at the wedding at Cana (John 2)." },
          { q: "When tempted in the wilderness, Jesus answered from", o: ["the Psalms only", "Deuteronomy", "Isaiah", "Genesis"], a: 1, why: "He quoted Deuteronomy each time." },
          { q: "The parable of the good Samaritan teaches", o: ["prayer", "love for neighbour", "the end of the world", "tithing"], a: 1, why: "It answers the question 'who is my neighbour?' (Luke 10)." },
          { q: "Which of the ten lepers returned to thank Jesus?", o: ["a priest", "a Samaritan", "a Pharisee", "a soldier"], a: 1, why: "Only the Samaritan came back (Luke 17:16)." }
        ] }
      ]
    }
  ]
};
