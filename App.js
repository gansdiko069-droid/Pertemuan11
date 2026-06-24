// App.js — kerangka awal ShopCatalog
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function App() {
  return (
    // SafeAreaView: hindari konten ketutup notch/status bar
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🛒 ShopCatalog</Text>
    </SafeAreaView>
  );
}

// StyleSheet: kumpulan style yang rapi & reusable
const styles = StyleSheet.create({
  container: {
    flex: 1,                  // isi seluruh layar
    backgroundColor: '#f5f5f5',
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0a2e0a',
  },
});