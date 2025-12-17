import React, { useState, useEffect } from 'react';
import { Users, Clock, CheckCircle, Search, Calendar, ChevronDown, Plus, X, MapPin, MoreVertical, Phone, Mail, Award, Briefcase, Wand2, Star, Percent, BarChart } from 'lucide-react';
import { Employee, Theme } from '../types';
import { MOCK_EMPLOYEES, OUTLETS } from '../constants';
import * as api from '../services/api';

interface EmployeesProps {
   theme: Theme;
   selectedOutletId?: string;
}

type TimeFilter = 'Today' | 'This Week' | 'This Month';

export const EmployeesPage: React.FC<EmployeesProps> = ({ theme, selectedOutletId }) => {
   const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
   const [timeFilter, setTimeFilter] = useState<TimeFilter>('This Week');
   const [showTimeDropdown, setShowTimeDropdown] = useState(false);
   const [searchTerm, setSearchTerm] = useState('');
   const [isLoading, setIsLoading] = useState(false);

   // Add Modal State
   const [showAddModal, setShowAddModal] = useState(false);
   const [newEmployee, setNewEmployee] = useState<Partial<Employee>>({
      name: '',
      role: 'Server',
      status: 'On Shift',
      outletId: selectedOutletId || OUTLETS[0].id,
      weeklyHours: 0,
      attendanceRate: 100
   });

   // Load employees from API on mount
   useEffect(() => {
      const loadEmployees = async () => {
         setIsLoading(true);
         try {
            const data = await api.getEmployees(selectedOutletId);
            if (data && data.length > 0) {
               // Transform API response to match frontend types
               const transformed: Employee[] = data.map((e: any) => ({
                  id: e.id,
                  name: e.name,
                  role: e.role || 'Staff',
                  status: e.status || 'Off Shift',
                  outletId: e.outlet_id,
                  lastCheckIn: e.last_check_in || 'N/A',
                  attendanceRate: e.attendance_rate || 0,
                  weeklyHours: e.weekly_hours || 0
               }));
               setEmployees(transformed);
            }
         } catch (error) {
            console.error('Failed to load employees from API:', error);
            // Keep using mock data if API fails
         } finally {
            setIsLoading(false);
         }
      };
      loadEmployees();
   }, [selectedOutletId]);

   const isDark = theme !== 'light' && theme !== 'grey';

   // Filter Employees
   const filteredEmployees = employees.filter(e => {
      if (selectedOutletId && e.outletId !== selectedOutletId) return false;
      if (searchTerm && !e.name.toLowerCase().includes(searchTerm.toLowerCase()) && !e.role.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
   });

   const stats = {
      total: filteredEmployees.length,
      onShift: filteredEmployees.filter(e => e.status === 'On Shift').length,
      onLeave: filteredEmployees.filter(e => e.status === 'On Leave').length,
      avgAttendance: filteredEmployees.length > 0 ? Math.round(filteredEmployees.reduce((acc, curr) => acc + curr.attendanceRate, 0) / filteredEmployees.length) : 0,
      totalHours: filteredEmployees.reduce((acc, curr) => acc + curr.weeklyHours, 0),
      avgPerformance: 4.8 // Mock score
   };

   // Theme helpers
   const getContainerClass = () => {
      if (theme === 'light') return 'bg-white border border-rose-100 shadow-md shadow-rose-100/20';
      if (theme === 'grey') return 'bg-white border border-[#d6d3d1] shadow-sm';
      return 'bg-[#0f172a] border border-[#1e293b] shadow-[0_0_20px_rgba(0,0,0,0.3)]';
   };

   const textClass = isDark ? 'text-slate-100' : 'text-slate-800';
   const subTextClass = isDark ? 'text-slate-400' : 'text-slate-500';
   const headerTextClass = isDark ? 'text-cyan-400 font-magical' : theme === 'light' ? 'text-slate-800 font-serif font-bold' : 'text-[#44403c] font-sans font-bold';
   const inputBgClass = isDark ? 'bg-[#1e293b] border-[#334155] text-slate-100' : 'bg-white border-slate-200 text-slate-800';

   const handleAddAttendance = async (e: React.FormEvent) => {
      e.preventDefault();
      if (newEmployee.name && newEmployee.outletId) {
         const now = new Date();
         const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

         const entry: Employee = {
            id: Date.now().toString(),
            name: newEmployee.name || 'Unknown',
            role: newEmployee.role || 'Staff',
            status: newEmployee.status as any,
            outletId: newEmployee.outletId,
            lastCheckIn: newEmployee.status === 'On Shift' ? timeString : 'N/A',
            attendanceRate: 100,
            weeklyHours: 0
         };

         // Try to save to API
         try {
            const created = await api.createEmployee({
               outlet_id: entry.outletId,
               name: entry.name,
               role: entry.role,
               status: entry.status,
               last_check_in: entry.lastCheckIn,
               attendance_rate: entry.attendanceRate,
               weekly_hours: entry.weeklyHours
            } as any);
            entry.id = created.id;
         } catch (error) {
            console.error('Failed to save employee to API:', error);
         }

         setEmployees([entry, ...employees]);
         setShowAddModal(false);
         setNewEmployee({
            name: '',
            role: 'Server',
            status: 'On Shift',
            outletId: selectedOutletId || OUTLETS[0].id,
            weeklyHours: 0,
            attendanceRate: 100
         });
      }
   };

   return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

         {/* Header & Stats Row */}
         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
            <div>
               <h1 className={`text-3xl tracking-tight ${headerTextClass}`}>Employee Management</h1>
               <p className={`${subTextClass} mt-1 font-serif italic`}>Manage your staff across all outlets.</p>

               <div className="flex flex-wrap gap-4 mt-6">
                  <div className={`px-5 py-3 rounded-2xl border flex items-center space-x-3 ${getContainerClass()}`}>
                     <div className={`p-2 rounded-lg bg-blue-500/20 text-blue-500`}><Users size={20} /></div>
                     <div>
                        <p className={`text-xs uppercase font-bold opacity-60 ${subTextClass}`}>Total Staff</p>
                        <p className={`text-xl font-bold ${textClass}`}>{stats.total}</p>
                     </div>
                  </div>
                  <div className={`px-5 py-3 rounded-2xl border flex items-center space-x-3 ${getContainerClass()}`}>
                     <div className={`p-2 rounded-lg bg-emerald-500/20 text-emerald-500`}><Wand2 size={20} /></div>
                     <div>
                        <p className={`text-xs uppercase font-bold opacity-60 ${subTextClass}`}>Active Staff</p>
                        <p className={`text-xl font-bold ${textClass}`}>{stats.onShift}</p>
                     </div>
                  </div>
                  <div className={`px-5 py-3 rounded-2xl border flex items-center space-x-3 ${getContainerClass()}`}>
                     <div className={`p-2 rounded-lg bg-amber-500/20 text-amber-500`}><Clock size={20} /></div>
                     <div>
                        <p className={`text-xs uppercase font-bold opacity-60 ${subTextClass}`}>Away</p>
                        <p className={`text-xl font-bold ${textClass}`}>{stats.onLeave}</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
               <div className="relative flex-1">
                  <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-slate-400'}`} />
                  <input
                     type="text"
                     placeholder="Find employee..."
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     className={`w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none transition-all ${inputBgClass} ${isDark ? 'focus:border-cyan-500' : 'focus:border-rose-300'}`}
                  />
               </div>
               <button
                  onClick={() => setShowAddModal(true)}
                  className={`px-6 py-3 rounded-xl text-sm font-bold flex items-center justify-center shadow-lg transition-transform active:scale-95 whitespace-nowrap ${isDark
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                     }`}
               >
                  <Plus size={18} className="mr-2" />
                  Log Attendance
               </button>
            </div>
         </div>

         {/* Advanced Statistics Row (NEW) */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-3xl border relative overflow-hidden ${getContainerClass()}`}>
               <div className="flex justify-between items-center mb-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${subTextClass}`}>Avg Attendance</span>
                  <Percent size={16} className="text-cyan-500" />
               </div>
               <div className="flex items-end space-x-2">
                  <h3 className={`text-3xl font-bold ${textClass}`}>{stats.avgAttendance}%</h3>
                  <span className="text-xs font-bold text-emerald-500 mb-1.5">+2% vs last month</span>
               </div>
               <div className="w-full bg-gray-200/20 rounded-full h-1 mt-4">
                  <div className={`h-full rounded-full bg-cyan-500`} style={{ width: `${stats.avgAttendance}%` }}></div>
               </div>
            </div>

            <div className={`p-6 rounded-3xl border relative overflow-hidden ${getContainerClass()}`}>
               <div className="flex justify-between items-center mb-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${subTextClass}`}>Total Weekly Hours</span>
                  <Clock size={16} className="text-purple-500" />
               </div>
               <div className="flex items-end space-x-2">
                  <h3 className={`text-3xl font-bold ${textClass}`}>{stats.totalHours}h</h3>
                  <span className="text-xs font-bold text-slate-400 mb-1.5">Scheduled</span>
               </div>
               <div className="w-full bg-gray-200/20 rounded-full h-1 mt-4">
                  <div className={`h-full rounded-full bg-purple-500`} style={{ width: '75%' }}></div>
               </div>
            </div>

            <div className={`p-6 rounded-3xl border relative overflow-hidden ${getContainerClass()}`}>
               <div className="flex justify-between items-center mb-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${subTextClass}`}>Staff Performance</span>
                  <BarChart size={16} className="text-amber-500" />
               </div>
               <div className="flex items-end space-x-2">
                  <h3 className={`text-3xl font-bold ${textClass}`}>{stats.avgPerformance}</h3>
                  <span className="text-xs font-bold text-slate-400 mb-1.5">/ 5.0</span>
               </div>
               <div className="w-full bg-gray-200/20 rounded-full h-1 mt-4">
                  <div className={`h-full rounded-full bg-amber-500`} style={{ width: `${(stats.avgPerformance / 5) * 100}%` }}></div>
               </div>
            </div>
         </div>

         {/* Live Floor Status */}
         <div className={`p-6 rounded-3xl ${getContainerClass()} relative overflow-hidden`}>
            <div className="flex justify-between items-center mb-6 relative z-10">
               <h3 className={`font-bold text-lg ${textClass} ${isDark ? 'font-magical' : ''}`}>Shift Schedule</h3>
               <span className={`text-xs font-bold px-3 py-1 rounded-full border ${isDark ? 'bg-[#1e293b] border-[#334155] text-cyan-400' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>Today, Oct 25</span>
            </div>
            <div className="space-y-4 relative z-10">
               <div className={`flex text-xs font-bold opacity-40 pl-32 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <div className="flex-1">9 AM</div>
                  <div className="flex-1">12 PM</div>
                  <div className="flex-1">3 PM</div>
                  <div className="flex-1">6 PM</div>
                  <div className="flex-1">9 PM</div>
               </div>
               {filteredEmployees.slice(0, 3).map((emp, i) => (
                  <div key={emp.id} className="flex items-center group">
                     <div className="w-32 flex items-center space-x-3 shrink-0">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border ${isDark
                              ? 'bg-[#1e293b] border-[#334155] text-cyan-400'
                              : 'bg-slate-100 border-slate-200 text-slate-600'
                           }`}>
                           {emp.name.charAt(0)}
                        </div>
                        <div className="truncate">
                           <p className={`text-sm font-bold truncate w-20 ${textClass}`}>{emp.name}</p>
                           <p className={`text-[10px] ${subTextClass}`}>{emp.role}</p>
                        </div>
                     </div>
                     <div className={`flex-1 h-10 rounded-xl relative overflow-hidden border ${isDark ? 'bg-[#020617] border-[#334155]' : 'bg-slate-50 border-slate-200'}`}>
                        <div
                           className={`absolute top-2 bottom-2 rounded-lg opacity-80 group-hover:opacity-100 transition-opacity flex items-center px-3 text-[10px] font-bold shadow-sm ${i === 0 ? (isDark ? 'left-[10%] w-[60%] bg-cyan-600 text-white' : 'left-[10%] w-[60%] bg-rose-300 text-rose-900') :
                                 i === 1 ? (isDark ? 'left-[30%] w-[50%] bg-emerald-600 text-white' : 'left-[30%] w-[50%] bg-emerald-300 text-emerald-900') :
                                    (isDark ? 'left-[50%] w-[40%] bg-violet-600 text-white' : 'left-[50%] w-[40%] bg-indigo-300 text-indigo-900')
                              }`}
                        >
                           Shift: {i === 0 ? '10am - 6pm' : i === 1 ? '12pm - 8pm' : '4pm - 10pm'}
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Employee Grid Cards */}
         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredEmployees.map((emp, idx) => (
               <div
                  key={emp.id}
                  className={`relative p-6 rounded-3xl group hover:-translate-y-1 transition-all duration-300 ${getContainerClass()}`}
                  style={{ animationDelay: `${idx * 50}ms` }}
               >
                  <div className="flex justify-between items-start mb-6">
                     <div className="flex items-center space-x-4">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold shadow-inner border ${isDark
                              ? 'bg-[#1e293b] border-[#334155] text-cyan-400'
                              : 'bg-slate-50 border-slate-100 text-slate-700'
                           }`}>
                           {emp.name.charAt(0)}
                        </div>
                        <div>
                           <h3 className={`font-bold text-lg ${textClass} ${isDark ? 'font-magical' : ''}`}>{emp.name}</h3>
                           <p className={`text-sm ${subTextClass}`}>{emp.role}</p>
                        </div>
                     </div>
                     <button className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-[#334155] text-slate-400' : 'hover:bg-slate-100 text-slate-400'}`}>
                        <MoreVertical size={18} />
                     </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                     <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#1e293b] border-[#334155]' : 'bg-slate-50 border-slate-100'}`}>
                        <p className={`text-[10px] uppercase font-bold opacity-60 mb-1 ${subTextClass}`}>Status</p>
                        <span className={`inline-flex items-center text-xs font-bold ${emp.status === 'On Shift'
                              ? 'text-[#10b981]'
                              : emp.status === 'On Leave' ? 'text-[#fbbf24]' : 'text-slate-400'
                           }`}>
                           {emp.status === 'On Shift' && <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] mr-1.5 animate-pulse"></span>}
                           {emp.status}
                        </span>
                     </div>
                     <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#1e293b] border-[#334155]' : 'bg-slate-50 border-slate-100'}`}>
                        <p className={`text-[10px] uppercase font-bold opacity-60 mb-1 ${subTextClass}`}>Check-In</p>
                        <p className={`text-xs font-bold truncate ${textClass}`}>{emp.lastCheckIn}</p>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <div>
                        <div className="flex justify-between text-xs font-bold mb-1.5">
                           <span className={subTextClass}>Attendance Rate</span>
                           <span className={emp.attendanceRate >= 95 ? 'text-[#10b981]' : 'text-[#fbbf24]'}>{emp.attendanceRate}%</span>
                        </div>
                        <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-[#020617]' : 'bg-slate-100'}`}>
                           <div
                              className={`h-full rounded-full ${emp.attendanceRate >= 95 ? 'bg-[#10b981]' : 'bg-[#fbbf24]'}`}
                              style={{ width: `${emp.attendanceRate}%` }}
                           ></div>
                        </div>
                     </div>
                     <div className={`flex items-center justify-between pt-4 border-t ${isDark ? 'border-[#334155]' : 'border-slate-100'}`}>
                        <div className="flex space-x-2">
                           <button className={`p-2 rounded-lg transition-colors ${isDark ? 'bg-[#1e293b] hover:bg-[#334155] text-slate-400' : 'bg-slate-50 hover:bg-slate-100 text-slate-400'}`}>
                              <Phone size={14} />
                           </button>
                           <button className={`p-2 rounded-lg transition-colors ${isDark ? 'bg-[#1e293b] hover:bg-[#334155] text-slate-400' : 'bg-slate-50 hover:bg-slate-100 text-slate-400'}`}>
                              <Mail size={14} />
                           </button>
                        </div>
                        <div className={`flex items-center text-xs font-bold ${isDark ? 'text-cyan-400' : 'text-slate-600'}`}>
                           <Briefcase size={14} className="mr-1.5" />
                           {emp.weeklyHours}h / week
                        </div>
                     </div>
                  </div>
               </div>
            ))}

            {/* Top Performer Card */}
            <div className={`relative p-6 rounded-3xl border border-dashed flex flex-col items-center justify-center text-center space-y-3 ${isDark
                  ? 'border-cyan-800 bg-cyan-900/10'
                  : 'border-rose-200 bg-rose-50/50'
               }`}>
               <div className={`p-3 rounded-full mb-2 ${isDark ? 'bg-cyan-900/30 text-cyan-400' : 'bg-white text-rose-500 shadow-sm'}`}>
                  <Star size={24} fill="currentColor" />
               </div>
               <h3 className={`font-bold ${isDark ? 'text-cyan-400 font-magical' : 'text-slate-800 font-serif'}`}>Employee of the Month</h3>
               <p className={`text-sm ${subTextClass}`}>John Doe achieved 100% attendance and brewed the most potions!</p>
            </div>
         </div>

         {/* Add Attendance Modal */}
         {showAddModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
               <div className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 border ${isDark ? 'border-cyan-800 bg-[#0f172a]' : 'border-slate-200 bg-white'}`}>
                  <div className={`p-6 border-b flex justify-between items-center ${isDark ? 'border-[#1e293b] bg-[#1e293b]' : 'border-slate-100 bg-slate-50'}`}>
                     <h3 className={`font-bold text-lg ${headerTextClass}`}>Log Attendance</h3>
                     <button onClick={() => setShowAddModal(false)} className={`p-1 rounded-full hover:bg-white/10 transition ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>
                        <X size={20} />
                     </button>
                  </div>
                  <form onSubmit={handleAddAttendance} className="p-6 space-y-4">
                     <div>
                        <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isDark ? 'text-cyan-400' : 'text-slate-500'}`}>Name</label>
                        <input
                           type="text"
                           required
                           placeholder="e.g. Sarah Connor"
                           className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none transition-all ${inputBgClass} ${isDark ? 'focus:border-cyan-500' : 'focus:border-rose-300'}`}
                           value={newEmployee.name}
                           onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                        />
                     </div>

                     <div>
                        <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isDark ? 'text-cyan-400' : 'text-slate-500'}`}>Outlet</label>
                        <div className="relative">
                           <select
                              className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none appearance-none ${inputBgClass} ${isDark ? 'focus:border-cyan-500' : 'focus:border-rose-300'}`}
                              value={newEmployee.outletId}
                              onChange={(e) => setNewEmployee({ ...newEmployee, outletId: e.target.value })}
                           >
                              {OUTLETS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
                           </select>
                           <MapPin size={16} className={`absolute right-4 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none ${isDark ? 'text-cyan-400' : 'text-slate-500'}`} />
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isDark ? 'text-cyan-400' : 'text-slate-500'}`}>Role</label>
                           <select
                              className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none appearance-none ${inputBgClass} ${isDark ? 'focus:border-cyan-500' : 'focus:border-rose-300'}`}
                              value={newEmployee.role}
                              onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
                           >
                              <option>Server</option>
                              <option>Head Chef</option>
                              <option>Line Cook</option>
                              <option>Manager</option>
                              <option>Bartender</option>
                              <option>Host</option>
                           </select>
                        </div>
                        <div>
                           <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isDark ? 'text-cyan-400' : 'text-slate-500'}`}>Status</label>
                           <select
                              className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none appearance-none ${inputBgClass} ${isDark ? 'focus:border-cyan-500' : 'focus:border-rose-300'}`}
                              value={newEmployee.status}
                              onChange={(e) => setNewEmployee({ ...newEmployee, status: e.target.value as any })}
                           >
                              <option>On Shift</option>
                              <option>Off Shift</option>
                              <option>On Leave</option>
                           </select>
                        </div>
                     </div>

                     <div className={`pt-4 mt-2 flex justify-end space-x-3 border-t ${isDark ? 'border-[#334155]' : 'border-slate-100'}`}>
                        <button
                           type="button"
                           onClick={() => setShowAddModal(false)}
                           className={`px-4 py-2 rounded-xl font-medium transition-colors ${isDark ? 'text-slate-400 hover:text-white hover:bg-[#1e293b]' : 'text-slate-500 hover:bg-slate-50'}`}
                        >
                           Cancel
                        </button>
                        <button
                           type="submit"
                           className={`px-6 py-2 rounded-xl font-bold shadow-lg ${isDark ? 'bg-cyan-600 text-white hover:bg-cyan-500' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                        >
                           Save Log
                        </button>
                     </div>
                  </form>
               </div>
            </div>
         )}
      </div>
   );
};