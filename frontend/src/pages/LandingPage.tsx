import React, { useState } from 'react';
import { ChefHat, ArrowRight, TrendingUp, Zap, Shield, CheckCircle, BarChart3, Globe, Lock, Play, X, Check, Smartphone, LayoutDashboard, Sparkles, DollarSign, Users, AlertCircle, Activity } from 'lucide-react';

interface LandingPageProps {
  onLoginClick: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [pricingCycle, setPricingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fffcf9] text-slate-800 font-sans selection:bg-rose-200 selection:text-rose-900">
      
      {/* --- Navbar --- */}
      <nav className="fixed top-0 w-full z-40 border-b border-rose-100/50 bg-[#fffcf9]/80 backdrop-blur-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-rose-500/20 group-hover:rotate-6 transition-transform duration-300">
              <ChefHat className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">CostIQ</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-lg font-bold text-slate-600">
            <button onClick={() => scrollToSection('features')} className="hover:text-rose-600 transition-colors focus:outline-none">Features</button>
            <button onClick={() => scrollToSection('how-it-works')} className="hover:text-rose-600 transition-colors focus:outline-none">How it Works</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-rose-600 transition-colors focus:outline-none">Pricing</button>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={onLoginClick}
              className="px-5 py-2.5 text-base font-bold text-slate-600 hover:text-rose-600 transition-colors hidden sm:block"
            >
              Log In
            </button>
            <button 
              onClick={onLoginClick}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-900/10"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Gradients - Goldish/Pinkish White */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-rose-50/80 via-[#fffcf5] to-transparent pointer-events-none"></div>
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-amber-100/40 blur-[100px] rounded-full pointer-events-none mix-blend-multiply"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-rose-100/40 blur-[100px] rounded-full pointer-events-none mix-blend-multiply"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-white border border-rose-100 rounded-full px-4 py-1.5 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 hover:border-rose-200 shadow-sm transition-all cursor-default">
            <Sparkles size={14} className="text-amber-500 fill-amber-500" />
            <span className="text-sm font-bold text-slate-600 tracking-wide uppercase text-[10px]">AI Auto-Forecasting 2.0</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000 text-slate-900">
            Restaurant Intelligence, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-amber-500 to-rose-500 animate-gradient-x">Refined by AI.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto mb-8 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            Stop guessing your food costs. CostIQ is the elegant financial operating system designed for modern hospitality groups.
            <br className="hidden md:block" />
            Digitize invoices, optimize menus, and forecast profits with a platform as premium as your service.
          </p>

          {/* Feature Highlights / Information Pills */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
             <div className="flex items-center space-x-2 bg-white/60 border border-rose-100 px-4 py-2 rounded-full backdrop-blur-md shadow-sm text-slate-600">
                <CheckCircle size={16} className="text-emerald-500" />
                <span className="text-sm font-medium">Auto-Invoice Processing</span>
             </div>
             <div className="flex items-center space-x-2 bg-white/60 border border-rose-100 px-4 py-2 rounded-full backdrop-blur-md shadow-sm text-slate-600">
                <CheckCircle size={16} className="text-rose-500" />
                <span className="text-sm font-medium">Real-time COGS</span>
             </div>
             <div className="flex items-center space-x-2 bg-white/60 border border-rose-100 px-4 py-2 rounded-full backdrop-blur-md shadow-sm text-slate-600">
                <CheckCircle size={16} className="text-amber-500" />
                <span className="text-sm font-medium">Multi-Location Sync</span>
             </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            <button 
              onClick={onLoginClick}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-500 text-white font-bold text-lg hover:shadow-xl hover:shadow-rose-500/20 transition-all hover:scale-105 flex items-center justify-center"
            >
              Get Started Free
              <ArrowRight className="ml-2" size={20} />
            </button>
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:border-rose-200 hover:bg-rose-50/50 transition-all flex items-center justify-center group shadow-sm"
            >
              <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                 <Play size={14} fill="currentColor" />
              </div>
              Watch Demo
            </button>
          </div>

          {/* Constructed UI Mockup (No Image Dependencies) */}
          <div className="mt-20 relative max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
             <div className="absolute -inset-4 bg-gradient-to-r from-rose-200 via-amber-100 to-rose-200 rounded-[2.5rem] blur-xl opacity-40"></div>
             
             {/* The Dashboard Interface Simulation */}
             <div className="relative rounded-2xl border border-white/60 bg-white/80 backdrop-blur-xl overflow-hidden shadow-2xl group w-full aspect-[16/9] flex flex-col transition-all hover:scale-[1.01] duration-700">
                
                {/* Header Bar */}
                <div className="h-14 border-b border-rose-100/50 flex items-center px-6 justify-between bg-white/50 backdrop-blur-md">
                   <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                   </div>
                   <div className="flex space-x-4">
                      <div className="w-24 h-2 bg-slate-200 rounded-full opacity-50"></div>
                      <div className="w-16 h-2 bg-slate-200 rounded-full opacity-50"></div>
                   </div>
                   <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 font-bold text-xs">CQ</div>
                   </div>
                </div>

                {/* Dashboard Body */}
                <div className="flex-1 p-6 grid grid-cols-12 gap-6 bg-[#fffcf9]/80 overflow-hidden">
                   
                   {/* Sidebar Skeleton */}
                   <div className="hidden md:block col-span-2 space-y-3 pt-2">
                      <div className="w-full h-10 bg-rose-50 rounded-xl flex items-center px-3 mb-6"><div className="w-4 h-4 bg-rose-300 rounded mr-2"></div><div className="w-16 h-2 bg-rose-200 rounded"></div></div>
                      <div className="w-full h-8 bg-transparent flex items-center px-3"><div className="w-4 h-4 bg-slate-200 rounded mr-2"></div><div className="w-20 h-2 bg-slate-100 rounded"></div></div>
                      <div className="w-full h-8 bg-transparent flex items-center px-3"><div className="w-4 h-4 bg-slate-200 rounded mr-2"></div><div className="w-16 h-2 bg-slate-100 rounded"></div></div>
                      <div className="w-full h-8 bg-transparent flex items-center px-3"><div className="w-4 h-4 bg-slate-200 rounded mr-2"></div><div className="w-24 h-2 bg-slate-100 rounded"></div></div>
                   </div>

                   {/* Main Content Area */}
                   <div className="col-span-12 md:col-span-10 grid grid-cols-3 gap-6">
                      
                      {/* Metric Card 1 */}
                      <div className="col-span-1 h-32 rounded-2xl bg-white border border-rose-50 p-5 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
                         <div className="flex justify-between items-start">
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center"><DollarSign size={20}/></div>
                            <div className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full">+12.5%</div>
                         </div>
                         <div>
                            <div className="text-3xl font-bold text-slate-800">$24,500</div>
                            <div className="text-xs text-slate-400 mt-1 font-bold uppercase tracking-wide">Net Revenue</div>
                         </div>
                      </div>

                      {/* Metric Card 2 */}
                      <div className="col-span-1 h-32 rounded-2xl bg-white border border-rose-50 p-5 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 delay-75">
                         <div className="flex justify-between items-start">
                            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center"><Activity size={20}/></div>
                            <div className="text-xs font-bold text-amber-500 bg-amber-50 px-2 py-1 rounded-full">High</div>
                         </div>
                         <div>
                            <div className="text-3xl font-bold text-slate-800">85%</div>
                            <div className="text-xs text-slate-400 mt-1 font-bold uppercase tracking-wide">Efficiency Score</div>
                         </div>
                      </div>

                      {/* Metric Card 3 */}
                      <div className="col-span-1 h-32 rounded-2xl bg-white border border-rose-50 p-5 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 delay-150">
                         <div className="flex justify-between items-start">
                            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center"><AlertCircle size={20}/></div>
                            <div className="text-xs font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded-full">3 Alerts</div>
                         </div>
                         <div>
                            <div className="text-3xl font-bold text-slate-800">$420</div>
                            <div className="text-xs text-slate-400 mt-1 font-bold uppercase tracking-wide">Potential Savings</div>
                         </div>
                      </div>

                      {/* Big Chart Area */}
                      <div className="col-span-2 h-64 rounded-2xl bg-white border border-rose-50 p-6 shadow-sm relative overflow-hidden flex flex-col justify-between group-hover:shadow-md transition-shadow">
                         <div className="flex justify-between mb-4">
                            <div>
                               <div className="h-4 w-32 bg-slate-800 rounded mb-2"></div>
                               <div className="h-3 w-48 bg-slate-200 rounded"></div>
                            </div>
                            <div className="w-20 h-8 bg-slate-50 rounded-lg"></div>
                         </div>
                         <div className="flex items-end space-x-3 h-32 px-2">
                            {[35, 55, 45, 70, 60, 85, 75, 95, 65, 80, 90, 100].map((h, i) => (
                               <div key={i} className="flex-1 bg-gradient-to-t from-rose-400 to-amber-400 rounded-t-md opacity-80 hover:opacity-100 transition-opacity" style={{ height: `${h}%` }}></div>
                            ))}
                         </div>
                      </div>

                      {/* Side List */}
                      <div className="col-span-1 h-64 rounded-2xl bg-white border border-rose-50 p-5 shadow-sm space-y-4">
                         <div className="h-4 w-24 bg-slate-800 rounded mb-4"></div>
                         {[1,2,3,4].map(i => (
                            <div key={i} className="flex items-center space-x-3 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                               <div className={`w-8 h-8 rounded-lg ${i === 1 ? 'bg-rose-100' : i===2 ? 'bg-amber-100' : 'bg-slate-100'}`}></div>
                               <div className="flex-1 space-y-1.5">
                                  <div className="w-full h-2.5 bg-slate-200 rounded"></div>
                                  <div className="w-1/2 h-2 bg-slate-100 rounded"></div>
                               </div>
                            </div>
                         ))}
                      </div>

                   </div>
                </div>

                {/* Glass Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none"></div>
             </div>
          </div>
        </div>
      </section>

      {/* --- Trusted By --- */}
      <section className="py-10 border-y border-rose-100/50 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-bold text-rose-900/40 uppercase tracking-[0.2em] mb-8">Trusted by 500+ Fine Dining Groups</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 hover:opacity-80 transition-all duration-500 grayscale hover:grayscale-0">
             {['BistroOne', 'UrbanGrill', 'CoffeeHouse', 'PizzaCo', 'FusionKitchen'].map((brand) => (
                <span key={brand} className="text-xl font-bold font-serif text-slate-800 flex items-center space-x-2">
                   <Globe size={18} className="text-rose-500" /> <span>{brand}</span>
                </span>
             ))}
          </div>
        </div>
      </section>

      {/* --- Features Grid --- */}
      <section id="features" className="py-24 relative bg-[#faf8f5] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Everything you need to <br />run a profitable kitchen.</h2>
              <p className="text-slate-500 text-lg">Replace spreadsheets and guesswork with a unified operating system designed for modern hospitality groups.</p>
           </div>

           <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  icon: TrendingUp, 
                  color: 'text-rose-500 bg-rose-50', 
                  title: 'Real-time Analytics', 
                  desc: 'Track COGS, labor, and prime costs instantly. No more waiting for end-of-month reports.' 
                },
                { 
                  icon: Zap, 
                  color: 'text-amber-500 bg-amber-50', 
                  title: 'AI Anomaly Detection', 
                  desc: 'Our AI flags price spikes in invoices and unusual inventory usage automatically.' 
                },
                { 
                  icon: Globe, 
                  color: 'text-indigo-500 bg-indigo-50', 
                  title: 'Multi-Unit Management', 
                  desc: 'Manage one location or one hundred. Compare performance across your entire portfolio.' 
                },
                { 
                  icon: BarChart3, 
                  color: 'text-emerald-500 bg-emerald-50', 
                  title: 'Menu Engineering', 
                  desc: 'Identify your stars and dogs. Optimize menu pricing based on actual ingredient costs.' 
                },
                { 
                  icon: Lock, 
                  color: 'text-slate-500 bg-slate-100', 
                  title: 'Enterprise Security', 
                  desc: 'Bank-grade encryption and role-based access control to keep your financial data safe.' 
                },
                { 
                  icon: CheckCircle, 
                  color: 'text-rose-400 bg-rose-50', 
                  title: 'Invoice Automation', 
                  desc: 'Snap a photo of invoices. We digitize line items and map them to your GL codes.' 
                },
              ].map((feature, idx) => (
                <div key={idx} className="p-8 rounded-3xl bg-white border border-rose-100/50 shadow-[0_2px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_30px_rgba(244,63,94,0.1)] transition-all hover:-translate-y-1 group">
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${feature.color}`}>
                      <feature.icon size={26} />
                   </div>
                   <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                   <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* --- How It Works --- */}
      <section id="how-it-works" className="py-24 relative bg-white border-t border-rose-100/50 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">How CostIQ Works</h2>
              <p className="text-slate-500 text-lg max-w-2xl mx-auto">From messy receipts to actionable insights in three simple steps.</p>
           </div>
           
           <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connector Lines (Desktop) */}
              <div className="hidden md:block absolute top-12 left-1/3 w-1/3 h-0.5 bg-gradient-to-r from-transparent via-rose-200 to-transparent"></div>
              
              {[
                {
                  step: "01",
                  icon: Smartphone,
                  title: "Capture Data",
                  desc: "Snap photos of receipts or connect your POS. Our AI extracts every line item instantly."
                },
                {
                  step: "02",
                  icon: LayoutDashboard,
                  title: "AI Analysis",
                  desc: "We categorize expenses, track ingredient prices, and calculate real-time food costs."
                },
                {
                  step: "03",
                  icon: Zap,
                  title: "Optimize & Save",
                  desc: "Receive daily alerts on overspending and recommendations to improve your margins."
                }
              ].map((item, idx) => (
                <div key={idx} className="relative p-8 text-center rounded-3xl bg-[#fffcf9] border border-rose-100 z-10 hover:-translate-y-2 transition-transform duration-300 shadow-sm">
                   <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-2 border-rose-100 flex items-center justify-center text-sm font-bold text-rose-500 shadow-md">
                      {item.step}
                   </div>
                   <div className="w-16 h-16 mx-auto bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mb-6 mt-4">
                      <item.icon size={32} />
                   </div>
                   <h3 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h3>
                   <p className="text-slate-500">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* --- Pricing Section --- */}
      <section id="pricing" className="py-24 bg-[#faf8f5] relative scroll-mt-24 border-t border-rose-100/50">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Simple, Transparent Pricing</h2>
               <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                  <button 
                    onClick={() => setPricingCycle('monthly')}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${pricingCycle === 'monthly' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    Monthly
                  </button>
                  <button 
                    onClick={() => setPricingCycle('yearly')}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${pricingCycle === 'yearly' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    Yearly <span className="text-[10px] ml-1 text-rose-500 font-extrabold">(-20%)</span>
                  </button>
               </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
               {[
                 {
                   name: "Starter",
                   price: "49",
                   desc: "Perfect for single location cafes and food trucks.",
                   features: ["1 Location", "Basic Expense Tracking", "Monthly Reports", "Email Support"]
                 },
                 {
                   name: "Professional",
                   price: "129",
                   popular: true,
                   desc: "For growing restaurants needing real-time insights.",
                   features: ["Up to 5 Locations", "AI Invoice Processing", "Menu Engineering", "Real-time Alerts", "Priority Support"]
                 },
                 {
                   name: "Enterprise",
                   price: "299",
                   desc: "Advanced control for restaurant groups and chains.",
                   features: ["Unlimited Locations", "Custom API Integration", "Dedicated Success Manager", "Custom AI Models", "SSO & Audit Logs"]
                 }
               ].map((plan, idx) => (
                 <div key={idx} className={`relative p-8 rounded-3xl border flex flex-col transition-all ${plan.popular ? 'bg-white border-rose-200 shadow-2xl shadow-rose-900/5 scale-105 z-10' : 'bg-white border-slate-100 hover:border-rose-100 hover:shadow-lg'}`}>
                    {plan.popular && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-rose-500 to-amber-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg">
                        Most Popular
                      </div>
                    )}
                    <div className="mb-6">
                       <h3 className="text-xl font-bold mb-2 text-slate-900">{plan.name}</h3>
                       <p className="text-slate-500 text-sm h-10">{plan.desc}</p>
                    </div>
                    <div className="mb-6 flex items-baseline text-slate-900">
                       <span className="text-4xl font-bold">$</span>
                       <span className="text-5xl font-bold">{pricingCycle === 'yearly' ? Math.floor(Number(plan.price) * 0.8) : plan.price}</span>
                       <span className="text-slate-400 ml-2">/mo</span>
                    </div>
                    <button 
                      onClick={onLoginClick}
                      className={`w-full py-4 rounded-xl font-bold mb-8 transition-all hover:scale-105 active:scale-95 ${plan.popular ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg' : 'bg-rose-50 text-rose-900 hover:bg-rose-100'}`}
                    >
                      {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                    </button>
                    <ul className="space-y-4 flex-1">
                       {plan.features.map((feat, i) => (
                          <li key={i} className="flex items-start text-sm text-slate-600">
                             <Check size={16} className="text-emerald-500 mr-3 mt-0.5 shrink-0" />
                             {feat}
                          </li>
                       ))}
                    </ul>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- CTA Section --- */}
      <section className="py-24 px-6">
         <div className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-br from-rose-900 via-slate-900 to-slate-900 p-12 md:p-24 text-center relative overflow-hidden border border-white/20 shadow-2xl">
            <div className="absolute top-0 left-0 w-64 h-64 bg-rose-500/20 blur-[80px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-500/20 blur-[80px] rounded-full"></div>
            
            <div className="relative z-10">
               <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to optimize your margins?</h2>
               <p className="text-rose-100 text-lg mb-10 max-w-2xl mx-auto">Join thousands of restaurateurs who have increased their bottom line by 15% in their first month with CostIQ.</p>
               <button 
                  onClick={onLoginClick}
                  className="px-10 py-5 rounded-2xl bg-white text-rose-900 font-bold text-xl hover:bg-rose-50 transition-all hover:scale-105 shadow-xl"
               >
                  Start Your Free Trial
               </button>
               <p className="mt-6 text-sm text-rose-200/60 opacity-80">No credit card required • Cancel anytime</p>
            </div>
         </div>
      </section>

      {/* --- Footer --- */}
      <footer className="border-t border-rose-100 bg-[#fffcf9] pt-16 pb-8">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-16">
               <div className="col-span-1 md:col-span-1">
                  <div className="flex items-center space-x-2 mb-6">
                     <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                       <ChefHat className="text-white" size={20} />
                     </div>
                     <span className="text-lg font-bold text-slate-900">CostIQ</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">
                     The operating system for modern restaurants. Smarter data, better decisions, higher profits.
                  </p>
               </div>
               
               {[
                 { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
                 { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Contact'] },
                 { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Security'] }
               ].map((col, idx) => (
                 <div key={idx}>
                    <h4 className="font-bold mb-6 text-slate-900">{col.title}</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                       {col.links.map(link => (
                          <li key={link}><a href="#" className="hover:text-rose-600 transition-colors">{link}</a></li>
                       ))}
                    </ul>
                 </div>
               ))}
            </div>
            <div className="pt-8 border-t border-rose-100 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
               <p>© 2024 CostIQ Inc. All rights reserved.</p>
               <div className="flex space-x-6 mt-4 md:mt-0">
                  <Globe size={16} className="hover:text-slate-600 cursor-pointer" />
                  <Shield size={16} className="hover:text-slate-600 cursor-pointer" />
               </div>
            </div>
         </div>
      </footer>

      {/* --- Video Modal --- */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4 animate-in fade-in duration-300" onClick={() => setIsVideoOpen(false)}>
           <div className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20" onClick={e => e.stopPropagation()}>
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-white/20 transition-colors"
              >
                 <X size={24} />
              </button>
              <div className="w-full h-full bg-slate-900">
                 <iframe 
                   width="100%" 
                   height="100%" 
                   src="https://www.youtube.com/embed/hBMOl82m6mQ?autoplay=1&mute=1&loop=1&playlist=hBMOl82m6mQ" 
                   title="CostIQ Dashboard Demo" 
                   frameBorder="0" 
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                   allowFullScreen
                   className="w-full h-full"
                 ></iframe>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};