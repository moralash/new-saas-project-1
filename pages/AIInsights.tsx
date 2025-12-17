import React, { useState } from 'react';
import { Sparkles, TrendingDown, AlertCircle, ArrowUpRight, Zap, Loader2, TrendingUp, X, CheckCircle2, Eye, Stars, Scroll } from 'lucide-react';
import { Expense, Insight, Theme } from '../types';
import { INITIAL_INSIGHTS } from '../constants';
import { generateCostInsights } from '../services/geminiService';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart as RechartsBarChart, Bar, Cell, RadialBarChart, RadialBar, Legend } from 'recharts';

interface AIInsightsProps {
  expenses: Expense[];
  theme?: Theme;
}

const InsightCard: React.FC<{ insight: Insight; minimal?: boolean; theme?: Theme }> = ({ insight, minimal = false, theme = 'dark' }) => {
  const isAnomaly = insight.type === 'anomaly';
  const isRevenue = insight.type === 'revenue';
  const isDark = theme !== 'light' && theme !== 'grey';
  
  let icon = <Stars size={24} />;
  
  // Default Dark Styles (Ocean Blue)
  let bgColor = 'bg-[#0f172a]';
  let borderColor = 'border-[#1e293b]';
  let iconBg = 'bg-cyan-900/30 text-cyan-400';
  let titleColor = 'text-slate-100';
  let descColor = 'text-slate-300';
  let shadowColor = 'shadow-cyan-900/10';

  // Light/Grey overrides
  if (theme === 'light') {
    bgColor = 'bg-white';
    borderColor = 'border-rose-100';
    iconBg = 'bg-rose-50 text-rose-500';
    titleColor = 'text-slate-800';
    descColor = 'text-slate-600';
    shadowColor = 'shadow-rose-100';
  } else if (theme === 'grey') {
    bgColor = 'bg-white';
    borderColor = 'border-[#d6d3d1]'; // Stone 300
    iconBg = 'bg-[#e7e5e4] text-[#78350f]'; // Stone 200, Amber 900
    titleColor = 'text-[#44403c]'; // Stone 700
    descColor = 'text-[#78716c]'; // Stone 500
    shadowColor = 'shadow-sm';
  }

  if (isAnomaly) {
    icon = <AlertCircle size={24} />;
    if (isDark) {
      bgColor = 'bg-red-950/20';
      borderColor = 'border-red-900/50';
      iconBg = 'bg-red-900/30 text-red-400';
      titleColor = 'text-red-200';
      shadowColor = 'shadow-red-900/20';
    } else {
      // Light/Grey alert styles
      bgColor = 'bg-red-50';
      borderColor = 'border-red-100';
      iconBg = 'bg-white text-red-500';
      titleColor = 'text-red-900';
      descColor = 'text-red-700';
    }
  } else if (isRevenue) {
    icon = <TrendingUp size={24} />;
    if (isDark) {
      bgColor = 'bg-emerald-950/20';
      borderColor = 'border-emerald-900/50';
      iconBg = 'bg-emerald-900/30 text-emerald-400';
      titleColor = 'text-emerald-200';
      shadowColor = 'shadow-emerald-900/20';
    } else {
      // Light/Grey revenue styles
      bgColor = 'bg-emerald-50';
      borderColor = 'border-emerald-100';
      iconBg = 'bg-white text-emerald-500';
      titleColor = 'text-emerald-900';
      descColor = 'text-emerald-700';
    }
  }

  if (minimal) {
    return (
      <div className={`p-4 rounded-xl border ${bgColor} ${borderColor} mb-3 backdrop-blur-sm`}>
         <div className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg shrink-0 ${iconBg}`}>
              {React.cloneElement(icon as React.ReactElement<any>, { size: 18 })}
            </div>
            <div>
               <h4 className={`font-bold text-sm ${titleColor} ${theme === 'light' ? 'font-serif' : 'font-magical'}`}>{insight.title}</h4>
               <p className={`text-xs mt-1 italic ${descColor}`}>"{insight.description}"</p>
               {insight.potentialSaving && (
                 <div className="mt-2 text-xs font-bold text-emerald-500 border border-emerald-500/30 px-2 py-1 rounded inline-block bg-white/50">
                    Potential Savings: ${insight.potentialSaving}
                 </div>
               )}
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-2xl border ${bgColor} ${borderColor} shadow-lg ${shadowColor} transition-all hover:scale-[1.01] duration-300 relative overflow-hidden group`}>
      {/* Ocean Shine Effect - Only in Dark Mode */}
      {isDark && <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-colors"></div>}
      
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-xl ${iconBg} shadow-inner`}>
            {icon}
          </div>
          <div>
            <h3 className={`font-bold text-xl ${titleColor} ${theme === 'light' ? 'font-serif' : 'font-magical'}`}>{insight.title}</h3>
            <div className={`flex items-center space-x-2 text-xs font-semibold uppercase tracking-wide mt-1 ${theme === 'light' ? 'text-slate-400' : theme === 'grey' ? 'text-[#a8a29e]' : 'text-slate-500'}`}>
               <span className={`px-2 py-0.5 rounded border ${isDark ? 'bg-[#020617] border-[#334155]' : 'bg-white border-slate-200'}`}>{insight.type}</span>
               <span className="flex items-center"><Eye size={10} className="mr-1" /> Confidence: {insight.confidence}%</span>
            </div>
          </div>
        </div>
        {(insight.potentialSaving || insight.metric) && (
          <div className="text-right">
            <p className={`text-xs uppercase font-semibold mb-0.5 tracking-widest ${theme === 'light' ? 'text-slate-400' : theme === 'grey' ? 'text-[#a8a29e]' : 'text-slate-500'}`}>{insight.potentialSaving ? 'Estimated Saving' : 'Impact'}</p>
            <p className={`text-2xl font-bold font-serif ${isAnomaly ? 'text-red-400' : 'text-emerald-400'}`}>
              {insight.potentialSaving ? `$${insight.potentialSaving}` : insight.metric}
            </p>
          </div>
        )}
      </div>
      
      <p className={`leading-relaxed text-lg mb-6 pl-1 font-serif italic opacity-90 border-l-2 pl-4 ${descColor} ${isDark ? 'border-cyan-500/30' : 'border-slate-300'}`}>
        "{insight.description}"
      </p>

      <div className="flex space-x-3">
        <button className={`text-sm font-bold px-5 py-2.5 rounded-lg flex items-center shadow-sm transition-all ${
          isDark 
            ? 'text-cyan-400 bg-[#1e293b] border border-cyan-900 hover:bg-cyan-900/30' 
            : theme === 'grey'
            ? 'bg-[#e7e5e4] text-[#44403c] border border-[#d6d3d1] hover:bg-[#d6d3d1]'
            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
        }`}>
          View Details <ArrowUpRight size={16} className="ml-2" />
        </button>
      </div>
    </div>
  );
};

export const AIInsights: React.FC<AIInsightsProps> = ({ expenses, theme = 'dark' }) => {
  const [insights, setInsights] = useState<Insight[]>(INITIAL_INSIGHTS);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');
  const [showModal, setShowModal] = useState(false);
  const [generatedInsights, setGeneratedInsights] = useState<Insight[]>([]);

  const isDark = theme !== 'light' && theme !== 'grey';

  const handleGenerate = async () => {
    setShowModal(true);
    setLoading(true);
    try {
      const newInsights = await generateCostInsights(expenses);
      if (newInsights && newInsights.length > 0) {
        setGeneratedInsights(newInsights);
      }
    } catch (err) {
      console.error(err);
      alert("The connection to AI is unstable. Check API configuration.");
      setShowModal(false);
    } finally {
      setLoading(false);
    }
  };

  const applyInsights = () => {
    setInsights(generatedInsights);
    setLastUpdated(new Date().toLocaleTimeString());
    setShowModal(false);
  };

  // Mock Data
  const forecastData = [
    { day: '1', actual: 120, predicted: 125 },
    { day: '5', actual: 150, predicted: 160 },
    { day: '10', actual: 180, predicted: 175 },
    { day: '15', actual: 200, predicted: 210 },
    { day: '20', actual: 160, predicted: 170 },
    { day: '25', actual: 250, predicted: 240 },
    { day: '30', actual: null, predicted: 260 },
  ];
  
  const menuData = [
    { name: 'Spicy Tuna', profit: 4500, fill: '#06b6d4' },
    { name: 'Pasta', profit: 3200, fill: '#8b5cf6' },
    { name: 'Burger', profit: 2800, fill: '#3b82f6' },
    { name: 'Salad', profit: 2100, fill: '#10b981' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header - The Insight Deck */}
      <div className={`flex flex-col md:flex-row justify-between items-start md:items-end gap-6 p-8 rounded-3xl relative overflow-hidden shadow-2xl ${
        isDark 
          ? 'bg-[#0f172a] border border-[#1e293b] shadow-cyan-900/20' 
          : theme === 'light'
          ? 'bg-gradient-to-br from-[#fffcf7] to-white border border-rose-100 shadow-rose-100/50'
          : 'bg-[#fafaf9] border border-[#d6d3d1]'
      }`}>
        {/* Animated Background (Dark Mode only) */}
        {isDark && (
          <>
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] -mr-20 -mt-20 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] -ml-20 -mb-20"></div>
          </>
        )}
        
        <div className="relative z-10">
          <h1 className={`text-4xl font-bold flex items-center mb-3 ${
            isDark ? 'text-cyan-50 font-magical drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]' : theme === 'light' ? 'text-slate-800 font-serif' : 'text-[#44403c] font-sans'
          }`}>
            <Sparkles className={`mr-3 ${isDark ? 'text-cyan-400' : theme === 'light' ? 'text-rose-500' : 'text-[#78350f]'}`} fill="currentColor" size={32} />
            AI Cost Intelligence
          </h1>
          <p className={`text-lg max-w-2xl leading-relaxed font-serif ${isDark ? 'text-slate-400' : theme === 'grey' ? 'text-[#78716c]' : 'text-slate-500'}`}>
            Advanced analytics analyzing {expenses.length} records to identify cost saving opportunities.
          </p>
        </div>
        <div className="flex flex-col items-end relative z-10">
           <span className={`text-xs mb-2 font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${
             isDark 
               ? 'text-cyan-400 bg-cyan-900/20 border-cyan-800' 
               : 'text-[#78716c] bg-[#e7e5e4] border-[#d6d3d1]'
           }`}>Last Updated: {lastUpdated}</span>
           <button 
             onClick={handleGenerate}
             className={`px-8 py-3.5 rounded-xl font-bold transition-all hover:-translate-y-1 active:scale-95 flex items-center group ${
               isDark 
                 ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                 : theme === 'light'
                 ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-xl shadow-rose-200'
                 : 'bg-[#78350f] text-white shadow-sm hover:bg-[#92400e]'
             }`}
           >
             <Eye className="mr-2 group-hover:animate-pulse" size={20} />
             Generate Analysis
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Insights Column */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className={`text-2xl font-bold mb-4 flex items-center pb-2 border-b ${
            isDark ? 'font-magical text-cyan-400 border-[#1e293b]' : 'font-serif text-slate-800 border-slate-200'
          }`}>
            <Scroll className="mr-3" /> Key Insights
          </h2>
          {insights.map((insight, idx) => (
            <InsightCard key={insight.id || idx} insight={insight} theme={theme} />
          ))}
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          
          {/* Menu Success Analysis */}
          <div className={`p-6 rounded-3xl shadow-lg border ${
            isDark ? 'bg-[#0f172a] border-[#1e293b]' : 'bg-white border-slate-100'
          }`}>
             <h3 className={`font-bold mb-1 text-lg ${isDark ? 'font-magical text-cyan-50' : 'font-serif text-slate-900'}`}>Top Menu Items</h3>
             <p className="text-xs text-slate-500 mb-4 uppercase tracking-widest">Ranked by Profit Margin</p>
             <div className="h-48 relative">
               <ResponsiveContainer width="100%" height="100%">
                 <RadialBarChart 
                    cx="50%" 
                    cy="50%" 
                    innerRadius="30%" 
                    outerRadius="100%" 
                    barSize={10} 
                    data={menuData}
                 >
                   <RadialBar
                     label={{ position: 'insideStart', fill: isDark ? '#fff' : '#000' }}
                     background={{ fill: isDark ? '#1e293b' : '#f1f5f9' }}
                     dataKey="profit"
                   />
                   <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{right: 0}} />
                   <Tooltip contentStyle={{backgroundColor: isDark ? '#0f172a' : '#fff', borderColor: isDark ? '#334155' : '#e2e8f0', borderRadius: '8px'}} />
                 </RadialBarChart>
               </ResponsiveContainer>
             </div>
          </div>

          {/* Forecast Card */}
          <div className={`p-6 rounded-3xl shadow-lg border ${
            isDark ? 'bg-[#0f172a] border-[#1e293b]' : 'bg-white border-slate-100'
          }`}>
            <h3 className={`font-bold mb-2 text-lg ${isDark ? 'font-magical text-cyan-50' : 'font-serif text-slate-900'}`}>Cost Forecast</h3>
            <p className="text-xs text-slate-500 mb-4 uppercase tracking-widest">Projected vs Actual</p>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData}>
                   <defs>
                    <linearGradient id="colorPredMagical" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isDark ? "#06b6d4" : "#f43f5e"} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={isDark ? "#06b6d4" : "#f43f5e"} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" hide />
                  <Tooltip contentStyle={{backgroundColor: isDark ? '#0f172a' : '#fff', borderColor: isDark ? '#334155' : '#e2e8f0', borderRadius: '8px', color: isDark ? '#f1f5f9' : '#000'}} />
                  <Area type="monotone" dataKey="predicted" stroke={isDark ? "#06b6d4" : "#f43f5e"} fill="url(#colorPredMagical)" strokeDasharray="3 3" strokeWidth={2} />
                  <Area type="monotone" dataKey="actual" stroke={isDark ? "#8b5cf6" : "#64748b"} fill="none" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Savings Summary */}
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 rounded-3xl text-white shadow-xl shadow-emerald-900/30 p-6 border border-emerald-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-[50px]"></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <h3 className="font-magical font-bold text-lg text-emerald-100">Savings Opportunity</h3>
              <div className="p-2 bg-emerald-500/20 rounded-lg border border-emerald-500/30">
                <TrendingDown className="text-emerald-300" size={20} />
              </div>
            </div>
            <div className="text-4xl font-bold mb-2 font-serif text-emerald-300 relative z-10">$10.2k</div>
            <p className="text-emerald-200/70 text-sm leading-relaxed relative z-10">
              Annual projected savings based on AI recommendations.
            </p>
            <button className="w-full mt-4 bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 py-2 rounded-xl text-sm font-bold hover:bg-emerald-500/30 transition-colors relative z-10">
              View Recommendations
            </button>
          </div>
        </div>
      </div>

      {/* Generation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
           <div className={`border rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[80vh] flex flex-col animate-in fade-in zoom-in-95 relative ${
             isDark ? 'bg-[#0f172a] border-cyan-800' : 'bg-white border-slate-200'
           }`}>
              
              <div className={`p-6 border-b flex justify-between items-center ${isDark ? 'border-[#1e293b] bg-[#1e293b]' : 'border-slate-100 bg-slate-50'}`}>
                 <h3 className={`font-bold text-2xl flex items-center ${isDark ? 'font-magical text-cyan-400' : 'font-serif text-slate-800'}`}>
                    <Sparkles className="mr-2" size={24} />
                    Generating Insights
                 </h3>
                 {!loading && (
                   <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-red-500">
                     <X size={24} />
                   </button>
                 )}
              </div>
              
              <div className="p-8 overflow-y-auto flex-1">
                 {loading ? (
                   <div className="flex flex-col items-center justify-center h-64 space-y-6">
                      <div className="relative">
                         {/* Crystal Ball Animation */}
                         <div className={`w-24 h-24 rounded-full bg-gradient-to-br border shadow-xl animate-pulse flex items-center justify-center ${
                           isDark 
                             ? 'from-cyan-500/30 to-blue-600/30 border-white/20 shadow-cyan-500/50'
                             : 'from-rose-100 to-indigo-100 border-white shadow-indigo-200'
                         }`}>
                            <Sparkles className={isDark ? "text-white" : "text-indigo-500"} size={32} />
                         </div>
                      </div>
                      <p className={`font-serif text-lg italic animate-pulse ${isDark ? 'text-cyan-200' : 'text-slate-600'}`}>Analyzing financial data...</p>
                   </div>
                 ) : (
                   <div className="space-y-4">
                      <div className={`p-4 rounded-xl border text-sm mb-4 font-medium flex items-center ${
                        isDark ? 'bg-cyan-900/10 border-cyan-800 text-cyan-400' : 'bg-emerald-50 border-emerald-100 text-emerald-700'
                      }`}>
                         <Sparkles size={16} className="mr-2" />
                         Analysis Complete! AI has identified <strong>{generatedInsights.length}</strong> key areas for optimization.
                      </div>
                      {generatedInsights.map((insight, idx) => (
                        <InsightCard key={idx} insight={insight} minimal theme={theme} />
                      ))}
                   </div>
                 )}
              </div>

              {!loading && (
                <div className={`p-4 border-t flex justify-end space-x-3 ${isDark ? 'border-[#1e293b] bg-[#1e293b]' : 'border-slate-100 bg-slate-50'}`}>
                   <button 
                     onClick={() => setShowModal(false)}
                     className={`px-6 py-2 rounded-xl font-medium transition-colors ${
                       isDark ? 'text-slate-400 hover:bg-white/5' : 'text-slate-500 hover:bg-white border border-slate-200'
                     }`}
                   >
                     Cancel
                   </button>
                   <button 
                     onClick={applyInsights}
                     className={`px-8 py-2 rounded-xl font-bold flex items-center transition-all ${
                       isDark 
                         ? 'bg-cyan-600 text-white hover:bg-cyan-500'
                         : 'bg-slate-900 text-white hover:bg-slate-800'
                     }`}
                   >
                     <CheckCircle2 size={18} className="mr-2" />
                     View Dashboard
                   </button>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};