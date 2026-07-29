import React from 'react';
import {
  HeartPulse,
  ShieldCheck,
  Car,
  Plane,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  Clock,
  Search,
  SlidersHorizontal,
  Gift,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { Policy, WalletTransaction, RewardItem, NotificationItem } from '../../types';

// Icon mapper helper
const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'HeartPulse':
      return HeartPulse;
    case 'ShieldCheck':
      return ShieldCheck;
    case 'Car':
      return Car;
    case 'Plane':
      return Plane;
    default:
      return ShieldCheck;
  }
};

interface PolicyCardProps {
  policy: Policy;
  onSelect: (policy: Policy) => void;
  isDarkMode?: boolean;
}

export const PolicyCard: React.FC<PolicyCardProps> = ({ policy, onSelect, isDarkMode }) => {
  const IconComp = getCategoryIcon(policy.icon);

  return (
    <div
      onClick={() => onSelect(policy)}
      className={`group relative p-5 rounded-[20px] border transition-all duration-300 cursor-pointer hover:-translate-y-1 ${
        isDarkMode
          ? 'bg-slate-800/90 border-slate-700/80 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10'
          : 'bg-white border-slate-100 hover:border-blue-200 shadow-md shadow-blue-500/5 hover:shadow-xl hover:shadow-blue-500/10'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform">
            <IconComp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              {policy.category} Insurance
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
              {policy.title}
            </h3>
            <p className="text-xs font-mono text-slate-400">{policy.policyNumber}</p>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-bold ${
            policy.status === 'Active'
              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
              : policy.status === 'Due Soon'
              ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
              : 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
          }`}
        >
          {policy.status}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 text-xs">
        <div>
          <span className="text-slate-400 text-[10px] uppercase font-semibold">Sum Insured</span>
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            ₹{policy.sumInsured.toLocaleString('en-IN')}
          </p>
        </div>
        <div>
          <span className="text-slate-400 text-[10px] uppercase font-semibold">Premium</span>
          <p className="text-sm font-bold text-blue-600 dark:text-cyan-400">
            ₹{policy.premiumAmount.toLocaleString('en-IN')}/{policy.paymentFrequency.toLowerCase().slice(0, 2)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          Renewal: <strong className="text-slate-700 dark:text-slate-200">{policy.dueDate}</strong>
        </span>
        <span className="font-semibold text-blue-600 dark:text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          View Policy <ChevronRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
};

interface StatisticsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  isPositive?: boolean;
  icon: React.ElementType;
  gradient: string;
  isDarkMode?: boolean;
}

export const StatisticsCard: React.FC<StatisticsCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  isPositive = true,
  icon: Icon,
  gradient,
  isDarkMode,
}) => {
  return (
    <div
      className={`p-5 rounded-[20px] border transition-all duration-300 ${
        isDarkMode
          ? 'bg-slate-800/90 border-slate-700/80'
          : 'bg-white border-slate-100 shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{value}</h2>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-bold">
              <span
                className={`flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
                  isPositive
                    ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400'
                    : 'bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                }`}
              >
                {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownLeft className="w-3 h-3" />}
                {trend}
              </span>
              <span className="text-slate-400 font-normal">vs last month</span>
            </div>
          )}
        </div>

        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${gradient} text-white flex items-center justify-center shadow-md`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export const CustomButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'gradient' | 'outline' | 'wallet' | 'danger';
  fullWidth?: boolean;
  disabled?: boolean;
  icon?: React.ElementType;
}> = ({
  children,
  onClick,
  variant = 'primary',
  fullWidth = false,
  disabled = false,
  icon: Icon,
}) => {
  const variantStyles = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25',
    secondary: 'bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/25',
    gradient: 'bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:opacity-95',
    wallet: 'bg-gradient-to-r from-emerald-500 to-purple-600 text-white shadow-lg shadow-emerald-500/25 hover:opacity-95',
    outline: 'border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-600/25',
  };

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`px-5 py-3 rounded-[16px] font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
        fullWidth ? 'w-full' : ''
      } ${variantStyles[variant]}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
    </button>
  );
};

export const WalletCard: React.FC<{
  balance: number;
  cashback: number;
  onTopup: () => void;
  onTransfer: () => void;
}> = ({ balance, cashback, onTopup, onTransfer }) => {
  return (
    <div className="bg-gradient-to-br from-[#10B981] to-[#7C3AED] rounded-[20px] p-6 text-white shadow-lg shadow-green-500/10 relative overflow-hidden">
      <div className="flex justify-between items-start mb-8">
        <div>
          <p className="text-xs opacity-80 uppercase font-bold tracking-widest">
            Wallet Balance
          </p>
          <h2 className="text-3xl font-bold mt-1">₹{balance.toLocaleString('en-IN')}</h2>
        </div>
        <div className="bg-white/20 px-3 py-1.5 rounded-lg backdrop-blur-sm font-mono text-[10px] font-bold tracking-wider">
          VISA
        </div>
      </div>

      <div className="flex justify-between items-end pt-2 border-t border-white/20">
        <div>
          <span className="text-[10px] uppercase tracking-wider opacity-80 font-mono block">
            YUNDHU • GOLD MEMBER
          </span>
          <span className="text-xs font-bold text-amber-200">
            Cashback Earned: ₹{cashback.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onTopup}
            className="px-3.5 py-1.5 rounded-xl bg-white text-emerald-800 text-xs font-bold hover:bg-emerald-50 transition-colors shadow-sm"
          >
            + Top Up
          </button>
          <button
            onClick={onTransfer}
            className="px-3.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold backdrop-blur-md transition-colors"
          >
            Withdraw
          </button>
        </div>
      </div>
    </div>
  );
};
