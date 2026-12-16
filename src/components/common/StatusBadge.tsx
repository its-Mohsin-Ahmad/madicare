import React from 'react';

type BadgeVariant =
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'disabled'
  | 'navy';

interface StatusBadgeProps {
  status: string;
  variant?: BadgeVariant;
}

const autoVariant = (status: string): BadgeVariant => {
  const s = status.toLowerCase();
  if (['confirmed', 'completed', 'active', 'approved', 'published', 'verified', 'normal', 'available', 'paid'].includes(s)) {
    return 'success';
  }
  if (['pending', 'in progress', 'processing', 'scheduled', 'draft', 'under review', 'low'].includes(s)) {
    return 'warning';
  }
  if (['cancelled', 'rejected', 'critical', 'high', 'abnormal', 'suspended', 'failed', 'no-show'].includes(s)) {
    return 'error';
  }
  if (['online', 'in-person', 'video', 'new', 'unread'].includes(s)) {
    return 'info';
  }
  return 'disabled';
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, variant }) => {
  const v = variant || autoVariant(status);
  const styles: Record<BadgeVariant, string> = {
    success: 'bg-[#16A36A]/12 text-[#16A36A] border-[#16A36A]/25',
    warning: 'bg-[#F4B740]/15 text-[#9A6B00] border-[#F4B740]/35',
    error: 'bg-[#DC3545]/12 text-[#DC3545] border-[#DC3545]/25',
    info: 'bg-[#168BEB]/12 text-[#0756A6] border-[#168BEB]/25',
    disabled: 'bg-[#9AA9B8]/15 text-[#52657A] border-[#9AA9B8]/30',
    navy: 'bg-[#07182D]/10 text-[#07182D] border-[#07182D]/20',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${styles[v]}`}
    >
      {status}
    </span>
  );
};
