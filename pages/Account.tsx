
import React, { useState } from 'react';
import { useApp } from '../store';

const Account: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { user, darkMode, updateUserSecurity, logout } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'security' | 'coins'>('profile');

  if (!user) {
    onNavigate('login');
    return null;
  }

  return (
    <div className={`container mx-auto px-4 py-16 min-h-screen transition-all ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Sidebar Nav */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <div className={`p-10 rounded-[3rem] shadow-2xl border transition-all sticky top-32 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <div className="flex flex-col items-center mb-12">
               <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center text-white text-3xl font-black italic mb-4">
                 {user.name[0]}
               </div>
               <h2 className="text-xl font-black uppercase italic tracking-tighter">{user.name}</h2>
               <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Elite Member since {new Date(user.joinedAt).getFullYear()}</p>
            </div>
            
            <div className="space-y-4">
              {(['profile', 'security', 'coins'] as const).map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveSubTab(tab)}
                  className={`w-full text-left p-4 rounded-2xl transition-all font-black uppercase text-[10px] tracking-[0.3em] ${activeSubTab === tab ? (darkMode ? 'bg-slate-100 text-slate-900 shadow-2xl' : 'bg-slate-800 text-white shadow-xl') : 'hover:bg-slate-400/10 opacity-60 hover:opacity-100'}`}
                >
                  {tab}
                </button>
              ))}
              <button 
                onClick={logout}
                className="w-full text-left p-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] text-red-500 hover:bg-red-500/10 transition-all border-t border-slate-700/20 pt-8"
              >
                Terminate Session
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeSubTab === 'profile' && (
             <div className="animate-in fade-in duration-700 space-y-12">
                <h1 className="text-5xl font-black italic tracking-tighter uppercase mb-2">Personal Registry</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Nomenclature</span>
                      <p className="text-xl font-black border-b border-slate-400 pb-2">{user.name}</p>
                   </div>
                   <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Communication Vector</span>
                      <p className="text-xl font-black border-b border-slate-400 pb-2">{user.email}</p>
                   </div>
                </div>
                
                <div className="pt-16">
                   <h3 className="text-sm font-black uppercase tracking-[0.4em] mb-10 text-slate-400 flex items-center gap-4">
                      <div className="w-8 h-px bg-slate-400"></div> Recently Accessed Vectors
                   </h3>
                   <div className="flex flex-wrap gap-4">
                      {user.recentSearches.length === 0 ? (
                         <span className="opacity-40 italic font-bold">No recent search data found in local storage.</span>
                      ) : (
                        user.recentSearches.map(s => (
                           <span key={s} className="px-6 py-2 rounded-full border border-slate-300 text-[10px] font-black uppercase tracking-widest">{s}</span>
                        ))
                      )}
                   </div>
                </div>
             </div>
          )}

          {activeSubTab === 'security' && (
             <div className="animate-in fade-in duration-700 space-y-12">
                <h1 className="text-5xl font-black italic tracking-tighter uppercase mb-2">Vault Protocol</h1>
                <div className="space-y-8">
                   <div className={`p-8 rounded-[2.5rem] border flex justify-between items-center ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                      <div>
                         <h4 className="font-black uppercase text-sm tracking-widest">App Command Lock</h4>
                         <p className="text-xs font-bold text-slate-500">Require code on initialization.</p>
                      </div>
                      <button 
                        onClick={() => updateUserSecurity({ ...user.security, appLock: !user.security.appLock })}
                        className={`w-14 h-8 rounded-full relative transition-all duration-500 ${user.security.appLock ? 'bg-slate-800' : 'bg-slate-300'}`}
                      >
                         <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all duration-500 ${user.security.appLock ? 'left-7' : 'left-1'}`}></div>
                      </button>
                   </div>

                   <div className={`p-8 rounded-[2.5rem] border flex justify-between items-center ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                      <div>
                         <h4 className="font-black uppercase text-sm tracking-widest">Biometric Bond</h4>
                         <p className="text-xs font-bold text-slate-500">Access vault via unique biological signature.</p>
                      </div>
                      <button 
                        onClick={() => updateUserSecurity({ ...user.security, biometric: !user.security.biometric })}
                        className={`w-14 h-8 rounded-full relative transition-all duration-500 ${user.security.biometric ? 'bg-slate-800' : 'bg-slate-300'}`}
                      >
                         <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all duration-500 ${user.security.biometric ? 'left-7' : 'left-1'}`}></div>
                      </button>
                   </div>
                </div>
             </div>
          )}

          {activeSubTab === 'coins' && (
             <div className="animate-in fade-in duration-700 space-y-12">
                <h1 className="text-5xl font-black italic tracking-tighter uppercase mb-2">Wealth Reserve</h1>
                <div className={`p-16 rounded-[4rem] bg-slate-800 text-white shadow-2xl relative overflow-hidden`}>
                   <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                   <div className="relative z-10 flex flex-col md:flex-row justify-between items-center">
                      <div>
                         <span className="text-[10px] font-black uppercase tracking-[0.5em] opacity-40">Coinage Balance</span>
                         <div className="text-7xl font-black italic tracking-tighter text-yellow-400 mb-2">🪙 {user.superCoins}</div>
                         <p className="text-sm font-bold text-slate-300 italic">Valid for platinum redemption across Ramesh & Co. Archive.</p>
                      </div>
                      <button className="bg-white text-slate-900 font-black uppercase text-xs tracking-[0.4em] px-12 py-5 rounded-full hover:scale-105 transition-all shadow-2xl">Redeem Assets</button>
                   </div>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;
