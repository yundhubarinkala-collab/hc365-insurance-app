import React, { useState } from 'react';
import {
  Building2,
  Stethoscope,
  MapPin,
  Star,
  Phone,
  Search,
  CheckCircle2,
  Calendar,
  Clock,
  Video,
  X,
  ShieldCheck,
} from 'lucide-react';
import { ScreenRoute, Doctor, Hospital } from '../types';
import { DUMMY_HOSPITALS, DUMMY_DOCTORS, DUMMY_APPOINTMENTS } from '../data/dummyData';
import { CustomButton } from '../components/common/ReusableWidgets';

interface Props {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const HospitalsScreen: React.FC<Props> = ({ onNavigate, isDarkMode }) => {
  const [search, setSearch] = useState('');

  const filtered = DUMMY_HOSPITALS.filter(
    (h) => h.name.toLowerCase().includes(search.toLowerCase()) || h.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Cashless Network Hospitals</h1>
          <p className="text-xs text-slate-500">8,500+ empanelled hospitals with 1-hour pre-approval guarantee</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search hospital or location..."
            className={`w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl border outline-none ${
              isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200'
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((hosp) => (
          <div
            key={hosp.id}
            className={`p-5 rounded-[24px] border overflow-hidden transition-all hover:-translate-y-1 ${
              isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'
            }`}
          >
            <div className="h-40 -mx-5 -mt-5 mb-4 overflow-hidden relative">
              <img src={hosp.image} alt={hosp.name} className="w-full h-full object-cover" />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold shadow-md flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Cashless Approved
              </span>
            </div>

            <div className="flex items-center gap-1 text-amber-400 text-xs font-bold mb-1">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{hosp.rating}</span>
              <span className="text-slate-400 font-normal">({hosp.distanceKm} km away)</span>
            </div>

            <h3 className="text-base font-bold text-slate-900 dark:text-white">{hosp.name}</h3>
            <p className="text-xs text-slate-500 flex items-start gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>{hosp.address}</span>
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {hosp.specialties.slice(0, 3).map((spec, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-semibold"
                >
                  {spec}
                </span>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
              <a
                href={`tel:${hosp.phone}`}
                className="text-xs font-bold text-blue-600 dark:text-cyan-400 flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5" /> Call Desk
              </a>
              <CustomButton
                onClick={() => alert(`Pre-authorization request sent to ${hosp.name}. E-Card generated.`)}
                variant="primary"
              >
                Get E-Card
              </CustomButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DoctorsScreen: React.FC<Props> = ({ onNavigate, isDarkMode }) => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Empanelled Specialist Doctors</h1>
        <p className="text-xs text-slate-500">Book in-clinic or video consultations with top insurance-partnered specialists</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DUMMY_DOCTORS.map((doc) => (
          <div
            key={doc.id}
            className={`p-5 rounded-[24px] border flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'
            }`}
          >
            <div>
              <div className="flex items-center gap-3.5 mb-3">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-500 shadow-sm"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{doc.name}</h3>
                  <p className="text-xs text-blue-600 dark:text-cyan-400 font-semibold">{doc.specialty}</p>
                  <p className="text-[11px] text-slate-400">{doc.experienceYears} yrs experience • {doc.hospitalName}</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 flex justify-between text-xs mb-4">
                <span className="text-slate-400">Consultation Fee</span>
                <strong className="text-slate-900 dark:text-white">₹{doc.consultationFee}</strong>
              </div>
            </div>

            <CustomButton
              onClick={() => setSelectedDoctor(doc)}
              variant="gradient"
              fullWidth
            >
              Book Appointment
            </CustomButton>
          </div>
        ))}
      </div>

      {/* Appointment Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-6 rounded-[28px] border shadow-2xl ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100 text-slate-900'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Confirm Doctor Appointment</h3>
              <button onClick={() => setSelectedDoctor(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <p className="text-xs text-slate-500 mb-4">Doctor: {selectedDoctor.name} ({selectedDoctor.specialty})</p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Appointment Type</label>
                <select className={`w-full p-3 rounded-2xl border text-xs outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                  <option>In-Clinic Visit ({selectedDoctor.hospitalName})</option>
                  <option>Online Video Consultation</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Select Date</label>
                <input
                  type="date"
                  defaultValue="2026-08-05"
                  className={`w-full p-3 rounded-2xl border text-xs outline-none ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <button
                onClick={() => {
                  alert(`Appointment booked with ${selectedDoctor.name}! Confirmation sent to mobile.`);
                  setSelectedDoctor(null);
                  onNavigate('appointments');
                }}
                className="w-full py-4 rounded-[20px] bg-blue-600 text-white font-bold text-sm shadow-lg mt-2"
              >
                Confirm Booking (100% Covered)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const AppointmentsScreen: React.FC<Props> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">My Doctor Appointments</h1>
        <p className="text-xs text-slate-500">Track upcoming visits and video consultations</p>
      </div>

      <div className="space-y-4">
        {DUMMY_APPOINTMENTS.map((apt) => (
          <div
            key={apt.id}
            className={`p-5 rounded-[24px] border flex items-center justify-between gap-4 ${
              isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-md'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 flex items-center justify-center font-bold">
                {apt.type === 'In-Clinic' ? <Building2 className="w-6 h-6" /> : <Video className="w-6 h-6" />}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-blue-600">{apt.type} • {apt.status}</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{apt.doctorName}</h3>
                <p className="text-xs text-slate-400">{apt.specialty} • {apt.hospitalName}</p>
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 mt-1">
                  <span>📅 {apt.date}</span>
                  <span>⏰ {apt.time}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert(`Reschedule request initiated for ${apt.doctorName}`)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              Reschedule
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
