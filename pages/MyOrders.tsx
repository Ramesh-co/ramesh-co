
import React from 'react';
import { useApp } from '../store';

const MyOrders: React.FC = () => {
  const { orders, darkMode } = useApp();

  return (
    <div className={`container mx-auto px-4 py-12 min-h-[70vh] ${darkMode ? 'text-white' : 'text-gray-800'}`}>
      <h1 className="text-4xl font-black italic tracking-tighter mb-12 uppercase">MY PURCHASE HISTORY</h1>
      
      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-gray-500">
          <p className="text-2xl font-bold opacity-50">No orders yet. Start shopping!</p>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map(order => (
            <div key={order.id} className={`rounded-[2.5rem] shadow-2xl overflow-hidden border transition-all hover:scale-[1.01] ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
              <div className="p-8 bg-gradient-to-r from-blue-600 to-blue-400 flex flex-col md:flex-row justify-between items-center text-white">
                <div className="mb-4 md:mb-0">
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Ramesh & Co. Order ID</span>
                  <div className="text-3xl font-black tracking-tighter italic">#{order.id}</div>
                </div>
                <div className="text-center md:text-right">
                  <div className={`px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest ${order.status === 'Delivered' ? 'bg-green-500' : 'bg-yellow-400 text-black'}`}>
                    {order.status}
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  {/* Tracking Journey */}
                  <div className="lg:col-span-2">
                    <h3 className="text-sm font-black uppercase text-gray-500 mb-8 tracking-widest flex items-center gap-2">
                      <div className="w-1 h-4 bg-blue-500"></div> Tracking Journey
                    </h3>
                    <div className="space-y-8 relative">
                      <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-200"></div>
                      {order.trackingUpdates.map((update, idx) => (
                        <div key={idx} className="flex gap-8 relative z-10">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 ${idx === order.trackingUpdates.length - 1 ? 'bg-blue-600 border-blue-200 animate-pulse shadow-[0_0_15px_rgba(37,99,235,0.5)]' : 'bg-gray-100 border-white'}`}>
                            {idx === order.trackingUpdates.length - 1 ? (
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
                            ) : null}
                          </div>
                          <div>
                            <div className={`font-black uppercase text-sm ${idx === order.trackingUpdates.length - 1 ? 'text-blue-600' : 'opacity-60'}`}>
                              {update.status}
                            </div>
                            <div className="text-[10px] opacity-40 font-bold">{new Date(update.time).toLocaleString()}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className={`p-8 rounded-3xl ${darkMode ? 'bg-slate-800/50' : 'bg-gray-50'}`}>
                    <h3 className="text-sm font-black uppercase text-gray-500 mb-6 tracking-widest">Order Summary</h3>
                    <div className="space-y-4 mb-8">
                      {order.items.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-sm font-bold">
                          <span className="truncate flex-1 pr-4">{item.name}</span>
                          <span className="opacity-60">x{item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-dashed border-gray-400 pt-6">
                      <div className="flex justify-between items-end">
                        <span className="text-xs font-black uppercase tracking-widest opacity-60">Grand Total</span>
                        <span className="text-4xl font-black italic text-blue-500 tracking-tighter">₹{order.total}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
