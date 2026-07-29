import React from 'react';
import {
  BarChart3,
  FileText,
  Download,
  ShieldCheck,
  TrendingUp,
  PieChart as PieIcon,
} from 'lucide-react';
import { ScreenRoute } from '../types';
import { DUMMY_REPORTS } from '../data/dummyData';
import { ChartsWidget } from '../components/common/ChartsWidget';

interface AnalyticsProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const AnalyticsScreen: React.FC<AnalyticsProps> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Insurance & Claims Analytics</h1>
        <p className="text-xs text-slate-500">Visual insights on your premiums, savings, and coverage distribution</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-2 p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Monthly Premium vs Claim Settlements</h3>
          <ChartsWidget type="bar" isDarkMode={isDarkMode} />
        </div>

        <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Category Portfolio Breakdown</h3>
          <p className="text-xs text-slate-400 mb-4">Health (45%), Life (25%), Motor (20%), Travel (10%)</p>
          <ChartsWidget type="pie" isDarkMode={isDarkMode} />
        </div>
      </div>
    </div>
  );
};

export const ReportsScreen: React.FC<AnalyticsProps> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Reports & Tax Certificates</h1>
        <p className="text-xs text-slate-500">Download Section 80D Tax Exemption Certificates & Annual Summaries</p>
      </div>

      <div className="space-y-4">
        {DUMMY_REPORTS.map((rep) => (
          <div
            key={rep.id}
            className={`p-6 rounded-[24px] border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 flex items-center justify-center font-bold">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-blue-600 dark:text-cyan-400">
                  {rep.category} • {rep.financialYear}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{rep.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">Generated on {rep.generatedDate} • Size: {rep.fileSize}</p>
              </div>
            </div>

            <button
              onClick={() => alert(`Downloaded ${rep.title} successfully!`)}
              className="px-5 py-3 rounded-2xl bg-blue-600 text-white font-bold text-xs shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
