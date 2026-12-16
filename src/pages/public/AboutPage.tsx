import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, ShieldCheck, Cpu, Users, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { DOCTORS } from '../../data/doctors';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#07182D] to-[#0B2340] rounded-3xl p-8 sm:p-12 text-white">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF791F]/20 text-[#FF791F] mb-4">
          About MediCare HMS
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold max-w-2xl">
          Transforming Healthcare Operations with Compassion &amp; Technology
        </h1>
        <p className="mt-4 text-white/80 max-w-2xl text-sm sm:text-base leading-relaxed">
          Founded with a vision to unify clinical excellence and digital innovation, MediCare HMS connects patients, doctors, and hospital administrators in one seamless ecosystem.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="w-12 h-12 rounded-xl bg-[#DDF2FF] text-[#0756A6] flex items-center justify-center mb-4">
            <HeartPulse className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#07182D]">Our Mission</h2>
          <p className="mt-2 text-sm text-[#52657A] leading-relaxed">
            To deliver accessible, safe, and patient-centered medical care supported by intuitive digital records, rapid diagnostics, and transparent communication.
          </p>
        </Card>
        <Card>
          <div className="w-12 h-12 rounded-xl bg-[#FF791F]/15 text-[#FF791F] flex items-center justify-center mb-4">
            <Award className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#07182D]">Our Vision</h2>
          <p className="mt-2 text-sm text-[#52657A] leading-relaxed">
            To set the benchmark for smart hospital management—where AI-assisted medicine verification, paperless workflows, and specialist care work in harmony.
          </p>
        </Card>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Patients Served', value: '50,000+' },
          { label: 'Specialist Doctors', value: '120+' },
          { label: 'Departments', value: '18' },
          { label: 'Patient Satisfaction', value: '98.6%' },
        ].map((stat) => (
          <Card key={stat.label} className="text-center">
            <p className="text-3xl font-extrabold text-[#0756A6]">{stat.value}</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52657A] mt-1">
              {stat.label}
            </p>
          </Card>
        ))}
      </div>

      {/* History & Values */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card>
          <h2 className="text-2xl font-bold text-[#07182D] mb-3">Our History</h2>
          <p className="text-sm text-[#52657A] leading-relaxed mb-4">
            Established in 2012 as a multi-specialty community clinic, MediCare HMS has grown into a full-scale digital hospital network. Over the past decade, we pioneered electronic prescriptions, integrated laboratory portals, and smart patient-engagement tools.
          </p>
          <h3 className="text-lg font-bold text-[#07182D] mb-2">Technology at Our Core</h3>
          <p className="text-sm text-[#52657A] leading-relaxed">
            From simulated OCR document digitization to AI medicine scanning demos, our platform is engineered to reduce administrative friction and empower clinicians.
          </p>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold text-[#07182D] mb-4">Why Choose MediCare HMS</h2>
          <ul className="space-y-3">
            {[
              { icon: ShieldCheck, text: 'Patient-first clinical safety and privacy standards' },
              { icon: Users, text: 'Board-certified specialists across 12+ departments' },
              { icon: Cpu, text: 'Modern digital records, OCR & medicine scanner demos' },
              { icon: CheckCircle2, text: '24/7 emergency & online video consultation support' },
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-[#14213D]">
                <span className="w-8 h-8 rounded-lg bg-[#DDF2FF] text-[#0756A6] flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4" />
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Medical Team Preview */}
      <div>
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <h2 className="text-2xl font-bold text-[#07182D]">Meet Our Medical Team</h2>
          <Link to="/doctors">
            <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              View All Doctors
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCTORS.slice(0, 3).map((doc) => (
            <Card key={doc.id} hover className="flex items-center gap-4">
              <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              <div>
                <h3 className="font-bold text-[#07182D]">{doc.name}</h3>
                <p className="text-xs text-[#0756A6] font-semibold">{doc.specialization}</p>
                <p className="text-xs text-[#52657A] mt-0.5">{doc.experienceYears} yrs experience</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
