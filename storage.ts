import AsyncStorage from '@react-native-async-storage/async-storage';
import CryptoJS from 'crypto-js';
import { MedicalInfo, EmergencyContact, AppSettings } from '@/types';

const SECRET_KEY = 'EMERGENCY_CARD_SECRET_2024';

const encrypt = (data: string): string => {
  return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
};

const decrypt = (encryptedData: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};

export const StorageKeys = {
  MEDICAL_INFO: 'medical_info',
  EMERGENCY_CONTACTS: 'emergency_contacts',
  APP_SETTINGS: 'app_settings',
  CUSTOM_NUMBERS: 'custom_numbers',
};

export const saveMedicalInfo = async (medicalInfo: MedicalInfo): Promise<void> => {
  const encrypted = encrypt(JSON.stringify(medicalInfo));
  await AsyncStorage.setItem(StorageKeys.MEDICAL_INFO, encrypted);
};

export const getMedicalInfo = async (): Promise<MedicalInfo | null> => {
  try {
    const encrypted = await AsyncStorage.getItem(StorageKeys.MEDICAL_INFO);
    if (!encrypted) return null;
    
    const decrypted = decrypt(encrypted);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Error retrieving medical info:', error);
    return null;
  }
};

export const saveEmergencyContacts = async (contacts: EmergencyContact[]): Promise<void> => {
  const encrypted = encrypt(JSON.stringify(contacts));
  await AsyncStorage.setItem(StorageKeys.EMERGENCY_CONTACTS, encrypted);
};

export const getEmergencyContacts = async (): Promise<EmergencyContact[]> => {
  try {
    const encrypted = await AsyncStorage.getItem(StorageKeys.EMERGENCY_CONTACTS);
    if (!encrypted) return [];
    
    const decrypted = decrypt(encrypted);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Error retrieving emergency contacts:', error);
    return [];
  }
};

export const saveAppSettings = async (settings: AppSettings): Promise<void> => {
  await AsyncStorage.setItem(StorageKeys.APP_SETTINGS, JSON.stringify(settings));
};

export const getAppSettings = async (): Promise<AppSettings> => {
  try {
    const settingsString = await AsyncStorage.getItem(StorageKeys.APP_SETTINGS);
    if (!settingsString) {
      const defaultSettings: AppSettings = {
        language: 'en',
        theme: 'light',
        enableVoiceActivation: false,
      };
      return defaultSettings;
    }
    
    return JSON.parse(settingsString);
  } catch (error) {
    console.error('Error retrieving app settings:', error);
    return {
      language: 'en',
      theme: 'light',
      enableVoiceActivation: false,
    };
  }
};