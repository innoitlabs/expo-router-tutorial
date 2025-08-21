
// app/index.js
import { Link } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Link href="/about" style={styles.link}>Go to About</Link>
      <Link href="/profile/123" style={styles.link}>Go to Profile 123</Link>
      <Link href="/settings" style={styles.link}>Go to Settings</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  link: {
    marginTop: 15,
    color: 'blue',
  }
});
