// Routes for newer features (Ads Manager, Sales team). api/data.js merges these into its route table.
import ads from "./ads-manager.js";
import sales from "./sales.js";
import adminSales from "./admin-sales.js";
import salesSignup from "./sales-signup.js";
import adminSalesSignups from "./admin-sales-signups.js";
import adminAloc from "./admin-aloc.js";
import adminAlertsMore from "./admin-alerts-more.js";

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
  "admin/aloc": adminAloc,
  "admin/alerts": adminAlertsMore, // original bell items plus marketplace, sales, payments and crashes
  "sales/signup": salesSignup,
  "admin/sales-signups": adminSalesSignups,
  "sales/me": withOp(sales, "me"),
  "sales/lead-save": withOp(sales, "lead-save"),
  "sales/lead-bulk": withOp(sales, "lead-bulk"),
  "sales/lead-delete": withOp(sales, "lead-delete"),
  "sales/call-log": withOp(sales, "call-log"),
  "sales/slot-done": withOp(sales, "slot-done"),
  "sales/profile": withOp(sales, "profile"),
  "sales/airtime": withOp(sales, "airtime"),
  "admin/sales-overview": withOp(adminSales, "overview"),
  "admin/sales-specialist": withOp(adminSales, "specialist"),
  "admin/sales-activate": withOp(adminSales, "activate"),
  "admin/sales-set-status": withOp(adminSales, "set-status"),
  "admin/sales-settings": withOp(adminSales, "settings"),
  "admin/sales-slot-save": withOp(adminSales, "slot-save"),
  "admin/sales-slot-delete": withOp(adminSales, "slot-delete"),
  "admin/sales-lead-assign": withOp(adminSales, "lead-assign"),
  "admin/sales-airtime-action": withOp(adminSales, "airtime-action"),
};
