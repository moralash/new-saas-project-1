import React, { useState } from 'react';
import { Star, MessageSquare, Filter, ThumbsUp, ThumbsDown, Sparkles, Loader2, X } from 'lucide-react';
import { Feedback, Theme } from '../types';
import { MOCK_FEEDBACK } from '../constants';
import { generateFeedbackSummary } from '../services/geminiService';

interface FeedbackProps {
  theme: Theme;
  selectedOutletId?: string;
}

export const FeedbackPage: React.FC<FeedbackProps> = ({ theme, selectedOutletId }) => {
  const [reviews] = useState<Feedback[]>(MOCK_FEEDBACK);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  
  const isDark = theme === 'dark';
  
  // Filter reviews
  const filteredReviews = selectedOutletId
    ? reviews.filter(r => r.outletId === selectedOutletId)
    : reviews;

  // Theme helpers
  const containerClass = isDark ? 'bg-slate-800 border-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] border-[#e7e5e4]' : 'bg-white border-slate-200';
  const textClass = isDark ? 'text-white' : theme === 'grey' ? 'text-[#292524]' : 'text-slate-900';
  const subTextClass = isDark ? 'text-slate-400' : theme === 'grey' ? 'text-[#78716c]' : 'text-slate-500';

  const handleGenerateSummary = async () => {
    setShowSummaryModal(true);
    setLoading(true);
    try {
      // Generate summary based on filtered reviews
      const result = await generateFeedbackSummary(filteredReviews);
      setSummary(result);
    } catch (e) {
      setSummary("Failed to generate summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${textClass}`}>Customer Feedback</h1>
          <p className={`${subTextClass}`}>Monitor reviews and sentiment across {selectedOutletId ? 'this outlet' : 'all outlets'}.</p>
        </div>
        <button 
          onClick={handleGenerateSummary}
          className={`px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg transition-all flex items-center ${
            theme === 'grey' ? 'bg-[#57534e] text-white hover:bg-[#44403c]' : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          <Sparkles size={16} className="mr-2" />
          AI Summary
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <div key={review.id} className={`p-6 rounded-2xl border shadow-sm transition-all hover:shadow-md ${containerClass}`}>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${isDark ? 'bg-slate-700 text-slate-300' : 'bg-indigo-100 text-indigo-700'}`}>
                    {review.customerName.charAt(0)}
                  </div>
                  <div>
                    <h3 className={`font-bold ${textClass}`}>{review.customerName}</h3>
                    <div className="flex items-center text-xs space-x-2">
                      <span className={`${subTextClass}`}>{review.date}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                        review.source === 'Google' ? 'bg-blue-100 text-blue-700' :
                        review.source === 'Yelp' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {review.source}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} 
                    />
                  ))}
                </div>
              </div>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                "{review.comment}"
              </p>
            </div>
          ))
        ) : (
          <div className={`p-12 text-center rounded-2xl border border-dashed ${isDark ? 'border-slate-700 text-slate-500' : 'border-slate-300 text-slate-500'}`}>
             No feedback found for this selection.
          </div>
        )}
      </div>

      {/* Summary Modal - Glass Design */}
      {showSummaryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95">
            <div className="p-6 border-b border-gray-100/50 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-bold text-lg text-gray-900 flex items-center">
                <Sparkles className="mr-2 text-indigo-500" size={18} />
                AI Sentiment Analysis
              </h3>
              {!loading && (
                <button onClick={() => setShowSummaryModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={20} />
                </button>
              )}
            </div>
            <div className="p-6 min-h-[200px] flex items-center justify-center">
              {loading ? (
                <div className="text-center">
                  <Loader2 className="animate-spin text-indigo-600 mx-auto mb-3" size={32} />
                  <p className="text-gray-500 text-sm">Analyzing customer sentiment...</p>
                </div>
              ) : (
                <div className="text-gray-800 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: summary }} />
              )}
            </div>
             {!loading && (
               <div className="bg-gray-50/50 p-4 border-t border-gray-100/50 text-right">
                  <button onClick={() => setShowSummaryModal(false)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">Close</button>
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
};