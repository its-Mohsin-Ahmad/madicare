import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Logo } from '../../components/common/Logo';
import { Input, Select } from '../../components/forms';
import { useApp } from '../../context/AppContext';

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().email('Valid email required'),
    phone: z.string().min(7, 'Phone number required'),
    dob: z.string().min(1, 'Date of birth required'),
    gender: z.string(),
    address: z.string().min(5, 'Address required'),
    password: z.string().min(6, 'Minimum 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterForm = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onSubmit = () => {
    showToast('Registration submitted (Frontend Demo)', 'success');
    navigate('/verify-email');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-[#F4F8FC]">
      <div className="w-full max-w-xl space-y-6">
        <div className="text-center">
          <Link to="/">
            <Logo size="lg" />
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-[#07182D]">Create Patient Account</h1>
          <p className="text-sm text-[#52657A] mt-1">Frontend demonstration registration</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Full Name" placeholder="Alex Morgan" error={errors.fullName?.message} {...register('fullName')} />
              <Input label="Email" type="email" placeholder="alex@example.com" error={errors.email?.message} {...register('email')} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input label="Phone" placeholder="+1 555-0100" error={errors.phone?.message} {...register('phone')} />
              <Input label="Date of Birth" type="date" error={errors.dob?.message} {...register('dob')} />
              <Select
                label="Gender"
                options={[
                  { value: 'Male', label: 'Male' },
                  { value: 'Female', label: 'Female' },
                  { value: 'Other', label: 'Other' },
                ]}
                {...register('gender')}
              />
            </div>
            <Input label="Address" placeholder="742 Evergreen Terrace, Boston, MA" error={errors.address?.message} {...register('address')} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Password" type="password" error={errors.password?.message} {...register('password')} />
              <Input label="Confirm Password" type="password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
            </div>
            <Button type="submit" fullWidth size="lg">
              Create Account
            </Button>
          </form>
          <p className="mt-4 text-center text-xs text-[#52657A]">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#0756A6] hover:underline">
              Login
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
};
