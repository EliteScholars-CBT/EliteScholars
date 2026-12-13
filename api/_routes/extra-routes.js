// Routes for newer features (Ads Manager, Sales team). api/data.js merges these into its route table.
import ads from "./ads-manager.js";

const withOp = (fn, op) => (req, res) => { req.query = { ...req.query, op }; return fn(req, res); };

export const EXTRA_ROUTES = {
  "ads/serve": withOp(ads, "serve"),
  "ads/track": withOp(ads, "track"),
  "ads/mine": withOp(ads, "mine"),
  "ads/save": withOp(ads, "save"),
  "ads/submit": withOp(ads, "submit"),
  "ads/pause": withOp(ads, "pause"),
  "ads/resume": withOp(ads, "resume"),
  "ads/remove": withOp(ads, "remove"),
  "admin/ads-list": withOp(ads, "admin-list"),
  "admin/ads-review": withOp(ads, "admin-review"),
  "admin/ads-stop": withOp(ads, "admin-stop"),
  "admin/ads-settings": withOp(ads, "admin-settings"),
};
