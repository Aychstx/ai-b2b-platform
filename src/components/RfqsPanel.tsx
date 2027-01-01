import { useState } from 'react';
import { badge, pkr, rfqScore, uid } from '../lib/b2b';
import type { Category, Rfq } from '../lib/types';

const CATEGORIES: Category[] = ['Textiles', 'Electronics', 'FMCG', 'Building', 'Pharma', 'Agri'];
const NEXT: Record<Rfq['status'], Rfq['status']> = { Open: 'Quoted', Quoted: 'Negotiating', Negotiating: 'Awarded', Awarded: 'Closed', Closed: 'Open' };

export default function RfqsPanel({ rfqs, setRfqs, buyerNames }: { rfqs: Rfq[]; setRfqs: (v: Rfq[] | ((p: Rfq[]) => Rfq[])) => void; buyerNames: string[] }) {
  const [filter, setFilter] = useState<'All' | Rfq['status']>('All');
  const [form, setForm] = useState({ buyer: buyerNames[0] ?? '', product: '', category: 'Textiles' as Category, qty: 100, unit: 'pcs', budget: 500000, deadline: '' });
  const list = rfqs.filter((r) => filter === 'All' || r.status === filter);

  const add = () => {
    if (!form.product.trim() || !form.buyer) return;
    setRfqs((p) => [{ id: uid(), ...form, deadline: form.deadline || 'To confirm', quotes: 0, status: 'Open' }, ...p]);
    setForm({ ...form, product: '', deadline: '' });
  };
  const advance = (r: Rfq) => setRfqs((p) => p.map((x) => (x.id === r.id ? { ...x, status: NEXT[x.status], quotes: x.status === 'Open' ? x.quotes + 1 : x.quotes } : x)));

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card h-fit">
        <h2 className="text-xl font-extrabold text-[#172333]">Post an RFQ</h2>
        <p className="mt-1 text-sm text-[#1d2227]/70">Request for quotation — suppliers compete on price and delivery.</p>
        <div className="mt-4 space-y-3">
          <div><label className="label">Buyer</label><select className="input" value={form.buyer} onChange={(e) => setForm({ ...form, buyer: e.target.value })}>{buyerNames.map((n) => <option key={n}>{n}</option>)}</select></div>
          <div><label className="label">Product required</label><input className="input" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} placeholder="e.g. Solar panels 550W" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Category</label><select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Category })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div><label className="label">Deadline</label><input className="input" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} placeholder="12 Jan 2027" /></div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="label">Quantity</label><input type="number" className="input" value={form.qty} onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })} /></div>
            <div><label className="label">Unit</label><input className="input" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} /></div>
            <div><label className="label">Budget PKR</label><input type="number" className="input" value={form.budget} onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })} /></div>
          </div>
          <button className="btn-primary w-full" onClick={add}>Publish RFQ</button>
        </div>
      </section>

      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-[#172333]">RFQ board ({list.length})</h2>
          <div className="flex flex-wrap gap-1">
            {(['All', 'Open', 'Quoted', 'Negotiating', 'Awarded', 'Closed'] as const).map((s) => (
              <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-3 py-1 text-xs font-bold ${filter === s ? 'bg-[#172333] text-white' : 'bg-[#f8ede5] text-[#172333]'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {[...list].sort((a, b) => rfqScore(b) - rfqScore(a)).map((r) => (
            <article key={r.id} className="rounded-2xl bg-[#f8ede5] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-[#172333]">{r.product}</h3>
                  <p className="text-sm text-[#1d2227]/70">{r.buyer} · {r.category} · {r.qty.toLocaleString()} {r.unit} · deadline {r.deadline}</p>
                  <p className="mt-1 text-sm">Budget <strong>{pkr(r.budget)}</strong> · {r.quotes} supplier quotes · <strong className="text-emerald-700">AI heat {rfqScore(r)}%</strong></p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${badge(r.status)}`}>{r.status}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn-soft" onClick={() => advance(r)}>{r.status === 'Open' ? 'Add quote → Quoted' : r.status === 'Closed' ? 'Reopen' : `Move to ${NEXT[r.status]}`}</button>
                <button className="btn-soft" onClick={() => setRfqs((p) => p.map((x) => (x.id === r.id ? { ...x, quotes: x.quotes + 1 } : x)))}>+1 quote</button>
                <button className="btn-soft" onClick={() => setRfqs((p) => p.filter((x) => x.id !== r.id))}>Delete</button>
              </div>
            </article>
          ))}
          {list.length === 0 && <p className="text-sm text-[#1d2227]/70">No RFQs in this stage.</p>}
        </div>
      </section>
    </div>
  );
}
