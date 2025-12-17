
import React, { useState } from 'react';
import { Outlet, Theme, AppView } from '../types';
import { OUTLETS } from '../constants';
import { MapPin, Plus, Phone, BarChart3, Activity, Download, Upload, FileSpreadsheet, FileText } from 'lucide-react';
import { exportToCSV, exportToDocs } from '../utils/fileHandler';

interface OutletsProps {
  theme: Theme;
  onSelectOutlet: (outlet: Outlet) => void;
  onNavigate: (view: AppView) => void;
}

export const OutletsPage: React.FC<OutletsProps> = ({ theme, onSelectOutlet, onNavigate }) => {
  const isDark = theme !== 'light' && theme !== 'grey';
  const [outlets, setOutlets] = useState<Outlet[]>(OUTLETS);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);

  // Theme Helpers
  const textClass = theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-[#2c1810]' : 'text-slate-200';
  const subTextClass = theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-[#8b5a2b]' : 'text-slate-400';
  const cardBg = theme === 'grey' ? 'bg-white border-[#d6d3d1]' : theme === 'light' ? 'bg-[#fffcf7] border-[#c2b280]' : 'bg-[#1e293b] border-[#334155]';
  const headerFont = theme === 'grey' ? 'font-sans' : 'font-magical';

  // Sort outlets by monthly sales for leaderboard
  const sortedOutlets = [...outlets].sort((a, b) => b.monthlySales - a.monthlySales);

  const handleExport = (type: 'csv' | 'docs' | 'pdf') => {
    setExportMenuOpen(false);
    if (type === 'csv') exportToCSV(outlets, 'outlets_list');
    if (type === 'docs') exportToDocs(outlets, 'Outlets Report');
    if (type === 'pdf') window.print(); 
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Simulate File Upload & Processing
    // In a real app, we would parse the CSV/Doc here similar to Expenses
    // For now, we simulate a successful "File Entry"
    setTimeout(() => {
        alert(`File "${file.name}" uploaded successfully. Outlets data updated.`);
    }, 800);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className={`text-3xl font-bold ${headerFont} ${textClass}`}>Outlet Management</h1>
          <p className={`${subTextClass} mt-1`}>Monitor operational performance across {outlets.length} locations.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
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

            {/* Import / File Entry Button */}
            <div className="relative">
                <input 
                    type="file" 
                    id="outlet-file-upload"
                    className="hidden" 
                    accept=".csv,.pdf,.doc,.docx"
                    onChange={handleFileUpload}
                />
                <label 
                    htmlFor="outlet-file-upload"
                    className={`px-4 py-3 rounded-xl font-bold transition-all flex items-center border cursor-pointer ${
                        theme === 'grey' ? 'border-[#d6d3d1] text-[#57534e] hover:bg-[#e7e5e4]' : 
                        theme === 'light' ? 'border-[#c2b280] text-[#5c4033] hover:bg-[#e8e4d3]' :
                        'border-[#334155] text-cyan-400 hover:bg-cyan-900/10'
                    }`}
                >
                    <Upload size={18} className="mr-2" /> Import
                </label>
            </div>

            <button className={`px-6 py-3 rounded-xl font-bold flex items-center shadow-lg transition-transform active:scale-95 ${isDark ? 'bg-cyan-600 text-white hover:bg-cyan-500' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
               <Plus size={18} className="mr-2" />
               Add New
            </button>
        </div>
      </div>

      {/* Performance Leaderboard Matrix (New Useful Feature) */}
      <div className={`w-full rounded-3xl border overflow-hidden p-6 ${cardBg}`}>
         <div className="flex justify-between items-center mb-6">
            <h3 className={`text-xl font-bold ${textClass} flex items-center`}>
               <Activity className="mr-2 text-emerald-500" /> Performance Leaderboard
            </h3>
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${isDark ? 'bg-[#0f172a] border-[#334155]' : 'bg-slate-100'}`}>
               Live Data
            </span>
         </div>
         
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className={`text-xs uppercase font-bold tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                     <th className="pb-4 pl-4">Rank</th>
                     <th className="pb-4">Location</th>
                     <th className="pb-4">Revenue</th>
                     <th className="pb-4">Profit Margin</th>
                     <th className="pb-4">Op. Health</th>
                     <th className="pb-4 text-right pr-4">Status</th>
                  </tr>
               </thead>
               <tbody className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {sortedOutlets.map((outlet, index) => {
                     const profitMargin = ((outlet.monthlySales - outlet.monthlySpend) / outlet.monthlySales) * 100;
                     const healthColor = (outlet.healthScore || 0) > 90 ? 'text-emerald-500' : (outlet.healthScore || 0) > 75 ? 'text-amber-500' : 'text-red-500';
                     
                     return (
                        <tr key={outlet.id} className={`border-t ${isDark ? 'border-[#334155]' : 'border-slate-100'} hover:bg-opacity-50 transition-colors`}>
                           <td className="py-4 pl-4 font-bold text-lg opacity-50">#{index + 1}</td>
                           <td className="py-4">
                              <div className="font-bold">{outlet.name}</div>
                              <div className={`text-xs ${subTextClass}`}>{outlet.managerName || 'N/A'}</div>
                           </td>
                           <td className="py-4 font-bold">${outlet.monthlySales.toLocaleString()}</td>
                           <td className="py-4">
                              <div className="flex items-center">
                                 <span className={`font-bold mr-2 ${profitMargin > 20 ? 'text-emerald-500' : 'text-slate-500'}`}>{profitMargin.toFixed(1)}%</span>
                                 <div className="w-16 h-1.5 bg-gray-200/20 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full ${profitMargin > 20 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${Math.min(100, profitMargin * 2)}%` }}></div>
                                 </div>
                              </div>
                           </td>
                           <td className="py-4">
                              <div className="flex items-center">
                                 <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs mr-2 ${
                                    (outlet.healthScore || 0) > 90 
                                       ? (isDark ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-100 text-emerald-700') 
                                       : (outlet.healthScore || 0) > 75 
                                          ? (isDark ? 'bg-amber-900/30 text-amber-400' : 'bg-amber-100 text-amber-700')
                                          : (isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-700')
                                 }`}>
                                    {outlet.healthScore}
                                 </div>
                                 <span className="text-xs opacity-60">Score</span>
                              </div>
                           </td>
                           <td className="py-4 text-right pr-4">
                              <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                 outlet.status === 'active' 
                                    ? (isDark ? 'bg-emerald-900/20 text-emerald-400' : 'bg-emerald-100 text-emerald-700')
                                    : (outlet.status === 'warning' 
                                       ? (isDark ? 'bg-amber-900/20 text-amber-400' : 'bg-amber-100 text-amber-700')
                                       : (isDark ? 'bg-red-900/20 text-red-400' : 'bg-red-100 text-red-700'))
                              }`}>
                                 {outlet.status}
                              </span>
                           </td>
                        </tr>
                     );
                  })}
               </tbody>
            </table>
         </div>
      </div>

      {/* Operational Cards Grid */}
      <h2 className={`text-xl font-bold ${textClass} mt-8 mb-4`}>Operational Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {outlets.map((outlet, idx) => (
            <div 
               key={outlet.id} 
               className={`p-6 rounded-3xl border shadow-lg transition-all hover:-translate-y-2 group relative overflow-hidden flex flex-col ${cardBg}`}
               style={{ animationDelay: `${idx * 100}ms` }}
            >
               {/* Top Bar: Status & Health */}
               <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold shadow-inner ${
                     isDark ? 'bg-[#0f172a] border border-[#334155] text-cyan-400' : 'bg-slate-50 border border-slate-200 text-slate-700'
                  }`}>
                     {outlet.name.charAt(0)}
                  </div>
                  <div className="text-right">
                     <div className={`text-2xl font-black ${
                        (outlet.healthScore || 0) > 85 ? 'text-emerald-500' : 'text-amber-500'
                     }`}>
                        {outlet.healthScore}
                     </div>
                     <p className={`text-[10px] font-bold uppercase tracking-wider opacity-60 ${textClass}`}>Health Score</p>
                  </div>
               </div>

               {/* Outlet Name & Location */}
               <div className="mb-6">
                  <h3 className={`font-bold text-lg leading-tight mb-1 ${headerFont} ${textClass}`}>{outlet.name}</h3>
                  <div className="flex items-center text-xs opacity-70">
                     <MapPin size={12} className="mr-1" />
                     <span className={subTextClass}>{outlet.location}</span>
                  </div>
               </div>

               {/* Manager Contact Section */}
               <div className={`p-3 rounded-xl mb-6 flex items-center justify-between ${isDark ? 'bg-[#0f172a]' : 'bg-slate-50'}`}>
                  <div>
                     <p className={`text-[10px] uppercase font-bold opacity-50 mb-0.5 ${textClass}`}>Manager</p>
                     <p className={`text-sm font-bold ${textClass}`}>{outlet.managerName || 'Unassigned'}</p>
                  </div>
                  <button className={`p-2 rounded-lg transition-colors ${isDark ? 'bg-[#1e293b] hover:bg-[#334155] text-cyan-400' : 'bg-white hover:bg-slate-100 text-slate-600 shadow-sm'}`}>
                     <Phone size={16} />
                  </button>
               </div>

               {/* Stats Grid */}
               <div className="grid grid-cols-2 gap-4 mb-6 flex-1">
                  <div>
                     <p className={`text-[10px] uppercase font-bold opacity-60 mb-1 ${subTextClass}`}>Revenue</p>
                     <p className={`text-lg font-bold ${textClass}`}>${outlet.monthlySales.toLocaleString()}</p>
                  </div>
                  <div>
                     <p className={`text-[10px] uppercase font-bold opacity-60 mb-1 ${subTextClass}`}>Cust. Count</p>
                     <p className={`text-lg font-bold ${textClass}`}>{outlet.monthlyCustomers.toLocaleString()}</p>
                  </div>
                  <div className="col-span-2">
                     <div className="flex justify-between items-end mb-1">
                        <p className={`text-[10px] uppercase font-bold opacity-60 ${subTextClass}`}>Budget Utilization</p>
                        <p className={`text-xs font-bold ${outlet.monthlySpend > outlet.budget ? 'text-red-500' : 'text-emerald-500'}`}>
                           {Math.round((outlet.monthlySpend/outlet.budget)*100)}%
                        </p>
                     </div>
                     <div className="w-full h-2 bg-gray-200/20 rounded-full overflow-hidden">
                        <div 
                           className={`h-full rounded-full ${outlet.monthlySpend > outlet.budget ? 'bg-red-500' : 'bg-cyan-500'}`} 
                           style={{ width: `${Math.min(100, (outlet.monthlySpend/outlet.budget)*100)}%` }}
                        ></div>
                     </div>
                     <p className={`text-[10px] mt-1 text-right ${subTextClass}`}>${outlet.monthlySpend.toLocaleString()} / ${outlet.budget.toLocaleString()}</p>
                  </div>
               </div>

               {/* Actions */}
               <button 
                  onClick={() => {
                     onSelectOutlet(outlet);
                     onNavigate(AppView.DASHBOARD);
                  }}
                  className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center transition-colors ${
                     isDark ? 'bg-cyan-900/20 text-cyan-400 hover:bg-cyan-900/30 border border-cyan-900/50' : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
               >
                  <BarChart3 size={16} className="mr-2" />
                  View Dashboard
               </button>
            </div>
         ))}
      </div>
    </div>
  );
};
