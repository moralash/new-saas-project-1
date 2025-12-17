import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Printer, Eye, X, ShoppingBag, Utensils, Beer, Wine, Calendar, ChevronDown, Check, Clock, User, Receipt, Store, TrendingUp, Gem, Coins, ArrowUpRight } from 'lucide-react';
import { Bill, Theme } from '../types';
import { MOCK_BILLS, OUTLETS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid, Legend } from 'recharts';
import * as api from '../services/api';

interface SalesProps {
   theme: Theme;
   selectedOutletId?: string;
}

type TimeRange = 'Today' | 'Yesterday' | 'Last 7 Days' | 'This Month' | 'Last Month';

export const Sales: React.FC<SalesProps> = ({ theme, selectedOutletId }) => {
   const [bills, setBills] = useState<Bill[]>(MOCK_BILLS);
   const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
   const [timeRange, setTimeRange] = useState<TimeRange>('Today');
   const [showRangeDropdown, setShowRangeDropdown] = useState(false);

   // Load bills from API
   useEffect(() => {
      const loadBills = async () => {
         try {
            const data = await api.getBills(selectedOutletId);
            if (data && data.length > 0) {
               const transformed: Bill[] = data.map((b: any) => ({
                  id: b.id,
                  billNumber: b.bill_number,
                  date: b.date,
                  time: b.time,
                  outletId: b.outlet_id,
                  table: b.table_name || 'Table',
                  items: (b.items || []).map((item: any) => ({
                     name: item.name,
                     quantity: item.quantity,
                     price: item.price
                  })),
                  subtotal: b.subtotal || 0,
                  tax: b.tax || 0,
                  total: b.total || 0,
                  status: b.status || 'paid',
                  paymentMethod: b.payment_method || 'Card'
               }));
               setBills(transformed);
            }
         } catch (error) {
            console.error('Failed to load bills from API:', error);
         }
      };
      loadBills();
   }, [selectedOutletId]);

   const isDark = theme !== 'light' && theme !== 'grey';

   // Filter bills based on outlet
   const filteredBills = selectedOutletId
      ? bills.filter(b => b.outletId === selectedOutletId)
      : bills;

   // --- Theme Helpers ---
   const containerClass = theme === 'grey' ? 'bg-white border border-[#d6d3d1] shadow-sm' : isDark ? 'bg-[#0f172a] border border-[#1e293b] shadow-xl shadow-cyan-900/10' : 'bg-[#fffcf7] border border-[#c2b280] shadow-xl';
   const textClass = theme === 'grey' ? 'text-[#44403c]' : isDark ? 'text-slate-100' : 'text-[#2c1810]';
   const headerTextClass = theme === 'grey' ? 'text-[#44403c] font-sans' : isDark ? 'text-cyan-400 font-magical' : 'text-[#d4af37] font-magical';
   const subTextClass = theme === 'grey' ? 'text-[#78716c]' : isDark ? 'text-slate-400' : 'text-[#94a3b8]';
   const tableHeaderClass = theme === 'grey' ? 'bg-[#f5f5f4] text-[#78716c] border-b border-[#d6d3d1]' : isDark ? 'bg-[#1e293b] text-cyan-400 border-b border-[#334155] font-magical uppercase tracking-wider text-xs' : 'bg-[#1a1a2e] text-[#d4af37] border-b border-[#3e3052] font-magical uppercase tracking-wider text-xs';
   const rowClass = theme === 'grey' ? 'hover:bg-[#f5f5f4] border-[#d6d3d1]' : isDark ? 'hover:bg-[#1e293b] border-[#334155] transition-colors' : 'hover:bg-[#1f1b2e] border-[#3e3052] transition-colors';

   // Mock calculations
   const totals = { sales: 12450.50, food: 8450.00, bev: 4000.50, orders: 180 };

   // Generate Mock Data for Charts
   const hourlyData = [
      { time: '12 PM', value: 120 }, { time: '1 PM', value: 350 }, { time: '2 PM', value: 200 },
      { time: '3 PM', value: 150 }, { time: '4 PM', value: 180 }, { time: '5 PM', value: 400 },
      { time: '6 PM', value: 850 }, { time: '7 PM', value: 980 }, { time: '8 PM', value: 1100 },
      { time: '9 PM', value: 750 },
   ];

   const itemPerformance = [
      { name: 'Butterbeer', count: 145, revenue: 1160 },
      { name: 'Pumpkin Pasty', count: 98, revenue: 686 },
      { name: 'Treacle Tart', count: 75, revenue: 600 },
      { name: 'Shepherd\'s Pie', count: 62, revenue: 992 },
      { name: 'Gillywater', count: 120, revenue: 480 },
   ].sort((a, b) => b.revenue - a.revenue);

   const handlePrint = () => {
      window.print();
   };

   // Digital Bill Modal (Thermal Printer Style)
   const DigitalBillModal = ({ bill, onClose }: { bill: Bill, onClose: () => void }) => (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
         <div
            className="bg-[#fffcf5] w-full max-w-sm shadow-[0_0_50px_rgba(255,255,255,0.2)] overflow-hidden relative animate-in slide-in-from-bottom-8 zoom-in-95 duration-300"
            style={{
               clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), 95% 100%, 90% calc(100% - 10px), 85% 100%, 80% calc(100% - 10px), 75% 100%, 70% calc(100% - 10px), 65% 100%, 60% calc(100% - 10px), 55% 100%, 50% calc(100% - 10px), 45% 100%, 40% calc(100% - 10px), 35% 100%, 30% calc(100% - 10px), 25% 100%, 20% calc(100% - 10px), 15% 100%, 10% calc(100% - 10px), 5% 100%, 0 calc(100% - 10px))'
            }}
         >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10 p-2 hover:bg-gray-100 rounded-full transition-colors">
               <X size={20} />
            </button>

            <div className="p-8 pb-12 font-mono text-sm text-gray-800 bg-[#fffcf5]">
               <div className="text-center mb-8 opacity-90">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg border-2 border-double border-gray-400">CQ</div>
                  <h2 className="text-xl font-black uppercase tracking-widest mb-1 font-serif">The Three Broomsticks</h2>
                  <p className="text-xs uppercase tracking-wide">Hogsmeade Village</p>
                  <p className="text-xs mt-1">Owl Post: #934</p>
               </div>

               <div className="border-b-2 border-dashed border-gray-300 mb-6 pb-4 text-xs">
                  <div className="flex justify-between mb-1">
                     <span className="opacity-60">DATE</span>
                     <span className="font-bold">{bill.date}</span>
                  </div>
                  <div className="flex justify-between mb-1">
                     <span className="opacity-60">TIME</span>
                     <span className="font-bold">{bill.time}</span>
                  </div>
                  <div className="flex justify-between mb-1">
                     <span className="opacity-60">ORDER #</span>
                     <span className="font-bold">{bill.billNumber}</span>
                  </div>
               </div>

               <div className="mb-6">
                  <div className="flex justify-between font-bold border-b border-black pb-2 mb-3 text-xs">
                     <span className="w-8">QTY</span>
                     <span className="flex-1">ITEM</span>
                     <span className="w-16 text-right">AMOUNT</span>
                  </div>
                  {bill.items.map((item, idx) => (
                     <div key={idx} className="flex justify-between mb-2">
                        <span className="w-8 font-bold">{item.quantity}</span>
                        <span className="flex-1 uppercase">{item.name}</span>
                        <span className="w-16 text-right font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                     </div>
                  ))}
               </div>

               <div className="border-t-2 border-black border-dashed pt-4 mb-8">
                  <div className="flex justify-between mb-1">
                     <span>SUBTOTAL</span>
                     <span>${bill.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-1">
                     <span>TAX</span>
                     <span>${bill.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-black mt-4 pt-4 border-t border-gray-200">
                     <span>TOTAL</span>
                     <span>${bill.total.toFixed(2)}</span>
                  </div>
               </div>

               <div className="text-center text-[10px] space-y-1.5 opacity-70">
                  <p>*** THANK YOU ***</p>
               </div>
            </div>

            <div className="bg-white p-4 border-t border-gray-100 flex justify-between items-center absolute bottom-0 left-0 right-0">
               <span className="text-xs text-gray-500 font-medium">Digital Receipt</span>
               <button
                  onClick={handlePrint}
                  className="flex items-center space-x-2 bg-black text-white px-5 py-2.5 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg"
               >
                  <Printer size={16} />
                  <span>Print</span>
               </button>
            </div>
         </div>
      </div>
   );

   return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">

         {/* Header */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
               <h1 className={`text-4xl font-bold ${headerTextClass} drop-shadow-[0_2px_10px_rgba(0,0,0,0.1)]`}>
                  Sales History
               </h1>
               <p className={`${subTextClass} font-medium mt-1`}>Track the flow of revenue and transactions.</p>
            </div>

            <div className="flex items-center space-x-3 relative">
               <div className="relative">
                  <button
                     onClick={() => setShowRangeDropdown(!showRangeDropdown)}
                     className={`px-5 py-2.5 rounded-xl flex items-center space-x-2 font-bold border min-w-[180px] justify-between transition-all shadow-[0_0_15px_rgba(0,0,0,0.1)] ${theme === 'grey' ? 'bg-white border-[#d6d3d1] text-[#44403c] hover:bg-[#f5f5f4]' : isDark ? 'bg-[#1e293b] border-cyan-900/30 text-cyan-400 hover:bg-[#1e293b]/80' : 'bg-[#fffcf7] border-[#c2b280] text-[#d4af37]'}`}
                  >
                     <div className="flex items-center">
                        <Calendar size={16} className="mr-2 opacity-80" />
                        <span>{timeRange}</span>
                     </div>
                     <ChevronDown size={14} />
                  </button>

                  {showRangeDropdown && (
                     <div className={`absolute right-0 top-full mt-2 w-48 rounded-xl shadow-2xl border overflow-hidden z-20 animate-in fade-in zoom-in-95 duration-200 ${theme === 'grey' ? 'bg-white border-[#d6d3d1]' : isDark ? 'bg-[#1e293b] border-[#334155]' : 'bg-[#151020] border-[#d4af37]/50'}`}>
                        {(['Today', 'Yesterday', 'Last 7 Days', 'This Month'] as TimeRange[]).map((range) => (
                           <button
                              key={range}
                              onClick={() => { setTimeRange(range); setShowRangeDropdown(false); }}
                              className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors ${theme === 'grey' ? 'text-[#44403c] hover:bg-[#f5f5f4]' : isDark ? 'text-slate-200 hover:bg-[#334155]' : 'text-[#e2d1c3] hover:bg-[#d4af37]/20'}`}
                           >
                              {range}
                           </button>
                        ))}
                     </div>
                  )}
               </div>
            </div>
         </div>

         {/* Overview Cards */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-2xl border flex items-center space-x-4 transition-all hover:scale-[1.02] duration-300 relative overflow-hidden group ${containerClass}`}>
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Utensils size={64} className={theme === 'grey' ? 'text-[#78350f]' : isDark ? 'text-cyan-400' : 'text-[#d4af37]'} />
               </div>
               <div className={`p-4 rounded-xl shadow-sm ${theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : isDark ? 'bg-cyan-900/20 text-cyan-400 border border-cyan-500/20' : 'bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/20'}`}>
                  <Utensils size={28} />
               </div>
               <div>
                  <p className={`text-xs uppercase font-bold tracking-widest mb-1 opacity-70 ${theme === 'grey' ? 'text-[#78350f]' : isDark ? 'text-cyan-400' : 'text-[#d4af37]'}`}>Food Sales</p>
                  <h3 className={`text-3xl font-bold font-magical ${theme === 'grey' ? 'text-[#44403c]' : isDark ? 'text-cyan-50' : headerTextClass}`}>${totals.food.toLocaleString()}</h3>
               </div>
            </div>

            <div className={`p-6 rounded-2xl border flex items-center space-x-4 transition-all hover:scale-[1.02] duration-300 relative overflow-hidden group ${containerClass}`}>
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Wine size={64} className="text-purple-400" />
               </div>
               <div className="p-4 rounded-xl bg-purple-900/20 text-purple-400 border border-purple-500/20 shadow-sm">
                  <Wine size={28} />
               </div>
               <div>
                  <p className={`text-xs uppercase font-bold tracking-widest mb-1 text-purple-400/70`}>Beverages</p>
                  <h3 className={`text-3xl font-bold font-magical ${theme === 'grey' ? 'text-[#44403c]' : 'text-purple-100'}`}>${totals.bev.toLocaleString()}</h3>
               </div>
            </div>

            <div className={`p-6 rounded-2xl border flex items-center space-x-4 transition-all hover:scale-[1.02] duration-300 relative overflow-hidden group ${containerClass}`}>
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <ShoppingBag size={64} className="text-emerald-400" />
               </div>
               <div className="p-4 rounded-xl bg-emerald-900/20 text-emerald-400 border border-emerald-500/20 shadow-sm">
                  <ShoppingBag size={28} />
               </div>
               <div>
                  <p className={`text-xs uppercase font-bold tracking-widest mb-1 text-emerald-400/70`}>Total Orders</p>
                  <h3 className={`text-3xl font-bold font-magical ${theme === 'grey' ? 'text-[#44403c]' : 'text-emerald-100'}`}>{totals.orders}</h3>
               </div>
            </div>
         </div>

         {/* Charts Section */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Revenue Chart */}
            <div className={`p-8 rounded-3xl ${containerClass}`}>
               <h3 className={`font-magical text-xl font-bold mb-6 flex items-center ${headerTextClass}`}>
                  <TrendingUp size={20} className="mr-2" /> Hourly Revenue
               </h3>
               <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={hourlyData}>
                        <defs>
                           <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={theme === 'grey' ? '#78350f' : isDark ? "#06b6d4" : "#d4af37"} stopOpacity={0.3} />
                              <stop offset="95%" stopColor={theme === 'grey' ? '#78350f' : isDark ? "#06b6d4" : "#d4af37"} stopOpacity={0} />
                           </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : theme === 'grey' ? "#e7e5e4" : "#3e3052"} />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: isDark ? '#94a3b8' : theme === 'grey' ? '#78716c' : '#94a3b8', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: isDark ? '#94a3b8' : theme === 'grey' ? '#78716c' : '#94a3b8', fontSize: 12 }} tickFormatter={(val) => `${val}`} />
                        <RechartsTooltip
                           contentStyle={{ backgroundColor: isDark ? '#0f172a' : '#fff', border: isDark ? '1px solid #334155' : '1px solid #d6d3d1', borderRadius: '12px', color: isDark ? '#f1f5f9' : '#000' }}
                        />
                        <Area type="monotone" dataKey="value" stroke={theme === 'grey' ? '#78350f' : isDark ? "#06b6d4" : "#d4af37"} strokeWidth={2} fillOpacity={1} fill="url(#chartGradient)" />
                     </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Top Items */}
            <div className={`p-8 rounded-3xl ${containerClass}`}>
               <h3 className={`font-magical text-xl font-bold mb-6 flex items-center ${headerTextClass}`}>
                  <Gem size={20} className="mr-2" /> Top Menu Items
               </h3>
               <div className="space-y-5">
                  {itemPerformance.map((item, idx) => (
                     <div key={idx} className="group">
                        <div className="flex justify-between text-sm mb-2 font-medium">
                           <span className={`${textClass} group-hover:text-opacity-80 transition-colors`}>{item.name}</span>
                           <span className={theme === 'grey' ? 'text-[#78350f]' : isDark ? 'text-cyan-400' : 'text-[#d4af37]'}>${item.revenue}</span>
                        </div>
                        <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-[#1e293b]' : theme === 'grey' ? 'bg-[#e7e5e4]' : 'bg-[#1a1a2e] border border-[#3e3052]'}`}>
                           <div
                              className={`h-full rounded-full shadow-sm ${theme === 'grey' ? 'bg-[#78350f]' : isDark ? 'bg-gradient-to-r from-cyan-500 to-blue-500' : 'bg-gradient-to-r from-[#d4af37] to-[#f3e5ab]'}`}
                              style={{ width: `${(item.revenue / itemPerformance[0].revenue) * 100}%` }}
                           ></div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Transactions Table */}
         <div className={`rounded-2xl border overflow-hidden ${containerClass}`}>
            <div className={`p-6 border-b flex flex-col sm:flex-row gap-4 items-center justify-between ${theme === 'grey' ? 'bg-[#f5f5f4] border-[#d6d3d1]' : isDark ? 'bg-[#1e293b]/50 border-[#334155]' : 'bg-[#1a1a2e]/50 border-[#3e3052]'}`}>
               <div className="relative w-full sm:w-80">
                  <Search size={16} className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${theme === 'grey' ? 'text-[#78350f]' : isDark ? 'text-cyan-400' : 'text-[#d4af37]'}`} />
                  <input
                     type="text"
                     placeholder="Search transactions, tables..."
                     className={`w-full pl-10 pr-4 py-2.5 rounded-xl border focus:outline-none transition-all ${theme === 'grey' ? 'bg-white border-[#d6d3d1] text-[#44403c] focus:border-[#78350f]' : isDark ? 'bg-[#0f172a] border-[#334155] text-slate-200 focus:border-cyan-500' : 'bg-[#0f0518] border-[#3e3052] text-[#e2d1c3] focus:border-[#d4af37]'}`}
                  />
               </div>
               <button className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl border transition-colors font-bold text-sm ${theme === 'grey' ? 'border-[#d6d3d1] text-[#57534e] hover:bg-[#e7e5e4]' : isDark ? 'border-[#334155] text-cyan-400 hover:bg-cyan-900/10' : 'border-[#3e3052] text-[#d4af37] hover:bg-[#d4af37]/10'}`}>
                  <Filter size={16} />
                  <span>Filter</span>
               </button>
            </div>

            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className={tableHeaderClass}>
                     <tr>
                        <th className="px-6 py-4">Receipt #</th>
                        <th className="px-6 py-4">Outlet</th>
                        <th className="px-6 py-4">Time</th>
                        <th className="px-6 py-4">Table</th>
                        <th className="px-6 py-4">Items</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Action</th>
                     </tr>
                  </thead>
                  <tbody className={`divide-y ${theme === 'grey' ? 'divide-[#d6d3d1]' : isDark ? 'divide-[#334155]' : 'divide-[#3e3052]'}`}>
                     {filteredBills.map((bill, i) => (
                        <tr key={bill.id} className={rowClass} style={{ animationDelay: `${i * 50}ms` }}>
                           <td className={`px-6 py-4 text-sm font-bold ${textClass}`}>
                              <div className="flex items-center">
                                 <div className={`p-1.5 rounded mr-3 ${theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : isDark ? 'bg-[#1e293b] text-cyan-400' : 'bg-[#3e3052]/50 text-[#d4af37]'}`}>
                                    <Receipt size={14} />
                                 </div>
                                 {bill.billNumber}
                              </div>
                           </td>
                           <td className={`px-6 py-4 text-sm ${subTextClass}`}>
                              <div className="flex items-center">
                                 <Store size={14} className="mr-2 opacity-70" />
                                 {OUTLETS.find(o => o.id === bill.outletId)?.name || 'Unknown'}
                              </div>
                           </td>
                           <td className={`px-6 py-4 text-sm ${subTextClass}`}>
                              <div className="flex items-center">
                                 <Clock size={14} className="mr-2 opacity-70" />
                                 {bill.time}
                              </div>
                           </td>
                           <td className={`px-6 py-4 text-sm ${textClass}`}>
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${theme === 'grey' ? 'bg-[#e7e5e4] border border-[#d6d3d1]' : isDark ? 'bg-[#1e293b] border border-[#334155]' : 'bg-[#3e3052]/50 border border-[#3e3052]'}`}>
                                 {bill.table}
                              </span>
                           </td>
                           <td className={`px-6 py-4 text-sm ${subTextClass} max-w-xs truncate italic opacity-80`}>
                              {bill.items.map(i => i.name).join(', ')}
                           </td>
                           <td className={`px-6 py-4 text-sm font-bold ${theme === 'grey' ? 'text-[#78350f]' : isDark ? 'text-cyan-400' : 'text-[#d4af37]'}`}>${bill.total.toFixed(2)}</td>
                           <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${bill.status === 'paid'
                                    ? 'bg-emerald-900/30 text-emerald-400 border-emerald-500/30'
                                    : 'bg-amber-900/30 text-amber-400 border-amber-500/30'
                                 }`}>
                                 {bill.status === 'paid' && <Check size={10} className="mr-1" />}
                                 {bill.status}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <button
                                 onClick={() => setSelectedBill(bill)}
                                 className={`p-2 rounded-lg transition-all ${theme === 'grey' ? 'text-[#78350f] hover:bg-[#e7e5e4]' : isDark ? 'text-cyan-400 hover:bg-cyan-900/20' : 'text-[#d4af37] hover:bg-[#d4af37]/20'}`}
                                 title="View Receipt"
                              >
                                 <Eye size={18} />
                              </button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>

         {/* Digital Bill Modal */}
         {selectedBill && (
            <DigitalBillModal bill={selectedBill} onClose={() => setSelectedBill(null)} />
         )}
      </div>
   );
};