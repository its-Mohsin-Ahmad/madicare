import React from 'react';
import {
  Ambulance, HeartPulse, Scissors, FlaskConical, Scan,
  Pill, BedDouble, Building2, Activity,
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';

const FACILITIES = [
  { name: 'Emergency Department', icon: Ambulance, capacity: '24/7 Trauma & Triage', status: 'Active', desc: 'Rapid-response emergency bays with direct ambulance access and critical care specialists.' },
  { name: 'Intensive Care Unit (ICU)', icon: HeartPulse, capacity: '32 Monitored Beds', status: 'Active', desc: '1:1 nursing ratio, continuous telemetry, and advanced life-support systems.' },
  { name: 'Operation Theatre', icon: Scissors, capacity: '8 Modular OTs', status: 'Active', desc: 'HEPA-filtered surgical suites for cardiac, orthopedic, and minimally invasive procedures.' },
  { name: 'Laboratory', icon: FlaskConical, capacity: 'Automated Diagnostics', status: 'Active', desc: 'High-throughput hematology, biochemistry, and microbiology lab with digital reporting.' },
  { name: 'Radiology & Imaging', icon: Scan, capacity: '3T MRI & 128-Slice CT', status: 'Active', desc: 'Digital X-ray, ultrasound, mammography, and low-dose CT scanning.' },
  { name: '24/7 Pharmacy', icon: Pill, capacity: 'Inpatient & Outpatient', status: 'Active', desc: 'Barcode-verified dispensing integrated with electronic prescriptions.' },
  { name: 'Inpatient Rooms', icon: BedDouble, capacity: '240 Private & Suite Beds', status: 'Active', desc: 'Comfortable recovery rooms with smart nurse-call and family lounge access.' },
  { name: 'Outpatient Department (OPD)', icon: Building2, capacity: '40 Consultation Suites', status: 'Active', desc: 'Streamlined check-in, digital queue management, and specialist clinics.' },
  { name: 'Diagnostic Facilities', icon: Activity, capacity: 'ECG, Echo, Endoscopy', status: 'Active', desc: 'Non-invasive cardiac, pulmonary, and gastrointestinal diagnostic center.' },
];

export const FacilitiesPage: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DDF2FF] text-[#0756A6] mb-3">
          Infrastructure
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#07182D]">Hospital Facilities</h1>
        <p className="mt-2 text-sm sm:text-base text-[#52657A]">
          Modern clinical infrastructure built for safety, comfort, and rapid diagnostics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FACILITIES.map((fac) => {
          const Icon = fac.icon;
          return (
            <Card key={fac.name} hover>
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#07182D] text-[#FF791F] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <StatusBadge status={fac.status} />
              </div>
              <h2 className="text-lg font-bold text-[#07182D]">{fac.name}</h2>
              <p className="text-xs font-semibold text-[#0756A6] mt-0.5">{fac.capacity}</p>
              <p className="mt-2 text-sm text-[#52657A] leading-relaxed">{fac.desc}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
