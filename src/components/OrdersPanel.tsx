import { useState } from 'react';
import { badge, gmv, pkr, uid } from '../lib/b2b';
import type { Category, Order } from '../lib/types';

const STAGES: Order['stage'][] = ['Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];
const NEXT: Record<Order['stage'], Order['stage']> = { Confirmed: 'Packed', Packed: 'Shipped', Shipped: 'Delivered', Delivered: 'Delivered', Cancelled: 'Cancelled' };

interface Props { orders: Order[]; setOrders: (v: Order[] | ((p: Order[]) => Order[])) => void; buyerNames: string[]; supplierNames: string[]; }

export default function OrdersPanel({ orders, setOrders, buyerNames, supplierNames }: Props) {
  const [filter, setFilter] = useState<'All' | Order['stage']>('All');
  const [form, setForm] = useState({ buyer: buyerNames[0] ?? '', supplier: supplierNames[0] ?? '', product: '', category: 'FMCG' as Category, qty: 100, amount: 500000, due: '' });
  const list = orders.filter((o) => filter === 'All' || o.stage === filter);

  const add = () => {
    if (!form.product.trim() || !form.buyer || !form.supplier) return;
    setOrders((p) => [{ id: uid(), ...form, due: form.due || 'To confirm', stage: 'Confirmed' }, ...p]);
    setForm({ ...form, product: '', due: '' });
  };
  const advance = (o: Order) => setOrders((p) => p.map((x) => (x.id === o.id ? { ...x, stage: NEXT[x.stage] } : x)));
  const cancel = (o: Order) => setOrders((p) => p.map((x) => (x.id === o.id ? { ...x, stage: 'Cancelled' } : x)));

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card h-fit">
        <h2 className="text-xl font-extrabold text-[#172333]">Create order</h2>
        <p className="mt-1 text-sm text-[#1d2227]/70">Live GMV: <strong>{pkr(gmv(orders))}</strong></p>
        <div className="mt-4 space-y-3">
          <div><label className="label">Buyer</label><select className="input" value={form.buyer} onChange={(e) => setForm({ ...form, buyer: e.target.value })}>{buyerNames.map((n) => <option key={n}>{n}</option>)}</select></div>
          <div><label className="label">Supplier</label><select className="input" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })}>{supplierNames.map((n) => <option key={n}>{n}</option>)}</select></div>
          <div><label className="label">Product</label><input className="input" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} /></div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="label">Quantity</label><input type="number" className="input" value={form.qty} onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })} /></div>
            <div><label className="label">Amount PKR</label><input type="number" className="input" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} /></div>
            <div><label className="label">Due</label><input className="input" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} placeholder="15 Jan 2027" /></div>
          </div>
          <button className="btn-primary w-full" onClick={add}>Confirm order</button>
        </div>
      </section>

      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-[#172333]">Order pipeline ({list.length})</h2>
          <div className="flex flex-wrap gap-1">
            {(['All', ...STAGES] as const).map((s) => (
              <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-3 py-1 text-xs font-bold ${filter === s ? 'bg-[#172333] text-white' : 'bg-[#f8ede5] text-[#172333]'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {list.map((o) => (
            <article key={o.id} className="rounded-2xl bg-[#f8ede5] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-[#172333]">{o.product}</h3>
                  <p className="text-sm text-[#1d2227]/70">{o.supplier} → {o.buyer} · {o.qty.toLocaleString()} units · due {o.due}</p>
                  <p className="mt-1 text-sm font-bold">{pkr(o.amount)}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${badge(o.stage)}`}>{o.stage}</span>
              </div>
              <div className="mt-3 flex items-center gap-1">
                {STAGES.slice(0, 4).map((s, i) => (
                  <div key={s} className={`h-2 flex-1 rounded-full ${o.stage !== 'Cancelled' && STAGES.indexOf(o.stage) >= i ? 'bg-[#172333]' : 'bg-white'}`} title={s} />
                ))}
              </div>
              {o.stage !== 'Delivered' && o.stage !== 'Cancelled' && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="btn-soft" onClick={() => advance(o)}>Move to {NEXT[o.stage]}</button>
                  <button className="btn-soft" onClick={() => cancel(o)}>Cancel order</button>
                </div>
              )}
            </article>
          ))}
          {list.length === 0 && <p className="text-sm text-[#1d2227]/70">No orders in this stage.</p>}
        </div>
      </section>
    </div>
  );
}
