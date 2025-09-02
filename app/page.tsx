'use client';

import { Navbar } from '@/components/navbar';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Navbar */}
      <Navbar />
      
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
        >
          <source 
            src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=164&oauth2_token_id=57447761" 
            type="video/mp4" 
          />
          <source 
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" 
            type="video/mp4" 
          />
        </video>
        
        {/* Video Overlay */}
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/20 via-black/40 to-black/60"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          {/* Main Headline */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-pink-200 to-purple-200 bg-clip-text text-transparent drop-shadow-2xl">
                Simply Stylish
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-8"></div>
          </div>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl text-white mb-4 max-w-4xl mx-auto font-light drop-shadow-lg">
            🌟 Discover Premium Fashion & Lifestyle Products
          </p>
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-3xl mx-auto drop-shadow-lg">
            Curated collection of the finest products delivered across Jamaica
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button 
              onClick={() => window.location.href = '/products'}
              className="group px-10 py-5 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-bold rounded-full text-lg shadow-2xl hover:shadow-pink-500/50 transform hover:scale-110 transition-all duration-300 border border-white/20 backdrop-blur-sm"
            >
              <span className="flex items-center justify-center space-x-3">
                <span>🛍️</span>
                <span>Shop Collection</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </span>
            </button>
            
            <button 
              onClick={() => window.location.href = '/checkout'}
              className="group px-10 py-5 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-bold rounded-full text-lg shadow-2xl hover:shadow-yellow-500/50 transform hover:scale-110 transition-all duration-300 border border-white/20 backdrop-blur-sm"
            >
              <span className="flex items-center justify-center space-x-3">
                <span>💳</span>
                <span>Quick Checkout</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </span>
            </button>
          </div>

          {/* Video Play Button Overlay */}
          <div className="flex justify-center mb-16">
            <button className="group relative w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-110">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <svg className="w-8 h-8 text-white ml-1 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
          </div>

          {/* Stats/Features Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-3xl mb-3">💎</div>
              <h3 className="text-xl font-bold text-white mb-2">Premium Quality</h3>
              <p className="text-white/80 text-sm">Handpicked luxury products</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="text-xl font-bold text-white mb-2">Fast Delivery</h3>
              <p className="text-white/80 text-sm">Island-wide shipping available</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="text-xl font-bold text-white mb-2">Secure Payments</h3>
              <p className="text-white/80 text-sm">Stripe-powered checkout</p>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Content Section */}
      <div className="relative bg-black/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              🌟 Why Choose Simply Stylish?
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Experience the difference with our premium collection and exceptional service
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Curated Selection</h3>
                  <p className="text-white/70">Every product is carefully selected for quality and style</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Jamaica Delivery</h3>
                  <p className="text-white/70">Fast and reliable delivery across all parishes</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Secure Shopping</h3>
                  <p className="text-white/70">Protected payments and customer satisfaction guarantee</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎁</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Special Offer</h3>
                  <p className="text-white/80 mb-6">Get 15% off your first order with code WELCOME15</p>
                  <button 
                    onClick={() => window.location.href = '/products'}
                    className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-full hover:scale-105 transition-all duration-300"
                  >
                    Claim Offer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
