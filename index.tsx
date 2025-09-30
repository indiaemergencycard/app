import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EmergencyButton from '@/components/EmergencyButton';
import QRCodeDisplay from '@/components/QRCodeDisplay';
import { INDIA_EMERGENCY_NUMBERS } from '@/utils/emergencyNumbers';
import { getAppSettings, getEmergencyContacts, getMedicalInfo } from '@/utils/storage';
import { AppSettings, EmergencyContact, MedicalInfo } from '@/types';

export default function EmergencyScreen() {
  const [settings, setSettings] = useState<AppSettings>({
    language: 'en',
    theme: 'light',
    enableVoiceActivation: false,
  });
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [medicalInfo, setMedicalInfo] = useState<MedicalInfo | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [appSettings, emergencyContacts, medical] = await Promise.all([
        getAppSettings(),
        getEmergencyContacts(),
        getMedicalInfo(),
      ]);
      
      setSettings(appSettings);
      setContacts(emergencyContacts);
      setMedicalInfo(medical);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const primaryContacts = contacts.filter(c => c.isPrimary).slice(0, 2);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {settings.language === 'hi' ? 'आपातकालीन सहायता' : 'Emergency Help'}
          </Text>
          <Text style={styles.subtitle}>
            {settings.language === 'hi' 
              ? 'तुरंत सहायता के लिए नीचे दिए गए नंबर पर कॉल करें'
              : 'Tap any number below for immediate assistance'
            }
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {settings.language === 'hi' ? 'प्राथमिक आपातकालीन नंबर' : 'Primary Emergency Numbers'}
          </Text>
          
          {/* Most critical numbers first */}
          <EmergencyButton
            name="Emergency Services"
            nameHindi="आपातकालीन सेवाएं"
            number="112"
            language={settings.language}
            variant="primary"
          />
          
          <EmergencyButton
            name="Police"
            nameHindi="पुलिस"
            number="100"
            language={settings.language}
            variant="primary"
          />
          
          <EmergencyButton
            name="Ambulance"
            nameHindi="एम्बुलेंस"
            number="102"
            language={settings.language}
            variant="primary"
          />
        </View>

        {primaryContacts.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {settings.language === 'hi' ? 'आपके आपातकालीन संपर्क' : 'Your Emergency Contacts'}
            </Text>
            
            {primaryContacts.map((contact) => (
              <EmergencyButton
                key={contact.id}
                name={`${contact.name} (${contact.relationship})`}
                number={contact.phone}
                language={settings.language}
                variant="secondary"
              />
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {settings.language === 'hi' ? 'अन्य आपातकालीन नंबर' : 'Other Emergency Numbers'}
          </Text>
          
          {INDIA_EMERGENCY_NUMBERS.filter(num => !['112', '100', '102'].includes(num.number)).map((number) => (
            <EmergencyButton
              key={number.id}
              name={number.name}
              nameHindi={number.nameHindi}
              number={number.number}
              language={settings.language}
              variant="secondary"
            />
          ))}
        </View>

        <View style={styles.qrSection}>
          <QRCodeDisplay language={settings.language} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {settings.language === 'hi'
              ? 'सभी डेटा आपके डिवाइस में सुरक्षित रूप से संग्रहीत है'
              : 'All data is securely stored on your device'
            }
          </Text>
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
    backgroundColor: '#DC2626',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#FEE2E2',
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  qrSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});