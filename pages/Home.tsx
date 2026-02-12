
import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../store';
import { CATEGORIES, SORT_OPTIONS } from '../constants';

const Home: React.FC<{ onNavigate: (page: string, data?: any) => void }> = ({ onNavigate }) => {
  const { products, searchQuery, addToWishlist, wishlist, darkMode, banners, user, storeMode } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Relevance');
  const [activeBanner, setActiveBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBanner(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
                             p.category.toLowerCase().includes(searchQuery.toLowerCase());
                             
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        
        // Filtering logic:
        // Main Store shows EVERYTHING.
        // Specific stores (Grocery, Fashion) only show what admin assigned to them.
        const matchesStore = storeMode === 'Main' || p.storeType === storeMode;
        
        return matchesSearch && matchesCategory && matchesStore;
      })
      .sort((a, b) => {
        if (sortBy === 'Price: Low to High') return a.price - b.price;
        if (sortBy === 'Price: High to Low') return b.price - a.price;
        return 0;
      });
  }, [products, searchQuery, selectedCategory, sortBy, storeMode]);

  const handleBannerAction = (category: string) => {
    setSelectedCategory(category);
    const section = document.getElementById('products-grid');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWishlistClick = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    if (!user) {
      alert('Vision Error: Authentication Required for Curated List.');
      onNavigate('login');
      return;
    }
    addToWishlist(product);
  };

  return (
    <div className={`transition-colors duration-500 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50'}`}>
      
      {/* Top Zones */}
      <div className="bg-slate-800 py-4 border-b border-white/5">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleBannerAction('All')}>
             <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-black text-slate-900 group-hover:scale-110 transition-all">🪙</div>
             <div className="flex flex-col">
               <span className="text-white text-[10px] font-black uppercase tracking-widest">Super Coins</span>
               <span className="text-yellow-400 text-[10px] font-bold">Earn 10% Back</span>
             </div>
          </div>
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setSortBy('Price: Low to High')}>
             <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-black text-white group-hover:scale-110 transition-all">🔥</div>
             <div className="flex flex-col">
               <span className="text-white text-[10px] font-black uppercase tracking-widest">Hot Deals</span>
               <span className="text-red-400 text-[10px] font-bold">Ends in 2h</span>
             </div>
          </div>
          <div className="flex items-center gap-3 cursor-pointer group">
             <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-black text-white group-hover:scale-110 transition-all">📦</div>
             <div className="flex flex-col">
               <span className="text-white text-[10px] font-black uppercase tracking-widest">New Arrival</span>
               <span className="text-blue-400 text-[10px] font-bold">Elite Stock</span>
             </div>
          </div>
        </div>
      </div>

      <div className="relative h-[250px] md:h-[450px] overflow-hidden group">
        {banners.map((banner, i) => (
          <div 
            key={banner.id} 
            className={`absolute inset-0 transition-all duration-1000 transform ${activeBanner === i ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          >
            <img src={banner.image} alt={banner.title} className="w-full h-full object-cover grayscale opacity-40 brightness-50" />
            <div className="absolute inset-0 flex flex-col justify-center px-12 text-white">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] mb-4 text-slate-400">{banner.storeType || 'Main'} EXCLUSIVE</span>
              <h2 className="text-4xl md:text-7xl font-black mb-2 uppercase italic tracking-tighter drop-shadow-2xl">{banner.title}</h2>
              <p className="text-xl md:text-2xl font-bold text-slate-300 uppercase tracking-widest drop-shadow-lg mb-8">{banner.subtitle}</p>
              <button 
                onClick={() => handleBannerAction(banner.link)}
                className="bg-slate-100 text-slate-900 font-black uppercase text-xs tracking-[0.2em] px-10 py-4 rounded-full w-fit hover:bg-white hover:scale-110 transition-all border border-slate-300 shadow-2xl"
              >
                Enter Archive
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 py-16" id="products-grid">
        {/* Recommendation Zone if search is active */}
        {searchQuery && (
           <div className="mb-20 animate-in fade-in slide-in-from-top-10 duration-1000">
              <h2 className="text-sm font-black uppercase tracking-[0.4em] mb-8 text-slate-400 flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                 {user ? `AI Predicted Interests for ${user.name}` : `AI Recommended Results`}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 {filteredProducts.slice(0, 4).map(p => (
                    <div key={p.id} onClick={() => onNavigate('product-detail', p)} className="p-6 rounded-[2rem] border-2 border-dashed border-slate-300/30 flex gap-4 items-center cursor-pointer hover:bg-slate-400/5 transition-colors">
                       <img src={p.image} className="w-16 h-16 object-contain grayscale" />
                       <div className="overflow-hidden">
                          <h4 className="font-black uppercase text-[10px] truncate">{p.name}</h4>
                          <span className="text-blue-500 font-black text-xs italic">Match: 98%</span>
                       </div>
                    </div>
                 ))}
                 {filteredProducts.length === 0 && (
                   <p className="col-span-full py-10 text-center text-slate-400 font-black uppercase tracking-widest opacity-50 italic">No assets found in the current vision spectrum.</p>
                 )}
              </div>
           </div>
        )}

        <div className="flex flex-col lg:flex-row gap-16">
          <aside className="w-full lg:w-80 flex-shrink-0">
            <div className={`p-10 rounded-[2.5rem] shadow-2xl sticky top-32 border transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <h2 className={`text-xs font-black mb-10 uppercase tracking-[0.4em] border-b pb-6 ${darkMode ? 'text-slate-100 border-slate-800' : 'text-slate-800 border-slate-100'}`}>The Archives</h2>
              <div className="space-y-4">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left p-4 rounded-2xl transition-all font-black uppercase text-[10px] tracking-[0.2em] ${selectedCategory === cat ? (darkMode ? 'bg-slate-100 text-slate-900 shadow-2xl' : 'bg-slate-800 text-white shadow-xl') : 'hover:bg-slate-400/10 opacity-60 hover:opacity-100'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              
              <div className="mt-12 p-6 rounded-3xl bg-slate-50 border border-slate-100">
                 <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-2">Offer Center</span>
                 <p className="text-[10px] font-bold text-slate-800">Use code <span className="text-blue-600">RAMESH50</span> for 50% extra coins.</p>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
              <div>
                <h1 className="text-4xl font-black uppercase tracking-tighter italic border-l-8 border-slate-800 pl-8 mb-2">Curated Assets</h1>
                <p className="text-[10px] uppercase tracking-[0.3em] opacity-40 font-bold">Ramesh & Co. • {storeMode} Collection</p>
              </div>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className={`p-4 rounded-2xl font-black uppercase text-[10px] tracking-widest outline-none border transition-all ${darkMode ? 'bg-slate-800 text-slate-100 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}
              >
                {SORT_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-10 md:gap-14">
              {filteredProducts.map(product => {
                const isWishlisted = wishlist.some(p => p.id === product.id);
                return (
                  <div 
                    key={product.id} 
                    onClick={() => onNavigate('product-detail', product)}
                    className={`group relative rounded-[3rem] overflow-hidden cursor-pointer transition-all duration-700 transform hover:-translate-y-6 hover:shadow-[0_60px_100px_-30px_rgba(15,23,42,0.4)] border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl'}`}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden p-8 bg-slate-50 transition-colors group-hover:bg-slate-100/50">
                      <img src={product.image} alt={product.name} className="w-full h-full object-contain transition-all duration-1000 group-hover:scale-110 group-hover:rotate-2 grayscale group-hover:grayscale-0" />
                      <button 
                        onClick={(e) => handleWishlistClick(e, product)}
                        className={`absolute top-8 right-8 p-4 rounded-full shadow-2xl transition-all duration-500 z-10 ${isWishlisted ? 'bg-slate-800 text-white scale-125' : 'bg-white/90 text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={isWishlisted ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                      </button>
                    </div>
                    
                    <div className="p-8 md:p-10 relative z-10 transition-all duration-500">
                      <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3">{product.category}</div>
                      <h3 className={`font-black text-lg mb-4 leading-tight group-hover:text-slate-600 transition-colors duration-300 uppercase tracking-tighter`}>{product.name}</h3>
                      <div className="flex items-center gap-3 mb-8">
                        <span className={`text-[10px] font-black px-4 py-1.5 rounded-full flex items-center gap-1.5 ${darkMode ? 'bg-slate-800 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>{product.rating} ★</span>
                      </div>
                      <div className="flex items-end justify-between border-t border-slate-100 pt-8">
                        <div>
                          <div className={`text-3xl font-black italic tracking-tighter ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>₹{product.price}</div>
                        </div>
                        <span className="text-[10px] font-black text-slate-500 border border-slate-200 px-3 py-1 rounded-lg uppercase tracking-widest">{product.discount}% Benefit</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 border-4 border-transparent group-hover:border-slate-400/20 rounded-[3rem] pointer-events-none transition-all duration-700"></div>
                  </div>
                );
              })}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;
