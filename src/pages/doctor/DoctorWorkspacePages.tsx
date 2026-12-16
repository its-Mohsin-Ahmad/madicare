import React, { useState } from 'react';
import { Plus, Trash2, Eye } from 'lucide-react';
import { DOCTORS } from '../../data/doctors';
import { PATIENTS, type Patient } from '../../data/patients';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Tabs } from '../../components/common/Misc';
import { Input, Select, Textarea } from '../../components/forms';
import { Modal } from '../../components/common/Modal';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';

/* ---- Doctor Profile ---- */
export const DoctorProfile: React.FC = () => {
  const [doc, setDoc] = useState(DOCTORS[0]);
  const [editing, setEditing] = useState(false);
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#07182D]">My Doctor Profile</h1>
        <Button size="sm" onClick={() => setEditing(!editing)}>
          {editing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>
      <Card className="space-y-4">
        <div className="flex items-center gap-4 pb-4 border-b border-[#DCE6F0]">
          <img src={doc.image} alt={doc.name} className="w-20 h-20 rounded-2xl object-cover" />
          <div>
            <h2 className="text-xl font-bold text-[#07182D]">{doc.name}</h2>
            <p className="text-sm text-[#0756A6] font-semibold">{doc.specialization} • {doc.department}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Qualifications" value={doc.qualifications} disabled={!editing} onChange={(e) => setDoc({ ...doc, qualifications: e.target.value })} />
          <Input label="Consultation Fee ($)" type="number" value={doc.fee} disabled={!editing} onChange={(e) => setDoc({ ...doc, fee: Number(e.target.value) })} />
          <Input label="Email" value={doc.email} disabled={!editing} onChange={(e) => setDoc({ ...doc, email: e.target.value })} />
          <Input label="Phone" value={doc.phone} disabled={!editing} onChange={(e) => setDoc({ ...doc, phone: e.target.value })} />
        </div>
        <Textarea label="Biography" rows={3} value={doc.bio} disabled={!editing} onChange={(e) => setDoc({ ...doc, bio: e.target.value })} />
        {editing && (
          <Button onClick={() => { setEditing(false); showToast('Doctor profile updated (Demo)', 'success'); }}>
            Save Profile
          </Button>
        )}
      </Card>
    </div>
  );
};

/* ---- Doctor Calendar ---- */
export const DoctorCalendar: React.FC = () => {
  const [view, setView] = useState('daily');
  const [slots, setSlots] = useState([
    { time: '09:00 AM', status: 'Booked', patient: 'Sophia Chen' },
    { time: '10:30 AM', status: 'Booked', patient: 'Alex Morgan' },
    { time: '12:00 PM', status: 'Available', patient: '-' },
    { time: '02:00 PM', status: 'Blocked', patient: 'Lunch / Admin' },
    { time: '03:30 PM', status: 'Available', patient: '-' },
  ]);
  const { showToast } = useApp();

  const toggleSlot = (idx: number) => {
    setSlots((prev) =>
      prev.map((s, i) =>
        i === idx ? { ...s, status: s.status === 'Available' ? 'Blocked' : s.status === 'Blocked' ? 'Available' : s.status } : s
      )
    );
    showToast('Slot availability updated (Demo)', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#07182D]">Schedule &amp; Calendar</h1>
        <Button size="sm" onClick={() => showToast('Leave request submitted (Demo)', 'success')}>
          Request Leave
        </Button>
      </div>
      <Tabs
        activeTab={view}
        onChange={setView}
        tabs={[
          { id: 'daily', label: 'Daily View' },
          { id: 'weekly', label: 'Weekly View' },
          { id: 'monthly', label: 'Monthly View' },
        ]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {slots.map((s, idx) => (
          <Card key={s.time} className="flex items-center justify-between">
            <div>
              <p className="font-bold text-[#07182D]">{s.time}</p>
              <p className="text-xs text-[#52657A]">{s.patient}</p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={s.status} />
              {s.status !== 'Booked' && (
                <Button size="sm" onClick={() => toggleSlot(idx)}>
                  {s.status === 'Available' ? 'Block' : 'Unblock'}
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

/* ---- Doctor Patients ---- */
export const DoctorPatients: React.FC = () => {
  const [selected, setSelected] = useState<Patient | null>(null);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">My Patients</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PATIENTS.map((p) => (
          <Card key={p.id} hover className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={p.avatar} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <h3 className="font-bold text-[#07182D]">{p.name}</h3>
                <p className="text-xs text-[#52657A]">{p.id} • Age {p.age} • Last Visit: {p.lastVisit}</p>
              </div>
            </div>
            <Button size="sm" leftIcon={<Eye className="w-3.5 h-3.5" />} onClick={() => setSelected(p)}>
              History
            </Button>
          </Card>
        ))}
      </div>
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''}>
        {selected && (
          <div className="space-y-2 text-sm">
            <p><strong>Blood Group:</strong> {selected.bloodGroup}</p>
            <p><strong>Allergies:</strong> {selected.allergies.join(', ')}</p>
            <p><strong>Conditions:</strong> {selected.conditions.join(', ')}</p>
            <p><strong>Current Medications:</strong> {selected.medications.join(', ')}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

/* ---- Doctor Medical Records Form ---- */
export const DoctorRecords: React.FC = () => {
  const { showToast } = useApp();
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-[#07182D]">Create Medical Record</h1>
      <Card className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Patient" options={PATIENTS.map((p) => ({ value: p.id, label: p.name }))} />
          <Input label="Visit Date" type="date" defaultValue="2026-12-16" />
        </div>
        <Input label="Diagnosis" placeholder="e.g. Mild Hypertension" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Input label="BP" placeholder="120/80" />
          <Input label="HR" placeholder="72 bpm" />
          <Input label="Temp" placeholder="98.6 °F" />
          <Input label="SpO2" placeholder="99%" />
        </div>
        <Textarea label="Clinical Notes & Treatment Plan" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
        <div className="flex gap-3">
          <Button onClick={() => showToast('Medical record saved as draft (Demo)', 'info')}>Save Draft</Button>
          <Button onClick={() => showToast('Medical record finalized (Demo)', 'success')}>Finalize Record</Button>
        </div>
      </Card>
    </div>
  );
};

/* ---- Doctor Electronic Prescription Editor ---- */
export const DoctorPrescriptions: React.FC = () => {
  const { showToast } = useApp();
  const [rows, setRows] = useState([
    { medicine: 'Lisinopril', strength: '10 mg', dosage: '1 Tablet', frequency: 'Once daily', duration: '30 days' },
  ]);

  const addRow = () =>
    setRows([...rows, { medicine: '', strength: '', dosage: '', frequency: '', duration: '' }]);

  const removeRow = (idx: number) => setRows(rows.filter((_, i) => i !== idx));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#07182D]">Electronic Prescription Editor</h1>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addRow}>
          Add Medicine Row
        </Button>
      </div>

      <Card className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Patient" options={PATIENTS.map((p) => ({ value: p.id, label: p.name }))} />
          <Input label="Diagnosis" placeholder="Primary diagnosis" />
        </div>

        <div className="space-y-3">
          {rows.map((r, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] grid grid-cols-1 sm:grid-cols-6 gap-3 items-end">
              <Input label="Medicine" value={r.medicine} onChange={(e) => {
                const copy = [...rows]; copy[idx].medicine = e.target.value; setRows(copy);
              }} />
              <Input label="Strength" value={r.strength} onChange={(e) => {
                const copy = [...rows]; copy[idx].strength = e.target.value; setRows(copy);
              }} />
              <Input label="Dosage" value={r.dosage} onChange={(e) => {
                const copy = [...rows]; copy[idx].dosage = e.target.value; setRows(copy);
              }} />
              <Input label="Frequency" value={r.frequency} onChange={(e) => {
                const copy = [...rows]; copy[idx].frequency = e.target.value; setRows(copy);
              }} />
              <Input label="Duration" value={r.duration} onChange={(e) => {
                const copy = [...rows]; copy[idx].duration = e.target.value; setRows(copy);
              }} />
              <Button size="sm" onClick={() => removeRow(idx)} leftIcon={<Trash2 className="w-3.5 h-3.5" />}>
                Remove
              </Button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button onClick={() => showToast('Prescription saved as draft (Demo)', 'info')}>Save Draft</Button>
          <Button onClick={() => showToast('Prescription finalized & PDF ready (Demo)', 'success')}>Finalize &amp; Preview PDF</Button>
        </div>
      </Card>
    </div>
  );
};
