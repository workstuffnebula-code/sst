import React from 'react';

const contentItems = [
  'https://images.pexels.com/photos/436413/pexels-photo-436413.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/1337386/pexels-photo-1337386.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/7991319/pexels-photo-7991319.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/1263420/pexels-photo-1263420.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/6899423/pexels-photo-6899423.jpeg?auto=compress&cs=tinysrgb&w=400'
];

export default function ContentShowcase() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Endless <span className="text-[#9EF01A]">Entertainment</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            54,000+ Movies and TV Shows available on demand
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {contentItems.map((image, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg aspect-[2/3] bg-gray-800"
            >
              <img
                src={image}
                alt={`Content ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-8 bg-gray-800/50 backdrop-blur-sm px-12 py-6 rounded-xl border border-gray-700">
            <div>
              <div className="text-4xl font-bold text-[#9EF01A]">40,000+</div>
              <div className="text-gray-400 mt-1">Live Channels</div>
            </div>
            <div className="h-16 w-px bg-gray-700"></div>
            <div>
              <div className="text-4xl font-bold text-[#9EF01A]">54,000+</div>
              <div className="text-gray-400 mt-1">VOD Content</div>
            </div>
            <div className="h-16 w-px bg-gray-700"></div>
            <div>
              <div className="text-4xl font-bold text-[#9EF01A]">99.9%</div>
              <div className="text-gray-400 mt-1">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
