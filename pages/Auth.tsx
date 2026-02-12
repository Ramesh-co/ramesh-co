
import React, { useState } from 'react';
import { useApp } from '../store';

const Auth: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { login, adminLogin, register, resetPassword, darkMode, registeredUsers } = useApp();
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | 'admin'>('login');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleInitialProceed = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'admin') {
      if (adminLogin(email, password)) {
        onNavigate('admin');
      } else {
        alert('Access Denied: Invalid Security Code.');
      }
      return;
    }

    if (mode === 'signup') {
      if (registeredUsers.find(u => u.email === email)) {
        alert('Identity already exists. Please log in.');
        setMode('login');
        return;
      }
      setShowOtpPopup(true);
      return;
    }

    if (mode === 'login') {
      const userFound = registeredUsers.find(u => u.email === email);
      if (!userFound) {
        alert('Identity not found. Please register first.');
        setMode('signup');
        return;
      }
      setShowOtpPopup(true);
      return;
    }

    if (mode === 'forgot') {
      const userFound = registeredUsers.find(u => u.email === email);
      if (!userFound) {
        alert('Identity not recognized.');
        return;
      }
      setShowOtpPopup(true);
      return;
    }
  };

  const handleVerifyOtp = () => {
    if (otp === '1234') {
      if (mode === 'signup') {
        register(name, email, password);
        onNavigate('home');
      } else if (mode === 'login') {
        login(email);
        onNavigate('home');
      } else if (mode === 'forgot') {
        resetPassword(email, newPassword);
        alert('Access restored. Please Login.');
        setMode('login');
      }
      setShowOtpPopup(false);
    } else {
      alert('Verification Failed. Use code: 1234');
    }
  };

  return (
    <div className={`min-h-[95vh] flex items-center justify-center p-6 transition-all duration-700 ${darkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
      <div className={`w-full max-w-7xl flex flex-col md:flex-row shadow-[0_80px_150px_-30px_rgba(0,0,0,0.6)] rounded-[4rem] overflow-hidden min-h-[800px] border transition-all duration-1000 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
        
        {/* Decorative Sidebar */}
        <div className={`w-full md:w-2/5 p-20 text-white flex flex-col justify-between relative overflow-hidden transition-all duration-1000 ${darkMode ? 'bg-slate-800' : 'bg-slate-700'}`}>
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%"><pattern id="gridAuth" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="1"/></pattern><rect width="100%" height="100%" fill="url(#gridAuth)" /></svg>
          </div>
          
          <div className="relative z-10">
            <h2 className="text-6xl md:text-7xl font-black italic tracking-tighter mb-10 uppercase leading-[0.85]">
              {mode === 'admin' ? 'SYSTEM\nVAULT' : (mode === 'login' ? 'VERIFY\nACCESS' : (mode === 'signup' ? 'REGISTER\nBOND' : 'RESET\nVAULT'))}
            </h2>
            <div className="w-24 h-1.5 bg-white mb-10"></div>
            <p className="text-2xl font-bold opacity-60 tracking-tighter text-slate-300 leading-tight uppercase">
              {mode === 'admin' ? 'Operational command entry.' : 'Curate your exclusive retail experience.'}
            </p>
          </div>
          
          <div className="mt-auto relative z-10">
            <span className="text-[12rem] font-black italic tracking-tighter block opacity-10 select-none">RC</span>
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-1 p-16 md:p-24 flex flex-col justify-center">
          <div className={`flex mb-16 p-2 rounded-[2.5rem] border transition-all ${darkMode ? 'bg-slate-800 border-slate-700 shadow-inner' : 'bg-slate-100 border-slate-200 shadow-inner'}`}>
            {(['login', 'signup', 'admin'] as const).map((m) => (
              <button 
                key={m}
                type="button"
                onClick={() => { setMode(m); setShowOtpPopup(false); }}
                className={`flex-1 py-5 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.4em] transition-all ${mode === m ? (darkMode ? 'bg-white text-slate-900 shadow-2xl scale-105' : 'bg-slate-800 text-white shadow-2xl scale-105') : 'text-slate-400 hover:text-slate-600'}`}
              >
                {m}
              </button>
            ))}
          </div>

          <form onSubmit={handleInitialProceed} className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="space-y-12">
              {mode === 'signup' && (
                <div className="group">
                  <input 
                    type="text" required placeholder="GIVEN IDENTITY NAME"
                    className={`w-full py-6 bg-transparent border-b-2 outline-none font-black uppercase text-[12px] tracking-[0.4em] transition-all ${darkMode ? 'border-slate-700 text-white focus:border-white' : 'border-slate-200 focus:border-slate-800'}`}
                    value={name} onChange={e => setName(e.target.value)}
                  />
                </div>
              )}
              <div className="group">
                <input 
                  type="email" required placeholder="COMMUNICATION EMAIL"
                  className={`w-full py-6 bg-transparent border-b-2 outline-none font-black uppercase text-[12px] tracking-[0.4em] transition-all ${darkMode ? 'border-slate-700 text-white focus:border-white' : 'border-slate-200 focus:border-slate-800'}`}
                  value={email} onChange={e => setEmail(e.target.value)}
                />
              </div>
              {(mode === 'admin' || mode === 'signup') && (
                <div className="group">
                  <input 
                    type="password" required placeholder="ACCESS CODE"
                    className={`w-full py-6 bg-transparent border-b-2 outline-none font-black uppercase text-[12px] tracking-[0.4em] transition-all ${darkMode ? 'border-slate-700 text-white focus:border-white' : 'border-slate-200 focus:border-slate-800'}`}
                    value={password} onChange={e => setPassword(e.target.value)}
                  />
                </div>
              )}
              {mode === 'login' && (
                <div className="flex justify-end">
                   <p onClick={() => setMode('forgot')} className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 cursor-pointer hover:text-slate-800 transition-colors border-b border-transparent hover:border-slate-800 pb-1">Restore Access?</p>
                </div>
              )}
            </div>

            <button type="submit" className={`w-full py-7 rounded-[2.5rem] font-black uppercase text-[12px] tracking-[0.5em] shadow-2xl transition-all hover:scale-[1.03] active:scale-95 ${mode === 'admin' ? 'bg-slate-500 text-white' : 'bg-slate-800 text-white hover:bg-slate-700'}`}>
              AUTHENTICATE IDENTITY
            </button>
          </form>
        </div>
      </div>

      {/* OTP POPUP MODAL */}
      {showOtpPopup && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/95 backdrop-blur-2xl animate-in fade-in duration-500">
           <div className={`p-16 rounded-[4rem] max-w-xl w-full text-center shadow-[0_0_150px_rgba(0,0,0,0.8)] border animate-in zoom-in-95 duration-500 ${darkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-slate-200'}`}>
              <h3 className="text-4xl font-black italic tracking-tighter uppercase mb-4">Transmission Sent</h3>
              <p className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 mb-12">Verify registry communication for {email}</p>
              
              <div className="space-y-12">
                 <input 
                    type="text" required maxLength={4} placeholder="0000"
                    className={`w-full py-8 bg-transparent border-b-4 outline-none text-6xl tracking-[1.5em] text-center font-black ${darkMode ? 'border-slate-600 text-white focus:border-white' : 'border-slate-200 focus:border-slate-800'}`}
                    value={otp} onChange={e => setOtp(e.target.value)}
                 />
                 
                 {mode === 'forgot' && (
                    <input 
                      type="password" required placeholder="NEW ACCESS CODE"
                      className={`w-full py-5 bg-transparent border-b-2 outline-none font-black uppercase text-xs tracking-[0.4em] text-center ${darkMode ? 'border-slate-700 text-white' : 'border-slate-200'}`}
                      value={newPassword} onChange={e => setNewPassword(e.target.value)}
                    />
                 )}

                 <div className="flex gap-6">
                    <button onClick={handleVerifyOtp} className="flex-1 bg-slate-800 text-white py-6 rounded-3xl font-black uppercase text-[11px] tracking-[0.4em] shadow-2xl hover:scale-105 transition-all">VERIFY BOND</button>
                    <button onClick={() => setShowOtpPopup(false)} className="px-10 py-6 font-black uppercase text-[10px] tracking-widest opacity-40 hover:opacity-100 transition-all">ABORT</button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Auth;
