import { Outlet, Expense, Insight, Bill, TeamMember, Feedback, Employee } from './types';

export const OUTLETS: Outlet[] = [
  { id: '1', name: 'Downtown Bistro', location: '123 Main St', monthlySpend: 45200, monthlySales: 68000, monthlyCustomers: 1250, budget: 50000, status: 'active' },
  { id: '2', name: 'Westside Grill', location: '456 West Ave', monthlySpend: 58100, monthlySales: 62000, monthlyCustomers: 980, budget: 55000, status: 'warning' },
  { id: '3', name: 'Airport Express', location: 'Terminal 2', monthlySpend: 32400, monthlySales: 51000, monthlyCustomers: 2100, budget: 40000, status: 'active' },
];

export const CATEGORIES = ['Food Ingredients', 'Beverages', 'Labor', 'Rent', 'Utilities', 'Maintenance', 'Marketing'];

export const MOCK_EXPENSES: Expense[] = [
  { 
    id: '101', 
    date: '2023-10-25', 
    outletId: '1', 
    category: 'Food Ingredients', 
    description: 'Fresh Produce Weekly', 
    amount: 1250.50, 
    vendor: 'Sysco', 
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600' // Real Receipt Image
  },
  { 
    id: '102', 
    date: '2023-10-24', 
    outletId: '2', 
    category: 'Labor', 
    description: 'Staff Overtime Payment', 
    amount: 450.00, 
    vendor: 'Internal', 
    receiptUrl: '' 
  },
  { 
    id: '103', 
    date: '2023-10-24', 
    outletId: '2', 
    category: 'Beverages', 
    description: 'Restock Craft Beer', 
    amount: 890.20, 
    vendor: 'City Dist.', 
    receiptUrl: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=600' // Real Receipt Image
  },
  { 
    id: '104', 
    date: '2023-10-23', 
    outletId: '1', 
    category: 'Maintenance', 
    description: 'HVAC Repair', 
    amount: 650.00, 
    vendor: 'CoolAir Inc.', 
    receiptUrl: 'https://images.unsplash.com/photo-1628133287823-14936f45281d?auto=format&fit=crop&q=80&w=600' // Real Receipt Image
  },
  { 
    id: '105', 
    date: '2023-10-22', 
    outletId: '3', 
    category: 'Food Ingredients', 
    description: 'Meat & Poultry', 
    amount: 2100.00, 
    vendor: 'Sysco', 
    receiptUrl: 'https://images.unsplash.com/photo-1634733988685-a91a649ee418?auto=format&fit=crop&q=80&w=600' // Real Receipt Image
  },
  { 
    id: '106', 
    date: '2023-10-21', 
    outletId: '1', 
    category: 'Marketing', 
    description: 'Facebook Ads Oct', 
    amount: 300.00, 
    vendor: 'Meta', 
    receiptUrl: '' 
  },
  { 
    id: '107', 
    date: '2023-10-20', 
    outletId: '2', 
    category: 'Utilities', 
    description: 'Electric Bill', 
    amount: 1100.45, 
    vendor: 'City Power', 
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600' // Real Receipt Image
  },
];

export const MOCK_BILLS: Bill[] = [
  {
    id: 'b1',
    billNumber: 'INV-2024-001',
    date: '2023-10-25',
    time: '19:30',
    outletId: '1',
    table: 'Table 4',
    items: [
      { name: 'Spicy Tuna Roll', quantity: 2, price: 14.00 },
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
];

export const MOCK_EMPLOYEES: Employee[] = [
  { id: 'e1', outletId: '1', name: 'John Doe', role: 'Head Chef', status: 'On Shift', lastCheckIn: '10:00 AM', attendanceRate: 98, weeklyHours: 42 },
  { id: 'e2', outletId: '1', name: 'Jane Smith', role: 'Server', status: 'Off Shift', lastCheckIn: 'Yesterday 4:00 PM', attendanceRate: 95, weeklyHours: 30 },
  { id: 'e3', outletId: '2', name: 'Robert Johnson', role: 'Manager', status: 'On Shift', lastCheckIn: '09:00 AM', attendanceRate: 100, weeklyHours: 45 },
  { id: 'e4', outletId: '2', name: 'Emily Davis', role: 'Bartender', status: 'On Leave', lastCheckIn: 'Mon 5:00 PM', attendanceRate: 92, weeklyHours: 28 },
  { id: 'e5', outletId: '3', name: 'Michael Wilson', role: 'Line Cook', status: 'On Shift', lastCheckIn: '11:00 AM', attendanceRate: 88, weeklyHours: 35 },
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