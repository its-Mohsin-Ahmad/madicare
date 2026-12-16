export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  address: string;
  emergencyContact: string;
  allergies: string[];
  conditions: string[];
  surgeries: string[];
  medications: string[];
  lastVisit: string;
  status: 'Active' | 'Inactive';
  avatar: string;
}

export const PATIENTS: Patient[] = [
  {
    id: 'PAT-2041',
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    phone: '+1 (555) 890-1122',
    dob: '1992-05-14',
    age: 34,
    gender: 'Male',
    bloodGroup: 'O+',
    address: '742 Evergreen Terrace, Suite 4B, Boston, MA',
    emergencyContact: 'Claire Morgan (+1 555-890-3344)',
    allergies: ['Penicillin', 'Peanuts'],
    conditions: ['Mild Hypertension'],
    surgeries: ['Appendectomy (2018)'],
    medications: ['Lisinopril 10mg'],
    lastVisit: '2026-12-08',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'PAT-2042',
    name: 'Sophia Chen',
    email: 'sophia.chen@example.com',
    phone: '+1 (555) 432-7788',
    dob: '1988-11-22',
    age: 38,
    gender: 'Female',
    bloodGroup: 'A+',
    address: '1200 Beacon St, Brookline, MA',
    emergencyContact: 'David Chen (+1 555-432-9900)',
    allergies: ['None'],
    conditions: ['Asthma'],
    surgeries: ['None'],
    medications: ['Albuterol Inhaler'],
    lastVisit: '2026-12-10',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'PAT-2043',
    name: 'Liam O’Connor',
    email: 'liam.oconnor@example.com',
    phone: '+1 (555) 654-3210',
    dob: '1975-03-03',
    age: 51,
    gender: 'Male',
    bloodGroup: 'B-',
    address: '45 Commonwealth Ave, Boston, MA',
    emergencyContact: 'Nora O’Connor (+1 555-654-3211)',
    allergies: ['Sulfa drugs'],
    conditions: ['Type 2 Diabetes', 'Hyperlipidemia'],
    surgeries: ['Knee Arthroscopy (2021)'],
    medications: ['Metformin 500mg', 'Atorvastatin 20mg'],
    lastVisit: '2026-12-02',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'PAT-2044',
    name: 'Maya Patel',
    email: 'maya.patel@example.com',
    phone: '+1 (555) 321-9876',
    dob: '1999-08-19',
    age: 27,
    gender: 'Female',
    bloodGroup: 'AB+',
    address: '88 Newbury St, Boston, MA',
    emergencyContact: 'Raj Patel (+1 555-321-0000)',
    allergies: ['Latex'],
    conditions: ['Seasonal Allergies'],
    surgeries: ['None'],
    medications: ['Cetirizine 10mg'],
    lastVisit: '2026-11-28',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
];
