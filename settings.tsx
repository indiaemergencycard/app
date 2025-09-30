import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Globe, Moon, Sun, Volume2, Info, Shield } from 'lucide-react-native';
import { AppSettings } from '@/types';
import { saveAppSettings, getAppSettings } from '@/utils/storage';

export default function SettingsScreen() {
  const [settings, setSettings] = useState<AppSettings>({
    language: 'en',
    theme: 'light',
    enableVoiceActivation: false,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const appSettings = await getAppSettings();
      setSettings(appSettings);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleSettingChange = async (key: keyof AppSettings, value: any) => {
    const updatedSettings = { ...settings, [key]: value };
    
    try {
      await saveAppSettings(updatedSettings);
      setSettings(updatedSettings);
    } catch (error) {
      Alert.alert(
        settings.language === 'hi' ? 'त्रुटि' : 'Error',
        settings.language === 'hi' 
          ? 'सेटिंग्स सेव करने में त्रुटि'
          : 'Error saving settings',
        [{ text: 'OK' }]
      );
    }
  };

  const showAbout = () => {
    Alert.alert(
      settings.language === 'hi' ? 'ऐप के बारे में' : 'About App',
      settings.language === 'hi'
        ? 'India Emergency Card\nसंस्करण 1.0.0\n\nयह ऐप आपातकालीन स्थितियों में सहायता प्रदान करता है। सभी डेटा आपके डिवाइस में सुरक्षित रूप से संग्रहीत है।'
        : 'India Emergency Card\nVersion 1.0.0\n\nThis app provides assistance in emergency situations. All data is securely stored on your device.',
      [{ text: 'OK' }]
    );
  };

  const showPrivacyInfo = () => {
    Alert.alert(
      settings.language === 'hi' ? 'गोपनीयता जानकारी' : 'Privacy Information',
      settings.language === 'hi'
        ? 'यह ऐप पूर्ण गोपनीयता सुनिश्चित करता है:\n\n• कोई डेटा क्लाउड में नहीं भेजा जाता\n• कोई ट्रैकिंग नहीं\n• सभी जानकारी एन्क्रिप्टेड है\n• कोई लॉगिन आवश्यक नहीं'
        : 'This app ensures complete privacy:\n\n• No data sent to cloud\n• No tracking\n• All information encrypted\n• No login required',
      [{ text: 'OK' }]
    );
  };

  const labels = {
    en: {
      title: 'Settings',
      subtitle: 'Customize your emergency app preferences',
      language: 'Language',
      theme: 'Theme',
      voiceActivation: 'Voice Activation (Coming Soon)',
      about: 'About App',
      privacy: 'Privacy Information',
      languages: {
        en: 'English',
        hi: 'हिन्दी (Hindi)',
      },
      themes: {
        light: 'Light',
        dark: 'Dark (Coming Soon)',
      },
    },
    hi: {
      title: 'सेटिंग्स',
      subtitle: 'अपनी आपातकालीन ऐप की प्राथमिकताएं कस्टमाइज़ करें',
      language: 'भाषा',
      theme: 'थीम',
      voiceActivation: 'आवाज़ सक्रियण (जल्द आ रहा है)',
      about: 'ऐप के बारे में',
      privacy: 'गोपनीयता जानकारी',
      languages: {
        en: 'English',
        hi: 'हिन्दी (Hindi)',
      },
      themes: {
        light: 'लाइट',
        dark: 'डार्क (जल्द आ रहा है)',
      },
    },
  };

  const t = labels[settings.language];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <View style={styles.settingsGroup}>
          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => {
              const newLanguage = settings.language === 'en' ? 'hi' : 'en';
              handleSettingChange('language', newLanguage);
            }}
          >
            <View style={styles.settingLeft}>
              <Globe size={24} color="#DC2626" />
              <Text style={styles.settingLabel}>{t.language}</Text>
            </View>
            <Text style={styles.settingValue}>
              {t.languages[settings.language]}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.settingRow, styles.disabledSetting]}
            disabled={true}
          >
            <View style={styles.settingLeft}>
              {settings.theme === 'light' ? (
                <Sun size={24} color="#9CA3AF" />
              ) : (
                <Moon size={24} color="#9CA3AF" />
              )}
              <Text style={[styles.settingLabel, styles.disabledText]}>{t.theme}</Text>
            </View>
            <Text style={[styles.settingValue, styles.disabledText]}>
              {t.themes[settings.theme]}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.settingRow, styles.disabledSetting]}
            disabled={true}
          >
            <View style={styles.settingLeft}>
              <Volume2 size={24} color="#9CA3AF" />
              <Text style={[styles.settingLabel, styles.disabledText]}>{t.voiceActivation}</Text>
            </View>
            <Text style={[styles.settingValue, styles.disabledText]}>
              {settings.enableVoiceActivation ? 'On' : 'Off'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.settingsGroup}>
          <TouchableOpacity style={styles.settingRow} onPress={showAbout}>
            <View style={styles.settingLeft}>
              <Info size={24} color="#DC2626" />
              <Text style={styles.settingLabel}>{t.about}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingRow} onPress={showPrivacyInfo}>
            <View style={styles.settingLeft}>
              <Shield size={24} color="#DC2626" />
              <Text style={styles.settingLabel}>{t.privacy}</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {settings.language === 'hi'
              ? 'सभी सेटिंग्स तुरंत सेव हो जाती हैं'
              : 'All settings are saved automatically'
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
  settingsGroup: {
    backgroundColor: '#FFFFFF',
    margin: 20,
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
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 16,
  },
  settingValue: {
    fontSize: 16,
    color: '#DC2626',
    fontWeight: '600',
  },
  disabledSetting: {
    opacity: 0.5,
  },
  disabledText: {
    color: '#9CA3AF',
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