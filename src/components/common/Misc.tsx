import React, { useState } from 'react';
import { Search, ChevronDown, Upload, FileText, Inbox } from 'lucide-react';
import { Button } from './Button';

/* ---- Tabs ---- */
interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}
interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
}
export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange }) => (
  <div className="flex flex-wrap gap-2 border-b border-[#DCE6F0] pb-3">
    {tabs.map((tab) => {
      const active = tab.id === activeTab;
      return (
        <Button
          key={tab.id}
          size="sm"
          onClick={() => onChange(tab.id)}
          leftIcon={tab.icon}
          className={active ? 'ring-2 ring-[#07182D] ring-offset-1' : 'opacity-80'}
        >
          {tab.label}
        </Button>
      );
    })}
  </div>
);

/* ---- Accordion ---- */
interface AccordionItem {
  id: string;
  title: string;
  content: string;
}
export const Accordion: React.FC<{ items: AccordionItem[] }> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-[#DCE6F0] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full px-5 py-4 flex items-center justify-between text-left font-semibold text-[#07182D] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#FF791F] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-sm text-[#52657A] leading-relaxed border-t border-[#DCE6F0]/60">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ---- SearchBar ---- */
interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}
export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
}) => (
  <div className={`relative ${className}`}>
    <Search className="w-4 h-4 text-[#52657A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full pl-10 pr-4 py-2.5 rounded-[10px] border border-[#DCE6F0] bg-white text-sm text-[#14213D] placeholder:text-[#9AA9B8] focus:outline-none focus:ring-2 focus:ring-[#168BEB]/30 focus:border-[#0756A6]"
    />
  </div>
);

/* ---- FileUploader ---- */
interface FileUploaderProps {
  label?: string;
  accept?: string;
  onFileSelect: (file: File, previewUrl: string | null) => void;
}
export const FileUploader: React.FC<FileUploaderProps> = ({
  label = 'Upload Document or Image',
  accept = 'image/*,.pdf',
  onFileSelect,
}) => {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      onFileSelect(file, url);
    } else {
      onFileSelect(file, null);
    }
  };

  return (
    <label className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-[#DCE6F0] rounded-2xl bg-[#F4F8FC] hover:border-[#FF791F] hover:bg-[#DDF2FF]/30 transition-colors cursor-pointer">
      <div className="w-12 h-12 rounded-full bg-[#FF791F]/15 text-[#FF791F] flex items-center justify-center mb-3">
        <Upload className="w-6 h-6" />
      </div>
      <p className="text-sm font-semibold text-[#07182D]">{label}</p>
      <p className="text-xs text-[#52657A] mt-1">
        {fileName ? (
          <span className="inline-flex items-center gap-1 text-[#16A36A] font-medium">
            <FileText className="w-3.5 h-3.5" /> {fileName}
          </span>
        ) : (
          'Click to browse PNG, JPG, or PDF (Demo frontend preview)'
        )}
      </p>
      <input type="file" accept={accept} onChange={handleChange} className="hidden" />
    </label>
  );
};

/* ---- Skeleton ---- */
export const Skeleton: React.FC<{ className?: string }> = ({ className = 'h-6 w-full' }) => (
  <div className={`animate-pulse bg-[#EAF2F9] rounded-lg ${className}`} />
);

/* ---- EmptyState ---- */
interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}
export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white rounded-2xl border border-[#DCE6F0]">
    <div className="w-14 h-14 rounded-2xl bg-[#DDF2FF] text-[#0756A6] flex items-center justify-center mb-4">
      <Inbox className="w-7 h-7" />
    </div>
    <h4 className="text-base font-bold text-[#07182D]">{title}</h4>
    <p className="text-sm text-[#52657A] mt-1 max-w-md">{description}</p>
    {actionLabel && onAction && (
      <div className="mt-4">
        <Button size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      </div>
    )}
  </div>
);
