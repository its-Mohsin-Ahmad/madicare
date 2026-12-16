import React, { useState } from 'react';
import { Accordion, Tabs } from '../../components/common/Misc';

const FAQ_DATA: Record<string, { id: string; title: string; content: string }[]> = {
  Appointments: [
    { id: 'a1', title: 'How do I book an appointment?', content: 'Navigate to Book Appointment in the Patient Portal, select your department, doctor, date, and time slot.' },
    { id: 'a2', title: 'Can I reschedule or cancel?', content: 'Yes, go to My Appointments and use the Reschedule or Cancel buttons.' },
  ],
  Patients: [
    { id: 'p1', title: 'How do I update my medical profile?', content: 'Open My Profile in the Patient Dashboard to edit allergies, emergency contacts, and medications.' },
  ],
  Doctors: [
    { id: 'd1', title: 'How do doctors manage their schedule?', content: 'Doctors can view Daily, Weekly, and Monthly slots in the Doctor Calendar and accept or reschedule requests.' },
  ],
  'Medical Records': [
    { id: 'mr1', title: 'Are my lab reports and records available online?', content: 'Yes, all visit summaries, vitals, and lab reports are accessible in the Medical Records and Lab Reports tabs.' },
  ],
  Prescriptions: [
    { id: 'rx1', title: 'Can I download my prescription?', content: 'Yes, click Preview & Download PDF on any active prescription in your Patient Portal (simulated PDF demo).' },
  ],
  OCR: [
    { id: 'ocr1', title: 'Is real OCR running in this demo?', content: 'No. This is a frontend-only demonstration using simulated OCR extraction and confidence scores.' },
  ],
  'Medicine Scanner': [
    { id: 'ms1', title: 'How does the Medicine Scanner work?', content: 'Upload a sample image or enter a barcode to preview simulated medicine identification and active ingredients.' },
  ],
  'Technical Support': [
    { id: 'ts1', title: 'Who do I contact for technical issues?', content: 'Use the Contact page form or email care@medicarehms.demo for frontend support.' },
  ],
};

export const FaqPage: React.FC = () => {
  const categories = Object.keys(FAQ_DATA);
  const [active, setActive] = useState(categories[0]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#07182D]">Frequently Asked Questions</h1>
        <p className="text-sm text-[#52657A] mt-2">
          Browse categorized answers about MediCare HMS.
        </p>
      </div>

      <Tabs
        tabs={categories.map((c) => ({ id: c, label: c }))}
        activeTab={active}
        onChange={setActive}
      />

      <Accordion items={FAQ_DATA[active]} />
    </div>
  );
};
