import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { Expense, Outlet, Theme } from '../types';
import { chatWithBusinessAI } from '../services/geminiService';

interface AIChatBotProps {
  expenses: Expense[];
  outlets: Outlet[];
  theme: Theme;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export const AIChatBot: React.FC<AIChatBotProps> = ({ expenses, outlets, theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hi! I'm your CostIQ assistant. Ask me anything about your sales, expenses, or how to improve margins!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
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
      const responseText = await chatWithBusinessAI(inputValue, { expenses, outlets });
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

  const isDark = theme === 'dark';

  // Styles based on theme
  const containerClass = isDark ? 'bg-slate-900 border-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] border-[#d6d3d1]' : 'bg-white border-indigo-100';
  const headerClass = isDark ? 'bg-indigo-900/50 border-slate-700' : theme === 'grey' ? 'bg-[#57534e]' : 'bg-indigo-600';
  const chatBgClass = isDark ? 'bg-slate-950' : theme === 'grey' ? 'bg-[#e7e5e4]' : 'bg-slate-50';
  const inputBgClass = isDark ? 'bg-slate-800 border-slate-700 text-white' : theme === 'grey' ? 'bg-white border-[#d6d3d1] text-[#292524]' : 'bg-white border-slate-200 text-stone-800';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className={`mb-4 w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl border flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300 ${containerClass}`}>
          {/* Header */}
          <div className={`p-4 flex items-center justify-between text-white ${headerClass}`}>
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-white/20 rounded-lg">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-bold text-sm">Business Assistant</h3>
                <p className="text-[10px] opacity-80 flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1"></span> Online
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-lg transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${chatBgClass}`}>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                  msg.sender === 'user' 
                    ? `${theme === 'grey' ? 'bg-[#78716c]' : 'bg-indigo-600'} text-white rounded-tr-none` 
                    : `${isDark ? 'bg-slate-800 text-slate-200' : 'bg-white text-stone-800 border border-stone-100'} rounded-tl-none shadow-sm`
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className={`rounded-2xl rounded-tl-none p-3 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
                  <Loader2 size={16} className="animate-spin text-indigo-500" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className={`p-3 border-t ${isDark ? 'border-slate-800 bg-slate-900' : theme === 'grey' ? 'bg-[#f5f5f4] border-[#d6d3d1]' : 'border-slate-100 bg-white'}`}>
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about sales, costs..."
                className={`flex-1 px-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${inputBgClass}`}
              />
              <button 
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className={`p-2 text-white rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${theme === 'grey' ? 'bg-[#57534e]' : 'bg-indigo-600'}`}
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className={`group flex items-center justify-center w-14 h-14 text-white rounded-full shadow-lg transition-all hover:scale-110 active:scale-95 ${theme === 'grey' ? 'bg-[#57534e] shadow-[#78716c]/40 hover:bg-[#44403c]' : 'bg-indigo-600 shadow-indigo-600/40 hover:bg-indigo-700'}`}
        >
          <Sparkles size={24} className="group-hover:animate-pulse" />
        </button>
      )}
    </div>
  );
};