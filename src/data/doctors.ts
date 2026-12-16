export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  qualifications: string;
  experienceYears: number;
  fee: number;
  availability: 'Available' | 'Busy' | 'On Leave';
  availableDays: string[];
  slots: string[];
  rating: number;
  patientsCount: number;
  bio: string;
  image: string;
  email: string;
  phone: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: 'DOC-101',
    name: 'Dr. Sarah Mitchell',
    specialization: 'Interventional Cardiology',
    department: 'Cardiology',
    qualifications: 'MD, FACC, Harvard Medical School',
    experienceYears: 14,
    fee: 150,
    availability: 'Available',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri'],
    slots: ['09:00 AM', '10:30 AM', '02:00 PM', '04:00 PM'],
    rating: 4.9,
    patientsCount: 1420,
    bio: 'Dr. Sarah Mitchell is a board-certified cardiologist specializing in preventive cardiology, echocardiography, and minimally invasive cardiac care.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    email: 's.mitchell@medicarehms.demo',
    phone: '+1 (555) 234-5601',
  },
  {
    id: 'DOC-102',
    name: 'Dr. James Carter',
    specialization: 'Clinical Neurology',
    department: 'Neurology',
    qualifications: 'MD, PhD, Johns Hopkins University',
    experienceYears: 11,
    fee: 140,
    availability: 'Available',
    availableDays: ['Mon', 'Wed', 'Fri'],
    slots: ['09:30 AM', '11:00 AM', '01:30 PM', '03:30 PM'],
    rating: 4.8,
    patientsCount: 980,
    bio: 'Dr. James Carter focuses on migraine management, stroke recovery, and neurodegenerative disorders with a patient-first approach.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
    email: 'j.carter@medicarehms.demo',
    phone: '+1 (555) 234-5602',
  },
  {
    id: 'DOC-103',
    name: 'Dr. Elena Rostova',
    specialization: 'Pediatric Care & Immunization',
    department: 'Pediatrics',
    qualifications: 'MD, FAAP, Stanford Medicine',
    experienceYears: 9,
    fee: 110,
    availability: 'Available',
    availableDays: ['Tue', 'Wed', 'Thu', 'Sat'],
    slots: ['08:30 AM', '10:00 AM', '12:00 PM', '03:00 PM'],
    rating: 4.9,
    patientsCount: 1850,
    bio: 'Dr. Elena Rostova provides comprehensive pediatric care from infancy through adolescence, emphasizing developmental milestones and family education.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80',
    email: 'e.rostova@medicarehms.demo',
    phone: '+1 (555) 234-5603',
  },
  {
    id: 'DOC-104',
    name: 'Dr. Marcus Vance',
    specialization: 'Orthopedic Surgery',
    department: 'Orthopedics',
    qualifications: 'MD, FAAOS, Columbia University',
    experienceYears: 16,
    fee: 165,
    availability: 'Busy',
    availableDays: ['Mon', 'Tue', 'Thu'],
    slots: ['10:00 AM', '01:00 PM', '04:30 PM'],
    rating: 4.7,
    patientsCount: 1120,
    bio: 'Dr. Marcus Vance specializes in sports injuries, joint reconstruction, and minimally invasive arthroscopic procedures.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    email: 'm.vance@medicarehms.demo',
    phone: '+1 (555) 234-5604',
  },
  {
    id: 'DOC-105',
    name: 'Dr. Priya Nair',
    specialization: 'Internal & General Medicine',
    department: 'General Medicine',
    qualifications: 'MBBS, MD, Mayo Clinic',
    experienceYears: 12,
    fee: 95,
    availability: 'Available',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    slots: ['09:00 AM', '11:30 AM', '02:30 PM', '05:00 PM'],
    rating: 4.9,
    patientsCount: 2300,
    bio: 'Dr. Priya Nair manages chronic conditions, preventive screenings, and acute primary care with evidence-based diagnostics.',
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=400&q=80',
    email: 'p.nair@medicarehms.demo',
    phone: '+1 (555) 234-5605',
  },
  {
    id: 'DOC-106',
    name: 'Dr. Daniel Kim',
    specialization: 'Clinical Dermatology',
    department: 'Dermatology',
    qualifications: 'MD, FAAD, UCLA Health',
    experienceYears: 8,
    fee: 120,
    availability: 'Available',
    availableDays: ['Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['09:30 AM', '11:00 AM', '02:00 PM', '03:45 PM'],
    rating: 4.8,
    patientsCount: 890,
    bio: 'Dr. Daniel Kim treats eczema, psoriasis, acne, and performs comprehensive skin cancer screenings.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
    email: 'd.kim@medicarehms.demo',
    phone: '+1 (555) 234-5606',
  },
];
