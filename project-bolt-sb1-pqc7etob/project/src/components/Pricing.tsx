import React from 'react';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EHI_PRODUCTS, STREAMING_PRODUCT } from '../utils/constants';
import { useCart } from '../utils/CartContext';
import { Product } from '../types';

export default function Pricing() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleBuyNow = (product: Product) => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <section id="pricing" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your <span className="text-[#9EF01A]">Plan</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Flexible pricing options to suit your needs
          </p>
        </div>

        <div className="mb-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            EHI File <span className="text-[#9EF01A]">Packages</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {EHI_PRODUCTS.map((product, index) => (
              <div
                key={product.id}
                className={`bg-gray-900/50 backdrop-blur-sm rounded-xl border-2 p-8 transition-all duration-300 hover:transform hover:scale-105 ${
                  index === 3
                    ? 'border-[#9EF01A] shadow-lg shadow-[#9EF01A]/20'
                    : 'border-gray-700 hover:border-[#9EF01A]'
                }`}
              >
                {index === 3 && (
                  <div className="bg-[#9EF01A] text-black text-sm font-bold px-4 py-1 rounded-full inline-block mb-4">
                    BEST VALUE
                  </div>
                )}
                <h4 className="text-2xl font-bold text-white mb-2">{product.duration}</h4>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold text-[#9EF01A]">${product.price}</span>
                </div>
                <div className="border-t border-gray-700 pt-6 mb-6">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start mb-3">
                      <Check className="text-[#9EF01A] mr-3 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => handleBuyNow(product)}
                  className="w-full bg-[#9EF01A] text-black py-3 rounded-lg font-bold hover:bg-[#8DD019] transition-colors duration-200"
                >
                  Buy Now
                </button>
                <p className="text-center text-gray-500 text-xs mt-4">Ready within 5-7 mins</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Streaming <span className="text-[#9EF01A]">Service</span>
          </h3>
          <div className="max-w-md mx-auto">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border-2 border-gray-700 hover:border-[#9EF01A] p-8 transition-all duration-300 hover:transform hover:scale-105">
              <h4 className="text-2xl font-bold text-white mb-2">{STREAMING_PRODUCT.duration}</h4>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold text-[#9EF01A]">${STREAMING_PRODUCT.price}</span>
              </div>
              <div className="border-t border-gray-700 pt-6 mb-6">
                {STREAMING_PRODUCT.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start mb-3">
                    <Check className="text-[#9EF01A] mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleBuyNow(STREAMING_PRODUCT)}
                className="w-full bg-[#9EF01A] text-black py-3 rounded-lg font-bold hover:bg-[#8DD019] transition-colors duration-200"
              >
                Buy Now
              </button>
              <p className="text-center text-gray-500 text-xs mt-4">Instant Activation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
