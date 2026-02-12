
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User, Order, Address, Banner, OrderStatus } from './types';
import { MOCK_PRODUCTS } from './constants';

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: Product[];
  user: User | null;
  registeredUsers: User[];
  orders: Order[];
  banners: Banner[];
  searchQuery: string;
  darkMode: boolean;
  storeMode: 'Main' | 'Grocery' | 'Fashion';
  setStoreMode: (mode: 'Main' | 'Grocery' | 'Fashion') => void;
  setDarkMode: (val: boolean) => void;
  setSearchQuery: (query: string) => void;
  addToCart: (product: Product) => boolean;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  addToWishlist: (product: Product) => boolean;
  removeFromWishlist: (productId: string) => void;
  login: (email: string) => User | null;
  adminLogin: (email: string, password?: string) => boolean;
  register: (name: string, email: string, password?: string) => boolean;
  updateUserSecurity: (settings: { appLock: boolean; biometric: boolean }) => void;
  logout: () => void;
  placeOrder: (address: Address) => void;
  addProduct: (p: Product) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setBanners: (b: Banner[]) => void;
  resetPassword: (email: string, newPassword: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [storeMode, setStoreMode] = useState<'Main' | 'Grocery' | 'Fashion'>('Main');
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([
    { 
      id: 'admin', 
      email: 'admin@ramesh.co', 
      name: 'System Admin', 
      role: 'admin', 
      lastLogin: new Date().toISOString(), 
      joinedAt: new Date().toISOString(),
      superCoins: 9999,
      security: { appLock: false, biometric: false },
      recentSearches: []
    }
  ]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [banners, setBanners] = useState<Banner[]>([
    { id: '1', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&h=400', title: 'Season Sale', subtitle: 'Up to 80% Off Elite Assets', link: 'Fashion', storeType: 'Fashion' },
    { id: '2', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&h=400', title: 'Tech Vault', subtitle: 'State-of-the-art Electronics', link: 'Electronics', storeType: 'Main' },
    { id: '3', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&h=400', title: 'Daily Harvest', subtitle: 'Fresh Grocery Delivered', link: 'Grocery', storeType: 'Grocery' }
  ]);

  const addToCart = (product: Product) => {
    if (!user) return false;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    return true;
  };

  const removeFromCart = (productId: string) => setCart(prev => prev.filter(item => item.id !== productId));

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const addToWishlist = (product: Product) => {
    if (!user) return false;
    if (!wishlist.find(p => p.id === product.id)) setWishlist(prev => [...prev, product]);
    return true;
  };

  const removeFromWishlist = (productId: string) => setWishlist(prev => prev.filter(p => p.id !== productId));

  const login = (email: string) => {
    const existing = registeredUsers.find(u => u.email === email);
    if (existing) {
      const updatedUser = { ...existing, lastLogin: new Date().toISOString() };
      setUser(updatedUser);
      setRegisteredUsers(prev => prev.map(u => u.email === email ? updatedUser : u));
      return updatedUser;
    }
    return null;
  };

  const adminLogin = (email: string, password?: string) => {
    if (password === 'admin123') {
      const adminAcc = registeredUsers.find(u => u.role === 'admin') || registeredUsers[0];
      setUser({ ...adminAcc, lastLogin: new Date().toISOString() });
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password?: string) => {
    if (registeredUsers.find(u => u.email === email)) return false;
    const newUser: User = {
      id: 'u' + Date.now(),
      email,
      name,
      password,
      role: 'user',
      lastLogin: new Date().toISOString(),
      joinedAt: new Date().toISOString(),
      superCoins: 50, // Initial gift
      security: { appLock: false, biometric: false },
      recentSearches: []
    };
    setRegisteredUsers(prev => [...prev, newUser]);
    setUser(newUser);
    return true;
  };

  const updateUserSecurity = (settings: { appLock: boolean; biometric: boolean }) => {
    if (!user) return;
    const updated = { ...user, security: settings };
    setUser(updated);
    setRegisteredUsers(prev => prev.map(u => u.id === user.id ? updated : u));
  };

  const logout = () => { setUser(null); setCart([]); setWishlist([]); };

  const placeOrder = (address: Address) => {
    const newOrder: Order = {
      id: 'RC' + Math.floor(100000 + Math.random() * 900000),
      userId: user?.id || 'guest',
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      status: 'Ordered',
      date: new Date().toISOString(),
      address,
      trackingUpdates: [{ status: 'Ordered', time: new Date().toISOString() }]
    };
    setOrders(prev => [newOrder, ...prev]);
    if (user) {
      const coinsEarned = Math.floor(newOrder.total / 100);
      const updatedUser = { ...user, superCoins: user.superCoins + coinsEarned };
      setUser(updatedUser);
      setRegisteredUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
    }
    setCart([]);
  };

  const addProduct = (p: Product) => setProducts(prev => [p, ...prev]);
  const updateProduct = (p: Product) => setProducts(prev => prev.map(item => item.id === p.id ? p : item));
  const deleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));
  
  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(order => order.id === orderId ? {
      ...order,
      status,
      trackingUpdates: [...order.trackingUpdates, { status, time: new Date().toISOString() }]
    } : order));
  };

  const resetPassword = (email: string, newPassword: string) => {
    const exists = registeredUsers.some(u => u.email === email);
    if (!exists) return false;
    setRegisteredUsers(prev => prev.map(u => u.email === email ? { ...u, password: newPassword } : u));
    return true;
  };

  return (
    <AppContext.Provider value={{
      products, cart, wishlist, user, registeredUsers, orders, searchQuery, darkMode, banners, storeMode,
      setStoreMode, setDarkMode, setSearchQuery, addToCart, removeFromCart, updateCartQuantity, 
      addToWishlist, removeFromWishlist, login, adminLogin, register, updateUserSecurity, logout, placeOrder,
      addProduct, updateProduct, deleteProduct, updateOrderStatus, setBanners, resetPassword
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
