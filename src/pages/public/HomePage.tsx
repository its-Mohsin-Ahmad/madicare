import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  CalendarCheck,
  FileText,
  ScanLine,
  Stethoscope,
  Video,
  MessageSquare,
  Pill,
  Users,
  Activity,
  FlaskConical,
  Bell,
  BookOpen,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../../components/common/Button';

const ARC_CARDS = [
  { title: 'Book Appointments', desc: 'Schedule your visit with ease.', icon: CalendarCheck, color: 'from-[#EAF2F9] to-white' },
  { title: 'Patient Management', desc: 'Manage patient information.', icon: Users, color: 'from-[#DDF2FF] to-white' },
  { title: 'Medical Records', desc: 'Access your health history.', icon: FileText, color: 'from-[#E6F7EF] to-white' },
  { title: 'AI Medicine Scanner', desc: 'Scan and identify medicines.', icon: ScanLine, color: 'from-[#FFF3EB] to-white' },
  { title: 'Disease Encyclopedia', desc: 'Explore disease information.', icon: BookOpen, color: 'from-[#0B2340] to-[#07182D]', dark: true },
  { title: 'Video Consultation', desc: 'Consult doctors online.', icon: Video, color: 'from-[#DDF2FF] to-white' },
  { title: 'Chat with Doctor', desc: 'Connect with medical pros.', icon: MessageSquare, color: 'from-[#E6F7EF] to-white' },
  { title: 'Prescriptions', desc: 'Manage prescriptions easily.', icon: Pill, color: 'from-[#EAF2F9] to-white' },
  { title: 'Doctor Directory', desc: 'Find the right specialist.', icon: Stethoscope, color: 'from-[#FFF3EB] to-white' },
  { title: 'Health Tips', desc: 'Discover healthy insights.', icon: Activity, color: 'from-[#E6F7EF] to-white' },
  { title: 'Lab Reports', desc: 'View your diagnostic reports.', icon: FlaskConical, color: 'from-[#DDF2FF] to-white' },
  { title: 'Notifications', desc: 'Stay updated on your care.', icon: Bell, color: 'from-[#EAF2F9] to-white' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Create Your Profile',
    desc: 'Sign in or explore our demo portals for Patients, Doctors, and Hospital Administrators.',
  },
  {
    step: '02',
    title: 'Book & Consult',
    desc: 'Choose a specialist from our directory, pick an available slot, and consult in-person or via video.',
  },
  {
    step: '03',
    title: 'Scan & Track Records',
    desc: 'Access digital prescriptions, lab reports, and use our simulated AI Medicine Scanner & OCR tools.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Elena Vance',
    role: 'Cardiology Patient',
    quote: 'Booking my follow-up with Dr. Mitchell took under a minute. Having my lab reports and prescriptions in one place is a lifesaver.',
  },
  {
    name: 'Dr. Marcus Chen',
    role: 'Senior Neurologist',
    quote: 'The Doctor Dashboard streamlines my daily schedule, electronic prescriptions, and patient history review effortlessly.',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Hospital Operations Lead',
    quote: 'MediCare HMS gives our admin team complete visibility into departments, facilities, and OCR document workflows.',
  },
];

export const HomePage: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (trackRef.current) {
        gsap.to(trackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 32,
          ease: 'none',
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#07182D] via-[#0B2340] to-[#07182D] text-white min-h-[620px] flex items-center py-12 lg:py-16 overflow-hidden">
        {/* Subtle radial glow behind teddy */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#168BEB]/15 blur-3xl" />
          <div className="absolute top-20 right-16 w-12 h-12 rounded-xl border border-[#168BEB]/25 rotate-12 hidden md:block" />
          <div className="absolute bottom-24 left-16 w-10 h-10 rounded-xl border border-[#FF791F]/25 -rotate-12 hidden md:block" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            {/* Left Column: Giant MEDI + tagline + CTA */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-8 text-center lg:text-left">
              <h1 className="font-['Playfair_Display',serif] text-6xl sm:text-7xl xl:text-8xl font-black tracking-tight text-[#FF791F] leading-none select-none">
                MEDI
              </h1>
              <div className="space-y-4">
                <p className="text-sm sm:text-base text-white/80 max-w-xs mx-auto lg:mx-0">
                  Your Complete Hospital &amp; Modern Healthcare Management System.
                </p>
                <div>
                  <Link to="/patient/book-appointment">
                    <Button
                      size="lg"
                      className="rounded-full px-7"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Book a consultation
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Center Column: Teddy Bear Doctor */}
            <div className="lg:col-span-4 flex justify-center relative">
              <img
                src="/images/hero-teddy.jpg"
                alt="MediCare HMS Doctor Mascot"
                className="w-72 sm:w-80 lg:w-96 object-contain mix-blend-lighten drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] select-none"
              />
            </div>

            {/* Right Column: Description + Giant CARE */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-8 text-center lg:text-right">
              <p className="text-sm sm:text-base text-white/80 max-w-xs mx-auto lg:ml-auto lg:mr-0 leading-relaxed">
                Whether you are seeking healthcare excellence, modern operations, or comprehensive care transformation.
              </p>
              <div className="font-['Playfair_Display',serif] text-6xl sm:text-7xl xl:text-8xl font-black tracking-tight text-[#FF791F] leading-none select-none">
                CARE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEMI-CIRCULAR ANIMATED CARDS MOVING TOWARDS LEFT */}
      <section className="py-16 bg-gradient-to-b from-[#F4F8FC] to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DDF2FF] text-[#0756A6] mb-3">
            All-In-One Healthcare Suite
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#07182D]">
            Everything You Need in One Connected Platform
          </h2>
        </div>

        {/* Semi-circular arc track */}
        <div className="relative w-full overflow-hidden py-8">
          {/* Subtle curved arc line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-24 w-[1100px] h-[300px] rounded-t-full border-t-2 border-[#16A36A]/20 pointer-events-none" />

          <div ref={trackRef} className="flex w-max gap-5 px-4">
            {[...ARC_CARDS, ...ARC_CARDS].map((card, idx) => {
              const Icon = card.icon;
              // Create a gentle semi-circular arc offset & tilt
              const pos = idx % ARC_CARDS.length;
              const center = (ARC_CARDS.length - 1) / 2;
              const dist = pos - center;
              const translateY = Math.pow(dist, 2) * 2.2;
              const rotate = dist * 2.2;

              return (
                <div
                  key={idx}
                  style={{
                    transform: `translateY(${translateY}px) rotate(${rotate}deg)`,
                  }}
                  className={`w-52 sm:w-56 shrink-0 rounded-2xl p-5 border border-[#DCE6F0] shadow-[0_8px_24px_rgba(7,24,45,0.06)] bg-gradient-to-b ${card.color} ${
                    card.dark ? 'text-white border-[#07182D]' : 'text-[#07182D]'
                  } transition-transform duration-300 hover:scale-105`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        card.dark ? 'bg-[#FF791F] text-white' : 'bg-[#DDF2FF] text-[#0756A6]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#FF791F] text-white flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h3 className="font-bold text-sm">{card.title}</h3>
                  <p className={`text-xs mt-1 ${card.dark ? 'text-white/75' : 'text-[#52657A]'}`}>
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section className="py-16 bg-[#F4F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF791F]/15 text-[#FF791F] mb-3">
              Simple Process
            </span>
            <h2 className="text-3xl font-bold text-[#07182D]">How MediCare HMS Works</h2>
            <p className="mt-2 text-sm sm:text-base text-[#52657A]">
              From booking an appointment to reviewing digital prescriptions and lab reports in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-7 border border-[#DCE6F0] shadow-[0_4px_16px_rgba(7,24,45,0.04)] hover:shadow-lg transition-shadow"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#07182D] text-[#FF791F] font-extrabold text-sm mb-5">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#07182D]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#52657A] leading-relaxed">{item.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#16A36A]">
                  <CheckCircle2 className="w-4 h-4" /> Instant Frontend Demo
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DDF2FF] text-[#0756A6] mb-3">
              Trusted Care
            </span>
            <h2 className="text-3xl font-bold text-[#07182D]">What Patients &amp; Doctors Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-[#F4F8FC] rounded-2xl p-6 border border-[#DCE6F0] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#FF791F] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FF791F]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#14213D] leading-relaxed italic">"{t.quote}"</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#DCE6F0]">
                  <p className="text-sm font-bold text-[#07182D]">{t.name}</p>
                  <p className="text-xs text-[#52657A]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
