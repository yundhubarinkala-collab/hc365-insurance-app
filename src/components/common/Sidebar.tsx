import React from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  FileSpreadsheet,
  Wallet,
  CreditCard,
  BarChart3,
  FileText,
  Building2,
  Stethoscope,
  Gift,
  Bell,
  Settings,
  LogOut,
  Sparkles,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import { ScreenRoute } from '../../types';

interface SidebarProps {
  currentRoute: ScreenRoute;
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRoute,
  onNavigate,
  isDarkMode,
  collapsed = false,
}) => {
  const menuItems = [
    { route: 'dashboard' as ScreenRoute, label: 'Dashboard', icon: LayoutDashboard },
    { route: 'policies' as ScreenRoute, label: 'Policies', icon: ShieldCheck, badge: '4' },
    { route: 'claims' as ScreenRoute, label: 'Claims', icon: FileSpreadsheet, badge: '1 Active' },
    { route: 'wallet' as ScreenRoute, label: 'Wallet', icon: Wallet, highlight: true },
    { route: 'payments' as ScreenRoute, label: 'Payments', icon: CreditCard },
    { route: 'analytics' as ScreenRoute, label: 'Analytics', icon: BarChart3 },
    { route: 'reports' as ScreenRoute, label: 'Reports', icon: FileText },
    { route: 'hospitals' as ScreenRoute, label: 'Hospitals', icon: Building2 },
    { route: 'doctors' as ScreenRoute, label: 'Doctors', icon: Stethoscope },
    { route: 'rewards' as ScreenRoute, label: 'Rewards', icon: Gift, badge: '650 pts' },
    { route: 'notifications' as ScreenRoute, label: 'Notifications', icon: Bell, badge: '2' },
    { route: 'settings' as ScreenRoute, label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`hidden md:flex flex-col border-r transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-20' : 'w-64'
      } ${
        isDarkMode
          ? 'bg-slate-900 border-slate-800 text-slate-100'
          : 'bg-white border-slate-100 text-slate-800 shadow-sm'
      }`}
    >
      {/* Brand Header */}
      <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
        <div
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-[#2563EB] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            H
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#2563EB]">
                HC365<span className="text-slate-400">.ai</span>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentRoute === item.route;

          return (
            <button
              key={item.route}
              onClick={() => onNavigate(item.route)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm transition-all group ${
                isActive
                  ? 'bg-[#2563EB] text-white font-bold shadow-md shadow-blue-500/20'
                  : item.highlight
                  ? isDarkMode
                    ? 'hover:bg-emerald-950/40 text-emerald-400 font-semibold'
                    : 'hover:bg-emerald-50 text-emerald-600 font-semibold'
                  : isDarkMode
                  ? 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium'
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                  isActive
                    ? 'text-white'
                    : item.highlight
                    ? 'text-emerald-500'
                    : 'text-slate-400 group-hover:text-blue-600'
                }`}
              />

              {!collapsed && (
                <span className="flex-1 text-left truncate">{item.label}</span>
              )}

              {!collapsed && item.badge && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : item.highlight
                      ? 'bg-emerald-500 text-white'
                      : isDarkMode
                      ? 'bg-slate-800 text-slate-300'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* AI Assistant Callout Box */}
      {!collapsed && (
        <div className="p-4">
          <div className="bg-slate-900 rounded-3xl p-4 text-white shadow-lg">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">
              AI ASSISTANT
            </p>
            <p className="text-xs font-medium mb-3 text-slate-200">
              Need help with your health claims?
            </p>
            <button
              onClick={() => onNavigate('ai_assistant')}
              className="w-full py-2 bg-[#2563EB] hover:bg-blue-700 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-colors"
            >
              Ask Now
            </button>
          </div>
        </div>
      )}

      {/* Footer / User Profile */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800/80">
        <button
          onClick={() => onNavigate('login')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[16px] text-sm font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors`}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};
