import { collected, gmv, payable, pkr, receivable } from '../lib/b2b';
import type { Buyer, Order, Payment, Rfq, Supplier } from '../lib/types';

interface Props { suppliers: Supplier[]; buyers: Buyer[]; rfqs: Rfq[]; orders: Order[]; payments: Payment[]; }

function Bars({ title, rows }: { title: string; rows: [string, number, string][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <section className="card">
      <h3 className="font-extrabold text-[#172333]">{title}</h3>
      <div className="mt-4 space-y-3">
        {rows.map(([label, value, display]) => (
          <div key={label}>
            <div className="flex justify-between text-sm"><span>{label}</span><strong>{display}</strong></div>
            <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#f8ede5]">
              <div className="h-full rounded-full bg-[#172333] transition-all" style={{ width: `${Math.round((value / max) * 100)}%` }} />
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="text-sm text-[#1d2227]/70">No data yet.</p>}
      </div>
    </section>
  );
}

const group = <T,>(items: T[], key: (i: T) => string, value: (i: T) => number = () => 1): [string, number][] => {
  const map = new Map<string, number>();
  items.forEach((i) => map.set(key(i), (map.get(key(i)) ?? 0) + value(i)));
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
};

export default function AnalyticsPanel({ suppliers, buyers, rfqs, orders, payments }: Props) {
  const live = orders.filter((o) => o.stage !== 'Cancelled');
  const avgOrder = live.length ? Math.round(gmv(orders) / live.length) : 0;
  const awardRate = rfqs.length ? Math.round((rfqs.filter((r) => r.status === 'Awarded' || r.status === 'Negotiating').length / rfqs.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <section className="card flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#172333]">Marketplace analytics</h2>
          <p className="text-sm text-[#1d2227]/70">GMV {pkr(gmv(orders))} · average order {pkr(avgOrder)} · RFQ win-track {awardRate}% · collected {pkr(collected(payments))}</p>
        </div>
        <button className="btn-primary" onClick={() => window.print()}>Print analytics report</button>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bars title="Order value by category" rows={group(live, (o) => o.category, (o) => o.amount).map(([l, v]) => [l, v, pkr(v)])} />
        <Bars title="Orders by stage" rows={group(orders, (o) => o.stage).map(([l, v]) => [l, v, `${v}`])} />
        <Bars title="RFQ budget by status" rows={group(rfqs, (r) => r.status, (r) => r.budget).map(([l, v]) => [l, v, pkr(v)])} />
        <Bars title="Suppliers by city" rows={group(suppliers, (s) => s.city).map(([l, v]) => [l, v, `${v}`])} />
        <Bars title="Buyer spend by industry" rows={group(buyers, (b) => b.industry, (b) => b.spent).map(([l, v]) => [l, v, pkr(v)])} />
        <Bars title="Cash flow" rows={[['Receivable', receivable(payments), pkr(receivable(payments))], ['Payable', payable(payments), pkr(payable(payments))], ['Collected', collected(payments), pkr(collected(payments))]]} />
      </div>
    </div>
  );
}
