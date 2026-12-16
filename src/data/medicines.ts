export interface Medicine {
  id: string;
  name: string;
  brand: string;
  genericName: string;
  activeIngredients: string;
  strength: string;
  dosageForm: string;
  manufacturer: string;
  barcode: string;
  confidence: number;
  category: string;
}

export const MEDICINES: Medicine[] = [
  {
    id: 'MED-001',
    name: 'Amoxil 500mg',
    brand: 'Amoxil',
    genericName: 'Amoxicillin',
    activeIngredients: 'Amoxicillin Trihydrate',
    strength: '500 mg',
    dosageForm: 'Capsule',
    manufacturer: 'GlaxoSmithKline',
    barcode: '8901234567890',
    confidence: 98.4,
    category: 'Antibiotic',
  },
  {
    id: 'MED-002',
    name: 'Lipitor 20mg',
    brand: 'Lipitor',
    genericName: 'Atorvastatin Calcium',
    activeIngredients: 'Atorvastatin',
    strength: '20 mg',
    dosageForm: 'Film-Coated Tablet',
    manufacturer: 'Pfizer Inc.',
    barcode: '8909876543210',
    confidence: 97.1,
    category: 'Cardiovascular',
  },
  {
    id: 'MED-003',
    name: 'Glucophage 500mg',
    brand: 'Glucophage',
    genericName: 'Metformin Hydrochloride',
    activeIngredients: 'Metformin HCl',
    strength: '500 mg',
    dosageForm: 'Tablet',
    manufacturer: 'Merck Healthcare',
    barcode: '8904561237894',
    confidence: 96.8,
    category: 'Endocrinology',
  },
  {
    id: 'MED-004',
    name: 'Panadol Extra',
    brand: 'Panadol',
    genericName: 'Paracetamol + Caffeine',
    activeIngredients: 'Acetaminophen 500mg, Caffeine 65mg',
    strength: '500 mg / 65 mg',
    dosageForm: 'Tablet',
    manufacturer: 'Haleon',
    barcode: '8907778889991',
    confidence: 99.1,
    category: 'Analgesic',
  },
];
