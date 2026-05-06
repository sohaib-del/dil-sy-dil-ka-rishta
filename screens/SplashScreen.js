import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Auth');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.primary }}>
      <View style={styles.container}>
        {/* Scattered background hearts */}
        <Text style={[styles.bgHeart, { top: '10%', left: '15%' }]}>♥</Text>
        <Text style={[styles.bgHeart, { top: '25%', left: '80%' }]}>♥</Text>
        <Text style={[styles.bgHeart, { top: '50%', left: '10%' }]}>♥</Text>
        <Text style={[styles.bgHeart, { top: '70%', left: '75%' }]}>♥</Text>
        <Text style={[styles.bgHeart, { top: '85%', left: '20%' }]}>♥</Text>

        <View style={styles.centerContent}>
          <Ionicons name="heart" size={120} color={COLORS.white} />
          <View style={styles.titleContainer}>
            <Text style={styles.titleLine1}>Dil Se</Text>
            <Text style={styles.titleLine2}>Dil Ka Rishta</Text>
          </View>
          <Text style={styles.tagline}>Connect hearts, share feelings</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
  },
  bgHeart: {
    position: 'absolute',
    color: COLORS.white,
    opacity: 0.3,
    fontSize: 24,
  },
  titleContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  titleLine1: {
    color: COLORS.white,
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
  titleLine2: {
    color: COLORS.white,
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'serif',
    marginTop: -10,
  },
  tagline: {
    color: COLORS.white,
    fontSize: 16,
    opacity: 0.9,
  },
});

export default SplashScreen;
