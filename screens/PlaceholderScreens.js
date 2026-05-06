import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';

const PlaceholderScreen = ({ name }) => (
  <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
    <View style={styles.container}>
      <Text style={styles.text}>{name} Screen</Text>
      <Text style={styles.subtext}>Coming Soon...</Text>
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  subtext: {
    fontSize: 16,
    color: COLORS.textGray,
    marginTop: 10,
  },
});

export const FeelingsScreen = () => <PlaceholderScreen name="Feelings" />;
export const ProfileScreen = () => <PlaceholderScreen name="Profile" />;
