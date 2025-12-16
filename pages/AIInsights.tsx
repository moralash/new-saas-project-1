import React, { useState } from 'react';
import { Sparkles, TrendingDown, AlertCircle, ArrowUpRight, Zap, Loader2, TrendingUp, X, CheckCircle2 } from 'lucide-react';
import { Expense, Insight, Theme } from '../types';
import { INITIAL_INSIGHTS } from '../constants';
import { generateCostInsights } from '../services/geminiService';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart as RechartsBarChart, Bar, Cell } from 'recharts';

interface AIInsightsProps {
  expenses: Expense[];
}

export const AIInsights: React.FC<AIInsightsProps> = ({ expenses }) => {
  const [insights, setInsights] = useState<Insight[]>(INITIAL_INSIGHTS);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');
  const [showModal, setShowModal] = useState(false);
  const [generatedInsights, setGeneratedInsights] = useState<Insight[]>([]);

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
      alert("Failed to generate insights. Check API configuration.");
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

  const InsightCard = ({ insight, minimal = false }: { insight: Insight, minimal?: boolean }) => {
    const isAnomaly = insight.type === 'anomaly';
    const isRevenue = insight.type === 'revenue';
    
    let icon = <Zap size={24} />;
    let bgColor = 'bg-white';
    let borderColor = 'border-stone-200';
    let iconBg = 'bg-indigo-50 text-indigo-600';
    let titleColor = 'text-stone-900';

    if (isAnomaly) {
      icon = <AlertCircle size={24} />;
      bgColor = 'bg-red-50/50';
      borderColor = 'border-red-100';
      iconBg = 'bg-red-100 text-red-600';
      titleColor = 'text-red-900';
    } else if (isRevenue) {
      icon = <TrendingUp size={24} />;
      bgColor = 'bg-emerald-50/50';
      borderColor = 'border-emerald-100';
      iconBg = 'bg-emerald-100 text-emerald-600';
      titleColor = 'text-emerald-900';
    }

    if (minimal) {
      return (
        <div className={`p-4 rounded-xl border ${bgColor} ${borderColor} mb-3`}>
           <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg shrink-0 ${iconBg}`}>
                {React.cloneElement(icon as React.ReactElement<any>, { size: 18 })}
              </div>
              <div>
                 <h4 className={`font-bold text-sm ${titleColor}`}>{insight.title}</h4>
                 <p className="text-xs text-stone-600 mt-1">{insight.description}</p>
                 {insight.potentialSaving && (
                   <div className="mt-2 text-xs font-bold text-emerald-600">
                      Potential Saving: ${insight.potentialSaving}
                   </div>
                 )}
              </div>
           </div>
        </div>
      );
    }

    return (
      <div className={`p-6 rounded-2xl border ${bgColor} ${borderColor} shadow-sm transition-all hover:shadow-md hover:scale-[1.01] duration-200`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-xl ${iconBg}`}>
              {icon}
            </div>
            <div>
              <h3 className={`font-bold text-lg ${titleColor}`}>{insight.title}</h3>
              <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wide text-stone-500 mt-1">
                 <span className="bg-white/60 px-2 py-0.5 rounded-md border border-stone-200/50">{insight.type}</span>
                 <span>Confidence: {insight.confidence}%</span>
              </div>
            </div>
          </div>
          {(insight.potentialSaving || insight.metric) && (
            <div className="text-right">
              <p className="text-xs text-stone-500 uppercase font-semibold mb-0.5">{insight.potentialSaving ? 'Potential Saving' : 'Impact'}</p>
              <p className={`text-xl font-bold ${isAnomaly ? 'text-red-600' : 'text-emerald-600'}`}>
                {insight.potentialSaving ? `$${insight.potentialSaving}/mo` : insight.metric}
              </p>
            </div>
          )}
        </div>
        
        <p className="text-stone-700 leading-relaxed text-base mb-5 pl-1">
          {insight.description}
        </p>

        <div className="flex space-x-3">
          <button className="text-sm font-semibold text-stone-700 bg-white border border-stone-200 px-4 py-2 rounded-lg hover:bg-stone-50 flex items-center shadow-sm">
            View Details <ArrowUpRight size={16} className="ml-2 text-stone-400" />
          </button>
          <button className="text-sm font-medium text-stone-400 px-4 py-2 hover:text-stone-600">
            Dismiss
          </button>
        </div>
      </div>
    );
  };

  // Mock Forecast Data
  const forecastData = [
    { day: '1', actual: 120, predicted: 125 },
    { day: '5', actual: 150, predicted: 160 },
    { day: '10', actual: 180, predicted: 175 },
    { day: '15', actual: 200, predicted: 210 },
    { day: '20', actual: 160, predicted: 170 },
    { day: '25', actual: 250, predicted: 240 },
    { day: '30', actual: null, predicted: 260 },
  ];
  
  // Mock Menu Data
  const menuData = [
    { name: 'Spicy Tuna', profit: 4500, sales: 6200 },
    { name: 'Pasta', profit: 3200, sales: 4000 },
    { name: 'Burger', profit: 2800, sales: 5500 },
    { name: 'Salad', profit: 2100, sales: 2500 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-indigo-900 text-white p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold flex items-center mb-2">
            <Sparkles className="text-indigo-300 mr-3" fill="currentColor" />
            AI Cost Intelligence
          </h1>
          <p className="text-indigo-200 text-lg max-w-2xl leading-relaxed">
            Our AI analyzes your {expenses.length} expense records and sales data to find hidden profit opportunities.
          </p>
        </div>
        <div className="flex flex-col items-end relative z-10">
           <span className="text-xs text-indigo-300 mb-2 font-medium bg-indigo-800/50 px-3 py-1 rounded-full">Updated: {lastUpdated}</span>
           <button 
             onClick={handleGenerate}
             className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold shadow-xl hover:bg-indigo-50 transition-all active:scale-95 flex items-center"
           >
             <Sparkles className="mr-2" size={18} />
             Generate Insights
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Insights Column */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-stone-800 mb-4 flex items-center">
            <Zap className="mr-2 text-indigo-600" /> Actionable Insights
          </h2>
          {insights.map((insight, idx) => (
            <InsightCard key={insight.id || idx} insight={insight} />
          ))}
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          
          {/* Menu Success Analysis */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100">
             <h3 className="font-bold text-stone-900 mb-1">Most Successful Items</h3>
             <p className="text-xs text-stone-500 mb-4">Ranked by Net Profit</p>
             <div className="h-48">
               <ResponsiveContainer width="100%" height="100%">
                 <RechartsBarChart data={menuData} layout="vertical" margin={{left: 20}}>
                   <XAxis type="number" hide />
                   <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px'}} />
                   <Bar dataKey="profit" fill="#818cf8" radius={[0, 4, 4, 0]} barSize={20}>
                     {menuData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={index === 0 ? '#4f46e5' : '#818cf8'} />
                     ))}
                   </Bar>
                   <text x={0} y={0} dy={16} textAnchor="end" fill="#666" transform="rotate(-90)" />
                 </RechartsBarChart>
               </ResponsiveContainer>
             </div>
             <div className="space-y-3 mt-2">
                {menuData.slice(0,3).map((item, i) => (
                  <div key={item.name} className="flex justify-between items-center text-sm">
                    <span className="flex items-center text-stone-600">
                      <span className="w-5 text-stone-400 font-medium">{i+1}.</span> 
                      {item.name}
                    </span>
                    <span className="font-bold text-stone-800">${item.profit.toLocaleString()}</span>
                  </div>
                ))}
             </div>
          </div>

          {/* Forecast Card */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100">
            <h3 className="font-bold text-stone-900 mb-2">Cost Forecast</h3>
            <p className="text-xs text-stone-500 mb-4">Projected vs Actual Spend</p>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData}>
                   <defs>
                    <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#818CF8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#818CF8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" hide />
                  <Tooltip />
                  <Area type="monotone" dataKey="predicted" stroke="#818CF8" fill="url(#colorPred)" strokeDasharray="3 3" strokeWidth={2} />
                  <Area type="monotone" dataKey="actual" stroke="#4F46E5" fill="none" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Savings Summary */}
          <div className="bg-emerald-500 rounded-3xl text-white shadow-xl shadow-emerald-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Potential Savings</h3>
              <div className="p-2 bg-white/20 rounded-lg">
                <TrendingDown className="text-white" size={20} />
              </div>
            </div>
            <div className="text-4xl font-bold mb-2">$10.2k</div>
            <p className="text-emerald-50 text-sm opacity-90 leading-relaxed">
              Annual projected savings if all recommendations are applied.
            </p>
            <button className="w-full mt-4 bg-white text-emerald-600 py-2 rounded-xl text-sm font-bold hover:bg-emerald-50">
              View Roadmap
            </button>
          </div>
        </div>
      </div>

      {/* Generation Modal - Glass Design */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
           <div className="bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[80vh] flex flex-col animate-in fade-in zoom-in-95">
              <div className="p-6 border-b border-gray-100/50 flex justify-between items-center bg-gray-50/50">
                 <h3 className="font-bold text-xl text-gray-900 flex items-center">
                    <Sparkles className="mr-2 text-indigo-500" size={20} />
                    AI Analysis Result
                 </h3>
                 {!loading && (
                   <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                     <X size={20} />
                   </button>
                 )}
              </div>
              
              <div className="p-6 overflow-y-auto flex-1">
                 {loading ? (
                   <div className="flex flex-col items-center justify-center h-64 space-y-4">
                      <div className="relative">
                         <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                         <div className="absolute inset-0 flex items-center justify-center">
                           <Sparkles className="text-indigo-600 animate-pulse" size={20} />
                         </div>
                      </div>
                      <p className="text-gray-600 font-medium">Analyzing financial patterns...</p>
                      <p className="text-xs text-gray-400">Processing {expenses.length} expense records</p>
                   </div>
                 ) : (
                   <div className="space-y-4">
                      <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100/50 text-indigo-800 text-sm mb-4">
                         Analysis complete! We found <strong>{generatedInsights.length}</strong> new strategic opportunities for your business.
                      </div>
                      {generatedInsights.map((insight, idx) => (
                        <InsightCard key={idx} insight={insight} minimal />
                      ))}
                   </div>
                 )}
              </div>

              {!loading && (
                <div className="p-4 border-t border-gray-100/50 bg-gray-50/50 flex justify-end space-x-3">
                   <button 
                     onClick={() => setShowModal(false)}
                     className="px-4 py-2 text-gray-600 hover:bg-gray-200/50 rounded-xl font-medium transition-colors"
                   >
                     Discard
                   </button>
                   <button 
                     onClick={applyInsights}
                     className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 flex items-center"
                   >
                     <CheckCircle2 size={18} className="mr-2" />
                     Apply to Dashboard
                   </button>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};