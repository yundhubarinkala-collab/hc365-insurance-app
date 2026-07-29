import React from 'react';
import {
  ShieldCheck,
  HeartPulse,
  Car,
  Plane,
  Sparkles,
  ArrowRight,
  TrendingUp,
  CreditCard,
  Building2,
  Stethoscope,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Gift,
  Bell,
  ChevronRight,
  Plus,
  Zap,
} from 'lucide-react';
import { ScreenRoute } from '../types';
import { DUMMY_POLICIES, DUMMY_CLAIMS, DUMMY_WALLET_TRANSACTIONS } from '../data/dummyData';
import { PolicyCard, StatisticsCard, CustomButton } from '../components/common/ReusableWidgets';
import { ChartsWidget } from '../components/common/ChartsWidget';

interface DashboardProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
  onSelectPolicy: (policyId: string) => void;
}

export const DashboardScreen: React.FC<DashboardProps> = ({
  onNavigate,
  isDarkMode,
  onSelectPolicy,
}) => {
  const duePolicy = DUMMY_POLICIES.find((p) => p.status === 'Due Soon') || DUMMY_POLICIES[0];

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto pb-24">
      {/* 1. Animated Header & Welcome Card */}
      <div className="relative p-6 md:p-8 rounded-[28px] bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white shadow-xl shadow-blue-500/15 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold backdrop-blur-md flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Member since 2024
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 text-xs font-bold border border-emerald-300/30">
                Active Cover
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
              Good Morning, Yundhu! 👋
            </h1>
            <p className="text-blue-100 text-xs md:text-sm mt-1 max-w-xl">
              Your family is protected with 4 active insurance plans totaling{' '}
              <strong className="text-white">₹1.93 Crore sum insured</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => onNavigate('buy_insurance')}
              className="px-5 py-3 rounded-[18px] bg-white text-blue-700 font-extrabold text-xs shadow-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2 flex-1 md:flex-none"
            >
              <Plus className="w-4 h-4" />
              <span>Explore Plans</span>
            </button>
            <button
              onClick={() => onNavigate('claims')}
              className="px-5 py-3 rounded-[18px] bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition-all flex items-center justify-center gap-2 flex-1 md:flex-none"
            >
              <FileText className="w-4 h-4" />
              <span>File Claim</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Quick Actions Bar */}
      <div>
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Pay Due', icon: CreditCard, route: 'payments', iconBg: 'bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white' },
            { label: 'New Claim', icon: FileText, route: 'claims', iconBg: 'bg-cyan-50 text-[#06B6D4] group-hover:bg-[#06B6D4] group-hover:text-white' },
            { label: 'Hospitals', icon: Building2, route: 'hospitals', iconBg: 'bg-purple-50 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white' },
            { label: 'Book Dr.', icon: Stethoscope, route: 'doctors', iconBg: 'bg-green-50 text-[#10B981] group-hover:bg-[#10B981] group-hover:text-white' },
            { label: 'Green Wallet', icon: Zap, route: 'wallet', iconBg: 'bg-emerald-50 text-[#10B981] group-hover:bg-[#10B981] group-hover:text-white' },
            { label: 'Tax 80D', icon: FileText, route: 'reports', iconBg: 'bg-indigo-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white' },
          ].map((act, i) => {
            const IconComp = act.icon;
            return (
              <button
                key={i}
                onClick={() => onNavigate(act.route as ScreenRoute)}
                className={`p-4 rounded-[20px] border border-slate-100 dark:border-slate-800 text-center hover:shadow-md transition-all group ${
                  isDarkMode
                    ? 'bg-slate-800/90'
                    : 'bg-white shadow-sm'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl ${act.iconBg} flex items-center justify-center mx-auto mb-2 transition-colors`}>
                  <IconComp className="w-5 h-5" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200">{act.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Statistics & Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatisticsCard
          title="Total Protection"
          value="₹1.93 Cr"
          subtitle="4 Active Insurance Plans"
          trend="+12%"
          isPositive={true}
          icon={ShieldCheck}
          gradient="from-blue-600 to-cyan-500"
          isDarkMode={isDarkMode}
        />
        <StatisticsCard
          title="Claims Settled"
          value="₹65,000"
          subtitle="Claim CLM-901 Approved"
          trend="100% Rate"
          isPositive={true}
          icon={CheckCircle2}
          gradient="from-emerald-500 to-teal-600"
          isDarkMode={isDarkMode}
        />
        <StatisticsCard
          title="Premium Due"
          value="₹1,250"
          subtitle="Due on Aug 15, 2026"
          trend="In 18 Days"
          isPositive={false}
          icon={AlertCircle}
          gradient="from-amber-500 to-orange-600"
          isDarkMode={isDarkMode}
        />
        <StatisticsCard
          title="HC Coins Balance"
          value="650 Coins"
          subtitle="₹650 Worth Rewards"
          trend="+50 Bonus"
          isPositive={true}
          icon={Gift}
          gradient="from-purple-600 to-pink-500"
          isDarkMode={isDarkMode}
        />
      </div>

      {/* 4. Premium Due & Policy Status Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-2 p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-amber-500 tracking-wider">
                Action Required
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Upcoming Premium Payment
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 text-xs font-bold">
              Due Aug 15
            </span>
          </div>

          <div className="p-4 rounded-[20px] bg-slate-50 dark:bg-slate-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <HeartPulse className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {duePolicy.title}
                </h4>
                <p className="text-xs text-slate-500">{duePolicy.policyNumber}</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400">Amount Due</span>
              <p className="text-xl font-black text-blue-600 dark:text-cyan-400">
                ₹{duePolicy.premiumAmount.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500">
              ⚡ Pay before due date to earn <strong className="text-amber-500">50 HC Reward Coins</strong>
            </p>
            <CustomButton
              onClick={() => onNavigate('payments')}
              variant="primary"
              icon={CreditCard}
            >
              Pay ₹{duePolicy.premiumAmount}
            </CustomButton>
          </div>
        </div>

        {/* 5. AI Assistant Quick Banner Card */}
        <div className="p-6 rounded-[24px] bg-gradient-to-br from-purple-700 via-purple-800 to-indigo-900 text-white shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5 text-amber-300 animate-spin" />
            </div>
            <h3 className="text-lg font-bold">HC365 AI Health Assistant</h3>
            <p className="text-xs text-purple-200 mt-2 leading-relaxed">
              Have questions about your coverage, 80D tax savings, or cashless approval? Ask our 24x7 AI copilot.
            </p>
          </div>

          <button
            onClick={() => onNavigate('ai_assistant')}
            className="mt-6 w-full py-3 rounded-[16px] bg-white text-purple-900 font-extrabold text-xs shadow-md hover:bg-purple-50 transition-colors flex items-center justify-center gap-2"
          >
            <span>Ask AI Assistant</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 6. Active Policies Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            My Active Policies
          </h2>
          <button
            onClick={() => onNavigate('policies')}
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            View All ({DUMMY_POLICIES.length}) <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DUMMY_POLICIES.map((pol) => (
            <PolicyCard
              key={pol.id}
              policy={pol}
              onSelect={() => {
                onSelectPolicy(pol.id);
                onNavigate('policy_details');
              }}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>
      </div>

      {/* 7. Charts & Analytics Preview */}
      <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Insurance Premium & Claims Analytics
            </h3>
            <p className="text-xs text-slate-500">Track monthly payments vs claim settlements</p>
          </div>
          <button
            onClick={() => onNavigate('analytics')}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            Full Analytics
          </button>
        </div>
        <ChartsWidget type="area" isDarkMode={isDarkMode} />
      </div>

      {/* 8. Recent Claim & Activity Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent Claim Status</h3>
            <button
              onClick={() => onNavigate('claims')}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              View Claims
            </button>
          </div>

          {DUMMY_CLAIMS.map((clm) => (
            <div
              key={clm.id}
              onClick={() => onNavigate('claim_details')}
              className="p-4 rounded-[20px] bg-slate-50 dark:bg-slate-900/60 mb-3 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-blue-300 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{clm.claimNumber}</span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{clm.patientName}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{clm.hospitalName}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                  {clm.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Transactions */}
        <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent Wallet Activity</h3>
            <button
              onClick={() => onNavigate('wallet')}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Go to Wallet
            </button>
          </div>

          <div className="space-y-3">
            {DUMMY_WALLET_TRANSACTIONS.slice(0, 3).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{tx.description}</p>
                  <span className="text-[10px] text-slate-400">{tx.date}</span>
                </div>
                <span
                  className={`text-sm font-extrabold ${
                    tx.isCredit ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {tx.isCredit ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
