import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../../components/common/Button';

const ARC_CARDS = [
  { title: 'Book Appointments', desc: 'Schedule your visit with ease.', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=400&q=80' },
  { title: 'Patient Management', desc: 'Manage patient information.', img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=400&q=80' },
  { title: 'Medical Records', desc: 'Access your health history.', img: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=400&q=80' },
  { title: 'AI Medicine Scanner', desc: 'Scan and identify medicines.', img: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=400&q=80' },
  { title: 'Disease Encyclopedia', desc: 'Explore disease information.', img: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=400&q=80', dark: true },
  { title: 'Video Consultation', desc: 'Consult doctors online.', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80' },
  { title: 'Chat with Doctor', desc: 'Connect with medical pros.', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80' },
  { title: 'Prescriptions', desc: 'Manage prescriptions easily.', img: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=400&q=80' },
  { title: 'Doctor Directory', desc: 'Find the right specialist.', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80' },
  { title: 'Health Tips', desc: 'Discover healthy insights.', img: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=400&q=80' },
  { title: 'Lab Reports', desc: 'View diagnostic reports.', img: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=400&q=80' },
  { title: 'Notifications', desc: 'Stay updated on your care.', img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=400&q=80' },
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
  const heroRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = React.useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ARC_CARDS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero GSAP text reveal & entrance animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-word', {
        y: 70,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
      })
        .from(
          '.hero-teddy',
          {
            y: 45,
            scale: 0.92,
            opacity: 0,
            duration: 0.95,
          },
          '-=0.65'
        )
        .from(
          '.hero-copy',
          {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
          },
          '-=0.55'
        );

      // Gentle floating animation for medical plus icons
      gsap.to('.hero-plus', {
        y: -10,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });

      // Endless left-moving marquee ribbon
      gsap.to('.marquee-track', {
        xPercent: -50,
        repeat: -1,
        duration: 22,
        ease: 'none',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION (70vh) */}
      <section
        ref={heroRef}
        className="relative bg-[#07182D] text-white min-h-[70vh] flex items-end pt-8 pb-0 overflow-hidden"
      >
        {/* Radial glows matching reference */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#FF791F]/12 blur-[110px]" />
          <div className="absolute top-1/3 left-1/4 w-[380px] h-[380px] rounded-full bg-[#168BEB]/15 blur-[100px]" />

          {/* Floating medical plus icons */}
          <div className="hero-plus absolute top-[26%] right-[18%] hidden md:flex items-center gap-3 opacity-45">
            <span className="text-5xl font-black text-[#168BEB] select-none">+</span>
            <span className="text-3xl font-bold text-[#168BEB]/70 mt-8 select-none">+</span>
          </div>
          <div className="hero-plus absolute bottom-[30%] left-[15%] hidden md:flex items-center gap-3 opacity-40">
            <span className="text-5xl font-black text-[#168BEB] select-none">+</span>
            <span className="text-3xl font-bold text-[#168BEB]/70 mt-6 select-none">+</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 [perspective:1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-0">
            {/* Left Column: Giant MADI (behind bear z-10) + bottom-left tagline & CTA */}
            <div className="lg:col-span-4 flex flex-col justify-between lg:h-[560px] pb-10 text-center lg:text-left relative z-10 lg:-mr-28">
              <div className="overflow-hidden">
                <h1 className="hero-word font-['Playfair_Display',serif] text-7xl sm:text-8xl lg:text-[140px] xl:text-[175px] font-black tracking-tight text-[#FF791F] leading-[0.85] select-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.5)]">
                  MADI
                </h1>
              </div>

              <div className="hero-copy space-y-4 mt-8 lg:mt-0">
                <p className="text-sm sm:text-base text-white/85 max-w-xs mx-auto lg:mx-0 leading-relaxed">
                  Your Complete Hospital
                  <br />
                  complete hospital management.
                </p>
                <div>
                  <Link to="/patient/book-appointment">
                    <Button
                      size="lg"
                      className="rounded-full pl-6 pr-3 py-2.5 text-sm font-bold"
                      rightIcon={
                        <span className="w-7 h-7 rounded-full bg-[#07182D] text-white flex items-center justify-center ml-1">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      }
                    >
                      Book a consultation
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Center Column: Transparent Teddy Bear Doctor (in front z-20 with 3D depth) */}
            <div className="lg:col-span-4 flex justify-center items-end relative z-20">
              <img
                src="/images/hero-teddy.png"
                alt="MediCare HMS Doctor Mascot"
                className="hero-teddy w-72 sm:w-80 lg:w-[460px] object-contain drop-shadow-[0_28px_55px_rgba(0,0,0,0.65)] select-none"
              />
            </div>

            {/* Right Column: Description + Giant CARE (behind bear z-10) */}
            <div className="lg:col-span-4 flex flex-col justify-between lg:h-[560px] pb-8 text-center lg:text-left relative z-10 lg:-ml-28">
              <div className="hero-copy lg:mt-28 lg:pl-16">
                <p className="text-sm sm:text-base text-white/85 max-w-xs mx-auto lg:ml-auto lg:mr-0 leading-relaxed">
                  Whether you are seeking healthcare excellence, modern operations, or comprehensive care transformation.
                </p>
              </div>
              <div className="overflow-hidden mt-6 lg:mt-0">
                <div className="hero-word font-['Playfair_Display',serif] text-7xl sm:text-8xl lg:text-[140px] xl:text-[175px] font-black tracking-tight text-[#FF791F] leading-[0.85] select-none lg:text-right drop-shadow-[0_14px_28px_rgba(0,0,0,0.5)]">
                  CARE
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Endless Orange Marquee Ribbon close to bear */}
        <div className="relative z-30 w-full bg-[#FF791F] text-[#07182D] py-3 border-y border-[#07182D]/15 -mt-3 overflow-hidden shadow-lg">
          <div className="marquee-track flex w-max items-center gap-8 font-bold text-sm sm:text-base tracking-wide whitespace-nowrap">
            {[
              'Appointment Booking',
              'AI Medicine Scanner',
              'OCR Medical Records',
              'Video Consultation',
              'Electronic Prescriptions',
              'Lab Reports',
              '24/7 Emergency Care',
              'Appointment Booking',
              'AI Medicine Scanner',
              'OCR Medical Records',
              'Video Consultation',
              'Electronic Prescriptions',
              'Lab Reports',
              '24/7 Emergency Care',
            ].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#07182D] text-lg">✸</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 3D COVERFLOW SPOTLIGHT CAROUSEL */}
      <section className="py-20 bg-[#050D1A] text-white relative overflow-hidden">
        {/* Subtle radial spotlight behind center card */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-[520px] h-[360px] rounded-full bg-[#FF791F]/20 blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 relative z-10">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF791F]/20 text-[#FF791F] mb-3">
            All-In-One Healthcare Suite
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Everything You Need in One Connected Platform
          </h2>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 h-[360px] flex items-center justify-center z-10">
          {ARC_CARDS.map((card, idx) => {
            const total = ARC_CARDS.length;
            let offset = idx - activeIdx;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const abs = Math.abs(offset);
            if (abs > 2) return null;

            const scale = offset === 0 ? 1.08 : abs === 1 ? 0.86 : 0.72;
            const translateX = offset * 210;
            const opacity = offset === 0 ? 1 : abs === 1 ? 0.75 : 0.4;
            const zIndex = offset === 0 ? 30 : abs === 1 ? 20 : 10;

            return (
              <div
                key={card.title}
                onClick={() => setActiveIdx(idx)}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className="absolute w-56 sm:w-64 h-80 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-out shadow-[0_24px_60px_rgba(0,0,0,0.75)] border border-white/15"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07182D] via-[#07182D]/30 to-transparent" />

                {/* Top badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="w-7 h-7 rounded-full bg-[#FF791F] text-white flex items-center justify-center shadow-md">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-xs text-xs font-bold text-white flex items-center gap-1">
                    4.9 <Star className="w-3 h-3 fill-[#FF791F] text-[#FF791F]" />
                  </span>
                </div>

                {/* Bottom title & subtitle */}
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <h3 className="text-base font-bold text-white leading-tight">{card.title}</h3>
                  <p className="text-xs text-white/75 mt-1">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Endless Orange Marquee Ribbon close to bear */}
        <div className="relative z-30 w-full bg-[#FF791F] text-[#07182D] py-3 border-y border-[#07182D]/15 -mt-3 overflow-hidden shadow-lg">
          <div className="marquee-track flex w-max items-center gap-8 font-bold text-sm sm:text-base tracking-wide whitespace-nowrap">
            {[
              'Appointment Booking',
              'AI Medicine Scanner',
              'OCR Medical Records',
              'Video Consultation',
              'Electronic Prescriptions',
              'Lab Reports',
              '24/7 Emergency Care',
              'Appointment Booking',
              'AI Medicine Scanner',
              'OCR Medical Records',
              'Video Consultation',
              'Electronic Prescriptions',
              'Lab Reports',
              '24/7 Emergency Care',
            ].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#07182D] text-lg">✸</span>
              </span>
            ))}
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

        {/* Endless Orange Marquee Ribbon close to bear */}
        <div className="relative z-30 w-full bg-[#FF791F] text-[#07182D] py-3 border-y border-[#07182D]/15 -mt-3 overflow-hidden shadow-lg">
          <div className="marquee-track flex w-max items-center gap-8 font-bold text-sm sm:text-base tracking-wide whitespace-nowrap">
            {[
              'Appointment Booking',
              'AI Medicine Scanner',
              'OCR Medical Records',
              'Video Consultation',
              'Electronic Prescriptions',
              'Lab Reports',
              '24/7 Emergency Care',
              'Appointment Booking',
              'AI Medicine Scanner',
              'OCR Medical Records',
              'Video Consultation',
              'Electronic Prescriptions',
              'Lab Reports',
              '24/7 Emergency Care',
            ].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#07182D] text-lg">✸</span>
              </span>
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

        {/* Endless Orange Marquee Ribbon close to bear */}
        <div className="relative z-30 w-full bg-[#FF791F] text-[#07182D] py-3 border-y border-[#07182D]/15 -mt-3 overflow-hidden shadow-lg">
          <div className="marquee-track flex w-max items-center gap-8 font-bold text-sm sm:text-base tracking-wide whitespace-nowrap">
            {[
              'Appointment Booking',
              'AI Medicine Scanner',
              'OCR Medical Records',
              'Video Consultation',
              'Electronic Prescriptions',
              'Lab Reports',
              '24/7 Emergency Care',
              'Appointment Booking',
              'AI Medicine Scanner',
              'OCR Medical Records',
              'Video Consultation',
              'Electronic Prescriptions',
              'Lab Reports',
              '24/7 Emergency Care',
            ].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#07182D] text-lg">✸</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
