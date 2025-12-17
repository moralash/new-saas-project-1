
import React, { useState, useMemo } from 'react';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { Analytics } from './pages/Analytics'; 
import { Expenses } from './pages/Expenses';
import { Sales } from './pages/Sales';
import { FeedbackPage } from './pages/Feedback';
import { EmployeesPage } from './pages/Employees';
import { AIInsights } from './pages/AIInsights';
import { Settings } from './pages/Settings';
import { ReceiptsPage } from './pages/Receipts'; 
import { ReportsPage } from './pages/Reports'; 
import { OutletsPage } from './pages/Outlets'; 
import { InventoryPage } from './pages/Inventory'; // Import new Inventory Page
import { AIChatBot } from './components/AIChatBot';
import { AppView, Expense, Outlet, Theme } from './types';
import { MOCK_EXPENSES, OUTLETS, MENU_ITEMS, INVENTORY_ITEMS, MOCK_EMPLOYEES } from './constants';

const HP_THEME = {
  bg: 'bg-[#0f172a]',
  card: 'bg-[#1e293b] border-[#334155] shadow-2xl',
  text: 'text-slate-200',
  accent: 'text-cyan-400',
  accentBg: 'bg-cyan-600',
  fontHeader: 'font-magical',
  fontBody: 'font-serif'
};

// Define View State type for the router
type ViewState = 'LANDING' | 'LOGIN' | 'APP';

export default function App() {
  // Router State
  const [viewState, setViewState] = useState<ViewState>('LANDING');

  // App State
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>(MOCK_EXPENSES);
  const [theme, setTheme] = useState<Theme>('dark'); 
  const [userRole, setUserRole] = useState<'Owner' | 'Manager' | 'Accountant'>('Owner'); 

  const handleLogin = (role: 'Owner' | 'Manager') => {
    setUserRole(role);
    setViewState('APP');
  };

  const handleLogout = () => {
    setViewState('LANDING');
    setCurrentView(AppView.DASHBOARD);
  };

  const handleAddExpense = (newExpense: Expense) => {
    setExpenses([newExpense, ...expenses]);
  };

  const handleBulkAddExpenses = (newExpenses: Expense[]) => {
    setExpenses([...newExpenses, ...expenses]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };
  
  // Global filter logic for expenses
  const filteredExpenses = selectedOutlet 
    ? expenses.filter(e => e.outletId === selectedOutlet.id)
    : expenses;

  // View Router
  if (viewState === 'LANDING') {
    return <LandingPage onLoginClick={() => setViewState('LOGIN')} />;
  }

  if (viewState === 'LOGIN') {
    return <Login onLogin={handleLogin} onBack={() => setViewState('LANDING')} />;
  }

  // --- Main App Logic (viewState === 'APP') ---

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        // Dashboard always gets ALL expenses, ignoring global filter as requested
        return <Dashboard expenses={expenses} onNavigate={setCurrentView} theme={theme} />;
      case AppView.ANALYTICS: 
        return <Analytics theme={theme} expenses={filteredExpenses} selectedOutletName={selectedOutlet?.name} />;
      case AppView.SALES:
        return <Sales theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.FEEDBACK:
        return <FeedbackPage theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.EMPLOYEES:
        return <EmployeesPage theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.INVENTORY:
        return <InventoryPage theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.EXPENSES:
        return <Expenses 
                  expenses={filteredExpenses} 
                  onAddExpense={handleAddExpense} 
                  onBulkAddExpenses={handleBulkAddExpenses}
                  onDeleteExpense={handleDeleteExpense} 
                  theme={theme} 
                />;
      case AppView.RECEIPTS:
        return <ReceiptsPage expenses={filteredExpenses} theme={theme} selectedOutletId={selectedOutlet?.id} />;
      case AppView.INSIGHTS:
        return <AIInsights expenses={filteredExpenses} theme={theme} />;
      case AppView.REPORTS:
        return <ReportsPage theme={theme} expenses={expenses} selectedOutletId={selectedOutlet?.id} />;
      case AppView.OUTLETS:
        return <OutletsPage theme={theme} onSelectOutlet={setSelectedOutlet} onNavigate={setCurrentView} />;
      case AppView.SETTINGS:
        if (userRole !== 'Owner') return <Dashboard expenses={expenses} onNavigate={setCurrentView} theme={theme} />;
        return <Settings currentTheme={theme} setTheme={setTheme} onLogout={handleLogout} isDark={theme === 'dark'} />;
      default:
        return <Dashboard expenses={expenses} onNavigate={setCurrentView} theme={theme} />;
    }
  };

  // AI Context to pass to Chatbot
  const aiContext = {
    expenses: filteredExpenses,
    outlets: selectedOutlet ? [selectedOutlet] : OUTLETS,
    menu: MENU_ITEMS,
    inventory: INVENTORY_ITEMS,
    staff: MOCK_EMPLOYEES
  };

  return (
    <>
      <Layout 
        currentView={currentView} 
        onChangeView={setCurrentView}
        selectedOutlet={selectedOutlet}
        onSelectOutlet={setSelectedOutlet}
        theme={theme}
        setTheme={setTheme}
        onLogout={handleLogout}
        userRole={userRole}
      >
        {renderContent()}
      </Layout>
      <AIChatBot {...aiContext} theme={theme} />
    </>
  );
}
