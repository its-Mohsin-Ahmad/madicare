import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, DollarSign, Calendar } from 'lucide-react';
import { DOCTORS } from '../../data/doctors';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SearchBar, EmptyState } from '../../components/common/Misc';
import { Select } from '../../components/forms';

export const DoctorsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [minExp, setMinExp] = useState('0');

  const departments = ['All', ...Array.from(new Set(DOCTORS.map((d) => d.department)))];

  const filtered = DOCTORS.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchesDept = department === 'All' || d.department === department;
    const matchesAvail = availability === 'All' || d.availability === availability;
    const matchesExp = d.experienceYears >= Number(minExp);
    return matchesSearch && matchesDept && matchesAvail && matchesExp;
  });

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#07182D]">Doctors Directory</h1>
        <p className="text-sm text-[#52657A] mt-1">
          Find board-certified specialists and book your consultation online.
        </p>
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search doctor or specialization..."
          />
          <Select
            label="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            options={departments.map((d) => ({ value: d, label: d }))}
          />
          <Select
            label="Availability"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            options={[
              { value: 'All', label: 'All Statuses' },
              { value: 'Available', label: 'Available' },
              { value: 'Busy', label: 'Busy' },
            ]}
          />
          <Select
            label="Experience"
            value={minExp}
            onChange={(e) => setMinExp(e.target.value)}
            options={[
              { value: '0', label: 'Any Experience' },
              { value: '10', label: '10+ Years' },
              { value: '14', label: '14+ Years' },
            ]}
          />
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          title="No doctors match your filters"
          description="Try clearing your search or selecting a different department."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearch('');
            setDepartment('All');
            setAvailability('All');
            setMinExp('0');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((doc) => (
            <Card key={doc.id} hover className="flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-4">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-[#DCE6F0]"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={doc.availability} />
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FF791F]">
                        <Star className="w-3.5 h-3.5 fill-[#FF791F]" /> {doc.rating}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#07182D] mt-1 truncate">{doc.name}</h2>
                    <p className="text-xs font-semibold text-[#0756A6]">{doc.specialization}</p>
                    <p className="text-xs text-[#52657A] mt-0.5">{doc.qualifications}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#DCE6F0] grid grid-cols-3 gap-2 text-xs text-[#52657A]">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#0756A6]" />
                    <span>{doc.experienceYears} yrs</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-[#16A36A]" />
                    <span>${doc.fee}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#FF791F]" />
                    <span>{doc.availableDays.length} days</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <Link to={`/doctors/${doc.id}`} className="flex-1">
                  <Button fullWidth size="sm">
                    View Profile
                  </Button>
                </Link>
                <Link to="/patient/book-appointment" className="flex-1">
                  <Button fullWidth size="sm">
                    Book Now
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
