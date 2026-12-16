import React, { useState } from 'react';
import { PATIENTS } from '../../data/patients';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/forms';
import { useApp } from '../../context/AppContext';

export const PatientProfile: React.FC = () => {
  const [profile, setProfile] = useState(PATIENTS[0]);
  const [editing, setEditing] = useState(false);
  const { showToast } = useApp();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setEditing(false);
    showToast('Patient profile updated (Local Demo State)', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-[#07182D]">My Profile</h1>
        <Button size="sm" onClick={() => setEditing(!editing)}>
          {editing ? 'Cancel Editing' : 'Edit Profile'}
        </Button>
      </div>

      <Card>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="flex items-center gap-4 pb-6 border-b border-[#DCE6F0]">
            <img src={profile.avatar} alt={profile.name} className="w-20 h-20 rounded-2xl object-cover" />
            <div>
              <h2 className="text-xl font-bold text-[#07182D]">{profile.name}</h2>
              <p className="text-sm text-[#52657A]">{profile.id} • Blood Group: <strong className="text-[#DC3545]">{profile.bloodGroup}</strong></p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Input label="Full Name" value={profile.name} disabled={!editing} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
            <Input label="Date of Birth" type="date" value={profile.dob} disabled={!editing} onChange={(e) => setProfile({ ...profile, dob: e.target.value })} />
            <Input label="Gender" value={profile.gender} disabled={!editing} onChange={(e) => setProfile({ ...profile, gender: e.target.value as any })} />
            <Input label="Phone" value={profile.phone} disabled={!editing} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
            <Input label="Email" value={profile.email} disabled={!editing} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
            <Input label="Emergency Contact" value={profile.emergencyContact} disabled={!editing} onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })} />
          </div>

          <Input label="Address" value={profile.address} disabled={!editing} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
              <p className="text-xs font-bold uppercase text-[#52657A]">Allergies</p>
              <p className="text-sm font-medium text-[#07182D] mt-1">{profile.allergies.join(', ')}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
              <p className="text-xs font-bold uppercase text-[#52657A]">Existing Conditions</p>
              <p className="text-sm font-medium text-[#07182D] mt-1">{profile.conditions.join(', ')}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
              <p className="text-xs font-bold uppercase text-[#52657A]">Previous Surgeries</p>
              <p className="text-sm font-medium text-[#07182D] mt-1">{profile.surgeries.join(', ')}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0]">
              <p className="text-xs font-bold uppercase text-[#52657A]">Current Medications</p>
              <p className="text-sm font-medium text-[#07182D] mt-1">{profile.medications.join(', ')}</p>
            </div>
          </div>

          {editing && (
            <div className="flex justify-end">
              <Button type="submit">Save Changes</Button>
            </div>
          )}
        </form>
      </Card>
    </div>
  );
};
