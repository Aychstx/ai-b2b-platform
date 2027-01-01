import { useMemo, useState } from 'react';
import { uid, wa } from '../lib/b2b';
import type { Buyer, MessageLog, Supplier } from '../lib/types';

const TEMPLATES = [
  { name: 'RFQ invitation', text: (party: string) => `Assalamualaikum, a new RFQ matching your category is live on our B2B platform. Please send your best wholesale quote for ${party} today.` },
  { name: 'Quote follow-up', text: (party: string) => `Assalamualaikum, following up on the quotation shared with ${party}. Can you improve the rate or delivery time?` },
  { name: 'Order update', text: (party: string) => `Assalamualaikum, your order for ${party} has moved to the next stage. We will confirm the delivery time shortly.` },
  { name: 'Payment reminder', text: (party: string) => `Assalamualaikum, a friendly reminder that a payment for ${party} is due soon. Please confirm the payment date.` },
  { name: 'Thank you', text: (party: string) => `Thank you for trading with us, ${party}. We look forward to your next wholesale order.` },
];

interface Props { suppliers: Supplier[]; buyers: Buyer[]; log: MessageLog[]; setLog: (v: MessageLog[] | ((p: MessageLog[]) => MessageLog[])) => void; }

export default function WhatsAppPanel({ suppliers, buyers, log, setLog }: Props) {
  const parties = useMemo(() => [
    ...suppliers.map((s) => ({ name: s.name, phone: s.phone, kind: 'Supplier' })),
    ...buyers.map((b) => ({ name: b.name, phone: b.phone, kind: 'Buyer' })),
  ], [suppliers, buyers]);
  const [partyName, setPartyName] = useState(parties[0]?.name ?? '');
  const [templateName, setTemplateName] = useState(TEMPLATES[0].name);
  const party = parties.find((p) => p.name === partyName) ?? parties[0];
  const template = TEMPLATES.find((t) => t.name === templateName) ?? TEMPLATES[0];
  const message = party ? template.text(party.name) : '';

  const send = () => {
    if (!party) return;
    setLog((p) => [{ id: uid(), to: party.name, template: template.name, at: new Date().toLocaleString('en-PK') }, ...p].slice(0, 20));
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="card h-fit">
        <h2 className="text-xl font-extrabold text-[#172333]">WhatsApp centre</h2>
        <p className="mt-1 text-sm text-[#1d2227]/70">Personalised trade messages for suppliers and buyers. This demo opens WhatsApp with the message ready — the custom version connects the official WhatsApp Business API.</p>
        <div className="mt-4 space-y-3">
          <div><label className="label">Send to</label>
            <select className="input" value={party?.name ?? ''} onChange={(e) => setPartyName(e.target.value)}>
              {parties.map((p) => <option key={`${p.kind}-${p.name}`} value={p.name}>{p.name} ({p.kind})</option>)}
            </select></div>
          <div><label className="label">Template</label>
            <div className="flex flex-wrap gap-2">
              {TEMPLATES.map((t) => (
                <button key={t.name} onClick={() => setTemplateName(t.name)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${templateName === t.name ? 'bg-[#172333] text-white' : 'bg-[#f8ede5] text-[#172333]'}`}>{t.name}</button>
              ))}
            </div></div>
          <div className="rounded-2xl bg-[#e7f6ec] p-4 text-sm shadow-sm">{message}</div>
          {party && <a className="btn-primary block text-center" target="_blank" rel="noreferrer" href={wa(party.phone, message)} onClick={send}>Send on WhatsApp</a>}
        </div>
      </section>
      <section className="card h-fit">
        <h2 className="text-xl font-extrabold text-[#172333]">Message log</h2>
        <ul className="mt-3 space-y-2">
          {log.length === 0 && <li className="rounded-xl bg-[#f8ede5] p-3 text-sm text-[#1d2227]/70">No messages sent yet in this demo session.</li>}
          {log.map((m) => (
            <li key={m.id} className="rounded-xl bg-[#f8ede5] p-3 text-sm"><strong>{m.template}</strong> → {m.to}<br /><span className="text-[#1d2227]/60">{m.at}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
