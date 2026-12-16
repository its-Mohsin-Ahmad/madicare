import React, { useState } from 'react';
import { Eye, XCircle, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { type Appointment } from '../../data/appointments';
import { DataTable, type Column } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { SearchBar } from '../../components/common/Misc';
import { Select } from '../../components/forms';
import { Modal, ConfirmDialog } from '../../components/common/Modal';

export const PatientAppointments: React.FC = () => {
  const { appointments, updateAppointmentStatus, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [cancelId, setCancelId] = useState<string | null>(null);

  const filtered = appointments.filter((a) => {
    const matchSearch =
      a.doctorName.toLowerCase().includes(search.toLowerCase()) ||
      a.department.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: Column<Appointment>[] = [
    { key: 'id', header: 'ID', sortable: true },
    { key: 'doctorName', header: 'Doctor', sortable: true },
    { key: 'department', header: 'Department', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'time', header: 'Time' },
    { key: 'type', header: 'Type' },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex items-center gap-1.5">
          <Button size="sm" onClick={() => setSelected(item)} leftIcon={<Eye className="w-3.5 h-3.5" />}>
            Details
          </Button>
          {(item.status === 'Pending' || item.status === 'Confirmed') && (
            <>
              <Button
                size="sm"
                onClick={() => showToast(`Reschedule request sent for ${item.id} (Demo)`, 'info')}
                leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
              >
                Reschedule
              </Button>
              <Button
                size="sm"
                onClick={() => setCancelId(item.id)}
                leftIcon={<XCircle className="w-3.5 h-3.5" />}
              >
                Cancel
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">My Appointments</h1>

      <div className="flex flex-col sm:flex-row gap-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search doctor, department, or ID..." className="flex-1" />
        <div className="w-full sm:w-52">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'All', label: 'All Statuses' },
              { value: 'Pending', label: 'Pending' },
              { value: 'Confirmed', label: 'Confirmed' },
              { value: 'Completed', label: 'Completed' },
              { value: 'Cancelled', label: 'Cancelled' },
              { value: 'Rejected', label: 'Rejected' },
              { value: 'No-show', label: 'No-show' },
            ]}
          />
        </div>
      </div>

      <DataTable data={filtered} columns={columns} />

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Appointment ${selected?.id}`}>
        {selected && (
          <div className="space-y-2 text-sm text-[#14213D]">
            <p><strong>Doctor:</strong> {selected.doctorName}</p>
            <p><strong>Department:</strong> {selected.department}</p>
            <p><strong>Date &amp; Time:</strong> {selected.date} at {selected.time}</p>
            <p><strong>Type:</strong> {selected.type}</p>
            <p><strong>Status:</strong> <StatusBadge status={selected.status} /></p>
            <p><strong>Symptoms:</strong> {selected.symptoms}</p>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!cancelId}
        onClose={() => setCancelId(null)}
        onConfirm={() => cancelId && updateAppointmentStatus(cancelId, 'Cancelled')}
        title="Cancel Appointment"
        message="Are you sure you want to cancel this appointment?"
        confirmLabel="Yes, Cancel"
      />
    </div>
  );
};
