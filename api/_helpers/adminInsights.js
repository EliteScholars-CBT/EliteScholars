// "What the numbers suggest" on the admin Analytics tab. Plain sentences built from the stats object.
// Rules: say the real numbers, never shout a percentage on a tiny base, and only say what the data supports.
const sum = (a) => a.reduce((x, y) => x + y, 0);
const pctOf = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);
const n = (x) => Number(x || 0).toLocaleString("en-NG");
const naira = (x) => "\u20a6" + n(x);
const plural = (c, one, many) => `${n(c)} ${c === 1 ? one : many}`;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hh = (h) => `${h % 12 || 12}${h < 12 ? "am" : "pm"}`;

// "went from 4 to 9" for small numbers, "up 38% (120 to 166)" once the base is big enough to mean something.
function change(label, cur, prev, fmt = n) {
  if (cur === prev) return null;
  if (!prev) return { tone: "good", text: `${label}: ${fmt(cur)}, with none in the previous period.` };
  if (!cur) return { tone: "warn", text: `${label}: none this period, compared with ${fmt(prev)} in the previous one.` };
  const p = Math.round(((cur - prev) / prev) * 100);
  const up = cur > prev;
  if (Math.max(cur, prev) < 10 || Math.abs(p) < 15) {
    if (Math.abs(p) < 15 && Math.max(cur, prev) >= 10) return null; // too small a move to mention
    return { tone: up ? "good" : "warn", text: `${label} ${up ? "went up" : "went down"} from ${fmt(prev)} to ${fmt(cur)} (small numbers, so treat it as a hint).` };
  }
  return { tone: up ? "good" : "warn", text: `${label} ${up ? "rose" : "fell"} ${Math.abs(p)}% (${fmt(prev)} to ${fmt(cur)}) compared with the previous period.` };
}

export function buildInsights(d) {
  const out = [];
  const add = (tone, text) => out.push({ tone, text });
  const k = d.kpis;
  const label = (d.range && d.range.label ? d.range.label : "This period").toLowerCase();
  const students = d.totals.students;

  // 1. The headline: one sentence a busy person can read and stop.
  add("info", `${d.range ? d.range.label : "This period"}: ${plural(k.active.v, "student opened", "students opened")} the app (${pctOf(k.active.v, students)}% of ${n(students)} registered), ${plural(k.quizzes.v, "quiz was", "quizzes were")} completed, ${plural(k.signups.v, "new student joined", "new students joined")}${k.revenue.v ? ` and ${naira(k.revenue.v)} came in` : ""}.`);

  // 2. What moved compared with the period before.
  [change("New signups", k.signups.v, k.signups.prev), change("Students who opened the app", k.active.v, k.active.prev),
    change("Completed quizzes", k.quizzes.v, k.quizzes.prev), change("Revenue", k.revenue.v, k.revenue.prev, naira)]
    .filter(Boolean).forEach((c) => add(c.tone, c.text));

  // 3. Do visitors turn into students, and do students turn into users?
  const newVisitors = k.visitsNew || 0;
  if (newVisitors >= 20) add(k.signups.v / newVisitors < 0.05 ? "warn" : "info", `${n(k.visits.v)} visits (${n(newVisitors)} first-time) led to ${plural(k.signups.v, "signup", "signups")}, about ${pctOf(k.signups.v, newVisitors)} signups per 100 new visitors. ${k.signups.v / newVisitors < 0.05 ? "Most visitors leave without joining; the landing page and sign-up steps are the place to look." : ""}`.trim());
  if (d.activation.newStudents >= 5) {
    const a = pctOf(d.activation.activated, d.activation.newStudents);
    add(a < 50 ? "warn" : "good", `${a}% of the ${n(d.activation.newStudents)} new students opened the app after signing up (${n(d.activation.activated)}).${a < 50 ? " Many register and never return; a welcome message and a first-day reminder should lift this." : " Signups are turning into real use."}`);
  }
  if (d.returning.total >= 5) add("info", `Of the ${n(d.returning.total)} students who opened the app, ${n(d.returning.returning)} (${pctOf(d.returning.returning, d.returning.total)}%) joined before this period and came back.`);

  // 4. Quiz behaviour.
  if (d.funnel.quizStarted >= 10) {
    const rate = pctOf(d.funnel.quizCompleted, d.funnel.quizStarted);
    if (rate < 60) add("warn", `Only ${rate}% of started quizzes were finished (${n(d.funnel.quizCompleted)} of ${n(d.funnel.quizStarted)}). Students are leaving midway; shorter quizzes or a "continue where you stopped" prompt could help.`);
    else if (rate >= 80) add("good", `${rate}% of started quizzes were finished (${n(d.funnel.quizCompleted)} of ${n(d.funnel.quizStarted)}), so students who begin tend to stay.`);
  }
  const top = d.topSubjects[0];
  if (top && top.count >= 5) {
    const total = sum(d.topSubjects.map((s) => s.count));
    add("info", `${top.name} is the most-practised subject: ${n(top.count)} quiz starts, ${pctOf(top.count, total)}% of the top subjects${d.topSubjects[1] ? `, ahead of ${d.topSubjects[1].name} (${n(d.topSubjects[1].count)})` : ""}.`);
  }

  // 5. When students are around (only with enough actions to mean something).
  const tot = sum(d.hours);
  if (tot >= 40) {
    const peak = d.hours.indexOf(Math.max(...d.hours));
    const pd = d.weekdays.indexOf(Math.max(...d.weekdays));
    const share = pctOf(d.hours[peak] + d.hours[(peak + 1) % 24] + d.hours[(peak + 23) % 24], tot);
    add("info", `Students are busiest around ${hh(peak)} and on ${DAYS[pd]}s (Nigerian time); ${share}% of activity falls within an hour either side of ${hh(peak)}. Send reminders and challenges just before then.`);
  }

  // 6. Money.
  if (d.kpis.payments.v > 0) add("info", `${plural(k.payments.v, "payment", "payments")} totalling ${naira(k.revenue.v)} (average ${naira(Math.round(k.revenue.v / k.payments.v))}). ${n(d.totals.premiumActive)} students have Pro now, ${pctOf(d.totals.premiumActive, students)}% of everyone registered.`);
  else if (k.active.v >= 10) add("info", `No payments ${label}, with ${n(k.active.v)} students active. Pro is currently held by ${n(d.totals.premiumActive)} (${pctOf(d.totals.premiumActive, students)}%).`);

  // 7. Growth sources, install banner, security.
  if (d.referralSignups >= 3 && k.signups.v > 0) add("good", `${pctOf(d.referralSignups, k.signups.v)}% of signups (${n(d.referralSignups)}) came through referral links.`);
  if (d.pwa.shown >= 10) {
    const r = pctOf(d.pwa.installed, d.pwa.shown);
    add(r < 5 ? "warn" : "info", `The install banner was shown ${n(d.pwa.shown)} times and led to ${n(d.pwa.installed)} installs (${r}%).${r < 5 ? " A clearer benefit line, or showing it after a good quiz result, may help." : ""}`);
  }
  const lf = (d.security.find((s) => s.name === "login_failed") || {}).count || 0;
  if (lf >= 20) add("warn", `${n(lf)} failed logins ${label}. Worth watching for password-guessing attempts.`);

  if (out.length < 2) add("info", "There is not enough activity in this period to say more. Pick a wider range, or check back as data builds up.");
  // Warnings first so they are not missed, then good news, then the rest; the headline always stays on top.
  const head = out.shift();
  const rank = { warn: 0, good: 1, info: 2 };
  return [head, ...out.map((x, i) => ({ x, i })).sort((a, b) => rank[a.x.tone] - rank[b.x.tone] || a.i - b.i).map((o) => o.x)].slice(0, 12);
}
