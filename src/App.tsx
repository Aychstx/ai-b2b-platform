import { useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import OverviewPanel from './components/OverviewPanel';
import SuppliersPanel from './components/SuppliersPanel';
import BuyersPanel from './components/BuyersPanel';
import RfqsPanel from './components/RfqsPanel';
import OrdersPanel from './components/OrdersPanel';
import PaymentsPanel from './components/PaymentsPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedBuyers, seedOrders, seedPayments, seedRfqs, seedSuppliers } from './lib/data';
import { gmv, marketplaceScore, pkr, receivable } from './lib/b2b';
import type { MessageLog, Tab } from './lib/types';

export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [suppliers, setSuppliers] = useLocalStorage('b2b-suppliers', seedSuppliers);
  const [buyers, setBuyers] = useLocalStorage('b2b-buyers', seedBuyers);
  const [rfqs, setRfqs] = useLocalStorage('b2b-rfqs', seedRfqs);
  const [orders, setOrders] = useLocalStorage('b2b-orders', seedOrders);
  const [payments, setPayments] = useLocalStorage('b2b-payments', seedPayments);
  const [log, setLog] = useLocalStorage<MessageLog[]>('b2b-messages', []);

  const score = marketplaceScore(suppliers, rfqs, orders, payments);
  const stats = [
    { value: `${score}/100`, label: 'Marketplace health score' },
    { value: pkr(gmv(orders)), label: 'Order GMV' },
    { value: `${suppliers.filter((s) => s.status === 'Verified').length}/${suppliers.length}`, label: 'Verified suppliers' },
    { value: `${rfqs.filter((r) => r.status === 'Open' || r.status === 'Quoted' || r.status === 'Negotiating').length}`, label: 'Live RFQs' },
    { value: pkr(receivable(payments)), label: 'Receivable outstanding' },
    { value: `${orders.filter((o) => o.stage === 'Shipped').length}`, label: 'Orders in transit' },
  ];

  return (
    <div className="min-h-screen">
      <Header tab={tab} setTab={setTab} />
      <StatsBar stats={stats} />
      <main className="mx-auto max-w-7xl px-4 py-5">
        {tab === 'Overview' && <OverviewPanel score={score} suppliers={suppliers} buyers={buyers} rfqs={rfqs} orders={orders} payments={payments} />}
        {tab === 'Suppliers' && <SuppliersPanel suppliers={suppliers} setSuppliers={setSuppliers} />}
        {tab === 'Buyers' && <BuyersPanel buyers={buyers} setBuyers={setBuyers} />}
        {tab === 'RFQs' && <RfqsPanel rfqs={rfqs} setRfqs={setRfqs} buyerNames={buyers.map((b) => b.name)} />}
        {tab === 'Orders' && <OrdersPanel orders={orders} setOrders={setOrders} buyerNames={buyers.map((b) => b.name)} supplierNames={suppliers.map((s) => s.name)} />}
        {tab === 'Payments' && <PaymentsPanel payments={payments} setPayments={setPayments} />}
        {tab === 'Analytics' && <AnalyticsPanel suppliers={suppliers} buyers={buyers} rfqs={rfqs} orders={orders} payments={payments} />}
        {tab === 'WhatsApp' && <WhatsAppPanel suppliers={suppliers} buyers={buyers} log={log} setLog={setLog} />}
      </main>
      <footer className="bg-[#172333] py-8 text-center text-sm text-[#e8cfc0]">
        <p className="font-bold text-white">AI B2B Platform — by Ayesha Qaisar</p>
        <p className="mt-1">Professional Web Developer, Researcher and Mentor · Custom full-stack version: aychstx@gmail.com</p>
        <p className="mt-1 text-white/60">Demo with clearly-labelled sample data. No live payment claim. © 2026 Ayesha Qaisar. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
