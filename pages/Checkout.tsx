
import React, { useState } from 'react';
import { useApp } from '../store';
import { Address } from '../types';

const Checkout: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { cart, updateCartQuantity, removeFromCart, placeOrder, darkMode } = useApp();
  const [step, setStep] = useState<'cart' | 'address' | 'payment' | 'success'>('cart');
  const [address, setAddress] = useState<Address>({
    fullName: '', phone: '', pincode: '', locality: '', addressLine: '', city: '', state: ''
  });

  const totalOriginal = cart.reduce((sum, item) => sum + (item.originalPrice * item.quantity), 0);
  const totalDiscount = cart.reduce((sum, item) => sum + ((item.originalPrice - item.price) * item.quantity), 0);
  const finalTotal = totalOriginal - totalDiscount;

  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="container mx-auto p-20 text-center flex flex-col items-center">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-8">
          <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        </div>
        <h2 className="text-3xl font-black italic tracking-tighter mb-4 uppercase">Registry Empty</h2>
        <p className="text-slate-500 font-bold mb-10 uppercase text-xs tracking-widest">Your curated selection is currently devoid of assets.</p>
        <button onClick={() => onNavigate('home')} className="bg-slate-800 text-white px-12 py-4 rounded-full font-black uppercase text-xs tracking-[0.2em] shadow-2xl hover:scale-110 transition-all">START EXPLORATION</button>
      </div>
    );
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePayment = () => {
    placeOrder(address);
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="container mx-auto py-24 px-6 text-center animate-in zoom-in duration-500">
        <div className="mb-10 inline-block relative">
          <div className="absolute inset-0 bg-slate-400 opacity-20 blur-3xl rounded-full"></div>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32 text-slate-800 mx-auto relative z-10 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-6">TRANSACTION SUCCESS</h1>
        <p className={`text-xl font-bold mb-12 uppercase tracking-widest max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Ramesh & Co. acknowledges your acquisition. Logistics are in motion.</p>
        <button 
          onClick={() => onNavigate('home')}
          className="bg-slate-800 text-white px-16 py-5 font-black text-xs tracking-[0.3em] rounded-full shadow-2xl hover:bg-slate-700 hover:scale-110 transition-all"
        >
          RETURN TO GALLERY
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
      <div className="flex-1 space-y-8">
        {/* Progress Timeline Header */}
        <div className="flex justify-between items-center px-6 py-10 rounded-[3rem] bg-slate-800 text-white shadow-2xl mb-4 overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <svg width="100%" height="100%"><pattern id="grid2" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="1"/></pattern><rect width="100%" height="100%" fill="url(#grid2)" /></svg>
          </div>
          <div className="flex-1 flex flex-col items-center">
             <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-black text-xs mb-2 ${step === 'cart' ? 'bg-white text-slate-800' : 'bg-slate-600 border-slate-500'}`}>1</div>
             <span className="text-[8px] font-black uppercase tracking-widest opacity-60">Curate</span>
          </div>
          <div className="w-12 h-px bg-slate-600"></div>
          <div className="flex-1 flex flex-col items-center">
             <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-black text-xs mb-2 ${step === 'address' ? 'bg-white text-slate-800' : 'bg-slate-600 border-slate-500'}`}>2</div>
             <span className="text-[8px] font-black uppercase tracking-widest opacity-60">Locate</span>
          </div>
          <div className="w-12 h-px bg-slate-600"></div>
          <div className="flex-1 flex flex-col items-center">
             <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-black text-xs mb-2 ${step === 'payment' ? 'bg-white text-slate-800' : 'bg-slate-600 border-slate-500'}`}>3</div>
             <span className="text-[8px] font-black uppercase tracking-widest opacity-60">Acquire</span>
          </div>
        </div>

        {/* Dynamic Content Steps */}
        {step === 'cart' && (
          <div className={`rounded-[3rem] shadow-2xl overflow-hidden border transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <h2 className="p-8 text-sm font-black uppercase tracking-[0.3em] border-b opacity-40">Asset Selection</h2>
            <div className="divide-y divide-slate-100">
              {cart.map(item => (
                <div key={item.id} className="p-10 flex flex-col sm:flex-row gap-10 group">
                  <div className="w-32 h-32 flex-shrink-0 bg-slate-50 rounded-3xl p-4 transition-all group-hover:bg-slate-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black italic tracking-tighter text-xl uppercase mb-2">{item.name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-6">Platinum Tier Vendor: Ramesh & Co.</p>
                    <div className="flex items-center gap-6">
                      <span className="text-slate-400 line-through text-xs font-bold">₹{item.originalPrice}</span>
                      <span className="text-3xl font-black italic tracking-tighter">₹{item.price}</span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between items-end">
                    <div className="flex items-center gap-4 bg-slate-100 p-2 rounded-2xl">
                      <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-black shadow-sm transition-all hover:bg-slate-800 hover:text-white">-</button>
                      <span className="w-8 text-center font-black text-xs">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-black shadow-sm transition-all hover:bg-slate-800 hover:text-white">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors">Void Item</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-10 bg-slate-50 flex justify-end">
              <button onClick={() => setStep('address')} className="bg-slate-800 text-white px-16 py-5 font-black uppercase text-xs tracking-[0.3em] rounded-full shadow-2xl hover:scale-105 transition-all">CONTINUE LOGISTICS</button>
            </div>
          </div>
        )}

        {step === 'address' && (
          <div className={`rounded-[3rem] shadow-2xl overflow-hidden border transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <h2 className="p-8 text-sm font-black uppercase tracking-[0.3em] border-b opacity-40">Destination Profile</h2>
            <form onSubmit={handleAddressSubmit} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              <input required placeholder="Registry Name" className="bg-transparent border-b-2 p-4 outline-none focus:border-slate-800 font-bold uppercase text-xs tracking-widest" value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} />
              <input required placeholder="Contact Vector (10 Digits)" className="bg-transparent border-b-2 p-4 outline-none focus:border-slate-800 font-bold uppercase text-xs tracking-widest" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} />
              <input required placeholder="Sector Code (Pincode)" className="bg-transparent border-b-2 p-4 outline-none focus:border-slate-800 font-bold uppercase text-xs tracking-widest" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} />
              <input required placeholder="Locality Grid" className="bg-transparent border-b-2 p-4 outline-none focus:border-slate-800 font-bold uppercase text-xs tracking-widest" value={address.locality} onChange={e => setAddress({...address, locality: e.target.value})} />
              <textarea required placeholder="Vector Address (Area/Street/Wing)" className="md:col-span-2 bg-transparent border-b-2 p-4 outline-none focus:border-slate-800 font-bold uppercase text-xs tracking-widest h-24" value={address.addressLine} onChange={e => setAddress({...address, addressLine: e.target.value})} />
              <input required placeholder="City/Metropolis" className="bg-transparent border-b-2 p-4 outline-none focus:border-slate-800 font-bold uppercase text-xs tracking-widest" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
              <input required placeholder="State Jurisdiction" className="bg-transparent border-b-2 p-4 outline-none focus:border-slate-800 font-bold uppercase text-xs tracking-widest" value={address.state} onChange={e => setAddress({...address, state: e.target.value})} />
              <div className="md:col-span-2 flex gap-6 pt-10">
                <button type="submit" className="flex-1 bg-slate-800 text-white font-black py-5 rounded-full shadow-2xl hover:bg-slate-700 transition-all uppercase text-xs tracking-[0.3em]">SECURE LOCATION</button>
                <button type="button" onClick={() => setStep('cart')} className="px-10 py-5 font-black uppercase text-xs tracking-widest opacity-40 hover:opacity-100">Back</button>
              </div>
            </form>
          </div>
        )}

        {step === 'payment' && (
          <div className={`rounded-[3rem] shadow-2xl overflow-hidden border transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <h2 className="p-8 text-sm font-black uppercase tracking-[0.3em] border-b opacity-40">Financial Settlement</h2>
            <div className="p-10 space-y-4">
              {['Ramesh Elite UPI', 'Platinum Wallet', 'Titanium Card', 'Premium Net Banking', 'Cash Settlement on Arrival'].map(method => (
                <label key={method} className={`flex items-center gap-6 border-2 p-6 rounded-3xl cursor-pointer transition-all hover:scale-[1.02] ${darkMode ? 'border-slate-800 bg-slate-800/20 hover:border-slate-600' : 'border-slate-50 bg-slate-50 hover:border-slate-300'}`}>
                  <input type="radio" name="payment" className="w-5 h-5 accent-slate-800" />
                  <span className="font-black italic tracking-tighter uppercase text-lg">{method}</span>
                </label>
              ))}
              <div className="pt-12 flex gap-6">
                <button onClick={handlePayment} className="flex-1 bg-slate-800 text-white px-16 py-6 font-black uppercase text-xs tracking-[0.4em] rounded-full shadow-2xl hover:scale-105 transition-all">FINALIZE ACQUISITION</button>
                <button onClick={() => setStep('address')} className="px-10 py-6 font-black uppercase text-xs tracking-widest opacity-40 hover:opacity-100">Back</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Price Details Sidebar */}
      <div className="w-full lg:w-[450px] flex-shrink-0">
        <div className={`rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] sticky top-32 border transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <h2 className="text-slate-400 font-black uppercase text-[10px] tracking-[0.5em] p-10 border-b">Premium Ledger</h2>
          <div className="p-10 space-y-8">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-widest opacity-60">Asset Value ({cart.length} units)</span>
              <span className="font-bold">₹{totalOriginal}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-widest opacity-60">Curator Discount</span>
              <span className="text-slate-500 font-black italic tracking-tighter">- ₹{totalDiscount}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-widest opacity-60">Luxury Courier</span>
              <span className="text-slate-400 font-black tracking-widest uppercase text-[10px]">Complimentary</span>
            </div>
            <div className="border-t border-dashed border-slate-300/50 pt-8 flex justify-between items-end">
              <span className="text-xs font-black uppercase tracking-[0.2em]">Acquisition Total</span>
              <span className="text-5xl font-black italic tracking-tighter drop-shadow-sm text-slate-800">₹{finalTotal}</span>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-dashed border-slate-200 text-center">
              <p className="text-slate-500 font-black text-[10px] uppercase tracking-widest">Strategic Saving: ₹{totalDiscount}</p>
            </div>
          </div>
          <div className="bg-slate-800 p-8 rounded-b-[3rem] text-white">
            <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest opacity-60 italic">
               <svg className="w-5 h-5 opacity-40" fill="currentColor" viewBox="0 0 20 20"><path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"/></svg>
               Elite Encryption Active • Secured Logistics
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
