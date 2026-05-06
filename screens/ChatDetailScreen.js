import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const ChatDetailScreen = ({ route, navigation }) => {
  const { name } = route.params;
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const flatListRef = useRef();

  const handleSend = () => {
    if (message.trim() === '') return;
    const newMessage = {
      id: Date.now().toString(),
      text: message,
      sender: 'me',
    };
    setMessages(prev => [...prev, newMessage]);
    setMessage('');
    setTimeout(() => flatListRef.current?.scrollToEnd(), 100);
  };

  const renderItem = ({ item }) => (
    <View style={styles.messageBubble}>
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color={COLORS.primary} />
          </TouchableOpacity>
          <View style={styles.headerProfile}>
            <View style={styles.smallAvatar}>
               <Text style={styles.avatarInitial}>{name.charAt(0)}</Text>
               <View style={styles.onlineDot} />
            </View>
            <Text style={styles.headerName}>{name}</Text>
          </View>
          <View style={{width: 28}} />
        </View>

        <FlatList 
          ref={flatListRef}
          data={messages}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
          <View style={styles.inputBar}>
            <TextInput 
              placeholder="Type a message..."
              placeholderTextColor={COLORS.textGray}
              value={message}
              onChangeText={setMessage}
              style={styles.input}
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
              <Ionicons name="send" size={20} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderColor,
  },
  headerProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallAvatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    position: 'relative',
  },
  avatarInitial: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 10, height: 10,
    borderRadius: 5,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  headerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  messageList: {
    padding: 20,
    paddingBottom: 10,
  },
  messageBubble: {
    backgroundColor: COLORS.primary,
    alignSelf: 'flex-end',
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderBottomRightRadius: 2,
    marginBottom: 10,
    maxWidth: '80%',
  },
  messageText: {
    color: COLORS.white,
    fontSize: 15,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.background,
  },
  input: {
    flex: 1,
    height: 45,
    backgroundColor: COLORS.background,
    borderRadius: 22.5,
    paddingHorizontal: 20,
    color: COLORS.textDark,
  },
  sendButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
});

export default ChatDetailScreen;
