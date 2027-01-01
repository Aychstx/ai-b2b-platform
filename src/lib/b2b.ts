import type { Buyer, Order, Payment, Rfq, Supplier } from './types';

export const pkr = (n: number) => 'PKR ' + n.toLocaleString('en-PK');
export const uid = () => Math.random().toString(36).slice(2, 9);
export const wa = (phone: string, text: string) => `https://wa.me/${phone.replace(/[^0-9]/g, '').replace(/^0/, '92')}?text=${encodeURIComponent(text)}`;

/** Gross merchandise value of live (non-cancelled) orders. */
export const gmv = (orders: Order[]) => orders.filter((o) => o.stage !== 'Cancelled').reduce((a, o) => a + o.amount, 0);
export const receivable = (payments: Payment[]) => payments.filter((p) => p.kind === 'Receivable' && p.status !== 'Paid').reduce((a, p) => a + p.amount, 0);
export const payable = (payments: Payment[]) => payments.filter((p) => p.kind === 'Payable' && p.status !== 'Paid').reduce((a, p) => a + p.amount, 0);
export const collected = (payments: Payment[]) => payments.filter((p) => p.kind === 'Receivable' && p.status === 'Paid').reduce((a, p) => a + p.amount, 0);

/** AI-style supplier trust score: rating, on-time delivery and order history. */
export const supplierScore = (s: Supplier) => Math.min(98, Math.round(s.rating * 12 + s.onTime * 0.3 + Math.min(12, s.orders / 15)));

/** AI-style RFQ heat score: budget size, quote competition and stage. */
export const rfqScore = (r: Rfq) => Math.min(98, Math.round(Math.min(40, r.budget / 60000) + r.quotes * 6 + ({ Open: 8, Quoted: 16, Negotiating: 24, Awarded: 28, Closed: 0 } as const)[r.status]));

/** Buyer credit usage percentage, capped for display. */
export const creditUsed = (b: Buyer) => (b.creditLimit ? Math.min(100, Math.round((b.spent / b.creditLimit) * 100)) : 0);

/** AI-style marketplace health: verified suppliers, RFQ activity, order flow, payment discipline. */
export function marketplaceScore(suppliers: Supplier[], rfqs: Rfq[], orders: Order[], payments: Payment[]) {
  const verified = suppliers.length ? suppliers.filter((s) => s.status === 'Verified').length / suppliers.length : 0;
  const activeRfqs = rfqs.length ? rfqs.filter((r) => r.status !== 'Closed').length / rfqs.length : 0;
  const flowing = orders.length ? orders.filter((o) => o.stage === 'Shipped' || o.stage === 'Delivered' || o.stage === 'Packed').length / orders.length : 0;
  const overdue = payments.filter((p) => p.status === 'Overdue').length;
  return Math.max(0, Math.min(100, Math.round(verified * 35 + activeRfqs * 25 + flowing * 25 + 15 - overdue * 6)));
}

export const badge = (s: string) =>
  s === 'Verified' || s === 'Active' || s === 'Paid' || s === 'Delivered' || s === 'Awarded'
    ? 'bg-emerald-100 text-emerald-800'
    : s === 'Pending' || s === 'New' || s === 'Open' || s === 'Quoted' || s === 'Confirmed' || s === 'Packed'
      ? 'bg-amber-100 text-amber-800'
      : s === 'Negotiating' || s === 'Shipped'
        ? 'bg-sky-100 text-sky-800'
        : 'bg-red-100 text-red-800';
