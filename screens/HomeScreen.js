import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const DUMMY_PROFILES = [
  { id: '1', name: 'Sara', age: 22, bio: 'Love hiking and coffee!', image: 'https://picsum.photos/400' },
  { id: '2', name: 'Zain', age: 24, bio: 'Developer by day, gamer by night.', image: 'https://picsum.photos/401' },
  { id: '3', name: 'Ayesha', age: 21, bio: 'Artist and dreamer. ✨', image: 'https://picsum.photos/402' },
  { id: '4', name: 'Ali', age: 25, bio: 'Foodie and traveler.', image: 'https://picsum.photos/403' },
];

const HomeScreen = ({ navigation }) => {
  const renderProfile = ({ item }) => (
    <View style={styles.profileCard}>
      <Image source={{ uri: item.image }} style={styles.profileImage} />
      <View style={styles.profileInfo}>
        <View style={styles.profileHeader}>
          <Text style={styles.profileName}>{item.name}, {item.age}</Text>
          <TouchableOpacity>
            <Ionicons name="heart-outline" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.profileBio}>{item.bio}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="menu" size={28} color={COLORS.primary} />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Home</Text>
            <Ionicons name="heart" size={14} color={COLORS.primary} style={{marginLeft: 4}} />
          </View>
          <TouchableOpacity style={styles.bellContainer}>
            <Ionicons name="notifications-outline" size={26} color={COLORS.primary} />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        <FlatList
          ListHeaderComponent={
            <View style={styles.scrollContent}>
              {/* Card 1 — Aaj ka thought */}
              <View style={[styles.card, { backgroundColor: COLORS.cardPurple }]}>
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardTitle, { color: COLORS.primary }]}>Aaj ka thought</Text>
                  <Ionicons name="chatbubble-ellipses-outline" size={20} color={COLORS.primary} />
                </View>
                <Text style={styles.quoteText}>"Dil se nikli baat hi dil tak jati hai."</Text>
                <View style={styles.cardFooter}>
                  <Ionicons name="heart" size={16} color={COLORS.primary} />
                </View>
              </View>

              {/* Card 2 — Share your feelings */}
              <View style={[styles.card, { backgroundColor: COLORS.cardBg }]}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>Share your feelings</Text>
                  <View style={styles.multiHeart}>
                     <Ionicons name="heart" size={12} color={COLORS.primary} />
                     <Ionicons name="heart" size={12} color={COLORS.primary} style={{marginHorizontal: 2}} />
                     <Ionicons name="heart" size={12} color={COLORS.primary} />
                  </View>
                </View>
                <Text style={styles.subtitleText}>Write from your heart and connect with others.</Text>
              </View>

              {/* Add Post Button */}
              <TouchableOpacity 
                style={styles.addPostButton}
                onPress={() => navigation.navigate('AddPost')}
              >
                <Text style={styles.addPostText}>+ Add Post</Text>
              </TouchableOpacity>

              <Text style={styles.sectionTitle}>Discover People</Text>
            </View>
          }
          data={DUMMY_PROFILES}
          keyExtractor={item => item.id}
          renderItem={renderProfile}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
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
    backgroundColor: COLORS.white,
    elevation: 2,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  bellContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    right: 2,
    top: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'red',
  },
  scrollContent: {
    padding: 20,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    color: COLORS.textDark,
    marginVertical: 15,
    lineHeight: 24,
  },
  cardFooter: {
    alignItems: 'center',
  },
  multiHeart: {
    flexDirection: 'row',
  },
  subtitleText: {
    fontSize: 14,
    color: COLORS.textDark,
    opacity: 0.7,
  },
  addPostButton: {
    backgroundColor: COLORS.primary,
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 25,
    elevation: 3,
  },
  addPostText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: 15,
  },
  profileCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  profileImage: {
    width: '100%',
    height: 250,
  },
  profileInfo: {
    padding: 15,
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  profileBio: {
    fontSize: 14,
    color: COLORS.textGray,
  },
});

export default HomeScreen;
