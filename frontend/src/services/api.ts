import axios from 'axios';
import { Expense, Outlet, Employee, Feedback, InventoryItem, Bill, Insight } from '../types/index';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('costiq_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('costiq_token');
            localStorage.removeItem('costiq_user');
            // Optionally redirect to login
        }
        return Promise.reject(error);
    }
);

// --- Auth ---
export interface AuthResponse {
    access_token: string;
    token_type: string;
    role: string;
    name: string;
    email: string;
}

export const login = async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', { email, password });
    const data = response.data as AuthResponse;

    // Store token and user info
    localStorage.setItem('costiq_token', data.access_token);
    localStorage.setItem('costiq_user', JSON.stringify({
        email: data.email,
        name: data.name,
        role: data.role
    }));

    return data;
};

export const register = async (email: string, password: string, name: string, role: string = 'Manager'): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', { email, password, name, role });
    const data = response.data as AuthResponse;

    // Store token and user info
    localStorage.setItem('costiq_token', data.access_token);
    localStorage.setItem('costiq_user', JSON.stringify({
        email: data.email,
        name: data.name,
        role: data.role
    }));

    return data;
};

export const logout = () => {
    localStorage.removeItem('costiq_token');
    localStorage.removeItem('costiq_user');
};

export const getStoredUser = (): { email: string; name: string; role: string } | null => {
    const user = localStorage.getItem('costiq_user');
    return user ? JSON.parse(user) : null;
};

export const isAuthenticated = (): boolean => {
    return !!localStorage.getItem('costiq_token');
};

// --- Outlets ---
export const getOutlets = async (): Promise<Outlet[]> => {
    const response = await api.get('/outlets');
    return response.data;
};

export const getOutlet = async (id: string): Promise<Outlet> => {
    const response = await api.get(`/outlets/${id}`);
    return response.data;
};

export const createOutlet = async (outlet: Omit<Outlet, 'id'>): Promise<Outlet> => {
    const response = await api.post('/outlets', outlet);
    return response.data;
};

export const updateOutlet = async (id: string, outlet: Partial<Outlet>): Promise<Outlet> => {
    const response = await api.put(`/outlets/${id}`, outlet);
    return response.data;
};

// --- Expenses ---
export const getExpenses = async (outletId?: string): Promise<Expense[]> => {
    const params = outletId ? { outlet_id: outletId } : {};
    const response = await api.get('/expenses', { params });
    return response.data;
};

export const getExpense = async (id: string): Promise<Expense> => {
    const response = await api.get(`/expenses/${id}`);
    return response.data;
};

export const createExpense = async (expense: Omit<Expense, 'id'>): Promise<Expense> => {
    const response = await api.post('/expenses', expense);
    return response.data;
};

export const updateExpense = async (id: string, expense: Partial<Expense>): Promise<Expense> => {
    const response = await api.put(`/expenses/${id}`, expense);
    return response.data;
};

export const deleteExpense = async (id: string): Promise<void> => {
    await api.delete(`/expenses/${id}`);
};

// --- Employees ---
export const getEmployees = async (outletId?: string): Promise<Employee[]> => {
    const params = outletId ? { outlet_id: outletId } : {};
    const response = await api.get('/employees', { params });
    return response.data;
};

export const createEmployee = async (employee: Omit<Employee, 'id'>): Promise<Employee> => {
    const response = await api.post('/employees', employee);
    return response.data;
};

export const updateEmployee = async (id: string, employee: Partial<Employee>): Promise<Employee> => {
    const response = await api.put(`/employees/${id}`, employee);
    return response.data;
};

// --- Inventory ---
export const getInventory = async (outletId?: string): Promise<InventoryItem[]> => {
    const params = outletId ? { outlet_id: outletId } : {};
    const response = await api.get('/inventory', { params });
    return response.data;
};

export const updateInventoryItem = async (id: string, item: Partial<InventoryItem>): Promise<InventoryItem> => {
    const response = await api.put(`/inventory/${id}`, item);
    return response.data;
};

// --- Feedback ---
export const getFeedback = async (outletId?: string): Promise<Feedback[]> => {
    const params = outletId ? { outlet_id: outletId } : {};
    const response = await api.get('/feedback', { params });
    return response.data;
};

// --- Sales/Bills ---
export const getBills = async (outletId?: string): Promise<Bill[]> => {
    const params = outletId ? { outlet_id: outletId } : {};
    const response = await api.get('/sales', { params });
    return response.data;
};

// --- AI Services ---
export const analyzeDocument = async (file: File): Promise<Partial<Expense>> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/ai/analyze-document', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

export const getInsights = async (expenses: Expense[]): Promise<Insight[]> => {
    const response = await api.post('/ai/insights', { expenses });
    return response.data;
};

export const chatWithAI = async (message: string, context: any): Promise<string> => {
    const response = await api.post('/ai/chat', { message, context });
    return response.data.response;
};

export const predictInventory = async (inventory: InventoryItem[]): Promise<string> => {
    const response = await api.post('/ai/predict-inventory', { inventory });
    return response.data.prediction;
};

export const processVoiceLog = async (transcript: string): Promise<{ summary: string; tasks: string[] }> => {
    const response = await api.post('/ai/process-voice', { transcript });
    return response.data;
};

export default api;
