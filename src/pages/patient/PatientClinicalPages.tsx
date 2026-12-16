import React, { useState } from 'react';
import { Eye, Download } from 'lucide-react';
import { MEDICAL_RECORDS, LAB_REPORTS, PRESCRIPTIONS, type MedicalRecord, type Prescription } from '../../data/appointments';
import { DataTable, type Column } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { SearchBar } from '../../components/common/Misc';
import { Modal } from '../../components/common/Modal';
import { useApp } from '../../context/AppContext';

export const PatientRecords: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<MedicalRecord | null>(null);

  const filtered = MEDICAL_RECORDS.filter(
    (r) =>
      r.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
      r.doctorName.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<MedicalRecord>[] = [
    { key: 'id', header: 'Record ID', sortable: true },
    { key: 'doctorName', header: 'Doctor', sortable: true },
    { key: 'visitDate', header: 'Visit Date', sortable: true },
    { key: 'diagnosis', header: 'Diagnosis' },
    {
      key: 'actions',
      header: 'Preview',
      render: (r) => (
        <Button size="sm" leftIcon={<Eye className="w-3.5 h-3.5" />} onClick={() => setSelected(r)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#07182D]">Medical Records</h1>
        <SearchBar value={search} onChange={setSearch} placeholder="Search diagnosis or doctor..." className="w-full sm:w-72" />
      </div>
      <DataTable data={filtered} columns={columns} />
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Record ${selected?.id}`} size="lg">
        {selected && (
          <div className="space-y-4 text-sm text-[#14213D]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
                <p className="text-xs text-[#52657A]">BP</p>
                <p className="font-bold">{selected.vitals.bp}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
                <p className="text-xs text-[#52657A]">Heart Rate</p>
                <p className="font-bold">{selected.vitals.hr}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
                <p className="text-xs text-[#52657A]">Temp</p>
                <p className="font-bold">{selected.vitals.temp}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
                <p className="text-xs text-[#52657A]">SpO2</p>
                <p className="font-bold">{selected.vitals.spo2}</p>
              </div>
            </div>
            <p><strong>Doctor:</strong> {selected.doctorName} ({selected.visitDate})</p>
            <p><strong>Diagnosis:</strong> {selected.diagnosis}</p>
            <p><strong>Symptoms:</strong> {selected.symptoms}</p>
            <p><strong>Treatment:</strong> {selected.treatment}</p>
            <p><strong>Procedures:</strong> {selected.procedures}</p>
            <p><strong>Clinical Notes:</strong> {selected.notes}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export const PatientLabReports: React.FC = () => {
  const columns: Column<(typeof LAB_REPORTS)[0]>[] = [
    { key: 'testName', header: 'Test Name', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'laboratory', header: 'Laboratory' },
    { key: 'result', header: 'Result', render: (r) => <strong>{r.result} {r.unit}</strong> },
    { key: 'referenceRange', header: 'Reference Range' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Lab Reports</h1>
      <DataTable data={LAB_REPORTS} columns={columns} />
    </div>
  );
};

export const PatientPrescriptions: React.FC = () => {
  const [selected, setSelected] = useState<Prescription | null>(null);
  const { showToast } = useApp();

  const columns: Column<Prescription>[] = [
    { key: 'id', header: 'Rx ID', sortable: true },
    { key: 'doctorName', header: 'Doctor', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'diagnosis', header: 'Diagnosis' },
    { key: 'status', header: 'Status', render: (p) => <StatusBadge status={p.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (p) => (
        <div className="flex gap-2">
          <Button size="sm" leftIcon={<Eye className="w-3.5 h-3.5" />} onClick={() => setSelected(p)}>
            Preview
          </Button>
          <Button
            size="sm"
            leftIcon={<Download className="w-3.5 h-3.5" />}
            onClick={() => showToast(`Simulated PDF download for ${p.id}`, 'info')}
          >
            PDF
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#07182D]">Prescriptions</h1>
      <DataTable data={PRESCRIPTIONS} columns={columns} />
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Prescription ${selected?.id}`} size="lg">
        {selected && (
          <div className="space-y-4">
            <div className="text-sm text-[#52657A]">
              <p><strong>Doctor:</strong> {selected.doctorName} • <strong>Date:</strong> {selected.date}</p>
              <p><strong>Diagnosis:</strong> {selected.diagnosis}</p>
            </div>
            <div className="space-y-2">
              {selected.items.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] text-sm">
                  <p className="font-bold text-[#07182D]">{item.medicine} ({item.strength})</p>
                  <p className="text-xs text-[#52657A] mt-0.5">
                    {item.dosage} • {item.frequency} • {item.duration}
                  </p>
                  <p className="text-xs text-[#0756A6] mt-1">{item.instructions}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
