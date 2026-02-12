
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  tags: string[];
  description: string;
  stock: number;
  storeType: 'Main' | 'Grocery' | 'Fashion';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  password?: string;
  role: 'user' | 'admin';
  lastLogin: string;
  joinedAt: string;
  superCoins: number;
  security: {
    appLock: boolean;
    biometric: boolean;
  };
  recentSearches: string[];
}

export type OrderStatus = 'Ordered' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  date: string;
  address: Address;
  trackingUpdates: { status: OrderStatus; time: string }[];
}

export interface Address {
  fullName: string;
  phone: string;
  pincode: string;
  locality: string;
  addressLine: string;
  city: string;
  state: string;
  landmark?: string;
}

export interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  link: string; // Category or Section
  storeType?: 'Main' | 'Grocery' | 'Fashion';
}
