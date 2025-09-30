import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Linking, Alert } from 'react-native';
import { Phone } from 'lucide-react-native';

interface EmergencyButtonProps {
  name: string;
  nameHindi?: string;
  number: string;
  language: 'en' | 'hi';
  variant?: 'primary' | 'secondary';
}

export default function EmergencyButton({ 
  name, 
  nameHindi, 
  number, 
  language, 
  variant = 'primary' 
}: EmergencyButtonProps) {
  const handleCall = async () => {
    try {
      const phoneUrl = `tel:${number}`;
      const supported = await Linking.canOpenURL(phoneUrl);
      
      if (supported) {
        await Linking.openURL(phoneUrl);
      } else {
        Alert.alert(
          'Error',
          'Unable to make phone call. Please dial manually: ' + number
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Unable to make phone call. Please dial manually: ' + number
      );
    }
  };

  const displayName = language === 'hi' && nameHindi ? nameHindi : name;
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity 
      style={[
        styles.button, 
        isPrimary ? styles.primaryButton : styles.secondaryButton
      ]} 
      onPress={handleCall}
      activeOpacity={0.8}
    >
      <Phone 
        size={24} 
        color={isPrimary ? '#FFFFFF' : '#DC2626'} 
        style={styles.icon} 
      />
      <Text style={[
        styles.buttonText,
        isPrimary ? styles.primaryButtonText : styles.secondaryButtonText
      ]}>
        {displayName}
      </Text>
      <Text style={[
        styles.numberText,
        isPrimary ? styles.primaryNumberText : styles.secondaryNumberText
      ]}>
        {number}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    padding: 20,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  primaryButton: {
    backgroundColor: '#DC2626',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#DC2626',
  },
  icon: {
    marginRight: 16,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
  },
  primaryButtonText: {
    color: '#FFFFFF',
  },
  secondaryButtonText: {
    color: '#DC2626',
  },
  numberText: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 1,
  },
  primaryNumberText: {
    color: '#FFFFFF',
  },
  secondaryNumberText: {
    color: '#DC2626',
  },
});