export default {
  id: "biology",
  subject: "Biology",
  title: "Biology",
  color: "#065F46",
  tint: "#D1FAE5",
  tagline: "The JAMB UTME Biology syllabus made fast: key facts, labelled diagrams, worked questions and practice you can trust.",
  chapters: [
    {
      id: "nervous-senses",
      title: "The Nervous System, Sense Organs and Behaviour",
      goal: "After this chapter you can describe the nervous system, a reflex arc, the eye and ear, and the roles of the main sense organs.",
      blocks: [
        { t: "p", x: "The nervous system detects changes (stimuli) and produces quick responses. JAMB asks for the parts of the nervous system, the reflex arc and the structure and function of the eye and ear." },
        { t: "kp", title: "Key points: nervous system", items: [
          "The **central nervous system (CNS)** is the brain and spinal cord; the **peripheral nervous system** is the nerves linking them to the body.",
          "A **neurone** has a cell body, dendrites (receive impulses) and an axon (carries impulses away), often covered by a fatty **myelin sheath** that speeds conduction.",
          "**Sensory (afferent)** neurones carry impulses to the CNS; **motor (efferent)** neurones carry them to effectors (muscles and glands); **relay (intermediate)** neurones link them in the spinal cord.",
          "A **synapse** is the gap between two neurones; a chemical (neurotransmitter) crosses it, so impulses pass in one direction only.",
          "The **autonomic nervous system** controls involuntary actions: the sympathetic division prepares for emergency (fight or flight) and the parasympathetic division restores calm.",
          "A **reflex action** is rapid, automatic and protective (withdrawing a hand from fire, blinking, the knee jerk); a **voluntary action** involves the brain."
        ] },
        { t: "fig", svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reflex arc from receptor in skin along sensory neurone to spinal cord, relay neurone and motor neurone to muscle effector"><rect x="14" y="10" width="612" height="250" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g stroke="#065F46" stroke-width="4" fill="none"><path d="M90 60 C140 60 170 110 230 130"/><path d="M230 130 H330"/><path d="M330 130 C390 130 430 70 490 70"/></g><g stroke="#B45309" stroke-width="3"><rect x="220" y="100" width="130" height="80" rx="14" fill="#FEF3C7"/></g><g fill="#E4572E"><circle cx="90" cy="60" r="12"/></g><g fill="#2FA36B"><rect x="478" y="55" width="40" height="30" rx="6"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#2b2118" text-anchor="middle"><text x="90" y="36">Receptor</text><text x="90" y="92" font-weight="normal" fill="#8a7a66">(skin)</text><text x="160" y="104" fill="#065F46">Sensory neurone</text><text x="285" y="144">Relay neurone</text><text x="285" y="164" font-weight="normal">(spinal cord)</text><text x="420" y="100" fill="#065F46">Motor neurone</text><text x="498" y="40">Effector</text><text x="498" y="108" font-weight="normal" fill="#8a7a66">(muscle)</text><text x="320" y="236" fill="#B45309">Stimulus → receptor → sensory → relay → motor → effector → response</text></g></svg>`, cap: "A reflex arc is the pathway from stimulus to response without needing the brain to decide." },
        { t: "h", x: "The eye" },
        { t: "kp", title: "Key points: the eye", items: [
          "**Cornea:** transparent front; refracts most light. **Iris:** coloured ring that controls the size of the pupil. **Pupil:** opening for light.",
          "**Lens:** adjusts to focus (accommodation). **Ciliary muscles** and **suspensory ligaments** change its shape.",
          "**Retina:** layer of light-sensitive cells. **Rods** work in dim light (black and white); **cones** work in bright light and give colour.",
          "**Yellow spot (fovea)** gives the sharpest vision; the **blind spot** has no receptors because the optic nerve leaves there.",
          "**Choroid:** dark pigmented layer that prevents reflection and supplies blood. **Sclera:** tough white outer coat.",
          "For **near objects** the ciliary muscles contract, the ligaments slacken and the lens becomes thicker (more convex); for **distant** objects the reverse happens.",
          "In **bright light** the pupil constricts; in **dim light** it dilates."
        ] },
        { t: "table", head: ["Eye defect", "Cause", "Correction"], rows: [
          ["Short sight (myopia)", "Eyeball too long; image forms in front of the retina", "Concave (diverging) lens"],
          ["Long sight (hypermetropia)", "Eyeball too short; image forms behind the retina", "Convex (converging) lens"],
          ["Astigmatism", "Uneven curvature of the cornea", "Cylindrical lens"],
          ["Cataract", "Cloudy lens", "Surgery to replace the lens"]
        ], cap: "Common eye defects" },
        { t: "h", x: "The ear" },
        { t: "kp", title: "Key points: the ear", items: [
          "**Outer ear:** pinna collects sound and the auditory canal carries it to the eardrum.",
          "**Middle ear:** three ear bones (malleus, incus, stapes) pass vibrations to the oval window; the **Eustachian tube** equalises pressure with the throat.",
          "**Inner ear:** the **cochlea** converts vibrations into nerve impulses for hearing; the **semicircular canals** detect movement and balance.",
          "The **auditory nerve** carries impulses to the brain.",
          "Other senses: **tongue** (taste buds: sweet, sour, salt, bitter, umami), **nose** (smell), **skin** (touch, pressure, pain, temperature)."
        ] },
        { t: "ex", q: "Trace the path of a pain impulse when a hand touches a hot object.", steps: ["Receptor in the skin detects the stimulus.", "Sensory neurone carries the impulse to the spinal cord.", "Relay neurone passes it to the motor neurone.", "Motor neurone carries it to the muscle, which contracts and withdraws the hand."], a: "Receptor → sensory neurone → relay neurone → motor neurone → effector (muscle)" },
        { t: "trap", x: "Do not confuse the **iris** (controls pupil size) with the **retina** (receives light) or the **cornea** (does most of the bending of light). In short sight the lens is not weak: the eyeball is too long, and a concave lens is the correction. Rods are for dim light, cones for colour." },
        { t: "jamb", x: "Expect labelling the eye or ear, the function of the retina, iris or cochlea, the reflex arc, short and long sight, accommodation and the difference between a reflex and a voluntary action." },
        { t: "recap", items: ["CNS = brain + spinal cord.", "Reflex arc: receptor, sensory, relay, motor, effector.", "Retina: rods (dim light) and cones (colour).", "Cochlea: hearing; semicircular canals: balance."] },
        { t: "mcq", items: [
          { q: "The part of the eye that controls the amount of light entering is the", o: ["iris", "retina", "cornea", "lens"], a: 0, why: "The iris changes the size of the pupil." },
          { q: "Short sight is corrected with a", o: ["concave lens", "convex lens", "plane mirror", "prism"], a: 0, why: "A diverging lens moves the image back onto the retina." },
          { q: "The organ of balance is the", o: ["semicircular canals", "cochlea", "eardrum", "pinna"], a: 0, why: "They detect head movement." },
          { q: "A neurone that carries impulses from the CNS to a muscle is", o: ["motor", "sensory", "relay", "afferent"], a: 0, why: "Motor (efferent) neurones go to effectors." }
        ] }
      ]
    },
    {
      id: "hormones-homeostasis",
      title: "Hormones, Homeostasis and the Endocrine System",
      goal: "After this chapter you can name the main glands and hormones, explain feedback and describe how the body controls temperature, water and blood sugar.",
      blocks: [
        { t: "p", x: "Hormones are chemical messengers made by glands and carried in the blood. They act more slowly than nerves, but their effects last longer. Homeostasis keeps the internal environment steady." },
        { t: "table", head: ["Gland", "Hormone", "Main effect"], rows: [
          ["Pituitary (master gland)", "Growth hormone, ADH, FSH, LH", "Controls growth, water balance and other glands"],
          ["Thyroid", "Thyroxine", "Controls metabolic rate; lack of iodine causes goitre"],
          ["Adrenal", "Adrenaline", "Prepares for fight or flight: raises heart rate and blood sugar"],
          ["Pancreas (islets)", "Insulin and glucagon", "Control blood sugar"],
          ["Ovary", "Oestrogen, progesterone", "Female characteristics and the menstrual cycle"],
          ["Testis", "Testosterone", "Male characteristics and sperm production"]
        ], cap: "The main endocrine glands and hormones" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Negative feedback loop for blood sugar: high sugar leads insulin to lower it, low sugar leads glucagon to raise it"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><rect x="230" y="110" width="180" height="60" rx="30" fill="#D1FAE5" stroke="#065F46" stroke-width="3"/><g font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle"><text x="320" y="146" fill="#065F46">Normal blood sugar</text><rect x="60" y="30" width="190" height="50" rx="10" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="155" y="52" fill="#E4572E">Blood sugar too high</text><text x="155" y="70" font-weight="normal" fill="#2b2118">after a meal</text><rect x="390" y="30" width="190" height="50" rx="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="485" y="52" fill="#1D4ED8">Blood sugar too low</text><text x="485" y="70" font-weight="normal" fill="#2b2118">after fasting</text><text x="155" y="214" fill="#E4572E">Pancreas releases INSULIN</text><text x="155" y="234" font-weight="normal" fill="#2b2118">liver stores glucose as glycogen</text><text x="485" y="214" fill="#1D4ED8">Pancreas releases GLUCAGON</text><text x="485" y="234" font-weight="normal" fill="#2b2118">liver turns glycogen to glucose</text></g><g stroke="#2b2118" stroke-width="3" fill="none"><path d="M155 82 L250 118"/><path d="M485 82 L390 118"/><path d="M250 165 L180 195"/><path d="M390 165 L460 195"/></g></svg>`, cap: "Negative feedback: the body corrects a change in either direction to keep blood sugar near normal." },
        { t: "kp", title: "Key points: homeostasis", items: [
          "**Homeostasis** is the maintenance of a constant internal environment (temperature, water, blood sugar, pH).",
          "**Negative feedback** reverses any change and brings the level back to normal.",
          "**Temperature control:** the hypothalamus in the brain senses blood temperature. When hot: sweating, vasodilation (skin blood vessels widen), hairs lie flat. When cold: shivering, vasoconstriction, hairs stand erect, less sweating.",
          "**Water balance:** if the blood is too concentrated, the pituitary releases **ADH**, the kidney tubules reabsorb more water and the urine is small and concentrated. If there is too much water, less ADH is released and the urine is dilute.",
          "**Blood sugar:** high sugar causes insulin release; low sugar causes glucagon release. **Diabetes mellitus** results from too little insulin (high blood sugar, glucose in urine, thirst, weight loss).",
          "The **kidneys** and **liver** are the main organs of homeostasis; the liver also breaks down alcohol and toxins and makes urea from excess amino acids."
        ] },
        { t: "h", x: "Nerves versus hormones" },
        { t: "compare", left: { title: "Nervous system", items: ["Uses electrical impulses along neurones.", "Very fast response.", "Short-lived effect.", "Acts on a specific target (muscle or gland)."] }, right: { title: "Endocrine system", items: ["Uses chemical hormones in the blood.", "Slower response.", "Longer-lasting effect.", "Reaches the whole body, acting on target organs."] } },
        { t: "kp", title: "Key points: plant hormones and responses", items: [
          "**Auxin** (indole acetic acid) is made in shoot tips; it makes cells elongate, causing growth towards light (**phototropism**).",
          "Shoots show **positive phototropism** and **negative geotropism**; roots show **positive geotropism** (grow down) and negative phototropism.",
          "**Gibberellins** promote stem growth and seed germination; **cytokinins** promote cell division; **ethylene** ripens fruit; **abscisic acid** causes dormancy and leaf fall.",
          "A **tropism** is a growth response in a direction related to the stimulus; a **nastic movement** (a mimosa leaf folding when touched) is not directional.",
          "Synthetic auxins act as **selective weedkillers** (2,4-D kills broadleaf weeds) and **rooting powder** for cuttings."
        ] },
        { t: "ex", q: "Explain why a person who has just run a race sweats and has a red face.", steps: ["Exercise raises body temperature, detected by the hypothalamus.", "Sweat glands release sweat, which cools the body as it evaporates.", "Skin blood vessels dilate so more blood flows near the surface and heat is lost."], a: "To lose heat and return to normal temperature (negative feedback)" },
        { t: "trap", x: "Insulin lowers blood sugar; glucagon raises it. Do not reverse them. Also, adrenaline is made by the adrenal glands, not the thyroid; thyroxine is made by the thyroid. And in a cold environment blood vessels constrict (not dilate) to save heat." },
        { t: "jamb", x: "Expect a gland and its hormone, the effect of insulin or ADH, the control of body temperature, the cause of diabetes, goitre, and auxin and phototropism." },
        { t: "recap", items: ["Hormones: chemical, slow, long-lasting.", "Insulin lowers sugar; glucagon raises it.", "ADH conserves water.", "Auxin causes shoot elongation towards light."] },
        { t: "mcq", items: [
          { q: "Which hormone lowers blood sugar?", o: ["Insulin", "Glucagon", "Adrenaline", "Thyroxine"], a: 0, why: "Insulin makes the liver store glucose as glycogen." },
          { q: "The gland called the master gland is the", o: ["pituitary", "thyroid", "adrenal", "pancreas"], a: 0, why: "It controls many other glands." },
          { q: "A lack of iodine in the diet causes", o: ["goitre", "diabetes", "scurvy", "rickets"], a: 0, why: "Thyroxine needs iodine; a deficiency swells the thyroid." },
          { q: "In cold weather the blood vessels in the skin", o: ["constrict", "dilate", "burst", "stay the same"], a: 0, why: "Vasoconstriction reduces heat loss." }
        ] }
      ]
    },
    {
      id: "digestive-skeletal",
      title: "Digestion, the Skeleton, Muscles and Movement",
      goal: "After this chapter you can follow food through the human alimentary canal, describe the main enzymes and describe bones, joints and muscles.",
      blocks: [
        { t: "p", x: "This chapter deals with how food is broken down and how the body is supported and moved. Know the organs in order, the enzymes and their products, and the types of joint." },
        { t: "fig", svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flow of food through mouth, oesophagus, stomach, small intestine and large intestine to anus with enzymes at each stage"><rect x="14" y="10" width="612" height="280" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="30" y="40" width="100" height="56" rx="10" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="80" y="64" fill="#065F46">Mouth</text><text x="80" y="84" font-weight="normal" fill="#2b2118">amylase</text><rect x="150" y="40" width="100" height="56" rx="10" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="200" y="64" fill="#065F46">Oesophagus</text><text x="200" y="84" font-weight="normal" fill="#2b2118">peristalsis</text><rect x="270" y="40" width="100" height="56" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="64" fill="#B45309">Stomach</text><text x="320" y="84" font-weight="normal" fill="#2b2118">pepsin, HCl</text><rect x="390" y="40" width="110" height="56" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="445" y="64" fill="#B45309">Small intestine</text><text x="445" y="84" font-weight="normal" fill="#2b2118">absorption</text><rect x="510" y="40" width="100" height="56" rx="10" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="560" y="64" fill="#E4572E">Large intestine</text><text x="560" y="84" font-weight="normal" fill="#2b2118">water</text></g><g stroke="#2b2118" stroke-width="2.5" fill="#2b2118"><path d="M130 68 H148"/><path d="M250 68 H268"/><path d="M370 68 H388"/><path d="M500 68 H508"/></g><g font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#2b2118"><text x="30" y="140" font-weight="bold">Enzyme and product</text><text x="30" y="170">Amylase: starch → maltose (mouth and pancreas)</text><text x="30" y="194">Pepsin: protein → peptides (stomach, acid pH)</text><text x="30" y="218">Trypsin: protein → peptides (small intestine)</text><text x="30" y="242">Lipase: fat → fatty acids + glycerol (small intestine, bile helps)</text><text x="30" y="266">Maltase, sucrase, lactase: sugars → glucose, fructose, galactose</text></g></svg>`, cap: "Food passes mouth → oesophagus → stomach → small intestine → large intestine → anus, with chemical digestion at each stage." },
        { t: "kp", title: "Key points: digestion", items: [
          "**Ingestion**, digestion, **absorption**, assimilation and egestion are the five stages of nutrition.",
          "**Peristalsis** is the wave of muscle contraction that pushes food along the gut.",
          "The stomach produces **hydrochloric acid** (kills bacteria and gives the acid pH for pepsin) and **mucus** (protects the wall).",
          "**Bile** (made in the liver, stored in the gall bladder) emulsifies fats (makes droplets) and neutralises acid; it contains no enzymes.",
          "The **pancreas** releases amylase, trypsin and lipase; the small intestine finishes digestion and absorbs nutrients through **villi** (large surface area, thin wall, rich blood supply).",
          "The **liver** stores glycogen, makes bile and urea, and detoxifies; the **large intestine** absorbs water and forms faeces.",
          "Teeth: **incisors** cut, **canines** tear, **premolars and molars** grind. Dental formula of an adult human is 2:1:2:3."
        ] },
        { t: "h", x: "Skeleton and movement" },
        { t: "kp", title: "Key points: the skeleton", items: [
          "Functions of the skeleton: **support**, **protection** (skull protects the brain, ribs protect the lungs and heart), **movement**, **making blood cells** (bone marrow) and **mineral storage**.",
          "**Axial skeleton:** skull, vertebral column (33 vertebrae), ribs and sternum. **Appendicular skeleton:** limbs and girdles (pectoral and pelvic).",
          "**Vertebrae** types: cervical (neck, 7; atlas and axis), thoracic (12), lumbar (5), sacral (5 fused) and caudal (4 fused).",
          "**Cartilage** is flexible tissue found at joint ends, in the nose and ear and between vertebrae (discs).",
          "**Ligaments** join bone to bone; **tendons** join muscle to bone.",
          "**Types of joint:** ball-and-socket (hip, shoulder: movement in all directions), hinge (elbow, knee: one plane), pivot (neck: rotation), gliding (wrist) and fixed (skull)."
        ] },
        { t: "kp", title: "Key points: muscles", items: [
          "Three types of muscle: **skeletal** (voluntary, striped), **smooth** (involuntary, in gut and blood vessels) and **cardiac** (heart, involuntary, never tires).",
          "Muscles work in **antagonistic pairs**: when the **biceps** contracts the arm bends (flexion) and the triceps relaxes; when the triceps contracts the arm straightens (extension).",
          "Muscles pull but cannot push, so they act in pairs.",
          "During hard exercise lack of oxygen causes lactic acid build-up and cramp (an **oxygen debt**).",
          "**Calcium** and **vitamin D** build strong bones; lack causes rickets in children and osteoporosis in older adults."
        ] },
        { t: "ex", q: "State the enzyme that digests protein in the stomach and the condition it needs.", steps: ["The stomach produces pepsin.", "It works best in the acidic pH provided by hydrochloric acid."], a: "Pepsin, in acid conditions" },
        { t: "trap", x: "Bile is not an enzyme; it only emulsifies fat, which gives lipase a bigger surface to act on. Ligaments join bone to bone, tendons join muscle to bone: do not swap them. And most absorption occurs in the small intestine, while the large intestine absorbs mainly water." },
        { t: "jamb", x: "Expect labelling the alimentary canal, an enzyme and its product, the role of bile or villi, the types of tooth, antagonistic muscles, joint examples and ligament versus tendon." },
        { t: "recap", items: ["Amylase: starch → maltose; pepsin and trypsin: protein; lipase: fat.", "Villi absorb digested food.", "Tendon: muscle to bone; ligament: bone to bone.", "Biceps and triceps work as an antagonistic pair."] },
        { t: "mcq", items: [
          { q: "Digested food is mainly absorbed in the", o: ["small intestine", "stomach", "large intestine", "oesophagus"], a: 0, why: "Villi give a large absorbing surface." },
          { q: "Bile helps in the digestion of", o: ["fats", "proteins", "starch", "vitamins"], a: 0, why: "It emulsifies fat." },
          { q: "The joint at the elbow is a", o: ["hinge joint", "ball-and-socket joint", "pivot joint", "fixed joint"], a: 0, why: "It moves in one plane only." },
          { q: "Tendons join", o: ["muscle to bone", "bone to bone", "muscle to muscle", "bone to cartilage"], a: 0, why: "Ligaments join bone to bone." }
        ] }
      ]
    },
    {
      id: "health-applied-biology",
      title: "Health, Disease, Microbes and Applied Biology",
      goal: "After this chapter you can name major diseases and their causes, explain immunity, describe the uses of microbes and discuss agriculture and biotechnology.",
      blocks: [
        { t: "p", x: "Health and applied biology link classroom biology to Nigerian life: malaria, cholera, farming and food production. JAMB likes the cause, vector, symptom and control of each disease." },
        { t: "table", head: ["Disease", "Cause", "Spread", "Control"], rows: [
          ["Malaria", "Plasmodium (protozoan)", "Female Anopheles mosquito", "Nets, drain stagnant water, antimalarial drugs"],
          ["Cholera", "Vibrio cholerae (bacterium)", "Contaminated water and food", "Clean water, hygiene, rehydration"],
          ["Typhoid", "Salmonella typhi (bacterium)", "Contaminated food and water, flies", "Sanitation, vaccination"],
          ["Tuberculosis", "Mycobacterium (bacterium)", "Airborne droplets", "BCG vaccine, antibiotics"],
          ["HIV/AIDS", "Virus", "Blood, sexual contact, mother to child", "Safe practices, antiretroviral drugs"],
          ["Sleeping sickness", "Trypanosoma (protozoan)", "Tsetse fly", "Control tsetse fly"],
          ["River blindness", "Onchocerca (nematode)", "Blackfly (Simulium)", "Control blackfly, ivermectin"],
          ["Bilharzia", "Schistosoma (flatworm)", "Contact with water with snail hosts", "Avoid contaminated water, control snails"],
          ["Polio", "Virus", "Faecal-oral, contaminated water", "Vaccination"]
        ], cap: "Major diseases in Nigeria" },
        { t: "fig", svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Malaria life cycle between mosquito and human with parasite stages in blood and liver"><rect x="14" y="10" width="612" height="260" rx="14" fill="#FFFDF7" stroke="#F3E9D6" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" text-anchor="middle"><rect x="40" y="40" width="170" height="60" rx="12" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="125" y="66" fill="#E4572E">Female Anopheles</text><text x="125" y="86" font-weight="normal" fill="#2b2118">bites infected human</text><rect x="235" y="40" width="170" height="60" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><text x="320" y="66" fill="#B45309">Parasite develops</text><text x="320" y="86" font-weight="normal" fill="#2b2118">in the mosquito gut</text><rect x="430" y="40" width="170" height="60" rx="12" fill="#D1FAE5" stroke="#065F46" stroke-width="2"/><text x="515" y="66" fill="#065F46">Mosquito bites</text><text x="515" y="86" font-weight="normal" fill="#2b2118">a healthy person</text><rect x="430" y="160" width="170" height="60" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="515" y="186" fill="#1D4ED8">Parasites enter</text><text x="515" y="206" font-weight="normal" fill="#2b2118">the liver, then red cells</text><rect x="235" y="160" width="170" height="60" rx="12" fill="#FEE2E2" stroke="#E4572E" stroke-width="2"/><text x="320" y="186" fill="#E4572E">Red cells burst</text><text x="320" y="206" font-weight="normal" fill="#2b2118">fever and chills</text><rect x="40" y="160" width="170" height="60" rx="12" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/><text x="125" y="186" fill="#7C3AED">Gametocytes in blood</text><text x="125" y="206" font-weight="normal" fill="#2b2118">picked up by mosquito</text></g><g stroke="#2b2118" stroke-width="2.5" fill="none"><path d="M210 70 H233"/><path d="M405 70 H428"/><path d="M515 102 V158"/><path d="M430 190 H407"/><path d="M235 190 H212"/><path d="M125 158 V102"/></g></svg>`, cap: "The mosquito is the vector: it carries the malaria parasite from person to person." },
        { t: "kp", title: "Key points: health and immunity", items: [
          "A **pathogen** causes disease; a **vector** carries it (the mosquito carries malaria but is not the cause).",
          "**Immunity:** the body's defence. **White blood cells** engulf germs (phagocytes) or make **antibodies** (lymphocytes) that attack specific **antigens**.",
          "**Active immunity:** the body makes its own antibodies, after infection or **vaccination** (a weakened or dead germ), and lasts long.",
          "**Passive immunity:** antibodies are received ready-made (from the mother through the placenta and breast milk, or by injection) and last a short time.",
          "**Antibiotics** (penicillin) kill bacteria but not viruses; misuse leads to resistant strains.",
          "A **balanced diet** has carbohydrates, proteins, fats, vitamins, minerals, water and fibre. Deficiency diseases: kwashiorkor (protein), marasmus (all food), scurvy (vitamin C), rickets (vitamin D), night blindness (vitamin A), anaemia (iron), beriberi (vitamin B₁)."
        ] },
        { t: "h", x: "Microbes, agriculture and biotechnology" },
        { t: "kp", title: "Key points: useful microbes and applied biology", items: [
          "**Yeast** ferments sugar to alcohol and CO₂ (baking, brewing, palm wine); **Lactobacillus** makes yoghurt and cheese; moulds (Penicillium) make antibiotics.",
          "**Nitrogen-fixing bacteria** (Rhizobium in legume root nodules) improve soil fertility; **decomposers** recycle nutrients.",
          "**Crop rotation, fertilisers, irrigation and pest control** raise yields; **mixed cropping** and **fallowing** keep the soil fertile.",
          "**Biotechnology:** use of living things to make useful products. Examples: insulin made by genetically modified bacteria, **tissue culture**, **cloning**, **GM crops**, biogas and compost.",
          "**Pest control methods:** chemical (pesticides), biological (use a natural predator), cultural (rotation) and integrated pest management.",
          "**Food preservation:** drying, salting, smoking, refrigeration, canning and pasteurisation prevent microbes from growing."
        ] },
        { t: "ex", q: "Explain how a vaccine gives protection against a disease.", steps: ["A weakened or killed pathogen carries antigens.", "The body makes antibodies and memory cells against them.", "On later infection the body responds quickly."], a: "It gives active immunity by stimulating antibody production and memory cells" },
        { t: "trap", x: "Malaria is caused by a protozoan, not by the mosquito, and only the female Anopheles transmits it. Antibiotics do not work on viruses such as HIV or polio. And do not confuse active immunity (own antibodies, long-lasting) with passive immunity (borrowed antibodies, short-lived)." },
        { t: "jamb", x: "Expect disease, cause and vector matching, a deficiency disease and its vitamin, active versus passive immunity, a use of yeast or bacteria, crop rotation, food preservation and a biotechnology example." },
        { t: "recap", items: ["Vector carries; pathogen causes.", "Vaccination gives active immunity.", "Match vitamin to deficiency disease.", "Yeast ferments; Rhizobium fixes nitrogen."] },
        { t: "mcq", items: [
          { q: "The vector of malaria is the", o: ["female Anopheles mosquito", "tsetse fly", "housefly", "blackfly"], a: 0, why: "It carries Plasmodium." },
          { q: "A lack of vitamin C causes", o: ["scurvy", "rickets", "beriberi", "night blindness"], a: 0, why: "Scurvy is the vitamin C deficiency disease." },
          { q: "Rhizobium bacteria live in the", o: ["root nodules of legumes", "leaves of cereals", "stomach of cattle", "water"], a: 0, why: "They fix nitrogen for the plant." },
          { q: "Antibodies produced after a vaccine give", o: ["active immunity", "passive immunity", "no immunity", "temporary immunity only"], a: 0, why: "The body makes its own antibodies." }
        ] }
      ]
    }
  ]
};
