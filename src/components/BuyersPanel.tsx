import { useState } from 'react';
import { badge, creditUsed, pkr, uid, wa } from '../lib/b2b';
import type { Buyer } from '../lib/types';

export default function BuyersPanel({ buyers, setBuyers }: { buyers: Buyer[]; setBuyers: (v: Buyer[] | ((p: Buyer[]) => Buyer[])) => void }) {
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ name: '', contact: '', phone: '', city: '', industry: '', creditLimit: 1000000 });
  const list = buyers.filter((b) => `${b.name} ${b.city} ${b.industry}`.toLowerCase().includes(q.toLowerCase()));

  const add = () => {
    if (!form.name.trim() || !form.phone.trim()) return;
    setBuyers((p) => [{ id: uid(), ...form, spent: 0, orders: 0, status: 'New' }, ...p]);
    setForm({ name: '', contact: '', phone: '', city: '', industry: '', creditLimit: 1000000 });
  };
  const cycle = (b: Buyer) => setBuyers((p) => p.map((x) => (x.id === b.id ? { ...x, status: x.status === 'Active' ? 'On Hold' : 'Active' } : x)));

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card h-fit">
        <h2 className="text-xl font-extrabold text-[#172333]">Register buyer</h2>
        <div className="mt-4 space-y-3">
          <div><label className="label">Business name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Metro Cash and Carry" /></div>
          <div><label className="label">Contact person</label><input className="input" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} /></div>
          <div><label className="label">WhatsApp number</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="03xx xxxxxxx" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">City</label><input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
            <div><label className="label">Industry</label><input className="input" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} placeholder="Retail, Healthcare..." /></div>
          </div>
          <div><label className="label">Credit limit (PKR)</label><input type="number" className="input" value={form.creditLimit} onChange={(e) => setForm({ ...form, creditLimit: Number(e.target.value) })} /></div>
          <button className="btn-primary w-full" onClick={add}>Add buyer</button>
        </div>
      </section>

      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-[#172333]">Buyers ({list.length})</h2>
          <input className="input w-56" placeholder="Search name, city, industry" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="mt-4 space-y-3">
          {list.map((b) => (
            <article key={b.id} className="rounded-2xl bg-[#f8ede5] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-[#172333]">{b.name}</h3>
                  <p className="text-sm text-[#1d2227]/70">{b.industry} · {b.city} · {b.contact} · {b.orders} orders</p>
                  <p className="mt-1 text-sm">Spent {pkr(b.spent)} of {pkr(b.creditLimit)} credit ({creditUsed(b)}%)</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${badge(b.status)}`}>{b.status}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                <div className={`h-full rounded-full ${creditUsed(b) > 85 ? 'bg-red-500' : 'bg-[#172333]'}`} style={{ width: `${creditUsed(b)}%` }} />
              </div>
              {creditUsed(b) > 85 && <p className="mt-1 text-xs font-bold text-red-700">Credit almost full — review before new orders.</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(b.phone, `Assalamualaikum ${b.contact}, sharing our latest wholesale rates for ${b.name}.`)}>WhatsApp rates</a>
                <button className="btn-soft" onClick={() => cycle(b)}>{b.status === 'Active' ? 'Put on hold' : 'Activate'}</button>
                <button className="btn-soft" onClick={() => setBuyers((p) => p.filter((x) => x.id !== b.id))}>Delete</button>
              </div>
            </article>
          ))}
          {list.length === 0 && <p className="text-sm text-[#1d2227]/70">No buyers match this search.</p>}
        </div>
      </section>
    </div>
  );
}
