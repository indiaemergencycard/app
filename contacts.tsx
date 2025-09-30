import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Trash2, Star } from 'lucide-react-native';
import { EmergencyContact } from '@/types';
import { saveEmergencyContacts, getEmergencyContacts, getAppSettings } from '@/utils/storage';

export default function ContactsScreen() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [newContact, setNewContact] = useState({
    name: '',
    phone: '',
    relationship: '',
  });
  const [isAddingContact, setIsAddingContact] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [settings, emergencyContacts] = await Promise.all([
        getAppSettings(),
        getEmergencyContacts(),
      ]);
      
      setLanguage(settings.language);
      setContacts(emergencyContacts);
    } catch (error) {
      console.error('Error loading contacts:', error);
    }
  };

  const handleAddContact = async () => {
    if (!newContact.name.trim() || !newContact.phone.trim()) {
      Alert.alert(
        language === 'hi' ? 'त्रुटि' : 'Error',
        language === 'hi' 
          ? 'कृपया नाम और फ़ोन नंबर भरें'
          : 'Please fill in name and phone number',
        [{ text: 'OK' }]
      );
      return;
    }

    const contact: EmergencyContact = {
      id: Date.now().toString(),
      name: newContact.name.trim(),
      phone: newContact.phone.trim(),
      relationship: newContact.relationship.trim() || 'Contact',
      isPrimary: contacts.length === 0, // First contact is primary by default
    };

    const updatedContacts = [...contacts, contact];
    
    try {
      await saveEmergencyContacts(updatedContacts);
      setContacts(updatedContacts);
      setNewContact({ name: '', phone: '', relationship: '' });
      setIsAddingContact(false);
    } catch (error) {
      Alert.alert(
        language === 'hi' ? 'त्रुटि' : 'Error',
        language === 'hi' 
          ? 'संपर्क सेव करने में त्रुटि'
          : 'Error saving contact',
        [{ text: 'OK' }]
      );
    }
  };

  const handleDeleteContact = async (contactId: string) => {
    Alert.alert(
      language === 'hi' ? 'पुष्टि करें' : 'Confirm Delete',
      language === 'hi' 
        ? 'क्या आप इस संपर्क को हटाना चाहते हैं?'
        : 'Are you sure you want to delete this contact?',
      [
        { text: language === 'hi' ? 'रद्द करें' : 'Cancel', style: 'cancel' },
        {
          text: language === 'hi' ? 'हटाएं' : 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updatedContacts = contacts.filter(c => c.id !== contactId);
            
            try {
              await saveEmergencyContacts(updatedContacts);
              setContacts(updatedContacts);
            } catch (error) {
              Alert.alert(
                language === 'hi' ? 'त्रुटि' : 'Error',
                language === 'hi' 
                  ? 'संपर्क हटाने में त्रुटि'
                  : 'Error deleting contact',
                [{ text: 'OK' }]
              );
            }
          },
        },
      ]
    );
  };

  const handleTogglePrimary = async (contactId: string) => {
    const updatedContacts = contacts.map(contact => ({
      ...contact,
      isPrimary: contact.id === contactId ? !contact.isPrimary : contact.isPrimary,
    }));

    try {
      await saveEmergencyContacts(updatedContacts);
      setContacts(updatedContacts);
    } catch (error) {
      Alert.alert(
        language === 'hi' ? 'त्रुटि' : 'Error',
        language === 'hi' 
          ? 'संपर्क अपडेट करने में त्रुटि'
          : 'Error updating contact',
        [{ text: 'OK' }]
      );
    }
  };

  const labels = {
    en: {
      title: 'Emergency Contacts',
      subtitle: 'Add trusted contacts for emergency situations',
      addContact: 'Add New Contact',
      name: 'Name',
      phone: 'Phone Number',
      relationship: 'Relationship',
      save: 'Save Contact',
      cancel: 'Cancel',
      noContacts: 'No emergency contacts added yet',
      primary: 'Primary Contact',
      placeholders: {
        name: 'Contact name',
        phone: 'Phone number',
        relationship: 'Relationship (e.g., Spouse, Parent)',
      },
    },
    hi: {
      title: 'आपातकालीन संपर्क',
      subtitle: 'आपातकालीन स्थितियों के लिए विश्वसनीय संपर्क जोड़ें',
      addContact: 'नया संपर्क जोड़ें',
      name: 'नाम',
      phone: 'फ़ोन नंबर',
      relationship: 'रिश्ता',
      save: 'संपर्क सेव करें',
      cancel: 'रद्द करें',
      noContacts: 'अभी तक कोई आपातकालीन संपर्क नहीं जोड़ा गया',
      primary: 'प्राथमिक संपर्क',
      placeholders: {
        name: 'संपर्क का नाम',
        phone: 'फ़ोन नंबर',
        relationship: 'रिश्ता (जैसे पति/पत्नी, माता-पिता)',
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

        {contacts.length === 0 ? (
          <View style={styles.noContactsContainer}>
            <Text style={styles.noContactsText}>{t.noContacts}</Text>
          </View>
        ) : (
          <View style={styles.contactsList}>
            {contacts.map((contact) => (
              <View key={contact.id} style={styles.contactCard}>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  <Text style={styles.contactPhone}>{contact.phone}</Text>
                  <Text style={styles.contactRelationship}>{contact.relationship}</Text>
                </View>
                
                <View style={styles.contactActions}>
                  <TouchableOpacity
                    style={[styles.actionButton, contact.isPrimary && styles.primaryButton]}
                    onPress={() => handleTogglePrimary(contact.id)}
                  >
                    <Star 
                      size={16} 
                      color={contact.isPrimary ? '#FFFFFF' : '#6B7280'} 
                      fill={contact.isPrimary ? '#FFFFFF' : 'transparent'}
                    />
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => handleDeleteContact(contact.id)}
                  >
                    <Trash2 size={16} color="#DC2626" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {isAddingContact ? (
          <View style={styles.addContactForm}>
            <Text style={styles.formTitle}>{t.addContact}</Text>
            
            <TextInput
              style={styles.input}
              value={newContact.name}
              onChangeText={(value) => setNewContact(prev => ({ ...prev, name: value }))}
              placeholder={t.placeholders.name}
              placeholderTextColor="#9CA3AF"
            />
            
            <TextInput
              style={styles.input}
              value={newContact.phone}
              onChangeText={(value) => setNewContact(prev => ({ ...prev, phone: value }))}
              placeholder={t.placeholders.phone}
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
            />
            
            <TextInput
              style={styles.input}
              value={newContact.relationship}
              onChangeText={(value) => setNewContact(prev => ({ ...prev, relationship: value }))}
              placeholder={t.placeholders.relationship}
              placeholderTextColor="#9CA3AF"
            />
            
            <View style={styles.formButtons}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => {
                  setIsAddingContact(false);
                  setNewContact({ name: '', phone: '', relationship: '' });
                }}
              >
                <Text style={styles.cancelButtonText}>{t.cancel}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleAddContact}
              >
                <Text style={styles.saveButtonText}>{t.save}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setIsAddingContact(true)}
          >
            <Plus size={20} color="#FFFFFF" />
            <Text style={styles.addButtonText}>{t.addContact}</Text>
          </TouchableOpacity>
        )}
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
  noContactsContainer: {
    padding: 40,
    alignItems: 'center',
  },
  noContactsText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  contactsList: {
    padding: 20,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 16,
    color: '#DC2626',
    marginBottom: 2,
  },
  contactRelationship: {
    fontSize: 14,
    color: '#6B7280',
  },
  contactActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  primaryButton: {
    backgroundColor: '#DC2626',
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
  },
  addContactForm: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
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
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
    marginBottom: 12,
  },
  formButtons: {
    flexDirection: 'row',
    marginTop: 8,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  saveButton: {
    backgroundColor: '#DC2626',
    marginLeft: 8,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  addButton: {
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    padding: 18,
    borderRadius: 12,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
});