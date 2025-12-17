import React, { useMemo } from 'react';
import { Theme, Expense } from '../types';
import { TrendingUp, Users, DollarSign, Activity, Target, PieChart, BarChart3, ArrowUp, ArrowDown, Calendar, Minus, Utensils, Star, AlertTriangle, HelpCircle } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area, Cell, ComposedChart, Line, Legend, ScatterChart, Scatter, ZAxis, ReferenceLine } from 'recharts';
import { MENU_ITEMS } from '../constants';

interface AnalyticsProps {
  theme: Theme;
  expenses: Expense[];
  selectedOutletName?: string;
}

export const Analytics: React.FC<AnalyticsProps> = ({ theme, expenses, selectedOutletName }) => {
  const isDark = theme !== 'light' && theme !== 'grey';

  // Theme Helpers - Soft Cool Palette (Sky/Slate)
  const textClass = theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-[#2c1810]' : 'text-slate-200';
  const subTextClass = theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-[#8b5a2b]' : 'text-slate-400';
  const headerFont = theme === 'grey' ? 'font-sans' : 'font-magical';
  const cardBg = theme === 'grey' ? 'bg-white border-[#d6d3d1]' : theme === 'light' ? 'bg-[#fffcf7] border-[#c2b280]' : 'bg-[#1e293b] border-[#334155]'; // Slate-800
  const accentColor = theme === 'grey' ? '#78350f' : theme === 'light' ? '#d4af37' : '#38bdf8'; // Sky-400 instead of Cyan

  // --- Dynamic Data Generation based on Filtered Expenses ---
  
  // 1. Monthly Data (Simulated aggregation)
  const data = useMemo(() => {
    // Group by month
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((m, i) => {
        const baseExpense = expenses.length > 0 ? expenses.length * 100 + (i * 200) : 2000 + (i * 500);
        // Revenue is mocked as expense * 1.5 for profit visual
        const revenue = Math.floor(baseExpense * 1.6);
        const expenseVal = Math.floor(baseExpense);
        return {
            name: m,
            revenue: revenue,
            profit: revenue - expenseVal,
            expenses: expenseVal
        };
    });
  }, [expenses]);

  // 2. Weekly Data (Simulated aggregation based on current filtered set)
  const weeklyData = useMemo(() => {
     const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
     // Generate some variance based on expenses count to make it look dynamic
     const seed = expenses.length || 10; 
     return days.map((day, i) => {
        const factor = (i > 3 ? 1.5 : 1.0) * (seed / 10); // Weekends busier
        return {
            day,
            revenue: Math.floor(1000 * factor + (Math.random() * 500)),
            expenses: Math.floor(600 * factor + (Math.random() * 200)),
            orders: Math.floor(40 * factor)
        };
     });
  }, [expenses]);

  // 3. Menu Engineering Data
  const menuMatrixData = useMemo(() => {
    const processed = MENU_ITEMS.map(item => ({
      ...item,
      margin: item.price - item.cost,
      // Grouping: Star, Plowhorse, Puzzle, Dog
      // We calculate averages below to determine this
    }));

    const avgPopularity = processed.reduce((acc, curr) => acc + curr.popularity, 0) / processed.length;
    const avgMargin = processed.reduce((acc, curr) => acc + curr.margin, 0) / processed.length;

    return {
      items: processed.map(item => {
        let category = '';
        if (item.popularity >= avgPopularity && item.margin >= avgMargin) category = 'Star';
        else if (item.popularity >= avgPopularity && item.margin < avgMargin) category = 'Plowhorse';
        else if (item.popularity < avgPopularity && item.margin >= avgMargin) category = 'Puzzle';
        else category = 'Dog';
        return { ...item, category, z: 100 }; // z for bubble size
      }),
      avgPopularity,
      avgMargin
    };
  }, []);

  const weeklyTotalRevenue = weeklyData.reduce((acc, curr) => acc + curr.revenue, 0);
  const weeklyTotalExpenses = weeklyData.reduce((acc, curr) => acc + curr.expenses, 0);
  const weeklyProfit = weeklyTotalRevenue - weeklyTotalExpenses;

  // Custom Tooltip for Scatter Chart
  const CustomScatterTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className={`p-3 rounded-xl border shadow-xl ${isDark ? 'bg-[#0f172a] border-[#334155] text-slate-200' : 'bg-white border-gray-200 text-gray-800'}`}>
          <p className="font-bold mb-1">{data.name}</p>
          <div className="text-xs space-y-1">
            <p><span className="opacity-60">Category:</span> <span className="font-bold">{data.category}</span></p>
            <p><span className="opacity-60">Profit Margin:</span> <span className="font-bold text-emerald-500">${data.margin.toFixed(2)}</span></p>
            <p><span className="opacity-60">Popularity Score:</span> <span className="font-bold text-blue-500">{data.popularity}</span></p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className={`text-4xl font-bold ${headerFont} ${textClass}`}>Business Analytics</h1>
          <p className={`${subTextClass} mt-2 text-lg`}>
             Performance metrics for <span className={`font-bold ${isDark ? 'text-sky-400' : 'text-slate-600'}`}>{selectedOutletName || 'All Locations'}</span>.
          </p>
        </div>
      </div>

      {/* --- Weekly Business Analysis Section --- */}
      <div>
         <div className="flex items-center mb-6 space-x-3">
            <div className={`p-2 rounded-lg ${theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : isDark ? 'bg-sky-900/30 text-sky-400' : 'bg-amber-100 text-amber-600'}`}>
               <Calendar size={20} />
            </div>
            <h2 className={`text-2xl font-bold ${headerFont} ${textClass}`}>Weekly Business Pulse</h2>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Weekly Metrics Cards */}
            <div className="space-y-6">
               <div className={`p-6 rounded-3xl border shadow-sm flex flex-col justify-between h-40 ${cardBg}`}>
                  <div>
                     <p className={`text-xs uppercase font-bold tracking-widest ${subTextClass}`}>Weekly Revenue</p>
                     <h3 className={`text-3xl font-bold mt-1 ${textClass}`}>${weeklyTotalRevenue.toLocaleString()}</h3>
                  </div>
                  <div className="flex items-center text-emerald-500 text-sm font-bold">
                     <TrendingUp size={16} className="mr-1" /> +8.4% vs last week
                  </div>
               </div>
               
               <div className={`p-6 rounded-3xl border shadow-sm flex flex-col justify-between h-40 ${cardBg}`}>
                  <div>
                     <p className={`text-xs uppercase font-bold tracking-widest ${subTextClass}`}>Net Profit (Est.)</p>
                     <h3 className={`text-3xl font-bold mt-1 ${isDark ? 'text-sky-400' : 'text-emerald-600'}`}>${weeklyProfit.toLocaleString()}</h3>
                  </div>
                  <div className="w-full bg-gray-200/20 rounded-full h-1.5 mt-2 overflow-hidden">
                     <div className="bg-sky-500 h-full" style={{ width: '65%' }}></div>
                  </div>
                  <p className={`text-xs mt-2 ${subTextClass}`}>{(weeklyProfit/weeklyTotalRevenue * 100).toFixed(1)}% Margin</p>
               </div>

               <div className={`p-6 rounded-3xl border shadow-sm flex items-center justify-between ${cardBg}`}>
                  <div>
                     <p className={`text-xs uppercase font-bold tracking-widest ${subTextClass}`}>Busiest Day</p>
                     <h3 className={`text-xl font-bold ${textClass}`}>Saturday</h3>
                  </div>
                  <div className={`px-3 py-1 rounded-lg text-xs font-bold ${isDark ? 'bg-sky-900/30 text-sky-300' : 'bg-blue-100 text-blue-700'}`}>
                     $4,500
                  </div>
               </div>
            </div>

            {/* Weekly Chart */}
            <div className={`lg:col-span-2 p-6 rounded-3xl border shadow-sm ${cardBg}`}>
               <div className="flex justify-between items-center mb-6">
                  <h3 className={`font-bold text-lg ${textClass}`}>Revenue vs Expenses Trend</h3>
                  <div className="flex items-center space-x-4 text-xs font-bold">
                     <div className="flex items-center"><div className={`w-3 h-3 rounded-full mr-2 ${isDark ? 'bg-sky-500' : 'bg-[#d4af37]'}`}></div>Revenue</div>
                     <div className="flex items-center"><div className={`w-3 h-3 rounded-full mr-2 ${isDark ? 'bg-rose-500' : 'bg-rose-400]'}`}></div>Expenses</div>
                  </div>
               </div>
               <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                     <ComposedChart data={weeklyData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                        <defs>
                           <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={isDark ? '#38bdf8' : '#d4af37'} stopOpacity={0.8}/>
                              <stop offset="95%" stopColor={isDark ? '#38bdf8' : '#d4af37'} stopOpacity={0}/>
                           </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#e2e8f0"} opacity={0.5} />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: isDark ? '#94a3b8' : '#64748b'}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: isDark ? '#94a3b8' : '#64748b'}} />
                        <Tooltip 
                           contentStyle={{ borderRadius: '12px', backgroundColor: isDark ? '#0f172a' : '#fff', borderColor: isDark ? '#334155' : '#e2e8f0', color: isDark ? '#f1f5f9' : '#000' }}
                           cursor={{fill: isDark ? '#334155' : '#f1f5f9', opacity: 0.4}}
                        />
                        <Bar dataKey="revenue" fill="url(#colorRev)" radius={[6, 6, 0, 0]} barSize={32} />
                        <Line type="monotone" dataKey="expenses" stroke={isDark ? "#f43f5e" : "#f43f5e"} strokeWidth={3} dot={{r: 4, fill: isDark ? "#f43f5e" : "#f43f5e", strokeWidth: 2, stroke: '#fff'}} />
                     </ComposedChart>
                  </ResponsiveContainer>
               </div>
            </div>
         </div>
      </div>

      <div className={`w-full h-px ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}></div>

      {/* --- Menu Engineering Matrix (New Feature) --- */}
      <div>
         <div className="flex items-center mb-6 space-x-3">
            <div className={`p-2 rounded-lg ${theme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : isDark ? 'bg-purple-900/30 text-purple-400' : 'bg-indigo-100 text-indigo-600'}`}>
               <Utensils size={20} />
            </div>
            <h2 className={`text-2xl font-bold ${headerFont} ${textClass}`}>Menu Engineering Matrix</h2>
         </div>

         <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            {/* The Scatter Chart */}
            <div className={`xl:col-span-2 p-6 rounded-3xl border shadow-sm ${cardBg}`}>
               <div className="flex justify-between items-start mb-4">
                  <div>
                     <h3 className={`font-bold text-lg ${textClass}`}>Profitability vs. Popularity</h3>
                     <p className={`text-sm ${subTextClass}`}>Analyze menu performance to identify Stars, Plowhorses, Puzzles, and Dogs.</p>
                  </div>
                  <div className="flex items-center space-x-3 text-[10px] font-bold uppercase tracking-wider">
                     <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-1"></div> Star</div>
                     <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-amber-500 mr-1"></div> Plowhorse</div>
                     <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-indigo-500 mr-1"></div> Puzzle</div>
                     <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-red-500 mr-1"></div> Dog</div>
                  </div>
               </div>
               
               <div className="h-[400px] w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                     <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#334155" : "#e2e8f0"} opacity={0.5} />
                        <XAxis 
                           type="number" 
                           dataKey="popularity" 
                           name="Popularity" 
                           unit="%" 
                           tick={{fill: isDark ? '#94a3b8' : '#64748b'}} 
                           tickLine={false}
                           axisLine={{stroke: isDark ? "#334155" : "#e2e8f0"}}
                           label={{ value: 'Popularity (Sales Volume)', position: 'bottom', offset: 0, fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }}
                        />
                        <YAxis 
                           type="number" 
                           dataKey="margin" 
                           name="Profit Margin" 
                           unit="$" 
                           tick={{fill: isDark ? '#94a3b8' : '#64748b'}} 
                           tickLine={false}
                           axisLine={{stroke: isDark ? "#334155" : "#e2e8f0"}}
                           label={{ value: 'Profit Contribution ($)', angle: -90, position: 'insideLeft', fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }}
                        />
                        <ZAxis type="number" dataKey="z" range={[100, 300]} name="Score" />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomScatterTooltip />} />
                        
                        {/* Quadrant Reference Lines */}
                        <ReferenceLine x={menuMatrixData.avgPopularity} stroke={isDark ? "#475569" : "#cbd5e1"} strokeDasharray="5 5" />
                        <ReferenceLine y={menuMatrixData.avgMargin} stroke={isDark ? "#475569" : "#cbd5e1"} strokeDasharray="5 5" />

                        {/* Labels for Quadrants */}
                        <ReferenceLine x={100} y={100} label={{ position: 'insideTopRight', value: 'STARS', fill: '#10b981', fontSize: 12, fontWeight: 'bold' }} stroke="none" />
                        <ReferenceLine x={0} y={0} label={{ position: 'insideBottomLeft', value: 'DOGS', fill: '#ef4444', fontSize: 12, fontWeight: 'bold' }} stroke="none" />
                        <ReferenceLine x={0} y={100} label={{ position: 'insideTopLeft', value: 'PUZZLES', fill: '#6366f1', fontSize: 12, fontWeight: 'bold' }} stroke="none" />
                        <ReferenceLine x={100} y={0} label={{ position: 'insideBottomRight', value: 'PLOWHORSES', fill: '#f59e0b', fontSize: 12, fontWeight: 'bold' }} stroke="none" />

                        <Scatter name="Menu Items" data={menuMatrixData.items}>
                           {menuMatrixData.items.map((entry, index) => {
                              let fill = '#94a3b8';
                              if (entry.category === 'Star') fill = '#10b981';
                              if (entry.category === 'Plowhorse') fill = '#f59e0b';
                              if (entry.category === 'Puzzle') fill = '#6366f1';
                              if (entry.category === 'Dog') fill = '#ef4444';
                              return <Cell key={`cell-${index}`} fill={fill} />;
                           })}
                        </Scatter>
                     </ScatterChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Strategic Actions */}
            <div className="space-y-6">
               <div className={`p-6 rounded-3xl border shadow-sm ${cardBg}`}>
                  <h3 className={`font-bold text-lg mb-4 flex items-center ${textClass}`}>
                     <Star size={20} className="text-emerald-500 mr-2" /> Top Stars
                  </h3>
                  <div className="space-y-4">
                     {menuMatrixData.items.filter(i => i.category === 'Star').slice(0, 3).map((item, idx) => (
                        <div key={idx} className={`flex justify-between items-center p-3 rounded-xl ${isDark ? 'bg-[#0f172a]' : 'bg-slate-50'}`}>
                           <div>
                              <p className={`font-bold text-sm ${textClass}`}>{item.name}</p>
                              <p className={`text-xs ${subTextClass}`}>High Margin • High Sales</p>
                           </div>
                           <div className="text-right">
                              <p className="font-bold text-emerald-500 text-sm">${item.margin.toFixed(2)}</p>
                              <p className="text-[10px] opacity-60">Margin</p>
                           </div>
                        </div>
                     ))}
                  </div>
                  <div className={`mt-4 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-xs text-emerald-600 ${isDark ? 'text-emerald-400' : ''}`}>
                     <strong>Action:</strong> Promote these items aggressively. Keep consistency high.
                  </div>
               </div>

               <div className={`p-6 rounded-3xl border shadow-sm ${cardBg}`}>
                  <h3 className={`font-bold text-lg mb-4 flex items-center ${textClass}`}>
                     <AlertTriangle size={20} className="text-red-500 mr-2" /> Underperformers (Dogs)
                  </h3>
                  <div className="space-y-4">
                     {menuMatrixData.items.filter(i => i.category === 'Dog').slice(0, 2).map((item, idx) => (
                        <div key={idx} className={`flex justify-between items-center p-3 rounded-xl ${isDark ? 'bg-[#0f172a]' : 'bg-slate-50'}`}>
                           <div>
                              <p className={`font-bold text-sm ${textClass}`}>{item.name}</p>
                              <p className={`text-xs ${subTextClass}`}>Low Margin • Low Sales</p>
                           </div>
                           <div className="text-right">
                              <p className="font-bold text-red-500 text-sm">${item.margin.toFixed(2)}</p>
                              <p className="text-[10px] opacity-60">Margin</p>
                           </div>
                        </div>
                     ))}
                  </div>
                  <div className={`mt-4 p-3 rounded-xl border border-red-500/20 bg-red-500/10 text-xs text-red-600 ${isDark ? 'text-red-400' : ''}`}>
                     <strong>Action:</strong> Remove from menu or re-invent entirely.
                  </div>
               </div>
            </div>
         </div>
      </div>

      <div className={`w-full h-px ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}></div>

      {/* Hero Infographic: Profitability */}
      <div className={`p-8 rounded-3xl border shadow-xl relative overflow-hidden ${cardBg}`}>
         {/* Decorative Background */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-transparent to-current opacity-5 rounded-bl-full pointer-events-none" style={{ color: accentColor }}></div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {/* Net Profit Margin Gauge */}
            <div className="flex flex-col items-center justify-center text-center p-4">
               <div className="relative w-40 h-40 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 36 36">
                     <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke={theme === 'grey' ? '#e7e5e4' : '#334155'}
                        strokeWidth="2"
                     />
                     <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                        fill="none"
                        stroke={accentColor}
                        strokeWidth="2"
                        strokeDasharray="75, 100"
                        className="animate-[spin_1s_ease-out_reverse]"
                     />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <span className={`text-3xl font-bold ${headerFont} ${textClass}`}>24%</span>
                     <span className={`text-[10px] uppercase font-bold tracking-widest ${subTextClass}`}>Net Margin</span>
                  </div>
               </div>
               <p className={`mt-4 text-sm ${subTextClass} max-w-xs`}>
                  Your profit margin is <span className="font-bold text-emerald-500">healthy</span>. Industry average is 15-20%.
               </p>
            </div>

            {/* Operating Leverage */}
            <div className="flex flex-col justify-center space-y-6">
               <div>
                  <div className="flex justify-between mb-2 text-sm font-bold">
                     <span className={textClass}>Revenue Growth</span>
                     <span className="text-emerald-500">+12%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-500 w-[65%]"></div>
                  </div>
               </div>
               <div>
                  <div className="flex justify-between mb-2 text-sm font-bold">
                     <span className={textClass}>Expense Growth</span>
                     <span className="text-rose-500">+4%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                     <div className="h-full bg-rose-500 w-[25%]"></div>
                  </div>
               </div>
               <div className={`p-4 rounded-xl border flex items-start space-x-3 ${theme === 'light' ? 'bg-white border-gray-100' : isDark ? 'bg-slate-900/50 border-slate-700' : 'bg-slate-50 border-gray-200'}`}>
                  <Activity size={20} className={theme === 'grey' ? 'text-amber-600' : isDark ? 'text-sky-400' : 'text-indigo-500'} />
                  <div>
                     <h4 className={`text-sm font-bold ${textClass}`}>Operating Leverage: Positive</h4>
                     <p className={`text-xs ${subTextClass}`}>Revenue is growing faster than expenses. Scalability is high.</p>
                  </div>
               </div>
            </div>

            {/* Cash Flow Visual */}
            <div className="flex flex-col justify-end h-full">
               <h3 className={`text-lg font-bold mb-4 ${textClass} ${headerFont}`}>Monthly Cash Flow</h3>
               <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={data}>
                        <Bar dataKey="profit" fill={accentColor} radius={[4, 4, 0, 0]} />
                        <Tooltip 
                           cursor={{fill: 'transparent'}}
                           contentStyle={{ borderRadius: '8px', backgroundColor: isDark ? '#0f172a' : '#fff', borderColor: isDark ? '#334155' : '#e2e8f0', color: isDark ? '#f1f5f9' : '#000' }}
                        />
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>
         </div>
      </div>

      {/* Grid of Infographics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         
         {/* Customer Economics */}
         <div className={`p-6 rounded-3xl border shadow-sm ${cardBg}`}>
            <h3 className={`font-bold mb-4 flex items-center ${textClass} ${headerFont}`}>
               <Users size={18} className="mr-2 opacity-70" /> Customer Economics
            </h3>
            <div className="space-y-4">
               <div className="flex justify-between items-center">
                  <span className={`text-sm ${subTextClass}`}>CAC</span>
                  <span className={`font-bold ${textClass}`}>$12.50</span>
               </div>
               <div className="flex justify-between items-center">
                  <span className={`text-sm ${subTextClass}`}>LTV</span>
                  <span className={`font-bold ${textClass}`}>$450.00</span>
               </div>
               <div className="pt-4 border-t border-dashed border-gray-300/30">
                  <div className="flex justify-between items-center">
                     <span className={`text-sm font-bold ${textClass}`}>LTV:CAC Ratio</span>
                     <span className="font-bold text-emerald-500 text-xl">36:1</span>
                  </div>
                  <p className={`text-[10px] mt-1 ${subTextClass}`}>Excellent marketing efficiency.</p>
               </div>
            </div>
         </div>

         {/* Operational Efficiency */}
         <div className={`p-6 rounded-3xl border shadow-sm ${cardBg}`}>
            <h3 className={`font-bold mb-4 flex items-center ${textClass} ${headerFont}`}>
               <Target size={18} className="mr-2 opacity-70" /> Operations
            </h3>
            <div className="space-y-6">
               <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                     <span className={subTextClass}>Table Turnover</span>
                     <span className={textClass}>1.2h (Target: 1.0h)</span>
                  </div>
                  <div className="w-full bg-gray-200/20 rounded-full h-1.5">
                     <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: '80%' }}></div>
                  </div>
               </div>
               <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                     <span className={subTextClass}>Staff Utilization</span>
                     <span className={textClass}>85% (Optimal)</span>
                  </div>
                  <div className="w-full bg-gray-200/20 rounded-full h-1.5">
                     <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                  </div>
               </div>
            </div>
         </div>

         {/* Break-even Analysis */}
         <div className={`col-span-1 md:col-span-2 p-6 rounded-3xl border shadow-sm ${cardBg}`}>
            <h3 className={`font-bold mb-4 flex items-center ${textClass} ${headerFont}`}>
               <PieChart size={18} className="mr-2 opacity-70" /> Break-Even Analysis
            </h3>
            <div className="flex flex-col h-full justify-between">
               <div className="flex items-center space-x-4 mb-4">
                  <div className="flex-1">
                     <div className="flex justify-between mb-2">
                        <span className={`text-xs font-bold uppercase ${subTextClass}`}>Fixed Costs</span>
                        <span className={`font-bold ${textClass}`}>$15k</span>
                     </div>
                     <div className={`h-12 w-full rounded flex overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-100'}`}>
                        <div className="bg-rose-400 w-[40%] flex items-center justify-center text-[10px] font-bold text-white">Fixed</div>
                        <div className="bg-amber-400 w-[30%] flex items-center justify-center text-[10px] font-bold text-white">Variable</div>
                        <div className="bg-emerald-400 w-[30%] flex items-center justify-center text-[10px] font-bold text-white">Profit</div>
                     </div>
                  </div>
               </div>
               <p className={`text-sm ${subTextClass}`}>
                  You passed the break-even point on <span className={`font-bold ${textClass}`}>Day 18</span> of this month.
               </p>
            </div>
         </div>

      </div>

      {/* Advanced Chart */}
      <div className={`p-8 rounded-3xl border shadow-sm ${cardBg}`}>
         <div className="flex justify-between items-center mb-6">
            <h3 className={`font-bold text-xl ${headerFont} ${textClass}`}>Revenue vs Profit Trend</h3>
            <select className={`bg-transparent border rounded-lg px-3 py-1 text-sm outline-none ${isDark ? 'border-slate-600 text-slate-300' : 'border-gray-300 text-gray-700'}`}>
               <option>Last 6 Months</option>
               <option>Year to Date</option>
            </select>
         </div>
         <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={data}>
                  <defs>
                     <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={accentColor} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={accentColor} stopOpacity={0}/>
                     </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: isDark ? '#94a3b8' : '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: isDark ? '#94a3b8' : '#64748b'}} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#e2e8f0"} opacity={0.3} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: isDark ? '#0f172a' : '#fff', color: isDark ? '#fff' : '#000' }} />
                  <Area type="monotone" dataKey="revenue" stroke={isDark ? '#94a3b8' : '#94a3b8'} fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                  <Area type="monotone" dataKey="profit" stroke={accentColor} fill="url(#colorProfit)" strokeWidth={3} />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

    </div>
  );
};