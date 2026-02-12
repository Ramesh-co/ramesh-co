
import React, { useState } from 'react';
import { useApp } from '../store';
import { Product, OrderStatus, Banner } from '../types';
import { CATEGORIES } from '../constants';

const AdminDashboard: React.FC = () => {
  const { products, orders, banners, registeredUsers, addProduct, updateProduct, deleteProduct, updateOrderStatus, setBanners, darkMode } = useApp();
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'banners' | 'users'>('inventory');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  
  // New Banner State
  const [newBanner, setNewBanner] = useState<Banner>({ 
    id: '', 
    image: '', 
    title: '', 
    subtitle: '', 
    link: 'All', 
    storeType: 'Main' 
  });

  const handleAddBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBanner.image || !newBanner.title) return;
    setBanners([...banners, { ...newBanner, id: 'B' + Date.now() }]);
    setNewBanner({ id: '', image: '', title: '', subtitle: '', link: 'All', storeType: 'Main' });
    alert('Promotional asset deployed successfully.');
  };

  const handleDeleteBanner = (id: string) => {
    if (confirm('Retire this promotional asset?')) {
      setBanners(banners.filter(b => b.id !== id));
    }
  };

  const saveProduct = () => {
    if (!editingProduct) return;
    if (!editingProduct.name || editingProduct.price <= 0) {
       alert("Operational Error: Nomenclature and Valuation required.");
       return;
    }
    
    const finalProduct = { ...editingProduct };
    if (finalProduct.originalPrice > 0) {
      finalProduct.discount = Math.round(((finalProduct.originalPrice - finalProduct.price) / finalProduct.originalPrice) * 100);
    }

    if (isAddingNew) {
      addProduct({ ...finalProduct, id: 'P' + Date.now() });
    } else {
      updateProduct(finalProduct);
    }
    setEditingProduct(null);
    setIsAddingNew(false);
    alert('Logistics updated successfully.');
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'Delivered': return 'bg-green-500/20 text-green-600';
      case 'Cancelled': return 'bg-red-500/20 text-red-600';
      case 'Shipped': return 'bg-blue-500/20 text-blue-600';
      case 'Out for Delivery': return 'bg-purple-500/20 text-purple-600';
      default: return 'bg-yellow-500/20 text-yellow-600';
    }
  };

  return (
    <div className={`container mx-auto px-6 py-16 min-h-screen transition-all ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-10">
        <div>
          <h1 className="text-5xl font-black italic tracking-tighter uppercase mb-3">Operational Command</h1>
          <div className="flex items-center gap-3">
             <div className="w-10 h-1 bg-slate-800"></div>
             <p className="text-slate-500 font-bold uppercase text-[11px] tracking-[0.5em]">System Architecture • Ramesh & Co.</p>
          </div>
        </div>
        <div className={`flex flex-wrap p-2 rounded-[2rem] shadow-2xl border transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
          {(['inventory', 'orders', 'banners', 'users'] as const).map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 md:px-10 py-4 rounded-[1.5rem] font-black uppercase text-[10px] tracking-[0.3em] transition-all ${activeTab === tab ? (darkMode ? 'bg-white text-slate-900 shadow-2xl scale-105' : 'bg-slate-800 text-white shadow-2xl scale-105') : 'hover:bg-slate-200/50 text-slate-500'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Management Tab */}
      {activeTab === 'orders' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="bg-white/5 rounded-[3rem] border border-slate-700/20 overflow-hidden shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800 text-white text-[10px] font-black uppercase tracking-[0.5em]">
                  <th className="p-8">Order Vector</th>
                  <th className="p-8">Destination Entity</th>
                  <th className="p-8">Asset Count</th>
                  <th className="p-8">Total Valuation</th>
                  <th className="p-8">Status Protocol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/10">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-20 text-center opacity-40 font-black uppercase tracking-widest italic">No transaction data logged in registry.</td>
                  </tr>
                ) : orders.map(order => (
                  <tr key={order.id} className={`${darkMode ? 'bg-slate-900 hover:bg-slate-800' : 'bg-white hover:bg-slate-50'} transition-all`}>
                    <td className="p-8">
                      <div className="font-black italic tracking-tighter text-lg">#{order.id}</div>
                      <div className="text-[10px] opacity-40 font-bold uppercase">{new Date(order.date).toLocaleDateString()}</div>
                    </td>
                    <td className="p-8">
                      <div className="font-black uppercase text-xs">{order.address.fullName}</div>
                      <div className="text-[10px] opacity-40 font-bold">{order.address.city}, {order.address.state}</div>
                    </td>
                    <td className="p-8">
                      <div className="font-black text-xs">{order.items.reduce((s, i) => s + i.quantity, 0)} Units</div>
                    </td>
                    <td className="p-8 font-black text-lg text-slate-500">₹{order.total}</td>
                    <td className="p-8">
                      <select 
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className={`p-3 rounded-xl font-black uppercase text-[9px] tracking-widest outline-none border transition-all ${getStatusColor(order.status)}`}
                      >
                        {['Ordered', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'].map(s => (
                          <option key={s} value={s} className="bg-white text-slate-800">{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Banner Logistics Tab */}
      {activeTab === 'banners' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-16">
          <div className={`p-10 rounded-[3rem] border shadow-xl ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <h2 className="text-2xl font-black italic tracking-tighter uppercase mb-10">Deploy Promotional Asset</h2>
            <form onSubmit={handleAddBanner} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <input required placeholder="Banner Title" className="p-4 bg-transparent border-b-2 font-bold uppercase text-[10px] tracking-widest outline-none" value={newBanner.title} onChange={e => setNewBanner({...newBanner, title: e.target.value})} />
              <input required placeholder="Subtitle / Offer" className="p-4 bg-transparent border-b-2 font-bold uppercase text-[10px] tracking-widest outline-none" value={newBanner.subtitle} onChange={e => setNewBanner({...newBanner, subtitle: e.target.value})} />
              <input required placeholder="Asset Image URL" className="p-4 bg-transparent border-b-2 font-bold uppercase text-[10px] tracking-widest outline-none" value={newBanner.image} onChange={e => setNewBanner({...newBanner, image: e.target.value})} />
              <select className="p-4 bg-transparent border-b-2 font-black uppercase text-[10px] tracking-widest outline-none" value={newBanner.storeType} onChange={e => setNewBanner({...newBanner, storeType: e.target.value as any})}>
                {['Main', 'Grocery', 'Fashion'].map(s => <option key={s} value={s}>{s} Store</option>)}
              </select>
              <select className="p-4 bg-transparent border-b-2 font-black uppercase text-[10px] tracking-widest outline-none" value={newBanner.link} onChange={e => setNewBanner({...newBanner, link: e.target.value})}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button type="submit" className="bg-slate-800 text-white p-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.4em] shadow-lg hover:bg-slate-700 transition-all">Deploy Banner</button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {banners.map(banner => (
              <div key={banner.id} className={`group relative rounded-[2.5rem] overflow-hidden border shadow-2xl transition-all ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                <div className="h-48 overflow-hidden">
                  <img src={banner.image} className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt={banner.title} />
                </div>
                <div className={`p-8 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-black uppercase text-sm tracking-tighter italic">{banner.title}</h3>
                      <p className="text-[10px] font-bold opacity-60 uppercase">{banner.subtitle}</p>
                    </div>
                    <button onClick={() => handleDeleteBanner(banner.id)} className="p-2 text-red-400 hover:text-red-600 font-black uppercase text-[9px] tracking-widest border border-red-400/20 rounded-lg">Retire</button>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[8px] font-black uppercase tracking-widest">{banner.storeType}</span>
                    <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[8px] font-black uppercase tracking-widest">Target: {banner.link}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="animate-in fade-in duration-700">
          <div className="bg-white/5 rounded-[3rem] border border-slate-700/20 overflow-hidden shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800 text-white text-[10px] font-black uppercase tracking-[0.5em]">
                  <th className="p-8">Identity</th>
                  <th className="p-8">Jurisdiction</th>
                  <th className="p-8">Wealth Balance</th>
                  <th className="p-8">Registry Entry</th>
                  <th className="p-8">Last Auth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/10">
                {registeredUsers.map(u => (
                  <tr key={u.id} className={`${darkMode ? 'bg-slate-900 hover:bg-slate-800' : 'bg-white hover:bg-slate-50'} transition-all`}>
                    <td className="p-8">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-800">{u.name[0]}</div>
                         <div>
                            <div className="font-black uppercase text-xs">{u.name}</div>
                            <div className="text-[10px] opacity-40 font-bold">{u.email}</div>
                         </div>
                      </div>
                    </td>
                    <td className="p-8">
                       <span className={`px-4 py-1.5 rounded-full text-[9px] font-black tracking-widest ${u.role === 'admin' ? 'bg-yellow-400/20 text-yellow-600' : 'bg-blue-400/20 text-blue-600'}`}>
                          {u.role.toUpperCase()}
                       </span>
                    </td>
                    <td className="p-8 font-black text-yellow-600">🪙 {u.superCoins}</td>
                    <td className="p-8 text-[10px] font-bold opacity-60">{new Date(u.joinedAt).toLocaleDateString()}</td>
                    <td className="p-8 text-[10px] font-black italic text-slate-500">{new Date(u.lastLogin).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <button 
            onClick={() => {
              setIsAddingNew(true);
              setEditingProduct({ id: '', name: '', price: 0, originalPrice: 0, discount: 0, rating: 5, reviewsCount: 0, image: '', category: 'Electronics', tags: [], description: '', stock: 50, storeType: 'Main' });
            }}
            className="bg-slate-800 hover:bg-slate-700 text-white px-12 py-5 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.4em] flex items-center gap-4 shadow-2xl border border-slate-600 transition-all hover:scale-105"
          >
            <span className="text-2xl font-light">+</span> Deploy New Asset
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {products.map(p => (
              <div key={p.id} className={`group p-10 rounded-[3.5rem] shadow-2xl flex flex-col gap-8 transition-all border ${darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-500' : 'bg-white border-slate-100 hover:border-slate-300'}`}>
                <div className="flex gap-8 items-center">
                  <div className="w-28 h-28 bg-slate-50 rounded-[2rem] p-4 border border-slate-100 group-hover:bg-slate-100 transition-all shadow-inner overflow-hidden">
                    <img src={p.image} className="w-full h-full object-contain grayscale" alt={p.name} />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-black truncate uppercase text-[11px] tracking-tight mb-1">{p.name}</h3>
                    <div className="flex items-center gap-3">
                      <p className="text-2xl font-black italic tracking-tighter text-slate-800">₹{p.price}</p>
                      {p.discount > 0 && <span className="text-[9px] font-black text-slate-400 bg-slate-100 px-2 rounded-sm italic">-{p.discount}% OFF</span>}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                       <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${p.stock > 10 ? 'bg-slate-100 text-slate-500' : 'bg-red-100 text-red-500'}`}>Stock: {p.stock}</span>
                       <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-slate-300 text-slate-400`}>{p.storeType} Store</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => { setIsAddingNew(false); setEditingProduct(p); }} className="bg-slate-800 text-slate-100 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-700 transition-all">Audit Asset</button>
                  <button onClick={() => deleteProduct(p.id)} className="border-2 border-slate-200 text-slate-400 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all">Retire</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Product Spec Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-3xl z-[120] flex items-center justify-center p-8 animate-in fade-in duration-500">
          <div className={`p-16 rounded-[4rem] w-full max-w-4xl shadow-[0_100px_200px_-40px_rgba(0,0,0,0.8)] border transition-all overflow-y-auto max-h-[90vh] ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <h2 className="text-4xl font-black mb-14 italic tracking-tighter uppercase border-b-4 border-slate-800 pb-8">Asset Specification Audit</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 ml-4">Nomenclature (Name)</label>
                <input placeholder="Name" className="p-5 border-2 rounded-2xl bg-transparent font-black uppercase text-xs tracking-widest" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 ml-4">Store Domain Assignment</label>
                <div className="flex gap-4">
                  {['Main', 'Grocery', 'Fashion'].map(mode => (
                    <button 
                      key={mode} 
                      type="button"
                      onClick={() => setEditingProduct({...editingProduct, storeType: mode as any})}
                      className={`flex-1 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest border-2 transition-all ${editingProduct.storeType === mode ? 'bg-slate-800 text-white border-slate-800' : 'border-slate-100 text-slate-400'}`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 ml-4">Current Valuation (₹)</label>
                <input placeholder="Price" className="p-5 border-2 rounded-2xl bg-transparent font-black text-xl" type="number" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: parseInt(e.target.value) || 0})} />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 ml-4">Original List Price (₹)</label>
                <input placeholder="Original Price" className="p-5 border-2 rounded-2xl bg-transparent font-black text-xl" type="number" value={editingProduct.originalPrice} onChange={e => setEditingProduct({...editingProduct, originalPrice: parseInt(e.target.value) || 0})} />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 ml-4">Registry Stock Count</label>
                <input placeholder="Stock" className="p-5 border-2 rounded-2xl bg-transparent font-black text-xl" type="number" value={editingProduct.stock} onChange={e => setEditingProduct({...editingProduct, stock: parseInt(e.target.value) || 0})} />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 ml-4">Visual Resource Link</label>
                <input placeholder="Image URL" className="p-5 border-2 rounded-2xl bg-transparent font-black text-[11px]" value={editingProduct.image} onChange={e => setEditingProduct({...editingProduct, image: e.target.value})} />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 ml-4">Categorization</label>
                <select className="p-5 border-2 rounded-2xl bg-transparent font-black uppercase text-[11px] tracking-widest" value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}>
                   {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="col-span-1 md:col-span-2 flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 ml-4">Detailed Narrative</label>
                <textarea placeholder="Narrative detail..." className="p-6 border-2 rounded-3xl bg-transparent font-bold h-32 text-lg italic" value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} />
              </div>
            </div>
            <div className="flex gap-10">
              <button onClick={saveProduct} className="flex-1 bg-slate-800 text-white py-6 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.5em] shadow-2xl border border-slate-600 hover:bg-slate-700 transition-all hover:scale-105">Commit Registry</button>
              <button onClick={() => { setEditingProduct(null); setIsAddingNew(false); }} className="flex-1 bg-slate-100 text-slate-800 py-6 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.3em] hover:bg-slate-200 transition-all">Abort Audit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
