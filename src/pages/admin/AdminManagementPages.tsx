import React, { useState } from 'react';
import { Plus, Eye, Download } from 'lucide-react';
import { PATIENTS } from '../../data/patients';
import { DOCTORS } from '../../data/doctors';
import { LAB_REPORTS, MEDICAL_RECORDS, PRESCRIPTIONS } from '../../data/appointments';
import { useApp } from '../../context/AppContext';
import { DataTable, type Column } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Modal } from '../../components/common/Modal';
import { SearchBar } from '../../components/common/Misc';
import { Input, Select } from '../../components/forms';

export const AdminPatients: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = PATIENTS.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#07182D]">Patient Management</h1>
        <SearchBar value={search} onChange={setSearch} placeholder="Search patients..." className="w-full sm:w-72" />
      </div>
      <DataTable
        data={filtered}
        columns={[
          { key: 'id', header: 'ID', sortable: true },
          { key: 'name', header: 'Name', sortable: true },
          { key: 'age', header: 'Age' },
          { key: 'bloodGroup', header: 'Blood' },
          { key: 'lastVisit', header: 'Last Visit' },
          { key: 'status', header: 'Status', render: (p) => <StatusBadge status={p.status} /> },
        ]}
      />
    </div>
  );
};

export const AdminDoctors: React.FC = () => {
  const { showToast } = useApp();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Doctor Management</h1>
      <DataTable
        data={DOCTORS}
        columns={[
          { key: 'id', header: 'ID', sortable: true },
          { key: 'name', header: 'Doctor', sortable: true },
          { key: 'department', header: 'Department', sortable: true },
          { key: 'experienceYears', header: 'Exp (yrs)' },
          { key: 'availability', header: 'Status', render: (d) => <StatusBadge status={d.availability} /> },
          {
            key: 'actions',
            header: 'Actions',
            render: (d) => (
              <div className="flex gap-1.5">
                <Button size="sm" onClick={() => showToast(`${d.name} approved (Demo)`, 'success')}>Approve</Button>
                <Button size="sm" onClick={() => showToast(`${d.name} credentials viewed (Demo)`, 'info')}>Credentials</Button>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};

export const AdminStaff: React.FC = () => {
  const staff = [
    { id: 'STF-01', name: 'Rachel Green', role: 'Head Nurse', department: 'ICU', status: 'Active' },
    { id: 'STF-02', name: 'Tom Hardy', role: 'Lab Technician', department: 'Laboratory', status: 'Active' },
    { id: 'STF-03', name: 'Nina Simone', role: 'Pharmacist', department: 'Pharmacy', status: 'Active' },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Staff &amp; Users</h1>
      <DataTable
        data={staff}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Name' },
          { key: 'role', header: 'Role', render: (s) => <StatusBadge status={s.role} variant="info" /> },
          { key: 'department', header: 'Department' },
          { key: 'status', header: 'Status', render: (s) => <StatusBadge status={s.status} /> },
        ]}
      />
    </div>
  );
};

export const AdminAppointments: React.FC = () => {
  const { appointments, updateAppointmentStatus } = useApp();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Appointment Management</h1>
      <DataTable
        data={appointments}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'patientName', header: 'Patient' },
          { key: 'doctorName', header: 'Doctor' },
          { key: 'date', header: 'Date' },
          { key: 'status', header: 'Status', render: (a) => <StatusBadge status={a.status} /> },
          {
            key: 'actions',
            header: 'Manage',
            render: (a) => (
              <div className="flex gap-1.5">
                <Button size="sm" onClick={() => updateAppointmentStatus(a.id, 'Confirmed')}>Confirm</Button>
                <Button size="sm" onClick={() => updateAppointmentStatus(a.id, 'Cancelled')}>Cancel</Button>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};

export const AdminDepartments: React.FC = () => {
  const [depts, setDepts] = useState([
    { id: 'DEP-1', name: 'Cardiology', head: 'Dr. Sarah Mitchell', beds: 32, status: 'Active' },
    { id: 'DEP-2', name: 'Neurology', head: 'Dr. James Carter', beds: 24, status: 'Active' },
    { id: 'DEP-3', name: 'Pediatrics', head: 'Dr. Elena Rostova', beds: 40, status: 'Active' },
  ]);
  const [name, setName] = useState('');
  const { showToast } = useApp();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setDepts([...depts, { id: `DEP-${depts.length + 1}`, name, head: 'Assigned Soon', beds: 16, status: 'Active' }]);
    setName('');
    showToast('Department added (Demo)', 'success');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Department Management</h1>
      <form onSubmit={handleAdd} className="flex gap-3 max-w-md">
        <Input placeholder="New department name..." value={name} onChange={(e) => setName(e.target.value)} />
        <Button type="submit" leftIcon={<Plus className="w-4 h-4" />}>Add</Button>
      </form>
      <DataTable
        data={depts}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Department' },
          { key: 'head', header: 'Head' },
          { key: 'beds', header: 'Beds' },
          { key: 'status', header: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]}
      />
    </div>
  );
};

export const AdminFacilities: React.FC = () => {
  const facilities = [
    { id: 'FAC-1', name: 'Main Campus ICU', type: 'ICU', capacity: '32 Beds', status: 'Active' },
    { id: 'FAC-2', name: 'Modular OT Suite A', type: 'Operation Theatre', capacity: '4 Theatres', status: 'Active' },
    { id: 'FAC-3', name: 'Central Diagnostic Lab', type: 'Laboratory', capacity: 'High Throughput', status: 'Active' },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Facilities Management</h1>
      <DataTable
        data={facilities}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Facility' },
          { key: 'type', header: 'Type' },
          { key: 'capacity', header: 'Capacity' },
          { key: 'status', header: 'Status', render: (f) => <StatusBadge status={f.status} /> },
        ]}
      />
    </div>
  );
};

export const AdminRecords: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-[#07182D]">Medical Records Management</h1>
    <DataTable
      data={MEDICAL_RECORDS}
      columns={[
        { key: 'id', header: 'Record ID' },
        { key: 'patientName', header: 'Patient' },
        { key: 'doctorName', header: 'Doctor' },
        { key: 'visitDate', header: 'Date' },
        { key: 'diagnosis', header: 'Diagnosis' },
      ]}
    />
  </div>
);

export const AdminLab: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-[#07182D]">Laboratory Management</h1>
    <DataTable
      data={LAB_REPORTS}
      columns={[
        { key: 'id', header: 'Lab ID' },
        { key: 'patientName', header: 'Patient' },
        { key: 'testName', header: 'Test' },
        { key: 'result', header: 'Result' },
        { key: 'status', header: 'Status', render: (l) => <StatusBadge status={l.status} /> },
      ]}
    />
  </div>
);

export const AdminPrescriptions: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-[#07182D]">Prescriptions Management</h1>
    <DataTable
      data={PRESCRIPTIONS}
      columns={[
        { key: 'id', header: 'Rx ID' },
        { key: 'patientName', header: 'Patient' },
        { key: 'doctorName', header: 'Doctor' },
        { key: 'date', header: 'Date' },
        { key: 'status', header: 'Status', render: (p) => <StatusBadge status={p.status} /> },
      ]}
    />
  </div>
);

export const AdminMedicines: React.FC = () => {
  const { medicines, addMedicine } = useApp();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [generic, setGeneric] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addMedicine({
      name,
      brand: name,
      genericName: generic || 'Generic',
      activeIngredients: generic || 'Active Ingredient',
      strength: '500 mg',
      dosageForm: 'Tablet',
      manufacturer: 'MediCare Pharma',
      barcode: '8901112223334',
      confidence: 99.0,
      category: 'General',
    });
    setName('');
    setGeneric('');
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#07182D]">Medicines Database</h1>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setOpen(true)}>
          Add Medicine
        </Button>
      </div>
      <DataTable
        data={medicines}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Medicine' },
          { key: 'genericName', header: 'Generic' },
          { key: 'strength', header: 'Strength' },
          { key: 'manufacturer', header: 'Manufacturer' },
          { key: 'barcode', header: 'Barcode' },
        ]}
      />
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Add Medicine (Demo)">
        <form onSubmit={handleAdd} className="space-y-4">
          <Input label="Medicine Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Generic Name" value={generic} onChange={(e) => setGeneric(e.target.value)} required />
          <Button type="submit" fullWidth>Save Medicine</Button>
        </form>
      </Modal>
    </div>
  );
};

export const AdminDiseases: React.FC = () => {
  const { diseases } = useApp();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Disease Management</h1>
      <DataTable
        data={diseases}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Disease' },
          { key: 'category', header: 'Category' },
          { key: 'status', header: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]}
      />
    </div>
  );
};

export const AdminOcr: React.FC = () => {
  const [selected, setSelected] = useState<any | null>(null);
  const ocrQueue = [
    { id: 'OCR-901', doc: 'Prescription_Scan_01.jpg', type: 'Prescription', user: 'Alex Morgan', date: '2026-12-15', status: 'Completed', confidence: '96.4%', verified: 'Verified', extracted: 'Rx: Lisinopril 10mg, Once daily, 30 days. Dr. Sarah Mitchell.' },
    { id: 'OCR-902', doc: 'Lab_Report_CBC.pdf', type: 'Lab Report', user: 'Sophia Chen', date: '2026-12-16', status: 'Processing', confidence: '91.2%', verified: 'Under Review', extracted: 'Hemoglobin: 14.6 g/dL (Normal). WBC: 6.4 x10^9/L.' },
  ];

  const columns: Column<(typeof ocrQueue)[0]>[] = [
    { key: 'id', header: 'Processing ID' },
    { key: 'doc', header: 'Document' },
    { key: 'type', header: 'Type' },
    { key: 'user', header: 'User' },
    { key: 'date', header: 'Date' },
    { key: 'status', header: 'Status', render: (o) => <StatusBadge status={o.status} /> },
    { key: 'confidence', header: 'Confidence' },
    { key: 'verified', header: 'Verification', render: (o) => <StatusBadge status={o.verified} /> },
    {
      key: 'actions',
      header: 'Review',
      render: (o) => (
        <Button size="sm" leftIcon={<Eye className="w-3.5 h-3.5" />} onClick={() => setSelected(o)}>
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07182D]">OCR Management (Demo)</h1>
        <p className="text-sm text-[#52657A]">Simulated document processing queue and extracted-text review.</p>
      </div>
      <DataTable data={ocrQueue} columns={columns} />
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`OCR Review: ${selected?.id}`}>
        {selected && (
          <div className="space-y-3 text-sm">
            <p><strong>Document:</strong> {selected.doc}</p>
            <p><strong>Confidence:</strong> {selected.confidence} (Simulated)</p>
            <div className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] font-mono text-xs">
              {selected.extracted}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export const AdminReports: React.FC = () => {
  const { showToast } = useApp();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-[#07182D]">Reports &amp; Analytics</h1>
        <Button size="sm" leftIcon={<Download className="w-4 h-4" />} onClick={() => showToast('Simulated CSV/PDF report exported', 'success')}>
          Export Report (Demo)
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card><h3 className="font-bold text-[#07182D]">Appointment Completion</h3><p className="text-3xl font-extrabold text-[#16A36A] mt-2">91.4%</p></Card>
        <Card><h3 className="font-bold text-[#07182D]">Avg. OCR Confidence</h3><p className="text-3xl font-extrabold text-[#0756A6] mt-2">95.8%</p></Card>
        <Card><h3 className="font-bold text-[#07182D]">Lab Turnaround</h3><p className="text-3xl font-extrabold text-[#FF791F] mt-2">4.2 hrs</p></Card>
      </div>
    </div>
  );
};

export const AdminAuditLogs: React.FC = () => {
  const logs = [
    { user: 'Admin', action: 'Approved Doctor', module: 'Doctors', date: '2026-12-16', time: '10:12 AM', status: 'Success', details: 'Dr. Daniel Kim verified' },
    { user: 'Dr. Mitchell', action: 'Created Rx', module: 'Prescriptions', date: '2026-12-16', time: '09:45 AM', status: 'Success', details: 'RX-9012 issued' },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Audit Logs</h1>
      <DataTable
        data={logs}
        columns={[
          { key: 'user', header: 'User' },
          { key: 'action', header: 'Action' },
          { key: 'module', header: 'Module' },
          { key: 'date', header: 'Date' },
          { key: 'time', header: 'Time' },
          { key: 'status', header: 'Status', render: (l) => <StatusBadge status={l.status} /> },
          { key: 'details', header: 'Details' },
        ]}
      />
    </div>
  );
};

export const AdminSettings: React.FC = () => {
  const { showToast } = useApp();
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-[#07182D]">System Settings</h1>
      <Card className="space-y-4">
        <Input label="Hospital Name" defaultValue="MediCare HMS" />
        <Input label="Contact Email" defaultValue="care@medicarehms.demo" />
        <Select
          label="Default Appointment Duration"
          options={[
            { value: '15', label: '15 Minutes' },
            { value: '30', label: '30 Minutes' },
            { value: '45', label: '45 Minutes' },
          ]}
        />
        <Button onClick={() => showToast('System settings saved (Frontend Demo)', 'success')}>
          Save System Settings
        </Button>
      </Card>
    </div>
  );
};
