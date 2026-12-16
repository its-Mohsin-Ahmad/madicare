import React from 'react';
import {
  Users, Stethoscope, UserCog, Calendar, Clock, CheckCircle2, Building2, FileText,
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid,
} from 'recharts';
import { StatCard, Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';
import { DOCTORS } from '../../data/doctors';
import { PATIENTS } from '../../data/patients';

const APT_CHART_DATA = [
  { month: 'Jul', appointments: 120 },
  { month: 'Aug', appointments: 145 },
  { month: 'Sep', appointments: 162 },
  { month: 'Oct', appointments: 189 },
  { month: 'Nov', appointments: 210 },
  { month: 'Dec', appointments: 242 },
];

const REG_CHART_DATA = [
  { month: 'Jul', patients: 42 },
  { month: 'Aug', patients: 55 },
  { month: 'Sep', patients: 61 },
  { month: 'Oct', patients: 74 },
  { month: 'Nov', patients: 88 },
  { month: 'Dec', patients: 96 },
];

export const AdminOverview: React.FC = () => {
  const { appointments } = useApp();
  const pending = appointments.filter((a) => a.status === 'Pending');
  const completed = appointments.filter((a) => a.status === 'Completed');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07182D]">Admin Overview</h1>
        <p className="text-sm text-[#52657A]">Hospital-wide operations, analytics, and management (Demo)</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Patients" value={PATIENTS.length * 320} icon={<Users className="w-6 h-6" />} accentColor="blue" trend="+12% this month" />
        <StatCard title="Total Doctors" value={DOCTORS.length * 20} icon={<Stethoscope className="w-6 h-6" />} accentColor="navy" />
        <StatCard title="Total Staff" value={84} icon={<UserCog className="w-6 h-6" />} accentColor="green" />
        <StatCard title="Total Appointments" value={appointments.length} icon={<Calendar className="w-6 h-6" />} accentColor="orange" />
        <StatCard title="Pending Appointments" value={pending.length} icon={<Clock className="w-6 h-6" />} accentColor="orange" />
        <StatCard title="Completed Appointments" value={completed.length} icon={<CheckCircle2 className="w-6 h-6" />} accentColor="green" />
        <StatCard title="Departments" value={12} icon={<Building2 className="w-6 h-6" />} accentColor="blue" />
        <StatCard title="Medical Records" value={4820} icon={<FileText className="w-6 h-6" />} accentColor="navy" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-base font-bold text-[#07182D] mb-4">Monthly Appointments</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={APT_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#DCE6F0" />
                <XAxis dataKey="month" stroke="#52657A" fontSize={12} />
                <YAxis stroke="#52657A" fontSize={12} />
                <Tooltip />
                <Bar dataKey="appointments" fill="#0756A6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-bold text-[#07182D] mb-4">Patient Registrations</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REG_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#DCE6F0" />
                <XAxis dataKey="month" stroke="#52657A" fontSize={12} />
                <YAxis stroke="#52657A" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="patients" stroke="#FF791F" fill="#FF791F" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-base font-bold text-[#07182D] mb-3">Pending Doctor &amp; Appointment Approvals</h2>
        <div className="space-y-2.5">
          {pending.map((p) => (
            <div key={p.id} className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-[#07182D]">{p.patientName} → {p.doctorName}</p>
                <p className="text-xs text-[#52657A]">{p.department} • {p.date} {p.time}</p>
              </div>
              <StatusBadge status={p.status} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
