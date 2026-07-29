import React, { useState } from 'react';
import {
  Gift,
  Sparkles,
  Bell,
  CheckCircle2,
  Copy,
  Tag,
  Trophy,
  Star,
  Zap,
  Trash2,
} from 'lucide-react';
import { ScreenRoute, RewardItem, NotificationItem } from '../types';
import { DUMMY_REWARDS, DUMMY_NOTIFICATIONS } from '../data/dummyData';
import { CustomButton } from '../components/common/ReusableWidgets';

interface RewardsProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const RewardsScreen: React.FC<RewardsProps> = ({ onNavigate, isDarkMode }) => {
  const [coins, setCoins] = useState<number>(650);
  const [scratched, setScratched] = useState(false);

  const handleScratch = () => {
    if (!scratched) {
      setScratched(true);
      setCoins(coins + 100);
      alert('🎉 You won 100 Bonus HC Coins for maintaining active health cover!');
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 pb-24">
      {/* Rewards Hero Banner */}
      <div className="p-6 md:p-8 rounded-[28px] bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-600 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Trophy className="w-5 h-5 text-amber-300" />
              <span className="text-xs font-bold uppercase tracking-wider text-purple-200">
                HC365 Health Club
              </span>
            </div>
            <h1 className="text-3xl font-black">
              {coins} <span className="text-base font-normal text-purple-200">HC Coins</span>
            </h1>
            <p className="text-xs text-purple-100 mt-1">1 HC Coin = ₹1 Discount on Medicines & Health Checkups</p>
          </div>

          <div className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
            <span className="text-[10px] uppercase text-purple-200 font-bold block">Current Tier</span>
            <span className="text-base font-extrabold text-amber-300 flex items-center gap-1 justify-center">
              <Star className="w-4 h-4 fill-amber-300" /> Gold Member
            </span>
          </div>
        </div>
      </div>

      {/* Daily Scratch Card Simulator */}
      <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" /> Daily Insurance Scratch & Win
        </h3>

        <div
          onClick={handleScratch}
          className={`p-8 rounded-[20px] text-center cursor-pointer transition-all border-2 border-dashed ${
            scratched
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200'
              : 'bg-gradient-to-tr from-purple-600 to-blue-600 text-white border-purple-400 hover:scale-[1.01]'
          }`}
        >
          {scratched ? (
            <div>
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500 mb-2" />
              <h4 className="text-xl font-black">You Won 100 HC Coins!</h4>
              <p className="text-xs text-emerald-600 dark:text-emerald-300 mt-1">Added to your rewards balance</p>
            </div>
          ) : (
            <div>
              <Gift className="w-10 h-10 mx-auto animate-bounce mb-2 text-amber-300" />
              <h4 className="text-xl font-black">Click to Scratch Daily Card</h4>
              <p className="text-xs text-purple-200 mt-1">Win up to 500 HC Coins every week</p>
            </div>
          )}
        </div>
      </div>

      {/* Vouchers & Offers Grid */}
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Redeem Vouchers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DUMMY_REWARDS.map((rew) => (
            <div
              key={rew.id}
              className={`p-5 rounded-[20px] border flex flex-col justify-between ${
                isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px] font-bold">
                    {rew.category}
                  </span>
                  <span className="text-xs font-bold text-amber-500">{rew.coinsRequired} Coins</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{rew.title}</h4>
                <p className="text-xs text-slate-500 mt-1">{rew.brand}</p>
              </div>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(rew.code);
                  alert(`Coupon code ${rew.code} copied!`);
                }}
                className="mt-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-purple-50 hover:text-purple-600 transition-colors flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Code: {rew.code}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const NotificationsScreen: React.FC<{
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}> = ({ onNavigate, isDarkMode }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(DUMMY_NOTIFICATIONS);
  const [tab, setTab] = useState<string>('All');

  const filtered = notifications.filter((n) => tab === 'All' || n.category === tab);

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 pb-24">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Notifications</h1>
          <p className="text-xs text-slate-500">Stay updated on claims, dues, and exclusive offers</p>
        </div>

        <button
          onClick={() => setNotifications([])}
          className="text-xs font-bold text-rose-500 hover:underline flex items-center gap-1"
        >
          <Trash2 className="w-4 h-4" /> Clear All
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['All', 'Claims', 'Reminders', 'Offers'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
              tab === t
                ? 'bg-blue-600 text-white'
                : isDarkMode
                ? 'bg-slate-800 text-slate-300'
                : 'bg-white text-slate-600 border'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-[20px] border flex items-start gap-3 ${
              isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{n.title}</h4>
                <span className="text-[10px] text-slate-400">{n.timestamp}</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{n.message}</p>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="p-12 text-center text-slate-400">No notifications in this tab.</div>
        )}
      </div>
    </div>
  );
};
