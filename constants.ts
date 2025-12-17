import { Outlet, Expense, Insight, Bill, TeamMember, Feedback, Employee, Supplier, InventoryItem } from './types';

// --- 1. Master Data (The "Database") ---

export const OUTLETS: Outlet[] = [
  { id: '1', name: 'Downtown Bistro', location: '123 Main St, New York, NY', managerName: 'Sarah Jenkins', contactPhone: '(212) 555-0199', healthScore: 94, monthlySpend: 45200, monthlySales: 68000, monthlyCustomers: 1250, budget: 50000, status: 'active' },
  { id: '2', name: 'Westside Grill', location: '456 West Ave, Chicago, IL', managerName: 'Mike Ross', contactPhone: '(312) 555-0244', healthScore: 78, monthlySpend: 58100, monthlySales: 62000, monthlyCustomers: 980, budget: 55000, status: 'warning' },
  { id: '3', name: 'Airport Express', location: 'Terminal 2, LAX, CA', managerName: 'David Kim', contactPhone: '(310) 555-0921', healthScore: 88, monthlySpend: 32400, monthlySales: 51000, monthlyCustomers: 2100, budget: 40000, status: 'active' },
  { id: '4', name: 'Northshore Cafe', location: '789 Lake Dr, Seattle, WA', managerName: 'Emily Blunt', contactPhone: '(206) 555-4432', healthScore: 91, monthlySpend: 18500, monthlySales: 29000, monthlyCustomers: 3200, budget: 22000, status: 'active' },
  { id: '5', name: 'Harbor Seafood', location: '10 Pier St, Boston, MA', managerName: 'Tom Brady', contactPhone: '(617) 555-1234', healthScore: 65, monthlySpend: 42000, monthlySales: 38000, monthlyCustomers: 850, budget: 35000, status: 'critical' },
];

export const SUPPLIERS: Supplier[] = [
  { id: 'sup-1', name: 'Sysco Foods', category: 'Food Ingredients', address: '1390 Enclave Pkwy, Houston, TX', phone: '(281) 584-1390', email: 'orders@sysco.com', reliability: 'High' },
  { id: 'sup-2', name: 'City Distributors', category: 'Beverages', address: '45 Industrial Way, Brooklyn, NY', phone: '(718) 555-0199', email: 'sales@citydist.com', reliability: 'Medium' },
  { id: 'sup-3', name: 'CoolAir Inc.', category: 'Maintenance', address: '88 Repair Lane, Queens, NY', phone: '(718) 555-0122', email: 'service@coolair.com', reliability: 'High' },
  { id: 'sup-4', name: 'City Power', category: 'Utilities', address: 'PO Box 9000, New York, NY', phone: '(800) 555-0100', email: 'billing@citypower.com', reliability: 'High' },
  { id: 'sup-5', name: 'Meta Ads', category: 'Marketing', address: '1 Hacker Way, Menlo Park, CA', phone: 'N/A', email: 'ads@meta.com', reliability: 'High' },
  { id: 'sup-6', name: 'Internal Payroll', category: 'Labor', address: 'Internal', phone: 'N/A', email: 'hr@costiq.com', reliability: 'High' },
  { id: 'sup-7', name: 'Prime Properties', category: 'Rent', address: '500 Wall St, New York, NY', phone: '(212) 555-9988', email: 'leasing@prime.com', reliability: 'High' },
  { id: 'sup-8', name: 'CleanLinens', category: 'Maintenance', address: '12 Wash Ave, Chicago, IL', phone: '(312) 555-1122', email: 'service@cleanlinens.com', reliability: 'Medium' },
];

// --- 2. Transactional Data (Linked to Master Data) ---

export const MOCK_EXPENSES: Expense[] = [
  { 
    id: '101', 
    invoiceNumber: 'INV-8832',
    date: '2023-10-25', 
    outletId: '1', 
    category: 'Food Ingredients', 
    description: 'Weekly Produce Restock', 
    amount: 1250.50, 
    tax: 85.50,
    vendor: 'Sysco Foods', 
    supplierId: 'sup-1',
    status: 'Paid',
    paymentMethod: 'Bank Transfer',
    items: [
      { id: 'item-1', name: 'Roma Tomatoes', quantity: 50, unit: 'kg', unitPrice: 2.50, total: 125.00 },
      { id: 'item-2', name: 'Iceberg Lettuce', quantity: 30, unit: 'box', unitPrice: 15.00, total: 450.00 },
      { id: 'item-3', name: 'Yellow Onions', quantity: 100, unit: 'kg', unitPrice: 1.20, total: 120.00 },
      { id: 'item-4', name: 'Potatoes (Russet)', quantity: 200, unit: 'kg', unitPrice: 0.90, total: 180.00 },
      { id: 'item-5', name: 'Carrots', quantity: 50, unit: 'kg', unitPrice: 1.50, total: 75.00 },
      { id: 'item-6', name: 'Bell Peppers', quantity: 40, unit: 'kg', unitPrice: 5.37, total: 215.00 },
    ],
    receiptUrl: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: '102', 
    invoiceNumber: 'PAY-OCT-W4',
    date: '2023-10-24', 
    outletId: '2', 
    category: 'Labor', 
    description: 'Staff Overtime Payment', 
    amount: 450.00, 
    tax: 0,
    vendor: 'Internal Payroll', 
    supplierId: 'sup-6',
    status: 'Paid',
    paymentMethod: 'Bank Transfer',
    items: [
      { id: 'l-1', name: 'Overtime Hours - Kitchen', quantity: 10, unit: 'hrs', unitPrice: 25.00, total: 250.00 },
      { id: 'l-2', name: 'Overtime Hours - FOH', quantity: 8, unit: 'hrs', unitPrice: 25.00, total: 200.00 },
    ]
  },
  { 
    id: '103', 
    invoiceNumber: 'CD-9921',
    date: '2023-10-24', 
    outletId: '2', 
    category: 'Beverages', 
    description: 'Restock Craft Beer', 
    amount: 890.20, 
    tax: 70.20,
    vendor: 'City Distributors', 
    supplierId: 'sup-2',
    status: 'Paid',
    paymentMethod: 'Credit Card',
    items: [
      { id: 'b-1', name: 'IPA Keg (50L)', quantity: 4, unit: 'keg', unitPrice: 150.00, total: 600.00 },
      { id: 'b-2', name: 'Lager Keg (50L)', quantity: 2, unit: 'keg', unitPrice: 110.00, total: 220.00 },
    ],
    receiptUrl: 'https://images.unsplash.com/photo-1575444758702-4a6b9222336e?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: '104', 
    invoiceNumber: 'SVC-2304',
    date: '2023-10-23', 
    outletId: '1', 
    category: 'Maintenance', 
    description: 'HVAC Repair', 
    amount: 650.00, 
    tax: 50.00,
    vendor: 'CoolAir Inc.', 
    supplierId: 'sup-3',
    status: 'Paid',
    paymentMethod: 'Bank Transfer',
    items: [
      { id: 'm-1', name: 'Service Call Fee', quantity: 1, unit: 'flat', unitPrice: 150.00, total: 150.00 },
      { id: 'm-2', name: 'Compressor Valve Replacement', quantity: 1, unit: 'part', unitPrice: 300.00, total: 300.00 },
      { id: 'm-3', name: 'Labor', quantity: 2, unit: 'hrs', unitPrice: 75.00, total: 150.00 },
    ],
    receiptUrl: 'https://images.unsplash.com/photo-1581092921461-eab62e97a782?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: '105', 
    invoiceNumber: 'INV-9001',
    date: '2023-10-22', 
    outletId: '3', 
    category: 'Food Ingredients', 
    description: 'Meat & Poultry', 
    amount: 2100.00, 
    tax: 0,
    vendor: 'Sysco Foods', 
    supplierId: 'sup-1',
    status: 'Pending',
    paymentMethod: 'Bank Transfer',
    items: [
      { id: 'mt-1', name: 'Ribeye Steak (Whole)', quantity: 50, unit: 'kg', unitPrice: 28.00, total: 1400.00 },
      { id: 'mt-2', name: 'Chicken Breast', quantity: 70, unit: 'kg', unitPrice: 10.00, total: 700.00 },
    ],
    receiptUrl: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: '106', 
    invoiceNumber: 'FB-ADS-OCT',
    date: '2023-10-21', 
    outletId: '1', 
    category: 'Marketing', 
    description: 'Facebook Ads Oct', 
    amount: 300.00, 
    tax: 0,
    vendor: 'Meta Ads', 
    supplierId: 'sup-5',
    status: 'Paid',
    paymentMethod: 'Credit Card',
    items: [
      { id: 'ad-1', name: 'Ad Spend - Local Reach', quantity: 1, unit: 'campaign', unitPrice: 300.00, total: 300.00 },
    ]
  },
  { 
    id: '107', 
    invoiceNumber: 'UTIL-2231',
    date: '2023-10-20', 
    outletId: '2', 
    category: 'Utilities', 
    description: 'Electric Bill', 
    amount: 1100.45, 
    tax: 100.00,
    vendor: 'City Power', 
    supplierId: 'sup-4',
    status: 'Overdue',
    paymentMethod: 'Bank Transfer',
    items: [
      { id: 'ut-1', name: 'Electricity Usage (kWh)', quantity: 4500, unit: 'kWh', unitPrice: 0.22, total: 990.00 },
      { id: 'ut-2', name: 'Service Charge', quantity: 1, unit: 'flat', unitPrice: 10.45, total: 10.45 },
    ],
    receiptUrl: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: '108', 
    invoiceNumber: 'RENT-OCT-01',
    date: '2023-10-01', 
    outletId: '1', 
    category: 'Rent', 
    description: 'Monthly Lease Payment', 
    amount: 8500.00, 
    tax: 0,
    vendor: 'Prime Properties', 
    supplierId: 'sup-7',
    status: 'Paid',
    paymentMethod: 'Bank Transfer',
    items: [
      { id: 'rent-1', name: 'Base Rent - Oct 2023', quantity: 1, unit: 'month', unitPrice: 8500.00, total: 8500.00 },
    ]
  },
  { 
    id: '109', 
    invoiceNumber: 'PLUMB-441',
    date: '2023-10-18', 
    outletId: '3', 
    category: 'Maintenance', 
    description: 'Emergency Plumbing Repair', 
    amount: 420.00, 
    tax: 35.00,
    vendor: 'Speedy Plumbers', 
    supplierId: 'sup-3', // Reusing maintenance supplier for simplicity or create new
    status: 'Paid',
    paymentMethod: 'Credit Card',
    items: [
      { id: 'pl-1', name: 'Unclog Drain', quantity: 1, unit: 'service', unitPrice: 250.00, total: 250.00 },
      { id: 'pl-2', name: 'Pipe Sealant', quantity: 1, unit: 'part', unitPrice: 20.00, total: 20.00 },
      { id: 'pl-3', name: 'Labor (After Hours)', quantity: 1.5, unit: 'hrs', unitPrice: 100.00, total: 150.00 },
    ],
    receiptUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d6d1?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: '110', 
    invoiceNumber: 'LINEN-202',
    date: '2023-10-15', 
    outletId: '2', 
    category: 'Maintenance', 
    description: 'Bi-Weekly Linen Service', 
    amount: 350.00, 
    tax: 28.00,
    vendor: 'CleanLinens', 
    supplierId: 'sup-8',
    status: 'Pending',
    paymentMethod: 'Bank Transfer',
    items: [
      { id: 'lin-1', name: 'Table Cloth Cleaning', quantity: 200, unit: 'pcs', unitPrice: 1.00, total: 200.00 },
      { id: 'lin-2', name: 'Napkin Cleaning', quantity: 500, unit: 'pcs', unitPrice: 0.30, total: 150.00 },
    ]
  },
  { 
    id: '111', 
    invoiceNumber: 'WINE-992',
    date: '2023-10-12', 
    outletId: '1', 
    category: 'Beverages', 
    description: 'Premium Wine Restock', 
    amount: 2400.00, 
    tax: 180.00,
    vendor: 'City Distributors', 
    supplierId: 'sup-2',
    status: 'Paid',
    paymentMethod: 'Bank Transfer',
    items: [
      { id: 'win-1', name: 'Cabernet Sauvignon (Case)', quantity: 5, unit: 'case', unitPrice: 240.00, total: 1200.00 },
      { id: 'win-2', name: 'Chardonnay (Case)', quantity: 4, unit: 'case', unitPrice: 200.00, total: 800.00 },
      { id: 'win-3', name: 'Merlot (Case)', quantity: 2, unit: 'case', unitPrice: 200.00, total: 400.00 },
    ],
    receiptUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: '112', 
    invoiceNumber: 'FB-ADS-NOV-PRE',
    date: '2023-10-26', 
    outletId: '2', 
    category: 'Marketing', 
    description: 'November Holiday Promo', 
    amount: 500.00, 
    tax: 0,
    vendor: 'Meta Ads', 
    supplierId: 'sup-5',
    status: 'Pending',
    paymentMethod: 'Credit Card',
    items: [
      { id: 'ad-2', name: 'Instagram Story Campaign', quantity: 1, unit: 'campaign', unitPrice: 500.00, total: 500.00 },
    ]
  },
  // Added Data for new outlets
  { 
    id: '113', 
    invoiceNumber: 'COFFEE-001',
    date: '2023-10-27', 
    outletId: '4', 
    category: 'Food Ingredients', 
    description: 'Premium Coffee Beans', 
    amount: 850.00, 
    tax: 42.50,
    vendor: 'Seattle Roasters', 
    supplierId: 'sup-1',
    status: 'Paid',
    paymentMethod: 'Credit Card',
    items: []
  },
  { 
    id: '114', 
    invoiceNumber: 'FISH-MARKET-22',
    date: '2023-10-26', 
    outletId: '5', 
    category: 'Food Ingredients', 
    description: 'Daily Catch Delivery', 
    amount: 3200.00, 
    tax: 0,
    vendor: 'Boston Fishery', 
    supplierId: 'sup-1',
    status: 'Pending',
    paymentMethod: 'Bank Transfer',
    items: []
  },
  { 
    id: '115', 
    invoiceNumber: 'RENT-NOV-4',
    date: '2023-10-28', 
    outletId: '4', 
    category: 'Rent', 
    description: 'November Rent Advance', 
    amount: 4200.00, 
    tax: 0,
    vendor: 'Prime Properties', 
    supplierId: 'sup-7',
    status: 'Paid',
    paymentMethod: 'Bank Transfer',
    items: []
  }
];

export const INVENTORY_ITEMS: InventoryItem[] = [
  { id: 'inv-1', outletId: '1', name: 'Fresh Tuna Loin', unit: 'kg', costPerUnit: 25.00, stockLevel: 15, supplierId: 'sup-1' },
  { id: 'inv-2', outletId: '2', name: 'Craft Beer Keg', unit: 'keg', costPerUnit: 150.00, stockLevel: 4, supplierId: 'sup-2' },
  { id: 'inv-3', outletId: '1', name: 'Ribeye Steak', unit: 'kg', costPerUnit: 35.00, stockLevel: 20, supplierId: 'sup-1' },
  { id: 'inv-4', outletId: '1', name: 'Potatoes', unit: 'kg', costPerUnit: 2.00, stockLevel: 100, supplierId: 'sup-1' },
  { id: 'inv-5', outletId: '2', name: 'Potatoes', unit: 'kg', costPerUnit: 2.00, stockLevel: 50, supplierId: 'sup-1' },
  { id: 'inv-6', outletId: '3', name: 'Chicken Breast', unit: 'kg', costPerUnit: 10.00, stockLevel: 40, supplierId: 'sup-1' },
  { id: 'inv-7', outletId: '4', name: 'Coffee Beans (Espresso)', unit: 'kg', costPerUnit: 18.00, stockLevel: 30, supplierId: 'sup-1' },
  { id: 'inv-8', outletId: '4', name: 'Milk (Whole)', unit: 'L', costPerUnit: 1.50, stockLevel: 40, supplierId: 'sup-1' },
  { id: 'inv-9', outletId: '5', name: 'Lobster (Live)', unit: 'kg', costPerUnit: 45.00, stockLevel: 12, supplierId: 'sup-1' },
  { id: 'inv-10', outletId: '5', name: 'Clams', unit: 'kg', costPerUnit: 8.00, stockLevel: 25, supplierId: 'sup-1' },
];

export const MENU_ITEMS = [
  { id: 'menu-1', name: 'Spicy Tuna Roll', price: 14.00, cost: 4.50, category: 'Food', popularity: 95 },
  { id: 'menu-2', name: 'Miso Soup', price: 5.00, cost: 1.20, category: 'Food', popularity: 60 },
  { id: 'menu-3', name: 'Green Tea', price: 3.50, cost: 0.50, category: 'Beverage', popularity: 40 },
  { id: 'menu-4', name: 'Grilled Salmon', price: 28.00, cost: 9.00, category: 'Food', popularity: 80 },
  { id: 'menu-5', name: 'Caesar Salad', price: 12.00, cost: 3.00, category: 'Food', popularity: 75 },
  { id: 'menu-6', name: 'White Wine Glass', price: 11.00, cost: 2.50, category: 'Beverage', popularity: 85 },
  { id: 'menu-7', name: 'Craft IPA', price: 8.00, cost: 2.00, category: 'Beverage', popularity: 90 },
  { id: 'menu-8', name: 'Truffle Fries', price: 9.00, cost: 2.50, category: 'Food', popularity: 88 },
  { id: 'menu-9', name: 'Steak Frites', price: 32.00, cost: 12.00, category: 'Food', popularity: 92 },
  { id: 'menu-10', name: 'Red Wine Bottle', price: 45.00, cost: 15.00, category: 'Beverage', popularity: 50 },
  { id: 'menu-11', name: 'Chocolate Lava Cake', price: 10.00, cost: 2.00, category: 'Food', popularity: 70 },
  { id: 'menu-12', name: 'Latte', price: 5.50, cost: 1.50, category: 'Beverage', popularity: 120 },
  { id: 'menu-13', name: 'Lobster Roll', price: 34.00, cost: 14.00, category: 'Food', popularity: 85 },
];

export const CATEGORIES = ['Food Ingredients', 'Beverages', 'Labor', 'Rent', 'Utilities', 'Maintenance', 'Marketing'];

export const MOCK_BILLS: Bill[] = [
  {
    id: 'b1',
    billNumber: 'INV-2024-001',
    date: '2023-10-25',
    time: '19:30',
    outletId: '1',
    table: 'Table 4',
    items: [
      { name: 'Spicy Tuna Roll', quantity: 2, price: 14.00 }, // Linked to menu-1
      { name: 'Miso Soup', quantity: 2, price: 5.00 },
      { name: 'Green Tea', quantity: 2, price: 3.50 }
    ],
    subtotal: 45.00,
    tax: 3.60,
    total: 48.60,
    status: 'paid',
    paymentMethod: 'Card'
  },
  {
    id: 'b2',
    billNumber: 'INV-2024-002',
    date: '2023-10-25',
    time: '20:15',
    outletId: '1',
    table: 'Table 7',
    items: [
      { name: 'Grilled Salmon', quantity: 1, price: 28.00 },
      { name: 'Caesar Salad', quantity: 1, price: 12.00 },
      { name: 'White Wine Glass', quantity: 1, price: 11.00 }
    ],
    subtotal: 51.00,
    tax: 4.08,
    total: 55.08,
    status: 'paid',
    paymentMethod: 'Cash'
  },
  {
    id: 'b3',
    billNumber: 'INV-2024-003',
    date: '2023-10-25',
    time: '20:45',
    outletId: '2',
    table: 'Bar Seat 3',
    items: [
      { name: 'Craft IPA', quantity: 3, price: 8.00 },
      { name: 'Truffle Fries', quantity: 1, price: 9.00 }
    ],
    subtotal: 33.00,
    tax: 2.64,
    total: 35.64,
    status: 'paid',
    paymentMethod: 'Card'
  },
  {
    id: 'b4',
    billNumber: 'INV-2024-004',
    date: '2023-10-25',
    time: '21:10',
    outletId: '2',
    table: 'Table 12',
    items: [
      { name: 'Steak Frites', quantity: 2, price: 32.00 },
      { name: 'Red Wine Bottle', quantity: 1, price: 45.00 },
      { name: 'Chocolate Lava Cake', quantity: 2, price: 10.00 }
    ],
    subtotal: 129.00,
    tax: 10.32,
    total: 139.32,
    status: 'paid',
    paymentMethod: 'Card'
  },
  {
    id: 'b5',
    billNumber: 'INV-2024-005',
    date: '2023-10-25',
    time: '12:30',
    outletId: '3',
    table: 'Table 2',
    items: [
      { name: 'Caesar Salad', quantity: 2, price: 12.00 },
      { name: 'Green Tea', quantity: 2, price: 3.50 }
    ],
    subtotal: 31.00,
    tax: 2.48,
    total: 33.48,
    status: 'paid',
    paymentMethod: 'Card'
  },
  {
    id: 'b6',
    billNumber: 'INV-2024-006',
    date: '2023-10-25',
    time: '21:45',
    outletId: '1',
    table: 'Table 9',
    items: [
      { name: 'Steak Frites', quantity: 4, price: 32.00 },
      { name: 'Red Wine Bottle', quantity: 2, price: 45.00 },
      { name: 'Chocolate Lava Cake', quantity: 4, price: 10.00 }
    ],
    subtotal: 258.00,
    tax: 20.64,
    total: 278.64,
    status: 'paid',
    paymentMethod: 'Card'
  },
  {
    id: 'b7',
    billNumber: 'INV-2024-007',
    date: '2023-10-25',
    time: '18:15',
    outletId: '2',
    table: 'Bar Seat 5',
    items: [
      { name: 'Craft IPA', quantity: 2, price: 8.00 },
      { name: 'Truffle Fries', quantity: 1, price: 9.00 }
    ],
    subtotal: 25.00,
    tax: 2.00,
    total: 27.00,
    status: 'paid',
    paymentMethod: 'Cash'
  },
  {
    id: 'b8',
    billNumber: 'INV-2024-008',
    date: '2023-10-25',
    time: '09:15',
    outletId: '4',
    table: 'Window 2',
    items: [
      { name: 'Latte', quantity: 1, price: 5.50 },
      { name: 'Chocolate Lava Cake', quantity: 1, price: 10.00 }
    ],
    subtotal: 15.50,
    tax: 1.24,
    total: 16.74,
    status: 'paid',
    paymentMethod: 'Card'
  },
  {
    id: 'b9',
    billNumber: 'INV-2024-009',
    date: '2023-10-25',
    time: '19:00',
    outletId: '5',
    table: 'Patio 1',
    items: [
      { name: 'Lobster Roll', quantity: 2, price: 34.00 },
      { name: 'White Wine Glass', quantity: 2, price: 11.00 }
    ],
    subtotal: 90.00,
    tax: 7.20,
    total: 97.20,
    status: 'paid',
    paymentMethod: 'Card'
  }
];

export const MOCK_TEAM: TeamMember[] = [
  { id: 't1', name: 'Jane Restaurateur', email: 'jane.r@restaurant.com', role: 'Owner', status: 'Active' },
  { id: 't2', name: 'Mike Manager', email: 'mike.m@restaurant.com', role: 'Manager', status: 'Active' },
  { id: 't3', name: 'Sarah Accountant', email: 'sarah.acc@firm.com', role: 'Accountant', status: 'Pending' },
];

export const MOCK_FEEDBACK: Feedback[] = [
  { id: 'f1', outletId: '1', customerName: 'Alice Johnson', rating: 5, comment: 'The spicy tuna roll was absolutely amazing! Service was quick.', date: '2023-10-25', source: 'Google' },
  { id: 'f2', outletId: '1', customerName: 'Bob Smith', rating: 3, comment: 'Food was good but the music was way too loud. Hard to have a conversation.', date: '2023-10-24', source: 'Yelp' },
  { id: 'f3', outletId: '2', customerName: 'Charlie Davis', rating: 2, comment: 'Wait time was 45 mins for a table even with reservation. Disappointed.', date: '2023-10-23', source: 'Direct' },
  { id: 'f4', outletId: '2', customerName: 'Diana Prince', rating: 5, comment: 'Best steak in town. The wine selection is superb.', date: '2023-10-22', source: 'Google' },
  { id: 'f5', outletId: '3', customerName: 'Evan Wright', rating: 4, comment: 'Good quick bite before my flight. Prices are a bit high though.', date: '2023-10-21', source: 'Google' },
  { id: 'f6', outletId: '1', customerName: 'Fiona Gallagher', rating: 4, comment: 'Great atmosphere and friendly staff. The risotto was a bit salty though.', date: '2023-10-20', source: 'Yelp' },
  { id: 'f7', outletId: '3', customerName: 'George Miller', rating: 1, comment: 'Food arrived cold and the server was rude. Not coming back.', date: '2023-10-19', source: 'Direct' },
  { id: 'f8', outletId: '4', customerName: 'Hannah Lee', rating: 5, comment: 'Best coffee in Seattle! The view is amazing.', date: '2023-10-26', source: 'Google' },
  { id: 'f9', outletId: '5', customerName: 'Ian Stark', rating: 2, comment: 'Lobster was tough. Not worth the price.', date: '2023-10-25', source: 'Yelp' },
];

export const MOCK_EMPLOYEES: Employee[] = [
  { id: 'e1', outletId: '1', name: 'John Doe', role: 'Head Chef', status: 'On Shift', lastCheckIn: '10:00 AM', attendanceRate: 98, weeklyHours: 42 },
  { id: 'e2', outletId: '1', name: 'Jane Smith', role: 'Server', status: 'Off Shift', lastCheckIn: 'Yesterday 4:00 PM', attendanceRate: 95, weeklyHours: 30 },
  { id: 'e3', outletId: '2', name: 'Robert Johnson', role: 'Manager', status: 'On Shift', lastCheckIn: '09:00 AM', attendanceRate: 100, weeklyHours: 45 },
  { id: 'e4', outletId: '2', name: 'Emily Davis', role: 'Bartender', status: 'On Leave', lastCheckIn: 'Mon 5:00 PM', attendanceRate: 92, weeklyHours: 28 },
  { id: 'e5', outletId: '3', name: 'Michael Wilson', role: 'Line Cook', status: 'On Shift', lastCheckIn: '11:00 AM', attendanceRate: 88, weeklyHours: 35 },
  { id: 'e6', outletId: '1', name: 'Sarah Connor', role: 'Server', status: 'On Shift', lastCheckIn: '10:15 AM', attendanceRate: 96, weeklyHours: 32 },
  { id: 'e7', outletId: '2', name: 'David Chen', role: 'Sous Chef', status: 'Off Shift', lastCheckIn: 'Yesterday 11:00 PM', attendanceRate: 99, weeklyHours: 40 },
  { id: 'e8', outletId: '3', name: 'Maria Rodriguez', role: 'Dishwasher', status: 'On Shift', lastCheckIn: '12:00 PM', attendanceRate: 94, weeklyHours: 25 },
  { id: 'e9', outletId: '4', name: 'Anna Bell', role: 'Barista', status: 'On Shift', lastCheckIn: '07:00 AM', attendanceRate: 97, weeklyHours: 30 },
  { id: 'e10', outletId: '5', name: 'Jack White', role: 'Chef', status: 'Off Shift', lastCheckIn: 'Yesterday 3:00 PM', attendanceRate: 90, weeklyHours: 38 },
  { id: 'e11', outletId: '4', name: 'Tom Hardy', role: 'Manager', status: 'On Shift', lastCheckIn: '08:30 AM', attendanceRate: 99, weeklyHours: 45 },
];

export const INITIAL_INSIGHTS: Insight[] = [
  {
    id: '1',
    type: 'anomaly',
    title: 'Unusual Spend Detected',
    description: 'Food ingredient costs increased 21% at Westside Grill compared to last month average.',
    potentialSaving: 420,
    confidence: 92
  },
  {
    id: '2',
    type: 'revenue',
    title: 'Top Performing Item',
    description: 'The "Spicy Tuna Roll" has the highest margin (72%) across all outlets this week.',
    metric: '72% Margin',
    confidence: 95
  }
];
