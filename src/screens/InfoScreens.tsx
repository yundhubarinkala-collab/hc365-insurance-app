import React, { useState } from 'react';
import {
  HelpCircle,
  MessageSquare,
  Mail,
  Phone,
  Shield,
  FileText,
  Building,
  ChevronDown,
  Search,
  Sparkles,
} from 'lucide-react';
import { ScreenRoute } from '../types';
import { DUMMY_FAQS } from '../data/dummyData';
import { CustomButton } from '../components/common/ReusableWidgets';

interface Props {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const HelpCenterScreen: React.FC<Props> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Help Center & Tickets</h1>
        <p className="text-xs text-slate-500">24x7 Customer Support & Ticket Management</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { title: 'Read FAQs', desc: 'Find instant answers to common questions', route: 'faq', icon: HelpCircle },
          { title: 'Contact Support', desc: 'Talk to an insurance advisor', route: 'contact_us', icon: Phone },
          { title: 'AI Assistant', desc: 'Ask 24x7 AI Health Copilot', route: 'ai_assistant', icon: Sparkles },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              onClick={() => onNavigate(item.route as ScreenRoute)}
              className={`p-5 rounded-[24px] border cursor-pointer transition-all hover:scale-105 ${
                isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 flex items-center justify-center mb-3">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const FaqScreen: React.FC<Props> = ({ onNavigate, isDarkMode }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Frequently Asked Questions</h1>
        <p className="text-xs text-slate-500">Quick answers regarding policies, claims, tax benefits, and cashless processing</p>
      </div>

      <div className="space-y-3">
        {DUMMY_FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`p-4 rounded-[20px] border transition-all ${
                isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between text-left font-bold text-sm text-slate-900 dark:text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
              </button>

              {isOpen && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ContactUsScreen: React.FC<Props> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Contact HC365 Support</h1>
        <p className="text-xs text-slate-500">We are here to assist you 24 hours a day, 7 days a week</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-[24px] border space-y-4 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Send Us a Message</h3>
          <input
            type="text"
            placeholder="Your Name"
            className={`w-full p-3 rounded-2xl border text-xs outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
          />
          <input
            type="email"
            placeholder="Your Email"
            className={`w-full p-3 rounded-2xl border text-xs outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
          />
          <textarea
            rows={4}
            placeholder="How can we help you?"
            className={`w-full p-3 rounded-2xl border text-xs outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
          />
          <CustomButton onClick={() => alert('Message sent! Support agent will respond in 15 minutes.')} variant="primary" fullWidth>
            Send Message
          </CustomButton>
        </div>

        <div className="space-y-4">
          <div className={`p-5 rounded-[20px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
            <h4 className="text-xs font-bold text-slate-400 uppercase">Customer Support Helpline</h4>
            <p className="text-lg font-black text-blue-600 dark:text-cyan-400 mt-1">1800-365-HEALTH (432584)</p>
            <p className="text-xs text-slate-400 mt-0.5">Toll-free 24x7</p>
          </div>

          <div className={`p-5 rounded-[20px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
            <h4 className="text-xs font-bold text-slate-400 uppercase">Corporate Head Office</h4>
            <p className="text-xs font-bold text-slate-900 dark:text-white mt-1">HC365 Insurance Towers, Outer Ring Rd, Indiranagar, Bengaluru, Karnataka 560038</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicyScreen: React.FC<Props> = () => (
  <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-4 pb-24">
    <h1 className="text-2xl font-black">Privacy Policy</h1>
    <p className="text-xs text-slate-500 leading-relaxed">
      At HC365 Insurance, your data privacy and medical information security are of paramount importance. All personal identifiable information (PII) and medical diagnostic reports uploaded to HC365 are encrypted using AES-256 bit encryption and stored under ISO 27001 compliant cloud architecture. We do not sell or share your data with unauthorized third parties.
    </p>
  </div>
);

export const TermsScreen: React.FC<Props> = () => (
  <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-4 pb-24">
    <h1 className="text-2xl font-black">Terms of Service</h1>
    <p className="text-xs text-slate-500 leading-relaxed">
      By accessing or using the HC365 Insurance Web platform, you agree to be bound by our IRDAI regulatory guidelines and terms of coverage. Policy quotes and premium values shown are indicative subject to medical underwriting.
    </p>
  </div>
);

export const AboutScreen: React.FC<Props> = () => (
  <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-4 pb-24 text-center">
    <div className="w-16 h-16 mx-auto rounded-3xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl shadow-lg">
      HC365
    </div>
    <h1 className="text-2xl font-black">About HC365 Insurance</h1>
    <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">
      HC365 Insurance is a next-generation Flutter Web assurance platform providing 365 days of comprehensive health, life, auto, and travel protection. Built with Material 3 principles and 1-hour cashless claims processing.
    </p>
    <p className="text-[11px] text-slate-400">Version 1.0.0 • Licensed by IRDAI • Certified ISO 27001</p>
  </div>
);
