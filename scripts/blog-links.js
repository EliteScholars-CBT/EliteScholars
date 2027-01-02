/* scripts/blog-links.js
 * Helpers for blog internal linking, used by build-blog.js:
 *   subjectOf(post)        which school subject a post is about (or null)
 *   relatedFor(post, live) the 4 most relevant other live posts
 *   addInlineLinks(post, live)  links the first mention of a topic to the post that teaches it
 * To link a new topic, add a line to INLINE: the id (or the start of the id) of the
 * post that teaches it, and the phrases that should link to it.
 */

const SUBJECTS = {
  agric: { label: 'Agricultural Science', hub: 'Agricultural Science for WAEC, NECO & JAMB', re: /agricultur|animal-husbandry|soil-formation/ },
  literature: { label: 'Literature in English', hub: 'Literature in English for WAEC, NECO & JAMB', re: /literature|figures-of-speech|simile|hyperbole|poetry|poetic|literary|prose-fiction|analyse-a-novel/ },
  accounting: { label: 'Accounting', hub: 'Accounting for WAEC, NECO & JAMB', re: /book-keeping|final-accounts|cash-book|accounting/ },
  commerce: { label: 'Commerce', hub: 'Commerce for WAEC, NECO & JAMB', re: /commerce|channels-of-distribution|business-documents|business-organisations/ },
  geography: { label: 'Geography', hub: 'Geography for WAEC, NECO & JAMB', re: /geography|map-reading|relief-and-drainage|weather-climate|population-migration|rocks-weathering|mining-energy|transport-and-communication|soil-erosion|africa-physical/ },
  biology: { label: 'Biology', hub: 'Biology for WAEC, NECO & JAMB', re: /biology|photosynthesis|mendelian|digestive|transport-osmosis|cell-biology|excretion|nervous-system|ecology|nutrient-cycles|micro-organisms|classification-of-living|reproduction-and-growth|support-and-movement|plant-structure|variation-evolution/ },
  chemistry: { label: 'Chemistry', hub: 'Chemistry for WAEC, NECO & JAMB', re: /chemistry|mole-concept|acids-bases|electrolysis|chemical-bonding|rates-of-reaction|alkanols|alkali-metals|metals-and-their|nitrogen-sulphur|water-hardness|energy-changes-in-reactions|separation-techniques|laboratory-preparation|petroleum|food-chemistry/ },
  physics: { label: 'Physics', hub: 'Physics for WAEC, NECO & JAMB', re: /physics|newton|electric-charge|current-electricity|waves-sound|heat-|lenses|gravitation|work-energy|simple-harmonic|magnetism|electromagnetism|radioactivity|scalars|pressure-and-fluids|equations-of-motion|atomic-structure-and-introduction/ },
  economics: { label: 'Economics', hub: 'Economics for WAEC, NECO & JAMB', re: /econom|demand-and-supply|elasticity|national-income|unemployment|production-possibility|cost-curves|inflation|money-banking|market-structures|factors-of-production|public-finance|international-trade|labour-population/ },
  government: { label: 'Government', hub: 'Government for WAEC, NECO & JAMB', re: /government|federalism|arms-of-government|elections-political|constitution|colonial|military-rule|legislature|nigeria-independence|political-|human-rights|foreign-policy|public-administration/ },
  mathematics: { label: 'Mathematics', hub: 'Mathematics for WAEC, NECO & JAMB', re: /mathematic|-maths|quadratic|simultaneous|indices|probability|mean-median|trigonometry|sets-and-venn|circle-theorems|mensuration|coordinate-geometry|variation-direct|matrices|sequences-and-series|permutation|number-bases|differentiation|vectors-and|ratio-proportion|algebraic|cumulative-frequency|geometric-constructions/ },
  english: { label: 'English Language', hub: 'English Language for WAEC, NECO & JAMB', re: /english|grammar|concord|comprehension|summary-writing|oral-|tenses|punctuation|idioms|synonym|vocabulary|essays?-|letters?-|direct-and-indirect|sentence|prepositions|word-formation|words-often-confused|clauses|subject-verb/ },
};
const SUBJECT_ORDER = Object.keys(SUBJECTS);

function subjectOf(post) {
  const key = `${post.id} ${post.title || ''}`.toLowerCase().replace(/\s+/g, '-');
  for (const k of SUBJECT_ORDER) if (SUBJECTS[k].re.test(key)) return k;
  return null;
}

const EXAMS = ['jamb', 'waec', 'neco', 'gst'];
const words = (s) => String(s || '').toLowerCase();

function relatedFor(post, live, limit = 4) {
  const subj = subjectOf(post);
  const tags = new Set((post.tags || []).map(words));
  const idWords = words(post.id + ' ' + post.title);
  const scored = live.filter((q) => q.id !== post.id).map((q) => {
    let s = 0;
    if (subj && subjectOf(q) === subj) s += 6;
    for (const t of q.tags || []) if (tags.has(words(t))) s += 2;
    if (q.category === post.category) s += 2;
    const qw = words(q.id + ' ' + q.title);
    for (const e of EXAMS) if (idWords.includes(e) && qw.includes(e)) s += 1;
    return { q, s };
  });
  scored.sort((a, b) => b.s - a.s || new Date(b.q.publishAt) - new Date(a.q.publishAt));
  return scored.slice(0, limit).map((x) => x.q.id);
}

const Q = "(?:'|’|&#39;|&rsquo;)?";
// [start of the target post id, phrases that link to it]
const INLINE = [
  ['quadratic-equations', ['quadratic equations?']],
  ['simultaneous-equations', ['simultaneous equations?']],
  ['indices-and-logarithms', ['indices', 'logarithms?']],
  ['probability-made-simple', ['probability']],
  ['mean-median-mode', ['mean, median and mode', 'grouped data']],
  ['sets-and-venn-diagrams', ['Venn diagrams?']],
  ['trigonometry-and-bearings', ['trigonometry', 'SOHCAHTOA', 'bearings']],
  ['circle-theorems', ['circle theorems?']],
  ['coordinate-geometry', ['coordinate geometry', 'straight[- ]line graphs?']],
  ['number-bases', ['number bases', 'modular arithmetic']],
  ['variation-direct', ['direct and inverse variation', 'joint variation']],
  ['matrices-and-determinants', ['matrices', 'determinants?']],
  ['permutation-and-combination', ['permutations?']],
  ['sequences-and-series', ['arithmetic progression', 'geometric progression']],
  ['differentiation-and-integration', ['differentiation']],
  ['ratio-proportion', ['simple interest', 'profit and loss']],
  ['mensuration-area', ['mensuration']],
  ['algebraic-fractions', ['algebraic fractions']],
  ['cumulative-frequency', ['standard deviation', 'cumulative frequency']],
  ['demand-and-supply', ['demand and supply', 'law of demand']],
  ['price-elasticity', ['price elasticity of demand', 'elasticity of demand']],
  ['national-income', ['national income', 'GDP']],
  ['types-of-unemployment', ['unemployment']],
  ['production-possibility', ['production possibility (?:curve|frontier)']],
  ['cost-curves', ['marginal cost', 'cost curves?']],
  ['inflation-causes', ['inflation']],
  ['money-banking', ['central bank']],
  ['market-structures', ['monopoly', 'perfect competition', 'oligopoly']],
  ['factors-of-production', ['factors of production']],
  ['economic-systems', ['opportunity cost']],
  ['international-trade', ['balance of payments', 'exchange rates?']],
  ['public-finance', ['taxation']],
  ['subject-verb-agreement', ['subject-verb agreement', 'concord']],
  ['summary-writing', ['summary writing', 'summary questions?']],
  ['figures-of-speech-with-examples', ['figures of speech']],
  ['simile-vs-metaphor', ['similes?', 'metaphors?']],
  ['hyperbole-irony', ['hyperbole', 'oxymoron']],
  ['common-idioms', ['idioms', 'proverbs']],
  ['direct-and-indirect-speech', ['direct and indirect speech', 'reported speech']],
  ['punctuation-rules', ['punctuation']],
  ['comprehension-passage', ['comprehension passages?']],
  ['synonyms-and-antonyms', ['synonyms and antonyms']],
  ['oral-english-vowels', ['vowels and consonants']],
  ['how-to-prepare-for-oral-english', ['oral English']],
  ['tenses-and-verb-forms', ['tenses']],
  ['words-often-confused', ['homophones']],
  ['sentence-transformation', ['active and passive voice', 'sentence transformation']],
  ['how-to-write-a-formal-letter', ['formal letters?']],
  ['poetry-appreciation', ['poetry appreciation']],
  ['literary-devices', ['literary devices']],
  ['how-to-analyse-a-novel', ['analyse a novel']],
  ['equations-of-motion', ['equations of motion']],
  ['current-electricity', [`Ohm${Q}s law`]],
  ['heat-temperature-and-gas-laws', ['gas laws?']],
  ['work-energy-power', ['simple machines?']],
  ['newtons-laws', [`Newton${Q}s (?:three )?laws?`]],
  ['simple-harmonic', ['simple harmonic motion']],
  ['scalars-vectors-and-projectile', ['projectile motion']],
  ['electromagnetism', ['electromagnetic induction']],
  ['radioactivity', ['radioactivity']],
  ['lenses-mirrors', ['lenses']],
  ['mole-concept', ['mole concept', 'stoichiometry']],
  ['acids-bases-salts', ['titration']],
  ['electrolysis-and-redox', ['electrolysis', 'redox']],
  ['chemical-bonding', ['chemical bonding', 'periodic trends']],
  ['rates-of-reaction', ['rates? of reaction', 'chemical equilibrium']],
  ['alkanols', ['alkanols', 'esters']],
  ['jamb-chemistry-organic', ['organic chemistry']],
  ['energy-changes-in-reactions', ['enthalpy']],
  ['photosynthesis-vs-respiration', ['photosynthesis']],
  ['mendelian-genetics', ['Mendelian genetics', 'monohybrid cross']],
  ['digestive-system', ['digestive system', 'food tests?']],
  ['transport-osmosis', ['osmosis']],
  ['cell-biology', ['mitosis', 'meiosis']],
  ['ecology-food-chains', ['food chains?']],
  ['federalism-in-nigeria', ['federalism']],
  ['arms-of-government', ['separation of powers', 'checks and balances']],
  ['elections-political-parties', ['pressure groups?']],
  ['constitutional-development', ['Clifford constitution', '1999 constitution']],
  ['military-rule', ['military rule']],
  ['the-legislature', ['how a bill becomes law']],
  ['fundamental-human-rights', ['fundamental human rights', 'rule of law']],
  ['book-keeping-basics', ['trial balance', 'book-?keeping']],
  ['final-accounts', ['balance sheet', 'final accounts']],
  ['cash-book', ['cash book', 'bank reconciliation']],
  ['map-reading', ['map reading', 'contours?']],
  ['weather-climate', ['vegetation zones?']],
  ['business-documents', ['aids to trade']],
  ['active-recall-vs-rereading', ['active recall']],
  ['pomodoro-technique', ['Pomodoro']],
  ['how-to-use-flashcards', ['flashcards?']],
  ['how-to-use-mnemonics', ['mnemonics?']],
  ['how-to-deal-with-procrastination', ['procrastination']],
  ['dealing-with-exam-anxiety', ['exam anxiety']],
  ['how-to-use-jamb-past-questions', ['JAMB past questions']],
  ['study-timetable-that-actually-works', ['study timetable']],
  ['how-to-form-a-study-group', ['study group']],
  ['the-feynman-technique', ['Feynman technique']],
  ['spaced-repetition-schedule', ['spaced repetition']],
  ['how-to-build-a-study-streak', ['study streak']],
  ['how-to-write-jamb-cbt', ['JAMB CBT']],
  ['jamb-mock-exam', ['mock exams?']],
  ['how-to-choose-your-jamb-subject-combination', ['subject combinations?']],
  ['cgpa-explained', ['CGPA']],
  ['how-to-write-university-assignments', ['plagiarism']],
  ['neco-grading-system', ['grading system']],
  ['how-to-structure-theory-answers-with-the-peel', ['PEEL method']],
  ['how-to-build-your-own-past-question-bank', ['error notebook']],
  ['what-to-do-after-jamb-results', ['admission process']],
  ['how-to-prepare-for-gst-exams-using-past-questions', ['past questions'], ['gst']],
  ['how-to-use-jamb-past-questions', ['past questions'], ['jamb', 'study-tips', 'waec', 'neco']],
  ['how-to-study-from-your-own-lecture-notes', ['lecture notes']],
  ['why-sleep-matters', ['enough sleep', 'sleep']],
  ['how-to-read-a-textbook-effectively', ['textbooks?']],
  ['how-to-set-smart-study-goals', ['SMART goals?']],
  ['how-to-stay-motivated', ['motivation']],
  ['how-to-make-reading-a-daily-habit', ['reading habit']],
  ['how-to-learn-vocabulary-fast', ['vocabulary']],
  ['common-english-mistakes', ['common English mistakes']],
];
const MAX_LINKS = 4;

function addInlineLinks(post, live) {
  const byStart = (start) => live.find((q) => q.id.startsWith(start));
  const figures = [];
  let html = String(post.content).replace(/<figure[\s\S]*?<\/figure>|<svg[\s\S]*?<\/svg>|<table[\s\S]*?<\/table>|<pre[\s\S]*?<\/pre>/gi, (m) => { figures.push(m); return `\u0000F${figures.length - 1}\u0000`; });
  const used = new Set();
  let count = 0;
  const entries = INLINE.map(([start, phrases, cats]) => ({ target: byStart(start), phrases, cats })).filter((e) => e.target && e.target.id !== post.id && (!e.cats || e.cats.includes(post.category)));
  // every existing link to a blog post counts as "already linked"
  for (const m of html.matchAll(/href="\.\.\/[a-z-]+\/([a-z0-9-]+)\.html"/g)) used.add(m[1]);

  html = html.replace(/<(p|li)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi, (whole, tag, attrs, inner) => {
    if (count >= MAX_LINKS) return whole;
    const parts = inner.split(/(<[^>]*>)/);
    let depth = 0;
    for (let i = 0; i < parts.length && count < MAX_LINKS; i++) {
      const seg = parts[i];
      if (seg.startsWith('<')) {
        if (/^<a[\s>]/i.test(seg)) depth++;
        else if (/^<\/a>/i.test(seg)) depth = Math.max(0, depth - 1);
        continue;
      }
      if (depth > 0 || !seg.trim()) continue;
      for (const e of entries) {
        if (count >= MAX_LINKS) break;
        if (used.has(e.target.id)) continue;
        for (const ph of e.phrases) {
          const re = new RegExp(`(?<![\\w-])(${ph})(?![\\w-])`, 'i');
          const m = re.exec(parts[i]);
          if (!m) continue;
          const a = `<a href="../${e.target.category}/${e.target.id}.html" class="blog-inline-link" title="${String(e.target.title).replace(/"/g, '&quot;')}">${m[1]}</a>`;
          parts[i] = parts[i].slice(0, m.index) + a + parts[i].slice(m.index + m[1].length);
          used.add(e.target.id);
          count++;
          break;
        }
        if (parts[i].includes('<a ') ) break; // one link per text node keeps sentences readable
      }
    }
    return `<${tag}${attrs || ''}>${parts.join('')}</${tag}>`;
  });
  html = html.replace(/\u0000F(\d+)\u0000/g, (_, n) => figures[Number(n)]);
  post.content = html;
  return count;
}

module.exports = { SUBJECTS, SUBJECT_ORDER, subjectOf, relatedFor, addInlineLinks };
