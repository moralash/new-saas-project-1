import React, { useState } from 'react';
import { Users, Clock, CheckCircle, AlertCircle, Search, Calendar, ChevronDown } from 'lucide-react';
import { Employee, Theme } from '../types';
import { MOCK_EMPLOYEES } from '../constants';

interface EmployeesProps {
  theme: Theme;
  selectedOutletId?: string;
}

type TimeFilter = 'Today' | 'This Week' | 'This Month';

export const EmployeesPage: React.FC<EmployeesProps> = ({ theme, selectedOutletId }) => {
  const [employees] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('This Week');
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  
  const isDark = theme === 'dark';

  // Filter Employees
  const filteredEmployees = employees.filter(e => {
    // 1. Outlet Filter
    if (selectedOutletId && e.outletId !== selectedOutletId) return false;
    
    // 2. Time Filter (Mock logic as data is static snapshot, effectively we just filter if needed)
    // For a real app, we would check shift logs. Here we can simulate by randomly hiding some for demo purpose if filters change, 
    // OR just show all since 'snapshot' data applies to current time mostly.
    return true; 
  });

  // Theme helpers
  const containerClass = isDark ? 'bg-slate-800 border-slate-700' : theme === 'grey' ? 'bg-[#fafaf9] border-[#e7e5e4]' : 'bg-white border-slate-200';
  const textClass = isDark ? 'text-white' : theme === 'grey' ? 'text-[#292524]' : 'text-slate-900';
  const subTextClass = isDark ? 'text-slate-400' : theme === 'grey' ? 'text-[#78716c]' : 'text-slate-500';
  const headerClass = isDark ? 'bg-slate-900/50 border-slate-700' : theme === 'grey' ? 'bg-[#f5f5f4] border-[#e7e5e4]' : 'bg-slate-50 border-slate-100';

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className={`text-2xl font-bold ${textClass}`}>Employee Attendance</h1>
          <p className={`${subTextClass}`}>Track shifts, attendance, and HR status.</p>
        </div>
        <div className="flex space-x-2 relative">
           <button 
             onClick={() => setShowTimeDropdown(!showTimeDropdown)}
             className={`px-4 py-2 rounded-xl text-sm font-medium border flex items-center justify-between min-w-[140px] transition-colors ${
               isDark 
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
                : theme === 'grey' 
                  ? 'bg-[#fafaf9] border-[#e7e5e4] text-[#44403c] hover:bg-[#e7e5e4]' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
             }`}
           >
              <div className="flex items-center">
                <Calendar size={16} className="mr-2" />
                {timeFilter}
              </div>
              <ChevronDown size={14} />
           </button>
           
           {showTimeDropdown && (
              <div className={`absolute right-0 top-full mt-2 w-40 rounded-xl shadow-xl border overflow-hidden z-20 animate-in fade-in zoom-in-95 duration-200 ${
                isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}>
                {(['Today', 'This Week', 'This Month'] as TimeFilter[]).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => {
                      setTimeFilter(tf);
                      setShowTimeDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-opacity-50 transition-colors ${
                      timeFilter === tf 
                        ? (isDark ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-50 text-indigo-600 font-semibold')
                        : (isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-50')
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            )}
        </div>
      </div>

      <div className={`rounded-2xl border overflow-hidden shadow-sm ${containerClass}`}>
         <div className={`p-4 border-b flex items-center justify-between ${headerClass}`}>
            <h3 className={`font-bold ${textClass}`}>Staff List</h3>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search staff..."
                className={`pl-9 pr-4 py-1.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark ? 'bg-slate-900 border-slate-700 text-white' : theme === 'grey' ? 'bg-white border-[#d6d3d1] text-[#292524]' : 'bg-white border-slate-200'
                }`}
              />
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className={`text-xs uppercase font-semibold ${subTextClass} ${isDark ? 'bg-slate-900/30' : 'bg-gray-50'}`}>
                  <tr>
                     <th className="px-6 py-4">Employee</th>
                     <th className="px-6 py-4">Role</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4">Last Check-In</th>
                     <th className="px-6 py-4">Attendance Rate</th>
                     <th className="px-6 py-4">Weekly Hrs</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                  {filteredEmployees.map(emp => (
                     <tr key={emp.id} className={`transition-colors ${isDark ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}`}>
                        <td className="px-6 py-4">
                           <div className="flex items-center space-x-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${isDark ? 'bg-indigo-500/20 text-indigo-300' : 'bg-indigo-100 text-indigo-600'}`}>
                                 {emp.name.charAt(0)}
                              </div>
                              <span className={`font-medium ${textClass}`}>{emp.name}</span>
                           </div>
                        </td>
                        <td className={`px-6 py-4 text-sm ${subTextClass}`}>{emp.role}</td>
                        <td className="px-6 py-4">
                           <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              emp.status === 'On Shift' 
                                 ? (isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-800')
                                 : emp.status === 'On Leave'
                                 ? (isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-800')
                                 : (isDark ? 'bg-slate-700 text-slate-400' : 'bg-gray-100 text-gray-800')
                           }`}>
                              {emp.status === 'On Shift' && <span className="w-1.5 h-1.5 bg-current rounded-full mr-1.5"></span>}
                              {emp.status}
                           </span>
                        </td>
                        <td className={`px-6 py-4 text-sm ${textClass}`}>
                           <div className="flex items-center">
                              <Clock size={14} className="mr-1.5 text-gray-400" />
                              {emp.lastCheckIn}
                           </div>
                        </td>
                        <td className="px-6 py-4">
                           <div className="flex items-center space-x-2">
                              <div className={`flex-1 h-1.5 rounded-full bg-gray-200 overflow-hidden`}>
                                 <div 
                                    className={`h-full rounded-full ${emp.attendanceRate > 90 ? 'bg-emerald-500' : 'bg-yellow-500'}`} 
                                    style={{ width: `${emp.attendanceRate}%` }}
                                 ></div>
                              </div>
                              <span className={`text-xs font-bold ${textClass}`}>{emp.attendanceRate}%</span>
                           </div>
                        </td>
                        <td className={`px-6 py-4 text-sm font-medium ${textClass}`}>{emp.weeklyHours} hrs</td>
                     </tr>
                  ))}
                  {filteredEmployees.length === 0 && (
                     <tr>
                        <td colSpan={6} className={`px-6 py-12 text-center text-sm ${subTextClass}`}>
                           No employees found for this outlet.
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};