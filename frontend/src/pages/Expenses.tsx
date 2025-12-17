
import React, { useState } from 'react';
import { Search, Filter, Plus, FileText, Trash2, Edit2, X, Upload, Scroll, Coins, TrendingUp, DollarSign, PieChart as PieChartIcon, Loader2, Download, ChevronDown, FileSpreadsheet } from 'lucide-react';
import { Expense, Outlet, Theme } from '../types';
import { OUTLETS, CATEGORIES } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { ExpenseInvoice } from '../components/ExpenseInvoice';
import { analyzeDocument } from '../services/geminiService';
import { parseCSV, exportToCSV, exportToDocs } from '../utils/fileHandler';

interface ExpensesProps {
  expenses: Expense[];
  onAddExpense: (expense: Expense) => void;
  onBulkAddExpenses?: (expenses: Expense[]) => void;
  onDeleteExpense: (id: string) => void;
  theme: Theme;
}

export const Expenses: React.FC<ExpensesProps> = ({ expenses, onAddExpense, onBulkAddExpenses, onDeleteExpense, theme }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingInvoice, setViewingInvoice] = useState<Expense | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  
  // New Expense State
  const [newExpense, setNewExpense] = useState<Partial<Expense>>({
    date: new Date().toISOString().split('T')[0],
    category: CATEGORIES[0],
    outletId: OUTLETS[0].id,
    amount: 0,
    description: '',
    vendor: ''
  });

  const filteredExpenses = expenses.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.vendor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- Analytical Data Preparation ---
  const trendData = expenses.reduce((acc: any[], curr) => {
    const existing = acc.find(d => d.date === curr.date);
    if (existing) {
      existing.amount += curr.amount;
    } else {
      acc.push({ date: curr.date, amount: curr.amount });
    }
    return acc;
  }, []).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const categoryData = CATEGORIES.map(cat => ({
    name: cat,
    value: expenses.filter(e => e.category === cat).reduce((acc, c) => acc + c.amount, 0)
  })).filter(d => d.value > 0);

  const totalSpend = expenses.reduce((acc, c) => acc + c.amount, 0);
  const avgDailySpend = trendData.length ? totalSpend / trendData.length : 0;
  const maxExpense = Math.max(...expenses.map(e => e.amount), 0);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // --- CSV HANDLING ---
    if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        setIsAnalyzing(true);
        try {
            const parsedExpenses = await parseCSV(file);
            const formattedExpenses: Expense[] = parsedExpenses.map(p => ({
                id: Math.random().toString(36).substr(2, 9),
                invoiceNumber: p.invoiceNumber || `IMP-${Math.floor(Math.random()*10000)}`,
                amount: Number(p.amount) || 0,
                tax: 0,
                description: p.description || 'Imported via CSV',
                vendor: p.vendor || 'Unknown',
                date: p.date || new Date().toISOString().split('T')[0],
                category: p.category || 'General',
                outletId: p.outletId || OUTLETS[0].id,
                supplierId: 'sup-csv',
                status: 'Paid',
                paymentMethod: 'Bank Transfer',
                items: []
            }));
            
            if (onBulkAddExpenses) {
                onBulkAddExpenses(formattedExpenses);
                alert(`Successfully imported ${formattedExpenses.length} entries.`);
                setIsModalOpen(false);
            }
        } catch (error) {
            alert("Error parsing CSV. Please ensure the format is correct.");
        } finally {
            setIsAnalyzing(false);
        }
        return;
    }

    // --- PDF/DOC/IMAGE HANDLING (AI) ---
    setIsAnalyzing(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = (reader.result as string).split(',')[1];
      const mimeType = file.type || 'application/pdf'; // fallback default
      try {
        const parsedData = await analyzeDocument(base64String, mimeType);
        if (parsedData) {
          setNewExpense(prev => ({
            ...prev,
            vendor: parsedData.vendor || prev.vendor,
            amount: parsedData.amount || prev.amount,
            date: parsedData.date || prev.date,
            description: parsedData.description || prev.description,
            category: parsedData.category || prev.category
          }));
        }
      } catch (error) {
        console.error("Analysis failed", error);
        alert("Could not analyze document. Please enter details manually.");
      } finally {
        setIsAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newExpense.amount && newExpense.description && newExpense.outletId) {
      onAddExpense({
        id: Math.random().toString(36).substr(2, 9),
        invoiceNumber: `INV-${Math.floor(Math.random()*10000)}`,
        amount: Number(newExpense.amount),
        tax: Number(newExpense.amount) * 0.08, // simple calc
        description: newExpense.description || '',
        vendor: newExpense.vendor || 'Unknown',
        date: newExpense.date || '',
        category: newExpense.category || 'General',
        outletId: newExpense.outletId || '',
        supplierId: 'sup-1', // Mock default
        status: 'Pending',
        paymentMethod: 'Bank Transfer',
        items: [] // No line items for quick add
      } as Expense);
      setIsModalOpen(false);
      // Reset
      setNewExpense({
        date: new Date().toISOString().split('T')[0],
        category: CATEGORIES[0],
        outletId: OUTLETS[0].id,
        amount: 0,
        description: '',
        vendor: ''
      });
    }
  };

  // Export Handlers
  const handleExport = (type: 'csv' | 'docs' | 'pdf') => {
      setExportMenuOpen(false);
      if (type === 'csv') exportToCSV(filteredExpenses, 'expenses_export');
      if (type === 'docs') exportToDocs(filteredExpenses, 'Expenses Report');
      if (type === 'pdf') window.print(); // Simple PDF export via browser print
  };

  const isDark = theme !== 'light' && theme !== 'grey';

  // Theme Helpers
  const getContainerClass = () => {
    if (theme === 'grey') return 'bg-white border border-[#d6d3d1] shadow-sm';
    if (theme === 'light') return 'bg-[#fffcf7] border border-[#c2b280] shadow-[0_0_20px_rgba(0,0,0,0.1)]';
    return 'bg-[#0f172a] border border-[#1e293b] shadow-xl'; // Ocean
  };

  const getInputClass = () => {
    if (theme === 'grey') return 'w-full bg-[#f5f5f4] border border-[#d6d3d1] text-[#44403c] rounded-xl focus:outline-none focus:border-[#78350f] transition-colors placeholder-[#a8a29e]';
    if (theme === 'light') return 'w-full bg-white border border-[#c2b280] text-[#2c1810] rounded-xl focus:outline-none focus:border-[#5c4033] transition-colors placeholder-gray-400';
    return 'w-full bg-[#1e293b] border border-[#334155] text-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors placeholder-slate-500';
  };

  const textClass = theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-[#2c1810]' : 'text-slate-200';
  const subTextClass = theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-[#8b5a2b]' : 'text-slate-400';
  const headerTextClass = theme === 'grey' ? 'text-[#44403c] font-sans' : theme === 'light' ? 'text-[#5c4033] font-magical' : 'text-cyan-400 font-magical';
  const accentColor = theme === 'grey' ? 'text-[#78350f]' : theme === 'light' ? 'text-[#5c4033]' : 'text-cyan-400';
  const chartStroke = theme === 'grey' ? '#78350f' : theme === 'light' ? '#d4af37' : '#06b6d4';
  const chartFill = theme === 'grey' ? '#e7e5e4' : theme === 'light' ? '#fffcf7' : '#0f172a';
  const chartColors = theme === 'grey' 
    ? ['#78350f', '#a8a29e', '#d6d3d1', '#57534e'] 
    : theme === 'light' 
    ? ['#d4af37', '#f43f5e', '#10b981', '#f59e0b'] 
    : ['#06b6d4', '#8b5cf6', '#10b981', '#f43f5e'];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* ... (Header and Charts remain same) ... */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-3xl font-bold ${headerTextClass}`}>Expense Tracker</h1>
          <p className={`${subTextClass} font-serif italic`}>Track every cost and transaction.</p>
        </div>
        <div className="flex gap-2">
            {/* Export Dropdown */}
            <div className="relative">
                <button 
                    onClick={() => setExportMenuOpen(!exportMenuOpen)}
                    className={`px-4 py-3 rounded-xl font-bold transition-all flex items-center border ${
                        theme === 'grey' ? 'border-[#d6d3d1] text-[#57534e] hover:bg-[#e7e5e4]' : 
                        theme === 'light' ? 'border-[#c2b280] text-[#5c4033] hover:bg-[#e8e4d3]' :
                        'border-[#334155] text-cyan-400 hover:bg-cyan-900/10'
                    }`}
                >
                    <Download size={18} className="mr-2" /> Export
                </button>
                {exportMenuOpen && (
                    <div className={`absolute right-0 top-full mt-2 w-48 rounded-xl shadow-xl border overflow-hidden z-20 animate-in fade-in zoom-in-95 ${
                        isDark ? 'bg-[#1e293b] border-[#334155]' : 'bg-white border-gray-200'
                    }`}>
                        <button onClick={() => handleExport('csv')} className={`w-full text-left px-4 py-3 text-sm hover:bg-opacity-50 transition-colors flex items-center ${isDark ? 'hover:bg-cyan-900/20 text-slate-200' : 'hover:bg-gray-50 text-gray-700'}`}>
                            <FileSpreadsheet size={16} className="mr-2" /> as CSV
                        </button>
                        <button onClick={() => handleExport('docs')} className={`w-full text-left px-4 py-3 text-sm hover:bg-opacity-50 transition-colors flex items-center ${isDark ? 'hover:bg-cyan-900/20 text-slate-200' : 'hover:bg-gray-50 text-gray-700'}`}>
                            <FileText size={16} className="mr-2" /> as Word Doc
                        </button>
                        <button onClick={() => handleExport('pdf')} className={`w-full text-left px-4 py-3 text-sm hover:bg-opacity-50 transition-colors flex items-center ${isDark ? 'hover:bg-cyan-900/20 text-slate-200' : 'hover:bg-gray-50 text-gray-700'}`}>
                            <FileText size={16} className="mr-2" /> as PDF
                        </button>
                    </div>
                )}
            </div>

            <button 
            onClick={() => setIsModalOpen(true)}
            className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center ${
                theme === 'grey' ? 'bg-[#78350f] text-white hover:bg-[#92400e] shadow-sm' : 
                theme === 'light' ? 'bg-[#5c4033] text-[#f8f5e6] hover:bg-[#2c1810] font-magical' : 
                'bg-cyan-600 text-white font-magical hover:bg-cyan-500 shadow-lg shadow-cyan-900/20'
            }`}
            >
            <Plus size={18} className="mr-2" />
            Add Expense
            </button>
        </div>
      </div>

      {/* --- Visualization Section --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className={`p-5 rounded-2xl flex flex-col justify-between ${getContainerClass()}`}>
            <div className="flex justify-between items-start">
               <div>
                  <p className={`text-xs uppercase font-bold tracking-wider opacity-60 ${subTextClass}`}>Total Spend</p>
                  <h3 className={`text-2xl font-bold ${textClass}`}>${totalSpend.toLocaleString()}</h3>
               </div>
               <div className={`p-2 rounded-lg ${theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : theme === 'light' ? 'bg-[#fffcf7] border border-[#c2b280] text-[#5c4033]' : 'bg-cyan-900/20 text-cyan-400'}`}>
                  <DollarSign size={20} />
               </div>
            </div>
            <div className="mt-4 h-1 w-full bg-gray-100 rounded overflow-hidden">
               <div className="h-full bg-emerald-500 w-[70%]"></div>
            </div>
         </div>
         <div className={`p-5 rounded-2xl flex flex-col justify-between ${getContainerClass()}`}>
            <div className="flex justify-between items-start">
               <div>
                  <p className={`text-xs uppercase font-bold tracking-wider opacity-60 ${subTextClass}`}>Daily Avg</p>
                  <h3 className={`text-2xl font-bold ${textClass}`}>${avgDailySpend.toFixed(0)}</h3>
               </div>
               <div className={`p-2 rounded-lg ${theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : theme === 'light' ? 'bg-[#fffcf7] border border-[#c2b280] text-[#5c4033]' : 'bg-purple-900/20 text-purple-400'}`}>
                  <TrendingUp size={20} />
               </div>
            </div>
            <div className="mt-4 text-xs font-bold text-emerald-500">+2.4% vs last week</div>
         </div>
         <div className={`p-5 rounded-2xl flex flex-col justify-between ${getContainerClass()}`}>
            <div className="flex justify-between items-start">
               <div>
                  <p className={`text-xs uppercase font-bold tracking-wider opacity-60 ${subTextClass}`}>Largest Entry</p>
                  <h3 className={`text-2xl font-bold ${textClass}`}>${maxExpense.toLocaleString()}</h3>
               </div>
               <div className={`p-2 rounded-lg ${theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : theme === 'light' ? 'bg-[#fffcf7] border border-[#c2b280] text-[#5c4033]' : 'bg-rose-900/20 text-rose-400'}`}>
                  <PieChartIcon size={20} />
               </div>
            </div>
            <div className="mt-4 text-xs italic opacity-60">Food Ingredients</div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className={`p-6 rounded-2xl ${getContainerClass()}`}>
            <h3 className={`font-bold text-lg mb-4 ${textClass}`}>Daily Spending Trend</h3>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                     <defs>
                        <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor={chartStroke} stopOpacity={0.3}/>
                           <stop offset="95%" stopColor={chartStroke} stopOpacity={0}/>
                        </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                     <XAxis dataKey="date" hide />
                     <Tooltip 
                        contentStyle={{ backgroundColor: chartFill, borderRadius: '8px', border: `1px solid ${chartStroke}` }}
                     />
                     <Area type="monotone" dataKey="amount" stroke={chartStroke} fillOpacity={1} fill="url(#colorSpend)" strokeWidth={2} />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className={`p-6 rounded-2xl ${getContainerClass()}`}>
            <h3 className={`font-bold text-lg mb-4 ${textClass}`}>Category Breakdown</h3>
            <div className="flex flex-col md:flex-row items-center h-64">
               <div className="flex-1 w-full h-full">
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
                              <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                           ))}
                        </Pie>
                        <Tooltip />
                     </PieChart>
                  </ResponsiveContainer>
               </div>
               <div className="flex-1 space-y-2 overflow-y-auto max-h-full pl-4 w-full text-xs">
                  {categoryData.map((cat, i) => (
                     <div key={i} className="flex justify-between items-center">
                        <div className="flex items-center">
                           <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: chartColors[i % chartColors.length] }}></div>
                           <span className={subTextClass}>{cat.name}</span>
                        </div>
                        <span className={`font-bold ${textClass}`}>${cat.value.toLocaleString()}</span>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      <div className={`${getContainerClass()} p-4 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between`}>
        <div className="relative w-full sm:w-96">
          <Search size={18} className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${accentColor}`} />
          <input 
            type="text" 
            placeholder="Search items, vendors..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`${getInputClass()} pl-10 pr-4 py-2.5`}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className={`flex-1 sm:flex-none flex items-center justify-center px-4 py-2 border rounded-xl text-sm font-bold transition-colors ${
            theme === 'grey' ? 'border-[#d6d3d1] text-[#57534e] hover:bg-[#f5f5f4]' : 
            theme === 'light' ? 'border-[#c2b280] text-[#5c4033] hover:bg-[#e8e4d3]' :
            'border-[#334155] text-cyan-400 hover:bg-cyan-900/10'
          }`}>
            <Filter size={16} className="mr-2" />
            Filter
          </button>
          <input 
            type="date" 
            className={`${getInputClass()} flex-1 sm:flex-none px-3 py-2 text-sm w-40`}
          />
        </div>
      </div>

      <div className={`${getContainerClass()} rounded-2xl overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`border-b text-xs font-bold uppercase tracking-widest ${
                theme === 'grey' ? 'bg-[#f5f5f4] border-[#d6d3d1] text-[#78716c] font-sans' : 
                theme === 'light' ? 'bg-[#e8e4d3] border-[#c2b280] text-[#5c4033] font-magical' :
                'bg-[#1e293b] border-[#334155] text-cyan-400 font-magical'
              }`}>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Outlet</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Details</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4 text-center">Receipt</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${theme === 'grey' ? 'divide-[#d6d3d1]' : theme === 'light' ? 'divide-[#c2b280]/30' : 'divide-[#334155]'}`}>
              {filteredExpenses.map((expense) => {
                const outlet = OUTLETS.find(o => o.id === expense.outletId);
                return (
                  <tr key={expense.id} className={`transition-colors group ${
                    theme === 'grey' ? 'hover:bg-[#f5f5f4]' : theme === 'light' ? 'hover:bg-[#e8e4d3]/50' : 'hover:bg-[#1e293b]'
                  }`}>
                    <td className={`px-6 py-4 text-sm font-serif ${subTextClass}`}>{expense.date}</td>
                    <td className={`px-6 py-4 text-sm font-medium ${textClass}`}>{outlet?.name || 'Unknown'}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                        theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f] border-[#d6d3d1]' : 
                        theme === 'light' ? 'bg-[#e8e4d3] text-[#5c4033] border-[#c2b280]' :
                        'bg-slate-800 text-cyan-300 border border-cyan-800'
                      }`}>
                        {expense.category}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm ${subTextClass}`}>
                      <div className={`font-bold ${textClass}`}>{expense.vendor}</div>
                      <div className="text-xs opacity-60 italic">{expense.description}</div>
                    </td>
                    <td className={`px-6 py-4 text-sm font-bold ${
                      theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-[#5c4033] font-magical' : 'text-cyan-400 font-magical'
                    }`}>
                      ${expense.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center">
                         <button 
                           onClick={() => setViewingInvoice(expense)}
                           className={`hover:scale-110 transition-transform ${accentColor}`}
                           title="View Digital Invoice"
                         >
                           <Scroll size={18} className="mx-auto" />
                         </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className={`p-1 ${subTextClass} hover:${accentColor} transition-colors`}>
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => onDeleteExpense(expense.id)}
                          className={`p-1 ${subTextClass} hover:text-red-500 transition-colors`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal with AI Scanning */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className={`rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 border ${
            theme === 'grey' ? 'bg-white border-[#d6d3d1]' : theme === 'light' ? 'bg-[#f8f5e6] border-[#c2b280]' : 'bg-[#0f172a] border-cyan-900'
          }`}>
            <div className={`px-6 py-4 border-b flex justify-between items-center ${
              theme === 'grey' ? 'bg-[#f5f5f4] border-[#d6d3d1]' : theme === 'light' ? 'bg-[#e8e4d3] border-[#c2b280]' : 'bg-[#1e293b] border-[#334155]'
            }`}>
              <h3 className={`font-bold text-xl ${headerTextClass}`}>Record Expenditure</h3>
              <button onClick={() => setIsModalOpen(false)} className={`${subTextClass} hover:text-red-500 transition-colors`}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Receipt Upload with AI */}
              <div className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center transition-colors cursor-pointer relative group ${
                theme === 'grey' ? 'border-[#d6d3d1] hover:bg-[#f5f5f4]' : theme === 'light' ? 'border-[#c2b280] hover:bg-[#e8e4d3]' : 'border-[#334155] hover:bg-[#1e293b]'
              }`}>
                <input 
                    type="file" 
                    accept="image/*,.pdf,.csv,.doc,.docx"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                />
                {isAnalyzing ? (
                    <div className="flex flex-col items-center animate-pulse">
                        <Loader2 size={24} className={`mb-2 animate-spin ${accentColor}`} />
                        <p className={`text-xs font-bold ${accentColor}`}>Analyzing Document with AI...</p>
                    </div>
                ) : (
                    <>
                        <Upload size={24} className={`mb-2 group-hover:scale-110 transition-transform ${theme === 'grey' ? 'text-[#a8a29e]' : accentColor}`} />
                        <p className={`text-xs font-serif ${subTextClass} text-center`}>Upload Receipt, PDF, or CSV to Auto-Fill</p>
                    </>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${theme === 'grey' ? 'text-[#78716c]' : accentColor}`}>Outlet</label>
                  <select 
                    className={`${getInputClass()} px-3 py-2.5`}
                    value={newExpense.outletId}
                    onChange={e => setNewExpense({...newExpense, outletId: e.target.value})}
                  >
                    {OUTLETS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${theme === 'grey' ? 'text-[#78716c]' : accentColor}`}>Date</label>
                  <input 
                    type="date" 
                    className={`${getInputClass()} px-3 py-2.5`}
                    value={newExpense.date}
                    onChange={e => setNewExpense({...newExpense, date: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${theme === 'grey' ? 'text-[#78716c]' : accentColor}`}>Vendor</label>
                <input 
                  type="text" 
                  placeholder="e.g. Sysco"
                  className={`${getInputClass()} px-3 py-2.5`}
                  value={newExpense.vendor}
                  onChange={e => setNewExpense({...newExpense, vendor: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${theme === 'grey' ? 'text-[#78716c]' : accentColor}`}>Category</label>
                    <select 
                      className={`${getInputClass()} px-3 py-2.5`}
                      value={newExpense.category}
                      onChange={e => setNewExpense({...newExpense, category: e.target.value})}
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                 </div>
                 <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${theme === 'grey' ? 'text-[#78716c]' : accentColor}`}>Amount</label>
                    <div className="relative">
                       <Coins size={16} className={`absolute left-3 top-3 ${theme === 'grey' ? 'text-[#a8a29e]' : accentColor}`} />
                       <input 
                        type="number" 
                        min="0"
                        step="0.01"
                        className={`${getInputClass()} pl-10 pr-3 py-2.5`}
                        value={newExpense.amount}
                        onChange={e => setNewExpense({...newExpense, amount: Number(e.target.value)})}
                      />
                    </div>
                 </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${theme === 'grey' ? 'text-[#78716c]' : accentColor}`}>Description</label>
                <textarea 
                  rows={2}
                  className={`${getInputClass()} px-3 py-2.5`}
                  placeholder="Details about this expense..."
                  value={newExpense.description}
                  onChange={e => setNewExpense({...newExpense, description: e.target.value})}
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={`px-6 py-2 border rounded-xl text-sm font-bold transition-colors ${
                    theme === 'grey' ? 'border-[#d6d3d1] text-[#78716c] hover:text-[#44403c]' : 
                    theme === 'light' ? 'border-[#c2b280] text-[#8b5a2b] hover:text-[#5c4033]' : 
                    'border-[#334155] text-slate-400 hover:text-white'
                  }`}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className={`px-8 py-2 rounded-xl text-sm font-bold transition-all ${
                    theme === 'grey' ? 'bg-[#78350f] text-white hover:bg-[#92400e]' : 
                    theme === 'light' ? 'bg-[#5c4033] text-[#f8f5e6] hover:bg-[#2c1810]' : 
                    'bg-cyan-600 text-white hover:bg-cyan-500 shadow-lg'
                  }`}
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Invoice Viewer Modal */}
      {viewingInvoice && (
        <ExpenseInvoice expense={viewingInvoice} onClose={() => setViewingInvoice(null)} />
      )}
    </div>
  );
};
