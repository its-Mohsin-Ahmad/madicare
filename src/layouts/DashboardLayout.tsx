import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Bell,
  ChevronRight,
  LogOut,
  User,
  Search,
} from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { Button } from '../components/common/Button';
import { MaskReveal } from '../components/common/Animations';
import { useApp } from '../context/AppContext';

export interface SidebarItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

interface DashboardLayoutProps {
  roleLabel: string;
  userName: string;
  userAvatar: string;
  navItems: SidebarItem[];
  notificationsPath: string;
  profilePath: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  roleLabel,
  userName,
  userAvatar,
  navItems,
  notificationsPath,
  profilePath,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { notifications, showToast } = useApp();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentTitle =
    navItems.find((i) => i.to === location.pathname)?.label ||
    pathParts[pathParts.length - 1]?.replace(/-/g, ' ') ||
    'Overview';

  const handleLogout = () => {
    showToast('Logged out of demo session', 'info');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FC]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-[#F4F8FC]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4 border-b border-[#DCE6F0]/60">
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            className="lg:hidden !p-2 rounded-full"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </Button>

          <Link to="/" className="shrink-0">
            <Logo size="sm" />
          </Link>

          {/* Breadcrumbs */}
          <div className="hidden md:flex items-center gap-1.5 text-xs ml-4 px-3 py-1.5 rounded-full bg-white border border-[#DCE6F0]">
            <span className="text-[#52657A] font-medium">{roleLabel}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#9AA9B8]" />
            <span className="font-bold text-[#07182D] capitalize">{currentTitle}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Search field */}
          <div className="hidden md:flex relative w-60">
            <Search className="w-4 h-4 text-[#52657A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder="Search..."
              className="w-full pl-9 pr-4 py-2 rounded-full border border-[#DCE6F0] bg-white text-xs text-[#14213D] focus:outline-none focus:border-[#0756A6]"
            />
          </div>

          {/* Notification Bell */}
          <Link
            to={notificationsPath}
            className="relative w-10 h-10 rounded-full bg-white border border-[#DCE6F0] text-[#07182D] hover:bg-[#EAF2F9] flex items-center justify-center transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#FF791F] text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </Link>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2.5 p-1 pr-3 rounded-full bg-white border border-[#DCE6F0] hover:bg-[#EAF2F9] transition-colors cursor-pointer"
            >
              <img
                src={userAvatar}
                alt={userName}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-[#07182D] leading-tight">{userName}</p>
                <p className="text-[10px] text-[#52657A] leading-tight">{roleLabel}</p>
              </div>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-[#DCE6F0] py-2 z-50">
                <Link
                  to={profilePath}
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-[#14213D] hover:bg-[#F4F8FC]"
                >
                  <User className="w-4 h-4 text-[#0756A6]" /> My Profile
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#DC3545] hover:bg-[#F4F8FC] cursor-pointer"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 flex px-3 sm:px-6 py-4 gap-5 max-w-[1440px] w-full mx-auto">
        {/* Desktop Floating Dark Pill Icon-Rail Sidebar */}
        <aside className="hidden lg:flex flex-col items-center justify-between w-16 py-4 bg-[#07182D] text-white rounded-[32px] shadow-xl shrink-0 sticky top-20 h-[calc(100vh-6.5rem)]">
          <nav className="flex flex-col items-center gap-2 overflow-y-auto no-scrollbar w-full px-2">
            {navItems.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={item.label}
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-all shrink-0 ${
                    active
                      ? 'bg-[#FF791F] text-white shadow-md scale-105'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.icon}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#FF791F] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 mt-2"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#07182D]/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <aside
              className="w-64 h-full bg-[#07182D] text-white flex flex-col p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <Logo dark size="sm" />
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-4 space-y-1">
                {navItems.map((item) => {
                  const active = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                        active ? 'bg-[#FF791F] text-white' : 'text-white/75 hover:bg-white/10'
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
              <Button fullWidth size="sm" leftIcon={<LogOut className="w-4 h-4" />} onClick={handleLogout}>
                Logout
              </Button>
            </aside>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          <MaskReveal key={location.pathname}>
            <Outlet />
          </MaskReveal>
        </main>
      </div>
    </div>
  );
};
