'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from './cart-context';

export const Navbar = () => {
    const { totalItems } = useCart();

    return (
        <nav className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 shadow-2xl border-b border-white/20 backdrop-blur-sm">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 animate-pulse opacity-75"></div>
            
            {/* Sparkle effects */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-2 left-1/4 w-2 h-2 bg-white rounded-full animate-ping opacity-60"></div>
                <div className="absolute top-4 right-1/3 w-1 h-1 bg-yellow-300 rounded-full animate-bounce"></div>
                <div className="absolute bottom-2 left-1/2 w-1.5 h-1.5 bg-pink-300 rounded-full animate-pulse"></div>
            </div>
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0">
                        <Link href="/" className="group relative">
                            <span className="text-2xl font-bold bg-gradient-to-r from-white via-yellow-200 to-pink-200 bg-clip-text text-transparent hover:from-yellow-300 hover:via-pink-300 hover:to-purple-300 transition-all duration-300 transform group-hover:scale-110">
                                ✨ Simply Stylish ✨
                            </span>
                            <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                        </Link>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                        {/* Navigation Links */}
                        <div className="flex space-x-2">
                            <Link 
                                href="/" 
                                className="group relative px-4 py-2 text-white font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                            >
                                <span className="relative z-10">🏠 Home</span>
                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </Link>
                            
                            <Link 
                                href="/products" 
                                className="group relative px-4 py-2 text-white font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                            >
                                <span className="relative z-10">🛍️ Products</span>
                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-green-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </Link>
                        </div>
                        
                        {/* Cart Section */}
                        <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-white/30">
                            {/* Cart Icon with Badge */}
                            <div className="relative">
                                <div className="p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m2.6 8a1 1 0 11-2 0 1 1 0 012 0zm10 0a1 1 0 11-2 0 1 1 0 012 0z" />
                                    </svg>
                                </div>
                                {totalItems > 0 && (
                                    <div className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center border-2 border-white animate-pulse">
                                        {totalItems}
                                    </div>
                                )}
                            </div>
                            
                            {/* Cart Info */}
                            <div className="hidden sm:block text-white">
                                <div className="text-sm font-medium">
                                    {totalItems} {totalItems === 1 ? 'item' : 'items'}
                                </div>
                                <div className="text-xs text-white/80">in cart</div>
                            </div>
                            
                            {/* Checkout Button */}
                            <Link 
                                href="/checkout" 
                                className="group relative px-6 py-2 text-white font-bold rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-xl border border-yellow-300/50"
                            >
                                <span className="relative z-10 flex items-center space-x-2">
                                    <span>💳</span>
                                    <span className="hidden sm:inline">Checkout</span>
                                    <span className="sm:hidden">Cart</span>
                                </span>
                                <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Bottom glow effect */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
        </nav>
    );
};
