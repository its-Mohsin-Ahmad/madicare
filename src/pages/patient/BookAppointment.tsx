import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { DOCTORS } from '../../data/doctors';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input, Select, Textarea } from '../../components/forms';
import { FileUploader } from '../../components/common/Misc';
import { useApp } from '../../context/AppContext';

export const BookAppointment: React.FC = () => {
  const [step, setStep] = useState(1);
  const departments = Array.from(new Set(DOCTORS.map((d) => d.department)));
  const [department, setDepartment] = useState(departments[0]);
  const deptDoctors = DOCTORS.filter((d) => d.department === department);
  const [doctorId, setDoctorId] = useState(deptDoctors[0]?.id || DOCTORS[0].id);
  const [date, setDate] = useState('2026-12-21');
  const [time, setTime] = useState('10:30 AM');
  const [type, setType] = useState<'In-Person' | 'Video Consultation'>('In-Person');
  const [symptoms, setSymptoms] = useState('');
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const { addAppointment } = useApp();
  const navigate = useNavigate();

  const selectedDoctor = DOCTORS.find((d) => d.id === doctorId) || DOCTORS[0];

  const handleConfirm = () => {
    addAppointment({
      patientId: 'PAT-2041',
      patientName: 'Alex Morgan',
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      department,
      date,
      time,
      type,
      status: 'Pending',
      symptoms: symptoms || 'General consultation',
    });
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <Card className="max-w-xl mx-auto text-center py-10 space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#16A36A]/15 text-[#16A36A] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h2 className="text-2xl font-bold text-[#07182D]">Appointment Confirmed (Demo)</h2>
        <p className="text-sm text-[#52657A]">
          Your {type} with <strong>{selectedDoctor.name}</strong> is scheduled for{' '}
          <strong>{date}</strong> at <strong>{time}</strong>.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Button onClick={() => navigate('/patient/appointments')}>View My Appointments</Button>
          <Button onClick={() => { setConfirmed(false); setStep(1); }}>Book Another</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07182D]">Book an Appointment</h1>
        <p className="text-sm text-[#52657A]">Step {step} of 4 • Multi-step Frontend Booking</p>
      </div>

      {/* Progress Bar */}
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`h-2 rounded-full transition-colors ${
              s <= step ? 'bg-[#FF791F]' : 'bg-[#DCE6F0]'
            }`}
          />
        ))}
      </div>

      <Card className="space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#07182D]">1. Select Department &amp; Doctor</h2>
            <Select
              label="Department"
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                const firstDoc = DOCTORS.find((d) => d.department === e.target.value);
                if (firstDoc) setDoctorId(firstDoc.id);
              }}
              options={departments.map((d) => ({ value: d, label: d }))}
            />
            <Select
              label="Doctor"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              options={deptDoctors.map((d) => ({
                value: d.id,
                label: `${d.name} (${d.specialization} - $${d.fee})`,
              }))}
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#07182D]">2. Date, Time &amp; Consultation Type</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Preferred Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              <Select
                label="Consultation Type"
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                options={[
                  { value: 'In-Person', label: 'In-Person Visit' },
                  { value: 'Video Consultation', label: 'Video Consultation' },
                ]}
              />
            </div>
            <div>
              <p className="text-sm font-medium text-[#14213D] mb-2">Available Time Slots</p>
              <div className="flex flex-wrap gap-2">
                {selectedDoctor.slots.map((slot) => (
                  <Button
                    key={slot}
                    size="sm"
                    onClick={() => setTime(slot)}
                    className={time === slot ? 'ring-2 ring-[#07182D] ring-offset-1' : 'opacity-80'}
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#07182D]">3. Symptoms &amp; Sample Documents</h2>
            <Textarea
              label="Describe Your Symptoms"
              rows={4}
              placeholder="E.g., mild chest tightness, follow-up checkup..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
            <FileUploader
              label="Attach Sample Document (Optional)"
              onFileSelect={(file) => setAttachmentName(file.name)}
            />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#07182D]">4. Review Booking</h2>
            <div className="p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] space-y-2 text-sm">
              <p><strong>Department:</strong> {department}</p>
              <p><strong>Doctor:</strong> {selectedDoctor.name}</p>
              <p><strong>Date &amp; Time:</strong> {date} at {time}</p>
              <p><strong>Type:</strong> {type}</p>
              <p><strong>Symptoms:</strong> {symptoms || 'Not specified'}</p>
              {attachmentName && <p><strong>Attachment:</strong> {attachmentName}</p>}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-[#DCE6F0]">
          {step > 1 ? (
            <Button size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />} onClick={() => setStep(step - 1)}>
              Back
            </Button>
          ) : (
            <div />
          )}
          {step < 4 ? (
            <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => setStep(step + 1)}>
              Next Step
            </Button>
          ) : (
            <Button size="lg" onClick={handleConfirm}>
              Confirm Booking
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};
