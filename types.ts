
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  ANALYTICS = 'ANALYTICS',
  EXPENSES = 'EXPENSES',
  SALES = 'SALES',
  FEEDBACK = 'FEEDBACK',
  EMPLOYEES = 'EMPLOYEES',
  RECEIPTS = 'RECEIPTS',
  REPORTS = 'REPORTS',
  INSIGHTS = 'INSIGHTS',
  OUTLETS = 'OUTLETS',
  INVENTORY = 'INVENTORY',
  SETTINGS = 'SETTINGS',
}

export type Theme = 'light' | 'grey' | 'dark';

export interface Outlet {
  id: string;
  name: string;
  location: string;
  managerName?: string; // New
  contactPhone?: string; // New
  healthScore?: number; // New 0-100 operational score
  monthlySpend: number;
  monthlySales: number;
  monthlyCustomers: number;
  budget: number;
  status: 'active' | 'warning' | 'critical';
}

export interface ExpenseItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
}

export interface Expense {
  id: string;
  invoiceNumber: string;
  date: string;
  outletId: string;
  category: string;
  description: string;
  amount: number;
  tax: number;
  supplierId: string; // Foreign Key to Supplier
  vendor: string; // Denormalized for display
  items: ExpenseItem[]; // Detailed line items for the receipt
  status: 'Paid' | 'Pending' | 'Overdue';
  paymentMethod: 'Bank Transfer' | 'Credit Card' | 'Cash';
  receiptUrl?: string; // Optional image of physical receipt
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  address: string;
  phone: string;
  email: string;
  reliability: 'High' | 'Medium' | 'Low';
}

export interface BillItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Bill {
  id: string;
  billNumber: string;
  date: string;
  time: string;
  outletId: string;
  table: string;
  items: BillItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'paid' | 'pending' | 'void';
  paymentMethod: 'Card' | 'Cash' | 'Online';
}

export interface Insight {
  id: string;
  type: 'anomaly' | 'saving' | 'forecast' | 'optimization' | 'revenue';
  title: string;
  description: string;
  potentialSaving?: number;
  confidence: number; // 0-100
  metric?: string; 
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number; 
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Manager' | 'Accountant';
  status: 'Active' | 'Pending';
}

export interface Feedback {
  id: string;
  outletId: string;
  customerName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  source: 'Google' | 'Yelp' | 'Direct';
}

export interface Employee {
  id: string;
  outletId: string;
  name: string;
  role: string;
  status: 'On Shift' | 'Off Shift' | 'On Leave';
  lastCheckIn: string;
  attendanceRate: number; // percentage
  weeklyHours: number;
}

export interface InventoryItem {
  id: string;
  outletId: string; // Added field
  name: string;
  unit: string;
  costPerUnit: number;
  stockLevel: number;
  supplierId: string;
  minLevel?: number; // Par level
  category?: string;
}
