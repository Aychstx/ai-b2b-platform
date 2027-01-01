export type Tab = 'Overview' | 'Suppliers' | 'Buyers' | 'RFQs' | 'Orders' | 'Payments' | 'Analytics' | 'WhatsApp';
export type Category = 'Textiles' | 'Electronics' | 'FMCG' | 'Building' | 'Pharma' | 'Agri';
export interface Supplier { id: string; name: string; contact: string; phone: string; city: string; category: Category; products: string; rating: number; orders: number; onTime: number; moq: string; status: 'Verified' | 'Pending' | 'Suspended'; }
export interface Buyer { id: string; name: string; contact: string; phone: string; city: string; industry: string; creditLimit: number; spent: number; orders: number; status: 'Active' | 'New' | 'On Hold'; }
export interface Rfq { id: string; buyer: string; product: string; category: Category; qty: number; unit: string; budget: number; deadline: string; quotes: number; status: 'Open' | 'Quoted' | 'Negotiating' | 'Awarded' | 'Closed'; }
export interface Order { id: string; buyer: string; supplier: string; product: string; category: Category; qty: number; amount: number; due: string; stage: 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled'; }
export interface Payment { id: string; party: string; kind: 'Receivable' | 'Payable'; amount: number; method: 'Bank Transfer' | 'EasyPaisa' | 'Cheque' | 'Cash'; due: string; status: 'Paid' | 'Pending' | 'Overdue'; }
export interface MessageLog { id: string; to: string; template: string; at: string; }
