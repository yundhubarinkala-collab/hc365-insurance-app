import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  ChevronRight,
  UploadCloud,
  X,
  Sparkles,
} from 'lucide-react';
import { ScreenRoute } from '../types';
import { DUMMY_CLAIMS } from '../data/dummyData';
import { CustomButton } from '../components/common/ReusableWidgets';

interface ClaimsProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const ClaimsScreen: React.FC<ClaimsProps> = ({ onNavigate, isDarkMode }) => {
  const [showNewClaimModal, setShowNewClaimModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('Jane Doe');
  const [hospital, setHospital] = useState('Apollo Speciality Hospital');
  const [amount, setAmount] = useState('45000');

  const handleCreateClaim = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Claim submitted successfully! Claim ID #HC-CLM-2026-00998 generated.');
    setShowNewClaimModal(false);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 pb-24">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Claims Portal</h1>
          <p className="text-xs text-slate-500">Paperless claim submission and real-time approval timeline</p>
        </div>

        <CustomButton
          onClick={() => setShowNewClaimModal(true)}
          variant="primary"
          icon={Plus}
        >
          File New Claim
        </CustomButton>
      </div>

      {/* Claims Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DUMMY_CLAIMS.map((claim) => (
          <div
            key={claim.id}
            onClick={() => onNavigate('claim_details')}
            className={`p-6 rounded-[24px] border cursor-pointer transition-all hover:-translate-y-1 ${
              isDarkMode
                ? 'bg-slate-800 border-slate-700 hover:border-blue-500'
                : 'bg-white border-slate-100 shadow-md hover:shadow-xl'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                  {claim.claimNumber}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {claim.patientName}
                </h3>
                <p className="text-xs text-slate-500">{claim.hospitalName}</p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  claim.status === 'Approved'
                    ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400'
                    : 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400'
                }`}
              >
                {claim.status}
              </span>
            </div>

            <div className="mt-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 flex justify-between text-xs">
              <div>
                <span className="text-slate-400 text-[10px]">Claimed Amount</span>
                <p className="font-bold text-slate-900 dark:text-white">
                  ₹{claim.claimedAmount.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="text-right">
                <span className="text-slate-400 text-[10px]">Approved Settlement</span>
                <p className="font-bold text-emerald-600 dark:text-emerald-400">
                  ₹{claim.approvedAmount.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span>Filed Date: {claim.filedDate}</span>
              <span className="text-blue-600 dark:text-cyan-400 font-bold flex items-center gap-1">
                Track Timeline <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* New Claim Modal */}
      {showNewClaimModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg p-6 rounded-[28px] border shadow-2xl ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100 text-slate-900'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Raise New Health Claim</h3>
              <button onClick={() => setShowNewClaimModal(false)}>
                <X className="w-5 h-5 text-slate-400 hover:text-rose-500" />
              </button>
            </div>

            <form onSubmit={handleCreateClaim} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Patient Name</label>
                <input
                  type="text"
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                  className={`w-full p-3 rounded-2xl border text-sm outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Hospital Name</label>
                <input
                  type="text"
                  value={hospital}
                  onChange={(e) => setHospital(e.target.value)}
                  className={`w-full p-3 rounded-2xl border text-sm outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Estimated Claim Amount (₹)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className={`w-full p-3 rounded-2xl border text-sm outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div className="p-6 border-2 border-dashed rounded-2xl text-center border-slate-300 dark:border-slate-700">
                <UploadCloud className="w-8 h-8 mx-auto text-blue-600 mb-1" />
                <p className="text-xs font-bold">Upload Discharge Summary & Hospital Bills</p>
                <span className="text-[10px] text-slate-400">Supports PDF, JPG, PNG up to 25MB</span>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-[20px] bg-blue-600 text-white font-bold text-sm shadow-lg"
              >
                Submit Claim Now
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const ClaimDetailsScreen: React.FC<{
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}> = ({ onNavigate, isDarkMode }) => {
  const claim = DUMMY_CLAIMS[0];

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 pb-24">
      <div className="p-6 md:p-8 rounded-[28px] bg-gradient-to-r from-blue-700 to-cyan-600 text-white shadow-xl">
        <span className="text-xs font-mono font-bold uppercase">{claim.claimNumber}</span>
        <h1 className="text-2xl font-black mt-1">Claim Settlement Tracker</h1>
        <p className="text-xs text-blue-100 mt-1">Patient: {claim.patientName} • {claim.hospitalName}</p>
      </div>

      {/* Claim Steps Timeline */}
      <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-6">Real-Time Claim Timeline</h3>

        <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-700">
          {claim.timeline.map((step, idx) => (
            <div key={idx} className="flex items-start gap-4 relative">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 z-10 ${
                  step.completed
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                }`}
              >
                {step.completed ? '✓' : idx + 1}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{step.step}</h4>
                  <span className="text-[10px] text-slate-400">{step.date}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Documents Uploaded */}
      <div className={`p-6 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'}`}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Uploaded Documents</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {claim.documents.map((doc, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-xs"
            >
              <FileText className="w-5 h-5 text-blue-600 shrink-0" />
              <div className="truncate">
                <p className="font-bold text-slate-800 dark:text-slate-200 truncate">{doc.name}</p>
                <span className="text-[10px] text-slate-400">{doc.size}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
