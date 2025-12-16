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
  AlertCircle
} from 'lucide-react';
import { AppView, Outlet, Theme } from '../types';
import { OUTLETS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  selectedOutlet: Outlet | null;
  onSelectOutlet: (outlet: Outlet) => void;
  theme: Theme;
  onLogout: () => void;
}

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'High Spend Alert', message: 'Food cost at Westside Grill exceeded daily average by 15%.', time: '10 min ago', type: 'alert' },
  { id: 2, title: 'New Feedback', message: '5-star review received for Downtown Bistro.', time: '1 hour ago', type: 'success' },
  { id: 3, title: 'System Update', message: 'AI Forecasting model updated successfully.', time: '2 hours ago', type: 'info' },
  { id: 4, title: 'Inventory Low', message: 'Wine stock running low at Airport Express.', time: '5 hours ago', type: 'alert' },
];

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentView, 
  onChangeView, 
  selectedOutlet, 
  onSelectOutlet,
  theme,
  onLogout
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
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

  // --- Theme Logic ---
  const getSidebarClass = () => {
    if (theme === 'dark') return 'bg-slate-900 border-slate-800 text-slate-100';
    if (theme === 'grey') return 'bg-[#f5f5f4] border-[#e7e5e4] text-[#44403c]'; 
    return 'bg-white border-slate-200 text-slate-800'; 
  };

  const getHeaderClass = () => {
    if (theme === 'dark') return 'bg-slate-900/90 border-slate-800 text-slate-100';
    if (theme === 'grey') return 'bg-[#f5f5f4]/90 border-[#e7e5e4] text-[#44403c]';
    return 'bg-white/90 border-slate-200 text-slate-800';
  };

  const getActiveNavItemClass = () => {
    if (theme === 'dark') return 'bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-500/30';
    if (theme === 'grey') return 'bg-[#e7e5e4] text-[#292524] shadow-sm ring-1 ring-[#d6d3d1] font-bold'; 
    return 'bg-slate-100 text-indigo-700 ring-1 ring-indigo-100'; 
  };

  const getInactiveNavItemClass = () => {
    if (theme === 'dark') return 'text-slate-400 hover:bg-slate-800 hover:text-slate-100';
    if (theme === 'grey') return 'text-[#78716c] hover:bg-[#e7e5e4]/50 hover:text-[#292524]'; 
    return 'text-slate-500 hover:bg-slate-50 hover:text-slate-900';
  };

  const navItems = [
    { id: AppView.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
    { id: AppView.SALES, icon: ShoppingBag, label: 'Sales & Bills' },
    { id: AppView.FEEDBACK, icon: MessageSquare, label: 'Customer Feedback' }, 
    { id: AppView.EMPLOYEES, icon: Users, label: 'Employees & HR' }, 
    { id: AppView.EXPENSES, icon: CreditCard, label: 'Expenses' },
    { id: AppView.RECEIPTS, icon: Receipt, label: 'Receipts' },
    { id: AppView.REPORTS, icon: PieChart, label: 'Reports' },
    { id: AppView.INSIGHTS, icon: BrainCircuit, label: 'AI Intelligence', highlight: true },
    { id: AppView.OUTLETS, icon: Store, label: 'Outlets' },
    { id: AppView.SETTINGS, icon: Settings, label: 'Settings' },
  ];

  const SidebarContent = () => (
    <>
      <div className={`p-6 flex items-center space-x-3 border-b ${theme === 'dark' ? 'border-slate-800' : theme === 'grey' ? 'border-[#e7e5e4]' : 'border-slate-100'}`}>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${theme === 'grey' ? 'bg-[#57534e] shadow-[#d6d3d1]' : 'bg-indigo-600 shadow-indigo-500/20'}`}>
          <ChefHat className="text-white" size={24} />
        </div>
        <div>
          <span className={`font-bold text-xl tracking-tight block leading-none ${theme === 'dark' ? 'text-white' : theme === 'grey' ? 'text-[#292524]' : 'text-slate-900'}`}>CostIQ</span>
          <span className={`text-[10px] font-medium tracking-widest uppercase ${theme === 'dark' ? 'text-slate-500' : theme === 'grey' ? 'text-[#a8a29e]' : 'text-slate-400'}`}>Restaurant OS</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              onChangeView(item.id);
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              currentView === item.id 
                ? getActiveNavItemClass() 
                : getInactiveNavItemClass()
            }`}
          >
            <item.icon 
              size={20} 
              className={
                currentView === item.id 
                  ? (theme === 'dark' ? 'text-indigo-400' : theme === 'grey' ? 'text-[#57534e]' : 'text-indigo-600') 
                  : (theme === 'dark' ? 'text-slate-500 group-hover:text-slate-300' : theme === 'grey' ? 'text-[#a8a29e] group-hover:text-[#57534e]' : 'text-slate-400 group-hover:text-slate-600')
              } 
            />
            <span className="font-medium">{item.label}</span>
            {item.highlight && currentView !== item.id && (
              <span className="ml-auto w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            )}
          </button>
        ))}
      </nav>

      <div className={`p-4 mx-4 mb-4 rounded-2xl ${theme === 'dark' ? 'bg-slate-800' : theme === 'grey' ? 'bg-[#e7e5e4]' : 'bg-indigo-50/50'}`}>
         <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`h-9 w-9 rounded-lg flex items-center justify-center text-white font-bold shadow-md text-sm ${theme === 'grey' ? 'bg-[#78716c]' : 'bg-gradient-to-tr from-indigo-500 to-purple-500'}`}>
                JR
              </div>
              <div className="overflow-hidden">
                <p className={`text-sm font-bold truncate ${theme === 'dark' ? 'text-slate-200' : theme === 'grey' ? 'text-[#292524]' : 'text-slate-900'}`}>Jane R.</p>
                <p className={`text-xs truncate ${theme === 'dark' ? 'text-slate-400' : theme === 'grey' ? 'text-[#78716c]' : 'text-slate-500'}`}>Owner</p>
              </div>
            </div>
            <button 
              onClick={onLogout}
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-slate-700 text-slate-400' : theme === 'grey' ? 'hover:bg-[#d6d3d1] text-[#78716c]' : 'hover:bg-white text-slate-400'}`}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
         </div>
      </div>
    </>
  );

  return (
    <div className={`min-h-screen flex font-sans transition-colors duration-300 ${
      theme === 'dark' ? 'bg-slate-950 text-slate-100' : 
      theme === 'grey' ? 'bg-[#e6e2de] text-[#44403c]' : 
      'bg-slate-100 text-slate-800' 
    }`}>
      
      {/* Sidebar - Desktop */}
      <aside className={`hidden md:flex flex-col w-64 border-r fixed h-full z-20 shadow-sm transition-colors duration-300 ${getSidebarClass()}`}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-50 transform transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm`} onClick={() => setIsMobileMenuOpen(false)}></div>
        <aside className={`relative w-72 h-full shadow-2xl flex flex-col ${getSidebarClass()}`}>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/10"
          >
            <X size={20} />
          </button>
          <SidebarContent />
        </aside>
      </div>

      {/* Main Content Wrapper */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen transition-all duration-300 relative">
        
        {/* Top Header */}
        <header className={`h-16 backdrop-blur-md border-b flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30 transition-colors duration-300 ${getHeaderClass()}`}>
          <div className="flex items-center space-x-4">
            <button 
              className={`md:hidden p-2 rounded-lg transition-colors ${
                theme === 'dark' ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={24} />
            </button>
            
            {/* Outlet Selector */}
            <div className="relative group">
              <button className={`flex items-center space-x-2 text-sm font-medium px-4 py-2 rounded-xl border transition-all shadow-sm hover:shadow-md ${
                theme === 'dark' 
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' 
                  : theme === 'grey'
                    ? 'bg-[#fafaf9] border-[#d6d3d1] text-[#44403c] hover:bg-[#f5f5f4]'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}>
                <Store size={16} className={theme === 'grey' ? 'text-[#57534e]' : 'text-indigo-500'} />
                <span>{selectedOutlet ? selectedOutlet.name : 'All Outlets'}</span>
                <ChevronDown size={14} className={theme === 'dark' ? 'text-slate-500' : 'text-slate-400'} />
              </button>
              
              {/* Dropdown */}
              <div className={`absolute top-full left-0 mt-2 w-56 rounded-xl shadow-xl border py-1 hidden group-hover:block group-focus-within:block animate-in fade-in zoom-in-95 duration-200 ${
                theme === 'dark' ? 'bg-slate-800 border-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] border-[#d6d3d1]' : 'bg-white border-slate-200'
              }`}>
                 <button 
                    onClick={() => onSelectOutlet(null as any)}
                    className={`block w-full text-left px-4 py-2.5 text-sm font-medium ${
                      theme === 'dark' ? 'text-slate-300 hover:bg-slate-700' : theme === 'grey' ? 'text-[#44403c] hover:bg-[#e7e5e4]' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                   >
                     All Outlets
                   </button>
                 {OUTLETS.map(outlet => (
                   <button 
                    key={outlet.id}
                    onClick={() => onSelectOutlet(outlet)}
                    className={`block w-full text-left px-4 py-2.5 text-sm ${
                      theme === 'dark' ? 'text-slate-400 hover:bg-slate-700 hover:text-indigo-400' : theme === 'grey' ? 'text-[#78716c] hover:bg-[#e7e5e4] hover:text-[#292524]' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                    }`}
                   >
                     {outlet.name}
                   </button>
                 ))}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4" ref={notificationRef}>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={`p-2 transition-colors relative ${theme === 'dark' ? 'text-slate-400 hover:text-slate-200' : theme === 'grey' ? 'text-[#78716c] hover:text-[#57534e]' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            {/* Glass Notification Popup */}
            {showNotifications && (
              <div className={`absolute top-16 right-4 w-80 rounded-2xl shadow-2xl border backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200 z-50 overflow-hidden ${
                theme === 'dark' 
                  ? 'bg-slate-900/90 border-slate-700 text-slate-100' 
                  : 'bg-white/90 border-white/20 text-slate-800'
              }`}>
                <div className={`p-4 border-b flex justify-between items-center ${theme === 'dark' ? 'border-slate-700' : 'border-gray-100/20'}`}>
                  <h3 className="font-bold text-sm">Notifications</h3>
                  <button onClick={() => setShowNotifications(false)} className="opacity-50 hover:opacity-100">
                    <X size={16} />
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {MOCK_NOTIFICATIONS.map(notif => (
                    <div key={notif.id} className={`p-4 border-b last:border-0 hover:bg-black/5 transition-colors ${theme === 'dark' ? 'border-slate-700' : 'border-gray-100/20'}`}>
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 p-1.5 rounded-full shrink-0 ${
                          notif.type === 'alert' ? 'bg-rose-100 text-rose-600' : 
                          notif.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                          {notif.type === 'alert' ? <AlertCircle size={14} /> : 
                           notif.type === 'success' ? <Check size={14} /> : <Info size={14} />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold mb-0.5">{notif.title}</p>
                          <p className={`text-xs mb-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>{notif.message}</p>
                          <p className={`text-[10px] ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className={`p-3 text-center border-t ${theme === 'dark' ? 'border-slate-700 bg-slate-800/50' : 'border-gray-100/20 bg-gray-50/50'}`}>
                  <button className="text-xs font-semibold text-indigo-500 hover:text-indigo-600">Mark all as read</button>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 sm:p-8 overflow-y-auto scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-8">
             {children}
          </div>
        </div>
      </main>
    </div>
  );
};