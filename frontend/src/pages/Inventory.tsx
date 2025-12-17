import React, { useState, useEffect } from 'react';
import { Theme, InventoryItem } from '../types';
import { INVENTORY_ITEMS, OUTLETS } from '../constants';
import { Package, Search, Plus, Filter, TrendingDown, TrendingUp, AlertTriangle, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { predictInventory } from '../services/geminiService';
import * as api from '../services/api';

interface InventoryProps {
    theme: Theme;
    selectedOutletId?: string;
}

export const InventoryPage: React.FC<InventoryProps> = ({ theme, selectedOutletId }) => {
    const [items, setItems] = useState<InventoryItem[]>(INVENTORY_ITEMS);
    const [loadingForecast, setLoadingForecast] = useState(false);
    const [forecast, setForecast] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Load inventory from API
    useEffect(() => {
        const loadInventory = async () => {
            try {
                const data = await api.getInventory(selectedOutletId);
                if (data && data.length > 0) {
                    const transformed: InventoryItem[] = data.map((i: any) => ({
                        id: i.id,
                        outletId: i.outlet_id,
                        name: i.name,
                        unit: i.unit,
                        costPerUnit: i.cost_per_unit || 0,
                        stockLevel: i.stock_level || 0,
                        supplierId: i.supplier_id
                    }));
                    setItems(transformed);
                }
            } catch (error) {
                console.error('Failed to load inventory from API:', error);
            }
        };
        loadInventory();
    }, [selectedOutletId]);

    const isDark = theme !== 'light' && theme !== 'grey';

    // Styles
    const textClass = theme === 'grey' ? 'text-[#44403c]' : theme === 'light' ? 'text-[#2c1810]' : 'text-slate-200';
    const subTextClass = theme === 'grey' ? 'text-[#78716c]' : theme === 'light' ? 'text-[#8b5a2b]' : 'text-slate-400';
    const headerFont = theme === 'grey' ? 'font-sans' : 'font-magical';
    const cardBg = theme === 'grey' ? 'bg-white border-[#d6d3d1]' : theme === 'light' ? 'bg-[#fffcf7] border-[#c2b280]' : 'bg-[#1e293b] border-[#334155]';
    const accentColor = theme === 'grey' ? '#78350f' : theme === 'light' ? '#d4af37' : '#38bdf8';

    const filteredItems = items.filter(i => {
        if (selectedOutletId && i.outletId !== selectedOutletId) return false;
        return i.name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    const handleForecast = async () => {
        setLoadingForecast(true);
        setForecast(null);
        try {
            const result = await predictInventory(filteredItems); // Forecast only for filtered items
            setForecast(result);
        } catch (e) {
            console.error(e);
        } finally {
            setLoadingForecast(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className={`text-3xl font-bold ${headerFont} ${textClass}`}>Smart Inventory</h1>
                    <p className={`${subTextClass} mt-1`}>
                        {selectedOutletId
                            ? `Stock levels for ${OUTLETS.find(o => o.id === selectedOutletId)?.name || 'Outlet'}`
                            : 'Aggregated stock levels across all locations.'}
                    </p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleForecast}
                        disabled={loadingForecast}
                        className={`px-6 py-3 rounded-xl font-bold flex items-center shadow-lg transition-transform active:scale-95 ${isDark ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' : 'bg-[#78350f] text-white'
                            }`}
                    >
                        {loadingForecast ? <Loader2 size={18} className="animate-spin mr-2" /> : <Sparkles size={18} className="mr-2" />}
                        AI Stock Forecast
                    </button>
                    <button className={`px-6 py-3 rounded-xl font-bold flex items-center shadow-lg transition-transform active:scale-95 ${isDark ? 'bg-cyan-600 text-white hover:bg-cyan-500' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
                        <Plus size={18} className="mr-2" />
                        Add Item
                    </button>
                </div>
            </div>

            {/* AI Forecast Section */}
            {forecast && (
                <div className={`p-6 rounded-3xl border relative overflow-hidden animate-in slide-in-from-top-4 ${isDark ? 'bg-purple-900/10 border-purple-500/30' : 'bg-purple-50 border-purple-200'
                    }`}>
                    <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl shrink-0 ${isDark ? 'bg-purple-900/30 text-purple-300' : 'bg-white text-purple-600'}`}>
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <h3 className={`text-lg font-bold mb-2 ${textClass}`}>Weekend Restock Prediction</h3>
                            <div
                                className={`prose prose-sm max-w-none ${isDark ? 'prose-invert text-slate-300' : 'text-slate-700'}`}
                                dangerouslySetInnerHTML={{ __html: forecast }}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`p-6 rounded-2xl border ${cardBg}`}>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className={`text-xs font-bold uppercase opacity-60 ${subTextClass}`}>Total Value</p>
                            <h3 className={`text-2xl font-bold mt-1 ${textClass}`}>
                                ${filteredItems.reduce((acc, i) => acc + (i.costPerUnit * i.stockLevel), 0).toLocaleString()}
                            </h3>
                        </div>
                        <div className={`p-2 rounded-lg ${isDark ? 'bg-cyan-900/20 text-cyan-400' : 'bg-slate-100 text-slate-600'}`}>
                            <TrendingUp size={20} />
                        </div>
                    </div>
                </div>
                <div className={`p-6 rounded-2xl border ${cardBg}`}>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className={`text-xs font-bold uppercase opacity-60 ${subTextClass}`}>Low Stock Items</p>
                            <h3 className={`text-2xl font-bold mt-1 text-red-500`}>
                                {filteredItems.filter(i => i.stockLevel < 5).length}
                            </h3>
                        </div>
                        <div className={`p-2 rounded-lg bg-red-500/10 text-red-500`}>
                            <AlertTriangle size={20} />
                        </div>
                    </div>
                </div>
                <div className={`p-6 rounded-2xl border ${cardBg}`}>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className={`text-xs font-bold uppercase opacity-60 ${subTextClass}`}>Items Tracked</p>
                            <h3 className={`text-2xl font-bold mt-1 ${textClass}`}>{filteredItems.length}</h3>
                        </div>
                        <div className={`p-2 rounded-lg ${isDark ? 'bg-emerald-900/20 text-emerald-400' : 'bg-emerald-50 text-emerald-600'}`}>
                            <Package size={20} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Inventory Table */}
            <div className={`rounded-3xl border overflow-hidden ${cardBg}`}>
                <div className={`p-4 border-b flex items-center justify-between ${isDark ? 'border-[#334155]' : 'border-gray-200'}`}>
                    <div className="relative max-w-sm w-full">
                        <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 opacity-50 ${textClass}`} />
                        <input
                            type="text"
                            placeholder="Search ingredients..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={`w-full pl-10 pr-4 py-2 rounded-xl border bg-transparent focus:outline-none ${isDark ? 'border-[#334155] focus:border-cyan-500 text-white' : 'border-gray-300 text-black'}`}
                        />
                    </div>
                    <button className={`p-2 rounded-lg border ${isDark ? 'border-[#334155] hover:bg-[#334155]' : 'border-gray-200 hover:bg-gray-50'}`}>
                        <Filter size={18} className={subTextClass} />
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className={`uppercase text-xs font-bold tracking-wider ${isDark ? 'bg-[#1e293b] text-slate-400' : 'bg-slate-50 text-slate-600'}`}>
                            <tr>
                                <th className="px-6 py-4">Item Name</th>
                                <th className="px-6 py-4">Outlet</th>
                                <th className="px-6 py-4">Stock Level</th>
                                <th className="px-6 py-4">Unit Cost</th>
                                <th className="px-6 py-4">Total Value</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className={`divide-y ${isDark ? 'divide-[#334155] text-slate-300' : 'divide-slate-100 text-slate-700'}`}>
                            {filteredItems.map((item, i) => (
                                <tr key={item.id} className={`transition-colors ${isDark ? 'hover:bg-[#334155]/30' : 'hover:bg-slate-50'}`}>
                                    <td className="px-6 py-4 font-bold">{item.name}</td>
                                    <td className="px-6 py-4 text-xs opacity-70">
                                        {OUTLETS.find(o => o.id === item.outletId)?.name || 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <span className="mr-2">{item.stockLevel} {item.unit}</span>
                                            {item.stockLevel < 10 && <AlertTriangle size={14} className="text-amber-500" />}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">${item.costPerUnit.toFixed(2)}</td>
                                    <td className="px-6 py-4 font-bold">${(item.costPerUnit * item.stockLevel).toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${item.stockLevel < 5 ? 'bg-red-500/10 text-red-500' :
                                                item.stockLevel < 15 ? 'bg-amber-500/10 text-amber-500' :
                                                    'bg-emerald-500/10 text-emerald-500'
                                            }`}>
                                            {item.stockLevel < 5 ? 'Critical' : item.stockLevel < 15 ? 'Low' : 'Good'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className={`text-xs font-bold hover:underline ${isDark ? 'text-cyan-400' : 'text-blue-600'}`}>
                                            Re-order
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
