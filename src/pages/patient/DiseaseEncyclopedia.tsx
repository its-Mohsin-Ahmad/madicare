import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { type Disease } from '../../data/diseases';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { SearchBar } from '../../components/common/Misc';
import { Modal } from '../../components/common/Modal';
import { Select } from '../../components/forms';

export const DiseaseEncyclopedia: React.FC = () => {
  const { diseases } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<Disease | null>(null);

  const categories = ['All', ...Array.from(new Set(diseases.map((d) => d.category)))];
  const filtered = diseases.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || d.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07182D]">Disease Encyclopedia</h1>
        <p className="text-sm text-[#52657A]">
          Sample medical reference content for frontend demonstration only.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search conditions..." className="flex-1" />
        <div className="w-full sm:w-52">
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={categories.map((c) => ({ value: c, label: c }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((d) => (
          <Card key={d.id} hover className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#0756A6] mb-1">
                <BookOpen className="w-4 h-4" /> {d.category}
              </div>
              <h2 className="text-lg font-bold text-[#07182D]">{d.name}</h2>
              <p className="text-sm text-[#52657A] mt-2 line-clamp-2">{d.overview}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#DCE6F0]">
              <Button size="sm" onClick={() => setSelected(d)}>
                Read Full Details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''} size="lg">
        {selected && (
          <div className="space-y-4 text-sm text-[#14213D]">
            <p><strong>Overview:</strong> {selected.overview}</p>
            <div>
              <strong>Causes:</strong>
              <ul className="list-disc pl-5 text-[#52657A] mt-1">
                {selected.causes.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div>
              <strong>Symptoms:</strong>
              <ul className="list-disc pl-5 text-[#52657A] mt-1">
                {selected.symptoms.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div>
              <strong>Risk Factors:</strong>
              <ul className="list-disc pl-5 text-[#52657A] mt-1">
                {selected.riskFactors.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
            <div>
              <strong>Prevention:</strong>
              <ul className="list-disc pl-5 text-[#52657A] mt-1">
                {selected.prevention.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <p><strong>General Treatment:</strong> {selected.treatment}</p>
            <div className="p-3 rounded-xl bg-[#DC3545]/10 border border-[#DC3545]/25 text-[#DC3545]">
              <strong>When to seek medical attention:</strong> {selected.seekAttention}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
