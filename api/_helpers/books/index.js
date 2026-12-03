export const BOOK_PARTS = {
  "jamb-key-points": { "english": () => import("./jamb/english.js"), "mathematics": () => import("./jamb/mathematics.js"), "government": () => import("./jamb/government.js") },
  "lekki-headmaster": { "lekki-headmaster": () => import("./novels/lekki-headmaster.js") },
};
