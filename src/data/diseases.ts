export interface Disease {
  id: string;
  name: string;
  category: string;
  overview: string;
  causes: string[];
  symptoms: string[];
  riskFactors: string[];
  prevention: string[];
  treatment: string;
  seekAttention: string;
  status: 'Published' | 'Under Review' | 'Draft';
}

export const DISEASES: Disease[] = [
  {
    id: 'DIS-01',
    name: 'Hypertension (High Blood Pressure)',
    category: 'Cardiovascular',
    overview: 'Hypertension is a common condition in which the long-term force of the blood against your artery walls is high enough that it may eventually cause health problems.',
    causes: ['High sodium intake', 'Chronic stress', 'Genetic predisposition', 'Kidney disease'],
    symptoms: ['Often asymptomatic', 'Morning headaches', 'Shortness of breath', 'Nosebleeds (severe cases)'],
    riskFactors: ['Age over 45', 'Obesity', 'Sedentary lifestyle', 'Family history'],
    prevention: ['Reduce dietary salt', 'Exercise 150 min/week', 'Maintain healthy weight', 'Limit alcohol'],
    treatment: 'Lifestyle modifications combined with antihypertensive medications such as ACE inhibitors, beta-blockers, or calcium channel blockers.',
    seekAttention: 'Seek immediate medical care if blood pressure exceeds 180/120 mmHg or if accompanied by chest pain, vision changes, or numbness.',
    status: 'Published',
  },
  {
    id: 'DIS-02',
    name: 'Type 2 Diabetes Mellitus',
    category: 'Endocrinology',
    overview: 'A chronic metabolic disorder affecting how the body processes blood sugar (glucose), characterized by insulin resistance.',
    causes: ['Insulin resistance', 'Insufficient insulin production', 'Genetic and environmental factors'],
    symptoms: ['Increased thirst', 'Frequent urination', 'Unexplained fatigue', 'Blurred vision'],
    riskFactors: ['Overweight or obesity', 'Physical inactivity', 'Family history of diabetes'],
    prevention: ['Balanced low-glycemic diet', 'Regular physical activity', 'Routine HbA1c screening'],
    treatment: 'Dietary management, regular exercise, blood glucose monitoring, and medications like Metformin or GLP-1 receptor agonists.',
    seekAttention: 'Seek urgent care for signs of severe hypoglycemia (confusion, shakiness) or diabetic ketoacidosis.',
    status: 'Published',
  },
  {
    id: 'DIS-03',
    name: 'Bronchial Asthma',
    category: 'Respiratory',
    overview: 'A condition in which your airways narrow and swell and may produce extra mucus, making breathing difficult.',
    causes: ['Airborne allergens', 'Respiratory infections', 'Cold air', 'Air pollutants'],
    symptoms: ['Shortness of breath', 'Chest tightness', 'Wheezing when exhaling', 'Coughing attacks'],
    riskFactors: ['Allergies', 'Family history of asthma', 'Occupational irritants'],
    prevention: ['Identify and avoid triggers', 'Get vaccinated for influenza', 'Follow an asthma action plan'],
    treatment: 'Quick-relief inhalers (bronchodilators) and long-term control medications such as inhaled corticosteroids.',
    seekAttention: 'Seek emergency care if shortness of breath worsens rapidly or quick-relief inhalers do not help.',
    status: 'Published',
  },
  {
    id: 'DIS-04',
    name: 'Migraine',
    category: 'Neurology',
    overview: 'A neurological condition that can cause severe throbbing pain or a pulsing sensation, usually on one side of the head.',
    causes: ['Neurochemical imbalances', 'Hormonal changes', 'Certain foods or additives', 'Sleep disruption'],
    symptoms: ['Throbbing headache', 'Sensitivity to light and sound', 'Nausea', 'Visual aura'],
    riskFactors: ['Family history', 'Age (peaks in 30s)', 'Hormonal fluctuations'],
    prevention: ['Maintain consistent sleep schedule', 'Stay hydrated', 'Manage stress'],
    treatment: 'Pain-relieving medications (triptans, NSAIDs) and preventive therapies.',
    seekAttention: 'Seek immediate care for a sudden, severe "thunderclap" headache or headache with fever and stiff neck.',
    status: 'Published',
  },
];
