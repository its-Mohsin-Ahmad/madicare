import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MailCheck, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Logo } from '../../components/common/Logo';
import { Input } from '../../components/forms';
import { useApp } from '../../context/AppContext';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-[#F4F8FC]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Logo size="lg" />
          <h1 className="mt-4 text-2xl font-bold text-[#07182D]">Forgot Password</h1>
        </div>
        <Card>
          {sent ? (
            <div className="text-center space-y-4 py-4">
              <CheckCircle2 className="w-12 h-12 text-[#16A36A] mx-auto" />
              <p className="text-sm text-[#14213D] font-medium">
                Reset instructions sent to <strong>{email}</strong> (Frontend Demo).
              </p>
              <Link to="/reset-password">
                <Button fullWidth>Continue to Reset Password</Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" fullWidth>
                Send Reset Link
              </Button>
            </form>
          )}
          <div className="mt-4 text-center">
            <Link to="/login" className="inline-flex items-center gap-1 text-xs font-semibold text-[#0756A6]">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export const ResetPasswordPage: React.FC = () => {
  const [pass, setPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const navigate = useNavigate();
  const { showToast } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass !== confirm) {
      showToast('Passwords do not match', 'error');
      return;
    }
    showToast('Password updated (Frontend Demo)', 'success');
    navigate('/login');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-[#F4F8FC]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Logo size="lg" />
          <h1 className="mt-4 text-2xl font-bold text-[#07182D]">Reset Password</h1>
        </div>
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="New Password" type="password" value={pass} onChange={(e) => setPass(e.target.value)} required />
            <Input label="Confirm New Password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            <Button type="submit" fullWidth>
              Update Password
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export const VerifyEmailPage: React.FC = () => {
  const { showToast } = useApp();
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-[#F4F8FC]">
      <div className="w-full max-w-md space-y-6 text-center">
        <Logo size="lg" />
        <Card className="space-y-4 py-8">
          <div className="w-16 h-16 rounded-2xl bg-[#DDF2FF] text-[#0756A6] flex items-center justify-center mx-auto">
            <MailCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-[#07182D]">Verify Your Email</h1>
          <p className="text-sm text-[#52657A]">
            We’ve sent a verification link to your email address. Please check your inbox to activate your account (Frontend Demo).
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <Button onClick={() => showToast('Verification email resent (Demo)', 'info')}>
              Resend Verification Email
            </Button>
            <Link to="/login">
              <Button fullWidth>Go to Login</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
