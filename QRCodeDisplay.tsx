import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Share2 } from 'lucide-react-native';
import { MedicalInfo, EmergencyContact } from '@/types';
import { getMedicalInfo, getEmergencyContacts } from '@/utils/storage';

interface QRCodeDisplayProps {
  language: 'en' | 'hi';
}

export default function QRCodeDisplay({ language }: QRCodeDisplayProps) {
  const [qrData, setQrData] = useState<string>('');
  const [medicalInfo, setMedicalInfo] = useState<MedicalInfo | null>(null);

  useEffect(() => {
    loadQRData();
  }, [language]);

  const loadQRData = async () => {
    try {
      const medical = await getMedicalInfo();
      const contacts = await getEmergencyContacts();
      
      if (!medical) {
        setQrData('No medical information available. Please add your medical details.');
        return;
      }

      setMedicalInfo(medical);
      
      const primaryContact = contacts.find(c => c.isPrimary);
      
      const qrContent = {
        type: 'EMERGENCY_CARD',
        name: medical.name || 'Not specified',
        age: medical.age || 'Not specified',
        bloodType: medical.bloodType || 'Not specified',
        allergies: medical.allergies || 'None',
        medications: medical.medications || 'None',
        chronicConditions: medical.chronicConditions || 'None',
        emergencyContact: primaryContact ? {
          name: primaryContact.name,
          phone: primaryContact.phone,
          relationship: primaryContact.relationship,
        } : null,
        generated: new Date().toISOString(),
        language: language,
      };
      
      setQrData(JSON.stringify(qrContent));
    } catch (error) {
      console.error('Error loading QR data:', error);
      setQrData('Error loading emergency information');
    }
  };

  const handleShare = () => {
    Alert.alert(
      'Share QR Code',
      'QR Code functionality ready. In a real app, this would save the QR image and allow sharing.',
      [{ text: 'OK' }]
    );
  };

  if (!medicalInfo) {
    return (
      <View style={styles.container}>
        <Text style={styles.noDataText}>
          {language === 'hi' 
            ? 'QR कोड जेनरेट करने के लिए मेडिकल जानकारी जोड़ें'
            : 'Add medical information to generate QR code'
          }
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {language === 'hi' ? 'आपातकालीन QR कोड' : 'Emergency QR Code'}
      </Text>
      
      <View style={styles.qrContainer}>
        <QRCode
          value={qrData}
          size={200}
          color="#000000"
          backgroundColor="#FFFFFF"
        />
      </View>
      
      <Text style={styles.instructions}>
        {language === 'hi' 
          ? 'यह QR कोड आपकी आपातकालीन जानकारी दिखाता है'
          : 'This QR code contains your emergency information'
        }
      </Text>
      
      <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
        <Share2 size={20} color="#FFFFFF" />
        <Text style={styles.shareButtonText}>
          {language === 'hi' ? 'साझा करें' : 'Share QR'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  qrContainer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    marginBottom: 16,
  },
  instructions: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  shareButton: {
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  noDataText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    padding: 40,
    lineHeight: 24,
  },
});