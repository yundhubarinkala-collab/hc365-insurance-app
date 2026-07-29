import React from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  FileSpreadsheet,
  Wallet,
  User,
} from 'lucide-react';
import { ScreenRoute } from '../../types';

interface BottomNavProps {
  currentRoute: ScreenRoute;
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentRoute,
  onNavigate,
  isDarkMode,
}) => {
  const navItems = [
    { route: 'dashboard' as ScreenRoute, label: 'Home', icon: LayoutDashboard },
    { route: 'policies' as ScreenRoute, label: 'Policies', icon: ShieldCheck },
    { route: 'claims' as ScreenRoute, label: 'Claims', icon: FileSpreadsheet },
    { route: 'wallet' as ScreenRoute, label: 'Wallet', icon: Wallet },
    { route: 'profile' as ScreenRoute, label: 'Profile', icon: User },
  ];

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl px-2 py-2 flex items-center justify-around transition-colors ${
        isDarkMode
          ? 'bg-slate-900/90 border-slate-800 text-slate-200'
          : 'bg-white/90 border-slate-200 text-slate-800 shadow-lg'
      }`}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentRoute === item.route;

        return (
          <button
            key={item.route}
            onClick={() => onNavigate(item.route)}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all ${
              isActive
                ? 'text-blue-600 dark:text-blue-400 font-bold'
                : 'text-slate-500 dark:text-slate-400 font-medium hover:text-slate-900'
            }`}
          >
            <div
              className={`p-1.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-blue-100 dark:bg-blue-900/40 scale-110'
                  : 'bg-transparent'
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] mt-0.5">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
