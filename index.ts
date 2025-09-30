export interface MedicalInfo {
  name: string;
  age: string;
  gender: string;
  bloodType: string;
  allergies: string;
  medications: string;
  chronicConditions: string;
  additionalNotes: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  isPrimary: boolean;
}

export interface EmergencyNumber {
  id: string;
  name: string;
  nameHindi: string;
  number: string;
  category: 'national' | 'state' | 'custom';
}

export interface AppSettings {
  language: 'en' | 'hi';
  theme: 'light' | 'dark';
  enableVoiceActivation: boolean;
}