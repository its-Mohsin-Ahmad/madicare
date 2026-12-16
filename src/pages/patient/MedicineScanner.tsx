import React, { useState, useEffect } from 'react';
import {
  Camera, Barcode, ScanText, AlertCircle, CheckCircle2,
  Cpu, FileText, Search,
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Tabs, FileUploader } from '../../components/common/Misc';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Select } from '../../components/forms';
import { useApp } from '../../context/AppContext';

const AI_API_BASE = import.meta.env.VITE_AI_API_URL || 'http://localhost:8000';

export const MedicineScanner: React.FC = () => {
  const { showToast } = useApp();
  const [mode, setMode] = useState('medicine');
  const [docType, setDocType] = useState('prescription');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [health, setHealth] = useState<any>(null);
  const [scanResult, setScanResult] = useState<any>(null);

  useEffect(() => {
    fetch(`${AI_API_BASE}/api/health`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setHealth(data))
      .catch(() => setHealth(null));
  }, []);

  const handleUpload = async (file: File) => {
    setLoading(true);
    setError(null);
    setScanResult(null);

    const formData = new FormData();
    formData.append('file', file);

    let endpoint = `${AI_API_BASE}/api/medicine/scan`;
    if (mode === 'ocr') {
      endpoint = `${AI_API_BASE}/api/ocr/extract`;
      formData.append('document_type', docType);
    } else if (mode === 'barcode') {
      endpoint = `${AI_API_BASE}/api/barcode/scan`;
    }

    try {
      const resp = await fetch(endpoint, { method: 'POST', body: formData });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.detail || 'Processing failed');
      }
      setScanResult(data);
      showToast('AI processing completed', 'success');
    } catch (err: any) {
      const msg =
        err?.message === 'Failed to fetch'
          ? `Cannot reach Python AI service at ${AI_API_BASE}. Start uvicorn app.main:app --port 8000.`
          : err?.message || 'AI service error';
      setError(msg);
      showToast('AI service unavailable or returned an error', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07182D]">AI Medicine &amp; OCR Scanner</h1>
          <p className="text-sm text-[#52657A]">
            Connected to Python FastAPI + OpenCV + PaddleOCR + YOLO + Barcode service.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge
            status={health ? 'AI Service Online' : 'AI Service Offline'}
            variant={health ? 'success' : 'error'}
          />
        </div>
      </div>

      <Tabs
        activeTab={mode}
        onChange={(t) => {
          setMode(t);
          setScanResult(null);
          setError(null);
        }}
        tabs={[
          { id: 'medicine', label: 'Medicine Scanner', icon: <Camera className="w-4 h-4" /> },
          { id: 'ocr', label: 'Document OCR', icon: <ScanText className="w-4 h-4" /> },
          { id: 'barcode', label: 'Barcode / QR', icon: <Barcode className="w-4 h-4" /> },
        ]}
      />

      {error && (
        <Card className="border-l-4 border-l-[#DC3545] bg-[#DC3545]/5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#DC3545] shrink-0 mt-0.5" />
          <div className="text-sm text-[#DC3545]">
            <p className="font-bold">AI Processing Error</p>
            <p>{error}</p>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <Card className="space-y-4">
            {mode === 'ocr' && (
              <Select
                label="Document Type"
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                options={[
                  { value: 'prescription', label: 'Medical Prescription' },
                  { value: 'lab_report', label: 'Laboratory Report' },
                  { value: 'general', label: 'General Medical Document' },
                ]}
              />
            )}

            <FileUploader
              label={loading ? 'Processing with Python AI...' : 'Upload Image or PDF (JPG, PNG, PDF)'}
              onFileSelect={(file) => handleUpload(file)}
            />

            {loading && (
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0756A6]">
                <Cpu className="w-4 h-4 animate-spin" /> Running OpenCV, OCR &amp; Detection...
              </div>
            )}
          </Card>
        </div>

        <div className="lg:col-span-7">
          {!scanResult ? (
            <Card className="h-full flex flex-col items-center justify-center text-center py-12 text-[#52657A]">
              <Search className="w-10 h-10 text-[#0756A6] mb-3" />
              <p className="font-bold text-[#07182D]">No Scan Result Yet</p>
              <p className="text-xs mt-1 max-w-sm">
                Upload a medicine package, barcode, or medical document to run real AI processing.
              </p>
            </Card>
          ) : (
            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#07182D] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#16A36A]" /> Processing Result
                </h2>
                {scanResult.processing_time_ms && (
                  <span className="text-xs text-[#52657A]">{scanResult.processing_time_ms} ms</span>
                )}
              </div>

              {scanResult.barcode && (
                <div className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] text-sm">
                  <strong>Barcode:</strong>{' '}
                  {scanResult.barcode.found
                    ? `${scanResult.barcode.value} (${scanResult.barcode.format})`
                    : 'No barcode detected'}
                </div>
              )}

              {(scanResult.raw_text || scanResult.ocr?.raw_text) && (
                <div>
                  <p className="text-xs font-bold uppercase text-[#52657A] mb-1 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" /> Extracted OCR Text
                  </p>
                  <pre className="p-3 rounded-xl bg-[#07182D] text-white text-xs overflow-x-auto whitespace-pre-wrap">
                    {scanResult.raw_text || scanResult.ocr?.raw_text || 'No text detected'}
                  </pre>
                </div>
              )}

              {scanResult.matches && (
                <div>
                  <p className="text-xs font-bold uppercase text-[#52657A] mb-2">
                    Database Matches ({scanResult.matches.length})
                  </p>
                  {scanResult.matches.length === 0 ? (
                    <p className="text-xs text-[#52657A]">
                      No matching medicine found in configured database. Manual review required.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {scanResult.matches.map((m: any) => (
                        <div key={m.medicine_id} className="p-3 rounded-xl bg-[#F4F8FC] border border-[#DCE6F0] text-sm">
                          <div className="flex items-center justify-between">
                            <strong>{m.brand_name} ({m.strength})</strong>
                            <StatusBadge status={`${m.confidence_level} (${m.score})`} />
                          </div>
                          <p className="text-xs text-[#52657A] mt-1">
                            {m.generic_name} • {m.manufacturer}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2">
                <Button size="sm" onClick={() => setScanResult(null)}>
                  Clear Result
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
