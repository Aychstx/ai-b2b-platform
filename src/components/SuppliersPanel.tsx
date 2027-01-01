import { useState } from 'react';
import { badge, supplierScore, uid, wa } from '../lib/b2b';
import type { Category, Supplier } from '../lib/types';

const CATEGORIES: Category[] = ['Textiles', 'Electronics', 'FMCG', 'Building', 'Pharma', 'Agri'];

export default function SuppliersPanel({ suppliers, setSuppliers }: { suppliers: Supplier[]; setSuppliers: (v: Supplier[] | ((p: Supplier[]) => Supplier[])) => void }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<'All' | Category>('All');
  const [form, setForm] = useState({ name: '', contact: '', phone: '', city: '', category: 'Textiles' as Category, products: '', moq: '' });
  const list = suppliers.filter((s) => (cat === 'All' || s.category === cat) && `${s.name} ${s.city} ${s.products}`.toLowerCase().includes(q.toLowerCase()));

  const add = () => {
    if (!form.name.trim() || !form.phone.trim()) return;
    setSuppliers((p) => [{ id: uid(), ...form, rating: 4.0, orders: 0, onTime: 90, status: 'Pending' }, ...p]);
    setForm({ name: '', contact: '', phone: '', city: '', category: 'Textiles', products: '', moq: '' });
  };
  const cycle = (s: Supplier) => setSuppliers((p) => p.map((x) => (x.id === s.id ? { ...x, status: x.status === 'Verified' ? 'Suspended' : 'Verified' } : x)));

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card h-fit">
        <h2 className="text-xl font-extrabold text-[#172333]">Onboard supplier</h2>
        <div className="mt-4 space-y-3">
          <div><label className="label">Business name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Gujranwala Steel Works" /></div>
          <div><label className="label">Contact person</label><input className="input" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} /></div>
          <div><label className="label">WhatsApp number</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="03xx xxxxxxx" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">City</label><input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
            <div><label className="label">Category</label><select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Category })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          </div>
          <div><label className="label">Products</label><input className="input" value={form.products} onChange={(e) => setForm({ ...form, products: e.target.value })} placeholder="Main product lines" /></div>
          <div><label className="label">Minimum order (MOQ)</label><input className="input" value={form.moq} onChange={(e) => setForm({ ...form, moq: e.target.value })} placeholder="e.g. 100 cartons" /></div>
          <button className="btn-primary w-full" onClick={add}>Add supplier (pending verification)</button>
        </div>
      </section>

      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-[#172333]">Suppliers ({list.length})</h2>
          <div className="flex gap-2">
            <input className="input w-48" placeholder="Search name, city, product" value={q} onChange={(e) => setQ(e.target.value)} />
            <select className="input w-36" value={cat} onChange={(e) => setCat(e.target.value as 'All' | Category)}><option>All</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {list.map((s) => (
            <article key={s.id} className="rounded-2xl bg-[#f8ede5] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-[#172333]">{s.name}</h3>
                  <p className="text-sm text-[#1d2227]/70">{s.category} · {s.city} · {s.contact} · MOQ {s.moq}</p>
                  <p className="text-sm">{s.products}</p>
                  <p className="mt-1 text-sm text-[#1d2227]/70">★ {s.rating} · {s.orders} orders · {s.onTime}% on-time · <strong className="text-emerald-700">AI trust {supplierScore(s)}%</strong></p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${badge(s.status)}`}>{s.status}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(s.phone, `Assalamualaikum ${s.contact}, I want a wholesale quote from ${s.name}.`)}>WhatsApp quote</a>
                <button className="btn-soft" onClick={() => cycle(s)}>{s.status === 'Verified' ? 'Suspend' : 'Verify'}</button>
                <button className="btn-soft" onClick={() => setSuppliers((p) => p.filter((x) => x.id !== s.id))}>Delete</button>
              </div>
            </article>
          ))}
          {list.length === 0 && <p className="text-sm text-[#1d2227]/70">No suppliers match this search.</p>}
        </div>
      </section>
    </div>
  );
}
