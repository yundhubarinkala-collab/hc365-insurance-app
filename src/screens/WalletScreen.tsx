import React, { useState } from 'react';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Sparkles,
  Plus,
  Send,
  History,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { ScreenRoute } from '../types';
import { DUMMY_WALLET_TRANSACTIONS } from '../data/dummyData';
import { WalletCard, CustomButton } from '../components/common/ReusableWidgets';

interface WalletProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const WalletScreen: React.FC<WalletProps> = ({ onNavigate, isDarkMode }) => {
  const [balance, setBalance] = useState<number>(65500);
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [topupAmount, setTopupAmount] = useState('2000');

  const handleTopup = (e: React.FormEvent) => {
    e.preventDefault();
    setBalance(balance + Number(topupAmount));
    alert(`₹${topupAmount} added to Green Wallet successfully!`);
    setShowTopupModal(false);
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 pb-24">
      {/* Wallet Card - Green & Purple Gradient Theme */}
      <WalletCard
        balance={balance}
        cashback={1150}
        onTopup={() => setShowTopupModal(true)}
        onTransfer={() => alert('Withdrawal request initiated to HDFC Bank (A/C ****8821)')}
      />

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Top Up', icon: Plus, action: () => setShowTopupModal(true) },
          { label: 'Pay Bills', icon: Send, action: () => onNavigate('payments') },
          { label: 'Rewards', icon: Sparkles, action: () => onNavigate('rewards') },
          { label: 'QR Scan', icon: QrCode, action: () => alert('Scan any UPI QR to pay directly from Green Wallet') },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              onClick={item.action}
              className={`p-4 rounded-[20px] border flex flex-col items-center text-center transition-all hover:scale-105 ${
                isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-purple-600 text-white flex items-center justify-center mb-2 shadow-sm">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Transactions list */}
      <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-500" /> Wallet Statement & History
          </h3>
          <span className="text-xs text-slate-400 font-mono">100% Secure IMPS</span>
        </div>

        <div className="space-y-3">
          {DUMMY_WALLET_TRANSACTIONS.map((tx) => (
            <div
              key={tx.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white ${tx.isCredit ? 'bg-emerald-500' : 'bg-purple-600'}`}>
                  {tx.isCredit ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{tx.description}</h4>
                  <span className="text-[10px] text-slate-400">{tx.date}</span>
                </div>
              </div>

              <span className={`text-sm font-black ${tx.isCredit ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                {tx.isCredit ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Topup Modal */}
      {showTopupModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-6 rounded-[28px] border shadow-2xl ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100 text-slate-900'}`}>
            <h3 className="text-lg font-bold mb-4">Add Money to Green Wallet</h3>
            <form onSubmit={handleTopup} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Enter Amount (₹)</label>
                <input
                  type="number"
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(e.target.value)}
                  className={`w-full p-3 rounded-2xl border text-xl font-bold text-emerald-600 outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div className="flex gap-2">
                {['500', '1000', '2000', '5000'].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setTopupAmount(amt)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-emerald-50 hover:text-emerald-600"
                  >
                    +₹{amt}
                  </button>
                ))}
              </div>

              <CustomButton variant="wallet" fullWidth>
                Add ₹{topupAmount} via UPI
              </CustomButton>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
