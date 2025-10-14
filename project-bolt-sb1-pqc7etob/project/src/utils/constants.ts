import { Product } from '../types';

export const DISCORD_INVITE_URL = import.meta.env.VITE_DISCORD_INVITE_URL || 'https://discord.gg/yourdiscord';

export const SERVER_API_URL = import.meta.env.VITE_SERVER_API_URL || 'http://localhost:5000';

export const WHMCS_BASE_URL = import.meta.env.VITE_WHMCS_URL || 'https://yourdomain.com/whmcs';

export const EHI_PRODUCTS: Product[] = [
  {
    id: 'ehi-1month',
    name: '1 Month',
    price: 14.99,
    duration: '1 Month',
    type: 'ehi',
    whmcsProductId: '1',
    features: [
      '40,000+ Live Channels',
      '54,000+ VOD Content',
      '4K Ultra HD Quality',
      '99.9% Uptime',
      '24/7 Support',
      'Money Back Guarantee'
    ]
  },
  {
    id: 'ehi-3months',
    name: '3 Months',
    price: 29.99,
    duration: '3 Months',
    type: 'ehi',
    whmcsProductId: '2',
    features: [
      '40,000+ Live Channels',
      '54,000+ VOD Content',
      '4K Ultra HD Quality',
      '99.9% Uptime',
      '24/7 Support',
      'Money Back Guarantee'
    ]
  },
  {
    id: 'ehi-6months',
    name: '6 Months',
    price: 44.99,
    duration: '6 Months',
    type: 'ehi',
    whmcsProductId: '3',
    features: [
      '40,000+ Live Channels',
      '54,000+ VOD Content',
      '4K Ultra HD Quality',
      '99.9% Uptime',
      '24/7 Support',
      'Money Back Guarantee'
    ]
  },
  {
    id: 'ehi-12months',
    name: '12 Months',
    price: 59.99,
    duration: '12 Months',
    type: 'ehi',
    whmcsProductId: '4',
    features: [
      '40,000+ Live Channels',
      '54,000+ VOD Content',
      '4K Ultra HD Quality',
      '99.9% Uptime',
      '24/7 Support',
      'Money Back Guarantee'
    ]
  }
];

export const STREAMING_PRODUCT: Product = {
  id: 'streaming-1month',
  name: '1 Month Streaming',
  price: 3.45,
  duration: '1 Month',
  type: 'streaming',
  whmcsProductId: '5',
  features: [
    'Premium Streaming Access',
    '4K Ultra HD Quality',
    'Multi-Device Support',
    '24/7 Support',
    'Instant Activation'
  ]
};

export const CAROUSEL_INTERVAL = 5000;
