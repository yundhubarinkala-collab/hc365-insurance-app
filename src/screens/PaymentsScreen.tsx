import React, { useState } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Download,
  ShieldCheck,
  Zap,
  Building,
  Smartphone,
  ChevronRight,
} from 'lucide-react';
import { ScreenRoute } from '../types';
import { CustomButton } from '../components/common/ReusableWidgets';

interface PaymentsProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const PaymentsScreen: React.FC<PaymentsProps> = ({ onNavigate, isDarkMode }) => {
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'card' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState('john.doe@okaxis');

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 pb-24">
      {/* Green Header Banner */}
      <div className="p-6 md:p-8 rounded-[28px] bg-gradient-to-r from-emerald-600 via-teal-600 to-green-700 text-white shadow-xl shadow-emerald-600/15">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-5 h-5 text-emerald-200" />
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-100">
            Green Payment Gateway
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black">Payments & Invoices</h1>
        <p className="text-xs text-emerald-100 mt-1">256-bit Encrypted Payments • 0% Convenience Fee</p>
      </div>

      {/* Payment Methods */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`md:col-span-2 p-6 rounded-[24px] border space-y-6 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Choose Payment Method</h3>

          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'upi', label: 'UPI / GPay', icon: Smartphone },
              { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
              { id: 'wallet', label: 'Green Wallet', icon: Zap },
            ].map((m) => {
              const Icon = m.icon;
              const isSelected = selectedMethod === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMethod(m.id as any)}
                  className={`p-4 rounded-2xl border flex flex-col items-center text-center transition-all ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Icon className="w-6 h-6 mb-2" />
                  <span className="text-xs">{m.label}</span>
                </button>
              );
            })}
          </div>

          {selectedMethod === 'upi' && (
            <div className="space-y-3 p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Enter VPA / UPI ID</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className={`w-full p-3 rounded-2xl border text-sm font-medium outline-none ${
                  isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'
                }`}
              />
              <p className="text-[10px] text-slate-400">Supports Google Pay, PhonePe, Paytm, BHIM</p>
            </div>
          )}

          {selectedMethod === 'card' && (
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Card Number (•••• •••• •••• 8821)"
                className={`w-full p-3 rounded-2xl border text-sm outline-none ${
                  isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className={`w-full p-3 rounded-2xl border text-sm outline-none ${
                    isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'
                  }`}
                />
                <input
                  type="password"
                  placeholder="CVV"
                  className={`w-full p-3 rounded-2xl border text-sm outline-none ${
                    isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>
          )}
        </div>

        {/* Payment Summary */}
        <div className={`p-6 rounded-[24px] border flex flex-col justify-between ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">Premium Due Summary</span>
            <h2 className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
              ₹1,250
            </h2>
            <p className="text-xs text-slate-500 mt-1">HC Health Shield Complete • Aug 2026</p>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 space-y-2 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Net Premium:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">₹1,059</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>GST (18%):</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">₹191</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-bold pt-2 border-t border-dashed">
                <span>Total Payable:</span>
                <span>₹1,250</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              alert('Payment of ₹1,250 successful! Premium paid for HC Health Shield.');
              onNavigate('dashboard');
            }}
            className="mt-6 w-full py-4 rounded-[20px] bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/25 hover:opacity-95"
          >
            Pay ₹1,250 via Green Payment
          </button>
        </div>
      </div>
    </div>
  );
};
