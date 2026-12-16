export interface BlogPost {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
  featured?: boolean;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'How AI Medicine Scanning & OCR Transform Patient Safety',
    category: 'Healthcare Tech',
    author: 'Dr. Sarah Mitchell',
    date: 'Dec 12, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
    excerpt: 'Discover how modern hospital management systems reduce medication errors using digital prescriptions and optical character recognition.',
    featured: true,
    content: [
      'Medication errors remain one of the most preventable challenges in modern healthcare. By combining structured electronic prescriptions with optical character recognition (OCR) and barcode verification, hospitals can dramatically improve patient safety.',
      'In MediCare HMS, patients can preview how medicine packaging and paper prescriptions are digitized into structured, searchable records—helping both clinicians and patients verify dosages, active ingredients, and schedules.',
      'While this frontend demonstration uses simulated OCR and sample medicine data, the architecture is designed to integrate seamlessly with clinical decision support systems.',
    ],
  },
  {
    id: 'blog-2',
    title: '5 Daily Habits for Better Cardiovascular Health',
    category: 'Cardiology',
    author: 'Dr. Sarah Mitchell',
    date: 'Dec 08, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=80',
    excerpt: 'Simple, evidence-based lifestyle adjustments that lower blood pressure and support long-term heart health.',
    content: [
      'Heart health is built on consistent daily habits. Regular brisk walking, reducing sodium intake, prioritizing 7–8 hours of sleep, and managing stress all play a measurable role.',
      'Routine blood pressure and lipid screenings allow early intervention before symptoms ever appear.',
    ],
  },
  {
    id: 'blog-3',
    title: 'Preparing for Your First Video Consultation',
    category: 'Patient Guide',
    author: 'Dr. Priya Nair',
    date: 'Dec 03, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80',
    excerpt: 'A quick checklist to get the most out of your online telehealth appointment with MediCare HMS.',
    content: [
      'Telehealth makes specialist care accessible from home. Before your call, have your current medication list, recent vitals, and key questions ready.',
      'Ensure you are in a quiet, well-lit space with a stable internet connection.',
    ],
  },
];
