import React, { useState } from 'react';
import { ChefHat, Lock, Mail, ArrowRight, Loader2, ArrowLeft, Briefcase, User, AlertCircle } from 'lucide-react';
import * as api from '../services/api';

interface LoginProps {
  onLogin: (role: 'Owner' | 'Manager') => void;
  onBack: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('owner@costiq.com');
  const [password, setPassword] = useState('password');
  const [loginRole, setLoginRole] = useState<'Owner' | 'Manager'>('Owner');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await api.login(email, password);
      // Login successful - JWT token is stored automatically by api.login()
      onLogin(response.role as 'Owner' | 'Manager');
    } catch (err: any) {
      console.error('Login error:', err);
      if (err.response?.status === 401) {
        setError('Invalid email or password');
      } else if (err.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Make sure the backend is running.');
      } else {
        setError('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-sky-900 p-4 relative selection:bg-sky-500 selection:text-white">

      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-6 left-6 text-sky-100 hover:text-white flex items-center text-sm font-medium transition-colors z-10 bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10 hover:bg-black/40"
      >
        <ArrowLeft size={16} className="mr-2" />
        Back to Home
      </button>

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500">

        {/* Header Section */}
        <div className="p-8 text-center border-b border-white/10 bg-white/5">
          <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/30 mx-auto mb-6 transform rotate-3 hover:rotate-6 transition-transform">
            <ChefHat className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Welcome to CostIQ</h1>
          <p className="text-sky-200 text-sm">Restaurant Intelligence & Cost Management</p>
        </div>

        {/* Role Toggle */}
        <div className="px-8 pt-6 pb-2">
          <div className="flex bg-black/30 rounded-xl p-1 border border-white/10">
            <button
              type="button"
              onClick={() => { setLoginRole('Owner'); setEmail('owner@costiq.com'); setError(null); }}
              className={`flex-1 flex items-center justify-center py-2.5 rounded-lg text-sm font-bold transition-all ${loginRole === 'Owner' ? 'bg-sky-600 text-white shadow-lg' : 'text-sky-300 hover:text-white hover:bg-white/5'}`}
            >
              <Briefcase size={16} className="mr-2" /> Owner
            </button>
            <button
              type="button"
              onClick={() => { setLoginRole('Manager'); setEmail('staff@costiq.com'); setError(null); }}
              className={`flex-1 flex items-center justify-center py-2.5 rounded-lg text-sm font-bold transition-all ${loginRole === 'Manager' ? 'bg-sky-600 text-white shadow-lg' : 'text-sky-300 hover:text-white hover:bg-white/5'}`}
            >
              <User size={16} className="mr-2" /> Staff Portal
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mx-8 mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center text-red-200 text-sm">
            <AlertCircle size={18} className="mr-2 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* Form Section */}
        <div className="p-8 pt-4">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-sky-200 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-3.5 text-sky-400 group-focus-within:text-white transition-colors" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/20 border border-sky-500/30 rounded-xl py-3 pl-12 pr-4 text-white placeholder-sky-400/30 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                  placeholder="name@restaurant.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-sky-200 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-3.5 text-sky-400 group-focus-within:text-white transition-colors" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/20 border border-sky-500/30 rounded-xl py-3 pl-12 pr-4 text-white placeholder-sky-400/30 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-sky-200 cursor-pointer hover:text-white transition-colors">
                <input type="checkbox" className="mr-2 rounded border-sky-500/50 bg-black/20 text-sky-500 focus:ring-offset-0 focus:ring-sky-500" />
                Remember me
              </label>
              <a href="#" className="text-sky-300 hover:text-white font-medium transition-colors">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-sky-900/50 flex items-center justify-center transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  {loginRole === 'Owner' ? 'Sign In as Owner' : 'Access Staff Portal'}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials Hint */}
          <div className="mt-4 p-3 bg-sky-500/10 border border-sky-500/20 rounded-xl text-center">
            <p className="text-sky-300 text-xs">
              <span className="font-semibold">Demo:</span> {loginRole === 'Owner' ? 'owner@costiq.com' : 'staff@costiq.com'} / password
            </p>
          </div>
        </div>

        {/* Footer - Restricted Access Message */}
        <div className="p-4 text-center bg-black/20 border-t border-white/5">
          <p className="text-sky-200/60 text-xs">
            {loginRole === 'Owner' ? 'Administrative Access Required.' : 'Authorized Personnel Only.'}
          </p>
        </div>
      </div>
    </div>
  );
};