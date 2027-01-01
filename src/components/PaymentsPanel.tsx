import { useState } from 'react';
import { badge, collected, payable, pkr, receivable, uid } from '../lib/b2b';
import type { Payment } from '../lib/types';

export default function PaymentsPanel({ payments, setPayments }: { payments: Payment[]; setPayments: (v: Payment[] | ((p: Payment[]) => Payment[])) => void }) {
  const [filter, setFilter] = useState<'All' | Payment['status']>('All');
  const [form, setForm] = useState({ party: '', kind: 'Receivable' as Payment['kind'], amount: 250000, method: 'Bank Transfer' as Payment['method'], due: '' });
  const list = payments.filter((p) => filter === 'All' || p.status === filter);
  const totalReceivable = receivable(payments);
  const collectionRate = totalReceivable + collected(payments) ? Math.round((collected(payments) / (totalReceivable + collected(payments))) * 100) : 100;

  const add = () => {
    if (!form.party.trim()) return;
    setPayments((p) => [{ id: uid(), ...form, due: form.due || 'To confirm', status: 'Pending' }, ...p]);
    setForm({ ...form, party: '', due: '' });
  };
  const markPaid = (id: string) => setPayments((p) => p.map((x) => (x.id === id ? { ...x, status: 'Paid' } : x)));

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="space-y-4">
        <section className="card">
          <h2 className="text-xl font-extrabold text-[#172333]">Cash position</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between rounded-xl bg-[#f8ede5] p-3"><span>Receivable (buyers owe)</span><strong>{pkr(totalReceivable)}</strong></div>
            <div className="flex justify-between rounded-xl bg-[#f8ede5] p-3"><span>Payable (suppliers owed)</span><strong>{pkr(payable(payments))}</strong></div>
            <div className="flex justify-between rounded-xl bg-[#f8ede5] p-3"><span>Collected so far</span><strong>{pkr(collected(payments))}</strong></div>
            <div>
              <div className="flex justify-between"><span>Collection rate</span><strong>{collectionRate}%</strong></div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#f8ede5]"><div className="h-full rounded-full bg-emerald-600" style={{ width: `${collectionRate}%` }} /></div>
            </div>
          </div>
          <button className="btn-soft mt-4 w-full" onClick={() => window.print()}>Print payments report</button>
        </section>
        <section className="card">
          <h2 className="text-xl font-extrabold text-[#172333]">Record payment</h2>
          <div className="mt-4 space-y-3">
            <div><label className="label">Party</label><input className="input" value={form.party} onChange={(e) => setForm({ ...form, party: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Type</label><select className="input" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value as Payment['kind'] })}><option>Receivable</option><option>Payable</option></select></div>
              <div><label className="label">Method</label><select className="input" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value as Payment['method'] })}><option>Bank Transfer</option><option>EasyPaisa</option><option>Cheque</option><option>Cash</option></select></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Amount PKR</label><input type="number" className="input" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} /></div>
              <div><label className="label">Due</label><input className="input" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} placeholder="20 Jan 2027" /></div>
            </div>
            <button className="btn-primary w-full" onClick={add}>Add payment</button>
          </div>
        </section>
      </div>

      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-[#172333]">Payments ledger ({list.length})</h2>
          <div className="flex gap-1">
            {(['All', 'Paid', 'Pending', 'Overdue'] as const).map((s) => (
              <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-3 py-1 text-xs font-bold ${filter === s ? 'bg-[#172333] text-white' : 'bg-[#f8ede5] text-[#172333]'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {list.map((p) => (
            <article key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f8ede5] p-4">
              <div>
                <h3 className="font-extrabold text-[#172333]">{p.party}</h3>
                <p className="text-sm text-[#1d2227]/70">{p.kind} · {p.method} · due {p.due}</p>
                <p className="mt-1 font-bold">{pkr(p.amount)}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${badge(p.status)}`}>{p.status}</span>
                {p.status !== 'Paid' && <button className="btn-soft" onClick={() => markPaid(p.id)}>Mark paid</button>}
              </div>
            </article>
          ))}
          {list.length === 0 && <p className="text-sm text-[#1d2227]/70">No payments with this status.</p>}
        </div>
      </section>
    </div>
  );
}
