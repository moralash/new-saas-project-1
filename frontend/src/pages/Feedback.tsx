import React, { useState, useMemo, useEffect } from 'react';
import { Star, MessageSquare, Filter, ThumbsUp, ThumbsDown, Sparkles, Loader2, X, TrendingUp, Users, Search, MoreHorizontal, Reply, CheckCircle, Feather } from 'lucide-react';
import { Feedback, Theme } from '../types';
import { MOCK_FEEDBACK } from '../constants';
import { generateFeedbackSummary } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip as RechartsTooltip, YAxis, CartesianGrid } from 'recharts';
import * as api from '../services/api';

interface FeedbackProps {
   theme: Theme;
   selectedOutletId?: string;
}

const COLORS = ['#f43f5e', '#f59e0b', '#fbbf24', '#818cf8', '#10b981']; // 1 to 5 stars colors

export const FeedbackPage: React.FC<FeedbackProps> = ({ theme, selectedOutletId }) => {
   const [reviews, setReviews] = useState<Feedback[]>(MOCK_FEEDBACK);
   const [showSummaryModal, setShowSummaryModal] = useState(false);
   const [summary, setSummary] = useState('');
   const [loading, setLoading] = useState(false);
   const [filterRating, setFilterRating] = useState<number | 'All'>('All');

   // Load feedback from API
   useEffect(() => {
      const loadFeedback = async () => {
         try {
            const data = await api.getFeedback(selectedOutletId);
            if (data && data.length > 0) {
               const transformed: Feedback[] = data.map((f: any) => ({
                  id: f.id,
                  outletId: f.outlet_id,
                  customerName: f.customer_name || 'Anonymous',
                  rating: f.rating || 3,
                  comment: f.comment || '',
                  date: f.date,
                  source: f.source || 'Direct'
               }));
               setReviews(transformed);
            }
         } catch (error) {
            console.error('Failed to load feedback from API:', error);
         }
      };
      loadFeedback();
   }, [selectedOutletId]);

   const isDark = theme !== 'light';

   // Filter reviews
   const filteredReviews = useMemo(() => {
      let data = selectedOutletId ? reviews.filter(r => r.outletId === selectedOutletId) : reviews;
      if (filterRating !== 'All') {
         data = data.filter(r => Math.round(r.rating) === filterRating);
      }
      return data;
   }, [selectedOutletId, reviews, filterRating]);

   // Stats Calculation
   const stats = useMemo(() => {
      const total = filteredReviews.length;
      const avg = total > 0 ? (filteredReviews.reduce((acc, r) => acc + r.rating, 0) / total).toFixed(1) : '0.0';

      // Rating Distribution
      const distribution = [0, 0, 0, 0, 0];
      filteredReviews.forEach(r => {
         const idx = Math.max(0, Math.min(4, Math.round(r.rating) - 1));
         distribution[idx]++;
      });

      const chartData = distribution.map((count, i) => ({ name: `${i + 1} Stars`, value: count }));

      // Source Distribution
      const sources: Record<string, number> = {};
      filteredReviews.forEach(r => { sources[r.source] = (sources[r.source] || 0) + 1; });
      const sourceData = Object.entries(sources).map(([name, value]) => ({ name, value }));

      return { total, avg, chartData, sourceData };
   }, [filteredReviews]);

   // Theme helpers
   const containerClass = 'bg-[#151020] border border-[#3e3052] shadow-[0_0_20px_rgba(0,0,0,0.3)]';
   const textClass = 'text-[#e2d1c3]';
   const subTextClass = 'text-[#94a3b8]';
   const headerTextClass = 'text-[#d4af37] font-magical';

   const handleGenerateSummary = async () => {
      setShowSummaryModal(true);
      setLoading(true);
      try {
         const result = await generateFeedbackSummary(filteredReviews);
         setSummary(result);
      } catch (e) {
         setSummary("Failed to generate summary.");
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

         {/* Header Area */}
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
               <h1 className={`text-3xl font-bold tracking-tight ${headerTextClass} flex items-center`}>
                  <Feather className="mr-3" /> Customer Feedback
               </h1>
               <p className={`${subTextClass} mt-1 font-serif italic`}>Reviews and ratings from your customers.</p>
            </div>
            <div className="flex items-center gap-3">
               <button
                  onClick={handleGenerateSummary}
                  className={`px-6 py-3 rounded-xl text-sm font-bold shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all active:scale-95 hover:-translate-y-0.5 flex items-center bg-[#a855f7] text-white hover:bg-[#9333ea]`}
               >
                  <Sparkles size={18} className="mr-2 animate-pulse" />
                  Generate AI Summary
               </button>
            </div>
         </div>

         {/* Dashboard Stats */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Score Card */}
            <div className={`p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden group ${containerClass}`}>
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-[#d4af37]/20 transition-all"></div>
               <div>
                  <p className={`text-sm font-bold uppercase tracking-widest opacity-60 mb-2 text-[#d4af37]`}>Reputation Score</p>
                  <div className="flex items-end gap-3">
                     <span className={`text-6xl font-black ${textClass} font-magical`}>{stats.avg}</span>
                     <div className="flex flex-col mb-2">
                        <div className="flex text-[#fbbf24] mb-1">
                           {[...Array(5)].map((_, i) => (
                              <Star key={i} size={18} fill="currentColor" className={i < Math.round(Number(stats.avg)) ? "" : "text-[#3e3052]"} />
                           ))}
                        </div>
                        <span className={`text-xs font-bold ${subTextClass}`}>Based on {stats.total} reviews</span>
                     </div>
                  </div>
               </div>
               <div className="mt-8">
                  <div className="flex items-center gap-2 mb-2">
                     <span className={`text-xs font-bold text-[#10b981]`}>+0.3 vs last month</span>
                     <TrendingUp size={14} className="text-[#10b981]" />
                  </div>
                  <div className="w-full h-1.5 bg-[#1a1a2e] rounded-full overflow-hidden">
                     <div className="h-full bg-[#d4af37] rounded-full shadow-[0_0_10px_#d4af37]" style={{ width: `${(Number(stats.avg) / 5) * 100}%` }}></div>
                  </div>
               </div>
            </div>

            {/* Distribution Chart */}
            <div className={`p-6 rounded-3xl flex flex-col ${containerClass}`}>
               <h3 className={`font-bold mb-4 font-magical ${textClass}`}>Rating Breakdown</h3>
               <div className="flex-1 min-h-[160px]">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={stats.chartData} layout="vertical" margin={{ left: 0, right: 20 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={50} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', backgroundColor: '#1a1a2e', borderColor: '#d4af37', color: '#e2d1c3' }} />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                           {stats.chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index]} />
                           ))}
                        </Bar>
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Source Breakdown */}
            <div className={`p-6 rounded-3xl flex flex-col ${containerClass}`}>
               <h3 className={`font-bold mb-4 font-magical ${textClass}`}>Sources</h3>
               <div className="flex-1 min-h-[160px] flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                        <Pie
                           data={stats.sourceData}
                           cx="50%"
                           cy="50%"
                           innerRadius={50}
                           outerRadius={70}
                           paddingAngle={5}
                           dataKey="value"
                           cornerRadius={4}
                           stroke="none"
                        >
                           {stats.sourceData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={['#6366f1', '#ec4899', '#10b981', '#f59e0b'][index % 4]} />
                           ))}
                        </Pie>
                        <RechartsTooltip contentStyle={{ borderRadius: '8px', backgroundColor: '#1a1a2e', borderColor: '#d4af37', color: '#e2d1c3' }} />
                     </PieChart>
                  </ResponsiveContainer>
               </div>
               <div className="flex justify-center gap-4 text-xs font-bold opacity-70">
                  {stats.sourceData.map((s, i) => (
                     <div key={s.name} className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ['#6366f1', '#ec4899', '#10b981', '#f59e0b'][i % 4] }}></div>
                        <span className={subTextClass}>{s.name}</span>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Filters & Actions */}
         <div className={`p-4 rounded-2xl flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#1a1a2e] border border-[#3e3052]`}>
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
               {['All', 5, 4, 3, 2, 1].map((rating) => (
                  <button
                     key={rating}
                     onClick={() => setFilterRating(rating as any)}
                     className={`px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap border ${filterRating === rating
                           ? 'bg-[#d4af37] text-[#1a1a2e] border-[#d4af37]'
                           : 'text-[#94a3b8] hover:bg-[#3e3052] border-transparent'
                        }`}
                  >
                     {rating === 'All' ? 'All Reviews' : `${rating} Stars`}
                  </button>
               ))}
            </div>
            <div className="relative w-full sm:w-64">
               <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#d4af37]" />
               <input
                  type="text"
                  placeholder="Search comments..."
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#3e3052] bg-[#0f0518] text-[#e2d1c3] focus:outline-none focus:border-[#d4af37] text-sm`}
               />
            </div>
         </div>

         {/* Reviews Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.length > 0 ? (
               filteredReviews.map((review, idx) => (
                  <div
                     key={review.id}
                     className={`p-6 rounded-3xl transition-all hover:-translate-y-1 group flex flex-col ${containerClass}`}
                     style={{ animationDelay: `${idx * 100}ms` }}
                  >
                     <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center space-x-3">
                           <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl shadow-inner bg-[#1a1a2e] border border-[#3e3052] text-[#d4af37]`}>
                              {review.customerName.charAt(0)}
                           </div>
                           <div>
                              <h3 className={`font-bold text-base ${textClass}`}>{review.customerName}</h3>
                              <div className="flex items-center text-xs space-x-2 mt-0.5">
                                 <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase tracking-wider bg-[#3e3052] text-[#94a3b8]`}>
                                    {review.source}
                                 </span>
                                 <span className={`${subTextClass}`}>• {review.date}</span>
                              </div>
                           </div>
                        </div>
                        <button className={`p-2 rounded-full hover:bg-[#3e3052] transition-colors ${subTextClass}`}>
                           <MoreHorizontal size={18} />
                        </button>
                     </div>

                     {/* Star Rating */}
                     <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                           <Star
                              key={i}
                              size={16}
                              fill="currentColor"
                              className={i < review.rating ? "text-[#fbbf24]" : "text-[#3e3052]"}
                           />
                        ))}
                        <span className={`text-xs font-bold ml-2 ${subTextClass}`}>
                           {review.rating >= 4 ? 'Positive' : review.rating === 3 ? 'Neutral' : 'Critical'}
                        </span>
                     </div>

                     <p className={`text-sm leading-relaxed mb-6 flex-1 font-serif italic text-[#e2d1c3]`}>
                        "{review.comment}"
                     </p>

                     {/* Actions Footer */}
                     <div className={`pt-4 mt-auto border-t border-[#3e3052] flex items-center justify-between`}>
                        <div className="flex space-x-2">
                           <button className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors hover:bg-[#3e3052] text-[#94a3b8]`}>
                              <ThumbsUp size={14} /> <span>Helpful</span>
                           </button>
                           <button className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors hover:bg-[#3e3052] text-[#94a3b8]`}>
                              <MessageSquare size={14} /> <span>Comment</span>
                           </button>
                        </div>
                        <button className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors bg-[#1a1a2e] text-[#d4af37] border border-[#3e3052] hover:bg-[#3e3052]`}>
                           <Reply size={14} /> <span>Reply</span>
                        </button>
                     </div>
                  </div>
               ))
            ) : (
               <div className={`col-span-full p-16 text-center rounded-3xl border-2 border-dashed border-[#3e3052] flex flex-col items-center justify-center text-[#94a3b8]`}>
                  <MessageSquare size={48} className="mb-4 opacity-20" />
                  <p className="text-lg font-medium">No reviews match your filters.</p>
                  <button onClick={() => setFilterRating('All')} className="mt-2 text-[#d4af37] font-bold hover:underline">Clear Filters</button>
               </div>
            )}
         </div>

         {/* Summary Modal */}
         {showSummaryModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
               <div className={`w-full max-w-lg rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.2)] overflow-hidden animate-in zoom-in-95 border border-[#a855f7]/30 bg-[#151020]`}>
                  <div className={`p-6 border-b border-[#3e3052] flex justify-between items-center bg-[#1a1a2e]`}>
                     <h3 className={`font-bold text-lg flex items-center font-magical text-[#e2d1c3]`}>
                        <Sparkles className="mr-2 text-[#a855f7]" size={18} />
                        Sentiment Analysis
                     </h3>
                     {!loading && (
                        <button onClick={() => setShowSummaryModal(false)} className={`transition-colors ${subTextClass} hover:text-red-500`}>
                           <X size={20} />
                        </button>
                     )}
                  </div>
                  <div className="p-8 min-h-[240px] flex items-center justify-center">
                     {loading ? (
                        <div className="text-center">
                           <Loader2 className="animate-spin text-[#a855f7] mx-auto mb-4" size={40} />
                           <p className={`${subTextClass} font-medium`}>Analyzing customer sentiment...</p>
                        </div>
                     ) : (
                        <div className={`prose prose-sm max-w-none prose-invert text-[#e2d1c3] font-serif`}>
                           <div dangerouslySetInnerHTML={{ __html: summary }} />
                        </div>
                     )}
                  </div>
                  {!loading && (
                     <div className={`p-4 border-t border-[#3e3052] text-right bg-[#1a1a2e]`}>
                        <button onClick={() => setShowSummaryModal(false)} className="px-6 py-2.5 bg-[#a855f7] text-white rounded-xl text-sm font-bold hover:bg-[#9333ea] transition-all shadow-lg shadow-[#a855f7]/20">Close</button>
                     </div>
                  )}
               </div>
            </div>
         )}
      </div>
   );
};