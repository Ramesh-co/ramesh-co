
import React from 'react';
import { Product } from '../types';
import { useApp } from '../store';

const ProductDetail: React.FC<{ product: Product; onNavigate: (page: string) => void }> = ({ product, onNavigate }) => {
  const { addToCart, addToWishlist, wishlist, darkMode, user } = useApp();

  const isWishlisted = wishlist.some(p => p.id === product.id);

  const handleAddToCart = () => {
    if (!user) {
      alert('Authentication Required: Please Login to add items to your cart.');
      onNavigate('login');
      return;
    }
    addToCart(product);
    alert('Asset successfully added to your cart.');
  };

  const handleBuyNow = () => {
    if (!user) {
      alert('Authentication Required: Please Login to finalize this acquisition.');
      onNavigate('login');
      return;
    }
    addToCart(product);
    onNavigate('checkout');
  };

  const handleWishlistClick = () => {
    if (!user) {
      alert('Authentication Required: Please Login to save items.');
      onNavigate('login');
      return;
    }
    if (!isWishlisted) addToWishlist(product);
  };

  return (
    <div className={`container mx-auto p-8 md:p-20 rounded-[4rem] shadow-2xl my-16 border transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
      <div className="flex flex-col lg:flex-row gap-24">
        {/* Images and Buy Buttons */}
        <div className="w-full lg:w-[600px] flex-shrink-0">
          <div className={`border p-16 rounded-[3.5rem] sticky top-40 transition-all ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
            <div className="aspect-square flex items-center justify-center p-8 bg-white rounded-[3rem] shadow-inner">
              <img src={product.image} alt={product.name} className="max-w-full max-h-[450px] object-contain drop-shadow-2xl transition-all hover:scale-110 duration-1000 grayscale group-hover:grayscale-0" />
            </div>
            <div className="flex flex-col sm:flex-row gap-6 mt-14">
              <button 
                onClick={handleAddToCart}
                className={`flex-1 py-6 rounded-3xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-4 shadow-2xl transition-all hover:scale-105 ${darkMode ? 'bg-slate-700 text-white border border-slate-600' : 'bg-slate-800 text-white'}`}
              >
                ADD TO SELECTION
              </button>
              <button 
                onClick={handleBuyNow}
                className={`flex-1 py-6 rounded-3xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-4 shadow-2xl transition-all hover:scale-105 border-2 ${darkMode ? 'bg-white text-slate-900 border-white' : 'bg-slate-100 text-slate-900 border-slate-200'}`}
              >
                INSTANT ACQUIRE
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 py-10">
          <nav className="text-[11px] font-black uppercase tracking-[0.5em] opacity-40 mb-10 flex gap-4">
            <span>Ramesh & Co.</span> <span className="opacity-20">/</span>
            <span>{product.category}</span> <span className="opacity-20">/</span>
            <span className="text-slate-500">{product.name}</span>
          </nav>
          
          <h1 className="text-5xl font-black italic tracking-tighter uppercase mb-10 leading-tight drop-shadow-sm">{product.name}</h1>
          
          <div className="flex items-center gap-6 mb-12">
            <span className={`text-[11px] font-black px-5 py-2 rounded-full flex items-center gap-2 ${darkMode ? 'bg-slate-100 text-slate-900' : 'bg-slate-800 text-white'}`}>
              {product.rating} ★
            </span>
            <span className="text-slate-400 text-[10px] font-black tracking-[0.3em] uppercase">{product.reviewsCount} AUDITED REVIEWS</span>
            <div className="h-6 w-px bg-slate-700/20"></div>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse"></div>
               <span className="text-slate-500 text-[10px] font-black tracking-[0.4em] italic uppercase">Exclusive Release</span>
            </div>
          </div>

          <div className="flex items-center gap-10 mb-16">
            <span className="text-7xl font-black italic tracking-tighter">₹{product.price}</span>
            <div className="flex flex-col gap-1">
              <span className="text-slate-400 line-through text-lg font-bold">VALUED ₹{product.originalPrice}</span>
              <span className="text-slate-500 font-black text-[11px] uppercase tracking-[0.4em]">{product.discount}% PLATINUM BENEFIT</span>
            </div>
          </div>

          <div className="space-y-8 mb-16 border-l-[6px] border-slate-800 pl-10">
            <h3 className="font-black text-[11px] uppercase tracking-[0.5em] text-slate-400">Merchant Privileges</h3>
            <div className="flex items-start gap-5 text-base font-bold text-slate-600">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mt-2"></div>
              <span><span className="uppercase text-[11px] tracking-widest font-black text-slate-800">Elite Rebate:</span> 15% instant reduction on Ramesh & Co. Infinite Cards.</span>
            </div>
            <div className="flex items-start gap-5 text-base font-bold text-slate-600">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mt-2"></div>
              <span><span className="uppercase text-[11px] tracking-widest font-black text-slate-800">Founder Privilege:</span> Complimentary lifetime concierge for this specific asset.</span>
            </div>
          </div>

          <div className="pt-16 border-t border-dashed border-slate-700/20">
            <h3 className="font-black text-2xl italic mb-8 tracking-tighter uppercase">Curator's Insights</h3>
            <p className="text-slate-500 leading-relaxed font-medium text-xl italic">{product.description}</p>
          </div>

          <div className="mt-16 flex gap-4 flex-wrap">
            {product.tags.map(tag => (
              <span key={tag} className={`px-6 py-2.5 rounded-full text-[10px] font-black tracking-[0.3em] transition-all hover:bg-slate-800 hover:text-white ${darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-slate-50 border border-slate-200'}`}>#{tag.toUpperCase()}</span>
            ))}
          </div>

          <button 
            onClick={handleWishlistClick}
            className={`mt-24 flex items-center gap-5 font-black uppercase text-[11px] tracking-[0.5em] transition-all ${isWishlisted ? 'text-slate-400' : 'text-slate-500 hover:text-slate-800 hover:scale-105'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${isWishlisted ? 'text-slate-800' : ''}`} fill={isWishlisted ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {isWishlisted ? 'PERMANENTLY SECURED' : 'ARCHIVE IN WISHLIST'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
