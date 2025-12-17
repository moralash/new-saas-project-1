import React, { useState, useEffect } from 'react';
import { Theme } from '../types';
import { TrendingUp, Users, DollarSign, Activity, ArrowRight, Wallet, ShoppingBag, Coffee, ChevronRight, Zap, Mic, MicOff, CheckCircle2, ClipboardList } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, Cell } from 'recharts';
import { processVoiceLog } from '../services/geminiService';
import * as api from '../services/api';

interface DashboardProps {
   expenses: any[];
   onNavigate: (view: any) => void;
   theme: Theme;
}

// Sparkline Component for "Bullet Graphs"
const BulletGraph = ({ data, color, type = 'area' }: { data: any[], color: string, type?: 'area' | 'bar' }) => (
   <div className="h-12 w-24 sm:w-32">
      <ResponsiveContainer width="100%" height="100%">
         {type === 'area' ? (
            <AreaChart data={data}>
               <defs>
                  <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                     <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
               </defs>
               <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#grad-${color})`} />
            </AreaChart>
         ) : (
            <BarChart data={data}>
               <Bar dataKey="value" fill={color} radius={[2, 2, 0, 0]} />
            </BarChart>
         )}
      </ResponsiveContainer>
   </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ expenses, onNavigate, theme }) => {
   const isDark = theme !== 'light' && theme !== 'grey';
   const [isRecording, setIsRecording] = useState(false);
   const [logText, setLogText] = useState('');
   const [processedLog, setProcessedLog] = useState<{ summary: string, tasks: string[] } | null>(null);
   const [isProcessingLog, setIsProcessingLog] = useState(false);

   // Real stats from API
   const [stats, setStats] = useState({
      totalRevenue: 12450,
      totalOrders: 342,
      costRatio: 28,
      revenueChange: '+12%',
      ordersChange: '+5%',
      costChange: '-2%'
   });

   // Load dashboard stats from API
   useEffect(() => {
      const loadStats = async () => {
         try {
            // Load sales data
            const bills = await api.getBills();
            const totalRevenue = bills.reduce((sum: number, b: any) => sum + (b.total || 0), 0);
            const totalOrders = bills.length;

            // Load expense data
            const expenseTotal = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
            const costRatio = totalRevenue > 0 ? Math.round((expenseTotal / totalRevenue) * 100) : 28;

            if (totalRevenue > 0 || totalOrders > 0) {
               setStats({
                  totalRevenue: Math.round(totalRevenue),
                  totalOrders,
                  costRatio,
                  revenueChange: '+12%',
                  ordersChange: '+5%',
                  costChange: costRatio < 30 ? `-${30 - costRatio}%` : `+${costRatio - 30}%`
               });
            }
         } catch (error) {
            console.error('Failed to load dashboard stats:', error);
         }
      };
      loadStats();
   }, [expenses]);

   // Theme Helpers
   const textClass = theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-[#2c1810]' : 'text-slate-200';
   const subTextClass = theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-[#8b5a2b]' : 'text-slate-400';
   const headerFont = theme === 'grey' ? 'font-sans' : 'font-magical';
   const cardBg = theme === 'grey' ? 'bg-white border-[#d6d3d1]' : theme === 'light' ? 'bg-[#fffcf7] border-[#c2b280]' : 'bg-[#1e293b] border-[#334155]';

   // Mock Data for Sparklines
   const revenueData = [{ val: 40 }, { val: 30 }, { val: 45 }, { val: 50 }, { val: 48 }, { val: 60 }, { val: 55 }, { val: 70 }].map((d, i) => ({ value: d.val }));
   const orderData = [{ val: 20 }, { val: 25 }, { val: 22 }, { val: 30 }, { val: 28 }, { val: 35 }, { val: 40 }, { val: 38 }].map((d, i) => ({ value: d.val }));
   const costData = [{ val: 50 }, { val: 45 }, { val: 40 }, { val: 35 }, { val: 38 }, { val: 32 }, { val: 30 }, { val: 28 }].map((d, i) => ({ value: d.val }));

   const handleVoiceLog = () => {
      if (!('webkitSpeechRecognition' in window)) {
         alert("Speech recognition not supported in this browser. Please type instead.");
         return;
      }

      if (isRecording) {
         setIsRecording(false);
         // In a real app, we'd stop the actual recognition instance here
         return;
      }

      setIsRecording(true);
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = async (event: any) => {
         const transcript = event.results[0][0].transcript;
         setLogText(transcript);
         setIsRecording(false);

         // Auto-process
         setIsProcessingLog(true);
         const result = await processVoiceLog(transcript);
         setProcessedLog(result);
         setIsProcessingLog(false);
      };

      recognition.onerror = (event: any) => {
         console.error(event.error);
         setIsRecording(false);
      };

      recognition.start();
   };

   return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

         {/* 1. Welcome Header */}
         <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
               <h1 className={`text-4xl sm:text-5xl font-bold ${headerFont} ${textClass}`}>
                  Good Evening, Harry
               </h1>
               <p className={`${subTextClass} mt-2 text-lg font-serif italic`}>
                  Here is your daily business briefing for October 25th.
               </p>
            </div>
            <div className={`text-sm font-bold px-4 py-2 rounded-full border ${isDark ? 'bg-emerald-900/20 text-emerald-400 border-emerald-900/50' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>
               System Status: Optimal
            </div>
         </div>

         {/* 2. Executive Summary & Voice Log */}
         <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

            {/* Text Summary */}
            <div className={`xl:col-span-2 p-8 rounded-3xl border shadow-lg relative overflow-hidden flex flex-col justify-center ${cardBg}`}>
               {isDark && <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>}

               <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-sky-900/20 text-sky-400' : 'bg-amber-100 text-amber-700'}`}>
                     <Zap size={24} fill="currentColor" />
                  </div>
                  <h2 className={`text-2xl font-bold ${headerFont} ${textClass}`}>Daily Briefing</h2>
               </div>

               <div className={`space-y-4 text-lg leading-relaxed font-serif ${isDark ? 'text-slate-300' : 'text-[#57534e]'}`}>
                  <p>
                     Revenue across all outlets is trending <span className="font-bold text-emerald-500">up 12%</span> compared to last Friday, driven primarily by the new lunch menu at <span className="font-bold italic">Downtown Bistro</span>.
                  </p>
                  <p>
                     Inventory costs have stabilized, though <span className="font-bold text-amber-500">Beverage Spend</span> is slightly above budget due to the weekend restock.
                     Staff efficiency is at an all-time high of <span className={`font-bold ${isDark ? 'text-sky-400' : 'text-cyan-500'}`}>92%</span>.
                  </p>
               </div>
            </div>

            {/* Voice Shift Log Widget (NEW) */}
            <div className={`p-6 rounded-3xl border shadow-lg flex flex-col ${cardBg}`}>
               <h3 className={`font-bold text-lg mb-4 flex items-center ${textClass}`}>
                  <ClipboardList size={20} className="mr-2 opacity-70" /> Manager's Log
               </h3>

               {!processedLog ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-4">
                     <button
                        onClick={handleVoiceLog}
                        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${isRecording
                           ? 'bg-red-500 animate-pulse text-white shadow-red-500/50 shadow-lg'
                           : isDark ? 'bg-slate-700 text-cyan-400 hover:bg-slate-600' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                           }`}
                     >
                        {isRecording ? <MicOff size={24} /> : <Mic size={24} />}
                     </button>
                     <p className={`text-sm ${subTextClass}`}>
                        {isRecording ? "Listening..." : "Tap to record shift notes"}
                     </p>
                     {isProcessingLog && <p className="text-xs text-emerald-500 animate-pulse">AI processing...</p>}
                  </div>
               ) : (
                  <div className="flex-1 overflow-y-auto">
                     <div className="mb-4">
                        <p className={`text-xs uppercase font-bold tracking-wider mb-1 ${subTextClass}`}>Summary</p>
                        <p className={`text-sm leading-relaxed ${textClass}`}>{processedLog.summary}</p>
                     </div>
                     {processedLog.tasks.length > 0 && (
                        <div>
                           <p className={`text-xs uppercase font-bold tracking-wider mb-2 ${subTextClass}`}>Action Items</p>
                           <ul className="space-y-2">
                              {processedLog.tasks.map((task, i) => (
                                 <li key={i} className={`text-xs font-bold p-2 rounded flex items-start ${isDark ? 'bg-emerald-900/20 text-emerald-400' : 'bg-emerald-50 text-emerald-700'}`}>
                                    <CheckCircle2 size={14} className="mr-2 mt-0.5 shrink-0" />
                                    {task}
                                 </li>
                              ))}
                           </ul>
                        </div>
                     )}
                     <button onClick={() => setProcessedLog(null)} className={`mt-4 text-xs font-bold underline ${subTextClass}`}>New Entry</button>
                  </div>
               )}
            </div>
         </div>

         {/* 3. Key Metrics Bullet Graphs */}
         <div className={`p-8 rounded-3xl border shadow-lg ${cardBg}`}>
            <h2 className={`text-xl font-bold mb-6 ${headerFont} ${textClass}`}>Key Performance Indicators</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Bullet 1 */}
               <div className="flex items-center justify-between group">
                  <div className="flex items-center space-x-4">
                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? 'bg-[#0f172a] text-emerald-400' : 'bg-[#f5f5f4] text-emerald-600'}`}>
                        <TrendingUp size={20} />
                     </div>
                     <div>
                        <p className={`text-sm font-bold opacity-60 uppercase tracking-wider ${subTextClass}`}>Net Revenue</p>
                        <p className={`text-2xl font-bold ${textClass}`}>${stats.totalRevenue.toLocaleString()}</p>
                     </div>
                  </div>
                  <div className="flex items-center space-x-4">
                     <span className="text-emerald-500 font-bold text-sm">{stats.revenueChange}</span>
                     <BulletGraph data={revenueData} color="#10b981" />
                  </div>
               </div>

               {/* Bullet 2 */}
               <div className="flex items-center justify-between group border-l md:border-l-0 md:border-x border-gray-200/20 px-0 md:px-8">
                  <div className="flex items-center space-x-4">
                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? 'bg-[#0f172a] text-sky-400' : 'bg-[#f5f5f4] text-cyan-600'}`}>
                        <ShoppingBag size={20} />
                     </div>
                     <div>
                        <p className={`text-sm font-bold opacity-60 uppercase tracking-wider ${subTextClass}`}>Total Orders</p>
                        <p className={`text-2xl font-bold ${textClass}`}>{stats.totalOrders}</p>
                     </div>
                  </div>
                  <div className="flex items-center space-x-4">
                     <span className={`${isDark ? 'text-sky-400' : 'text-cyan-500'} font-bold text-sm`}>{stats.ordersChange}</span>
                     <BulletGraph data={orderData} color={isDark ? "#38bdf8" : "#06b6d4"} type="bar" />
                  </div>
               </div>

               {/* Bullet 3 */}
               <div className="flex items-center justify-between group">
                  <div className="flex items-center space-x-4">
                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? 'bg-[#0f172a] text-rose-400' : 'bg-[#f5f5f4] text-rose-600'}`}>
                        <Wallet size={20} />
                     </div>
                     <div>
                        <p className={`text-sm font-bold opacity-60 uppercase tracking-wider ${subTextClass}`}>Cost Ratio</p>
                        <p className={`text-2xl font-bold ${textClass}`}>{stats.costRatio}%</p>
                     </div>
                  </div>
                  <div className="flex items-center space-x-4">
                     <span className="text-emerald-500 font-bold text-sm">{stats.costChange}</span>
                     <BulletGraph data={costData} color="#f43f5e" />
                  </div>
               </div>
            </div>
         </div>

         {/* 4. Easy Navigation Tiles */}
         <div>
            <h2 className={`text-2xl font-bold mb-6 ${headerFont} ${textClass}`}>Quick Access</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

               {/* Tile 1 */}
               <button
                  onClick={() => onNavigate('ANALYTICS')}
                  className={`p-6 rounded-3xl border text-left transition-all hover:-translate-y-2 hover:shadow-xl group relative overflow-hidden ${cardBg}`}
               >
                  <div className={`absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110`}>
                     <Activity size={100} />
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${isDark ? 'bg-purple-900/30 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
                     <Activity size={24} />
                  </div>
                  <h3 className={`text-lg font-bold mb-1 ${textClass}`}>Deep Analytics</h3>
                  <p className={`text-sm mb-4 ${subTextClass}`}>Detailed profitability reports and CAC analysis.</p>
                  <div className={`flex items-center text-sm font-bold ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                     View Reports <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
               </button>

               {/* Tile 2 */}
               <button
                  onClick={() => onNavigate('EXPENSES')}
                  className={`p-6 rounded-3xl border text-left transition-all hover:-translate-y-2 hover:shadow-xl group relative overflow-hidden ${cardBg}`}
               >
                  <div className={`absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110`}>
                     <Wallet size={100} />
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${isDark ? 'bg-rose-900/30 text-rose-400' : 'bg-rose-50 text-rose-600'}`}>
                     <Wallet size={24} />
                  </div>
                  <h3 className={`text-lg font-bold mb-1 ${textClass}`}>Expense Ledger</h3>
                  <p className={`text-sm mb-4 ${subTextClass}`}>Upload receipts and track daily spending.</p>
                  <div className={`flex items-center text-sm font-bold ${isDark ? 'text-rose-400' : 'text-rose-600'}`}>
                     Manage Costs <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
               </button>

               {/* Tile 3 */}
               <button
                  onClick={() => onNavigate('EMPLOYEES')}
                  className={`p-6 rounded-3xl border text-left transition-all hover:-translate-y-2 hover:shadow-xl group relative overflow-hidden ${cardBg}`}
               >
                  <div className={`absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110`}>
                     <Users size={100} />
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                     <Users size={24} />
                  </div>
                  <h3 className={`text-lg font-bold mb-1 ${textClass}`}>Staff Portal</h3>
                  <p className={`text-sm mb-4 ${subTextClass}`}>Monitor attendance, shifts, and payroll.</p>
                  <div className={`flex items-center text-sm font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                     View Team <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
               </button>

               {/* Tile 4 */}
               <button
                  onClick={() => onNavigate('SALES')}
                  className={`p-6 rounded-3xl border text-left transition-all hover:-translate-y-2 hover:shadow-xl group relative overflow-hidden ${cardBg}`}
               >
                  <div className={`absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110`}>
                     <Coffee size={100} />
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${isDark ? 'bg-amber-900/30 text-amber-400' : 'bg-amber-50 text-amber-600'}`}>
                     <Coffee size={24} />
                  </div>
                  <h3 className={`text-lg font-bold mb-1 ${textClass}`}>Sales History</h3>
                  <p className={`text-sm mb-4 ${subTextClass}`}>Review transaction logs and item popularity.</p>
                  <div className={`flex items-center text-sm font-bold ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>
                     See Sales <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
               </button>

            </div>
         </div>

      </div>
   );
};
