import React from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Sparkles,
  ShieldCheck,
  User,
  ChevronDown,
  Menu,
  Download,
} from 'lucide-react';
import { ScreenRoute } from '../../types';

interface TopBarProps {
  currentRoute: ScreenRoute;
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenMobileMenu?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentRoute,
  onNavigate,
  isDarkMode,
  onToggleDarkMode,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
}) => {
  const routeTitles: Record<ScreenRoute, string> = {
    splash: 'Welcome',
    onboarding: 'Getting Started',
    login: 'Login',
    signup: 'Signup',
    forgot_password: 'Reset Password',
    otp: 'OTP Verification',
    dashboard: 'Insurance Dashboard',
    policies: 'My Active Policies',
    policy_details: 'Policy Details & Coverage',
    buy_insurance: 'Explore & Buy Insurance',
    claims: 'Claims Tracker & Filing',
    claim_details: 'Claim Inspection Timeline',
    wallet: 'HC365 Green Wallet',
    payments: 'Payment Center & Bills',
    rewards: 'HC365 Rewards & Vouchers',
    notifications: 'Notifications & Alerts',
    ai_assistant: 'HC365 AI Medical & Policy Assistant',
    analytics: 'Insurance & Claims Analytics',
    reports: 'Tax & Annual Reports',
    hospitals: 'Network Cashless Hospitals',
    doctors: 'Top Specialist Doctors',
    appointments: 'Doctor Appointments',
    profile: 'User Profile & E-Card',
    settings: 'App Settings & Security',
    help_center: 'Help Center & Tickets',
    faq: 'Frequently Asked Questions',
    contact_us: 'Contact Customer Support',
    privacy_policy: 'Privacy Policy',
    terms: 'Terms of Service',
    about: 'About HC365 Insurance',
  };

  return (
    <header
      className={`h-20 px-4 md:px-8 border-b flex items-center justify-between sticky top-0 z-20 backdrop-blur-md transition-colors ${
        isDarkMode
          ? 'bg-slate-900/80 border-slate-800 text-slate-100'
          : 'bg-white/50 border-slate-100 text-slate-800 shadow-sm'
      }`}
    >
      {/* Left: Mobile Menu Button & Title */}
      <div className="flex items-center gap-3">
        {onOpenMobileMenu && (
          <button
            onClick={onOpenMobileMenu}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 md:hidden hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
        )}
        <div>
          <h1 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {routeTitles[currentRoute] || 'HC365 Insurance'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
            Verified Health & Life Assurance Portal
          </p>
        </div>
      </div>

      {/* Middle: Universal Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search policies, claims, doctors, hospitals, FAQs..."
            className={`w-full pl-10 pr-4 py-2.5 text-xs font-medium rounded-[16px] border transition-all outline-none ${
              isDarkMode
                ? 'bg-slate-800/80 border-slate-700 text-slate-100 focus:border-blue-500 focus:bg-slate-800'
                : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500 focus:bg-white shadow-inner'
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Export Project ZIP Button */}
        <a
          href="/hc365-insurance-app.zip"
          download="hc365-insurance-app.zip"
          title="Download Project Source Code ZIP"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export ZIP</span>
        </a>

        {/* Dark Mode Switcher */}
        <button
          onClick={() => onNavigate('ai_assistant')}
          className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-semibold shadow-md shadow-purple-500/20 hover:opacity-95 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask AI</span>
        </button>

        {/* Dark Mode Switcher */}
        <button
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className={`p-2.5 rounded-2xl border transition-all ${
            isDarkMode
              ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
              : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <button
          onClick={() => onNavigate('notifications')}
          className={`relative p-2.5 rounded-2xl border transition-all ${
            isDarkMode
              ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
              : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping" />
        </button>

        {/* User Profile Dropdown Pill */}
        <div
          onClick={() => onNavigate('profile')}
          className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-2xl border cursor-pointer transition-all ${
            isDarkMode
              ? 'bg-slate-800 border-slate-700 hover:border-slate-600'
              : 'bg-slate-50 border-slate-200 hover:border-blue-300'
          }`}
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-bold text-xs flex items-center justify-center shadow-sm">
            YB
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
              Yundhu
            </span>
            <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Gold Tier
            </span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
        </div>
      </div>
    </header>
  );
};
