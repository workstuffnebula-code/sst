import React from 'react';
import { ArrowLeft, Tv } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const channelCategories = [
  {
    name: 'Sports',
    channels: ['ESPN', 'Fox Sports', 'NBA TV', 'NFL Network', 'beIN Sports', 'Sky Sports']
  },
  {
    name: 'Entertainment',
    channels: ['HBO', 'Showtime', 'FX', 'AMC', 'TNT', 'USA Network']
  },
  {
    name: 'News',
    channels: ['CNN', 'Fox News', 'MSNBC', 'BBC News', 'Al Jazeera', 'Bloomberg']
  },
  {
    name: 'Kids',
    channels: ['Disney Channel', 'Nickelodeon', 'Cartoon Network', 'Disney Junior', 'Nick Jr.']
  },
  {
    name: 'Movies',
    channels: ['HBO', 'Cinemax', 'Starz', 'Showtime', 'The Movie Channel', 'Epix']
  },
  {
    name: 'International',
    channels: ['BBC', 'Sky Sports', 'Canal+', 'beIN Sports', 'Star Plus', 'Zee TV']
  }
];

export default function ChannelList() {
  const navigate = useNavigate();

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

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Channel <span className="text-[#9EF01A]">List</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Access 40,000+ channels from around the world
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {channelCategories.map((category, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 hover:border-[#9EF01A] transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <Tv className="text-[#9EF01A] mr-3" size={24} />
                  <h3 className="text-xl font-bold text-white">{category.name}</h3>
                </div>
                <ul className="space-y-2">
                  {category.channels.map((channel, idx) => (
                    <li key={idx} className="text-gray-400 flex items-start">
                      <span className="text-[#9EF01A] mr-2">•</span>
                      {channel}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">And Many More!</h3>
            <p className="text-gray-400 mb-6">
              This is just a small sample of our extensive channel lineup. Get access to 40,000+ channels covering all categories and countries.
            </p>
            <button
              onClick={() => navigate('/trial')}
              className="bg-[#9EF01A] text-black px-8 py-3 rounded-lg font-bold hover:bg-[#8DD019] transition-colors duration-200"
            >
              Try it Free
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
