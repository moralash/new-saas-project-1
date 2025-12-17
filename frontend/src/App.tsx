import React, { useState, useEffect } from 'react';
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
import { InventoryPage } from './pages/Inventory';
import { AIChatBot } from './components/AIChatBot';
import { AppView, Expense, Outlet, Theme } from './types/index';
import { MOCK_EXPENSES, OUTLETS, MENU_ITEMS, INVENTORY_ITEMS, MOCK_EMPLOYEES } from './constants';
import * as api from './services/api';

// Define View State type for the router
type ViewState = 'LANDING' | 'LOGIN' | 'APP';

export default function App() {
  // Router State - check for existing session on load
  const [viewState, setViewState] = useState<ViewState>(() => {
    return api.isAuthenticated() ? 'APP' : 'LANDING';
  });

  // App State
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>(MOCK_EXPENSES);
  const [theme, setTheme] = useState<Theme>('dark');
  const [userRole, setUserRole] = useState<'Owner' | 'Manager' | 'Accountant'>(() => {
    const user = api.getStoredUser();
    return (user?.role as 'Owner' | 'Manager' | 'Accountant') || 'Owner';
  });
  const [userName, setUserName] = useState<string>(() => {
    const user = api.getStoredUser();
    return user?.name || '';
  });
  const [isLoading, setIsLoading] = useState(false);

  // Load data from API when authenticated
  useEffect(() => {
    const loadData = async () => {
      if (viewState === 'APP') {
        setIsLoading(true);
        try {
          const expensesData = await api.getExpenses();
          if (expensesData && expensesData.length > 0) {
            // Transform API response to match frontend types
            const transformedExpenses: Expense[] = expensesData.map((e: any) => ({
              id: e.id,
              invoiceNumber: e.invoice_number || '',
              date: e.date,
              outletId: e.outlet_id,
              category: e.category || '',
              description: e.description || '',
              amount: e.amount || 0,
              tax: e.tax || 0,
              supplierId: e.supplier_id || '',
              vendor: e.vendor || '',
              items: (e.items || []).map((item: any) => ({
                id: item.id,
                name: item.name,
                quantity: item.quantity,
                unit: item.unit,
                unitPrice: item.unit_price,
                total: item.total
              })),
              status: e.status || 'Pending',
              paymentMethod: e.payment_method || 'Bank Transfer',
              receiptUrl: e.receipt_url
            }));
            setExpenses(transformedExpenses);
          }
        } catch (error) {
          console.error('Failed to load expenses from API, using mock data:', error);
          // Keep using mock data if API fails
        } finally {
          setIsLoading(false);
        }
      }
    };
    loadData();
  }, [viewState]);

  const handleLogin = (role: 'Owner' | 'Manager') => {
    const user = api.getStoredUser();
    setUserRole(role);
    setUserName(user?.name || '');
    setViewState('APP');
  };

  const handleLogout = () => {
    api.logout();
    setViewState('LANDING');
    setCurrentView(AppView.DASHBOARD);
  };

  const handleAddExpense = async (newExpense: Expense) => {
    try {
      // Try to save to API
      const created = await api.createExpense({
        invoiceNumber: newExpense.invoiceNumber,
        date: newExpense.date,
        outletId: newExpense.outletId,
        category: newExpense.category,
        description: newExpense.description,
        amount: newExpense.amount,
        tax: newExpense.tax,
        supplierId: newExpense.supplierId,
        vendor: newExpense.vendor,
        items: newExpense.items,
        status: newExpense.status,
        paymentMethod: newExpense.paymentMethod,
        receiptUrl: newExpense.receiptUrl
      } as any);
      setExpenses([{ ...newExpense, id: created.id }, ...expenses]);
    } catch (error) {
      console.error('Failed to save expense to API:', error);
      // Still add locally if API fails
      setExpenses([newExpense, ...expenses]);
    }
  };

  const handleBulkAddExpenses = (newExpenses: Expense[]) => {
    setExpenses([...newExpenses, ...expenses]);
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      await api.deleteExpense(id);
    } catch (error) {
      console.error('Failed to delete expense from API:', error);
    }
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
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
        </div>
      );
    }

    switch (currentView) {
      case AppView.DASHBOARD:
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
