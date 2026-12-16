import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Award, Clock, DollarSign, CalendarCheck } from 'lucide-react';
import { DOCTORS } from '../../data/doctors';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';

export const DoctorDetailsPage: React.FC = () => {
  const { id } = useParams();
  const doctor = DOCTORS.find((d) => d.id === id) || DOCTORS[0];
  const [selectedSlot, setSelectedSlot] = useState(doctor.slots[0]);
  const { addAppointment } = useApp();

  const handleQuickBook = () => {
    addAppointment({
      patientId: 'PAT-2041',
      patientName: 'Alex Morgan',
      doctorId: doctor.id,
      doctorName: doctor.name,
      department: doctor.department,
      date: '2026-12-20',
      time: selectedSlot,
      type: 'In-Person',
      status: 'Pending',
      symptoms: 'Booked from Doctor Profile (Demo)',
    });
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-6">
      <Link to="/doctors">
        <Button size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Directory
        </Button>
      </Link>

      <Card>
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-32 h-32 rounded-2xl object-cover border border-[#DCE6F0] shrink-0"
          />
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <StatusBadge status={doctor.availability} />
              <span className="inline-flex items-center gap-1 text-sm font-bold text-[#FF791F]">
                <Star className="w-4 h-4 fill-[#FF791F]" /> {doctor.rating} ({doctor.patientsCount}+ patients)
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#07182D]">{doctor.name}</h1>
            <p className="text-sm font-semibold text-[#0756A6]">
              {doctor.specialization} • {doctor.department}
            </p>
            <p className="text-sm text-[#52657A] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#FF791F]" /> {doctor.qualifications}
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-sm text-[#14213D]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0756A6]" /> {doctor.experienceYears} Years Experience
              </span>
              <span className="inline-flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-[#16A36A]" /> Consultation Fee: ${doctor.fee}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[#DCE6F0]">
          <h2 className="text-lg font-bold text-[#07182D] mb-2">Biography</h2>
          <p className="text-sm text-[#52657A] leading-relaxed">{doctor.bio}</p>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold text-[#07182D] mb-4">Available Days &amp; Time Slots</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {doctor.availableDays.map((day) => (
            <span
              key={day}
              className="px-3 py-1 rounded-lg bg-[#EAF2F9] text-[#07182D] text-xs font-bold"
            >
              {day}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {doctor.slots.map((slot) => (
            <Button
              key={slot}
              size="sm"
              onClick={() => setSelectedSlot(slot)}
              className={selectedSlot === slot ? 'ring-2 ring-[#07182D] ring-offset-1' : 'opacity-80'}
            >
              {slot}
            </Button>
          ))}
        </div>
        <Button
          size="lg"
          leftIcon={<CalendarCheck className="w-4 h-4" />}
          onClick={handleQuickBook}
        >
          Book {selectedSlot} Slot (Demo)
        </Button>
      </Card>
    </div>
  );
};
