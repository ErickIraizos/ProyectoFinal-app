import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function TranslationScreen() {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState('es');
  const [targetLanguage, setTargetLanguage] = useState('en');

  const languages = [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'Inglés' },
    { code: 'fr', name: 'Francés' },
    { code: 'de', name: 'Alemán' },
    { code: 'it', name: 'Italiano' },
    { code: 'pt', name: 'Portugués' },
    { code: 'ja', name: 'Japonés' },
    { code: 'ko', name: 'Coreano' },
    { code: 'zh', name: 'Chino' },
    { code: 'ar', name: 'Árabe' },
  ];

  const handleTranslate = () => {
    // Aquí iría la lógica de traducción real
    if (sourceText.trim()) {
      setTranslatedText(`Traducción de: "${sourceText}"`);
    }
  };

  const swapLanguages = () => {
    const temp = sourceLanguage;
    setSourceLanguage(targetLanguage);
    setTargetLanguage(temp);
    setSourceText(translatedText);
    setTranslatedText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Traducir</Text>
        </View>

        <View style={styles.languageSelector}>
          <View style={styles.languageItem}>
            <Text style={styles.languageLabel}>Idioma origen</Text>
            <Text style={styles.languageName}>
              {languages.find(lang => lang.code === sourceLanguage)?.name}
            </Text>
          </View>

          <TouchableOpacity style={styles.swapButton} onPress={swapLanguages}>
            <Ionicons name="swap-horizontal" size={24} color="#007AFF" />
          </TouchableOpacity>

          <View style={styles.languageItem}>
            <Text style={styles.languageLabel}>Idioma destino</Text>
            <Text style={styles.languageName}>
              {languages.find(lang => lang.code === targetLanguage)?.name}
            </Text>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Escribe el texto a traducir..."
            value={sourceText}
            onChangeText={setSourceText}
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity style={styles.translateButton} onPress={handleTranslate}>
          <Ionicons name="arrow-forward" size={24} color="white" />
          <Text style={styles.translateButtonText}>Traducir</Text>
        </TouchableOpacity>

        {translatedText ? (
          <View style={styles.outputContainer}>
            <Text style={styles.outputLabel}>Traducción:</Text>
            <Text style={styles.translatedText}>{translatedText}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  languageSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  languageItem: {
    flex: 1,
    alignItems: 'center',
  },
  languageLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  languageName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  swapButton: {
    padding: 10,
  },
  inputContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  textInput: {
    minHeight: 120,
    fontSize: 16,
    color: '#333',
  },
  translateButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  translateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  outputContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  outputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  translatedText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
});
