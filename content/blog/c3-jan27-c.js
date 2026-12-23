BLOG_POSTS.push({
  id: "electromagnetism-and-electromagnetic-induction-solved-for-waec-and-jamb",
  title: "Electromagnetism and Electromagnetic Induction Solved for WAEC and JAMB Physics",
  category: "lessons",
  categoryLabel: "Lessons",
  author: "Michael Joseph",
  authorAvatar: "avatar_1",
  publishAt: "2027-01-18T06:00:00+01:00",
  readTime: 8,
  scene: "flask",
  tags: ["electromagnetism", "electromagnetic induction", "Faraday's law", "Lenz's law", "transformer", "WAEC Physics", "JAMB Physics", "NECO Physics"],
  excerpt: "Magnetic fields, the force on a current-carrying wire, Faraday's and Lenz's laws and transformers, with six worked numericals, common mistakes and a practice set with answers.",
  seo: {
    title: "Electromagnetism and Induction: WAEC and JAMB Physics",
    description: "Magnetic fields, force on a conductor, Faraday and Lenz laws and transformers with worked numericals, common mistakes and practice answers.",
    keywords: "electromagnetic induction WAEC, Faraday's law, Lenz's law, transformer numericals, force on current-carrying conductor, JAMB physics electromagnetism, Fleming's left hand rule"
  },
  faq: [
    { q: "What is the difference between Fleming's left-hand rule and right-hand rule?", a: "The left-hand rule is for motors: it gives the direction of the force on a current-carrying conductor in a magnetic field. The right-hand rule is for generators: it gives the direction of the induced current when a conductor moves in a magnetic field. In both, thumb is motion or force, first finger is field and second finger is current." },
    { q: "What does the negative sign in Faraday's law mean?", a: "It is Lenz's law. The induced emf always acts in the direction that opposes the change that produced it. This is conservation of energy: if the induced current helped the change, you would get energy for free." },
    { q: "Why do transformers work only with alternating current?", a: "A transformer needs a changing magnetic flux in the core to induce an emf in the secondary coil. Alternating current keeps the flux changing all the time. Steady direct current gives a constant flux and no induced emf." },
    { q: "Why is electricity transmitted at very high voltage?", a: "For a given power, a higher voltage means a smaller current. Power lost in the cables is I<sup>2</sup>R, so a smaller current wastes far less energy as heat in the lines." },
    { q: "Can a transformer be 100 percent efficient?", a: "Not in practice. Energy is lost as heat in the coils (resistance), as eddy currents in the core, and through magnetisation of the core. Laminated soft-iron cores and thick copper wire reduce these losses." }
  ],
  content: `
<h2>Magnetic fields and the force on a current-carrying conductor</h2>
<p>Electromagnetism appears in WAEC, NECO and JAMB Physics every year, and it is a topic where a few formulas and the direction rules carry most of the marks. Start with the basics.</p>
<p>A <strong>magnetic field</strong> is the region around a magnet or a current where a magnetic force is felt. Field lines leave the north pole and enter the south pole, and they are closest together where the field is strongest. A straight wire carrying current has circular field lines around it, and the direction is found with the right-hand grip rule: thumb along the current, curled fingers show the field. A solenoid (a long coil) has a field like a bar magnet, strong and uniform inside. You make it stronger by increasing the current, adding more turns, or inserting a soft-iron core.</p>
<p>When a wire carrying current sits in a magnetic field, it feels a force. This is the principle of the electric motor and the moving-coil meter. The direction comes from <strong>Fleming's left-hand rule</strong>: hold the thumb, first finger and second finger at right angles. First finger is the Field, second finger is the Current, and the thumb is the Thrust (motion).</p>
[[formula Force on a conductor|F = B x I x L|F is force in newtons, B is magnetic flux density in tesla (T), I is current in amperes, L is the length of wire inside the field in metres. This works when the wire is at right angles to the field.]]
[[qa A wire 0.4 m long carries a current of 5 A at right angles to a magnetic field of flux density 0.2 T. Find the force on the wire|F = B x I x L ; = 0.2 x 5 x 0.4|F = 0.4 N]]
<p>Reverse the current or the field and the force reverses. Make the wire parallel to the field and the force is zero. In a motor, a coil sits between the poles of a magnet and a split-ring commutator reverses the current every half turn, so the coil keeps turning the same way.</p>

<h2>Electromagnetic induction: Faraday's law</h2>
<p>In 1831 Michael Faraday showed that you can produce a current from magnetism. Push a magnet into a coil connected to a sensitive galvanometer and the needle kicks. Pull it out and it kicks the other way. Hold the magnet still inside the coil and nothing happens. So an emf is induced only while the <strong>magnetic flux linking the coil is changing</strong>.</p>
<p>Magnetic flux is the field strength times the area it passes through, measured in weber (Wb). Faraday's law says the induced emf is proportional to the rate of change of flux linkage.</p>
[[formula Faraday's law|E = N x (change in flux) / (change in time)|E is the induced emf in volts, N is the number of turns, change in flux is in Wb and change in time is in seconds. For a straight wire of length L moving at speed v across a field B, E = B x L x v.]]
<p>The emf gets bigger if you move the magnet faster, use a stronger magnet, or add more turns to the coil. These three are the standard answer to "how can the induced emf be increased".</p>
[[qa A coil of 200 turns has the magnetic flux through it fall from 0.05 Wb to 0.01 Wb in 0.5 s. Find the average induced emf|Change in flux = 0.05 - 0.01 = 0.04 Wb ; E = N x (change in flux) / time = 200 x 0.04 / 0.5|E = 16 V]]
[[qa A straight wire 0.3 m long moves at 4 m/s at right angles to a field of 0.5 T. Find the emf induced across its ends|E = B x L x v ; = 0.5 x 0.3 x 4|E = 0.6 V]]

<h2>Lenz's law and the direction of induced current</h2>
<p><strong>Lenz's law</strong>: the direction of the induced current is such that it opposes the change that produces it. Push the north pole of a magnet towards a coil and the end of the coil facing the magnet becomes a north pole too, repelling the magnet. Pull the magnet away and that end becomes a south pole, attracting it back. In both cases you must do work against the opposing force, and that work is the energy that appears as electrical energy. That is why Lenz's law is really conservation of energy.</p>
[[callout key|Which rule do I use|Left-hand rule for a motor (current and field given, find the force). Right-hand rule for a generator (motion and field given, find the current). Lenz's law gives the same answer when you want to explain why.]]
<p>The same idea gives you the <strong>a.c. generator</strong> (dynamo). A coil rotates in a magnetic field, the flux linking it keeps changing, and an alternating emf is induced. It is largest when the coil cuts the field lines fastest and zero when the coil moves parallel to them. Slip rings and brushes carry the current out. Faster rotation, more turns, a stronger field or a larger coil area all raise the emf. In a bicycle dynamo, the same thing happens with a rotating magnet inside a fixed coil.</p>

<h2>Transformers: step-up, step-down and efficiency</h2>
<p>A transformer changes an alternating voltage. It has a primary coil and a secondary coil wound on a laminated soft-iron core. The alternating current in the primary creates a changing flux in the core, and that flux induces an emf in the secondary. If the secondary has more turns than the primary, it is a <strong>step-up</strong> transformer. If it has fewer, it is <strong>step-down</strong>.</p>
[[formula Transformer equations|Vs / Vp = Ns / Np   and   efficiency = (Vs x Is) / (Vp x Ip) x 100 percent|V is voltage, N is number of turns, I is current. The subscripts p and s mean primary and secondary. For an ideal transformer the efficiency is 100 percent so Vp x Ip = Vs x Is.]]
[[qa A transformer has 500 turns on the primary and 100 turns on the secondary. The primary is connected to 240 V a.c. Find the secondary voltage|Vs / Vp = Ns / Np ; Vs = 240 x 100 / 500|Vs = 48 V, so it is a step-down transformer]]
[[qa A transformer with a 240 V primary supplies 12 V to a lamp that draws 2 A. The primary current is 0.125 A. Find the efficiency|Output power = 12 x 2 = 24 W ; Input power = 240 x 0.125 = 30 W ; Efficiency = 24 / 30 x 100|Efficiency = 80 percent]]
<p>Another type of question gives you the turns ratio and asks for the current. An ideal transformer with a 240 V primary and a 12 V secondary delivering 5 A has Vp x Ip = Vs x Is, so Ip = 12 x 5 / 240 = 0.25 A. A step-down transformer gives a bigger current on the secondary side, and a step-up gives a smaller one. The power does not increase.</p>
<p>Why does the national grid use high voltage? Suppose 100 kW must be sent along cables of total resistance 5 ohms. At 10,000 V the current is 100,000 / 10,000 = 10 A, so the power wasted as heat is I<sup>2</sup>R = 10 x 10 x 5 = 500 W. At 2,000 V the current is 50 A and the loss is 50 x 50 x 5 = 12,500 W, twenty-five times more. This is why power stations step the voltage up for transmission and substations step it down again near our homes.</p>
<p>Energy losses in a real transformer come from the resistance of the coil wires (use thick copper), eddy currents in the core (laminate the core in thin insulated sheets) and repeated magnetisation of the core (use soft iron).</p>

<h2>Common mistakes and practice set</h2>
<ul>
<li>Saying an emf is induced because a magnet is inside a coil. It is the change in flux that matters, not the presence of the magnet.</li>
<li>Mixing up the left-hand rule (motors) and the right-hand rule (generators).</li>
<li>Forgetting that a transformer works only on a.c., or claiming it can give more power out than in.</li>
<li>Using the turns ratio the wrong way round. Voltage follows Ns / Np, but current follows Np / Ns.</li>
<li>Leaving out the unit of flux density: it is tesla (T), which equals Wb per square metre.</li>
</ul>
<p><strong>Practice questions.</strong></p>
<ol>
<li>A wire 0.5 m long carries 3 A at right angles to a field of 0.4 T. Find the force.</li>
<li>A coil of 100 turns has the flux through it change from 0.02 Wb to 0.08 Wb in 0.3 s. Find the average emf.</li>
<li>A transformer has 1,000 turns on the primary and 50 turns on the secondary. If the primary voltage is 240 V, find the secondary voltage.</li>
<li>A transformer is 90 percent efficient. Its output power is 45 W. Find the input power.</li>
</ol>
<p><strong>Answers.</strong> (1) F = 0.4 x 3 x 0.5 = 0.6 N. (2) E = 100 x 0.06 / 0.3 = 20 V. (3) Vs = 240 x 50 / 1000 = 12 V. (4) Input = 45 / 0.9 = 50 W.</p>

<h2>What to do today</h2>
[[checklist Write F = BIL and E = N x change in flux / time on a card ; Redo the transformer efficiency example without looking ; Explain Lenz's law aloud in two sentences using a magnet and a coil ; Practise drawing Fleming's left-hand rule with the correct finger labels ; Attempt one past WAEC electromagnetism question on the EliteScholars app]]
`
},
{
  id: "how-to-plan-your-study-day-around-your-energy-levels",
  title: "How to Plan Your Study Day Around Your Energy Levels (Nigerian Student Edition)",
  category: "study-tips",
  categoryLabel: "Study Tips",
  author: "Michael Joseph",
  authorAvatar: "avatar_1",
  publishAt: "2027-01-20T06:00:00+01:00",
  readTime: 7,
  scene: "clock",
  tags: ["study timetable", "energy levels", "time management", "study routine", "power cuts", "commuting", "exam preparation"],
  excerpt: "A timetable built on the clock does not survive a power cut, a long commute or a noisy shared room. Here is how to match your hardest subjects to your best hours and still study when things go wrong.",
  seo: {
    title: "Plan Your Study Day Around Your Energy Levels",
    description: "Find your best study hours, match tasks to your energy, and plan around power cuts, commuting and shared rooms with a simple routine.",
    keywords: "study timetable Nigerian students, how to study with power cuts, best time to study, study routine SS3, energy levels study plan, study while commuting"
  },
  faq: [
    { q: "What is the best time of day to study?", a: "It differs from person to person. Many students concentrate best in the morning, others late in the evening. Track your focus for one week and put your hardest subject in the period when you feel most alert." },
    { q: "How many hours should an SS3 student study per day?", a: "There is no magic number. Two to four focused hours on a school day, spread across sessions with breaks, usually beats a long tired marathon. On weekends you can do more. Quality of attention matters more than hours on the clock." },
    { q: "How do I study when there is no light or data?", a: "Keep a low-energy, offline task list ready: past question corrections from printed pages, flashcards, handwritten summaries and practice from your notebook. Charge your phone and power bank whenever there is light, and download your lessons while you have data." },
    { q: "How do I study in a shared room with noise?", a: "Agree fixed quiet hours with the people you share with, use the library or a neighbour's quiet space for hard topics, and save light revision such as flashcards for noisy times. Earplugs or headphones with no music can also help." },
    { q: "Should I study late at night before an exam?", a: "Avoid it as a habit. Sleep is when your brain consolidates what you learned. Study the hard material earlier and use the night before only for a light review of summaries, then sleep." }
  ],
  content: `
<h2>Why a clock-based timetable keeps failing</h2>
<p>Many students copy a timetable that says "4 pm to 6 pm: Mathematics" and then abandon it in three days. The usual reason is not laziness. The timetable ignores the fact that your attention is not the same at every hour. At 4 pm you may have just come back from school, hungry and tired. Maths at that time is a battle you lose before you start.</p>
<p>A better plan is based on <strong>energy</strong>, not just time. You have high-energy hours, medium-energy hours and low-energy hours in the day. Put the hard, new, thinking-heavy work in the high hours, routine work in the medium hours, and light jobs in the low ones. Then you spend the same number of hours but get more learning from them.</p>

<h2>Find your high, medium and low hours</h2>
<p>You do not need an app for this. For one week, write down at three points in the day (for example 6 am, 2 pm and 8 pm) a number from 1 to 5 for how alert you feel, and one line on what you were doing, such as "just ate" or "slept badly". By the end of the week you will see a pattern. Most people find one clear peak, one slump after a heavy meal or a long school day, and one smaller second wind.</p>
<p>Be honest. If you are a person who wakes up sharp at 5 am, your best hours may be before anyone else is awake. If you are not, forcing a 5 am routine will only teach you to hate studying. Use the pattern you actually have.</p>
[[bars One student's week of energy scores out of 5|6 am=4 ; 10 am=2 ; 2 pm=1 ; 5 pm=3 ; 8 pm=4 ; 10 pm=2|out of 5]]
<p>The chart above is an example, not research. In this case the hard subject belongs at 6 am or 8 pm, and the 2 pm slump is for washing, cooking or light reading.</p>

<h2>Match the task to the energy</h2>
<table>
<tr><th>Energy level</th><th>Best tasks</th><th>Examples</th></tr>
<tr><td>High</td><td>New or difficult topics, calculations, essay planning</td><td>Physics numericals, organic chemistry, a Maths topic you fear</td></tr>
<tr><td>Medium</td><td>Practising what you already understand</td><td>Past question sets, correcting mistakes, rewriting notes</td></tr>
<tr><td>Low</td><td>Light review and organising</td><td>Flashcards, listing formulas, preparing tomorrow's bag and notes</td></tr>
</table>
<p>Within a high-energy block, work in sessions of about 40 to 50 minutes with a 5 to 10 minute break. During the break, stand up, drink water and move. Do not open a social app, because ten minutes there easily becomes an hour.</p>
[[callout tip|Eat the hardest subject first|Before you start, write the single most important task for the session on a piece of paper. Do that task first while your energy is highest and only then touch the easier ones.]]

<h2>Plan for power cuts</h2>
<p>Unstable electricity is a fact of life, so a plan that needs light for every minute will break. Instead, split your tasks into two lists.</p>
<ul>
<li><strong>Power-needed list:</strong> watching or listening to lessons, CBT practice on a phone or laptop, printing, charging, downloading.</li>
<li><strong>No-power list:</strong> working through printed or handwritten past questions, writing summaries, revising flashcards, explaining a topic aloud to yourself, drawing diagrams.</li>
</ul>
<p>When light comes, charge your phone and power bank first, then use the power for the first list. When it goes, switch to the second list without complaining. A small rechargeable lamp or torch is a cheap investment for evening reading. Download lessons or notes while you have data and light so that your plan does not depend on the network.</p>
[[flow Light comes ; Charge phone and power bank ; Do power-needed tasks ; Light goes ; Switch to the no-power list]]

<h2>Use the commute and the shared room</h2>
<p>If you spend an hour or more going to and from school, that is two study blocks hiding in plain sight, as long as you are not standing in a crowded bus with no room to hold a book. Pick tasks that suit the situation:</p>
<ul>
<li><strong>Low-energy but useful:</strong> flashcards, a short list of formulas, key definitions on a small card, or an audio recording of a summary you made yourself.</li>
<li><strong>Not for the commute:</strong> new calculations and long essays. Save those for a desk.</li>
</ul>
<p>In a <strong>shared room</strong>, you cannot control the noise, so control the schedule. Ask the others in the house for a fixed quiet hour and keep it the same every day so it becomes a habit. During noisy hours, do tasks that tolerate interruption, such as flashcards and tidying notes. If a library, church hall or school classroom is quiet after hours, use it for the hardest sessions. Keep your books, pens and calculator in one place so that starting takes one minute.</p>

<h2>Protect sleep, food and breaks</h2>
<p>Energy is not only a timetable issue. A student who sleeps four hours, skips breakfast and drinks only energy drinks will have low energy at every hour. Try to keep a fairly fixed sleep time. Eat something real before your hardest session and drink water through the day. A short walk or stretch between sessions helps more than scrolling on your phone.</p>
[[compare Common routine|Energy-based routine|Same timetable every day regardless of how you feel ; Hardest subject at 2 pm after school ; Studying until 2 am before every test|Hardest subject in your best hours ; Light tasks during the slump ; Fixed bedtime and a short review the night before]]
<p>Finally, build in slack. Plan only five or six study blocks for a normal day and leave the rest empty. Power cuts, visitors and illness will use that space, and your plan will still survive.</p>

<h2>A sample day you can adapt</h2>
[[timeline 5:30 am::Wake and fetch water or prepare for school ; 6:00 am::Hard subject block while the house is quiet ; 3:30 pm::Rest, eat and handle chores ; 5:00 pm::Practise past questions and correct errors ; 8:00 pm::Second hard block or new topic ; 9:30 pm::Flashcards, list tomorrow's tasks and sleep]]
<p>If your best hours are different, move the blocks. The idea is the same: hard work at the peak, practice in the middle, light work in the slump, and a clear stop time.</p>

<h2>What to do today</h2>
[[checklist Rate your alertness from 1 to 5 at three times today and write it down ; Choose tomorrow's single hardest topic and place it in your best hour ; Make a no-power list of five tasks you can do by torchlight ; Charge your phone and power bank as soon as there is light ; Set a fixed bedtime and tell the people you share a room with your quiet hour]]
`
},
{
  id: "neco-physics-practical-questions-solved-and-explained",
  title: "NECO Physics Practical Questions Solved and Explained: Tables, Graphs and Conclusions",
  category: "neco",
  categoryLabel: "NECO",
  author: "Michael Joseph",
  authorAvatar: "avatar_1",
  publishAt: "2027-01-22T06:00:00+01:00",
  readTime: 9,
  scene: "pencil",
  tags: ["NECO Physics", "physics practical", "simple pendulum", "Ohm's law", "refraction", "specific heat capacity", "graph plotting"],
  excerpt: "How to handle typical NECO Physics practical experiments: record readings in a table, plot a graph, find the slope, calculate and write a conclusion, with worked numbers for four common experiments.",
  seo: {
    title: "NECO Physics Practical Solved: Tables, Graphs, Slope",
    description: "Worked examples of common physics practicals: pendulum, Ohm's law, refraction and specific heat capacity, with tables, graphs and conclusions.",
    keywords: "NECO physics practical, physics practical questions and answers, simple pendulum experiment, Ohm's law practical, refraction practical, specific heat capacity practical, how to plot graph physics"
  },
  faq: [
    { q: "How do I score well in a NECO Physics practical?", a: "Follow the instructions exactly, record every reading in a neat table with units, plot a large and correct graph, show your slope calculation and state the precautions and conclusion clearly. Examiners give marks for each of these steps, not just the final answer." },
    { q: "How many readings should I take?", a: "Take as many as the question asks, usually five or six, and spread them evenly across the range. Always repeat timing readings where required and write down the average." },
    { q: "What are the usual precautions to write?", a: "Examples: avoid parallax error by reading at eye level, check for zero error on instruments, switch off the circuit when not taking readings so the wire does not heat, and use a small angle of swing for a pendulum. Choose the ones that fit your experiment." },
    { q: "How do I find the slope of a graph?", a: "Draw the best straight line through your points, choose two points far apart on the line (not data points), read their coordinates, and use slope = change in y divided by change in x. Show the triangle on the graph and include units." },
    { q: "Do I lose marks if my result is different from the expected value?", a: "Usually not if your method, table, graph and working are correct. Real experiments have errors. State possible sources of error honestly instead of changing your readings." }
  ],
  content: `
<h2>What the examiner is really marking</h2>
<p>Whether the practical is a pendulum, a circuit or a ray-tracing exercise, the marking pattern is usually the same. Marks go to your <strong>readings in a table</strong>, correct <strong>units and decimal places</strong>, a <strong>graph</strong> with good scales, the <strong>slope</strong>, your <strong>calculation</strong>, the <strong>precautions</strong> and a clear <strong>conclusion</strong>. Many students lose marks not because they cannot do the physics, but because they leave one of these steps out. This post uses four typical experiments with worked numbers. The numbers are made up for practice and are not from any past paper. Follow your own question paper's instructions in the exam.</p>
[[flow Read the instructions ; Take readings ; Fill the table ; Plot the graph ; Find the slope ; Calculate ; Write precautions and conclusion]]

<h2>Table, graph and slope rules that apply to every practical</h2>
<ul>
<li><strong>Table:</strong> put the quantity and its unit in the column heading, for example L / m or T<sup>2</sup> / s<sup>2</sup>. Do not repeat units in each cell. Use the same number of decimal places down a column, matching the precision of the instrument.</li>
<li><strong>Axes:</strong> the independent variable (the one you change) goes on the x-axis. Label both axes with quantity and unit.</li>
<li><strong>Scale:</strong> choose a scale so the points fill more than half the graph paper in both directions, and use easy steps like 1, 2, 5 or 10 squares. Avoid scales like 3 squares to 1 unit.</li>
<li><strong>Points and line:</strong> mark points with a small cross or a dot in a circle, then draw a thin best-fit line with a ruler, with points balanced above and below it.</li>
<li><strong>Slope:</strong> pick two points on the line, far apart, and draw a triangle. Slope = (y2 - y1) / (x2 - x1).</li>
</ul>
[[callout key|Common graph mistake|Using the data points themselves to calculate the slope. Always read the coordinates from the best-fit line, because your data points contain errors and the line averages them.]]

<h2>Experiment 1: simple pendulum and the value of g</h2>
<p>Aim: to find the acceleration due to gravity g using a simple pendulum. Set up a bob on a thread of length L. Displace it by a small angle (under 10 degrees), release and time 20 oscillations with a stopwatch. Divide by 20 to get the period T. Repeat for five lengths.</p>
<p>The theory: T = 2 x pi x sqrt(L / g). Squaring, T<sup>2</sup> = (4 x pi<sup>2</sup> / g) x L, so a graph of T<sup>2</sup> against L is a straight line through the origin with slope 4 x pi<sup>2</sup> / g.</p>
<table>
<tr><th>L / m</th><th>Time for 20 oscillations / s</th><th>T / s</th><th>T<sup>2</sup> / s<sup>2</sup></th></tr>
<tr><td>0.40</td><td>25.4</td><td>1.27</td><td>1.61</td></tr>
<tr><td>0.60</td><td>31.1</td><td>1.56</td><td>2.42</td></tr>
<tr><td>0.80</td><td>35.9</td><td>1.80</td><td>3.22</td></tr>
<tr><td>1.00</td><td>40.1</td><td>2.00</td><td>4.02</td></tr>
<tr><td>1.20</td><td>44.0</td><td>2.20</td><td>4.84</td></tr>
</table>
[[qa Using the pendulum readings above, find g from the graph of T<sup>2</sup> against L|Pick two points on the best-fit line: (0.40 m and 1.61 s<sup>2</sup>) and (1.20 m and 4.84 s<sup>2</sup>) ; Slope = (4.84 - 1.61) / (1.20 - 0.40) = 3.23 / 0.80 = 4.04 s<sup>2</sup> per m ; Slope = 4 x pi<sup>2</sup> / g so g = 4 x 9.87 / 4.04 = 39.48 / 4.04|g = 9.8 m/s<sup>2</sup> approximately]]
<p><strong>Precautions:</strong> use a small angle of swing, start timing when the bob passes the centre point, measure L from the point of suspension to the centre of the bob, and avoid air draughts. <strong>Conclusion:</strong> the graph of T<sup>2</sup> against L is a straight line through the origin, so T<sup>2</sup> is directly proportional to L, and g is about 9.8 m/s<sup>2</sup>.</p>

<h2>Experiment 2: Ohm's law and the resistance of a wire</h2>
<p>Aim: to verify Ohm's law and find the resistance R of a resistor. Connect a cell (or battery), rheostat, ammeter in series and voltmeter in parallel across the resistor. Change the current with the rheostat and read V and I each time. Switch off between readings so the wire does not heat.</p>
<table>
<tr><th>V / V</th><th>I / A</th><th>R = V / I / ohm</th></tr>
<tr><td>1.0</td><td>0.10</td><td>10.0</td></tr>
<tr><td>2.0</td><td>0.20</td><td>10.0</td></tr>
<tr><td>3.0</td><td>0.31</td><td>9.7</td></tr>
<tr><td>4.0</td><td>0.40</td><td>10.0</td></tr>
<tr><td>5.0</td><td>0.50</td><td>10.0</td></tr>
</table>
[[qa From the table above find the resistance using the slope of the V against I graph|Take two points on the best-fit line: (0.10 A and 1.0 V) and (0.50 A and 5.0 V) ; Slope = (5.0 - 1.0) / (0.50 - 0.10) = 4.0 / 0.40|Resistance R = 10 ohms]]
<p>Averaging the calculated R values gives (10.0 + 10.0 + 9.7 + 10.0 + 10.0) / 5 = 9.9 ohms, close to the graph value. The graph is better because it averages out errors. <strong>Conclusion:</strong> V against I is a straight line through the origin, so the current is directly proportional to the voltage at constant temperature, which verifies Ohm's law. <strong>Precautions:</strong> check the ammeter and voltmeter for zero error, ensure tight connections, and keep the circuit open when you are not reading.</p>

<h2>Experiment 3: refractive index of glass</h2>
<p>Aim: to determine the refractive index of a glass block. Place the block on white paper, draw its outline, draw a normal and an incident ray at an angle i, and fix two pins on it. Look through the other side and place two more pins in line with the images. Remove the block, join the pin marks to get the emergent ray, join the entry and exit points to get the refracted ray inside the glass, and measure the angle of refraction r. Repeat for five angles.</p>
<table>
<tr><th>i / degrees</th><th>r / degrees</th><th>sin i</th><th>sin r</th></tr>
<tr><td>20</td><td>13</td><td>0.342</td><td>0.225</td></tr>
<tr><td>30</td><td>19</td><td>0.500</td><td>0.326</td></tr>
<tr><td>40</td><td>25</td><td>0.643</td><td>0.423</td></tr>
<tr><td>50</td><td>30</td><td>0.766</td><td>0.500</td></tr>
<tr><td>60</td><td>35</td><td>0.866</td><td>0.574</td></tr>
</table>
[[qa Find the refractive index n from the graph of sin i against sin r|Snell's law: n = sin i / sin r, so the slope of the graph is n ; Take two points on the line: (0.225 and 0.342) and (0.574 and 0.866) ; Slope = (0.866 - 0.342) / (0.574 - 0.225) = 0.524 / 0.349|n = 1.50]]
<p>The mean of the five individual ratios sin i / sin r is about 1.52, which agrees. <strong>Conclusion:</strong> sin i is directly proportional to sin r, so the ratio is constant and the refractive index of the glass is about 1.5. <strong>Precautions:</strong> use sharp pencils and thin lines, place pins far apart (at least 5 cm) and look at the base of the pins, and do not move the block while tracing.</p>

<h2>Experiment 4: specific heat capacity by the electrical method</h2>
<p>Aim: to find the specific heat capacity of a metal block. Place a heater and a thermometer in holes in an aluminium block of mass 1.0 kg, wrap the block in lagging, and record the starting temperature. Switch on the heater (rated 50 W), time 10 minutes, switch off and record the highest temperature reached. Suppose the temperature rises by 33.5 K.</p>
[[qa Find the specific heat capacity of the block|Electrical energy supplied = P x t = 50 x 600 = 30,000 J ; Heat gained by block = m x c x change in temperature = 1.0 x c x 33.5 ; So c = 30,000 / (1.0 x 33.5)|c = 896 J/kg K approximately]]
<p>Textbooks give about 900 J/kg K for aluminium, so this is a good result. In real experiments, some heat escapes, so the energy actually gained by the block is less than 30,000 J and your measured c is usually a bit too high. <strong>Precautions:</strong> lag the block well, put a few drops of oil in the thermometer hole for good contact, read the highest temperature reached after switching off, and use a heater and supply that give steady power. <strong>Conclusion:</strong> the specific heat capacity of aluminium is about 900 J/kg K. For a mixture experiment, the idea is the same: heat lost by the hot body equals heat gained by the cold one.</p>

<h2>How to write errors, precautions and conclusions</h2>
<p>Keep each one short and specific to the experiment. For <strong>sources of error</strong> say what actually goes wrong, such as human reaction time in starting and stopping the stopwatch, the thread stretching, parallax in reading a scale, or heat lost to the surroundings. For <strong>precautions</strong> say what you did to reduce them. For the <strong>conclusion</strong> state the relationship you found (for example "V is directly proportional to I") and the final value with its unit. If your result is a little different from the accepted value, say so honestly instead of changing your numbers.</p>
[[compare Weak practical answer|Strong practical answer|Readings written on scrap paper ; No units in table ; Tiny graph with no scale ; Slope from data points ; No conclusion|All readings in a table with units ; Consistent decimal places ; Large graph using over half the paper ; Slope from two far-apart points on the line ; One-line conclusion with value and unit]]

<h2>What to do today</h2>
[[checklist Practise drawing a table with correct headings and units for the pendulum experiment ; Plot the pendulum or Ohm's law numbers above on graph paper and find the slope yourself ; Write three precautions for each of the four experiments from memory ; Revise the formulas T = 2 x pi x sqrt(L/g) and n = sin i / sin r ; Check your question paper instructions carefully before starting any practical]]
`
});
