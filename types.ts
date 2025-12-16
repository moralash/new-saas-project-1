export enum AppView {
  DASHBOARD = 'DASHBOARD',
  EXPENSES = 'EXPENSES',
  SALES = 'SALES',
  FEEDBACK = 'FEEDBACK', // Added
  EMPLOYEES = 'EMPLOYEES', // Added
  RECEIPTS = 'RECEIPTS',
  REPORTS = 'REPORTS',
  INSIGHTS = 'INSIGHTS',
  OUTLETS = 'OUTLETS',
  SETTINGS = 'SETTINGS',
}

export type Theme = 'light' | 'grey' | 'dark';

export interface Outlet {
  id: string;
  name: string;
  location: string;
  monthlySpend: number;
  monthlySales: number;
  monthlyCustomers: number;
  budget: number;
  status: 'active' | 'warning' | 'critical';
}

export interface Expense {
  id: string;
  date: string;
  outletId: string;
  category: string;
  description: string;
  amount: number;
  receiptUrl?: string;
  vendor: string;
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