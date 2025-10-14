import React from 'react';
import { Link } from 'react-router-dom';
import { DISCORD_INVITE_URL } from '../utils/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[#9EF01A] rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-xl">SS</span>
              </div>
              <span className="text-white font-bold text-xl">ShadowStream</span>
            </div>
            <p className="text-gray-400 text-sm">
              Premium IPTV service providing access to 40,000+ channels and 54,000+ VOD content in stunning 4K quality.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#9EF01A] transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#pricing" className="text-gray-400 hover:text-[#9EF01A] transition-colors text-sm">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/channels" className="text-gray-400 hover:text-[#9EF01A] transition-colors text-sm">
                  Channel List
                </Link>
              </li>
              <li>
                <Link to="/trial" className="text-gray-400 hover:text-[#9EF01A] transition-colors text-sm">
                  Free Trial
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-[#9EF01A] transition-colors text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-[#9EF01A] transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#9EF01A] transition-colors text-sm"
                >
                  Discord Community
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@shadowstream.com"
                  className="text-gray-400 hover:text-[#9EF01A] transition-colors text-sm"
                >
                  Email Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Features</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>✓ 4K Ultra HD Streaming</li>
              <li>✓ 40,000+ Live Channels</li>
              <li>✓ 54,000+ VOD Content</li>
              <li>✓ 99.9% Uptime</li>
              <li>✓ 24/7 Customer Support</li>
              <li>✓ Money Back Guarantee</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {currentYear} ShadowStream. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-500 hover:text-[#9EF01A] transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-[#9EF01A] transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-[#9EF01A] transition-colors text-sm">
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
