import React, { useState } from 'react';
import { Search, Filter, Printer, Eye, X, ShoppingBag, Utensils, Beer, Wine, Calendar, ChevronDown } from 'lucide-react';
import { Bill, Theme } from '../types';
import { MOCK_BILLS } from '../constants';

interface SalesProps {
  theme: Theme;
  selectedOutletId?: string;
}

type TimeRange = 'Today' | 'Yesterday' | 'Last 7 Days' | 'This Month' | 'Last Month';

export const Sales: React.FC<SalesProps> = ({ theme, selectedOutletId }) => {
  const [bills] = useState<Bill[]>(MOCK_BILLS);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [timeRange, setTimeRange] = useState<TimeRange>('Today');
  const [showRangeDropdown, setShowRangeDropdown] = useState(false);
  
  const isDark = theme === 'dark';

  // Filter bills based on outlet
  const filteredBills = selectedOutletId 
    ? bills.filter(b => b.outletId === selectedOutletId)
    : bills;

  // --- Theme Helpers ---
  const containerClass = isDark ? 'bg-slate-800 border-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] border-[#e7e5e4]' : 'bg-white border-slate-200';
  const textClass = isDark ? 'text-white' : theme === 'grey' ? 'text-[#292524]' : 'text-slate-900';
  const subTextClass = isDark ? 'text-slate-400' : theme === 'grey' ? 'text-[#78716c]' : 'text-slate-500';
  const tableHeaderClass = isDark ? 'bg-slate-900/50 text-slate-400' : theme === 'grey' ? 'bg-[#f5f5f4] text-[#78716c]' : 'bg-slate-50 text-slate-500';
  const rowClass = isDark ? 'hover:bg-slate-700 border-slate-700' : theme === 'grey' ? 'hover:bg-[#f5f5f4] border-[#e7e5e4]' : 'hover:bg-slate-50 border-slate-100';

  // Mock calculations based on time range
  const getMockTotals = (range: TimeRange) => {
    // Adjust mock totals slightly if filtered by outlet to show interactivity
    const multiplier = selectedOutletId ? 0.4 : 1; 
    switch (range) {
      case 'Today': return { sales: 1245.50 * multiplier, food: 845.00 * multiplier, bev: 400.50 * multiplier, orders: Math.floor(18 * multiplier) };
      case 'Yesterday': return { sales: 1450.20 * multiplier, food: 980.00 * multiplier, bev: 470.20 * multiplier, orders: Math.floor(22 * multiplier) };
      case 'Last 7 Days': return { sales: 9850.00 * multiplier, food: 6200.00 * multiplier, bev: 3650.00 * multiplier, orders: Math.floor(145 * multiplier) };
      case 'This Month': return { sales: 42100.50 * multiplier, food: 28000.00 * multiplier, bev: 14100.50 * multiplier, orders: Math.floor(620 * multiplier) };
      case 'Last Month': return { sales: 38500.00 * multiplier, food: 25000.00 * multiplier, bev: 13500.00 * multiplier, orders: Math.floor(580 * multiplier) };
      default: return { sales: 0, food: 0, bev: 0, orders: 0 };
    }
  };

  const totals = getMockTotals(timeRange);

  const handlePrint = () => {
    window.print();
  };

  const DigitalBillModal = ({ bill, onClose }: { bill: Bill, onClose: () => void }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm print:bg-white print:p-0 print:absolute print:inset-0">
      <div className="bg-white/95 backdrop-blur-xl border border-white/20 w-full max-w-sm shadow-2xl overflow-hidden relative print:shadow-none print:w-full print:max-w-none rounded-xl animate-in fade-in zoom-in-95">
        {/* Close Button (Hidden in Print) */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 print:hidden z-10">
          <X size={24} />
        </button>

        {/* Bill Content - Mimics Thermal Printer */}
        <div className="p-8 font-mono text-sm text-gray-800">
           <div className="text-center mb-6">
             <h2 className="text-xl font-bold uppercase tracking-wider mb-2">CostIQ Bistro</h2>
             <p className="text-xs">123 Culinary Avenue</p>
             <p className="text-xs">New York, NY 10012</p>
             <p className="text-xs">Tel: (212) 555-0199</p>
           </div>

           <div className="border-b-2 border-dashed border-gray-300 mb-4 pb-4">
             <div className="flex justify-between mb-1">
                <span>Date: {bill.date}</span>
                <span>Time: {bill.time}</span>
             </div>
             <div className="flex justify-between mb-1">
                <span>Bill #: {bill.billNumber}</span>
                <span>Table: {bill.table}</span>
             </div>
             <div className="flex justify-between">
                <span>Server: Mike</span>
                <span>Pay: {bill.paymentMethod}</span>
             </div>
           </div>

           <div className="mb-4">
              <div className="flex justify-between font-bold border-b border-gray-300 pb-2 mb-2">
                 <span className="w-8">Qty</span>
                 <span className="flex-1">Item</span>
                 <span className="w-16 text-right">Price</span>
              </div>
              {bill.items.map((item, idx) => (
                <div key={idx} className="flex justify-between mb-1">
                  <span className="w-8">{item.quantity}</span>
                  <span className="flex-1 truncate">{item.name}</span>
                  <span className="w-16 text-right">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
           </div>

           <div className="border-t-2 border-dashed border-gray-300 pt-4 mb-6">
              <div className="flex justify-between mb-1">
                 <span>Subtotal</span>
                 <span>${bill.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-1">
                 <span>Tax (8%)</span>
                 <span>${bill.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold mt-2">
                 <span>TOTAL</span>
                 <span>${bill.total.toFixed(2)}</span>
              </div>
           </div>

           <div className="text-center text-xs space-y-2">
              <p>*** THANK YOU FOR DINING WITH US ***</p>
              <p>Please retain for your records</p>
              <p>Powered by CostIQ</p>
           </div>
        </div>

        {/* Action Bar (Hidden in Print) */}
        <div className="bg-gray-50/80 p-4 border-t border-gray-100 flex justify-between items-center print:hidden">
           <span className="text-xs text-gray-500">Ready to print</span>
           <button 
             onClick={handlePrint}
             className="flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-800 transition-colors"
           >
             <Printer size={16} />
             <span>Print Bill</span>
           </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${textClass}`}>Sales History</h1>
          <p className={`${subTextClass}`}>View transactions and print digital bills.</p>
        </div>
        
        <div className="flex items-center space-x-3 relative">
            <span className={`text-sm font-medium ${subTextClass}`}>View:</span>
            <div className="relative">
                <button 
                  onClick={() => setShowRangeDropdown(!showRangeDropdown)}
                  className={`px-4 py-2 rounded-xl flex items-center space-x-2 font-medium border min-w-[160px] justify-between transition-colors ${
                      isDark 
                        ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700' 
                        : theme === 'grey' 
                           ? 'bg-[#fafaf9] text-[#44403c] border-[#e7e5e4] hover:bg-[#e7e5e4]' 
                           : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2 opacity-70" />
                    <span>{timeRange}</span>
                  </div>
                  <ChevronDown size={14} />
                </button>
                
                {showRangeDropdown && (
                  <div className={`absolute right-0 top-full mt-2 w-48 rounded-xl shadow-xl border overflow-hidden z-20 animate-in fade-in zoom-in-95 duration-200 ${
                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                  }`}>
                    {(['Today', 'Yesterday', 'Last 7 Days', 'This Month', 'Last Month'] as TimeRange[]).map((range) => (
                      <button
                        key={range}
                        onClick={() => {
                          setTimeRange(range);
                          setShowRangeDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-opacity-50 transition-colors ${
                          timeRange === range 
                            ? (isDark ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-50 text-indigo-600 font-semibold')
                            : (isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-50')
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                )}
            </div>

            <div className={`px-4 py-2 rounded-xl flex items-center space-x-2 font-medium border ${isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] text-[#44403c] border-[#e7e5e4]' : 'bg-white text-slate-600 border-slate-200'}`}>
              <span>Total:</span>
              <span className={`font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>${totals.sales.toLocaleString()}</span>
            </div>
        </div>
      </div>

      {/* Top Selling Categories Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className={`p-6 rounded-2xl border flex items-center space-x-4 ${containerClass}`}>
            <div className={`p-3 rounded-xl ${isDark ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-50 text-orange-600'}`}>
               <Utensils size={24} />
            </div>
            <div>
               <p className={`text-sm ${subTextClass}`}>Food Sales ({timeRange})</p>
               <h3 className={`text-xl font-bold ${textClass}`}>${totals.food.toLocaleString()}</h3>
            </div>
         </div>
         <div className={`p-6 rounded-2xl border flex items-center space-x-4 ${containerClass}`}>
            <div className={`p-3 rounded-xl ${isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
               <Wine size={24} />
            </div>
            <div>
               <p className={`text-sm ${subTextClass}`}>Beverage Sales ({timeRange})</p>
               <h3 className={`text-xl font-bold ${textClass}`}>${totals.bev.toLocaleString()}</h3>
            </div>
         </div>
         <div className={`p-6 rounded-2xl border flex items-center space-x-4 ${containerClass}`}>
            <div className={`p-3 rounded-xl ${isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
               <ShoppingBag size={24} />
            </div>
            <div>
               <p className={`text-sm ${subTextClass}`}>Total Orders ({timeRange})</p>
               <h3 className={`text-xl font-bold ${textClass}`}>{totals.orders}</h3>
            </div>
         </div>
      </div>

      {/* Transactions Table */}
      <div className={`rounded-2xl border overflow-hidden shadow-sm ${containerClass}`}>
        <div className={`p-4 border-b flex flex-col sm:flex-row gap-4 items-center justify-between ${isDark ? 'border-slate-700' : theme === 'grey' ? 'border-[#e7e5e4]' : 'border-slate-100'}`}>
            <div className={`relative w-full sm:w-80 ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search bill # or table..."
                className={`w-full pl-9 pr-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark ? 'bg-slate-900 border-slate-700 text-white' : theme === 'grey' ? 'bg-white border-[#d6d3d1] text-[#292524]' : 'bg-white border-slate-200 text-slate-800'
                }`}
              />
            </div>
            <button className={`flex items-center space-x-2 px-4 py-2 rounded-lg border text-sm font-medium ${
               isDark ? 'border-slate-700 hover:bg-slate-700 text-slate-300' : theme === 'grey' ? 'border-[#d6d3d1] hover:bg-[#e7e5e4] text-[#44403c]' : 'border-slate-200 hover:bg-slate-50 text-slate-600'
            }`}>
               <Filter size={16} />
               <span>Filter</span>
            </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
             <thead className={`text-xs uppercase font-semibold tracking-wider ${tableHeaderClass}`}>
                <tr>
                   <th className="px-6 py-4">Bill #</th>
                   <th className="px-6 py-4">Time</th>
                   <th className="px-6 py-4">Table</th>
                   <th className="px-6 py-4">Items Summary</th>
                   <th className="px-6 py-4">Total</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {filteredBills.map(bill => (
                   <tr key={bill.id} className={`transition-colors ${rowClass}`}>
                      <td className={`px-6 py-4 text-sm font-medium ${textClass}`}>{bill.billNumber}</td>
                      <td className={`px-6 py-4 text-sm ${subTextClass}`}>{bill.time}</td>
                      <td className={`px-6 py-4 text-sm ${textClass}`}>{bill.table}</td>
                      <td className={`px-6 py-4 text-sm ${subTextClass} max-w-xs truncate`}>
                         {bill.items.map(i => i.name).join(', ')}
                      </td>
                      <td className={`px-6 py-4 text-sm font-bold ${textClass}`}>${bill.total.toFixed(2)}</td>
                      <td className="px-6 py-4">
                         <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                            bill.status === 'paid' 
                              ? (isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700')
                              : (isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700')
                         }`}>
                           {bill.status}
                         </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <button 
                           onClick={() => setSelectedBill(bill)}
                           className={`p-2 rounded-lg transition-colors ${
                              isDark ? 'text-indigo-400 hover:bg-indigo-500/10' : theme === 'grey' ? 'text-[#57534e] hover:bg-[#e7e5e4]' : 'text-indigo-600 hover:bg-indigo-50'
                           }`}
                           title="View Digital Bill"
                         >
                            <Printer size={18} />
                         </button>
                      </td>
                   </tr>
                ))}
                {filteredBills.length === 0 && (
                  <tr>
                    <td colSpan={7} className={`px-6 py-12 text-center text-sm ${subTextClass}`}>
                       No sales records found for this outlet.
                    </td>
                  </tr>
                )}
             </tbody>
          </table>
        </div>
      </div>

      {/* Digital Bill Modal - Glass Design */}
      {selectedBill && (
         <DigitalBillModal bill={selectedBill} onClose={() => setSelectedBill(null)} />
      )}
    </div>
  );
};