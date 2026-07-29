import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Mail,
  Lock,
  User,
  Phone,
  CheckCircle2,
  KeyRound,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';
import { ScreenRoute } from '../types';

interface AuthProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const SplashScreen: React.FC<AuthProps> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-xl flex items-center justify-center shadow-2xl animate-bounce mb-6">
        <ShieldAlert className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">HC365 Insurance</h1>
      <p className="text-blue-100 text-sm max-w-sm mb-8 font-medium">
        Next-Generation Health & Life Protection Platform Powered by AI
      </p>

      <button
        onClick={() => onNavigate('onboarding')}
        className="px-8 py-4 rounded-[20px] bg-white text-blue-700 font-extrabold text-base shadow-xl hover:bg-blue-50 transition-all flex items-center gap-2 group"
      >
        <span>Get Started</span>
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>

      <div className="absolute bottom-6 text-xs text-blue-200/80">
        Material 3 • Flutter Web Frontend • ISO 27001 Certified
      </div>
    </div>
  );
};

export const OnboardingScreen: React.FC<AuthProps> = ({ onNavigate, isDarkMode }) => {
  const [step, setStep] = useState(0);

  const slides = [
    {
      title: 'Instant Cashless Hospitalization',
      desc: 'Access 8,500+ network hospitals with zero out-of-pocket stress and 1-hour pre-approval.',
      icon: ShieldCheck,
      color: 'from-blue-600 to-cyan-500',
    },
    {
      title: 'Paperless Claims in 3 Steps',
      desc: 'Upload bills directly from your phone and track real-time inspection timeline.',
      icon: Sparkles,
      color: 'from-cyan-500 to-teal-500',
    },
    {
      title: 'AI Health & Policy Copilot',
      desc: 'Get 24x7 personalized coverage advice, tax savings calculator, and health reminders.',
      icon: KeyRound,
      color: 'from-purple-600 to-blue-600',
    },
  ];

  const currentSlide = slides[step];
  const Icon = currentSlide.icon;

  return (
    <div className={`min-h-screen flex flex-col justify-between p-6 md:p-12 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-7 h-7 text-blue-600" />
          <span className="font-extrabold text-lg">HC365</span>
        </div>
        <button
          onClick={() => onNavigate('login')}
          className="text-xs font-bold text-slate-400 hover:text-blue-600"
        >
          Skip to Login
        </button>
      </div>

      <div className="max-w-md mx-auto my-auto text-center">
        <div className={`w-28 h-28 mx-auto rounded-[32px] bg-gradient-to-tr ${currentSlide.color} text-white flex items-center justify-center shadow-2xl mb-8`}>
          <Icon className="w-14 h-14" />
        </div>

        <h2 className="text-2xl md:text-3xl font-black mb-3">{currentSlide.title}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8">{currentSlide.desc}</p>

        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition-all ${
                idx === step ? 'w-8 bg-blue-600' : 'w-2 bg-slate-300 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-md mx-auto w-full flex items-center gap-4">
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="p-4 rounded-[20px] border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
        )}
        <button
          onClick={() => {
            if (step < slides.length - 1) setStep(step + 1);
            else onNavigate('login');
          }}
          className="flex-1 py-4 rounded-[20px] bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2"
        >
          <span>{step === slides.length - 1 ? 'Get Started' : 'Next'}</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export const LoginScreen: React.FC<AuthProps> = ({ onNavigate, isDarkMode }) => {
  const [email, setEmail] = useState('john.doe@hc365.com');
  const [password, setPassword] = useState('••••••••');

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className={`w-full max-w-md p-8 rounded-[28px] border ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-100 shadow-xl shadow-blue-500/5'}`}>
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 mb-3">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black">Welcome Back</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sign in to manage your HC365 policies & claims</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 block">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm font-medium outline-none ${
                  isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Password</label>
              <button
                onClick={() => onNavigate('forgot_password')}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                Forgot?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm font-medium outline-none ${
                  isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
            </div>
          </div>

          <button
            onClick={() => onNavigate('dashboard')}
            className="w-full py-4 rounded-[20px] bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xl shadow-blue-500/25 mt-2"
          >
            Sign In to HC365
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          Don't have an account?{' '}
          <button
            onClick={() => onNavigate('signup')}
            className="font-bold text-blue-600 hover:underline"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

export const SignupScreen: React.FC<AuthProps> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className={`min-h-screen flex items-center justify-center p-6 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className={`w-full max-w-md p-8 rounded-[28px] border ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-100 shadow-xl shadow-blue-500/5'}`}>
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black">Create HC365 Account</h2>
          <p className="text-xs text-slate-500 mt-1">Get instant coverage & 500 Welcome Rewards Coins</p>
        </div>

        <div className="space-y-3.5">
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className={`w-full px-4 py-3 rounded-2xl border text-sm font-medium outline-none ${
                isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block">Mobile Number</label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              className={`w-full px-4 py-3 rounded-2xl border text-sm font-medium outline-none ${
                isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block">Email</label>
            <input
              type="email"
              placeholder="john@example.com"
              className={`w-full px-4 py-3 rounded-2xl border text-sm font-medium outline-none ${
                isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}
            />
          </div>

          <button
            onClick={() => onNavigate('otp')}
            className="w-full py-4 rounded-[20px] bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xl shadow-blue-500/25 mt-2"
          >
            Verify & Create Account
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          Already registered?{' '}
          <button onClick={() => onNavigate('login')} className="font-bold text-blue-600">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export const ForgotPasswordScreen: React.FC<AuthProps> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className={`min-h-screen flex items-center justify-center p-6 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className={`w-full max-w-md p-8 rounded-[28px] border ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-100 shadow-xl'}`}>
        <h2 className="text-2xl font-black mb-2">Reset Password</h2>
        <p className="text-xs text-slate-500 mb-6">Enter your email address to receive an OTP code.</p>
        <input
          type="email"
          placeholder="john.doe@hc365.com"
          className={`w-full px-4 py-3 rounded-2xl border text-sm mb-4 outline-none ${
            isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'
          }`}
        />
        <button
          onClick={() => onNavigate('otp')}
          className="w-full py-4 rounded-[20px] bg-blue-600 text-white font-bold text-sm shadow-lg"
        >
          Send OTP Code
        </button>
      </div>
    </div>
  );
};

export const OtpVerificationScreen: React.FC<AuthProps> = ({ onNavigate, isDarkMode }) => {
  return (
    <div className={`min-h-screen flex items-center justify-center p-6 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className={`w-full max-w-md p-8 rounded-[28px] border text-center ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-100 shadow-xl'}`}>
        <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500 text-white flex items-center justify-center mb-4">
          <KeyRound className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black mb-1">Enter OTP Code</h2>
        <p className="text-xs text-slate-500 mb-6">Code sent to +91 98765 ****0</p>

        <div className="flex justify-center gap-3 mb-6">
          {['3', '6', '5', '0'].map((digit, idx) => (
            <input
              key={idx}
              type="text"
              defaultValue={digit}
              maxLength={1}
              className="w-12 h-14 rounded-2xl border text-center font-black text-xl bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700"
            />
          ))}
        </div>

        <button
          onClick={() => onNavigate('dashboard')}
          className="w-full py-4 rounded-[20px] bg-blue-600 text-white font-bold text-sm shadow-lg"
        >
          Verify & Proceed
        </button>
      </div>
    </div>
  );
};
