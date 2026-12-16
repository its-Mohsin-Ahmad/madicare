import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye, EyeOff, Mail, Lock, User, Stethoscope, Shield,
  CalendarCheck, Activity, CheckCircle2,
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Logo } from '../../components/common/Logo';
import { HexGridBackground } from '../../components/common/HexGridBackground';
import { Input, Checkbox } from '../../components/forms';
import { useApp, type UserRole } from '../../context/AppContext';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('alex.morgan@example.com');
  const [password, setPassword] = useState('password123');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });
  const { setRole, showToast } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Signed in to Patient Demo Dashboard', 'success');
    setRole('patient');
    navigate('/patient');
  };

  const handleDemoRole = (selectedRole: UserRole) => {
    setRole(selectedRole);
    showToast(`Switched to ${selectedRole.toUpperCase()} Dashboard (Frontend Preview)`, 'info');
    navigate(`/${selectedRole}`);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-10 px-4 sm:px-6 bg-[#F4F8FC]">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Clean Rounded-3xl Login Card */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-7 sm:p-10 border border-[#DCE6F0] shadow-[0_12px_40px_rgba(7,24,45,0.06)] flex flex-col justify-between space-y-6">
          <div>
            <Link to="/">
              <Logo size="lg" />
            </Link>
            <h1 className="mt-6 text-2xl sm:text-3xl font-bold text-[#07182D]">
              Welcome Back
            </h1>
            <p className="text-sm text-[#52657A] mt-1">
              Sign in to access your MediCare HMS portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="w-4 h-4" />}
              required
            />
            <Input
              label="Password"
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock className="w-4 h-4" />}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="text-[#52657A] hover:text-[#07182D] cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              required
            />

            <div className="flex items-center justify-between">
              <Checkbox
                label="Remember me"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <Link to="/forgot-password" className="text-xs font-semibold text-[#0756A6] hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" fullWidth size="lg" className="rounded-2xl">
              Login
            </Button>
          </form>

          {/* Demo Role Selection */}
          <div className="p-4 rounded-2xl bg-[#F4F8FC] border border-[#DCE6F0] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#07182D]">Quick Demo Role Preview</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#07182D] text-[#FF791F]">
                Frontend Demo
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Button size="sm" leftIcon={<User className="w-3.5 h-3.5" />} onClick={() => handleDemoRole('patient')}>
                Patient
              </Button>
              <Button size="sm" leftIcon={<Stethoscope className="w-3.5 h-3.5" />} onClick={() => handleDemoRole('doctor')}>
                Doctor
              </Button>
              <Button size="sm" leftIcon={<Shield className="w-3.5 h-3.5" />} onClick={() => handleDemoRole('admin')}>
                Admin
              </Button>
            </div>
          </div>

          <p className="text-center text-xs text-[#52657A]">
            Don’t have an account?{' '}
            <Link to="/register" className="font-bold text-[#0756A6] hover:underline">
              Register here
            </Link>
          </p>
        </div>

        {/* Right: Bento Showcase Panel with Interactive Hex Grid */}
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
          }}
          onMouseLeave={() => setMousePos((p) => ({ ...p, active: false }))}
          className="relative overflow-hidden lg:col-span-6 bg-gradient-to-br from-[#07182D] via-[#0B2340] to-[#0756A6] rounded-3xl p-7 sm:p-10 text-white flex flex-col justify-between shadow-xl"
        >
          <HexGridBackground mousePos={mousePos} />
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF791F]/20 text-[#FF791F]">
              Smart Hospital Portal
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-bold leading-snug">
              All Your Clinical Workflows in One Place
            </h2>
            <p className="mt-2 text-sm text-white/75">
              Manage appointments, digital prescriptions, lab reports, and AI-powered medicine &amp; OCR scanning.
            </p>
          </div>

          {/* Mini Bento Preview Cards */}
          <div className="grid grid-cols-2 gap-4 my-6">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
              <div className="w-9 h-9 rounded-xl bg-[#FF791F] text-white flex items-center justify-center mb-3">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <p className="text-xs text-white/70">Total Appointments</p>
              <p className="text-2xl font-extrabold mt-0.5">56+</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
              <div className="w-9 h-9 rounded-xl bg-[#168BEB] text-white flex items-center justify-center mb-3">
                <Activity className="w-5 h-5" />
              </div>
              <p className="text-xs text-white/70">OCR Accuracy</p>
              <p className="text-2xl font-extrabold mt-0.5">95.8%</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs text-white/85">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#16A36A]" /> Role-based Patient, Doctor &amp; Admin Portals
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#16A36A]" /> Real-time AI Medicine &amp; Document OCR Integration
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
