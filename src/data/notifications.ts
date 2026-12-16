export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'Appointment' | 'Prescription' | 'Lab Report' | 'Message' | 'System';
  time: string;
  read: boolean;
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'NOTIF-1',
    title: 'Appointment Confirmed',
    message: 'Your consultation with Dr. Sarah Mitchell on Dec 18 at 10:30 AM is confirmed.',
    type: 'Appointment',
    time: '10 mins ago',
    read: false,
  },
  {
    id: 'NOTIF-2',
    title: 'New Lab Report Ready',
    message: 'Lipid Panel (LDL Cholesterol) results from MediCare Central Lab are available.',
    type: 'Lab Report',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 'NOTIF-3',
    title: 'Prescription Renewed',
    message: 'Dr. Sarah Mitchell renewed your Lisinopril 10mg prescription (RX-9012).',
    type: 'Prescription',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'NOTIF-4',
    title: 'System Maintenance Notice',
    message: 'Scheduled frontend demo update completed smoothly.',
    type: 'System',
    time: '2 days ago',
    read: true,
  },
];

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  name: string;
  role: string;
  avatar: string;
  unread: number;
  messages: ChatMessage[];
}

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'CONV-1',
    name: 'Dr. Sarah Mitchell',
    role: 'Cardiology',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
    unread: 1,
    messages: [
      { id: 'm1', sender: 'other', text: 'Hello Alex, I reviewed your latest lipid panel.', time: '09:15 AM' },
      { id: 'm2', sender: 'me', text: 'Thank you, Doctor! Should I adjust my diet?', time: '09:18 AM' },
      { id: 'm3', sender: 'other', text: 'Yes, let us discuss a tailored plan during your Dec 18 visit.', time: '09:20 AM' },
    ],
  },
  {
    id: 'CONV-2',
    name: 'Dr. Priya Nair',
    role: 'General Medicine',
    avatar: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=200&q=80',
    unread: 0,
    messages: [
      { id: 'm4', sender: 'other', text: 'Your annual wellness checkup is scheduled for Dec 22.', time: 'Yesterday' },
    ],
  },
];
