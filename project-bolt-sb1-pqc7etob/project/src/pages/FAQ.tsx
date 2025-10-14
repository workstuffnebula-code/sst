import React, { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const faqs = [
  {
    question: 'What is an IPTV service?',
    answer: 'IPTV (Internet Protocol Television) allows you to stream TV channels and content over the internet instead of traditional cable or satellite. Our service provides access to thousands of channels and on-demand content in high quality.'
  },
  {
    question: 'How do I get started?',
    answer: 'Simply request a free trial, and we\'ll send you a trial file to your email. If you like the service, choose a plan that suits your needs and complete the payment. You\'ll receive your subscription details within 5-7 minutes.'
  },
  {
    question: 'What\'s the difference between EHI files and Streaming Service?',
    answer: 'EHI files are downloadable configuration files that work with IPTV players, offering various duration options (1, 3, 6, or 12 months). Streaming Service provides direct streaming access for 1 month at a budget-friendly price.'
  },
  {
    question: 'What devices are supported?',
    answer: 'Our service works on virtually all devices including Smart TVs, Android/iOS devices, FireStick, Roku, computers, tablets, and more. We provide setup guides for all major platforms.'
  },
  {
    question: 'Is there a money-back guarantee?',
    answer: 'Yes! We offer a 7-day money-back guarantee. If you\'re not satisfied with our service for any reason, contact us within 7 days of purchase for a full refund.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cryptocurrency payments via Atlos for fast, secure, and anonymous transactions. This ensures your payment is processed quickly and your service is activated immediately.'
  },
  {
    question: 'How long does activation take?',
    answer: 'Your service is typically activated within 5-7 minutes after payment confirmation. In rare cases, it may take up to 30 minutes. If you experience delays, please contact our 24/7 support team.'
  },
  {
    question: 'Can I use my subscription on multiple devices?',
    answer: 'Yes! Depending on your plan, you can use your subscription on multiple devices simultaneously. Contact us for specific details about concurrent streaming limits.'
  },
  {
    question: 'Do you offer customer support?',
    answer: 'Absolutely! We provide 24/7 customer support via Discord and email. Our team is always ready to help with setup, troubleshooting, or any questions you may have.'
  },
  {
    question: 'How do I get discounts?',
    answer: 'Join our Discord server to get access to exclusive discounts, promotions, and special offers. We regularly offer deals to our community members!'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const navigate = useNavigate();

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
              Frequently Asked <span className="text-[#9EF01A]">Questions</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Everything you need to know about our service
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden hover:border-[#9EF01A] transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
                  <ChevronDown
                    className={`text-[#9EF01A] flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    size={24}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-6 text-gray-400">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Still Have Questions?</h3>
            <p className="text-gray-400 mb-6">
              Our support team is available 24/7 to help you with any questions or concerns.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="bg-[#9EF01A] text-black px-8 py-3 rounded-lg font-bold hover:bg-[#8DD019] transition-colors duration-200"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
