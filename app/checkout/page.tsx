'use client';

import { useState } from 'react';
import StripeProvider from '../../components/stripe-provider';
import PaymentForm from '../../components/payment-form';
import { useCart } from '../../components/cart-context';
import { Navbar } from '../../components/navbar';

export default function CheckoutPage() {
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [deliveryOption, setDeliveryOption] = useState('pickup'); // Default to pickup
  const { cartItems, updateQuantity, removeFromCart, clearCart, totalAmount } = useCart();

  // Delivery options with costs
  const deliveryOptions = [
    { 
      id: 'pickup', 
      name: 'Store Pickup', 
      description: 'Pick up your order at our store location',
      cost: 0,
      icon: '🏪'
    },
    { 
      id: 'knutsford', 
      name: 'Knutsford Express', 
      description: 'Delivery via Knutsford Express across Jamaica',
      cost: 500, // J$5.00
      icon: '🚛'
    },
    { 
      id: 'courier', 
      name: 'Local Courier', 
      description: 'Same-day delivery within Kingston area',
      cost: 800, // J$8.00
      icon: '🏍️'
    }
  ];

  const selectedDelivery = deliveryOptions.find(option => option.id === deliveryOption);
  const deliveryCost = selectedDelivery?.cost || 0;
  const finalTotal = totalAmount + deliveryCost;

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true);
    setPaymentError(null);
  };

  const handlePaymentError = (error: string) => {
    setPaymentError(error);
    setPaymentSuccess(false);
  };

  const formatPrice = (priceInCents: number, currency: string) => {
    const symbol = currency.toLowerCase() === 'jmd' ? 'J$' : '$';
    return `${symbol}${(priceInCents / 100).toFixed(2)}`;
  };

  // If cart is empty, show empty cart message
  if (cartItems.length === 0 && !paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-md text-center">
            <div className="text-gray-400 text-6xl mb-4">🛒</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-6">
              Add some items to your cart to proceed with checkout.
            </p>
            <button
              onClick={() => window.location.href = '/products'}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Shop Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-md text-center">
            <div className="text-green-600 text-6xl mb-4">✅</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
            <p className="text-gray-600 mb-4">
              Thank you for your purchase. Your order has been confirmed.
            </p>
            <button
              onClick={() => window.location.href = '/'}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Order Summary</h2>
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 rounded-md border border-red-200 hover:border-red-300 transition-colors"
              >
                🗑️ Clear Cart
              </button>
            </div>
            
            <div className="space-y-4 mb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-gray-600">J${(item.price / 100).toFixed(2)} each</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {/* Quantity controls */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-sm font-bold"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                    
                    {/* Price */}
                    <span className="w-20 text-right font-medium">
                      {formatPrice(item.price * item.quantity, item.currency)}
                    </span>
                    
                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                      title="Remove item"
                    >
                      ❌
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4">
              <div className="flex justify-between items-center font-semibold text-lg">
                <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                <span>{formatPrice(totalAmount, cartItems[0]?.currency || 'jmd')}</span>
              </div>
              
              {/* Delivery Cost */}
              <div className="flex justify-between items-center mt-2">
                <span>Delivery ({selectedDelivery?.name})</span>
                <span>{deliveryCost > 0 ? formatPrice(deliveryCost, cartItems[0]?.currency || 'jmd') : 'FREE'}</span>
              </div>
              
              {/* Final Total */}
              <div className="flex justify-between items-center mt-2 pt-2 border-t font-bold text-xl">
                <span>Total</span>
                <span>{formatPrice(finalTotal, cartItems[0]?.currency || 'jmd')}</span>
              </div>
            </div>

            {/* Delivery Options */}
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-4">🚚 Delivery Options</h3>
              <div className="space-y-3">
                {deliveryOptions.map((option) => (
                  <label 
                    key={option.id} 
                    className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      deliveryOption === option.id 
                        ? 'border-green-500 bg-green-100' 
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={option.id}
                      checked={deliveryOption === option.id}
                      onChange={(e) => setDeliveryOption(e.target.value)}
                      className="sr-only"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{option.icon}</span>
                          <div>
                            <div className="font-medium text-gray-900">{option.name}</div>
                            <div className="text-sm text-gray-600">{option.description}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">
                            {option.cost > 0 ? formatPrice(option.cost, cartItems[0]?.currency || 'jmd') : 'FREE'}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 ml-3 ${
                      deliveryOption === option.id ? 'border-green-500 bg-green-500' : 'border-gray-300'
                    }`}>
                      {deliveryOption === option.id && (
                        <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Secure Payment</h3>
              <p className="text-sm text-blue-700">
                Your payment is secured by Stripe. We accept all major credit and debit cards.
              </p>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <StripeProvider>
              <PaymentForm
                amount={finalTotal}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            </StripeProvider>
            
            {paymentError && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-700">{paymentError}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
