import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  Moon,
  Sun,
  Lock,
  Smartphone,
  Bell,
  Globe,
  CreditCard,
  QrCode,
  Award,
  ChevronRight,
  PhoneCall,
  Check,
  Download,
} from 'lucide-react';
import { ScreenRoute } from '../types';
import { CustomButton } from '../components/common/ReusableWidgets';

interface ProfileProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const ProfileScreen: React.FC<ProfileProps> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 pb-24">
      {/* Profile Card */}
      <div className="p-6 md:p-8 rounded-[28px] bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md text-white font-black text-2xl flex items-center justify-center border-2 border-white/40 shadow-lg">
            YB
          </div>

          <div className="text-center sm:text-left flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 text-xs font-bold border border-emerald-300/30">
                Gold Verified Member
              </span>
            </div>
            <h1 className="text-2xl font-black">Yundhu</h1>
            <p className="text-xs text-blue-100 font-mono mt-0.5">HC365 ID: #HC-USR-882190</p>
            <p className="text-xs text-blue-100 mt-1">yundhu@hc365.com • +91 98765 43210</p>
          </div>

          <button
            onClick={() => alert('Digital Health E-Card downloaded!')}
            className="px-4 py-3 rounded-2xl bg-white text-blue-700 font-extrabold text-xs shadow-lg hover:bg-blue-50 flex items-center gap-2"
          >
            <QrCode className="w-4 h-4" />
            <span>Show Health E-Card</span>
          </button>
        </div>
      </div>

      {/* Emergency Contacts & Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className={`p-5 rounded-[20px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
          <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">Emergency Contact</h3>
          <p className="text-sm font-bold text-slate-900 dark:text-white">Jane Doe (Spouse)</p>
          <a href="tel:+919876500000" className="text-xs font-bold text-blue-600 dark:text-cyan-400 flex items-center gap-1 mt-1">
            <PhoneCall className="w-3.5 h-3.5" /> Call +91 98765 00000
          </a>
        </div>

        <div className={`p-5 rounded-[20px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
          <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">Health Policy Status</h3>
          <p className="text-sm font-bold text-emerald-500 flex items-center gap-1">
            <Check className="w-4 h-4" /> 4 Active Plans Protected
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Total Sum Insured: ₹1.93 Crore</p>
        </div>
      </div>
    </div>
  );
};

export const SettingsScreen: React.FC<ProfileProps> = ({
  onNavigate,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [biometrics, setBiometrics] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">App Settings & Security</h1>
        <p className="text-xs text-slate-500">Configure preferences, theme, and authentication</p>
      </div>

      <div className={`p-6 rounded-[24px] border space-y-4 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
        {/* Dark Mode Switcher */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            {isDarkMode ? <Moon className="w-5 h-5 text-amber-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Dark Mode Theme</h4>
              <p className="text-xs text-slate-400">Switch between light and dark visual aesthetics</p>
            </div>
          </div>

          <button
            onClick={onToggleDarkMode}
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${isDarkMode ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        {/* Biometrics Toggle */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-blue-600" />
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Biometric Authentication</h4>
              <p className="text-xs text-slate-400">Require Face ID / Fingerprint to open app</p>
            </div>
          </div>

          <button
            onClick={() => setBiometrics(!biometrics)}
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${biometrics ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${biometrics ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-cyan-500" />
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Push Notifications</h4>
              <p className="text-xs text-slate-400">Receive instant policy renewal & claim alerts</p>
            </div>
          </div>

          <button
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${notificationsEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${notificationsEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        {/* Project Export / Download ZIP */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md mt-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Download className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Export Complete Project ZIP</h4>
              <p className="text-xs text-blue-100">Download source code archive (hc365-insurance-app.zip)</p>
            </div>
          </div>

          <a
            href="/hc365-insurance-app.zip"
            download="hc365-insurance-app.zip"
            className="px-4 py-2.5 rounded-xl bg-white text-blue-700 font-extrabold text-xs shadow hover:bg-blue-50 transition-colors flex items-center gap-2 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download ZIP</span>
          </a>
        </div>
      </div>
    </div>
  );
};
