// Order tracking timeline, used by the merchant's Orders tab and the student's My orders page.
import React from 'react';
import { dtt } from '../utils/mkui';
import '../styles/merchant-extra.css';

export const STAGES = {
  physical: ['paid', 'preparing', 'shipped', 'delivered'],
  service: ['paid', 'in_progress', 'delivered'],
  digital: ['paid', 'delivered'],
};
export const LABEL = { paid: 'Order placed', preparing: 'Preparing', in_progress: 'In progress', shipped: 'Shipped', delivered: 'Delivered' };

export function Steps({ type, stage, events = [], createdAt, code, notes = true }) {
  const list = STAGES[type] || STAGES.digital;
  const cur = Math.max(0, list.indexOf(stage || 'paid'));
  const at = { paid: createdAt };
  events.forEach((e) => { at[e.s] = e.at; });
  const said = events.filter((e) => e.note);
  return (
    <div className="mkt-wrap">
      <ol className="mkt" aria-label="Order progress">
        {list.map((s, i) => (
          <li key={s} className={i < cur ? 'done' : i === cur ? 'now' : ''} aria-current={i === cur ? 'step' : undefined}>
            <i>{i < cur || (i === cur && s === 'delivered') ? '✓' : i + 1}</i><b>{LABEL[s]}</b>{at[s] && (i <= cur) ? <small>{dtt(at[s])}</small> : null}
          </li>
        ))}
      </ol>
      {code ? <div className="mkt-code">Tracking / reference: <b>{code}</b></div> : null}
      {notes && said.length > 0 && <div className="mkt-notes">{said.map((e, i) => <div key={i}><b>{LABEL[e.s]}:</b> {e.note}</div>)}</div>}
    </div>
  );
}
