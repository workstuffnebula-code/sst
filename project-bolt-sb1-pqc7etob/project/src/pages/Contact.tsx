import React from 'react';
import { ArrowLeft, Mail, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DISCORD_INVITE_URL } from '../utils/constants';

export default function Contact() {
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

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get in <span className="text-[#9EF01A]">Touch</span>
            </h1>
            <p className="text-gray-400 text-lg">
              We're here to help 24/7
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8 hover:border-[#9EF01A] transition-all duration-300">
              <div className="bg-[#9EF01A]/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <MessageCircle className="text-[#9EF01A]" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Discord Support</h3>
              <p className="text-gray-400 mb-6">
                Join our Discord server for instant support, exclusive discounts, and community discussions.
              </p>
              <a
                href={DISCORD_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-[#5865F2] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#4752C4] transition-colors duration-200"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                Join Discord
              </a>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8 hover:border-[#9EF01A] transition-all duration-300">
              <div className="bg-[#9EF01A]/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Mail className="text-[#9EF01A]" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Email Support</h3>
              <p className="text-gray-400 mb-6">
                Send us an email and we'll get back to you within 24 hours.
              </p>
              <a
                href="mailto:support@shadowstream.com"
                className="inline-flex items-center bg-[#9EF01A] text-black px-6 py-3 rounded-lg font-bold hover:bg-[#8DD019] transition-colors duration-200"
              >
                <Mail className="mr-2" size={20} />
                support@shadowstream.com
              </a>
            </div>
          </div>

          <div className="mt-12 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8">
            <h3 className="text-2xl font-bold text-white mb-4 text-center">Business Hours</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-[#9EF01A] font-bold mb-2">Discord Support</div>
                <div className="text-gray-400">24/7 Available</div>
              </div>
              <div>
                <div className="text-[#9EF01A] font-bold mb-2">Email Support</div>
                <div className="text-gray-400">24/7 Response within 24h</div>
              </div>
              <div>
                <div className="text-[#9EF01A] font-bold mb-2">Technical Support</div>
                <div className="text-gray-400">24/7 Available</div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              For urgent issues, please reach out via Discord for immediate assistance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
