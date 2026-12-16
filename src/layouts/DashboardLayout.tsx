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
import { ParticleWaveBackground } from '../components/common/ParticleWaveBackground';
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
    <div className="min-h-screen flex relative">
      <ParticleWaveBackground />
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#07182D]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar (Fixed on desktop with internal scrolling) */}
      <aside
        className={`fixed top-0 left-0 h-screen z-50 w-64 bg-[#07182D] text-white flex flex-col shrink-0 transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
          <Link to="/">
            <Logo dark size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-3 border-b border-white/10">
          <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FF791F]/20 text-[#FF791F]">
            {roleLabel} Portal (Demo)
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#0756A6] text-white shadow-sm'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className={active ? 'text-[#FF791F]' : 'text-white/70'}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Button
            fullWidth
            size="sm"
            leftIcon={<LogOut className="w-4 h-4" />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10 lg:pl-64">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#DCE6F0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              className="lg:hidden !p-2"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </Button>

            {/* Breadcrumbs */}
            <div className="hidden sm:flex items-center gap-1.5 text-sm">
              <span className="text-[#52657A] font-medium">{roleLabel}</span>
              <ChevronRight className="w-4 h-4 text-[#9AA9B8]" />
              <span className="font-bold text-[#07182D] capitalize">{currentTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search field */}
            <div className="hidden md:flex relative w-64">
              <Search className="w-4 h-4 text-[#52657A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Quick search..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-[#DCE6F0] bg-[#F4F8FC] text-sm text-[#14213D] focus:outline-none focus:border-[#0756A6]"
              />
            </div>

            {/* Notification Bell */}
            <Link
              to={notificationsPath}
              className="relative p-2 rounded-xl bg-[#EAF2F9] text-[#07182D] hover:bg-[#DDF2FF] transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FF791F] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border border-[#DCE6F0] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
              >
                <img
                  src={userAvatar}
                  alt={userName}
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-[#07182D] leading-tight">{userName}</p>
                  <p className="text-[11px] text-[#52657A] leading-tight">{roleLabel}</p>
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-[#DCE6F0] py-2 z-50">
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

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto dark-wave-canvas">
          <MaskReveal key={location.pathname}>
            <Outlet />
          </MaskReveal>
        </main>
      </div>
    </div>
  );
};
