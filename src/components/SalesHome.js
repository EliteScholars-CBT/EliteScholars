import React from 'react';
import { Today } from './SalesCRM';
import { Checklist } from './SalesGuide';
import { Overview } from './SalesTabs';
import { Tile } from './salesShared';

const money = (n) => `N${Number(n || 0).toLocaleString()}`;

// Home: one clear thing to do next, today's follow-ups, a few numbers. Charts stay folded away until asked for.
export default function SalesHome({ d, pending, setTab, open }) {
  const { stats, specialist, partner, leads, calls, slots, events } = d;
  const today = new Date().toISOString().slice(0, 10);
  const live = leads.filter((l) => !['won', 'lost'].includes(l.status));
  const due = live.filter((l) => l.follow_up_at && String(l.follow_up_at).slice(0, 10) <= today);
  const fresh = live.find((l) => l.status === 'new');
  const left = Math.max(0, stats.target - stats.callsToday);
  const needsValue = leads.find((l) => l.status === 'won' && !(Number(l.deal_value) > 0));

  let next;
  if (pending) next = { h: 'Finish your profile', p: 'Our team will switch your portal on soon. Meanwhile, add your airtime number and bank details.', b: 'Open settings', go: () => setTab('settings') };
  else if (!leads.length) next = { h: 'Add your first school', p: 'Type in one school you plan to call, or paste a whole list from Excel.', b: 'Add schools', go: () => setTab('schools') };
  else if (needsValue) next = { h: `Add the deal value for ${needsValue.school_name}`, p: 'You won this school. Enter the amount so your commission is worked out.', b: 'Open school', go: () => open(needsValue.id) };
  else if (due.length) next = { h: `Follow up with ${due[0].school_name}`, p: `${due.length} school${due.length === 1 ? ' is' : 's are'} waiting for you today. ${due[0].next_action || ''}`.trim(), b: 'Open school', go: () => open(due[0].id) };
  else if (left > 0 && fresh) next = { h: `Call ${fresh.school_name}`, p: `${left} more conversation${left === 1 ? '' : 's'} to reach today's target. This school has not been contacted yet.`, b: 'Open school', go: () => open(fresh.id) };
  else if (left > 0) next = { h: 'Talk to a school', p: `${left} more conversation${left === 1 ? '' : 's'} to reach today's target. Pick a school from your board.`, b: 'Open my schools', go: () => setTab('pipeline') };
  else next = { h: 'Target reached. Well done.', p: 'You can keep going, or check how your schools are moving.', b: 'Open my schools', go: () => setTab('pipeline') };

  const owed = stats.earnings.pending + stats.earnings.approved;
  return (
    <div>
      <div className="sp-next">
        <div><small>Do this next</small><h2>{next.h}</h2><p>{next.p}</p></div>
        <button type="button" onClick={next.go}>{next.b}</button>
      </div>
      <Today leads={leads} open={open} />
      <section className="sp-tiles">
        <Tile label="Schools" value={String(stats.schools)} color="#8b5cf6" icon="school" />
        <Tile label="Talked to today" value={`${stats.callsToday}/${stats.target}`} color="#22d3ee" icon="chat" />
        <Tile label="Schools won" value={String(stats.won)} color="#34d399" icon="trophy" />
        <Tile label="Commission owed" value={money(owed)} sub={`${money(stats.earnings.paid)} paid so far`} color="#f5b400" icon="target" />
      </section>
      <Checklist specialist={specialist} partner={partner} leads={leads} calls={calls} setTab={setTab} />
      <details className="sp-more">
        <summary>See charts and recent activity <span>optional</span></summary>
        <Overview stats={stats} slots={slots} leads={leads} events={events} setTab={setTab} />
      </details>
    </div>
  );
}
