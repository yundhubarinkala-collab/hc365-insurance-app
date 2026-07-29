import React, { useState, useEffect } from 'react';
import { ScreenRoute } from './types';
import { Sidebar } from './components/common/Sidebar';
import { TopBar } from './components/common/TopBar';
import { BottomNav } from './components/common/BottomNav';

// Screen imports
import {
  SplashScreen,
  OnboardingScreen,
  LoginScreen,
  SignupScreen,
  ForgotPasswordScreen,
  OtpVerificationScreen,
} from './screens/AuthScreens';
import { DashboardScreen } from './screens/DashboardScreen';
import {
  PoliciesScreen,
  PolicyDetailsScreen,
  BuyInsuranceScreen,
} from './screens/PoliciesScreen';
import { ClaimsScreen, ClaimDetailsScreen } from './screens/ClaimsScreen';
import { WalletScreen } from './screens/WalletScreen';
import { PaymentsScreen } from './screens/PaymentsScreen';
import {
  RewardsScreen,
  NotificationsScreen,
} from './screens/RewardsNotificationsScreen';
import { AiAssistantScreen } from './screens/AiAssistantScreen';
import { AnalyticsScreen, ReportsScreen } from './screens/AnalyticsReportsScreen';
import {
  HospitalsScreen,
  DoctorsScreen,
  AppointmentsScreen,
} from './screens/HospitalsDoctorsScreen';
import { ProfileScreen, SettingsScreen } from './screens/ProfileSettingsScreen';
import {
  HelpCenterScreen,
  FaqScreen,
  ContactUsScreen,
  PrivacyPolicyScreen,
  TermsScreen,
  AboutScreen,
} from './screens/InfoScreens';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<ScreenRoute>('dashboard');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>('POL-001');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Sync dark class on html tag
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleNavigate = (route: ScreenRoute) => {
    setCurrentRoute(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isAuthPage = [
    'splash',
    'onboarding',
    'login',
    'signup',
    'forgot_password',
    'otp',
  ].includes(currentRoute);

  const renderScreen = () => {
    switch (currentRoute) {
      case 'splash':
        return <SplashScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'onboarding':
        return <OnboardingScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'login':
        return <LoginScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'signup':
        return <SignupScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'forgot_password':
        return <ForgotPasswordScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'otp':
        return <OtpVerificationScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'dashboard':
        return (
          <DashboardScreen
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
            onSelectPolicy={setSelectedPolicyId}
          />
        );
      case 'policies':
        return (
          <PoliciesScreen
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
            onSelectPolicy={setSelectedPolicyId}
          />
        );
      case 'policy_details':
        return (
          <PolicyDetailsScreen
            policyId={selectedPolicyId}
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
          />
        );
      case 'buy_insurance':
        return <BuyInsuranceScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'claims':
        return <ClaimsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'claim_details':
        return <ClaimDetailsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'wallet':
        return <WalletScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'payments':
        return <PaymentsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'rewards':
        return <RewardsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'notifications':
        return <NotificationsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'ai_assistant':
        return <AiAssistantScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'analytics':
        return <AnalyticsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'reports':
        return <ReportsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'hospitals':
        return <HospitalsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'doctors':
        return <DoctorsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'appointments':
        return <AppointmentsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'profile':
        return <ProfileScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'settings':
        return (
          <SettingsScreen
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          />
        );
      case 'help_center':
        return <HelpCenterScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'faq':
        return <FaqScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'contact_us':
        return <ContactUsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'privacy_policy':
        return <PrivacyPolicyScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'terms':
        return <TermsScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'about':
        return <AboutScreen onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      default:
        return (
          <DashboardScreen
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
            onSelectPolicy={setSelectedPolicyId}
          />
        );
    }
  };

  if (isAuthPage) {
    return (
      <div className={isDarkMode ? 'dark bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}>
        {renderScreen()}
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors ${isDarkMode ? 'dark bg-slate-900 text-slate-100' : 'bg-slate-50/70 text-slate-800'}`}>
      <div className="flex-1 flex w-full">
        {/* Desktop Sidebar */}
        <Sidebar
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
          isDarkMode={isDarkMode}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />

          <main className="flex-1 overflow-x-hidden">
            {renderScreen()}
          </main>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-start md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 h-full bg-white dark:bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar
              currentRoute={currentRoute}
              onNavigate={handleNavigate}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
      )}

      {/* Bottom Navigation for Mobile */}
      <BottomNav
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}
