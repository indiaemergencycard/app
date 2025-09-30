import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Save } from 'lucide-react-native';
import { MedicalInfo } from '@/types';
import { saveMedicalInfo, getMedicalInfo, getAppSettings } from '@/utils/storage';

export default function MedicalScreen() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [medicalInfo, setMedicalInfo] = useState<MedicalInfo>({
    name: '',
    age: '',
    gender: '',
    bloodType: '',
    allergies: '',
    medications: '',
    chronicConditions: '',
    additionalNotes: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [settings, medical] = await Promise.all([
        getAppSettings(),
        getMedicalInfo(),
      ]);
      
      setLanguage(settings.language);
      
      if (medical) {
        setMedicalInfo(medical);
      }
    } catch (error) {
      console.error('Error loading medical data:', error);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      await saveMedicalInfo(medicalInfo);
      
      Alert.alert(
        language === 'hi' ? 'सफलता' : 'Success',
        language === 'hi' 
          ? 'आपकी मेडिकल जानकारी सफलतापूर्वक सेव हो गई है'
          : 'Your medical information has been saved successfully',
        [{ text: 'OK' }]
      );
    } catch (error) {
      Alert.alert(
        language === 'hi' ? 'त्रुटि' : 'Error',
        language === 'hi' 
          ? 'मेडिकल जानकारी सेव करने में त्रुटि'
          : 'Error saving medical information',
        [{ text: 'OK' }]
      );
    } finally {
      setIsSaving(false);
    }
  };

  const updateField = (field: keyof MedicalInfo, value: string) => {
    setMedicalInfo(prev => ({ ...prev, [field]: value }));
  };

  const labels = {
    en: {
      title: 'Medical Information',
      subtitle: 'Fill in your medical details for emergency situations',
      name: 'Full Name',
      age: 'Age',
      gender: 'Gender',
      bloodType: 'Blood Type',
      allergies: 'Allergies',
      medications: 'Current Medications',
      chronicConditions: 'Chronic Conditions',
      additionalNotes: 'Additional Notes',
      save: 'Save Information',
      placeholders: {
        name: 'Enter your full name',
        age: 'Enter your age',
        gender: 'Male/Female/Other',
        bloodType: 'A+, B+, AB+, O+, etc.',
        allergies: 'List any allergies or write "None"',
        medications: 'List current medications or write "None"',
        chronicConditions: 'List chronic conditions or write "None"',
        additionalNotes: 'Any additional medical information',
      },
    },
    hi: {
      title: 'मेडिकल जानकारी',
      subtitle: 'आपातकालीन स्थितियों के लिए अपनी मेडिकल जानकारी भरें',
      name: 'पूरा नाम',
      age: 'उम्र',
      gender: 'लिंग',
      bloodType: 'ब्लड ग्रुप',
      allergies: 'एलर्जी',
      medications: 'वर्तमान दवाएं',
      chronicConditions: 'पुरानी बीमारियां',
      additionalNotes: 'अतिरिक्त नोट्स',
      save: 'जानकारी सेव करें',
      placeholders: {
        name: 'अपना पूरा नाम लिखें',
        age: 'अपनी उम्र लिखें',
        gender: 'पुरुष/महिला/अन्य',
        bloodType: 'A+, B+, AB+, O+, आदि',
        allergies: 'कोई एलर्जी लिखें या "कोई नहीं" लिखें',
        medications: 'वर्तमान दवाएं लिखें या "कोई नहीं" लिखें',
        chronicConditions: 'पुरानी बीमारियां लिखें या "कोई नहीं" लिखें',
        additionalNotes: 'कोई अतिरिक्त मेडिकल जानकारी',
      },
    },
  };

  const t = labels[language];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t.name} *</Text>
            <TextInput
              style={styles.input}
              value={medicalInfo.name}
              onChangeText={(value) => updateField('name', value)}
              placeholder={t.placeholders.name}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>{t.age}</Text>
              <TextInput
                style={styles.input}
                value={medicalInfo.age}
                onChangeText={(value) => updateField('age', value)}
                placeholder={t.placeholders.age}
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
              <Text style={styles.label}>{t.gender}</Text>
              <TextInput
                style={styles.input}
                value={medicalInfo.gender}
                onChangeText={(value) => updateField('gender', value)}
                placeholder={t.placeholders.gender}
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t.bloodType} *</Text>
            <TextInput
              style={styles.input}
              value={medicalInfo.bloodType}
              onChangeText={(value) => updateField('bloodType', value)}
              placeholder={t.placeholders.bloodType}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t.allergies}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={medicalInfo.allergies}
              onChangeText={(value) => updateField('allergies', value)}
              placeholder={t.placeholders.allergies}
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t.medications}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={medicalInfo.medications}
              onChangeText={(value) => updateField('medications', value)}
              placeholder={t.placeholders.medications}
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t.chronicConditions}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={medicalInfo.chronicConditions}
              onChangeText={(value) => updateField('chronicConditions', value)}
              placeholder={t.placeholders.chronicConditions}
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t.additionalNotes}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={medicalInfo.additionalNotes}
              onChangeText={(value) => updateField('additionalNotes', value)}
              placeholder={t.placeholders.additionalNotes}
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
            />
          </View>

          <TouchableOpacity
            style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={isSaving}
          >
            <Save size={20} color="#FFFFFF" />
            <Text style={styles.saveButtonText}>
              {isSaving ? (language === 'hi' ? 'सेव हो रहा है...' : 'Saving...') : t.save}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 22,
  },
  form: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
});