import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCart } from '../utils/CartContext';
import { WHMCS_BASE_URL } from '../utils/constants';

export default function Cart() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!cart) return;

    const params = new URLSearchParams({
      a: 'add',
      pid: cart.whmcsProductId,
      carttpl: 'standard',
    });

    window.location.href = `${WHMCS_BASE_URL}/cart.php?${params.toString()}`;
    clearCart();
  };

  if (!cart) {
    return (
      <div className="min-h-screen bg-black pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <ShoppingCart className="text-gray-600 mx-auto mb-6" size={80} />
            <h2 className="text-3xl font-bold text-white mb-4">Your Cart is Empty</h2>
            <p className="text-gray-400 mb-8">
              Add a plan to your cart to get started
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-[#9EF01A] text-black px-8 py-3 rounded-lg font-bold hover:bg-[#8DD019] transition-colors duration-200"
            >
              Browse Plans
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-400 hover:text-[#9EF01A] transition-colors mb-8"
        >
          <ArrowLeft className="mr-2" size={20} />
          Back to Home
        </button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">Shopping Cart</h1>

          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden mb-8">
            <div className="p-6 border-b border-gray-700">
              <h3 className="text-xl font-bold text-white mb-2">{cart.name}</h3>
              <p className="text-gray-400">
                {cart.type === 'ehi' ? 'EHI File Package' : 'Streaming Service'}
              </p>
            </div>

            <div className="p-6">
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-300">
                  <span>Service Type:</span>
                  <span className="font-semibold text-white">
                    {cart.type === 'ehi' ? 'EHI File' : 'Streaming'}
                  </span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Duration:</span>
                  <span className="font-semibold text-white">{cart.duration}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Quantity:</span>
                  <span className="font-semibold text-white">{cart.quantity}</span>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold text-white">Total:</span>
                  <span className="text-3xl font-bold text-[#9EF01A]">
                    ${cart.price.toFixed(2)}
                  </span>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-white mb-2">Included Features:</h4>
                  <ul className="space-y-2">
                    {cart.features.map((feature, index) => (
                      <li key={index} className="text-gray-300 text-sm flex items-start">
                        <span className="text-[#9EF01A] mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#9EF01A] text-black py-4 rounded-lg font-bold text-lg hover:bg-[#8DD019] transition-all duration-200 transform hover:scale-105"
                >
                  Proceed to Checkout
                </button>

                <p className="text-center text-gray-500 text-sm mt-4">
                  You will be redirected to our secure payment gateway
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
            <h3 className="text-lg font-bold text-white mb-3">Payment Information</h3>
            <p className="text-gray-400 text-sm mb-4">
              We accept cryptocurrency payments via Atlos for fast and secure transactions.
              Your service will be activated immediately after payment confirmation.
            </p>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>✓ Secure crypto payment gateway</li>
              <li>✓ Instant activation after payment</li>
              <li>✓ 7-day money-back guarantee</li>
              <li>✓ 24/7 customer support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
