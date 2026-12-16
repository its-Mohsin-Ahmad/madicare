import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, CheckCircle2, Users, MessageSquare, Pill, CalendarCheck } from 'lucide-react';
import { StatCard, Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';
import { PATIENTS } from '../../data/patients';
import { PRESCRIPTIONS } from '../../data/appointments';

export const DoctorOverview: React.FC = () => {
  const { appointments } = useApp();
  const pending = appointments.filter((a) => a.status === 'Pending');
  const confirmed = appointments.filter((a) => a.status === 'Confirmed');
  const completed = appointments.filter((a) => a.status === 'Completed');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07182D]">Welcome, Dr. Sarah Mitchell</h1>
          <p className="text-sm text-[#52657A]">Cardiology Department • Today’s Clinical Summary</p>
        </div>
        <div className="flex gap-2">
          <Link to="/doctor/prescriptions">
            <Button size="sm" leftIcon={<Pill className="w-4 h-4" />}>New Prescription</Button>
          </Link>
          <Link to="/doctor/calendar">
            <Button size="sm" leftIcon={<Calendar className="w-4 h-4" />}>View Calendar</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Today's Appointments" value={confirmed.length} icon={<CalendarCheck className="w-6 h-6" />} accentColor="blue" />
        <StatCard title="Pending Requests" value={pending.length} icon={<Clock className="w-6 h-6" />} accentColor="orange" />
        <StatCard title="Completed" value={completed.length} icon={<CheckCircle2 className="w-6 h-6" />} accentColor="green" />
        <StatCard title="Total Patients" value={PATIENTS.length} icon={<Users className="w-6 h-6" />} accentColor="navy" />
        <StatCard title="Unread Messages" value={2} icon={<MessageSquare className="w-6 h-6" />} accentColor="orange" />
        <StatCard title="Prescriptions Created" value={PRESCRIPTIONS.length} icon={<Pill className="w-6 h-6" />} accentColor="blue" />
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#07182D]">Today’s Schedule</h2>
          <Link to="/doctor/appointments"><Button size="sm">Manage All</Button></Link>
        </div>
        <div className="space-y-3">
          {appointments.slice(0, 4).map((a) => (
            <div key={a.id} className="p-3.5 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-sm text-[#07182D]">{a.patientName} ({a.type})</p>
                <p className="text-xs text-[#52657A]">{a.date} at {a.time} • {a.symptoms}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
