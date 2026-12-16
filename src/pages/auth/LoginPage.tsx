import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Stethoscope, Shield } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Logo } from '../../components/common/Logo';
import { Input, Checkbox } from '../../components/forms';
import { useApp, type UserRole } from '../../context/AppContext';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('alex.morgan@example.com');
  const [password, setPassword] = useState('password123');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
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
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-[#F4F8FC]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link to="/">
            <Logo size="lg" />
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-[#07182D]">Welcome Back</h1>
          <p className="text-sm text-[#52657A] mt-1">Sign in to access your MediCare HMS portal</p>
        </div>

        <Card>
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

            <Button type="submit" fullWidth size="lg">
              Login
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-[#52657A]">
            Don’t have an account?{' '}
            <Link to="/register" className="font-bold text-[#0756A6] hover:underline">
              Register here
            </Link>
          </p>
        </Card>

        {/* Demo Role Selection */}
        <Card className="bg-[#EAF2F9]/70 border-[#0756A6]/20">
          <div className="text-center mb-3">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#07182D] text-[#FF791F]">
              Frontend Preview Feature
            </span>
            <p className="text-xs font-semibold text-[#07182D] mt-1.5">
              Quick Demo Role Selection (No Backend Auth)
            </p>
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
        </Card>
      </div>
    </div>
  );
};
