
import React from 'react';
import { Product } from './types';

export const COLORS = {
  primary: '#475569', // Ash (Slate 600)
  secondary: '#94a3b8', // Silver (Slate 400)
  accent: '#1e293b', // Deep Ash (Slate 800)
  silverLight: '#cbd5e1', // Light Silver
  success: '#059669',
  background: '#f8fafc',
  white: '#ffffff',
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ramesh & Co. Signature Leather Wallet',
    price: 999,
    originalPrice: 1999,
    discount: 50,
    rating: 4.5,
    reviewsCount: 1240,
    image: 'https://picsum.photos/seed/wallet/400/400',
    category: 'Accessories',
    tags: ['Leather', 'Premium', 'New Arrival'],
    description: 'Handcrafted premium leather wallet with 12 card slots and RFID protection.',
    stock: 50,
    storeType: 'Fashion'
  },
  {
    id: '2',
    name: 'Urban Pro Wireless Headphones',
    price: 2499,
    originalPrice: 4999,
    discount: 50,
    rating: 4.8,
    reviewsCount: 3500,
    image: 'https://picsum.photos/seed/headphones/400/400',
    category: 'Electronics',
    tags: ['Wireless', 'Noise Cancelling', 'Sale'],
    description: 'Experience crystal clear sound with 40-hour battery life and adaptive noise cancellation.',
    stock: 25,
    storeType: 'Main'
  },
  {
    id: '3',
    name: 'Classic Cotton Polo T-Shirt',
    price: 599,
    originalPrice: 1299,
    discount: 54,
    rating: 4.2,
    reviewsCount: 890,
    image: 'https://picsum.photos/seed/shirt/400/400',
    category: 'Fashion',
    tags: ['Cotton', 'Casual', 'Bestseller'],
    description: '100% organic cotton polo t-shirt. Breathable fabric for everyday comfort.',
    stock: 120,
    storeType: 'Fashion'
  },
  {
    id: '4',
    name: 'Smart Fitness Tracker Gen 5',
    price: 3299,
    originalPrice: 6999,
    discount: 52,
    rating: 4.6,
    reviewsCount: 2100,
    image: 'https://picsum.photos/seed/watch/400/400',
    category: 'Electronics',
    tags: ['Smartwatch', 'Fitness', 'Tech'],
    description: 'Advanced health monitoring with heart rate, SpO2, and sleep tracking.',
    stock: 15,
    storeType: 'Main'
  },
  {
    id: '5',
    name: 'Organic Almond Milk 1L',
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.4,
    reviewsCount: 450,
    image: 'https://picsum.photos/seed/milk/400/400',
    category: 'Home & Living',
    tags: ['Organic', 'Vegan', 'Health'],
    description: 'Pure organic almond milk, unsweetened and fortified with vitamins.',
    stock: 200,
    storeType: 'Grocery'
  },
  {
    id: '6',
    name: 'Performance Running Shoes',
    price: 1899,
    originalPrice: 3499,
    discount: 45,
    rating: 4.7,
    reviewsCount: 1560,
    image: 'https://picsum.photos/seed/shoes/400/400',
    category: 'Footwear',
    tags: ['Sports', 'Durable'],
    description: 'Lightweight running shoes with cushioned soles for maximum comfort.',
    stock: 35,
    storeType: 'Fashion'
  },
];

export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Footwear', 'Accessories'];
export const SORT_OPTIONS = ['Relevance', 'Price: Low to High', 'Price: High to Low', 'Newest First'];
