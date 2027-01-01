import { badge, gmv, pkr, receivable, rfqScore, supplierScore, wa } from '../lib/b2b';
import type { Buyer, Order, Payment, Rfq, Supplier } from '../lib/types';

interface Props { score: number; suppliers: Supplier[]; buyers: Buyer[]; rfqs: Rfq[]; orders: Order[]; payments: Payment[]; }

export default function OverviewPanel({ score, suppliers, buyers, rfqs, orders, payments }: Props) {
  const alerts: string[] = [
    ...payments.filter((p) => p.status === 'Overdue').map((p) => `Overdue payable: ${p.party} — ${pkr(p.amount)} (due ${p.due})`),
    ...rfqs.filter((r) => r.status === 'Open').map((r) => `Open RFQ needs quotes: ${r.product} for ${r.buyer} (deadline ${r.deadline})`),
    ...suppliers.filter((s) => s.status === 'Pending').map((s) => `Supplier awaiting verification: ${s.name} (${s.city})`),
    ...orders.filter((o) => o.stage === 'Shipped').map((o) => `Shipped: ${o.product} to ${o.buyer}, due ${o.due}`),
  ].slice(0, 6);
  const hotRfqs = [...rfqs].filter((r) => r.status !== 'Closed').sort((a, b) => rfqScore(b) - rfqScore(a)).slice(0, 4);
  const topSuppliers = [...suppliers].sort((a, b) => supplierScore(b) - supplierScore(a)).slice(0, 4);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="card">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#172333]">AI Marketplace Health Score</h2>
            <p className="text-sm text-[#1d2227]/70">Verified suppliers, RFQ activity, order flow and payment discipline.</p>
          </div>
          <p className="text-4xl font-extrabold text-[#172333]">{score}<span className="text-lg text-[#1d2227]/50">/100</span></p>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#f8ede5]">
          <div className="h-full rounded-full bg-[#172333] transition-all" style={{ width: `${score}%` }} />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#f8ede5] p-3"><p className="font-extrabold text-[#172333]">{pkr(gmv(orders))}</p><p className="text-xs font-semibold uppercase">Order GMV</p></div>
          <div className="rounded-xl bg-[#f8ede5] p-3"><p className="font-extrabold text-[#172333]">{pkr(receivable(payments))}</p><p className="text-xs font-semibold uppercase">Receivable</p></div>
          <div className="rounded-xl bg-[#f8ede5] p-3"><p className="font-extrabold text-[#172333]">{buyers.filter((b) => b.status === 'Active').length} buyers</p><p className="text-xs font-semibold uppercase">Active now</p></div>
        </div>
        <h3 className="mt-6 font-extrabold text-[#172333]">Needs attention now</h3>
        <ul className="mt-2 space-y-2">
          {alerts.length === 0 && <li className="rounded-xl bg-[#f8ede5] p-3 text-sm">All clear — no overdue payments or open alerts.</li>}
          {alerts.map((a) => <li key={a} className="rounded-xl bg-[#f8ede5] p-3 text-sm">{a}</li>)}
        </ul>
      </section>

      <div className="space-y-4">
        <section className="card">
          <h2 className="text-xl font-extrabold text-[#172333]">Hottest RFQs <span className="text-sm font-semibold text-[#1d2227]/60">(AI score)</span></h2>
          <ul className="mt-3 space-y-2">
            {hotRfqs.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#f8ede5] p-3 text-sm">
                <span><strong>{r.product}</strong><br /><span className="text-[#1d2227]/70">{r.buyer} · {pkr(r.budget)} · {r.quotes} quotes</span></span>
                <span className="text-right"><span className="font-extrabold text-emerald-700">{rfqScore(r)}%</span><br /><span className={`rounded-full px-2 py-0.5 text-xs font-bold ${badge(r.status)}`}>{r.status}</span></span>
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <h2 className="text-xl font-extrabold text-[#172333]">Top trusted suppliers</h2>
          <ul className="mt-3 space-y-2">
            {topSuppliers.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#f8ede5] p-3 text-sm">
                <span><strong>{s.name}</strong><br /><span className="text-[#1d2227]/70">{s.category} · {s.city} · ★ {s.rating} · {s.onTime}% on-time</span></span>
                <span className="flex items-center gap-2">
                  <span className="font-extrabold text-emerald-700">{supplierScore(s)}%</span>
                  <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(s.phone, `Assalamualaikum ${s.contact}, this is regarding supply from ${s.name}.`)}>WhatsApp</a>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
