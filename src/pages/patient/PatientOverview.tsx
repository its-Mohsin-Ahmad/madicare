import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, CalendarCheck, CheckCircle2, Clock, FileText,
  Pill, FlaskConical, MessageSquare, ArrowRight, ScanLine,
} from 'lucide-react';
import { StatCard, Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';
import { MEDICAL_RECORDS, LAB_REPORTS, PRESCRIPTIONS } from '../../data/appointments';

export const PatientOverview: React.FC = () => {
  const { appointments, notifications } = useApp();
  const myApts = appointments.filter((a) => a.patientId === 'PAT-2041');
  const upcoming = myApts.filter((a) => a.status === 'Confirmed' || a.status === 'Pending');
  const completed = myApts.filter((a) => a.status === 'Completed');
  const pending = myApts.filter((a) => a.status === 'Pending');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07182D]">Welcome back, Alex Morgan</h1>
          <p className="text-sm text-[#52657A]">Here is your health summary and upcoming schedule.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/patient/book-appointment">
            <Button size="sm" leftIcon={<CalendarCheck className="w-4 h-4" />}>
              Book Appointment
            </Button>
          </Link>
          <Link to="/patient/medicine-scanner">
            <Button size="sm" leftIcon={<ScanLine className="w-4 h-4" />}>
              Medicine Scanner
            </Button>
          </Link>
        </div>
      </div>

      {/* 8 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Appointments" value={myApts.length} icon={<Calendar className="w-6 h-6" />} accentColor="navy" />
        <StatCard title="Upcoming Appointments" value={upcoming.length} icon={<CalendarCheck className="w-6 h-6" />} accentColor="blue" />
        <StatCard title="Completed Appointments" value={completed.length} icon={<CheckCircle2 className="w-6 h-6" />} accentColor="green" />
        <StatCard title="Pending Appointments" value={pending.length} icon={<Clock className="w-6 h-6" />} accentColor="orange" />
        <StatCard title="Medical Records" value={MEDICAL_RECORDS.length} icon={<FileText className="w-6 h-6" />} accentColor="blue" />
        <StatCard title="Prescriptions" value={PRESCRIPTIONS.length} icon={<Pill className="w-6 h-6" />} accentColor="green" />
        <StatCard title="Lab Reports" value={LAB_REPORTS.length} icon={<FlaskConical className="w-6 h-6" />} accentColor="navy" />
        <StatCard title="Unread Messages" value={1} icon={<MessageSquare className="w-6 h-6" />} accentColor="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#07182D]">Upcoming Appointments</h2>
            <Link to="/patient/appointments">
              <Button size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>View All</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {upcoming.map((apt) => (
              <div key={apt.id} className="p-3.5 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] flex items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-sm text-[#07182D]">{apt.doctorName}</p>
                  <p className="text-xs text-[#52657A]">{apt.department} • {apt.date} at {apt.time}</p>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Notifications */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#07182D]">Recent Notifications</h2>
            <Link to="/patient/notifications">
              <Button size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>View All</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {notifications.slice(0, 3).map((n) => (
              <div key={n.id} className="p-3.5 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-sm text-[#07182D]">{n.title}</p>
                  <span className="text-[11px] text-[#52657A]">{n.time}</span>
                </div>
                <p className="text-xs text-[#52657A] mt-1">{n.message}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
