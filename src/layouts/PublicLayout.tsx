import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, HeartPulse } from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { Button } from '../components/common/Button';
import { ParticleWaveBackground } from '../components/common/ParticleWaveBackground';

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Technology', to: '/technology' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Blog', to: '/blog' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const PublicLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FC] relative">
      {location.pathname !== '/' && <ParticleWaveBackground />}
      {/* Top Navbar (Fixed) */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#07182D]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="shrink-0">
            <Logo dark />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-colors ${
                    active ? 'text-[#FF791F]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/faq" className="text-sm font-medium text-white/75 hover:text-white mr-1">
              FAQ
            </Link>
            <Link to="/login">
              <Button size="sm" className="rounded-full px-5">
                Login
              </Button>
            </Link>
          </div>

          <div className="lg:hidden">
            <Button
              size="sm"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="!p-2"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0B2340] border-t border-white/10 px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-white/85 hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/faq"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-white/85 hover:bg-white/10"
            >
              FAQ
            </Link>
            <div className="pt-2">
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                <Button fullWidth>Login / Demo Dashboards</Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className={`flex-1 relative z-10 pt-16 ${location.pathname !== '/' ? 'dark-wave-canvas' : ''}`}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-[#07182D] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Logo dark size="lg" />
            <p className="mt-4 text-sm text-white/70 leading-relaxed">
              MediCare HMS delivers modern hospital operations, digital medical records, AI-assisted medicine scanning demos, and seamless patient-doctor care.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF791F] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li><Link to="/facilities" className="hover:text-white">Facilities</Link></li>
              <li><Link to="/technology" className="hover:text-white">Technology</Link></li>
              <li><Link to="/doctors" className="hover:text-white">Doctors Directory</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF791F] mb-4">
              Patient & Portals
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/login" className="hover:text-white">Patient Portal</Link></li>
              <li><Link to="/login" className="hover:text-white">Doctor Portal</Link></li>
              <li><Link to="/login" className="hover:text-white">Admin Portal</Link></li>
              <li><Link to="/blog" className="hover:text-white">Health Blog</Link></li>
              <li><Link to="/faq" className="hover:text-white">FAQ & Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF791F] mb-4">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF791F] shrink-0 mt-0.5" />
                <span>450 Healthcare Blvd, Medical District, Boston, MA 02115</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF791F] shrink-0" />
                <span>+1 (800) 555-CARE</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF791F] shrink-0" />
                <span>care@medicarehms.demo</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-white/55 flex flex-col sm:flex-row items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1">
            <HeartPulse className="w-3.5 h-3.5 text-[#FF791F]" /> © 2026 MediCare HMS. Frontend Demonstration Only.
          </span>
        </div>
      </footer>
    </div>
  );
};
