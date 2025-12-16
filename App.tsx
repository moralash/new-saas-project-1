import React, { useState, useMemo } from 'react';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Expenses } from './pages/Expenses';
import { Sales } from './pages/Sales';
import { FeedbackPage } from './pages/Feedback';
import { EmployeesPage } from './pages/Employees';
import { AIInsights } from './pages/AIInsights';
import { Settings } from './pages/Settings';
import { AIChatBot } from './components/AIChatBot';
import { AppView, Expense, Outlet, Theme } from './types';
import { MOCK_EXPENSES, OUTLETS } from './constants';
import { FileText, Building2, Download, BarChart2, Upload, Filter, Calendar, ChevronDown, Store, TrendingUp, DollarSign, Users, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';

// --- Sub Components (Refined for Dark/Grey/Light Mode) ---

const ReceiptsPage = ({ expenses, theme, selectedOutletId }: { expenses: Expense[], theme: Theme, selectedOutletId?: string }) => {
  const isDark = theme === 'dark';
  const [timeFilter, setTimeFilter] = useState<'All' | 'Day' | 'Month'>('All');
  const [localOutletFilter, setLocalOutletFilter] = useState<string>('All');
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);

  // Filter Logic:
  // 1. If global selectedOutletId is set, use it.
  // 2. If not, use localOutletFilter.
  const activeOutletId = selectedOutletId || (localOutletFilter !== 'All' ? localOutletFilter : undefined);

  const filteredExpenses = expenses.filter(exp => {
    if (activeOutletId && exp.outletId !== activeOutletId) return false;
    // Time filtering would happen here based on exp.date and timeFilter state
    // For mock data which is sparse, we skip strict time filtering to show data
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : theme === 'grey' ? 'text-[#292524]' : 'text-slate-900'}`}>Digital Receipts</h1>
           <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Manage and upload expense receipts.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
           {/* Local Outlet Filter (only if global not set) */}
           {!selectedOutletId && (
              <div className="relative">
                <select 
                  className={`appearance-none px-4 py-2 pr-8 rounded-xl text-sm font-medium border focus:outline-none cursor-pointer ${
                    isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                  }`}
                  value={localOutletFilter}
                  onChange={(e) => setLocalOutletFilter(e.target.value)}
                >
                  <option value="All">All Outlets</option>
                  {OUTLETS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
                </select>
                <Store size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
              </div>
           )}

           {/* Time Filter */}
           <div className="relative">
              <button 
                onClick={() => setShowTimeDropdown(!showTimeDropdown)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border flex items-center space-x-2 ${
                  isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <Calendar size={16} />
                <span>Filter: {timeFilter}</span>
                <ChevronDown size={14} />
              </button>
              {showTimeDropdown && (
                <div className={`absolute right-0 top-full mt-2 w-32 rounded-xl shadow-xl border overflow-hidden z-20 ${
                  isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                }`}>
                  {['All', 'Day', 'Month'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => { setTimeFilter(opt as any); setShowTimeDropdown(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-opacity-50 transition-colors ${
                        isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
           </div>

           {/* Upload Button */}
           <button className={`flex items-center space-x-2 px-5 py-2 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 ${
              theme === 'grey' ? 'bg-[#57534e] hover:bg-[#44403c]' : 'bg-indigo-600 hover:bg-indigo-700'
           }`}>
              <Upload size={18} />
              <span>Upload Receipt</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {filteredExpenses.map((exp) => (
          <div key={exp.id} className={`p-4 rounded-2xl border hover:shadow-lg transition-all cursor-pointer group hover:-translate-y-1 duration-300 ${
            isDark ? 'bg-slate-800 border-slate-700 hover:bg-slate-750' : theme === 'grey' ? 'bg-[#fafaf9] border-[#e7e5e4] hover:bg-[#f5f5f4]' : 'bg-white border-slate-200'
          }`}>
            <div className={`aspect-[3/4] rounded-xl mb-3 overflow-hidden relative flex items-center justify-center ${
              isDark ? 'bg-slate-900' : theme === 'grey' ? 'bg-[#e7e5e4]' : 'bg-slate-100'
            }`}>
              {exp.receiptUrl ? (
                <img src={exp.receiptUrl} alt="Receipt" className="object-cover w-full h-full opacity-90 group-hover:opacity-100 transition-opacity" />
              ) : (
                <FileText size={32} className={isDark ? 'text-slate-600' : theme === 'grey' ? 'text-[#a8a29e]' : 'text-slate-300'} />
              )}
              <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors" />
            </div>
            <p className={`font-bold ${isDark ? 'text-slate-200' : theme === 'grey' ? 'text-[#44403c]' : 'text-slate-900'}`}>${exp.amount.toFixed(2)}</p>
            <p className={`text-xs truncate ${isDark ? 'text-slate-400' : theme === 'grey' ? 'text-[#78716c]' : 'text-slate-500'}`}>{exp.vendor}</p>
            <p className={`text-xs ${isDark ? 'text-slate-500' : theme === 'grey' ? 'text-[#a8a29e]' : 'text-slate-400'}`}>{exp.date}</p>
          </div>
        ))}
        {filteredExpenses.length === 0 && (
           <div className={`col-span-full py-12 text-center rounded-2xl border border-dashed ${isDark ? 'border-slate-700 text-slate-500' : 'border-slate-300 text-gray-400'}`}>
              No receipts found.
           </div>
        )}
      </div>
    </div>
  );
};

const ReportsPage = ({ theme, expenses, selectedOutletId }: { theme: Theme, expenses: Expense[], selectedOutletId?: string }) => {
  const isDark = theme === 'dark';
  const [timeRange, setTimeRange] = useState<'Last 7 Days' | 'Last 30 Days' | 'Last 6 Months'>('Last 6 Months');
  const [showDropdown, setShowDropdown] = useState(false);

  // Generate dynamic chart data
  const chartData = useMemo(() => {
    // If a specific outlet is selected, scale down the "Total" mock values to simulate a single outlet
    const scale = selectedOutletId ? 0.35 : 1;
    
    if (timeRange === 'Last 7 Days') {
       const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
       return days.map(d => ({
         name: d,
         sales: Math.floor((Math.random() * 3000 + 2000) * scale),
         expenses: Math.floor((Math.random() * 1500 + 1000) * scale)
       }));
    }
    
    if (timeRange === 'Last 30 Days') {
       return Array.from({ length: 10 }).map((_, i) => ({
         name: `Day ${i * 3 + 1}`,
         sales: Math.floor((Math.random() * 5000 + 3000) * scale),
         expenses: Math.floor((Math.random() * 3000 + 1500) * scale)
       }));
    }

    // Last 6 Months
    return [ 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map(m => ({
       name: m,
       sales: Math.floor((Math.random() * 40000 + 50000) * scale),
       expenses: Math.floor((Math.random() * 25000 + 30000) * scale)
    }));

  }, [timeRange, selectedOutletId]);

  const totalSales = chartData.reduce((acc, curr) => acc + curr.sales, 0);
  const totalExpenses = chartData.reduce((acc, curr) => acc + curr.expenses, 0);
  const profit = totalSales - totalExpenses;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : theme === 'grey' ? 'text-[#292524]' : 'text-slate-900'}`}>
             Financial Reports
           </h1>
           <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
             Analysis for {selectedOutletId ? 'Selected Outlet' : 'All Outlets'}
           </p>
        </div>
        <div className="flex items-center space-x-3">
           <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border flex items-center space-x-2 min-w-[160px] justify-between ${
                  isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                 <div className="flex items-center">
                    <Calendar size={16} className="mr-2 opacity-70" />
                    {timeRange}
                 </div>
                 <ChevronDown size={14} />
              </button>
              
              {showDropdown && (
                <div className={`absolute right-0 top-full mt-2 w-48 rounded-xl shadow-xl border overflow-hidden z-20 ${
                  isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                }`}>
                   {(['Last 7 Days', 'Last 30 Days', 'Last 6 Months'] as const).map(range => (
                      <button 
                        key={range}
                        onClick={() => { setTimeRange(range); setShowDropdown(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-opacity-50 transition-colors ${
                          isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {range}
                      </button>
                   ))}
                </div>
              )}
           </div>

           <button className={`flex items-center space-x-2 border px-4 py-2 rounded-xl transition-colors shadow-sm ${
            isDark ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] border-[#e7e5e4] text-[#44403c] hover:bg-[#e7e5e4]' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}>
            <Download size={16} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center space-x-3 mb-2">
               <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><TrendingUp size={20} /></div>
               <span className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Total Sales</span>
            </div>
            <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>${totalSales.toLocaleString()}</div>
         </div>
         <div className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center space-x-3 mb-2">
               <div className="p-2 bg-rose-50 text-rose-600 rounded-lg"><DollarSign size={20} /></div>
               <span className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Total Expenses</span>
            </div>
            <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>${totalExpenses.toLocaleString()}</div>
         </div>
         <div className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center space-x-3 mb-2">
               <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><BarChart2 size={20} /></div>
               <span className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Net Profit</span>
            </div>
            <div className={`text-2xl font-bold ${profit >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>${profit.toLocaleString()}</div>
         </div>
      </div>

      <div className={`p-8 rounded-3xl border shadow-sm h-[500px] flex flex-col ${
        isDark ? 'bg-slate-800 border-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] border-[#e7e5e4]' : 'bg-white border-slate-200'
      }`}>
        <h3 className={`font-bold mb-6 text-lg ${isDark ? 'text-slate-200' : theme === 'grey' ? 'text-[#44403c]' : 'text-slate-800'}`}>
          Sales vs Expenses Analysis
        </h3>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#e5e7eb"} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: isDark ? '#94a3b8' : '#a8a29e', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} tick={{fill: isDark ? '#94a3b8' : '#a8a29e', fontSize: 12}} />
              <RechartsTooltip 
                cursor={{fill: 'transparent'}} 
                contentStyle={{
                  borderRadius: '12px', 
                  border: isDark ? '1px solid #334155' : 'none', 
                  backgroundColor: isDark ? '#1e293b' : '#fff',
                  color: isDark ? '#fff' : '#000',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="sales" name="Sales" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={32} />
              <Bar dataKey="expenses" name="Expenses" fill={isDark ? '#ef4444' : '#f43f5e'} radius={[4, 4, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const OutletsPage = ({ theme }: { theme: Theme }) => {
  const isDark = theme === 'dark';
  return (
   <div className="space-y-6 animate-in fade-in duration-500">
    <div className="flex justify-between items-center">
      <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : theme === 'grey' ? 'text-[#292524]' : 'text-slate-900'}`}>Restaurants & Locations</h1>
      <button className={`px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg transition-all ${
        isDark ? 'bg-indigo-600 text-white hover:bg-indigo-500' : theme === 'grey' ? 'bg-[#57534e] text-white hover:bg-[#44403c] shadow-[#a8a29e]' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200'
      }`}>Add Outlet</button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {OUTLETS.map(outlet => (
        <div key={outlet.id} className={`rounded-3xl border p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full ${
          isDark ? 'bg-slate-800 border-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] border-[#e7e5e4]' : 'bg-white border-slate-200'
        }`}>
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl ${isDark ? 'bg-indigo-500/10 text-indigo-400' : theme === 'grey' ? 'bg-[#e7e5e4] text-[#57534e]' : 'bg-indigo-50 text-indigo-600'}`}>
                <Building2 size={28} />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
                outlet.status === 'active' 
                  ? (isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700')
                  : outlet.status === 'warning' 
                    ? (isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700')
                    : 'bg-red-100 text-red-700'
              }`}>
                {outlet.status}
              </span>
            </div>
            
            <h3 className={`font-bold text-xl mb-1 ${isDark ? 'text-white' : theme === 'grey' ? 'text-[#44403c]' : 'text-slate-900'}`}>{outlet.name}</h3>
            <p className={`text-sm mb-6 flex items-center ${isDark ? 'text-slate-400' : theme === 'grey' ? 'text-[#78716c]' : 'text-slate-500'}`}>
              <span className={`w-1.5 h-1.5 rounded-full mr-2 ${isDark ? 'bg-slate-500' : 'bg-slate-300'}`}></span> {outlet.location}
            </p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-emerald-500/10' : 'bg-emerald-50'}`}>
                <div className={`flex justify-center mb-1 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                   <TrendingUp size={16} />
                </div>
                <p className={`text-[10px] uppercase font-bold mb-0.5 ${isDark ? 'text-emerald-400/70' : 'text-emerald-600/70'}`}>Sales</p>
                <p className={`text-sm font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>${(outlet.monthlySales/1000).toFixed(1)}k</p>
              </div>
              
              <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-rose-500/10' : 'bg-rose-50'}`}>
                 <div className={`flex justify-center mb-1 ${isDark ? 'text-rose-400' : 'text-rose-600'}`}>
                   <DollarSign size={16} />
                </div>
                <p className={`text-[10px] uppercase font-bold mb-0.5 ${isDark ? 'text-rose-400/70' : 'text-rose-600/70'}`}>Exp</p>
                <p className={`text-sm font-bold ${isDark ? 'text-rose-400' : 'text-rose-700'}`}>${(outlet.monthlySpend/1000).toFixed(1)}k</p>
              </div>

              <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-indigo-500/10' : 'bg-indigo-50'}`}>
                 <div className={`flex justify-center mb-1 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>
                   <Users size={16} />
                </div>
                <p className={`text-[10px] uppercase font-bold mb-0.5 ${isDark ? 'text-indigo-400/70' : 'text-indigo-600/70'}`}>Cust</p>
                <p className={`text-sm font-bold ${isDark ? 'text-indigo-400' : 'text-indigo-700'}`}>{outlet.monthlyCustomers}</p>
              </div>
            </div>
          </div>
          
          <div className={`border-t pt-4 ${isDark ? 'border-slate-700' : theme === 'grey' ? 'border-[#e7e5e4]' : 'border-slate-100'}`}>
            <div className="mb-2">
              <div className="flex justify-between text-xs mb-1.5">
                <span className={isDark ? 'text-slate-400' : theme === 'grey' ? 'text-[#78716c]' : 'text-slate-500'}>Budget Utilization</span>
                <span className={`font-bold ${isDark ? 'text-slate-200' : theme === 'grey' ? 'text-[#44403c]' : 'text-slate-800'}`}>
                   {Math.round((outlet.monthlySpend / outlet.budget) * 100)}%
                </span>
              </div>
              <div className={`w-full rounded-full h-1.5 overflow-hidden ${isDark ? 'bg-slate-700' : theme === 'grey' ? 'bg-[#e7e5e4]' : 'bg-slate-100'}`}>
                <div 
                  className={`h-1.5 rounded-full transition-all duration-1000 ${
                    (outlet.monthlySpend / outlet.budget) > 0.9 ? 'bg-red-500' :
                    (outlet.monthlySpend / outlet.budget) > 0.75 ? 'bg-amber-500' :
                    theme === 'grey' ? 'bg-[#57534e]' : 'bg-indigo-600'
                  }`}
                  style={{width: `${Math.min((outlet.monthlySpend / outlet.budget) * 100, 100)}%`}}
                ></div>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-2">
               <div className={`text-xs ${isDark ? 'text-slate-500' : theme === 'grey' ? 'text-[#a8a29e]' : 'text-slate-400'}`}>Total Budget: ${outlet.budget / 1000}k</div>
               <button className={`text-xs font-bold flex items-center hover:underline ${theme === 'grey' ? 'text-[#57534e]' : 'text-indigo-500'}`}>
                 View Details <ArrowUpRight size={12} className="ml-1" />
               </button>
            </div>
          </div>
        </div>
      ))}
    </div>
   </div>
  );
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>(MOCK_EXPENSES);
  const [theme, setTheme] = useState<Theme>('grey'); // Default theme is now Grey

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleAddExpense = (newExpense: Expense) => {
    setExpenses([newExpense, ...expenses]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }
  
  // Global filter logic for expenses
  const filteredExpenses = selectedOutlet 
    ? expenses.filter(e => e.outletId === selectedOutlet.id)
    : expenses;

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard expenses={filteredExpenses} onNavigate={setCurrentView} theme={theme} />;
      case AppView.SALES:
        return <Sales theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.FEEDBACK:
        return <FeedbackPage theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.EMPLOYEES:
        return <EmployeesPage theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.EXPENSES:
        return <Expenses expenses={filteredExpenses} onAddExpense={handleAddExpense} onDeleteExpense={handleDeleteExpense} />;
      case AppView.RECEIPTS:
        return <ReceiptsPage expenses={filteredExpenses} theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.INSIGHTS:
        return <AIInsights expenses={filteredExpenses} />;
      case AppView.REPORTS:
        return <ReportsPage theme={theme} expenses={expenses} selectedOutletId={selectedOutlet?.id} />;
      case AppView.OUTLETS:
        return <OutletsPage theme={theme} />;
      case AppView.SETTINGS:
        return <Settings currentTheme={theme} setTheme={setTheme} onLogout={handleLogout} isDark={theme === 'dark'} />;
      default:
        return <Dashboard expenses={filteredExpenses} onNavigate={setCurrentView} theme={theme} />;
    }
  };

  return (
    <>
      <Layout 
        currentView={currentView} 
        onChangeView={setCurrentView}
        selectedOutlet={selectedOutlet}
        onSelectOutlet={setSelectedOutlet}
        theme={theme}
        onLogout={handleLogout}
      >
        {renderContent()}
      </Layout>
      <AIChatBot expenses={filteredExpenses} outlets={selectedOutlet ? [selectedOutlet] : OUTLETS} theme={theme} />
    </>
  );
}