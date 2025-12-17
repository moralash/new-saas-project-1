
import React, { useState, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Receipt, 
  CreditCard, 
  PieChart, 
  BrainCircuit, 
  Store, 
  Settings, 
  Menu, 
  Bell, 
  ChevronDown,
  ChefHat,
  LogOut,
  X,
  ShoppingBag,
  MessageSquare,
  Users,
  Check,
  Info,
  AlertCircle,
  Sparkles,
  Scroll,
  Map,
  Feather,
  Sun,
  Moon,
  Monitor,
  Plus,
  TrendingUp,
  DollarSign,
  Coffee,
  Activity,
  Home,
  Package
} from 'lucide-react';
import { AppView, Outlet, Theme } from '../types';
import { OUTLETS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  selectedOutlet: Outlet | null;
  onSelectOutlet: (outlet: Outlet | null) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  onLogout: () => void;
  userRole: 'Owner' | 'Manager' | 'Accountant'; 
}

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'High Cost Detected', message: 'Unusual labor spike at Westside Grill.', time: '10 min ago', type: 'alert' },
  { id: 2, title: 'New Review', message: '5-star review received for Downtown Bistro.', time: '1 hour ago', type: 'success' },
  { id: 3, title: 'Forecast Updated', message: 'Sales forecast for tomorrow looks promising.', time: '2 hours ago', type: 'info' },
  { id: 4, title: 'Inventory Alert', message: 'Wine stock critical at Airport Express.', time: '5 hours ago', type: 'alert' },
];

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentView, 
  onChangeView, 
  selectedOutlet, 
  onSelectOutlet,
  theme,
  setTheme,
  onLogout,
  userRole
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showOutletMenu, setShowOutletMenu] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getThemeBackground = () => {
    if (theme === 'light') return 'bg-[#fffcf7]'; // Rose White
    if (theme === 'grey') return 'bg-[#fafaf9]'; // Coffee/Stone
    return 'bg-[#0f172a]'; // Slate-900 (Cool Dark)
  };

  const getSidebarClass = () => {
    if (theme === 'light') return 'bg-white border-rose-100 text-slate-800';
    if (theme === 'grey') return 'bg-[#f5f5f4] border-[#d6d3d1] text-[#44403c] shadow-xl';
    return 'bg-[#1e293b] border-[#334155] text-slate-300 shadow-2xl'; // Slate-800
  };

  const getHeaderClass = () => {
    if (theme === 'light') return 'bg-white/80 border-rose-100 text-slate-800 backdrop-blur-md';
    if (theme === 'grey') return 'bg-[#f5f5f4]/80 border-[#d6d3d1] text-[#44403c] backdrop-blur-md';
    return 'bg-[#0f172a]/80 border-[#1e293b] text-slate-100 backdrop-blur-md';
  };

  const getActiveNavItemClass = () => {
    if (theme === 'light') return 'bg-rose-50 text-rose-600 border-l-4 border-rose-500';
    if (theme === 'grey') return 'bg-[#e7e5e4] text-[#78350f] border-l-4 border-[#78350f]'; 
    // Cool/Soft Dark Mode: Sky Blue accent instead of harsh Cyan
    return 'bg-sky-900/20 text-sky-400 border-l-4 border-sky-500 shadow-[0_0_15px_rgba(56,189,248,0.1)]'; 
  };

  const getInactiveNavItemClass = () => {
    if (theme === 'light') return 'text-slate-500 hover:bg-rose-50 hover:text-rose-600';
    if (theme === 'grey') return 'text-[#78716c] hover:bg-[#e7e5e4] hover:text-[#44403c]'; 
    return 'text-slate-400 hover:bg-[#334155] hover:text-sky-200';
  };

  const toggleTheme = () => {
    if (theme === 'dark') setTheme('light');
    else if (theme === 'light') setTheme('grey');
    else setTheme('dark');
  };

  const ThemeIcon = () => {
    if (theme === 'light') return <Sun size={20} />;
    if (theme === 'grey') return <Coffee size={20} />;
    return <Moon size={20} />;
  };

  // Only show settings if user is Owner
  const navItems = [
    { id: AppView.DASHBOARD, icon: Home, label: 'Home' },
    { id: AppView.ANALYTICS, icon: Activity, label: 'Business Analytics' }, 
    { id: AppView.SALES, icon: Scroll, label: 'Sales History' },
    { id: AppView.FEEDBACK, icon: MessageSquare, label: 'Feedback' }, 
    { id: AppView.EMPLOYEES, icon: Users, label: 'Employees' },
    { id: AppView.INVENTORY, icon: Package, label: 'Smart Inventory' },
    { id: AppView.EXPENSES, icon: CreditCard, label: 'Expenses' },
    { id: AppView.RECEIPTS, icon: Receipt, label: 'Receipts' },
    { id: AppView.REPORTS, icon: PieChart, label: 'Reports' },
    { id: AppView.INSIGHTS, icon: BrainCircuit, label: 'AI Intelligence', highlight: true },
    { id: AppView.OUTLETS, icon: Map, label: 'Outlets' },
  ];

  if (userRole === 'Owner') {
    navItems.push({ id: AppView.SETTINGS, icon: Settings, label: 'Settings' });
  }

  const SidebarContent = ({ collapsed = false }: { collapsed?: boolean }) => (
    <>
      <div className={`p-6 flex items-center space-x-3 mb-4 transition-all duration-500 ${collapsed ? 'justify-center px-2' : ''}`}>
        <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center shadow-lg transition-transform hover:rotate-12 duration-500 border-2 ${
          theme === 'grey' ? 'border-[#78350f] bg-[#fff]' : theme === 'light' ? 'border-rose-500 bg-white' : 'border-sky-500 bg-[#334155]'
        }`}>
          <ChefHat className={theme === 'grey' ? "text-[#78350f]" : theme === 'light' ? "text-rose-500" : "text-sky-400"} size={24} />
        </div>
        {!collapsed && (
          <div className="animate-in fade-in duration-500">
            <span className={`font-magical font-bold text-2xl tracking-wider block leading-none bg-clip-text text-transparent ${
              theme === 'grey' ? 'bg-[#44403c]' : theme === 'light' ? 'bg-gradient-to-r from-rose-500 to-amber-500' : 'bg-gradient-to-r from-sky-400 to-indigo-400'
            }`}>
              CostIQ
            </span>
            <span className={`text-[10px] font-serif tracking-[0.2em] uppercase opacity-60 ${theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-rose-400' : 'text-sky-600'}`}>Restaurant OS</span>
          </div>
        )}
      </div>

      <nav className={`flex-1 space-y-2 overflow-y-auto custom-scrollbar ${collapsed ? 'px-2' : 'px-4'}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              onChangeView(item.id);
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center ${collapsed ? 'justify-center px-2 py-3' : 'space-x-3 px-4 py-3'} rounded-r-full transition-all duration-300 group relative overflow-hidden font-serif ${
              currentView === item.id 
                ? getActiveNavItemClass() 
                : getInactiveNavItemClass()
            }`}
            title={collapsed ? item.label : ''}
          >
            <item.icon 
              size={collapsed ? 24 : 20} 
              className={`transition-all duration-300 relative z-10 shrink-0 ${
                currentView === item.id 
                  ? (theme === 'grey' ? 'text-[#78350f]' : theme === 'light' ? 'text-rose-500' : 'text-sky-400 drop-shadow-[0_0_5px_rgba(56,189,248,0.5)]')
                  : (theme === 'grey' ? 'text-[#a8a29e] group-hover:text-[#57534e]' : theme === 'light' ? 'text-slate-400 group-hover:text-rose-400' : 'text-slate-500 group-hover:text-sky-200')
              }`} 
            />
            {!collapsed && <span className="font-medium text-base relative z-10 truncate">{item.label}</span>}
            
            {item.highlight && currentView !== item.id && (
              <span className={`absolute ${collapsed ? 'top-2 right-2 w-2 h-2' : 'ml-auto right-4 w-2 h-2'} rounded-full animate-pulse ${theme === 'grey' ? 'bg-[#b45309]' : theme === 'light' ? 'bg-rose-500' : 'bg-sky-500 shadow-[0_0_10px_#0ea5e9]'}`} />
            )}
          </button>
        ))}
      </nav>

      <div className={`p-4 m-4 rounded-xl border transition-all duration-300 backdrop-blur-sm ${collapsed ? 'flex justify-center p-2 mx-2' : ''} ${
        theme === 'light' ? 'bg-rose-50 border-rose-100' 
        : theme === 'grey' ? 'bg-[#e7e5e4] border-[#d6d3d1]'
        : 'bg-[#1e293b]/50 border-sky-900/30'
      }`}>
         {collapsed ? (
            <button 
              onClick={onLogout}
              className={`p-2 transition-colors ${theme === 'grey' ? 'text-[#57534e] hover:text-red-500' : theme === 'light' ? 'text-slate-600 hover:text-red-500' : 'text-sky-400 hover:text-white'}`}
              title="Logout"
            >
              <LogOut size={20} />
            </button>
         ) : (
           <div className="flex items-center justify-between animate-in fade-in duration-500">
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center font-bold text-sm ring-2 ${
                  theme === 'grey' ? 'bg-[#d6d3d1] text-[#44403c] ring-[#a8a29e]' : theme === 'light' ? 'bg-rose-100 text-rose-700 ring-rose-200' : 'bg-sky-950 text-sky-300 ring-sky-800'
                }`}>
                  HP
                </div>
                <div className="overflow-hidden">
                  <p className={`text-sm font-bold font-magical truncate ${theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-slate-800' : 'text-sky-100'}`}>Harry P.</p>
                  <p className="text-[10px] truncate opacity-60">{userRole}</p>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className={`p-2 rounded-lg transition-colors ${theme === 'grey' ? 'hover:bg-[#d6d3d1] text-[#57534e] hover:text-red-600' : theme === 'light' ? 'hover:bg-rose-100 text-slate-500 hover:text-red-500' : 'hover:bg-white/5 text-sky-400/70 hover:text-sky-400'}`}
                title="Logout"
              >
                <LogOut size={18} />
              </button>
           </div>
         )}
      </div>
    </>
  );

  return (
    <div className={`min-h-screen flex font-serif transition-colors duration-500 ease-in-out selection:bg-sky-500/30 selection:text-white ${getThemeBackground()}`}>
      
      {/* Sidebar - Desktop */}
      <aside className={`hidden md:flex flex-col border-r fixed h-full z-20 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-72'
      } ${getSidebarClass()}`}>
        <SidebarContent collapsed={isCollapsed} />
      </aside>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-50 transform transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className={`absolute inset-0 bg-black/80 backdrop-blur-sm`} onClick={() => setIsMobileMenuOpen(false)}></div>
        <aside className={`relative w-72 h-full shadow-2xl flex flex-col border-r ${
          theme === 'light' ? 'bg-white border-rose-100' 
          : theme === 'grey' ? 'bg-[#fafaf9] border-[#d6d3d1]' 
          : 'bg-[#1e293b] border-[#334155]'
        }`}>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className={`absolute top-4 right-4 p-2 transition-colors ${theme === 'grey' ? 'text-[#57534e] hover:text-black' : theme === 'light' ? 'text-slate-500' : 'text-sky-400 hover:text-white'}`}
          >
            <X size={24} />
          </button>
          <SidebarContent />
        </aside>
      </div>

      {/* Main Content Wrapper */}
      <main className={`flex-1 flex flex-col min-h-screen transition-all duration-300 relative ${
        isCollapsed ? 'md:ml-20' : 'md:ml-72'
      }`}>
        
        {/* Top Header */}
        <header className={`h-20 border-b flex items-center justify-between px-6 sm:px-8 sticky top-0 z-30 transition-all duration-300 shadow-lg shadow-black/5 ${getHeaderClass()}`}>
          <div className="flex items-center space-x-4">
            <button 
              className={`p-2 rounded-lg transition-colors mr-1 ${theme === 'grey' ? 'text-[#57534e] hover:bg-[#e7e5e4]' : theme === 'light' ? 'text-slate-600 hover:bg-slate-100' : 'text-sky-400 hover:bg-sky-900/30'}`}
              onClick={() => {
                if (window.innerWidth < 768) {
                   setIsMobileMenuOpen(!isMobileMenuOpen);
                } else {
                   setIsCollapsed(!isCollapsed);
                }
              }}
            >
              <Menu size={24} />
            </button>
            
            {/* Live Metrics or Outlet Switcher */}
            {currentView !== AppView.DASHBOARD ? (
               <div className="relative">
                  <button 
                    onClick={() => setShowOutletMenu(!showOutletMenu)}
                    className={`flex items-center space-x-3 px-4 py-2 rounded-xl border transition-all ${
                       theme === 'grey' ? 'bg-[#e7e5e4] border-[#d6d3d1] hover:bg-[#d6d3d1]' : 
                       theme === 'light' ? 'bg-white border-rose-100 hover:border-rose-300' : 
                       'bg-[#1e293b] border-[#334155] hover:border-sky-500/50'
                    }`}
                  >
                     <Store size={18} className={theme === 'grey' ? 'text-[#78350f]' : theme === 'light' ? 'text-rose-500' : 'text-sky-400'} />
                     <div className="text-left">
                        <p className={`text-[10px] uppercase font-bold tracking-wider ${theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-slate-400' : 'text-slate-400'}`}>Current Location</p>
                        <p className={`text-sm font-bold truncate max-w-[150px] ${theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-slate-900' : 'text-slate-100'}`}>
                           {selectedOutlet ? selectedOutlet.name : 'All Locations'}
                        </p>
                     </div>
                     <ChevronDown size={14} className={`opacity-50 ${theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-slate-900' : 'text-slate-100'}`} />
                  </button>

                  {showOutletMenu && (
                     <div className={`absolute top-full left-0 mt-2 w-64 rounded-xl shadow-2xl border overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200 ${
                        theme === 'light' 
                          ? 'bg-white border-rose-100' 
                          : theme === 'grey' 
                          ? 'bg-[#f5f5f4] border-[#d6d3d1]' 
                          : 'bg-[#0f172a] border-[#334155]'
                     }`}>
                        <button
                           onClick={() => { onSelectOutlet(null); setShowOutletMenu(false); }}
                           className={`w-full text-left px-4 py-3 text-sm font-bold flex items-center justify-between hover:bg-opacity-10 transition-colors ${
                              !selectedOutlet 
                                 ? (theme === 'grey' ? 'bg-[#d6d3d1] text-[#78350f]' : theme === 'light' ? 'bg-rose-50 text-rose-600' : 'bg-sky-900/30 text-sky-400') 
                                 : (theme === 'grey' ? 'text-[#44403c] hover:bg-black' : theme === 'light' ? 'text-slate-700 hover:bg-rose-50' : 'text-slate-300 hover:bg-white')
                           }`}
                        >
                           All Locations
                           {!selectedOutlet && <Check size={16} />}
                        </button>
                        {OUTLETS.map(outlet => (
                           <button
                              key={outlet.id}
                              onClick={() => { onSelectOutlet(outlet); setShowOutletMenu(false); }}
                              className={`w-full text-left px-4 py-3 text-sm font-medium flex items-center justify-between hover:bg-opacity-10 transition-colors border-t ${
                                 theme === 'grey' ? 'border-[#d6d3d1]' : theme === 'light' ? 'border-rose-50' : 'border-[#1e293b]'
                              } ${
                                 selectedOutlet?.id === outlet.id
                                    ? (theme === 'grey' ? 'bg-[#d6d3d1] text-[#78350f]' : theme === 'light' ? 'bg-rose-50 text-rose-600' : 'bg-sky-900/30 text-sky-400') 
                                    : (theme === 'grey' ? 'text-[#44403c] hover:bg-black' : theme === 'light' ? 'text-slate-700 hover:bg-rose-50' : 'text-slate-300 hover:bg-white')
                              }`}
                           >
                              {outlet.name}
                              {selectedOutlet?.id === outlet.id && <Check size={16} />}
                           </button>
                        ))}
                     </div>
                  )}
               </div>
            ) : (
                <div className={`hidden lg:flex items-center space-x-6 ml-4 px-4 py-2 rounded-full border ${
                   theme === 'grey' ? 'bg-[#e7e5e4] border-[#d6d3d1]' : theme === 'light' ? 'bg-white border-rose-100' : 'bg-[#1e293b] border-sky-900/30'
                }`}>
                    <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                       <span className={`text-xs font-bold uppercase tracking-wider ${theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-slate-400' : 'text-slate-400'}`}>Live Net Sales</span>
                       <span className={`text-sm font-bold ${theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-slate-900' : 'text-slate-100'}`}>$12,450</span>
                       <span className="text-xs font-bold text-emerald-500 ml-1">(+12%)</span>
                    </div>
                    <div className={`h-4 w-[1px] ${theme === 'grey' ? 'bg-[#d6d3d1]' : theme === 'light' ? 'bg-rose-200' : 'bg-slate-700'}`}></div>
                    <div className="flex items-center space-x-2">
                       <Users size={14} className={theme === 'grey' ? 'text-[#78350f]' : theme === 'light' ? 'text-rose-500' : 'text-sky-400'} />
                       <span className={`text-xs font-bold ${theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-slate-400' : 'text-slate-400'}`}>Active Staff:</span>
                       <span className={`text-sm font-bold ${theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-slate-900' : 'text-slate-100'}`}>24</span>
                    </div>
                </div>
            )}
          </div>

          <div className="flex items-center space-x-3">
            {/* Theme Switcher */}
            <button 
              onClick={toggleTheme}
              className={`p-2.5 transition-all rounded-full ${theme === 'grey' ? 'hover:bg-[#e7e5e4] text-[#57534e]' : theme === 'light' ? 'hover:bg-slate-100 text-slate-600' : 'hover:bg-sky-900/30 text-sky-400'}`}
              title="Switch Theme"
            >
              <ThemeIcon />
            </button>

            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2.5 transition-all relative rounded-full ${theme === 'grey' ? 'hover:bg-[#e7e5e4] text-[#57534e]' : theme === 'light' ? 'hover:bg-slate-100 text-slate-600' : 'hover:bg-sky-900/30 text-sky-400'}`}
              >
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444]"></span>
              </button>

              {/* Glass Notification Popup */}
              {showNotifications && (
                <div className={`absolute top-14 right-0 w-80 sm:w-96 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200 z-50 overflow-hidden ${
                  theme === 'light' 
                    ? 'bg-white/95 border-rose-100 text-slate-800' 
                    : theme === 'grey'
                    ? 'bg-[#f5f5f4]/95 border-[#d6d3d1] text-[#44403c] shadow-xl'
                    : 'bg-[#0f172a]/95 border-sky-900 text-slate-200'
                }`}>
                  <div className={`p-4 border-b flex justify-between items-center ${theme === 'grey' ? 'border-[#d6d3d1] bg-[#e7e5e4]' : theme === 'light' ? 'border-rose-50 bg-rose-50' : 'border-sky-900/30 bg-[#1e293b]/50'}`}>
                    <h3 className={`font-magical font-bold text-lg ${theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-slate-900' : 'text-sky-400'}`}>Notifications</h3>
                    <button onClick={() => setShowNotifications(false)} className="opacity-50 hover:opacity-100 transition-opacity">
                      <X size={18} />
                    </button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {MOCK_NOTIFICATIONS.map(notif => (
                      <div key={notif.id} className={`p-4 border-b transition-colors cursor-pointer group ${theme === 'grey' ? 'border-[#d6d3d1] hover:bg-[#e7e5e4]' : theme === 'light' ? 'border-rose-50 hover:bg-rose-50' : 'border-sky-900/20 hover:bg-sky-900/10'}`}>
                        <div className="flex items-start gap-4">
                          <div className={`mt-1 p-2 rounded-full shrink-0 shadow-lg ${
                            notif.type === 'alert' ? 'bg-red-900/50 text-red-400 border border-red-500/30' : 
                            notif.type === 'success' ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-500/30' : 'bg-blue-900/50 text-blue-400 border border-blue-500/30'
                          }`}>
                            {notif.type === 'alert' ? <AlertCircle size={16} /> : 
                             notif.type === 'success' ? <Feather size={16} /> : <Info size={16} />}
                          </div>
                          <div>
                            <p className={`text-sm font-bold font-magical mb-1 transition-colors ${theme === 'grey' ? 'group-hover:text-[#78350f]' : theme === 'light' ? 'group-hover:text-rose-600' : 'group-hover:text-sky-400'}`}>{notif.title}</p>
                            <p className="text-sm opacity-80 leading-relaxed">{notif.message}</p>
                            <p className="text-xs font-medium opacity-50 mt-1.5 uppercase tracking-wider">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className={`p-3 text-center border-t ${theme === 'grey' ? 'border-[#d6d3d1] bg-[#e7e5e4]' : theme === 'light' ? 'border-rose-50 bg-rose-50' : 'border-sky-900/30 bg-[#1e293b]/50'}`}>
                    <button className={`text-xs font-bold uppercase tracking-widest hover:underline ${theme === 'grey' ? 'text-[#78350f]' : theme === 'light' ? 'text-rose-600' : 'text-sky-400'}`}>Dismiss All</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto scroll-smooth custom-scrollbar relative">
          {/* Subtle Background Texture/Effect */}
          <div className="fixed inset-0 pointer-events-none z-0 opacity-5" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>
          <div className="relative z-10 max-w-7xl mx-auto space-y-8 pb-10">
             {children}
          </div>
        </div>
      </main>
    </div>
  );
};
