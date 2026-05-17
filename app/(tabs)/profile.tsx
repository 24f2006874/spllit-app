import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();
  const [userName] = useState('Alex River');
  const [userHandle] = useState('@ariver');

  const handleEditProfile = () => {
    router.push('/edit-profile');
  };

  const handleSettings = () => {
    router.push('/settings');
  };

  // Sample user data
  const userData = {
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDZ6AdydUojvzUnnjr7cinqQTIqeVSyPOA2pR2cXgWE3IdhTUMhElO2YyTH8OcvwL4ZAxJayg3a6GuzSbX4yB9kZg4d5CK7cG_uBwt0IhImjkIMNH9XMqT7yKUDh6SNIFzcx_Lc3uoRDjYgy_AeXA-VuWNR54KNjzTo-8RN45tar-0ALcjY-IlwhpHhDYP01DEZ1D3pJmQ2bcnyI-aow4J7gI3-OaX7fw8aDm7HrkXeUVduvRnKTM1QYygvIS5UKpEniujwQfdA0u_b',
    backgroundBlur:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLG3L9GdcS3hboE4H5nV_ECG1TIWfz4eamN6Frih91RaKBCVYgEpeodqL4hpdW8xS4sgGbkGZ4GUC2Mrg6TuB7VWj2XJOQVJE4HncYH4JviYug00GRQiPllY-ySwuTVI1Na2RdVJb90tCrG-ufolfTQ9FAxPpJE5Jn5TCoeHneMYxteNkyXfa7jHpAfh1YzEuvNzMnVKu0zr7yMEpg8GjVhMbuVCRN_b5WcnyFNJcxFnvdo4wUCh8QZKQoa-P-jPvpA9-_941w5jJw',
    tripsTaken: 12,
    communities: 5,
    trustScore: 4.9,
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top App Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#C4FF0E" />
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>Profile</Text>
          <TouchableOpacity onPress={handleSettings}>
            <MaterialCommunityIcons name="cog" size={24} color="#C4FF0E" />
          </TouchableOpacity>
        </View>

        {/* Hero Section with Avatar */}
        <View style={styles.heroSection}>
          <Image
            source={{ uri: userData.backgroundBlur }}
            style={styles.backgroundImage}
            blurRadius={30}
          />
          <LinearGradient
            colors={['transparent', '#0F102F']}
            style={styles.gradientOverlay}
          />

          {/* Avatar Container */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatarGlow} />
            <Image source={{ uri: userData.avatar }} style={styles.avatar} />

            {/* Orbit Indicators */}
            <View style={styles.orbitIndicators}>
              <View style={[styles.orbitDot, { backgroundColor: '#C4FF0E' }]} />
              <View
                style={[styles.orbitDot, { backgroundColor: '#313252' }]}
              />
              <View
                style={[styles.orbitDot, { backgroundColor: '#313252' }]}
              />
            </View>
          </View>

          {/* Name and Handle */}
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userHandle}>{userHandle}</Text>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity onPress={handleEditProfile}>
              <LinearGradient
                colors={['#C4FF0E', '#a5d700']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.editButton}
              >
                <Text style={styles.editButtonText}>Edit Profile</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton}>
              <MaterialCommunityIcons
                name="share-variant"
                size={16}
                color="#E1E0FF"
              />
              <Text style={styles.shareButtonText}>Share Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats & Badges Section */}
        <View style={styles.statsSection}>
          {/* Trust Badges */}
          <LinearGradient
            colors={['rgba(27, 28, 59, 0.8)', 'rgba(27, 28, 59, 0.4)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.glassPanel}
          >
            <Text style={styles.panelTitle}>Verified Identity</Text>
            <View style={styles.badgesGrid}>
              <View style={styles.badgeItem}>
                <View style={styles.badgeIconContainer}>
                  <MaterialCommunityIcons
                    name="shield"
                    size={24}
                    color="#ffb3b0"
                  />
                </View>
                <Text style={styles.badgeLabel}>Email</Text>
              </View>
              <View style={styles.badgeItem}>
                <View style={styles.badgeIconContainer}>
                  <MaterialCommunityIcons
                    name="school"
                    size={24}
                    color="#C4FF0E"
                  />
                </View>
                <Text style={styles.badgeLabel}>College</Text>
              </View>
              <View style={styles.badgeItem}>
                <View style={styles.badgeIconContainer}>
                  <MaterialCommunityIcons
                    name="star"
                    size={24}
                    color="#FFD700"
                  />
                </View>
                <Text style={styles.badgeLabel}>Traveler</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Impact Stats */}
          <LinearGradient
            colors={['rgba(27, 28, 59, 0.8)', 'rgba(27, 28, 59, 0.4)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.glassPanel}
          >
            <Text style={styles.panelTitle}>Community Impact</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{userData.tripsTaken}</Text>
                <Text style={styles.statLabel}>Trips Taken</Text>
              </View>
              <View
                style={[
                  styles.statItem,
                  {
                    borderLeftWidth: 1,
                    borderLeftColor: 'rgba(141, 148, 121, 0.2)',
                  },
                ]}
              >
                <Text style={styles.statValue}>{userData.communities}</Text>
                <Text style={styles.statLabel}>Communities</Text>
              </View>
              <View
                style={[
                  styles.statItem,
                  {
                    borderLeftWidth: 1,
                    borderLeftColor: 'rgba(141, 148, 121, 0.2)',
                  },
                ]}
              >
                <Text style={[styles.statValue, { color: '#C4FF0E' }]}>
                  {userData.trustScore}
                </Text>
                <Text style={styles.statLabel}>Trust Score</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F102F',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 8,
  },
  topBarTitle: {
    color: '#C4FF0E',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  heroSection: {
    position: 'relative',
    width: '100%',
    height: 420,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: -60,
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.4,
  },
  gradientOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  avatarContainer: {
    position: 'relative',
    zIndex: 10,
    alignItems: 'center',
  },
  avatarGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#C4FF0E',
    opacity: 0.1,
  },
  avatar: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#262747',
  },
  orbitIndicators: {
    position: 'absolute',
    bottom: -20,
    flexDirection: 'row',
    gap: 8,
  },
  orbitDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E1E0FF',
    marginTop: 24,
  },
  userHandle: {
    fontSize: 16,
    color: '#a5d700',
    marginTop: 4,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    paddingHorizontal: 16,
    width: '100%',
  },
  editButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonText: {
    color: '#151F00',
    fontWeight: 'bold',
    fontSize: 14,
  },
  shareButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: 'rgba(27, 28, 59, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  shareButtonText: {
    color: '#E1E0FF',
    fontWeight: '600',
    fontSize: 14,
  },
  statsSection: {
    paddingHorizontal: 16,
    gap: 16,
    paddingTop: 40,
    paddingBottom: 20,
  },
  glassPanel: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
  },
  panelTitle: {
    fontSize: 12,
    color: 'rgba(225, 224, 255, 0.6)',
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  badgesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  badgeItem: {
    alignItems: 'center',
    gap: 6,
  },
  badgeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(49, 50, 82, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeLabel: {
    fontSize: 11,
    color: 'rgba(225, 224, 255, 0.6)',
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E1E0FF',
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(225, 224, 255, 0.6)',
    fontWeight: '500',
    marginTop: 4,
  },
  bottomPadding: {
    height: 20,
  },
});
