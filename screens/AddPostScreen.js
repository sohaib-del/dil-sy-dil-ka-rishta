import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const AddPostScreen = ({ navigation }) => {
  const [selectedEmoji, setSelectedEmoji] = useState(null);
  const emojis = ['😊', '😢', '😍', '😤', '😌'];

  const handlePost = () => {
    Alert.alert("Success", "Your feeling has been shared! 💕", [
      { text: "OK", onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Post</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.content}>
        <TextInput 
          placeholder="Write what's in your heart..."
          placeholderTextColor={COLORS.textGray}
          multiline
          textAlignVertical="top"
          style={styles.input}
        />

        <Text style={styles.label}>How are you feeling?</Text>
        <View style={styles.emojiRow}>
          {emojis.map((emoji, index) => (
            <TouchableOpacity 
              key={index}
              style={[
                styles.emojiButton,
                selectedEmoji === index && styles.selectedEmoji
              ]}
              onPress={() => setSelectedEmoji(index)}
            >
              <Text style={styles.emojiText}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.postButton} onPress={handlePost}>
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderColor,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  content: {
    padding: 20,
    flex: 1,
  },
  input: {
    height: 200,
    backgroundColor: COLORS.background,
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    color: COLORS.textDark,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginTop: 25,
    marginBottom: 15,
  },
  emojiRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  emojiButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedEmoji: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.cardBg,
  },
  emojiText: {
    fontSize: 24,
  },
  postButton: {
    backgroundColor: COLORS.primary,
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  postButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddPostScreen;
