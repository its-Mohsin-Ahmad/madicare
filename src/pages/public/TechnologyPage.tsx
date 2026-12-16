import React from 'react';
import { Link } from 'react-router-dom';
import {
  ScanText, ScanLine, FileDigit, CalendarClock,
  FileCheck2, Barcode, Eye, FileSearch, ArrowRight,
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

const TECH_ITEMS = [
  { name: 'OCR Document Scanning', icon: ScanText, desc: 'Simulated extraction of structured fields from paper prescriptions, lab reports, and insurance forms.' },
  { name: 'AI Medicine Scanner', icon: ScanLine, desc: 'Interactive frontend demonstration of medicine packaging recognition with confidence indicators.' },
  { name: 'Digital Medical Records', icon: FileDigit, desc: 'Unified electronic health records with vitals, diagnoses, procedures, and attachments.' },
  { name: 'Smart Appointment System', icon: CalendarClock, desc: 'Multi-step booking with real-time slot selection and consultation type routing.' },
  { name: 'Electronic Prescriptions', icon: FileCheck2, desc: 'Structured e-Rx editor with dosage, frequency, duration, and printable PDF preview.' },
  { name: 'Barcode Scanning UI', icon: Barcode, desc: 'Simulated barcode lookup against the MediCare HMS medicines database.' },
  { name: 'Computer Vision Preview', icon: Eye, desc: 'Frontend camera & image upload preview for medicine blister packs and bottles.' },
  { name: 'Medical Document Processing', icon: FileSearch, desc: 'Admin OCR queue with confidence scoring, extracted-text review, and verification status.' },
];

export const TechnologyPage: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="bg-gradient-to-r from-[#07182D] to-[#0756A6] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF791F] text-white mb-3">
            Frontend Technology Showcase
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">Smart Healthcare Technology</h1>
          <p className="mt-3 text-white/85 text-sm sm:text-base">
            Explore our interactive frontend demonstrations of OCR, AI Medicine Scanning, and Digital Health Records. All AI/OCR outputs shown are simulated sample data.
          </p>
        </div>
        <Link to="/patient/medicine-scanner">
          <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Try Medicine Scanner Demo
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TECH_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.name} hover>
              <div className="w-11 h-11 rounded-xl bg-[#DDF2FF] text-[#0756A6] flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-[#07182D]">{item.name}</h2>
              <p className="mt-2 text-xs text-[#52657A] leading-relaxed">{item.desc}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
