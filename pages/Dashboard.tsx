import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  ArrowRight,
  UtensilsCrossed,
  BrainCircuit,
  ShoppingBag,
  Clock,
  User
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { AppView, Expense, Theme } from '../types';
import { OUTLETS } from '../constants';

interface DashboardProps {
  expenses: Expense[];
  onNavigate: (view: AppView) => void;
  theme: Theme;
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export const Dashboard: React.FC<DashboardProps> = ({ expenses, onNavigate, theme }) => {
  const isDark = theme === 'dark';
  
  // Card Styles helper
  const getCardStyle = () => {
    if (theme === 'dark') return 'bg-slate-800 border-slate-700';
    if (theme === 'grey') return 'bg-[#fafaf9] border-[#e7e5e4]'; // Warm Creamy Card
    return 'bg-white border-slate-200'; // Cool White Card
  };

  const getTextStyle = (type: 'title' | 'subtext' | 'value') => {
    if (theme === 'dark') {
       if (type === 'title') return 'text-slate-400';
       if (type === 'subtext') return 'text-slate-500';
       return 'text-white';
    }
    if (theme === 'grey') {
       if (type === 'title') return 'text-[#78716c]'; // Warm grey
       if (type === 'subtext') return 'text-[#a8a29e]';
       return 'text-[#292524]'; // Warm black
    }
    // Light
    if (type === 'title') return 'text-slate-500';
    if (type === 'subtext') return 'text-slate-400';
    return 'text-slate-900';
  };

  // Calculations
  const totalSpend = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalSales = OUTLETS.reduce((acc, curr) => acc + curr.monthlySales, 0);
  const netProfit = totalSales - totalSpend;
  
  // Data for Chart
  const dailyData = [
    { name: 'Mon', cost: 2400, sales: 3200 },
    { name: 'Tue', cost: 1398, sales: 2100 },
    { name: 'Wed', cost: 3800, sales: 4500 },
    { name: 'Thu', cost: 3908, sales: 5100 },
    { name: 'Fri', cost: 4800, sales: 7200 },
    { name: 'Sat', cost: 5800, sales: 8100 },
    { name: 'Sun', cost: 4300, sales: 6400 },
  ];

  const categoryData = [
    { name: 'Food', value: 45 },
    { name: 'Labor', value: 30 },
    { name: 'Rent', value: 15 },
    { name: 'Ops', value: 10 },
  ];

  // Mock Sales Transactions
  const recentSales = [
    { id: '1', item: 'Table 4 - Dinner Service', amount: 185.50, time: '10 mins ago', type: 'Dine-in' },
    { id: '2', item: 'UberEats Order #9921', amount: 45.20, time: '25 mins ago', type: 'Delivery' },
    { id: '3', item: 'Bar Tab - Group of 6', amount: 320.00, time: '1 hour ago', type: 'Bar' },
    { id: '4', item: 'Table 12 - Lunch Special', amount: 62.80, time: '2 hours ago', type: 'Dine-in' },
  ];

  const MetricCard = ({ title, value, subtext, icon: Icon, trend, trendValue, colorClass, valueColor }: any) => (
    <div className={`p-6 rounded-2xl shadow-sm border flex flex-col justify-between hover:shadow-md transition-all duration-300 ${getCardStyle()}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className={`text-sm font-semibold mb-1 ${getTextStyle('title')}`}>{title}</p>
          <h3 className={`text-2xl font-bold ${valueColor}`}>{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${colorClass}`}>
           <Icon size={22} />
        </div>
      </div>
      <div className="flex items-center text-xs font-medium">
        <span className={`flex items-center ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'} ${isDark ? 'bg-slate-900/50' : theme === 'grey' ? 'bg-[#e7e5e4]' : 'bg-slate-50'} px-2 py-1 rounded-full`}>
          {trend === 'up' ? <TrendingUp size={12} className="mr-1"/> : <TrendingDown size={12} className="mr-1"/>}
          {trendValue}
        </span>
        <span className={`ml-2 ${getTextStyle('subtext')}`}>{subtext}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-3xl font-bold tracking-tight ${getTextStyle('value')}`}>Financial Overview</h1>
          <p className={`mt-1 ${getTextStyle('subtext')}`}>Real-time performance across all {OUTLETS.length} outlets.</p>
        </div>
        <div className="flex space-x-3">
           <button className={`border px-5 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-sm ${
             isDark 
               ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
               : theme === 'grey'
                  ? 'bg-[#fafaf9] border-[#d6d3d1] text-[#44403c] hover:bg-[#e7e5e4]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
           }`}>
             Download Report
           </button>
           <button 
             onClick={() => onNavigate(AppView.EXPENSES)}
             className={`px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-colors shadow-lg ${theme === 'grey' ? 'bg-[#57534e] hover:bg-[#44403c] shadow-[#a8a29e]/50' : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20'}`}
           >
             + Add Expense
           </button>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Sales" 
          value={`$${totalSales.toLocaleString()}`} 
          subtext="vs last month"
          trendValue="+18.2%"
          trend="up"
          icon={ShoppingBag}
          colorClass={isDark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600"}
          valueColor={isDark ? "text-emerald-400" : "text-emerald-700"}
        />
        <MetricCard 
          title="Total Expenses" 
          value={`$${totalSpend.toLocaleString()}`} 
          subtext="vs last month"
          trendValue="+12%"
          trend="up"
          icon={DollarSign}
          colorClass={isDark ? "bg-rose-500/10 text-rose-400" : "bg-rose-50 text-rose-600"}
          valueColor={isDark ? "text-rose-400" : "text-rose-700"}
        />
        <MetricCard 
          title="Food Cost" 
          value="28.4%" 
          subtext="Target: 30%"
          trendValue="-1.2%"
          trend="down"
          icon={UtensilsCrossed}
          colorClass={isDark ? "bg-amber-500/10 text-amber-400" : "bg-orange-50 text-orange-600"}
          valueColor={isDark ? "text-amber-400" : "text-orange-700"}
        />
        <MetricCard 
          title="Net Profit" 
          value={`$${netProfit.toLocaleString()}`} 
          subtext="Margin: 24%"
          trendValue="+8.5%"
          trend="up"
          icon={TrendingUp}
          colorClass={isDark ? "bg-indigo-500/10 text-indigo-400" : theme === 'grey' ? 'bg-[#d6d3d1]/30 text-[#44403c]' : "bg-indigo-50 text-indigo-600"}
          valueColor={isDark ? "text-indigo-400" : theme === 'grey' ? 'text-[#44403c]' : "text-indigo-700"}
        />
      </div>

      {/* Sales Transactions & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Sales Activity Card */}
        <div className={`p-8 rounded-3xl shadow-sm border flex flex-col ${getCardStyle()}`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`font-bold text-xl ${getTextStyle('value')}`}>Recent Sales</h3>
            <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${isDark ? 'bg-indigo-900/50 text-indigo-300' : theme === 'grey' ? 'bg-[#e7e5e4] text-[#44403c]' : 'bg-indigo-50 text-indigo-600'}`}>Today</span>
          </div>
          <div className="space-y-4 flex-1">
            {recentSales.map((sale) => (
              <div key={sale.id} className={`flex items-center justify-between p-3 rounded-xl transition-colors ${
                isDark ? 'hover:bg-slate-700' : theme === 'grey' ? 'hover:bg-[#f5f5f4]' : 'hover:bg-slate-50'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    sale.type === 'Dine-in' ? 'bg-blue-100 text-blue-600' : 
                    sale.type === 'Delivery' ? 'bg-orange-100 text-orange-600' : 'bg-purple-100 text-purple-600'
                  }`}>
                    {sale.type === 'Dine-in' ? <User size={16} /> : sale.type === 'Delivery' ? <ShoppingBag size={16} /> : <DollarSign size={16} />}
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${getTextStyle('value')}`}>{sale.item}</p>
                    <div className="flex items-center text-xs text-slate-400">
                      <Clock size={12} className="mr-1" />
                      {sale.time}
                    </div>
                  </div>
                </div>
                <div className={`font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  +${sale.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          <button className={`mt-6 w-full py-2 rounded-xl text-sm font-medium transition-colors ${
             isDark 
               ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
               : theme === 'grey'
                  ? 'bg-[#e7e5e4] text-[#44403c] hover:bg-[#d6d3d1]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
           }`}>
             View All Transactions
           </button>
        </div>

        {/* Main Line Chart (Spans 2 columns) */}
        <div className={`lg:col-span-2 p-8 rounded-3xl shadow-sm border ${getCardStyle()}`}>
          <div className="flex items-center justify-between mb-8">
            <div>
                <h3 className={`font-bold text-xl ${getTextStyle('value')}`}>Revenue vs Costs</h3>
                <p className={`text-sm ${getTextStyle('subtext')}`}>Daily financial performance</p>
            </div>
            <select className={`border text-sm rounded-lg p-2 outline-none cursor-pointer ${
              isDark 
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-700' 
                : theme === 'grey'
                  ? 'bg-[#fafaf9] border-[#d6d3d1] text-[#44403c] hover:bg-[#e7e5e4]'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#e5e7eb"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: isDark ? '#94a3b8' : '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: isDark ? '#94a3b8' : '#9ca3af', fontSize: 12}} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: isDark ? '#1e293b' : '#fff', 
                    borderRadius: '12px', 
                    border: isDark ? '1px solid #334155' : '1px solid #e2e8f0', 
                    color: isDark ? '#f8fafc' : '#000',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" name="Sales" />
                <Area type="monotone" dataKey="cost" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorCost)" name="Costs" />
                <Legend iconType="circle" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Bottom Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div className={`p-8 rounded-3xl shadow-sm border flex flex-col ${getCardStyle()}`}>
           <h3 className={`font-bold text-xl mb-2 ${getTextStyle('value')}`}>Cost Breakdown</h3>
           <p className={`text-sm mb-6 ${getTextStyle('subtext')}`}>Where is the money going?</p>
           <div className="flex-1 relative min-h-[250px]">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={categoryData}
                   cx="50%"
                   cy="50%"
                   innerRadius={70}
                   outerRadius={95}
                   paddingAngle={5}
                   dataKey="value"
                   cornerRadius={6}
                   stroke="none"
                 >
                   {categoryData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                 <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
               </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-12">
               <span className={`text-xs font-medium uppercase tracking-wide ${getTextStyle('subtext')}`}>Total</span>
               <span className={`text-2xl font-bold ${getTextStyle('value')}`}>$14.5k</span>
             </div>
           </div>
        </div>

        {/* AI Teaser */}
        <div className={`bg-gradient-to-br rounded-3xl shadow-xl p-8 text-white relative overflow-hidden group cursor-pointer hover:scale-[1.01] transition-transform duration-300 flex flex-col justify-center ${theme === 'grey' ? 'from-[#57534e] to-[#292524] shadow-[#a8a29e]/50' : 'from-indigo-700 to-violet-900 shadow-indigo-500/20'}`} onClick={() => onNavigate(AppView.INSIGHTS)}>
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl group-hover:opacity-15 transition-opacity"></div>
            <div className="relative z-10">
              <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 inline-block mb-6">
                  <BrainCircuit size={32} className="text-white/80" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Smart Insight Detected</h3>
              <p className="text-white/80 max-w-xl text-lg leading-relaxed mb-8">
                "Food ingredient costs increased 21% at Westside Grill. Switching suppliers can save approximately <span className="font-bold text-white border-b border-white/40 pb-0.5">$420 per month</span>."
              </p>
              
              <button 
                className={`whitespace-nowrap bg-white px-6 py-3 rounded-xl font-bold transition-colors shadow-lg flex items-center w-fit ${theme === 'grey' ? 'text-[#44403c] hover:bg-[#e7e5e4]' : 'text-indigo-900 hover:bg-indigo-50'}`}
              >
                View Full Insights
                <ArrowRight size={18} className="ml-2" />
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};