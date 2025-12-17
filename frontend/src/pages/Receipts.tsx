import React, { useState } from 'react';
import { Expense, Theme } from '../types';
import { Calendar, ChevronDown, Feather, FileText, DollarSign, Search, Filter } from 'lucide-react';
import { ExpenseInvoice } from '../components/ExpenseInvoice';

interface ReceiptsProps {
  expenses: Expense[];
  theme: Theme;
  selectedOutletId?: string;
}

export const ReceiptsPage: React.FC<ReceiptsProps> = ({ expenses, theme, selectedOutletId }) => {
  const [timeFilter, setTimeFilter] = useState<'All' | 'Day' | 'Month'>('All');
  const [localOutletFilter, setLocalOutletFilter] = useState<string>('All');
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<Expense | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const isDark = theme !== 'light' && theme !== 'grey';

  // Filter Logic
  const filteredExpenses = expenses.filter(exp => {
    if (selectedOutletId && exp.outletId !== selectedOutletId) return false;
    if (searchTerm && !exp.vendor.toLowerCase().includes(searchTerm.toLowerCase()) && !exp.description.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const totalValue = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  // Theme Classes
  const headerClass = theme === 'grey' ? 'text-[#44403c] font-sans' : theme === 'light' ? 'text-[#2c1810] font-magical' : `font-magical text-cyan-400`;
  const subTextClass = theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-[#8b5a2b]' : 'text-slate-400';
  const cardClass = theme === 'grey' ? 'bg-white border-[#d6d3d1]' : theme === 'light' ? 'bg-[#f8f5e6] border-[#c2b280]' : 'bg-[#1e293b] border-[#334155]';
  const accentColor = theme === 'grey' ? 'text-[#78350f]' : theme === 'light' ? 'text-[#5c4033]' : 'text-cyan-400';

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h1 className={`text-3xl font-bold tracking-tight ${headerClass}`}>Receipt Archives</h1>
           <p className={`text-sm font-medium mt-1 ${subTextClass}`}>
             {filteredExpenses.length} Receipts • Total Value: ${totalValue.toLocaleString()}
           </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
           <div className="relative">
              <button 
                onClick={() => setShowTimeDropdown(!showTimeDropdown)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold border flex items-center space-x-2 transition-all shadow-sm ${
                  isDark ? 'bg-[#1e293b] border-cyan-800 text-cyan-400 hover:border-cyan-500' : theme === 'grey' ? 'bg-white border-[#d6d3d1] text-[#57534e]' : 'bg-[#e8e4d3] border-[#c2b280] text-[#5c4033]'
                }`}
              >
                <Calendar size={16} />
                <span>Filter: {timeFilter}</span>
                <ChevronDown size={14} />
              </button>
              {showTimeDropdown && (
                <div className={`absolute right-0 top-full mt-2 w-32 rounded-xl shadow-xl border overflow-hidden z-20 animate-in fade-in zoom-in-95 duration-200 ${
                  isDark ? 'bg-[#1e293b] border-[#334155]' : theme === 'grey' ? 'bg-white border-[#d6d3d1]' : 'bg-[#f8f5e6] border-[#c2b280]'
                }`}>
                  {['All', 'Day', 'Month'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => { setTimeFilter(opt as any); setShowTimeDropdown(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-opacity-50 transition-colors font-medium ${
                        isDark ? 'text-slate-200 hover:bg-white/5' : theme === 'grey' ? 'text-[#57534e] hover:bg-[#f5f5f4]' : 'text-[#2c1810] hover:bg-[#d4af37]/10'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
           </div>
        </div>
      </div>

      {/* Search & Drag Drop Area */}
      <div className="flex flex-col md:flex-row gap-6">
         {/* Drag & Drop Upload Zone */}
         <div 
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
            className={`relative flex-1 h-32 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-300 overflow-hidden cursor-pointer group ${
               isDragging 
                  ? 'border-cyan-500 bg-cyan-900/20 scale-[1.01]' 
                  : isDark ? 'border-[#334155] bg-[#1e293b]/50 hover:border-cyan-800 hover:bg-[#1e293b]' 
                  : theme === 'grey' ? 'border-[#d6d3d1] bg-[#f5f5f4] hover:border-[#a8a29e] hover:bg-[#e7e5e4]'
                  : 'border-[#c2b280] bg-[#f8f5e6]/50 hover:bg-[#e8e4d3]'
            }`}
         >
            <div className="flex items-center space-x-3">
               <div className={`p-2 rounded-full transition-transform duration-500 group-hover:scale-110 ${
                  isDark ? 'bg-cyan-900/20 text-cyan-400' : theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : 'bg-[#d4af37]/10 text-[#d4af37]'
               }`}>
                  <Feather size={20} />
               </div>
               <div>
                  <h3 className={`font-bold text-sm mb-0.5 ${headerClass}`}>Upload Receipts</h3>
                  <p className={`text-xs ${subTextClass}`}>Drop receipts or click to browse</p>
               </div>
            </div>
         </div>

         {/* Search Box */}
         <div className={`flex-1 h-32 rounded-3xl border p-6 flex flex-col justify-center ${cardClass}`}>
            <label className={`text-xs font-bold uppercase tracking-wider mb-2 opacity-60 ${subTextClass}`}>Search Archives</label>
            <div className="relative">
               <Search size={18} className={`absolute left-3 top-1/2 -translate-y-1/2 opacity-50 ${isDark ? 'text-white' : 'text-black'}`} />
               <input 
                  type="text"
                  placeholder="Search vendor, item..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-transparent focus:outline-none focus:ring-1 transition-all ${
                     isDark ? 'border-[#334155] focus:border-cyan-500 text-white' : 'border-[#d6d3d1] focus:border-[#78350f] text-black'
                  }`}
               />
            </div>
         </div>
      </div>

      {/* Receipts Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredExpenses.map((exp, idx) => (
          <div 
            key={exp.id} 
            onClick={() => setSelectedReceipt(exp)}
            className={`group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-2 border ${cardClass}`}
            style={{ animationDelay: `${idx * 50}ms` }}
          >
             {/* Thumbnail Section */}
             <div className={`aspect-[3/4] relative overflow-hidden flex items-center justify-center ${theme === 'grey' ? 'bg-[#f5f5f4]' : 'bg-[#0f172a]'}`}>
                {exp.receiptUrl ? (
                   <>
                     <img 
                       src={exp.receiptUrl} 
                       alt={exp.description} 
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0" 
                     />
                     <div className={`absolute inset-0 bg-gradient-to-t ${theme === 'grey' ? 'from-[#d6d3d1]/80' : 'from-[#0f172a]'} via-transparent to-transparent opacity-60`} />
                   </>
                ) : (
                   <div className={`flex flex-col items-center justify-center opacity-30 ${theme === 'grey' ? 'text-[#78350f]' : 'text-slate-400'}`}>
                      <FileText size={48} />
                      <span className="text-[10px] font-bold mt-2 uppercase tracking-widest">Digital Invoice</span>
                   </div>
                )}
                
                <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg backdrop-blur-md text-[10px] font-bold border flex items-center shadow-lg ${
                  theme === 'grey' ? 'bg-white/90 text-[#78350f] border-[#d6d3d1]' : 'bg-[#1e293b]/90 text-cyan-400 border-cyan-800'
                }`}>
                   <DollarSign size={8} className="mr-0.5" />
                   {exp.amount.toLocaleString()}
                </div>
             </div>

             {/* Content */}
             <div className={`absolute bottom-0 left-0 right-0 p-5 ${theme === 'grey' ? 'text-[#44403c]' : 'text-slate-200'}`}>
                <div className="flex justify-between items-end mb-1">
                   <p className="text-[10px] uppercase tracking-widest font-bold opacity-70">{exp.date}</p>
                   <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                     theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f] border-[#d6d3d1]' : 'bg-cyan-900/30 text-cyan-400 border-cyan-800'
                   }`}>{exp.items?.length || 1} Items</span>
                </div>
                <h3 className={`font-bold text-sm truncate leading-tight mb-0.5 ${theme === 'grey' ? 'font-sans' : 'font-magical'}`}>{exp.vendor}</h3>
                <p className="text-[10px] opacity-60 truncate font-serif italic">{exp.description}</p>
             </div>
          </div>
        ))}
      </div>

      {/* Realistic Invoice Modal */}
      {selectedReceipt && (
        <ExpenseInvoice expense={selectedReceipt} onClose={() => setSelectedReceipt(null)} />
      )}
    </div>
  );
};