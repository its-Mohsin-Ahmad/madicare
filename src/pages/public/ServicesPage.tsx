import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope, Heart, Brain, Bone, Sparkles, Baby, UserCheck,
  Smile, Ambulance, FlaskConical, Scan, Video, ArrowRight,
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

const SERVICES = [
  { id: 'gen', name: 'General Medicine', icon: Stethoscope, desc: 'Comprehensive primary care, preventive checkups, and chronic disease management.', details: 'Our General Medicine department provides routine physicals, immunizations, diabetes & hypertension care, and referrals to specialists.' },
  { id: 'cardio', name: 'Cardiology', icon: Heart, desc: 'Advanced heart care, ECG, echocardiography, and interventional cardiology.', details: 'Board-certified cardiologists offering preventive heart screenings, stress testing, and post-cardiac rehabilitation.' },
  { id: 'neuro', name: 'Neurology', icon: Brain, desc: 'Diagnosis and treatment for migraines, stroke, epilepsy, and nerve disorders.', details: 'Comprehensive neurological evaluations, EEG/EMG diagnostics, and personalized treatment plans.' },
  { id: 'ortho', name: 'Orthopedics', icon: Bone, desc: 'Joint replacement, sports injury rehabilitation, and fracture care.', details: 'Minimally invasive arthroscopy, physical therapy coordination, and trauma orthopedics.' },
  { id: 'derm', name: 'Dermatology', icon: Sparkles, desc: 'Clinical skin, hair, and nail care including allergy and mole screenings.', details: 'Treatment for eczema, psoriasis, acne, and preventive dermatologic oncology.' },
  { id: 'peds', name: 'Pediatrics', icon: Baby, desc: 'Compassionate healthcare for infants, children, and adolescents.', details: 'Well-child visits, developmental tracking, vaccinations, and acute pediatric care.' },
  { id: 'gyn', name: 'Gynecology', icon: UserCheck, desc: 'Women’s health, prenatal care, and minimally invasive gynecologic procedures.', details: 'Annual screenings, family planning, maternity support, and hormonal health.' },
  { id: 'dent', name: 'Dentistry', icon: Smile, desc: 'Preventive dental cleanings, restorative care, and orthodontics.', details: 'Digital dental X-rays, root canal therapy, cosmetic dentistry, and pediatric dental care.' },
  { id: 'emerg', name: 'Emergency Care', icon: Ambulance, desc: '24/7 rapid triage, trauma stabilization, and critical care response.', details: 'Equipped with dedicated resuscitation bays, ambulance dispatch, and immediate specialist on-call.' },
  { id: 'lab', name: 'Laboratory', icon: FlaskConical, desc: 'Automated hematology, biochemistry, microbiology, and pathology testing.', details: 'Fast turnaround times with digital lab reports delivered directly to your Patient Portal.' },
  { id: 'rad', name: 'Radiology', icon: Scan, desc: 'High-resolution MRI, CT, digital X-ray, and ultrasound imaging.', details: 'Low-dose imaging protocols interpreted by subspecialty radiologists.' },
  { id: 'tele', name: 'Online Consultation', icon: Video, desc: 'Secure HD video consultations with MediCare HMS specialists from home.', details: 'Book a virtual slot, share symptoms, and receive electronic prescriptions online.' },
];

export const ServicesPage: React.FC = () => {
  const [selected, setSelected] = useState<(typeof SERVICES)[0] | null>(null);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DDF2FF] text-[#0756A6] mb-3">
          Clinical Excellence
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#07182D]">Our Medical Services</h1>
        <p className="mt-2 text-sm sm:text-base text-[#52657A]">
          Explore 12 specialized departments designed to deliver complete, coordinated healthcare.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((srv) => {
          const Icon = srv.icon;
          return (
            <Card key={srv.id} hover className="flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#DDF2FF] text-[#0756A6] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-[#07182D]">{srv.name}</h2>
                <p className="mt-2 text-sm text-[#52657A] leading-relaxed">{srv.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE6F0] flex items-center justify-between gap-2">
                <Button size="sm" onClick={() => setSelected(srv)}>
                  View Details
                </Button>
                <Link to="/patient/book-appointment">
                  <Button size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Book
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name || ''}
        footer={
          <>
            <Button size="sm" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Link to="/patient/book-appointment">
              <Button size="sm">Book Appointment</Button>
            </Link>
          </>
        }
      >
        {selected && (
          <div className="space-y-3">
            <p className="text-sm text-[#14213D] leading-relaxed">{selected.details}</p>
            <div className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] text-xs text-[#52657A]">
              Available for both In-Person visits and Video Consultations.
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
