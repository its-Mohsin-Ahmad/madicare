export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled'
  | 'Rejected'
  | 'No-show';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  type: 'In-Person' | 'Video Consultation';
  status: AppointmentStatus;
  symptoms: string;
}

export const APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-5001',
    patientId: 'PAT-2041',
    patientName: 'Alex Morgan',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Sarah Mitchell',
    department: 'Cardiology',
    date: '2026-12-18',
    time: '10:30 AM',
    type: 'In-Person',
    status: 'Confirmed',
    symptoms: 'Routine blood pressure follow-up and mild palpitations.',
  },
  {
    id: 'APT-5002',
    patientId: 'PAT-2041',
    patientName: 'Alex Morgan',
    doctorId: 'DOC-105',
    doctorName: 'Dr. Priya Nair',
    department: 'General Medicine',
    date: '2026-12-22',
    time: '02:30 PM',
    type: 'Video Consultation',
    status: 'Pending',
    symptoms: 'Annual wellness checkup and prescription renewal.',
  },
  {
    id: 'APT-5003',
    patientId: 'PAT-2042',
    patientName: 'Sophia Chen',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Sarah Mitchell',
    department: 'Cardiology',
    date: '2026-12-16',
    time: '09:00 AM',
    type: 'In-Person',
    status: 'Confirmed',
    symptoms: 'Chest tightness during exercise.',
  },
  {
    id: 'APT-5004',
    patientId: 'PAT-2043',
    patientName: 'Liam O’Connor',
    doctorId: 'DOC-102',
    doctorName: 'Dr. James Carter',
    department: 'Neurology',
    date: '2026-12-12',
    time: '11:00 AM',
    type: 'In-Person',
    status: 'Completed',
    symptoms: 'Recurring tension headaches.',
  },
  {
    id: 'APT-5005',
    patientId: 'PAT-2044',
    patientName: 'Maya Patel',
    doctorId: 'DOC-106',
    doctorName: 'Dr. Daniel Kim',
    department: 'Dermatology',
    date: '2026-12-10',
    time: '03:45 PM',
    type: 'Video Consultation',
    status: 'Cancelled',
    symptoms: 'Skin rash on forearm.',
  },
  {
    id: 'APT-5006',
    patientId: 'PAT-2041',
    patientName: 'Alex Morgan',
    doctorId: 'DOC-104',
    doctorName: 'Dr. Marcus Vance',
    department: 'Orthopedics',
    date: '2026-11-25',
    time: '01:00 PM',
    type: 'In-Person',
    status: 'Completed',
    symptoms: 'Left knee soreness after running.',
  },
];

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  visitDate: string;
  diagnosis: string;
  symptoms: string;
  notes: string;
  vitals: { bp: string; hr: string; temp: string; spo2: string };
  treatment: string;
  procedures: string;
}

export const MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: 'REC-8801',
    patientId: 'PAT-2041',
    patientName: 'Alex Morgan',
    doctorName: 'Dr. Sarah Mitchell',
    visitDate: '2026-12-08',
    diagnosis: 'Mild Essential Hypertension',
    symptoms: 'Occasional morning headache, mild fatigue',
    notes: 'Patient advised low-sodium diet and 30 min daily brisk walking. Continue Lisinopril.',
    vitals: { bp: '132/84 mmHg', hr: '74 bpm', temp: '98.4 °F', spo2: '99%' },
    treatment: 'Lisinopril 10mg once daily',
    procedures: '12-Lead ECG (Normal Sinus Rhythm)',
  },
  {
    id: 'REC-8802',
    patientId: 'PAT-2041',
    patientName: 'Alex Morgan',
    doctorName: 'Dr. Marcus Vance',
    visitDate: '2026-11-25',
    diagnosis: 'Patellofemoral Pain Syndrome',
    symptoms: 'Anterior knee pain when climbing stairs',
    notes: 'No ligamentous instability. Recommended physical therapy and quadriceps strengthening.',
    vitals: { bp: '124/80 mmHg', hr: '70 bpm', temp: '98.6 °F', spo2: '99%' },
    treatment: 'Ibuprofen 400mg PRN, Physical Therapy',
    procedures: 'Knee X-Ray (No fracture)',
  },
];

export interface LabReport {
  id: string;
  patientName: string;
  testName: string;
  date: string;
  laboratory: string;
  result: string;
  unit: string;
  referenceRange: string;
  status: 'Normal' | 'Abnormal' | 'Pending';
}

export const LAB_REPORTS: LabReport[] = [
  {
    id: 'LAB-301',
    patientName: 'Alex Morgan',
    testName: 'Complete Blood Count (CBC)',
    date: '2026-12-08',
    laboratory: 'MediCare Central Lab',
    result: '14.6',
    unit: 'g/dL (Hb)',
    referenceRange: '13.5 - 17.5 g/dL',
    status: 'Normal',
  },
  {
    id: 'LAB-302',
    patientName: 'Alex Morgan',
    testName: 'Lipid Panel (LDL Cholesterol)',
    date: '2026-12-08',
    laboratory: 'MediCare Central Lab',
    result: '142',
    unit: 'mg/dL',
    referenceRange: '< 100 mg/dL',
    status: 'Abnormal',
  },
  {
    id: 'LAB-303',
    patientName: 'Sophia Chen',
    testName: 'HbA1c (Glycated Hemoglobin)',
    date: '2026-12-10',
    laboratory: 'MediCare Central Lab',
    result: '5.4',
    unit: '%',
    referenceRange: '4.0 - 5.6 %',
    status: 'Normal',
  },
];

export interface Prescription {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  status: 'Active' | 'Completed' | 'Draft';
  items: {
    medicine: string;
    generic: string;
    strength: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
}

export const PRESCRIPTIONS: Prescription[] = [
  {
    id: 'RX-9012',
    patientName: 'Alex Morgan',
    doctorName: 'Dr. Sarah Mitchell',
    date: '2026-12-08',
    diagnosis: 'Mild Essential Hypertension',
    status: 'Active',
    items: [
      {
        medicine: 'Prinivil (Lisinopril)',
        generic: 'Lisinopril',
        strength: '10 mg',
        dosage: '1 Tablet',
        frequency: 'Once daily',
        duration: '30 days',
        instructions: 'Take in the morning with water.',
      },
      {
        medicine: 'Atorva',
        generic: 'Atorvastatin',
        strength: '20 mg',
        dosage: '1 Tablet',
        frequency: 'Once at bedtime',
        duration: '30 days',
        instructions: 'Avoid grapefruit juice.',
      },
    ],
  },
];
