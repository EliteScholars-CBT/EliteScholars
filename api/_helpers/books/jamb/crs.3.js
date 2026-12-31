export default {
  id: "crs",
  subject: "CRS",
  title: "Christian Religious Studies",
  color: "#9A3412",
  tint: "#FFEDD5",
  tagline: "JAMB UTME CRS in key points: from Genesis to the early church, the prophets and Christian living, with timelines, lists and exam-style questions.",
  chapters: [
    {
      id: "passion-resurrection",
      title: "The Passion, Death and Resurrection of Jesus",
      goal: "After this chapter you can follow the events from the triumphal entry to the ascension and explain why the death and resurrection matter to Christians.",
      blocks: [
        { t: "p", x: "The last week of Jesus' life, called the passion, takes up a large part of each Gospel. It ends with the resurrection, which is the centre of Christian faith." },
        { t: "steps", title: "The last week in order", items: [
          "**Triumphal entry**: Jesus rode into Jerusalem on a donkey while crowds waved branches and spread cloaks (Mark 11:1-11).",
          "**Cleansing of the temple**: he drove out the buyers and sellers, saying God's house should be a house of prayer (Mark 11:15-17).",
          "**Judas** agreed with the chief priests to betray him for thirty pieces of silver (Matt 26:14-16).",
          "**The Last Supper**: Jesus shared bread and wine with the Twelve and set up the Lord's Supper (Luke 22:14-20). In John 13 he washed the disciples' feet.",
          "**Gethsemane**: he prayed in agony, 'not what I want but what you want' while the disciples slept (Mark 14:32-42).",
          "**Arrest**: Judas led soldiers and identified Jesus with a kiss; the disciples ran away (Mark 14:43-50).",
          "**Peter denied** Jesus three times before the cock crowed twice, then wept (Mark 14:66-72).",
          "**Trials**: before the Sanhedrin (the Jewish council) he was condemned for blasphemy; before **Pontius Pilate** the charge was changed to claiming to be a king. Pilate gave in to the crowd and released **Barabbas** (Mark 15:1-15). Herod Antipas also questioned him (Luke 23:6-12).",
          "**Crucifixion**: Simon of Cyrene carried the cross (Mark 15:21). Jesus was crucified at **Golgotha** between two criminals (Luke 23:32-33)."
        ] },
        { t: "table", head: ["Saying from the cross", "Reference"], rows: [
          ["Father, forgive them, for they do not know what they do", "Luke 23:34"],
          ["Today you will be with me in paradise (to the repentant criminal)", "Luke 23:43"],
          ["Woman, behold your son (to Mary and John)", "John 19:26-27"],
          ["My God, my God, why have you forsaken me?", "Mark 15:34"],
          ["It is finished", "John 19:30"],
          ["Father, into your hands I commit my spirit", "Luke 23:46"]
        ], cap: "Some of the sayings from the cross" },
        { t: "kp", title: "Key points: death and burial", items: [
          "Darkness covered the land and at his death the **temple curtain** was torn in two (Mark 15:33-38). The centurion declared him the Son of God (Mark 15:39).",
          "**Joseph of Arimathea**, a member of the council, asked Pilate for the body and laid it in his own new tomb (Mark 15:42-47). **Nicodemus** helped with spices (John 19:39-42).",
          "Christians teach that Jesus died for the sins of the world, as a sacrifice that brings forgiveness and reconciliation with God (Rom 5:8)."
        ] },
        { t: "kp", title: "Key points: resurrection and ascension", items: [
          "On the first day of the week the women went to the tomb and found the stone rolled away; an angel announced that he had risen (Mark 16:1-8; Matt 28:1-10). **Mary Magdalene** met him in the garden (John 20:11-18).",
          "On the road to **Emmaus** two disciples walked with him without recognising him until he broke bread (Luke 24:13-35).",
          "**Thomas** doubted until he saw the wounds; Jesus said those who believe without seeing are blessed (John 20:24-29).",
          "By the lake Jesus restored **Peter** after his denial (John 21:15-19).",
          "The **Great Commission**: go and make disciples of all nations, baptising and teaching, and Jesus will be with them always (Matt 28:18-20).",
          "Jesus was taken up into heaven before their eyes (Acts 1:9-11). Paul lists the eyewitnesses of the resurrection and says that without it faith is empty (1 Cor 15:3-8; 1 Cor 15:14)."
        ] },
        { t: "compare", left: { title: "Peter's denial", items: ["Denied knowing Jesus three times.", "Wept bitterly when the cock crowed.", "Was restored and told to feed the sheep (John 21)."] }, right: { title: "Judas's betrayal", items: ["Betrayed Jesus for thirty pieces of silver.", "Identified him with a kiss.", "Felt remorse but did not seek forgiveness; he died (Matt 27:3-5)."] } },
        { t: "trap", x: "Do not confuse **Judas Iscariot** with the other disciple called Judas (Thaddaeus), and do not confuse the two members of the council, **Joseph of Arimathea** and **Nicodemus**. Barabbas was released instead of Jesus; Simon of Cyrene, not Jesus alone, carried the cross. The thirty pieces of silver belong to the betrayal, while Joseph was sold for twenty." },
        { t: "jamb", x: "Typical items: how much Judas was paid, where Jesus prayed before his arrest, how Peter failed, who was released instead of Jesus, who provided the tomb, who first saw the risen Lord, which disciple doubted and the content of the Great Commission." },
        { t: "recap", items: ["Entry, last supper, Gethsemane, arrest, trials, cross, burial.", "Judas betrayed, Peter denied, Pilate gave way.", "The risen Jesus appeared to women and disciples and commissioned them.", "The resurrection is the foundation of Christian hope."] },
        { t: "mcq", items: [
          { q: "Jesus prayed before his arrest in the garden of", o: ["Eden", "Gethsemane", "Bethany", "Cana"], a: 1, why: "Mark 14:32-42." },
          { q: "The prisoner released instead of Jesus was", o: ["Barabbas", "Nicodemus", "Lazarus", "Simon"], a: 0, why: "Mark 15:6-15." },
          { q: "The man who provided his own tomb for the burial of Jesus was", o: ["Joseph of Arimathea", "Joseph the husband of Mary", "Zacchaeus", "Cleopas"], a: 0, why: "Mark 15:43-46." },
          { q: "The disciple who said he would not believe unless he saw the wounds was", o: ["Peter", "Thomas", "Andrew", "John"], a: 1, why: "John 20:24-29." },
          { q: "The instruction to make disciples of all nations is called the", o: ["Great Commission", "Beatitudes", "Golden Rule", "Lord's Prayer"], a: 0, why: "Matthew 28:18-20." }
        ] }
      ]
    },
    {
      id: "early-church-acts",
      title: "The Early Church and the Missionary Journeys of Paul",
      goal: "After this chapter you can describe Pentecost, the growth of the church under Peter and Stephen, Paul's conversion and the order of his three journeys.",
      blocks: [
        { t: "p", x: "The Acts of the Apostles, written by Luke, tells how the message of Jesus spread from Jerusalem to Rome. Jesus said his followers would be witnesses in Jerusalem, Judea, Samaria and to the ends of the earth (Acts 1:8)." },
        { t: "kp", title: "Key points: Jerusalem church (Acts 1 to 7)", items: [
          "The disciples chose **Matthias** to replace Judas (Acts 1:15-26).",
          "On the day of **Pentecost** the Holy Spirit came with the sound of wind and tongues like fire; the disciples spoke in other languages. Peter preached and about three thousand were baptised (Acts 2).",
          "The believers shared their goods, met in homes, prayed, broke bread and met needs (Acts 2:42-47; Acts 4:32-35).",
          "**Peter and John** healed a lame man at the Beautiful Gate (Acts 3) and were arrested and warned not to preach in Jesus' name. They said they must obey God rather than men (Acts 4:19-20; Acts 5:29).",
          "**Ananias and Sapphira** lied about the money from their land (Acts 5:1-11).",
          "Seven men, including **Stephen** and **Philip**, were chosen to look after the daily distribution to widows (Acts 6:1-6).",
          "**Stephen** was the first Christian martyr; he was stoned while a young man named Saul watched approvingly (Acts 7:54 to 8:1). He prayed for his killers."
        ] },
        { t: "kp", title: "Key points: widening the mission (Acts 8 to 12)", items: [
          "**Philip** preached in Samaria and explained Isaiah's words to an **Ethiopian official** who was baptised (Acts 8).",
          "**Saul** set out to arrest Christians in Damascus, met the risen Jesus in a bright light, was struck blind, and was healed through **Ananias**. He became Paul (Acts 9).",
          "**Cornelius**, a Roman centurion, and Peter each had a vision; Peter preached to Gentiles and the Spirit fell on them (Acts 10). The church accepted that Gentiles could be saved.",
          "Believers were first called **Christians** at Antioch in Syria (Acts 11:26). **Barnabas** brought Paul there to teach.",
          "Herod killed James, the brother of John, and Peter was freed from prison by an angel (Acts 12)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paul's three missionary journeys as numbered sequences of towns"><rect x="6" y="6" width="628" height="288" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><rect x="18" y="18" width="604" height="82" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><circle cx="48" cy="59" r="18" fill="#9A3412"/><text x="48" y="65" font-size="18" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text><text x="80" y="44" font-size="14" font-weight="bold" fill="#9A3412">With Barnabas (Acts 13 to 14)</text><text x="80" y="66" font-size="14" fill="#2b2118">Antioch &gt; Cyprus &gt; Perga &gt; Pisidian Antioch</text><text x="80" y="86" font-size="14" fill="#2b2118">&gt; Iconium &gt; Lystra &gt; Derbe &gt; back to Antioch</text><rect x="18" y="110" width="604" height="82" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><circle cx="48" cy="151" r="18" fill="#9A3412"/><text x="48" y="157" font-size="18" font-weight="bold" fill="#FFFFFF" text-anchor="middle">2</text><text x="80" y="136" font-size="14" font-weight="bold" fill="#9A3412">With Silas (Acts 15:36 to 18:22)</text><text x="80" y="158" font-size="14" fill="#2b2118">Syria &gt; Lystra (Timothy joins) &gt; Troas &gt; Philippi</text><text x="80" y="178" font-size="14" fill="#2b2118">&gt; Thessalonica &gt; Berea &gt; Athens &gt; Corinth</text><rect x="18" y="202" width="604" height="82" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><circle cx="48" cy="243" r="18" fill="#9A3412"/><text x="48" y="249" font-size="18" font-weight="bold" fill="#FFFFFF" text-anchor="middle">3</text><text x="80" y="228" font-size="14" font-weight="bold" fill="#9A3412">Long stay at Ephesus (Acts 18:23 to 21:16)</text><text x="80" y="250" font-size="14" fill="#2b2118">Ephesus (about three years) &gt; Macedonia and Greece</text><text x="80" y="270" font-size="14" fill="#2b2118">&gt; Troas &gt; Miletus &gt; Tyre &gt; Caesarea &gt; Jerusalem</text></g></svg>`, cap: "Paul's three journeys in order. Each began from a church base and ended with a report or arrest." },
        { t: "kp", title: "Key points: Paul's journeys", items: [
          "**First journey** (Acts 13 to 14): the church at Antioch sent out Barnabas and Saul. On Cyprus they met the proconsul Sergius Paulus. At Lystra a lame man was healed, the crowd called them gods, and then Paul was stoned. **John Mark** left them at Perga.",
          "The **Council of Jerusalem** (Acts 15) decided that Gentile believers need not be circumcised or keep the whole law of Moses.",
          "**Second journey**: Paul and **Silas** went out after a dispute over John Mark; **Timothy** joined at Lystra (Acts 16:1-3). A vision led them from Troas to Macedonia (Acts 16:9). At **Philippi**, **Lydia** believed, and Paul and Silas were beaten and jailed; an earthquake freed them and the jailer believed (Acts 16).",
          "In **Athens** Paul spoke at the Areopagus about the 'unknown god' (Acts 17:16-34). At **Corinth** he stayed with **Aquila and Priscilla** and made tents (Acts 18:1-4).",
          "**Third journey**: at Ephesus Paul taught for about three years; the silversmith **Demetrius** stirred a riot because the new faith hurt the trade in idols (Acts 19). At Troas Eutychus fell from a window and was restored (Acts 20:7-12). At Miletus Paul said goodbye to the Ephesian elders (Acts 20:17-38).",
          "In Jerusalem Paul was arrested, held at Caesarea, and appealed to **Caesar**. After a storm and shipwreck on Malta he reached Rome, where he preached under house arrest for two years (Acts 27 to 28)."
        ] },
        { t: "trap", x: "Keep the two Sauls and the two Johns apart. The persecutor Saul became Paul; King Saul belongs to the Old Testament. John Mark (who left Paul) is not John the apostle. Also the first martyr is Stephen, but the first apostle killed was James the brother of John." },
        { t: "jamb", x: "Typical items: what happened at Pentecost, who was the first martyr, the Damascus road, who baptised the Ethiopian, where followers were first called Christians, what Paul and Silas did in Philippi, and the decision of the Council of Jerusalem." },
        { t: "recap", items: ["Pentecost birthed the church; the believers shared and prayed together.", "Stephen died; Saul was converted; Peter opened the door to Gentiles.", "Paul made three journeys and ended in Rome.", "Antioch was the first home of the name Christian."] },
        { t: "mcq", items: [
          { q: "The first Christian martyr was", o: ["James", "Stephen", "Paul", "Peter"], a: 1, why: "Stephen was stoned (Acts 7)." },
          { q: "Followers of Jesus were first called Christians at", o: ["Jerusalem", "Antioch", "Rome", "Corinth"], a: 1, why: "Acts 11:26." },
          { q: "Paul was converted on the road to", o: ["Damascus", "Emmaus", "Jericho", "Athens"], a: 0, why: "Acts 9." },
          { q: "Paul and Silas were put in prison at", o: ["Philippi", "Antioch", "Lystra", "Athens"], a: 0, why: "Acts 16:16-40." },
          { q: "The riot at Ephesus was led by", o: ["Demetrius", "Cornelius", "Eutychus", "Aquila"], a: 0, why: "Demetrius the silversmith (Acts 19:23-41)." }
        ] }
      ]
    },
    {
      id: "spirit-living-morals",
      title: "The Holy Spirit, Christian Living and Moral Issues",
      goal: "After this chapter you can explain the work of the Holy Spirit, the gifts and the fruit of the Spirit, key Christian virtues from the epistles, and a Christian view of honesty, corruption, drugs, cultism and authority.",
      blocks: [
        { t: "h", x: "The Holy Spirit and spiritual gifts" },
        { t: "kp", title: "Key points: the Holy Spirit", items: [
          "Jesus promised the Spirit as a **Counsellor (Helper)** who would be with believers for ever, teach them and remind them of his words (John 14:16-17; John 14:26).",
          "He promised power to be witnesses after the Spirit came (Acts 1:8). This was fulfilled at Pentecost (Acts 2).",
          "The Spirit guides into truth (John 16:13), helps believers to pray (Rom 8:26) and makes them God's children (Rom 8:14-16).",
          "**Spiritual gifts** (1 Cor 12:4-11): wisdom, knowledge, faith, healing, miracles, prophecy, discernment of spirits, tongues and the interpretation of tongues. There are different gifts but the same Spirit, given for the common good.",
          "The church is one body with many parts, so no member can say it is unimportant (1 Cor 12:12-27). Love is the best way, greater than any gift (1 Cor 13), and worship must be orderly (1 Cor 14:40)."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The nine fruit of the Spirit from Galatians 5:22-23: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control"><rect x="6" y="6" width="628" height="278" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" text-anchor="middle"><text x="320" y="36" font-size="16" font-weight="bold" fill="#2b2118">The fruit of the Spirit (Galatians 5:22-23)</text><rect x="14" y="54" width="190" height="62" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="109" y="92" font-size="18" font-weight="bold" fill="#9A3412">Love</text><rect x="225" y="54" width="190" height="62" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="320" y="92" font-size="18" font-weight="bold" fill="#9A3412">Joy</text><rect x="436" y="54" width="190" height="62" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="531" y="92" font-size="18" font-weight="bold" fill="#9A3412">Peace</text><rect x="14" y="128" width="190" height="62" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="109" y="166" font-size="18" font-weight="bold" fill="#9A3412">Patience</text><rect x="225" y="128" width="190" height="62" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="320" y="166" font-size="18" font-weight="bold" fill="#9A3412">Kindness</text><rect x="436" y="128" width="190" height="62" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="531" y="166" font-size="18" font-weight="bold" fill="#9A3412">Goodness</text><rect x="14" y="202" width="190" height="62" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="109" y="240" font-size="18" font-weight="bold" fill="#9A3412">Faithfulness</text><rect x="225" y="202" width="190" height="62" rx="12" fill="#FFFFFF" stroke="#9A3412" stroke-width="3"/><text x="320" y="240" font-size="18" font-weight="bold" fill="#9A3412">Gentleness</text><rect x="436" y="202" width="190" height="62" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="3"/><text x="531" y="240" font-size="18" font-weight="bold" fill="#9A3412">Self-control</text></g></svg>`, cap: "Nine qualities that grow in a believer who follows the Spirit. The works of the flesh are listed in Galatians 5:19-21." },
        { t: "compare", left: { title: "Gifts of the Spirit", items: ["Given to different people in different ways.", "Abilities for service, such as prophecy or healing (1 Cor 12).", "For the good of the whole church."] }, right: { title: "Fruit of the Spirit", items: ["One fruit with nine qualities, meant for every believer.", "Shows in character, such as love and self-control (Gal 5:22-23).", "Proof that the Spirit is at work in a person's life."] } },
        { t: "h", x: "Christian living: teachings from the epistles" },
        { t: "table", head: ["Theme", "What the epistles teach", "Reference"], rows: [
          ["Love", "Love is patient and kind; it is greater than faith and hope", "1 Cor 13"],
          ["Faith", "Faith is confidence in what is hoped for; we are saved by grace through faith", "Heb 11:1; Eph 2:8-9"],
          ["Works", "Faith without works is dead; faith shows itself in action", "Jas 2:14-26"],
          ["Humility", "Have the mind of Christ, who humbled himself; God gives grace to the humble", "Phil 2:5-11; Jas 4:6"],
          ["Marriage", "Husbands love their wives and wives respect their husbands; keep marriage honourable", "Eph 5:21-33; Heb 13:4"],
          ["Leadership", "Leaders must be of good character, self-controlled, hospitable and able to teach; serve willingly, not for gain", "1 Tim 3:1-13; 1 Pet 5:2-3"],
          ["Giving", "God loves a cheerful giver; give generously and secretly", "2 Cor 9:6-7; Matt 6:1-4"]
        ], cap: "Main Christian virtues and where to find them" },
        { t: "kp", title: "Key points: faith and works, and giving", items: [
          "Paul teaches that a person is made right with God by faith, not by keeping the law (Rom 5:1; Gal 2:16). James teaches that real faith will be seen in deeds. They are not opposed: one speaks about how we are accepted, the other about how faith proves itself.",
          "Hebrews 11 lists heroes of faith, among them Abel, Noah and Abraham.",
          "Giving includes the tithe (Mal 3:10), but the New Testament stresses willing giving from the heart; Jesus praised the poor widow who gave two small coins (Luke 21:1-4)."
        ] },
        { t: "h", x: "Moral issues and the Christian approach" },
        { t: "table", head: ["Issue", "Christian approach", "Reference"], rows: [
          ["Honesty", "Put away falsehood and speak the truth; do not give false witness", "Eph 4:25; Ex 20:16"],
          ["Corruption and bribery", "Bribes blind the wise; be content, do not extort; love of money is a root of evil", "Ex 23:8; Luke 3:12-14; 1 Tim 6:10"],
          ["Drugs and drunkenness", "The body is a temple of the Holy Spirit; do not be drunk with wine but be filled with the Spirit", "1 Cor 6:19-20; Eph 5:18"],
          ["Cultism and secret societies", "Worship God alone; do not be yoked with unbelievers; have nothing to do with works of darkness; avoid oaths of loyalty to idols", "Ex 20:3; 2 Cor 6:14-18; Eph 5:11"],
          ["Respect for authority", "Obey rulers, pay taxes and honour leaders, but obey God if human orders contradict God's command", "Rom 13:1-7; 1 Pet 2:13-17; Acts 5:29"]
        ], cap: "Moral issues and a Christian response" },
        { t: "kp", title: "Key points: applying it", items: [
          "**Honesty**: Zacchaeus the tax collector repented and repaid four times what he had cheated (Luke 19:1-10).",
          "**Corruption**: John the Baptist told tax collectors to collect no more than was due and soldiers not to extort money (Luke 3:12-14).",
          "**Drugs**: a Christian should care for his body and mind and should help others to recover.",
          "**Cultism** is shown by loyalty to a secret group and violence; Christians put loyalty to Christ first and pursue peace.",
          "**Authority**: Christians are to pray for rulers and to be law-abiding citizens, while refusing to obey an order that goes against God."
        ] },
        { t: "trap", x: "Gifts and fruit are different. 'Speaking in tongues' is a gift; 'self-control' is fruit. Nine are in the fruit list; the gifts list has nine items in 1 Corinthians 12. Also do not say James contradicts Paul: Paul stresses faith for acceptance, James stresses works as proof of faith." },
        { t: "jamb", x: "Typical items: the Holy Spirit's titles, what happened at Pentecost, naming the fruit of the Spirit, naming gifts in 1 Corinthians 12, what Hebrews says faith is, qualities of Christian leaders, how a Christian should treat marriage, bribery and cultism, and the limits of obedience to rulers." },
        { t: "recap", items: ["The Spirit helps, teaches and empowers believers.", "Gifts differ; the fruit is for everyone; love is the greatest.", "Faith saves and works prove faith.", "Christian approach: be honest, reject bribes and drugs, avoid cults, respect authority but obey God first."] },
        { t: "mcq", items: [
          { q: "Which of these is a fruit of the Spirit?", o: ["Healing", "Prophecy", "Self-control", "Speaking in tongues"], a: 2, why: "Self-control is in Galatians 5:22-23; the others are gifts." },
          { q: "Jesus called the Holy Spirit the", o: ["Counsellor", "Shepherd", "Judge", "Redeemer"], a: 0, why: "John 14:16 speaks of another Counsellor." },
          { q: "'Faith without works is dead' is found in", o: ["James", "Romans", "Galatians", "Hebrews"], a: 0, why: "James 2:26." },
          { q: "The Christian's body is described as", o: ["a prison", "a temple of the Holy Spirit", "a servant", "a slave of sin"], a: 1, why: "1 Corinthians 6:19-20." },
          { q: "When a ruler's command opposes God's command, believers should", o: ["obey God rather than men", "rebel violently", "obey the ruler anyway", "leave the country"], a: 0, why: "Peter and the apostles in Acts 5:29." },
          { q: "Giving, according to Paul, should be", o: ["with a cheerful heart", "only at the end of the year", "only from the rich", "to be seen by others"], a: 0, why: "2 Corinthians 9:7." }
        ] }
      ]
    }
  ]
};
