// api/_helpers/payments.js — shared, hardened payment confirmation.
// Used by BOTH the browser redirect (payment/verify) and Flutterwave's server
// webhook (payment/webhook). Whichever arrives first activates pro; the
// other is a harmless no-op, so a replayed link can never extend a subscription.
import { Resend } from 'resend';
import { getFirstName, activatePremiumAndLog, activateGroupAndLog, logShopPurchase } from './premium.js';
import { getPricing } from './pricing.js';
import { findShopItem } from './shopItems.js';
import { PLAN_DEFS, GROUP_DEFS } from './plans.js';

const APP_URL = 'https://elitescholars.site';
const PLAN_AMOUNT = { annual: 3000, pro: 3000, jamb: 3000, waecneco6: 5000, waecneco12: 8000, gst6: 5000, gst12: 8000, shop: 1, group50: 1, group100: 1, group50_waec: 1, group100_waec: 1, group50_gst: 1, group100_gst: 1, school: 1 }; // real prices come from admin settings (see getPricing)
const PLAN_NAMES = { annual: 'JAMB Pro (1 year)', jamb: 'JAMB Pro (1 year)', waecneco6: 'WAEC & NECO Pro (6 months)', waecneco12: 'WAEC & NECO Pro (1 year)', gst6: 'GST Pro (6 months)', gst12: 'GST Pro (1 year)', pro: 'Pro Monthly', ...Object.fromEntries(Object.entries(GROUP_DEFS).map(([id, d]) => [id, `${d.label} Squad Plan (${d.seats} people)`])) };
const PLAN_DAYS = { annual: 365, pro: 30, jamb: 365, waecneco6: 183, waecneco12: 365, gst6: 183, gst12: 365, group50: 365, group100: 365, group50_waec: 365, group100_waec: 365, group50_gst: 365, group100_gst: 365 };
const fmt = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export const planFromTxRef = (txRef) => {
  const m = /^ES-([A-Z0-9]+)-\d{10,}-[A-Z0-9]{4,}$/.exec(String(txRef || ''));
  const plan = m ? m[1].toLowerCase() : null;
  return PLAN_AMOUNT[plan] ? plan : null;
};

function confirmationEmail({ firstName, plan, amount, activatedOn, expiryDate }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/></head>
<body style="margin:0;padding:0;background:#0f0f1a;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0f0f1a;padding:40px 16px;">
  <tr><td align="center">
    <table width="100%" style="max-width:520px;background:#1a1a2e;border-radius:16px;overflow:hidden;border:1px solid #2a2a4a;">
      <tr>
        <td style="background:linear-gradient(135deg,#0a5c2e,#1a8c47,#0a5c2e);padding:32px 40px;text-align:center;">
          <div style="font-size:48px;margin-bottom:8px;">🎉</div>
          <h1 style="margin:0;color:#fff;font-size:22px;font-weight:700;">You're now Pro!</h1>
          <p style="margin:4px 0 0;color:rgba(255,255,255,0.7);font-size:13px;">EliteScholars · Subscription Confirmed</p>
        </td>
      </tr>
      <tr>
        <td style="padding:40px 40px 32px;">
          <h2 style="margin:0 0 6px;color:#fff;font-size:18px;">Hey ${String(firstName).replace(/[<>&"]/g, "")} 👋</h2>
          <p style="margin:0 0 24px;color:#9090b0;font-size:14px;line-height:1.7;">
            Your payment was successful and your <strong style="color:#c8b4f0;">${PLAN_NAMES[plan]}</strong> plan is now active. Get ready to crush your exams! 🚀
          </p>
          <div style="background:#0f0f1a;border:1px solid #2a2a4a;border-radius:12px;padding:20px;margin-bottom:24px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:8px 0;border-bottom:1px solid #1e1e3a;"><span style="color:#5a5a7a;font-size:12px;">Plan</span></td>
                <td style="padding:8px 0;border-bottom:1px solid #1e1e3a;text-align:right;"><span style="color:#c8b4f0;font-size:13px;font-weight:600;">${PLAN_NAMES[plan]} ⭐</span></td>
              </tr>
              <tr>
                <td style="padding:8px 0;border-bottom:1px solid #1e1e3a;"><span style="color:#5a5a7a;font-size:12px;">Amount Paid</span></td>
                <td style="padding:8px 0;border-bottom:1px solid #1e1e3a;text-align:right;"><span style="color:#28c840;font-size:13px;font-weight:600;">${amount}</span></td>
              </tr>
              <tr>
                <td style="padding:8px 0;border-bottom:1px solid #1e1e3a;"><span style="color:#5a5a7a;font-size:12px;">Activated On</span></td>
                <td style="padding:8px 0;border-bottom:1px solid #1e1e3a;text-align:right;"><span style="color:#c8c8c8;font-size:13px;">${activatedOn}</span></td>
              </tr>
              <tr>
                <td style="padding:8px 0;"><span style="color:#5a5a7a;font-size:12px;">Expires On</span></td>
                <td style="padding:8px 0;text-align:right;"><span style="color:#ffbd2e;font-size:13px;font-weight:600;">${expiryDate}</span></td>
              </tr>
            </table>
          </div>
          <div style="background:rgba(40,200,64,0.06);border:1px solid rgba(40,200,64,0.2);border-radius:10px;padding:18px 20px;margin-bottom:24px;">
            <p style="margin:0 0 12px;color:#28c840;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;">What's unlocked for you</p>
            <p style="margin:0 0 8px;color:#c8c8c8;font-size:13px;">📚 Unlimited CBT practice sessions</p>
            <p style="margin:0 0 8px;color:#c8c8c8;font-size:13px;">🧠 Full Learn mode access</p>
            <p style="margin:0 0 8px;color:#c8c8c8;font-size:13px;">🎮 Game mode — all levels</p>
            <p style="margin:0 0 8px;color:#c8c8c8;font-size:13px;">🏆 Leaderboard and challenges</p>
            <p style="margin:0;color:#c8c8c8;font-size:13px;">⚡ Priority support</p>
          </div>
          <p style="margin:0;color:#5a5a7a;font-size:12px;line-height:1.7;">Questions? Just reply to this email. We are always here for you, ${String(firstName).replace(/[<>&"]/g, "")}.</p>
        </td>
      </tr>
      <tr>
        <td style="background:#13132a;padding:20px 40px;text-align:center;border-top:1px solid #2a2a4a;">
          <p style="margin:0 0 4px;color:#5a5a7a;font-size:11px;">© 2026 EliteScholars · Built for Nigerian Students</p>
          <p style="margin:0;color:#3a3a5a;font-size:10px;">JAMB · WAEC · NECO · GST</p>
        </td>
      </tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}


// Ask Flutterwave directly (never trust query strings / webhook bodies).
export async function verifyWithFlutterwave(txRef) {
  const plan = planFromTxRef(txRef);
  if (!plan || !process.env.FLW_SECRET_KEY) return null;
  try {
    const r = await fetch(
      `https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${encodeURIComponent(txRef)}`,
      { headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY}` } }
    );
    const j = JSON.parse(await r.text());
    const t = j?.data;
    if (j?.status !== 'success' || !t) return null;
    if (t.status !== 'successful' || t.currency !== 'NGN' || t.tx_ref !== txRef) return null;
    const pr = await getPricing();
    let item = null;
    let need;
    if (plan === 'shop') {
      item = await findShopItem(t.meta?.item, true); // paid already: honour it even if hidden since
      if (!item) return null;
      need = Number(t.meta?.expected) || item.priceNGN;
    } else if (plan === 'school') {
      need = Number(t.meta?.expected); // set by the server when the payment was started
      if (!(need > 0) || !t.meta?.school_id) return null;
    } else {
      need = Number(t.meta?.expected) || (PLAN_DEFS[plan] ? pr.plans[plan] : plan === 'pro' ? pr.pro : GROUP_DEFS[plan] ? pr.groups[plan] : pr.premiumAnnual);
    }
    if (!(need > 0) || Number(t.amount) < need) return null;
    const email = String(t.customer?.email || '').toLowerCase().trim();
    if (!email) return null;
    return { plan, email, amount: Number(t.amount), tx: t, item, meta: t.meta || {} };
  } catch (e) {
    console.error('[payments] verify failed:', e?.message);
    return null;
  }
}

// Activate (once) and email (once). Returns { ok, firstName, expiresAt, fresh }.
export async function finalizePayment(txRef, via) {
  const v = await verifyWithFlutterwave(txRef);
  if (!v) return { ok: false };
  const { plan, email, amount, item } = v;
  const firstName = await getFirstName(email);
  if (plan === 'school') {
    const { activateSchoolAndLog } = await import('./schoolPay.js');
    const r = await activateSchoolAndLog({ email, txRef, amount, schoolId: String(v.meta.school_id), periods: Number(v.meta.periods) || 1 });
    if (r.error) return { ok: false };
    if (r.duplicate) return { ok: true, fresh: false, plan, email, firstName };
    try {
      if (process.env.RESEND_API_KEY && process.env.FROM_EMAIL) {
        await new Resend(process.env.RESEND_API_KEY).emails.send({
          from: `EliteScholars <${process.env.FROM_EMAIL}>`, to: email,
          subject: `School plan active: ${r.schoolName}`,
          html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto"><h2>Payment received</h2><p>Hi ${String(firstName).replace(/[<>&"]/g, '')}, thank you. The EliteScholars school plan for <b>${String(r.schoolName).replace(/[<>&"]/g, '')}</b> is active until <b>${fmt(new Date(r.paidUntil))}</b>.</p><p>Amount paid: <b>₦${amount.toLocaleString('en-NG')}</b><br/>Reference: ${txRef}</p><p><a href="${APP_URL}/school-portal">Open the school portal</a></p></div>`,
        });
      }
    } catch (e) { console.error('[payments] school email failed:', e?.message); }
    return { ok: true, fresh: true, plan, email, firstName };
  }
  if (plan === 'shop') {
    const r = await logShopPurchase({ email, txRef, amount, itemId: item.id });
    if (r.error) return { ok: false };
    if (r.duplicate) return { ok: true, fresh: false, plan, email, firstName, item: item.id, link: item.link, bookId: item.kind === 'book' ? item.bookId : null };
    try {
      if (process.env.RESEND_API_KEY && process.env.FROM_EMAIL) {
        const { shopReceiptEmail } = await import('./emailTemplates.js');
        await new Resend(process.env.RESEND_API_KEY).emails.send({
          from: `EliteScholars <${process.env.FROM_EMAIL}>`, to: email,
          subject: `🛍️ Your purchase: ${item.title.replace(/[^\w\s:&'-]/g, '').trim()}`,
          html: shopReceiptEmail({ firstName, title: item.title, link: item.kind === 'book' ? `${APP_URL}/read/${item.bookId}` : item.link, amount: `₦${amount.toLocaleString('en-NG')}` }),
        });
      }
    } catch (e) { console.error('[payments] shop email failed:', e?.message); }
    return { ok: true, fresh: true, plan, email, firstName, item: item.id, link: item.link, bookId: item.kind === 'book' ? item.bookId : null };
  }
  const expiry = new Date(Date.now() + PLAN_DAYS[plan] * 86400000);
  const expiresAt = expiry.toISOString();

  const r = plan.startsWith('group')
    ? await activateGroupAndLog({ email, plan, txRef, expiresAt, amount })
    : await activatePremiumAndLog({ email, plan, txRef, expiresAt, amount });
  if (r.error) return { ok: false };
  if (r.duplicate) return { ok: true, fresh: false, plan, email, firstName, expiresAt: null };

  try {
    if (process.env.RESEND_API_KEY && process.env.FROM_EMAIL) {
      await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: `EliteScholars <${process.env.FROM_EMAIL}>`,
        to: email,
        subject: `🎉 ${firstName}, your Pro is now active!`,
        html: confirmationEmail({ firstName, plan, amount: `₦${amount.toLocaleString('en-NG')}`, activatedOn: fmt(new Date()), expiryDate: fmt(expiry) }),
      });
    }
  } catch (e) { console.error('[payments] email failed:', e?.message); }
  return { ok: true, fresh: true, plan, email, firstName, expiresAt };
}
