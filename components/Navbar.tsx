
import React, { useState, useRef } from 'react';
import { useApp } from '../store';

const Navbar: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { cart, user, searchQuery, setSearchQuery, logout, darkMode, setDarkMode, storeMode, setStoreMode, products } = useApp();
  const [showDropdown, setShowDropdown] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleImageSearchClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsScanning(true);
      // Simulate AI analysis of the image
      setTimeout(() => {
        setIsScanning(false);
        // Extract a "feature" from the image (mocking it by picking a random category or tag from existing products)
        const categories = ['Leather', 'Wireless', 'Organic', 'Watch', 'Electronics'];
        const randomFeature = categories[Math.floor(Math.random() * categories.length)];
        
        alert(`Vision Engine: Analyzing image... Found: ${randomFeature}. Redirecting to matches.`);
        setSearchQuery(randomFeature.toLowerCase());
        onNavigate('home');
      }, 2500);
    }
  };

  return (
    <nav className={`${darkMode ? 'bg-slate-900 border-b border-slate-800' : 'bg-slate-800'} text-white sticky top-0 z-40 shadow-lg transition-colors duration-300`}>
      {/* Hidden File Input for Image Search */}
      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />

      <div className="container mx-auto px-4 py-2 flex items-center justify-between border-b border-white/5 bg-black/10">
        <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest opacity-60">
           {['Main', 'Grocery', 'Fashion'].map(m => (
             <button 
              key={m} 
              onClick={() => setStoreMode(m as any)}
              className={`hover:opacity-100 transition-opacity ${storeMode === m ? 'text-slate-300 underline underline-offset-4' : ''}`}
             >
               {m} Store
             </button>
           ))}
        </div>
        <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-yellow-400 animate-pulse">
           ⭐ Founder's Benefits Active ⭐
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-3 flex items-center gap-3 md:gap-8">
        <div 
          onClick={() => onNavigate('home')} 
          className="cursor-pointer flex flex-col leading-none flex-shrink-0 group"
        >
          <span className="text-xl md:text-2xl font-black tracking-tighter italic group-hover:text-slate-300 transition-colors">RAMESH & CO.</span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 opacity-90">{storeMode} Selection</span>
        </div>

        <div className="flex-1 relative hidden sm:block">
          <input
            type="text"
            placeholder={`Search ${storeMode.toLowerCase()} assets...`}
            className={`${darkMode ? 'bg-slate-800 text-white border-slate-700' : 'bg-slate-100 text-slate-800'} w-full py-2 px-4 pr-24 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-400 transition-all border-transparent`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute right-0 top-0 h-full flex items-center gap-2 px-3">
            <button 
              onClick={handleImageSearchClick} 
              title="Search by Image"
              className={`${darkMode ? 'text-slate-400' : 'text-slate-600'} hover:text-slate-300 transition-colors p-1.5 rounded-full hover:bg-slate-700/50`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${isScanning ? 'animate-spin text-yellow-400' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <button className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6 font-semibold text-[14px]">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full ${darkMode ? 'bg-slate-100 text-slate-900' : 'bg-slate-700 text-slate-100'} transition-all hover:scale-110`}
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14.5 12a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            )}
          </button>

          {user ? (
            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className={`px-4 py-1.5 rounded-lg hover:shadow-lg transition-all flex items-center gap-1 border ${darkMode ? 'bg-slate-800 text-slate-100 border-slate-700' : 'bg-slate-100 text-slate-800 border-slate-200'}`}
              >
                <span className="max-w-[80px] truncate font-black uppercase text-xs tracking-tighter">{user.name}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
              </button>
              
              {showDropdown && (
                <div className={`absolute top-full right-0 mt-2 w-56 rounded-xl shadow-2xl overflow-hidden border transition-all z-50 ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-800'}`}>
                  <button onClick={() => {onNavigate('account'); setShowDropdown(false)}} className="w-full p-4 text-left hover:bg-slate-700/50 flex items-center gap-3 text-xs font-black uppercase tracking-widest">
                    My Account
                  </button>
                  <button onClick={() => {onNavigate('my-orders'); setShowDropdown(false)}} className="w-full p-4 text-left hover:bg-slate-700/50 flex items-center gap-3 text-xs font-black uppercase tracking-widest">
                    My Orders
                  </button>
                  <button onClick={() => {onNavigate('wishlist'); setShowDropdown(false)}} className="w-full p-4 text-left hover:bg-slate-700/50 flex items-center gap-3 text-xs font-black uppercase tracking-widest">
                    Wishlist
                  </button>
                  {user.role === 'admin' && (
                    <button onClick={() => {onNavigate('admin'); setShowDropdown(false)}} className="w-full p-4 text-left hover:bg-slate-700/50 flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest italic border-t border-slate-700/30">
                      Admin Command
                    </button>
                  )}
                  <button onClick={() => {logout(); setShowDropdown(false)}} className="w-full p-4 text-left hover:bg-red-500/10 text-red-400 flex items-center gap-3 border-t border-slate-700 text-xs font-black uppercase tracking-widest">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => onNavigate('login')} className="bg-slate-100 text-slate-800 px-6 py-1.5 rounded-lg hover:shadow-lg font-black uppercase text-xs tracking-widest transition-all hover:bg-white">Login</button>
          )}

          <button onClick={() => onNavigate('cart')} className="flex items-center gap-2 group">
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-slate-100 text-slate-900 text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-black border border-slate-800">{cartCount}</span>}
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
