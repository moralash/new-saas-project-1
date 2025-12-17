import React from 'react';
import { Expense, Supplier } from '../types';
import { OUTLETS, SUPPLIERS } from '../constants';
import { X, Download, Printer } from 'lucide-react';

interface ExpenseInvoiceProps {
  expense: Expense;
  onClose: () => void;
}

export const ExpenseInvoice: React.FC<ExpenseInvoiceProps> = ({ expense, onClose }) => {
  const supplier = SUPPLIERS.find(s => s.id === expense.supplierId);
  const outlet = OUTLETS.find(o => o.id === expense.outletId);

  // Fallback for missing supplier data in legacy expenses if any
  const supplierName = supplier?.name || expense.vendor;
  const supplierAddress = supplier?.address || 'N/A';
  const supplierEmail = supplier?.email || 'N/A';

  const subtotal = expense.amount - (expense.tax || 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose}>
      <div 
        className="bg-white text-slate-800 w-full max-w-2xl shadow-2xl relative animate-in slide-in-from-bottom-8 zoom-in-95 duration-300 flex flex-col max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Actions Bar */}
        <div className="bg-slate-100 p-4 flex justify-between items-center border-b border-slate-200 rounded-t-lg">
           <h2 className="font-bold text-slate-700">Digital Invoice Viewer</h2>
           <div className="flex space-x-2">
              <button className="p-2 hover:bg-slate-200 rounded text-slate-600" title="Print">
                 <Printer size={18} />
              </button>
              <button className="p-2 hover:bg-slate-200 rounded text-slate-600" title="Download">
                 <Download size={18} />
              </button>
              <button onClick={onClose} className="p-2 hover:bg-red-100 text-slate-600 hover:text-red-600 rounded">
                 <X size={18} />
              </button>
           </div>
        </div>

        {/* Paper Invoice */}
        <div className="overflow-y-auto p-8 sm:p-12 bg-white relative font-sans">
           {/* Header */}
           <div className="flex justify-between items-start mb-12">
              <div>
                 <div className="text-3xl font-black text-slate-900 tracking-tight mb-1">INVOICE</div>
                 <p className="text-sm font-bold text-slate-500">#{expense.invoiceNumber || expense.id}</p>
              </div>
              <div className="text-right">
                 <h3 className="font-bold text-lg text-slate-800">{supplierName}</h3>
                 <p className="text-sm text-slate-500 max-w-[200px] leading-relaxed">{supplierAddress}</p>
                 <p className="text-sm text-slate-500 mt-1">{supplierEmail}</p>
              </div>
           </div>

           {/* Info Grid */}
           <div className="flex justify-between mb-12">
              <div>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Bill To</p>
                 <h4 className="font-bold text-slate-800">{outlet?.name}</h4>
                 <p className="text-sm text-slate-500 max-w-[200px]">{outlet?.location}</p>
              </div>
              <div className="text-right space-y-2">
                 <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Date Issued</p>
                    <p className="font-medium text-slate-700">{expense.date}</p>
                 </div>
                 <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Due Date</p>
                    <p className="font-medium text-slate-700">{expense.date}</p> 
                 </div>
              </div>
           </div>

           {/* Line Items */}
           <div className="mb-8">
              <table className="w-full text-left">
                 <thead>
                    <tr className="border-b-2 border-slate-800 text-xs font-bold text-slate-800 uppercase tracking-wider">
                       <th className="py-3">Description</th>
                       <th className="py-3 text-right">Qty</th>
                       <th className="py-3 text-right">Price</th>
                       <th className="py-3 text-right">Total</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100 text-sm">
                    {(expense.items || []).length > 0 ? (
                       expense.items?.map((item, idx) => (
                          <tr key={idx}>
                             <td className="py-4 font-medium text-slate-700">{item.name}</td>
                             <td className="py-4 text-right text-slate-600">{item.quantity} {item.unit}</td>
                             <td className="py-4 text-right text-slate-600">${item.unitPrice.toFixed(2)}</td>
                             <td className="py-4 text-right font-bold text-slate-800">${item.total.toFixed(2)}</td>
                          </tr>
                       ))
                    ) : (
                       /* Fallback if no items (legacy data) */
                       <tr>
                          <td className="py-4 font-medium text-slate-700">{expense.description} (Consolidated)</td>
                          <td className="py-4 text-right text-slate-600">1</td>
                          <td className="py-4 text-right text-slate-600">${subtotal.toFixed(2)}</td>
                          <td className="py-4 text-right font-bold text-slate-800">${subtotal.toFixed(2)}</td>
                       </tr>
                    )}
                 </tbody>
              </table>
           </div>

           {/* Totals */}
           <div className="flex justify-end mb-12">
              <div className="w-64 space-y-3">
                 <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-500">Subtotal</span>
                    <span className="font-bold text-slate-700">${subtotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-500">Tax (Var)</span>
                    <span className="font-bold text-slate-700">${(expense.tax || 0).toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-lg pt-3 border-t border-slate-200">
                    <span className="font-black text-slate-900">Total</span>
                    <span className="font-black text-slate-900">${expense.amount.toFixed(2)}</span>
                 </div>
              </div>
           </div>

           {/* Status Badge & Footer */}
           <div className="border-t-2 border-slate-100 pt-8 flex justify-between items-end">
              <div>
                 <p className="text-xs text-slate-400 mb-1">Payment Method</p>
                 <p className="font-bold text-slate-700 text-sm">{expense.paymentMethod || 'Credit Card'} ending in ****</p>
              </div>
              <div>
                 <span className={`px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider border-2 ${
                    expense.status === 'Paid' ? 'border-emerald-500 text-emerald-600 bg-emerald-50' : 
                    expense.status === 'Overdue' ? 'border-red-500 text-red-600 bg-red-50' : 'border-amber-500 text-amber-600 bg-amber-50'
                 }`}>
                    {expense.status}
                 </span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};