
import React, { useState, useEffect } from 'react';
import { Theme, Expense } from '../types';
import { Download, Calendar, Filter, FileText, TrendingUp, TrendingDown, DollarSign, PieChart as PieIcon, BarChart3, FileSpreadsheet } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Legend } from 'recharts';
import { MOCK_EXPENSES } from '../constants';
import { exportToCSV, exportToDocs } from '../utils/fileHandler';
import * as api from '../services/api';

interface ReportsProps {
   theme: Theme;
   expenses: Expense[];
   selectedOutletId?: string;
}

export const ReportsPage: React.FC<ReportsProps> = ({ theme, expenses, selectedOutletId }) => {
   const [dateRange, setDateRange] = useState('This Year');
   const [showExportMenu, setShowExportMenu] = useState(false);
   const isDark = theme !== 'light' && theme !== 'grey';

   // Real stats from API
   const [financialStats, setFinancialStats] = useState({
      totalRevenue: 420000,
      totalExpenses: 283000,
      netProfit: 137000,
      profitMargin: 32.6
   });

   // Load financial stats from API
   useEffect(() => {
      const loadStats = async () => {
         try {
            const bills = await api.getBills(selectedOutletId);
            const totalRevenue = bills.reduce((sum: number, b: any) => sum + (b.total || 0), 0);
            const totalExpenses = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
            const netProfit = totalRevenue - totalExpenses;
            const profitMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100) : 0;

            if (totalRevenue > 0 || totalExpenses > 0) {
               setFinancialStats({
                  totalRevenue,
                  totalExpenses,
                  netProfit,
                  profitMargin: Math.round(profitMargin * 10) / 10
               });
            }
         } catch (error) {
            console.error('Failed to load financial stats:', error);
         }
      };
      loadStats();
   }, [expenses, selectedOutletId]);

   // Theme Helpers
   const textClass = theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-[#2c1810]' : 'text-slate-200';
   const subTextClass = theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-[#8b5a2b]' : 'text-slate-400';
   const cardBg = theme === 'grey' ? 'bg-white border-[#d6d3d1]' : theme === 'light' ? 'bg-[#fffcf7] border-[#c2b280]' : 'bg-[#1e293b] border-[#334155]';
   const headerFont = theme === 'grey' ? 'font-sans' : 'font-magical';

   // Mock P&L Data
   const pnlData = [
      { month: 'Jan', revenue: 65000, expenses: 45000, profit: 20000 },
      { month: 'Feb', revenue: 58000, expenses: 42000, profit: 16000 },
      { month: 'Mar', revenue: 72000, expenses: 48000, profit: 24000 },
      { month: 'Apr', revenue: 68000, expenses: 46000, profit: 22000 },
      { month: 'May', revenue: 75000, expenses: 50000, profit: 25000 },
      { month: 'Jun', revenue: 82000, expenses: 52000, profit: 30000 },
   ];

   // Aggregate Category Data from actual expenses
   const categoryAgg = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
   }, {} as Record<string, number>);

   const categoryData = Object.entries(categoryAgg).map(([name, value]) => ({ name, value }));
   const COLORS = ['#06b6d4', '#8b5cf6', '#f43f5e', '#10b981', '#f59e0b', '#64748b'];

   const handleExport = (type: 'csv' | 'pdf') => {
      setShowExportMenu(false);
      if (type === 'csv') exportToCSV(expenses, 'Financial_Report');
      if (type === 'pdf') window.print();
   };

   return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

         {/* Header Actions */}
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
               <h1 className={`text-3xl font-bold ${headerFont} ${textClass}`}>Financial Reports</h1>
               <p className={`${subTextClass} mt-1`}>Executive summary and detailed financial breakdowns.</p>
            </div>
            <div className="flex flex-wrap gap-3">
               <button className={`px-4 py-2 rounded-xl border flex items-center text-sm font-bold transition-all ${isDark ? 'bg-[#1e293b] border-[#334155] text-slate-300' : 'bg-white border-slate-200 text-slate-600'}`}>
                  <Calendar size={16} className="mr-2" />
                  {dateRange}
               </button>

               <div className="relative">
                  <button
                     onClick={() => setShowExportMenu(!showExportMenu)}
                     className={`px-4 py-2 rounded-xl flex items-center text-sm font-bold shadow-lg transition-transform active:scale-95 ${isDark ? 'bg-cyan-600 text-white hover:bg-cyan-500' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                  >
                     <Download size={16} className="mr-2" />
                     Export Report
                  </button>
                  {showExportMenu && (
                     <div className={`absolute right-0 top-full mt-2 w-48 rounded-xl shadow-xl border overflow-hidden z-20 animate-in fade-in zoom-in-95 ${isDark ? 'bg-[#1e293b] border-[#334155]' : 'bg-white border-gray-200'
                        }`}>
                        <button onClick={() => handleExport('csv')} className={`w-full text-left px-4 py-3 text-sm hover:bg-opacity-50 transition-colors flex items-center ${isDark ? 'hover:bg-cyan-900/20 text-slate-200' : 'hover:bg-gray-50 text-gray-700'}`}>
                           <FileSpreadsheet size={16} className="mr-2" /> as CSV
                        </button>
                        <button onClick={() => handleExport('pdf')} className={`w-full text-left px-4 py-3 text-sm hover:bg-opacity-50 transition-colors flex items-center ${isDark ? 'hover:bg-cyan-900/20 text-slate-200' : 'hover:bg-gray-50 text-gray-700'}`}>
                           <FileText size={16} className="mr-2" /> as PDF
                        </button>
                     </div>
                  )}
               </div>
            </div>
         </div>

         {/* Summary Cards */}
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
               { label: 'Total Revenue', val: `$${financialStats.totalRevenue.toLocaleString()}`, change: '+12%', icon: TrendingUp, color: 'text-emerald-500' },
               { label: 'Total Expenses', val: `$${financialStats.totalExpenses.toLocaleString()}`, change: '+5%', icon: TrendingDown, color: 'text-rose-500' },
               { label: 'Net Profit', val: `$${financialStats.netProfit.toLocaleString()}`, change: '+18%', icon: DollarSign, color: 'text-cyan-500' },
               { label: 'Profit Margin', val: `${financialStats.profitMargin}%`, change: '+2.1%', icon: PieIcon, color: 'text-purple-500' },
            ].map((stat, idx) => (
               <div key={idx} className={`p-6 rounded-2xl border ${cardBg}`}>
                  <div className="flex justify-between items-start mb-4">
                     <div>
                        <p className={`text-xs uppercase font-bold tracking-wider opacity-60 ${subTextClass}`}>{stat.label}</p>
                        <h3 className={`text-2xl font-bold mt-1 ${textClass}`}>{stat.val}</h3>
                     </div>
                     <div className={`p-2 rounded-lg bg-opacity-10 ${stat.color.replace('text-', 'bg-')} ${stat.color}`}>
                        <stat.icon size={20} />
                     </div>
                  </div>
                  <div className={`text-xs font-bold ${stat.color}`}>
                     {stat.change} <span className={`opacity-60 ${subTextClass} font-normal`}>vs last period</span>
                  </div>
               </div>
            ))}
         </div>

         {/* Main Charts */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* P&L Chart */}
            <div className={`lg:col-span-2 p-6 rounded-3xl border shadow-sm ${cardBg}`}>
               <h3 className={`text-lg font-bold mb-6 flex items-center ${textClass}`}>
                  <BarChart3 size={20} className="mr-2 opacity-70" /> Profit & Loss Analysis
               </h3>
               <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={pnlData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#334155' : '#e2e8f0'} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: isDark ? '#94a3b8' : '#64748b' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: isDark ? '#94a3b8' : '#64748b' }} />
                        <Tooltip
                           contentStyle={{ borderRadius: '12px', backgroundColor: isDark ? '#0f172a' : '#fff', borderColor: isDark ? '#334155' : '#e2e8f0', color: isDark ? '#fff' : '#000' }}
                           cursor={{ fill: isDark ? '#334155' : '#f1f5f9', opacity: 0.4 }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                        <Bar dataKey="revenue" name="Revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="expenses" name="Expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="profit" name="Net Profit" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Expense Distribution */}
            <div className={`p-6 rounded-3xl border shadow-sm ${cardBg}`}>
               <h3 className={`text-lg font-bold mb-6 flex items-center ${textClass}`}>
                  <PieIcon size={20} className="mr-2 opacity-70" /> Expense Breakdown
               </h3>
               <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                        <Pie
                           data={categoryData}
                           innerRadius={60}
                           outerRadius={80}
                           paddingAngle={5}
                           dataKey="value"
                        >
                           {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                           ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '8px', backgroundColor: isDark ? '#0f172a' : '#fff' }} />
                     </PieChart>
                  </ResponsiveContainer>
               </div>
               <div className="space-y-3 mt-4 overflow-y-auto max-h-40 custom-scrollbar pr-2">
                  {categoryData.map((item, idx) => (
                     <div key={idx} className="flex justify-between items-center text-sm">
                        <div className="flex items-center">
                           <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                           <span className={subTextClass}>{item.name}</span>
                        </div>
                        <span className={`font-bold ${textClass}`}>${item.value.toLocaleString()}</span>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Summary Table */}
         <div className={`rounded-3xl border overflow-hidden ${cardBg}`}>
            <div className={`p-6 border-b ${isDark ? 'border-[#334155]' : 'border-slate-100'}`}>
               <h3 className={`font-bold text-lg ${textClass}`}>Monthly Summary</h3>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'bg-[#1e293b] text-slate-400' : 'bg-slate-50 text-slate-600'}`}>
                     <tr>
                        <th className="px-6 py-4">Month</th>
                        <th className="px-6 py-4">Transactions</th>
                        <th className="px-6 py-4">Gross Revenue</th>
                        <th className="px-6 py-4">COGS</th>
                        <th className="px-6 py-4">OpEx</th>
                        <th className="px-6 py-4">Net Income</th>
                        <th className="px-6 py-4 text-right">Status</th>
                     </tr>
                  </thead>
                  <tbody className={`divide-y text-sm ${isDark ? 'divide-[#334155] text-slate-300' : 'divide-slate-100 text-slate-600'}`}>
                     {pnlData.map((row, i) => (
                        <tr key={i} className={`transition-colors ${isDark ? 'hover:bg-[#334155]/50' : 'hover:bg-slate-50'}`}>
                           <td className="px-6 py-4 font-bold">{row.month} 2023</td>
                           <td className="px-6 py-4">{Math.floor(Math.random() * 500) + 1000}</td>
                           <td className="px-6 py-4 text-emerald-500 font-bold">${row.revenue.toLocaleString()}</td>
                           <td className="px-6 py-4 text-rose-400">${(row.revenue * 0.3).toLocaleString()}</td>
                           <td className="px-6 py-4">${(row.expenses - (row.revenue * 0.3)).toLocaleString()}</td>
                           <td className={`px-6 py-4 font-bold ${row.profit > 0 ? 'text-cyan-500' : 'text-red-500'}`}>${row.profit.toLocaleString()}</td>
                           <td className="px-6 py-4 text-right">
                              <span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold">Closed</span>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>

      </div>
   );
};
