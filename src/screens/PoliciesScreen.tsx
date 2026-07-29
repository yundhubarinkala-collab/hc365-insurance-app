import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  HeartPulse,
  ShieldCheck,
  Car,
  Plane,
  Download,
  FileCheck,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { ScreenRoute, Policy } from '../types';
import { DUMMY_POLICIES } from '../data/dummyData';
import { PolicyCard, CustomButton } from '../components/common/ReusableWidgets';

interface PoliciesProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
  onSelectPolicy: (policyId: string) => void;
}

export const PoliciesScreen: React.FC<PoliciesProps> = ({
  onNavigate,
  isDarkMode,
  onSelectPolicy,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [search, setSearch] = useState<string>('');

  const categories = ['All', 'Health', 'Life', 'Motor', 'Travel'];

  const filteredPolicies = DUMMY_POLICIES.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Active' && (p.status === 'Active' || p.status === 'Due Soon')) ||
      (statusFilter === 'Due Soon' && p.status === 'Due Soon');
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.policyNumber.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 pb-24">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">My Policies</h1>
          <p className="text-xs text-slate-500">Manage, renew, and download your insurance policy schedules</p>
        </div>

        <CustomButton
          onClick={() => onNavigate('buy_insurance')}
          variant="gradient"
          icon={Plus}
        >
          Explore New Plans
        </CustomButton>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : isDarkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat} Insurance
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search policy name or #..."
            className={`w-full pl-10 pr-4 py-2 text-xs rounded-2xl border outline-none ${
              isDarkMode
                ? 'bg-slate-800 border-slate-700 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          />
        </div>
      </div>

      {/* Policy List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPolicies.map((pol) => (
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

      {filteredPolicies.length === 0 && (
        <div className="p-12 text-center border-2 border-dashed rounded-[24px] border-slate-300 dark:border-slate-800">
          <ShieldCheck className="w-12 h-12 mx-auto text-slate-400 mb-2" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">No Policies Found</h3>
          <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  );
};

export const PolicyDetailsScreen: React.FC<{
  policyId: string;
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}> = ({ policyId, onNavigate, isDarkMode }) => {
  const policy = DUMMY_POLICIES.find((p) => p.id === policyId) || DUMMY_POLICIES[0];
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert(`Policy document for ${policy.policyNumber} downloaded successfully!`);
    }, 1200);
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 pb-24">
      {/* Top Banner */}
      <div className="p-6 md:p-8 rounded-[28px] bg-gradient-to-r from-blue-700 to-cyan-600 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
              {policy.category} Policy
            </span>
            <h1 className="text-2xl md:text-3xl font-black mt-2">{policy.title}</h1>
            <p className="text-xs text-blue-100 font-mono mt-1">Policy No: {policy.policyNumber}</p>
          </div>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="px-5 py-3 rounded-2xl bg-white text-blue-700 font-extrabold text-xs shadow-lg hover:bg-blue-50 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>{downloading ? 'Downloading PDF...' : 'Download Policy Schedule'}</span>
          </button>
        </div>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-5 rounded-[20px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
          <span className="text-xs font-semibold text-slate-400 uppercase">Sum Insured</span>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            ₹{policy.sumInsured.toLocaleString('en-IN')}
          </h3>
          <p className="text-[11px] text-emerald-500 font-semibold mt-1">100% Restoration Available</p>
        </div>

        <div className={`p-5 rounded-[20px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
          <span className="text-xs font-semibold text-slate-400 uppercase">Premium Amount</span>
          <h3 className="text-2xl font-black text-blue-600 dark:text-cyan-400 mt-1">
            ₹{policy.premiumAmount.toLocaleString('en-IN')}/{policy.paymentFrequency.toLowerCase().slice(0, 2)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">Next due: {policy.dueDate}</p>
        </div>

        <div className={`p-5 rounded-[20px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
          <span className="text-xs font-semibold text-slate-400 uppercase">Insurer</span>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
            {policy.insurerName}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">IRDAI Reg. #108</p>
        </div>
      </div>

      {/* Covered Members & Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Covered Members</h3>
          <div className="space-y-3">
            {policy.coveredMembers.map((member, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 flex items-center gap-3 text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                <span>{member}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Policy Features & Inclusions</h3>
          <ul className="space-y-2.5">
            {policy.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                <FileCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="flex items-center justify-between gap-4 p-4 rounded-[20px] bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800">
        <p className="text-xs text-blue-900 dark:text-blue-200">
          Need to make a claim on this policy? File instantly with 1-hour cashless processing.
        </p>
        <CustomButton onClick={() => onNavigate('claims')} variant="primary">
          File Claim
        </CustomButton>
      </div>
    </div>
  );
};

export const BuyInsuranceScreen: React.FC<{
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}> = ({ onNavigate, isDarkMode }) => {
  const [sumInsured, setSumInsured] = useState<number>(1000000);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['Maternity Cover', 'Consumables Cover']);

  const toggleAddon = (name: string) => {
    if (selectedAddons.includes(name)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== name));
    } else {
      setSelectedAddons([...selectedAddons, name]);
    }
  };

  const calculatedMonthly = Math.round((sumInsured / 100000) * 120 + selectedAddons.length * 150);

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Customize & Buy Insurance</h1>
        <p className="text-xs text-slate-500">Calculate instant quote with zero paperwork</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`md:col-span-2 p-6 rounded-[24px] border space-y-6 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase block mb-2">
              Select Sum Insured Cover Amount
            </label>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-black text-blue-600 dark:text-cyan-400">
                ₹{(sumInsured / 100000).toFixed(0)} Lakhs
              </span>
              <span className="text-xs text-emerald-500 font-bold">100% Tax Exemption 80D</span>
            </div>
            <input
              type="range"
              min="500000"
              max="5000000"
              step="500000"
              value={sumInsured}
              onChange={(e) => setSumInsured(Number(e.target.value))}
              className="w-full accent-blue-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>₹5 Lakhs</span>
              <span>₹25 Lakhs</span>
              <span>₹50 Lakhs</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase block mb-3">Add-on Riders</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { name: 'Maternity Cover', cost: '₹150/mo' },
                { name: 'Consumables Cover', cost: '₹150/mo' },
                { name: 'Global Hospitalization', cost: '₹250/mo' },
                { name: 'Critical Illness Booster', cost: '₹200/mo' },
              ].map((rider) => {
                const isSelected = selectedAddons.includes(rider.name);
                return (
                  <div
                    key={rider.name}
                    onClick={() => toggleAddon(rider.name)}
                    className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold">{rider.name}</p>
                      <span className="text-[10px] text-slate-400">{rider.cost}</span>
                    </div>
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs font-bold ${isSelected ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-300'}`}>
                      {isSelected && '✓'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Price Box */}
        <div className={`p-6 rounded-[24px] border flex flex-col justify-between ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">Instant Monthly Premium</span>
            <h2 className="text-3xl font-black text-blue-600 dark:text-cyan-400 mt-1">
              ₹{calculatedMonthly} <span className="text-xs font-semibold text-slate-400">/month</span>
            </h2>
            <p className="text-[11px] text-slate-500 mt-2">Includes GST & 18% Tax Benefits</p>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 space-y-2 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Base Policy:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">₹{Math.round((sumInsured / 100000) * 120)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Riders ({selectedAddons.length}):</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">₹{selectedAddons.length * 150}</span>
              </div>
            </div>
          </div>

          <CustomButton
            onClick={() => {
              alert('Policy issued successfully! Welcome to HC365 Insurance.');
              onNavigate('policies');
            }}
            variant="gradient"
            fullWidth
          >
            Buy Policy Now
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
