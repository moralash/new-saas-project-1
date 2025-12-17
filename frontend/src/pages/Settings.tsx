import React, { useState } from 'react';
import { User, Lock, Bell, Globe, Save, Mail, Shield, Check, Moon, Sun, Monitor, LogOut, Users, Plus, Trash2, Edit3, Eye, EyeOff, X, Coffee } from 'lucide-react';
import { TeamMember, Theme } from '../types';
import { MOCK_TEAM } from '../constants';

interface SettingsProps {
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
  onLogout: () => void;
  isDark: boolean;
}

export const Settings: React.FC<SettingsProps> = ({ currentTheme, setTheme, onLogout, isDark }) => {
  const [saved, setSaved] = useState(false);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(MOCK_TEAM);
  
  // Add Member State
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberPassword, setNewMemberPassword] = useState('');

  // Account Modal State
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [accountName, setAccountName] = useState('Jane Restaurateur');
  const [accountEmail, setAccountEmail] = useState('jane.r@restaurant.com');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMemberEmail && newMemberName && newMemberPassword) {
      const newMember: TeamMember = {
        id: Date.now().toString(),
        name: newMemberName,
        email: newMemberEmail,
        role: 'Manager',
        status: 'Active' // Created directly
      };
      setTeamMembers([...teamMembers, newMember]);
      setNewMemberName('');
      setNewMemberEmail('');
      setNewMemberPassword('');
      setShowAddMember(false);
    }
  };

  const handleRemoveMember = (id: string) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
  };

  const handleSaveAccountSettings = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API save
    setShowAccountModal(false);
    handleSave();
  };

  const ThemeOption = ({ theme, icon: Icon, label, description }: { theme: Theme, icon: any, label: string, description: string }) => (
    <button 
      onClick={() => setTheme(theme)}
      className={`flex-1 p-5 rounded-2xl border flex flex-col items-center justify-center space-y-3 transition-all hover:-translate-y-1 duration-300 ${
        currentTheme === theme 
          ? (currentTheme === 'grey' ? 'bg-[#f5f5f4] border-[#78350f] text-[#78350f] ring-2 ring-[#78350f]/20 shadow-lg' : 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-2 ring-indigo-500 shadow-lg')
          : isDark 
            ? 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
            : currentTheme === 'grey' ? 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
      }`}
    >
      <div className={`p-3 rounded-full ${currentTheme === theme ? 'bg-white/50' : 'bg-black/5'}`}>
        <Icon size={24} className={currentTheme === theme ? (currentTheme === 'grey' ? 'text-[#78350f]' : 'text-indigo-600') : ''} />
      </div>
      <div className="text-center">
        <span className="font-bold text-sm block">{label}</span>
        <span className="text-xs opacity-70 mt-1 block">{description}</span>
      </div>
    </button>
  );

  const containerClass = isDark ? 'bg-slate-800 border-slate-700' : currentTheme === 'grey' ? 'bg-white border-[#d6d3d1] shadow-md' : 'bg-white border-slate-200';
  const headerClass = isDark ? 'bg-slate-900/50 border-slate-700' : currentTheme === 'grey' ? 'bg-[#f5f5f4] border-[#d6d3d1]' : 'bg-slate-50/50 border-slate-100';
  const textClass = isDark ? 'text-white' : currentTheme === 'grey' ? 'text-[#44403c]' : 'text-slate-900';
  const subTextClass = isDark ? 'text-slate-400' : currentTheme === 'grey' ? 'text-[#78716c]' : 'text-slate-500';
  const labelClass = isDark ? 'text-slate-300' : currentTheme === 'grey' ? 'text-[#57534e]' : 'text-slate-600';
  const inputClass = isDark 
    ? 'bg-slate-900 border-slate-700 text-white focus:ring-indigo-500/40' 
    : currentTheme === 'grey'
      ? 'bg-[#f5f5f4] border-[#d6d3d1] text-[#44403c] focus:ring-[#78350f]/20'
      : 'bg-white border-slate-200 text-slate-900 focus:ring-indigo-500/20';

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className={`text-3xl font-bold ${textClass}`}>Settings & Preferences</h1>
          <p className={`mt-2 ${subTextClass}`}>Manage your account and business configuration.</p>
        </div>
        <button 
          onClick={onLogout}
          className="flex items-center space-x-2 text-rose-500 hover:text-rose-600 font-medium px-4 py-2 rounded-lg hover:bg-rose-50 transition-colors"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Theme Selection */}
      <div className={`rounded-2xl border overflow-hidden shadow-sm ${containerClass}`}>
        <div className={`p-6 border-b flex items-center ${headerClass}`}>
          <div className={`p-2 rounded-lg mr-3 ${currentTheme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : 'bg-indigo-100 text-indigo-600'}`}>
             <Monitor size={20} />
          </div>
          <h2 className={`text-lg font-bold ${textClass}`}>Appearance</h2>
        </div>
        <div className="p-6">
           <p className={`mb-4 text-sm font-medium ${subTextClass}`}>Choose your interface theme</p>
           <div className="flex flex-col sm:flex-row gap-4">
              <ThemeOption theme="light" icon={Sun} label="Crisp (Rose)" description="Clean & energetic" />
              <ThemeOption theme="grey" icon={Coffee} label="Cafe (Coffee)" description="Warm & earthy" />
              <ThemeOption theme="dark" icon={Moon} label="Ocean (Dark)" description="Deep & focus" />
           </div>
        </div>
      </div>

      {/* Team Management */}
      <div className={`rounded-2xl border overflow-hidden shadow-sm ${containerClass}`}>
        <div className={`p-6 border-b flex items-center justify-between ${headerClass}`}>
          <div className="flex items-center">
            <div className={`p-2 rounded-lg mr-3 ${currentTheme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : 'bg-indigo-100 text-indigo-600'}`}>
              <Users size={20} />
            </div>
            <h2 className={`text-lg font-bold ${textClass}`}>Team Management</h2>
          </div>
          <button 
            onClick={() => setShowAddMember(true)}
            className={`text-sm px-3 py-1.5 rounded-lg flex items-center ${currentTheme === 'grey' ? 'bg-[#78350f] text-white hover:bg-[#92400e]' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
          >
            <Plus size={16} className="mr-1.5" />
            Add Member
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          {showAddMember && (
            <div className={`p-4 rounded-xl mb-6 animate-in slide-in-from-top-2 border ${isDark ? 'bg-slate-900/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <h3 className={`text-sm font-bold mb-4 ${textClass}`}>Create New User</h3>
              <form onSubmit={handleAddMember} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${labelClass}`}>Full Name</label>
                    <input 
                      type="text" 
                      value={newMemberName}
                      onChange={(e) => setNewMemberName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:border-indigo-500 transition-all ${inputClass}`}
                      required
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${labelClass}`}>Email Address</label>
                    <input 
                      type="email" 
                      value={newMemberEmail}
                      onChange={(e) => setNewMemberEmail(e.target.value)}
                      placeholder="user@restaurant.com"
                      className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:border-indigo-500 transition-all ${inputClass}`}
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={`block text-xs font-medium mb-1 ${labelClass}`}>Set Password</label>
                    <input 
                      type="password" 
                      value={newMemberPassword}
                      onChange={(e) => setNewMemberPassword(e.target.value)}
                      placeholder="••••••••"
                      className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:border-indigo-500 transition-all ${inputClass}`}
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" className={`px-4 py-2 rounded-xl font-medium ${currentTheme === 'grey' ? 'bg-[#78350f] text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                    Create User
                  </button>
                  <button type="button" onClick={() => setShowAddMember(false)} className={`px-4 py-2 rounded-xl font-medium ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:bg-slate-200'}`}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-4">
             {teamMembers.map(member => (
               <div key={member.id} className={`flex items-center justify-between p-4 rounded-xl border ${isDark ? 'bg-slate-900/50 border-slate-700' : currentTheme === 'grey' ? 'bg-[#f5f5f4] border-[#d6d3d1]' : 'bg-slate-50 border-slate-100'}`}>
                 <div className="flex items-center">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mr-4 ${isDark ? 'bg-indigo-500/20 text-indigo-300' : currentTheme === 'grey' ? 'bg-[#e7e5e4] text-[#78350f]' : 'bg-indigo-100 text-indigo-600'}`}>
                     {member.name.charAt(0)}
                   </div>
                   <div>
                     <h4 className={`font-medium ${textClass}`}>{member.name}</h4>
                     <p className={`text-xs ${subTextClass}`}>{member.email}</p>
                   </div>
                 </div>
                 <div className="flex items-center space-x-4">
                   <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                     member.status === 'Active' 
                      ? (isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700')
                      : (isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700')
                   }`}>
                     {member.status}
                   </span>
                   <span className={`text-sm ${subTextClass}`}>{member.role}</span>
                   {member.role !== 'Owner' && (
                     <button onClick={() => handleRemoveMember(member.id)} className="text-red-400 hover:text-red-600 transition-colors">
                       <Trash2 size={16} />
                     </button>
                   )}
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Admin Profile & Security Card (Consolidated) */}
      <div className={`rounded-2xl border overflow-hidden shadow-sm ${containerClass}`}>
         <div className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-6">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg ${currentTheme === 'grey' ? 'bg-[#78350f] text-white' : 'bg-indigo-600 text-white'}`}>
                   {accountName.charAt(0)}
                </div>
                <div>
                   <h2 className={`text-xl font-bold ${textClass}`}>{accountName}</h2>
                   <p className={`${subTextClass}`}>{accountEmail}</p>
                   <p className={`text-xs mt-1 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>Administrator • Owner</p>
                </div>
            </div>
            <button 
              onClick={() => setShowAccountModal(true)}
              className={`flex items-center px-6 py-3 rounded-xl font-bold transition-all ${
                isDark 
                 ? 'bg-slate-700 hover:bg-slate-600 text-white' 
                 : currentTheme === 'grey' 
                   ? 'bg-[#e7e5e4] text-[#44403c] hover:bg-[#d6d3d1]' 
                   : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
              }`}
            >
              <Edit3 size={18} className="mr-2" />
              Edit Profile & Security
            </button>
         </div>
      </div>

      {/* Account Modal - Glass Design */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
           <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl border ${
             isDark 
              ? 'bg-slate-900/95 border-slate-700' 
              : 'bg-white/95 border-white/20'
           }`}>
              <div className={`p-6 border-b flex justify-between items-center ${isDark ? 'border-slate-800' : 'border-gray-100/50'}`}>
                 <h3 className={`text-lg font-bold ${textClass}`}>Account Settings</h3>
                 <button onClick={() => setShowAccountModal(false)} className={`p-1 rounded-full hover:bg-gray-100/10 transition ${isDark ? 'text-slate-400' : 'text-gray-400'}`}>
                    <X size={20} />
                 </button>
              </div>
              <form onSubmit={handleSaveAccountSettings} className="p-6 space-y-6">
                  
                  {/* Personal Info Section */}
                  <div>
                    <h4 className={`text-xs uppercase font-bold tracking-wider mb-4 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>Personal Information</h4>
                    <div className="space-y-4">
                      <div>
                        <label className={`block text-xs font-medium mb-1.5 ${labelClass}`}>Full Name</label>
                        <div className="relative">
                          <User size={16} className={`absolute left-3 top-3 ${isDark ? 'text-slate-500' : 'text-gray-400'}`} />
                          <input 
                            type="text" 
                            value={accountName}
                            onChange={(e) => setAccountName(e.target.value)}
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:border-indigo-500 transition-all ${inputClass} bg-transparent`}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={`block text-xs font-medium mb-1.5 ${labelClass}`}>Email Address</label>
                         <div className="relative">
                          <Mail size={16} className={`absolute left-3 top-3 ${isDark ? 'text-slate-500' : 'text-gray-400'}`} />
                          <input 
                            type="email" 
                            value={accountEmail}
                            onChange={(e) => setAccountEmail(e.target.value)}
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:border-indigo-500 transition-all ${inputClass} bg-transparent`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Security Section */}
                  <div className={`pt-4 border-t ${isDark ? 'border-slate-800' : 'border-gray-100/50'}`}>
                     <h4 className={`text-xs uppercase font-bold tracking-wider mb-4 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>Security Change</h4>
                     <div className="space-y-4">
                       <div>
                         <label className={`block text-xs font-medium mb-1.5 ${labelClass}`}>Current Password</label>
                         <div className="relative">
                           <Lock size={16} className={`absolute left-3 top-3 ${isDark ? 'text-slate-500' : 'text-gray-400'}`} />
                           <input 
                             type={showPassword ? "text" : "password"}
                             value={currentPassword}
                             onChange={(e) => setCurrentPassword(e.target.value)}
                             placeholder="••••••••"
                             className={`w-full pl-10 pr-10 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:border-indigo-500 transition-all ${inputClass} bg-transparent`}
                           />
                         </div>
                       </div>
                       <div>
                         <label className={`block text-xs font-medium mb-1.5 ${labelClass}`}>New Password</label>
                         <div className="relative">
                           <Lock size={16} className={`absolute left-3 top-3 ${isDark ? 'text-slate-500' : 'text-gray-400'}`} />
                           <input 
                             type={showPassword ? "text" : "password"}
                             value={newPassword}
                             onChange={(e) => setNewPassword(e.target.value)}
                             placeholder="New password"
                             className={`w-full pl-10 pr-10 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:border-indigo-500 transition-all ${inputClass} bg-transparent`}
                           />
                           <button 
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                         </div>
                       </div>
                     </div>
                  </div>

                  <div className="pt-4 flex justify-end gap-3">
                     <button 
                       type="button" 
                       onClick={() => setShowAccountModal(false)}
                       className={`px-4 py-2 rounded-xl font-medium ${isDark ? 'text-slate-400 hover:bg-slate-800/50' : 'text-gray-500 hover:bg-gray-100/50'}`}
                     >
                       Cancel
                     </button>
                     <button 
                       type="submit"
                       className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                     >
                       Save Changes
                     </button>
                  </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};