import React from 'react';
import { useApp } from '../../context/AppContext';
import { type Appointment } from '../../data/appointments';
import { DataTable, type Column } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';

export const DoctorAppointments: React.FC = () => {
  const { appointments, updateAppointmentStatus } = useApp();

  const columns: Column<Appointment>[] = [
    { key: 'patientName', header: 'Patient', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'time', header: 'Time' },
    { key: 'department', header: 'Department' },
    { key: 'type', header: 'Type' },
    { key: 'status', header: 'Status', render: (a) => <StatusBadge status={a.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (a) => (
        <div className="flex flex-wrap gap-1.5">
          {a.status === 'Pending' && (
            <>
              <Button size="sm" onClick={() => updateAppointmentStatus(a.id, 'Confirmed')}>Accept</Button>
              <Button size="sm" onClick={() => updateAppointmentStatus(a.id, 'Rejected')}>Reject</Button>
            </>
          )}
          {a.status === 'Confirmed' && (
            <>
              <Button size="sm" onClick={() => updateAppointmentStatus(a.id, 'Completed')}>Complete</Button>
              <Button size="sm" onClick={() => updateAppointmentStatus(a.id, 'No-show')}>No-show</Button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Doctor Appointments</h1>
      <DataTable data={appointments} columns={columns} />
    </div>
  );
};
