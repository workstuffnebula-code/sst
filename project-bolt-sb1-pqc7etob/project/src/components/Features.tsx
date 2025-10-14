import React from 'react';
import { Tv, Shield, Headphones, DollarSign, Zap, MonitorPlay } from 'lucide-react';

const features = [
  {
    icon: MonitorPlay,
    title: '4K Ultra HD',
    description: 'Crystal clear streaming in 4K resolution for the best viewing experience'
  },
  {
    icon: Tv,
    title: '40,000+ Channels',
    description: 'Access to thousands of live TV channels from around the world'
  },
  {
    icon: Zap,
    title: '99.9% Uptime',
    description: 'Reliable service with minimal downtime and buffer-free streaming'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support to help you with any issues'
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your data and streaming activities are completely secure'
  },
  {
    icon: DollarSign,
    title: 'Money Back Guarantee',
    description: 'Not satisfied? Get your money back within 7 days, no questions asked'
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-[#9EF01A]">ShadowStream</span>?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Premium IPTV service with unmatched features and reliability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-[#9EF01A] transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="bg-[#9EF01A]/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="text-[#9EF01A]" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
