// Opening pictures for the Wounds to Wings study guide: one scene at the top of every chapter.
// All drawn by us (flat shapes), so there is nothing to license.
const W = 640, H = 210;
const F = 'font-family="Arial, Helvetica, sans-serif"';
const wrap = (label, bg, inner) => `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"><defs><linearGradient id="g${bg[0].slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g${bg[0].slice(1)})"/><g ${F}>${inner}</g></svg>`;
const person = (x, y, body, s = 1, head = "#8D5A3B") => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-46" r="11" fill="${head}"/><path d="M-14 0 Q-14 -34 0 -34 Q14 -34 14 0 Z" fill="${body}"/><rect x="-9" y="0" width="7" height="22" rx="3" fill="#2b2118"/><rect x="2" y="0" width="7" height="22" rx="3" fill="#2b2118"/></g>`;
const wing = (x, y, s = 1, flip = 1, c = "#fff") => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})" fill="${c}" opacity=".95"><path d="M0 0 C20 -30 55 -45 90 -38 C70 -30 60 -22 52 -14 C66 -16 78 -14 90 -8 C66 -6 52 2 40 14 C46 8 20 8 0 0Z"/></g>`;
const cloud = (x, y, s = 1, c = "#fff", o = 0.9) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><ellipse cx="0" cy="0" rx="34" ry="14"/><ellipse cx="-18" cy="-8" rx="18" ry="13"/><ellipse cx="14" cy="-12" rx="22" ry="16"/></g>`;
const stars = (pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r || 1.6}" fill="#FDE68A"/>`).join("");
const label = (x, y, t, c = "#fff", sz = 13, anchor = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${sz}" font-weight="700" text-anchor="${anchor}">${t}</text>`;
const ground = (c = "#4C1D95") => `<rect y="168" width="${W}" height="42" fill="${c}"/>`;
const house = (x, y, s, wall, roof, lit) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="-60" width="100" height="60" fill="${wall}"/><path d="M-8 -60 L50 -105 L108 -60 Z" fill="${roof}"/><rect x="14" y="-44" width="22" height="24" fill="${lit ? "#FDE68A" : "#1f1b3a"}"/><rect x="64" y="-44" width="22" height="24" fill="${lit ? "#FDE68A" : "#1f1b3a"}"/><rect x="40" y="-34" width="20" height="34" fill="#3b2a66"/></g>`;
const scales = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M0 -70 V10 M-30 10 H30 M-60 -50 H60"/><path d="M-60 -50 L-78 -14 H-42 Z M60 -50 L42 -14 H78 Z"/></g>`;

export const HERO = {
  "about-the-novel": wrap("A book opens and wings rise from its pages", ["#6D28D9", "#C4B5FD"],
    stars([[60, 30], [120, 60], [540, 36], [590, 80], [470, 24]]) + cloud(110, 60, 1, "#EDE9FE", 0.7) + cloud(540, 52, 0.9, "#EDE9FE", 0.6) +
    `<circle cx="320" cy="62" r="34" fill="#FDE68A" opacity=".9"/>` + wing(318, 120, 1.6, 1) + wing(322, 120, 1.6, -1) +
    `<path d="M200 190 L320 160 L440 190 L440 172 L320 142 L200 172 Z" fill="#fff"/><path d="M320 142 V160" stroke="#8B5CF6" stroke-width="3"/><path d="M215 176 L312 152 M215 168 L312 144 M328 152 L425 176 M328 144 L425 168" stroke="#C4B5FD" stroke-width="2"/>` +
    label(320, 205, "From wounds to wings", "#fff", 12)),

  "the-story-part-one": wrap("A lonely house in the rain, a boy walking away with a bag", ["#312E81", "#6366F1"],
    cloud(90, 38, 1.2, "#4338CA", 1) + cloud(320, 28, 1.4, "#4338CA", 1) + cloud(540, 44, 1.1, "#4338CA", 1) +
    Array.from({ length: 28 }, (_, i) => `<line x1="${20 + i * 22}" y1="${60 + (i % 5) * 12}" x2="${14 + i * 22}" y2="${78 + (i % 5) * 12}" stroke="#C7D2FE" stroke-width="1.5" opacity=".6"/>`).join("") +
    ground("#1e1b4b") + house(70, 168, 1.35, "#6B5B95", "#3b2a66", false) + house(420, 168, 1.1, "#8B7BB5", "#4c3a82", true) +
    person(300, 168, "#F59E0B", 1) + `<rect x="316" y="136" width="14" height="18" rx="3" fill="#92400E"/>` +
    label(320, 200, "Loss, a cold home, and a road out", "#E0E7FF", 12)),

  "the-story-part-two": wrap("Sunrise over a hospital, a man climbs steps toward it", ["#F59E0B", "#FDE68A"],
    `<circle cx="480" cy="120" r="70" fill="#FCD34D" opacity=".7"/><circle cx="480" cy="120" r="46" fill="#FBBF24"/>` + cloud(110, 50, 1.1, "#fff", 0.9) + cloud(300, 36, 0.9, "#fff", 0.8) +
    ground("#7C3AED") + `<g fill="#6D28D9"><rect x="150" y="150" width="60" height="18"/><rect x="210" y="132" width="60" height="36"/><rect x="270" y="114" width="60" height="54"/></g>` +
    `<g transform="translate(420 168)"><rect x="0" y="-90" width="120" height="90" fill="#fff"/><rect x="48" y="-78" width="24" height="8" fill="#EF4444"/><rect x="56" y="-86" width="8" height="24" fill="#EF4444"/><rect x="14" y="-50" width="20" height="20" fill="#BAE6FD"/><rect x="86" y="-50" width="20" height="20" fill="#BAE6FD"/><rect x="48" y="-34" width="24" height="34" fill="#6D28D9"/></g>` +
    person(240, 132, "#10B981", 0.95) + wing(238, 96, 0.55, 1, "#fff") + wing(242, 96, 0.55, -1, "#fff") + label(320, 200, "Rescue, effort, and a rise", "#fff", 12)),

  "characters": wrap("The main people of the novel standing in a row", ["#EDE9FE", "#DDD6FE"],
    ground("#C4B5FD") + [["Ade", "#7C3AED", 70], ["Uncle Deji", "#DC2626", 160], ["Mrs Deji", "#F59E0B", 250], ["Mrs Bunmi", "#10B981", 340], ["Mr Nagoma", "#0EA5E9", 430], ["Jerry", "#374151", 520]].map(([n, c, x]) => person(x + 20, 152, c, 1.1) + label(x + 20, 196, n, "#4C1D95", 11.5)).join("") +
    `<text x="320" y="30" fill="#5B21B6" font-size="15" font-weight="800" text-anchor="middle">Who is who</text>`),

  "themes": wrap("An apple seed grows into a tree, beside the scales of justice and a heart", ["#DCFCE7", "#86EFAC"],
    ground("#15803D") + `<rect x="150" y="100" width="14" height="70" fill="#78350F"/><circle cx="157" cy="84" r="46" fill="#22C55E"/><circle cx="135" cy="72" r="7" fill="#EF4444"/><circle cx="170" cy="96" r="7" fill="#EF4444"/><circle cx="182" cy="66" r="7" fill="#EF4444"/>` +
    `<ellipse cx="60" cy="166" rx="9" ry="5" fill="#92400E"/>` + scales(330, 140, 1, "#166534") +
    `<g transform="translate(500 110)"><path d="M0 24 C-46 -10 -30 -44 0 -22 C30 -44 46 -10 0 24Z" fill="#EF4444"/></g>` + wing(500, 100, 0.6, 1, "#fff") + wing(504, 100, 0.6, -1, "#fff") +
    label(157, 200, "Growth", "#fff", 12) + label(330, 200, "Justice", "#fff", 12) + label(502, 200, "Forgiveness", "#fff", 12)),

  "style-and-setting": wrap("A pen writing the first person 'I' with quotation marks", ["#FEF3C7", "#FCD34D"],
    `<g transform="translate(110 40)"><rect width="200" height="130" rx="10" fill="#fff" stroke="#B45309" stroke-opacity=".4"/><path d="M20 30 H180 M20 52 H180 M20 74 H150 M20 96 H170" stroke="#D6C7A1" stroke-width="3"/></g>` +
    `<text x="400" y="130" fill="#B45309" font-size="110" font-family="Georgia, serif" font-weight="800">&#8220;I&#8221;</text>` +
    `<g transform="translate(330 150) rotate(-35)"><rect width="90" height="12" rx="3" fill="#6D28D9"/><path d="M90 0 L108 6 L90 12Z" fill="#FDE68A"/><rect x="-10" y="0" width="12" height="12" rx="3" fill="#F472B6"/></g>` +
    label(320, 200, "Ade tells his own story: first person, plain words", "#7C2D12", 12)),

  "practice": wrap("A checklist, a pencil and a seven-day calendar", ["#CFFAFE", "#67E8F9"],
    `<g transform="translate(70 28)"><rect width="150" height="150" rx="10" fill="#fff"/><path d="M18 36 l8 8 l14 -16 M18 76 l8 8 l14 -16 M18 116 l8 8 l14 -16" stroke="#059669" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M54 36 H132 M54 76 H132 M54 116 H132" stroke="#CBD5E1" stroke-width="5"/></g>` +
    `<g transform="translate(290 36)"><rect width="270" height="130" rx="12" fill="#fff"/><rect width="270" height="30" rx="12" fill="#0891B2"/>` + ["M", "T", "W", "T", "F", "S", "S"].map((d, i) => `<rect x="${12 + i * 36}" y="46" width="30" height="30" rx="6" fill="${i < 4 ? "#A5F3FC" : "#ECFEFF"}"/><text x="${27 + i * 36}" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#155E75">${d}</text>`).join("") + `<text x="135" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#155E75">Seven days to exam-ready</text></g>` +
    `<g transform="translate(240 160) rotate(-30)"><rect width="80" height="10" rx="3" fill="#F59E0B"/><path d="M80 0 L94 5 L80 10Z" fill="#FDE68A"/></g>`),

  "close-reading-5-7": wrap("Night road to a hotel gate and a courtroom", ["#1E1B4B", "#4338CA"],
    stars([[50, 24], [130, 50], [260, 20], [420, 34], [560, 26], [600, 70]]) + `<circle cx="540" cy="48" r="24" fill="#FEF9C3"/>` + ground("#0f0c29") +
    `<path d="M0 190 Q160 150 320 176 T640 160" stroke="#6366F1" stroke-width="10" fill="none" opacity=".6"/>` +
    person(110, 168, "#F59E0B", 1) +
    `<g transform="translate(300 168)"><rect x="0" y="-80" width="110" height="80" fill="#E0E7FF"/><rect x="0" y="-92" width="110" height="12" fill="#6366F1"/>` + [10, 40, 70].map((x) => `<rect x="${x}" y="-66" width="18" height="22" fill="#FDE68A"/>`).join("") + `<rect x="44" y="-30" width="22" height="30" fill="#3730A3"/></g>` +
    scales(520, 168, 0.8, "#E0E7FF") + label(110, 200, "Thrown out", "#C7D2FE", 11) + label(355, 200, "The hotel gate", "#C7D2FE", 11) + label(520, 200, "The trial", "#C7D2FE", 11)),

  "close-reading-8-11": wrap("Prison bars, a hospital bed and a surgical lamp", ["#F1F5F9", "#CBD5E1"],
    `<g transform="translate(40 24)"><rect width="150" height="150" rx="8" fill="#334155"/>` + [20, 50, 80, 110, 130].map((x) => `<rect x="${x}" y="8" width="8" height="134" fill="#94A3B8"/>`).join("") + `</g>` +
    `<g transform="translate(250 100)"><rect width="190" height="30" rx="6" fill="#fff" stroke="#94A3B8"/><rect x="10" y="-22" width="170" height="22" rx="10" fill="#BAE6FD"/><rect x="6" y="30" width="8" height="30" fill="#64748B"/><rect x="176" y="30" width="8" height="30" fill="#64748B"/></g>` +
    `<g transform="translate(350 30)"><path d="M0 0 V40 M-30 40 H30" stroke="#64748B" stroke-width="5"/><ellipse cx="0" cy="52" rx="42" ry="14" fill="#FDE68A"/></g>` +
    `<g transform="translate(520 60)"><rect width="80" height="80" rx="10" fill="#fff"/><rect x="32" y="14" width="16" height="52" fill="#EF4444"/><rect x="14" y="32" width="52" height="16" fill="#EF4444"/></g>` +
    label(115, 198, "Consequences", "#334155", 11.5) + label(345, 198, "The operation", "#334155", 11.5) + label(560, 198, "Healing", "#334155", 11.5)),

  "lessons-map": wrap("Signposts pointing to the lessons of the book", ["#FFEDD5", "#FDBA74"],
    ground("#C2410C") + `<rect x="318" y="40" width="12" height="130" fill="#78350F"/>` +
    [["Honesty", 52, "#7C3AED", 1], ["Kindness", 86, "#0EA5E9", -1], ["Forgiveness", 120, "#10B981", 1], ["Hard work", 150, "#F59E0B", -1]].map(([t, y, c, d]) => d > 0 ? `<g><path d="M330 ${y - 14} H470 L486 ${y} L470 ${y + 14} H330Z" fill="${c}"/><text x="400" y="${y + 5}" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">${t}</text></g>` : `<g><path d="M318 ${y - 14} H178 L162 ${y} L178 ${y + 14} H318Z" fill="${c}"/><text x="240" y="${y + 5}" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">${t}</text></g>`).join("") +
    wing(560, 80, 0.5, 1, "#fff") + wing(564, 80, 0.5, -1, "#fff") + label(320, 200, "Which saying, who said it, and why", "#fff", 12)),

  "names-and-numbers": wrap("Name tags and number tiles to memorise", ["#E0E7FF", "#A5B4FC"],
    [["Ade", 40], ["Jerry", 170], ["Dominic", 300], ["Zani", 430]].map(([n, x]) => `<g transform="translate(${x} 36)"><rect width="110" height="52" rx="8" fill="#fff"/><rect width="110" height="16" rx="8" fill="#4F46E5"/><text x="55" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#312E81">${n}</text></g>`).join("") +
    [["11", "chapters"], ["7", "day plan"], ["434", "questions"]].map(([a, b], i) => `<g transform="translate(${90 + i * 170} 110)"><rect width="140" height="74" rx="10" fill="#4F46E5"/><text x="70" y="38" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">${a}</text><text x="70" y="58" text-anchor="middle" font-size="12" fill="#E0E7FF">${b}</text></g>`).join("")),
};
export default HERO;
