
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2, Sparkles, RefreshCw } from 'lucide-react';
import { Expense, Outlet, Theme } from '../types';
import { chatWithBusinessAI } from '../services/geminiService';

interface AIChatBotProps {
  expenses: Expense[];
  outlets: Outlet[];
  menu?: any[];
  inventory?: any[];
  staff?: any[];
  theme: Theme;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export const AIChatBot: React.FC<AIChatBotProps> = ({ expenses, outlets, menu, inventory, staff, theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! I'm your CostIQ assistant. How can I help you optimize your restaurant's performance today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    if (isOpen) {
        setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const responseText = await chatWithBusinessAI(inputValue, { expenses, outlets, menu, inventory, staff });
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClear = () => {
      setMessages([{
        id: 'welcome',
        sender: 'ai',
        text: "Chat cleared. What else can I help you with?",
        timestamp: new Date()
      }]);
  };

  const isDark = theme === 'dark';

  // Dynamic Theme Classes
  const containerClass = isDark 
    ? 'bg-[#0f172a] border-slate-700 shadow-cyan-900/20' 
    : theme === 'grey' 
    ? 'bg-[#fafaf9] border-[#d6d3d1] shadow-2xl' 
    : 'bg-white border-white/50 shadow-[0_20px_50px_rgba(0,0,0,0.1)]';

  const headerGradient = isDark 
    ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700' 
    : theme === 'grey' 
    ? 'bg-[#e7e5e4] border-b border-[#d6d3d1] text-[#44403c]'
    : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg';

  const chatBgClass = isDark 
    ? 'bg-[#020617]' 
    : theme === 'grey' 
    ? 'bg-[#f5f5f4]' 
    : 'bg-slate-50';

  const userBubbleClass = isDark 
    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/20' 
    : theme === 'grey'
    ? 'bg-[#78350f] text-white shadow-md'
    : 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-indigo-200 shadow-lg';

  const aiBubbleClass = isDark
    ? 'bg-[#1e293b] text-slate-200 border border-slate-700'
    : theme === 'grey'
    ? 'bg-white text-[#44403c] border border-[#d6d3d1] shadow-sm'
    : 'bg-white text-slate-700 border border-slate-100 shadow-md';

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className={`mb-6 w-96 sm:w-[26rem] h-[600px] rounded-3xl border flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 zoom-in-95 duration-300 origin-bottom-right shadow-2xl ${containerClass}`}>
          
          {/* Header */}
          <div className={`p-5 flex items-center justify-between shrink-0 relative overflow-hidden ${headerGradient}`}>
            {/* Background decoration for header */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
            
            <div className="flex items-center space-x-3 relative z-10">
              <div className={`p-2 rounded-xl backdrop-blur-sm ${isDark ? 'bg-white/10' : theme === 'grey' ? 'bg-[#d6d3d1]/50' : 'bg-white/20'}`}>
                <Bot size={24} className={theme === 'grey' ? 'text-[#44403c]' : 'text-white'} />
              </div>
              <div>
                <h3 className={`font-bold text-lg leading-tight ${theme === 'grey' ? 'text-[#44403c]' : 'text-white'}`}>CostIQ Intelligence</h3>
                <div className="flex items-center text-xs opacity-80 mt-0.5">
                  <span className={`w-2 h-2 rounded-full mr-1.5 animate-pulse ${theme === 'grey' ? 'bg-emerald-600' : 'bg-emerald-400'}`}></span>
                  <span className={theme === 'grey' ? 'text-[#44403c]' : 'text-white'}>Online & Ready</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-1 relative z-10">
                <button 
                    onClick={handleClear} 
                    className={`p-2 rounded-lg transition-colors ${theme === 'grey' ? 'hover:bg-[#d6d3d1]/50 text-[#44403c]' : 'hover:bg-white/20 text-white'}`}
                    title="Clear Chat"
                >
                    <RefreshCw size={18} />
                </button>
                <button 
                    onClick={() => setIsOpen(false)} 
                    className={`p-2 rounded-lg transition-colors ${theme === 'grey' ? 'hover:bg-[#d6d3d1]/50 text-[#44403c]' : 'hover:bg-white/20 text-white'}`}
                >
                    <X size={22} />
                </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className={`flex-1 overflow-y-auto p-5 space-y-6 ${chatBgClass} scroll-smooth`}>
            {messages.map((msg, index) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 fade-in duration-500`}
              >
                {msg.sender === 'ai' && (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mr-3 mt-1 shadow-sm ${isDark ? 'bg-slate-700' : 'bg-white border'}`}>
                        <Sparkles size={14} className={isDark ? 'text-cyan-400' : 'text-indigo-500'} />
                    </div>
                )}
                
                <div className={`max-w-[80%] rounded-2xl px-5 py-3.5 text-[15px] leading-relaxed relative ${
                  msg.sender === 'user' 
                    ? `${userBubbleClass} rounded-br-none` 
                    : `${aiBubbleClass} rounded-tl-none`
                }`}>
                  {msg.text}
                </div>

                {msg.sender === 'user' && (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-3 mt-1 shadow-sm ${isDark ? 'bg-slate-700' : 'bg-white border'}`}>
                        <User size={14} className={isDark ? 'text-slate-300' : 'text-slate-600'} />
                    </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start animate-in fade-in duration-300">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mr-3 mt-1 shadow-sm ${isDark ? 'bg-slate-700' : 'bg-white border'}`}>
                    <Sparkles size={14} className={isDark ? 'text-cyan-400' : 'text-indigo-500'} />
                </div>
                <div className={`rounded-2xl rounded-tl-none px-5 py-4 ${aiBubbleClass} flex items-center space-x-1.5`}>
                  <div className="w-2 h-2 rounded-full bg-current opacity-40 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-current opacity-40 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-current opacity-40 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className={`p-4 ${isDark ? 'bg-[#0f172a] border-t border-slate-700' : theme === 'grey' ? 'bg-[#f5f5f4] border-t border-[#d6d3d1]' : 'bg-white border-t border-slate-100'}`}>
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className={`flex items-center space-x-2 p-1.5 rounded-2xl border transition-shadow focus-within:shadow-md ${
                  isDark 
                    ? 'bg-[#1e293b] border-slate-600 focus-within:border-cyan-500/50' 
                    : theme === 'grey'
                    ? 'bg-white border-[#d6d3d1] focus-within:border-[#78350f]'
                    : 'bg-slate-50 border-slate-200 focus-within:border-indigo-300'
              }`}
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask anything..."
                className={`flex-1 px-4 py-3 bg-transparent text-base focus:outline-none ${isDark ? 'text-white placeholder-slate-500' : 'text-slate-800 placeholder-slate-400'}`}
              />
              <button 
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className={`p-3 rounded-xl transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                    !inputValue.trim() ? 'opacity-50' : 'hover:scale-105'
                } ${
                    theme === 'grey' 
                    ? 'bg-[#78350f] text-white hover:bg-[#92400e]' 
                    : isDark 
                    ? 'bg-cyan-600 text-white hover:bg-cyan-500 shadow-lg shadow-cyan-900/20' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'
                }`}
              >
                <Send size={20} className={inputValue.trim() ? "fill-current" : ""} />
              </button>
            </form>
            <div className={`text-center mt-2 text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                AI can make mistakes. Verify important financial data.
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className={`group flex items-center justify-center w-16 h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 animate-in zoom-in slide-in-from-bottom-4 ${
              theme === 'grey' 
              ? 'bg-[#78350f] text-white hover:bg-[#92400e] border-2 border-white' 
              : isDark
              ? 'bg-cyan-600 text-white hover:bg-cyan-500 border-2 border-[#0f172a] shadow-cyan-900/50'
              : 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white border-4 border-white/20 hover:shadow-indigo-500/40'
          }`}
        >
          <Sparkles size={28} className="group-hover:animate-pulse" strokeWidth={2.5} />
          {/* Notification Badge Simulation */}
          <span className="absolute top-0 right-0 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
          </span>
        </button>
      )}
    </div>
  );
};
