
import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './store';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import AIAssistant from './components/AIAssistant';
import MyOrders from './pages/MyOrders';
import Account from './pages/Account';
import { Product } from './types';

const PageRenderer: React.FC = () => {
  const { darkMode, user } = useApp();
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('rc_visited');
    if (!hasVisited) {
      setTimeout(() => setShowWelcome(true), 500);
      sessionStorage.setItem('rc_visited', 'true');
    }
  }, []);

  const navigate = (page: string, data?: any) => {
    setCurrentPage(page);
    if (data && page === 'product-detail') {
      setSelectedProduct(data);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={navigate} />;
      case 'product-detail': return selectedProduct ? <ProductDetail product={selectedProduct} onNavigate={navigate} /> : <Home onNavigate={navigate} />;
      case 'cart':
      case 'checkout': return <Checkout onNavigate={navigate} />;
      case 'login': return <Auth onNavigate={navigate} />;
      case 'admin': return <AdminDashboard />;
      case 'my-orders': return <MyOrders />;
      case 'account': return <Account onNavigate={navigate} />;
      case 'wishlist': return (
        <div className={`container mx-auto p-10 text-center my-8 shadow-sm rounded-3xl min-h-[50vh] flex flex-col justify-center border border-dashed transition-all ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'}`}>
           <h2 className={`text-4xl font-black italic tracking-tighter mb-4 uppercase ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>My Wishlist</h2>
           <p className={`opacity-60 mb-8 font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>You haven't saved any items to your wishlist yet.</p>
           <button onClick={() => navigate('home')} className="bg-slate-700 text-slate-100 px-10 py-3 rounded-full font-black w-fit mx-auto shadow-2xl hover:scale-110 hover:bg-slate-600 transition-all">EXPLORE NOW</button>
        </div>
      );
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Navbar onNavigate={navigate} />
      
      {showWelcome && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/90 backdrop-blur-md animate-in fade-in duration-500">
          <div className={`p-12 rounded-[3rem] max-w-2xl w-full text-center shadow-2xl relative overflow-hidden group border animate-in zoom-in duration-300 ${darkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-slate-200'}`}>
            <div className="absolute inset-0 bg-gradient-to-br from-slate-400/10 to-transparent group-hover:opacity-100 transition-opacity"></div>
            <h1 className={`text-5xl font-black italic tracking-tighter mb-6 relative z-10 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>Welcome</h1>
            <p className={`text-xl font-bold mb-10 leading-relaxed relative z-10 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              "Ramesh & Co." presents you the happy moments... enjoy the shopping.
            </p>
            <div className="flex flex-col gap-4 items-center relative z-10">
              <button 
                onClick={() => setShowWelcome(false)}
                className="bg-slate-800 text-slate-100 px-12 py-4 rounded-full font-black text-lg shadow-2xl hover:bg-slate-700 hover:scale-105 transition-all border border-slate-600"
              >
                LET'S START SHOPPING
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {renderPage()}
      </main>
      
      <footer className={`${darkMode ? 'bg-slate-900 border-t border-slate-800' : 'bg-slate-800'} text-white py-16 mt-20 transition-colors`}>
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h4 className="text-slate-300 font-black uppercase text-xs mb-6 tracking-widest">Ramesh & Co.</h4>
            <p className="text-sm text-slate-400 leading-loose">Pioneering the future of premium retail. Quality, Trust, and Luxury delivered to your doorstep in high-end Ash & Silver style.</p>
          </div>
          <div>
            <h4 className="text-slate-500 font-black uppercase text-xs mb-6 tracking-widest">Services</h4>
            <ul className="space-y-3 text-sm font-bold text-slate-300">
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('my-orders')}>Premium Delivery</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('my-orders')}>Order Tracking</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('account')}>Account Services</li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-500 font-black uppercase text-xs mb-6 tracking-widest">Legal</h4>
            <ul className="space-y-3 text-sm font-bold text-slate-300">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Protocol</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Use</li>
              <li className="hover:text-white cursor-pointer transition-colors">Security Standards</li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-500 font-black uppercase text-xs mb-6 tracking-widest">Connect</h4>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-slate-600 transition-colors cursor-pointer">F</div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-slate-500 transition-colors cursor-pointer">T</div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-slate-400 transition-colors cursor-pointer">I</div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-700/50 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Ramesh & Co. | All Rights Reserved
        </div>
      </footer>
      <AIAssistant />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <PageRenderer />
    </AppProvider>
  );
};

export default App;
