import type { Buyer, Order, Payment, Rfq, Supplier } from './types';

// Clearly-labelled sample data for the demo dashboard.
export const seedSuppliers: Supplier[] = [
  { id: 's1', name: 'Faisalabad Textile Mills', contact: 'Imran Sheikh', phone: '03001234567', city: 'Faisalabad', category: 'Textiles', products: 'Cotton fabric, yarn, bed linen', rating: 4.8, orders: 142, onTime: 96, moq: '500 m', status: 'Verified' },
  { id: 's2', name: 'Karachi Electronics Wholesale', contact: 'Sara Khan', phone: '03007654321', city: 'Karachi', category: 'Electronics', products: 'LED panels, cables, chargers', rating: 4.6, orders: 98, onTime: 92, moq: '100 pcs', status: 'Verified' },
  { id: 's3', name: 'Lahore FMCG Distributors', contact: 'Bilal Ahmed', phone: '03211239876', city: 'Lahore', category: 'FMCG', products: 'Cooking oil, rice, packaged foods', rating: 4.7, orders: 210, onTime: 94, moq: '50 cartons', status: 'Verified' },
  { id: 's4', name: 'Rawalpindi Building Supply', contact: 'Usman Tariq', phone: '03335550102', city: 'Rawalpindi', category: 'Building', products: 'Cement, steel, sanitary fittings', rating: 4.4, orders: 67, onTime: 88, moq: '10 tons', status: 'Verified' },
  { id: 's5', name: 'Islamabad Pharma Links', contact: 'Dr. Hira Noor', phone: '03459001122', city: 'Islamabad', category: 'Pharma', products: 'OTC medicine, surgical supplies', rating: 4.9, orders: 54, onTime: 98, moq: '20 cartons', status: 'Verified' },
  { id: 's6', name: 'Multan Agri Traders', contact: 'Asad Mehmood', phone: '03063334455', city: 'Multan', category: 'Agri', products: 'Wheat, fertiliser, seeds', rating: 4.2, orders: 31, onTime: 85, moq: '5 tons', status: 'Pending' },
];

export const seedBuyers: Buyer[] = [
  { id: 'b1', name: 'City Mart Retail Chain', contact: 'Adeel Raza', phone: '03019876543', city: 'Islamabad', industry: 'Retail', creditLimit: 2000000, spent: 1450000, orders: 38, status: 'Active' },
  { id: 'b2', name: 'MediCare Hospitals', contact: 'Fatima Zahra', phone: '03224445566', city: 'Lahore', industry: 'Healthcare', creditLimit: 3000000, spent: 2280000, orders: 26, status: 'Active' },
  { id: 'b3', name: 'BuildRight Developers', contact: 'Kamran Ali', phone: '03337778899', city: 'Rawalpindi', industry: 'Construction', creditLimit: 5000000, spent: 3900000, orders: 19, status: 'Active' },
  { id: 'b4', name: 'StyleHub Garments', contact: 'Mahnoor Fatima', phone: '03451112233', city: 'Karachi', industry: 'Fashion', creditLimit: 1500000, spent: 960000, orders: 22, status: 'Active' },
  { id: 'b5', name: 'FreshFoods Wholesale', contact: 'Omar Farooq', phone: '03095556677', city: 'Faisalabad', industry: 'Food Distribution', creditLimit: 1000000, spent: 720000, orders: 31, status: 'Active' },
  { id: 'b6', name: 'TechZone Stores', contact: 'Hassan Javed', phone: '03128889900', city: 'Peshawar', industry: 'Electronics Retail', creditLimit: 800000, spent: 0, orders: 0, status: 'New' },
];

export const seedRfqs: Rfq[] = [
  { id: 'r1', buyer: 'StyleHub Garments', product: 'Premium cotton fabric, 120 GSM', category: 'Textiles', qty: 5000, unit: 'metres', budget: 1850000, deadline: '05 Jan 2027', quotes: 4, status: 'Negotiating' },
  { id: 'r2', buyer: 'MediCare Hospitals', product: 'Surgical gloves and masks, bulk', category: 'Pharma', qty: 200, unit: 'cartons', budget: 960000, deadline: '03 Jan 2027', quotes: 3, status: 'Quoted' },
  { id: 'r3', buyer: 'BuildRight Developers', product: 'OPC cement 53 grade', category: 'Building', qty: 200, unit: 'tons', budget: 2400000, deadline: '08 Jan 2027', quotes: 2, status: 'Open' },
  { id: 'r4', buyer: 'City Mart Retail Chain', product: 'Cooking oil 5L, monthly supply', category: 'FMCG', qty: 800, unit: 'cartons', budget: 1320000, deadline: '06 Jan 2027', quotes: 5, status: 'Negotiating' },
  { id: 'r5', buyer: 'TechZone Stores', product: 'LED panel lights 24W', category: 'Electronics', qty: 2000, unit: 'pcs', budget: 740000, deadline: '10 Jan 2027', quotes: 1, status: 'Open' },
  { id: 'r6', buyer: 'FreshFoods Wholesale', product: 'Basmati rice, export grade', category: 'Agri', qty: 40, unit: 'tons', budget: 1080000, deadline: '02 Jan 2027', quotes: 6, status: 'Awarded' },
];

export const seedOrders: Order[] = [
  { id: 'o1', buyer: 'FreshFoods Wholesale', supplier: 'Multan Agri Traders', product: 'Basmati rice, export grade', category: 'Agri', qty: 40, amount: 1040000, due: '04 Jan 2027', stage: 'Shipped' },
  { id: 'o2', buyer: 'City Mart Retail Chain', supplier: 'Lahore FMCG Distributors', product: 'Cooking oil and packaged foods', category: 'FMCG', qty: 600, amount: 990000, due: '05 Jan 2027', stage: 'Packed' },
  { id: 'o3', buyer: 'StyleHub Garments', supplier: 'Faisalabad Textile Mills', product: 'Cotton fabric, assorted colours', category: 'Textiles', qty: 3000, amount: 1110000, due: '07 Jan 2027', stage: 'Confirmed' },
  { id: 'o4', buyer: 'MediCare Hospitals', supplier: 'Islamabad Pharma Links', product: 'OTC medicine monthly order', category: 'Pharma', qty: 120, amount: 864000, due: '03 Jan 2027', stage: 'Shipped' },
  { id: 'o5', buyer: 'BuildRight Developers', supplier: 'Rawalpindi Building Supply', product: 'Steel bars and cement', category: 'Building', qty: 80, amount: 1760000, due: '09 Jan 2027', stage: 'Confirmed' },
  { id: 'o6', buyer: 'TechZone Stores', supplier: 'Karachi Electronics Wholesale', product: 'Chargers and cables', category: 'Electronics', qty: 1500, amount: 525000, due: '28 Dec 2026', stage: 'Delivered' },
];

export const seedPayments: Payment[] = [
  { id: 'p1', party: 'City Mart Retail Chain', kind: 'Receivable', amount: 990000, method: 'Bank Transfer', due: '12 Jan 2027', status: 'Pending' },
  { id: 'p2', party: 'MediCare Hospitals', kind: 'Receivable', amount: 864000, method: 'Bank Transfer', due: '10 Jan 2027', status: 'Pending' },
  { id: 'p3', party: 'TechZone Stores', kind: 'Receivable', amount: 525000, method: 'EasyPaisa', due: '30 Dec 2026', status: 'Paid' },
  { id: 'p4', party: 'Faisalabad Textile Mills', kind: 'Payable', amount: 1110000, method: 'Cheque', due: '14 Jan 2027', status: 'Pending' },
  { id: 'p5', party: 'Lahore FMCG Distributors', kind: 'Payable', amount: 742500, method: 'Bank Transfer', due: '29 Dec 2026', status: 'Overdue' },
  { id: 'p6', party: 'Islamabad Pharma Links', kind: 'Payable', amount: 648000, method: 'Bank Transfer', due: '08 Jan 2027', status: 'Pending' },
];
