import React from 'react';
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import storage from '../../src/services/storage';

const rideSuggestions = [
  {
    id: '1',
    name: 'Sarah J.',
    tag: 'Networker',
    from: 'Downtown Hub',
    to: 'Tech Park North',
    accent: '#FFB3B0',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '2',
    name: 'Marcus T.',
    tag: 'Quiet Ride',
    from: 'Westside Station',
    to: 'Tech Park South',
    accent: '#BCF600',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '3',
    name: 'Anika R.',
    tag: 'Early Bird',
    from: 'Lake View',
    to: 'Startup District',
    accent: '#D3E4F6',
    image:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [mode, setMode] = React.useState<'Lift' | 'Social'>('Lift');
  const [profile, setProfile] = React.useState<{
    fullName: string;
    profileImage: string;
  }>({
    fullName: 'Alex',
    profileImage: '',
  });

  React.useEffect(() => {
    const loadProfile = async () => {
      const stored = await storage.getItem('spllit_profile');
      if (!stored) return;
      const parsed = JSON.parse(stored);
      setProfile({
        fullName: parsed.fullName || 'Alex',
        profileImage: parsed.profileImage || '',
      });
    };

    loadProfile();
  }, []);

  const firstName = profile.fullName.split(' ')[0] || 'Alex';
  const hour = new Date().getHours();
  const greetingPrefix = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const initials = profile.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'SU';
  const latestRideSuggestions = rideSuggestions.slice(0, 15);

  const renderRide = ({ item }: { item: (typeof rideSuggestions)[0] }) => (
    <View style={styles.rideCard}>
      <View style={[styles.rideGlow, { backgroundColor: `${item.accent}22` }]} />
      <View style={styles.rideHeader}>
        <Image source={{ uri: item.image }} style={styles.rideAvatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.rideName}>{item.name}</Text>
          <Text style={[styles.rideTag, { color: item.accent }]}>{item.tag}</Text>
        </View>
        <MaterialCommunityIcons name="source-branch" size={22} color="#BCF600" />
      </View>

      <View style={styles.routeRow}>
        <MaterialCommunityIcons name="map-marker-radius-outline" size={16} color="#C3CAAD" />
        <Text style={styles.routeText}>{item.from}</Text>
      </View>
      <View style={styles.routeRow}>
        <MaterialCommunityIcons name="map-marker" size={16} color="#BCF600" />
        <Text style={[styles.routeText, styles.routeStrong]}>{item.to}</Text>
      </View>

      <Pressable 
        style={styles.requestButton}
        onPress={() => router.push('/trip-details')}
      >
        <LinearGradient
          colors={['#BCF600', '#A5D700']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.requestGradient}
        >
          <Text style={styles.requestText}>Request to Split</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundMap}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80',
          }}
          style={styles.mapImage}
        />
        <LinearGradient
          colors={['rgba(15,16,47,0.88)', 'rgba(15,16,47,0.45)', '#0f102f']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
      </View>

      <View style={styles.pinContainer} pointerEvents="none">
        <View style={[styles.pin, { top: '22%', left: '32%', backgroundColor: '#BCF600' }]} />
        <View style={[styles.pin, { top: '30%', right: '24%', backgroundColor: '#BCF600', width: 12, height: 12 }]} />
        <View style={[styles.pin, { top: '45%', left: '50%', backgroundColor: '#FFB3B0', width: 18, height: 18 }]} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Image source={require('../../assets/spllit-logo.png')} style={styles.logo} resizeMode="contain" />
            <Text style={styles.greeting}>{greetingPrefix}, {firstName}</Text>
          </View>

          <View style={styles.headerRight}>
            <Pressable
              style={styles.iconButton}
              onPress={() => router.push('/(tabs)/notifications')}
            >
              <MaterialCommunityIcons name="bell-outline" size={24} color="#E1E0FF" />
              <View style={styles.notificationDot} />
            </Pressable>

            <Pressable onPress={() => router.push('/(tabs)/profile')} style={styles.profileButton}>
              {profile.profileImage ? (
                <Image source={{ uri: profile.profileImage }} style={styles.profileAvatar} />
              ) : (
                <View style={styles.profileFallback}>
                  <Text style={styles.profileFallbackText}>{initials}</Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>

        <View style={styles.topToggleArea}>
          <View style={styles.modeToggle}>
            <Pressable
              onPress={() => setMode('Lift')}
              style={[styles.modeChip, mode === 'Lift' && styles.modeChipActive]}
            >
              <Text style={[styles.modeText, mode === 'Lift' && styles.modeTextActive]}>Lift</Text>
            </Pressable>
            <Pressable
              onPress={() => setMode('Social')}
              style={[styles.modeChip, mode === 'Social' && styles.modeChipActive]}
            >
              <Text style={[styles.modeText, mode === 'Social' && styles.modeTextActive]}>Social</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.bottomArea}>
          {mode === 'Lift' ? (
            <View>
              <Text style={styles.sectionTitle}>Available rides around you</Text>
              <FlatList
                horizontal
                data={latestRideSuggestions}
                renderItem={renderRide}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.rideList}
                nestedScrollEnabled
              />
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.socialPanel}
            >
              <View style={styles.socialCard}>
                <Text style={styles.socialTitle}>Social mode</Text>
                <Text style={styles.socialDescription}>
                  Meet new people, discover events, and build travel circles with a different vibe from Lift.
                </Text>
                <Text style={styles.socialTag}>Different product experience coming next</Text>
              </View>
              <View style={styles.socialCardAlt}>
                <Text style={styles.socialTitle}>Community drops</Text>
                <Text style={styles.socialDescription}>
                  Think groups, shared plans, and social discovery instead of ride matching.
                </Text>
              </View>
            </ScrollView>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f102f',
  },
  backgroundMap: {
    ...StyleSheet.absoluteFillObject,
  },
  mapImage: {
    width: '100%',
    height: '100%',
    opacity: 0.3,
  },
  pinContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  pin: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 999,
    shadowColor: '#BCF600',
    shadowOpacity: 0.9,
    shadowRadius: 18,
    elevation: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  logo: {
    width: 148,
    height: 44,
    marginBottom: 8,
  },
  greeting: {
    color: '#C3CAAD',
    fontSize: 18,
    fontWeight: '700',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 7,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#BCF600',
  },
  profileButton: {
    width: 42,
    height: 42,
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#262747',
  },
  profileAvatar: {
    width: '100%',
    height: '100%',
  },
  profileFallback: {
    flex: 1,
    backgroundColor: '#1b1c3b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileFallbackText: {
    color: '#BCF600',
    fontWeight: '800',
    fontSize: 14,
  },
  bottomArea: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 34,
  },
  topToggleArea: {
    alignItems: 'center',
    marginTop: 28,
  },
  modeToggle: {
    alignSelf: 'center',
    flexDirection: 'row',
    backgroundColor: 'rgba(38,39,71,0.88)',
    borderRadius: 999,
    padding: 4,
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.2)',
    marginBottom: 26,
  },
  modeChip: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
  },
  modeChipActive: {
    backgroundColor: '#BCF600',
  },
  modeText: {
    color: '#C3CAAD',
    fontWeight: '700',
  },
  modeTextActive: {
    color: '#151F00',
  },
  sectionTitle: {
    color: '#E1E0FF',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 18,
    marginLeft: 4,
  },
  rideList: {
    paddingRight: 12,
  },
  rideCard: {
    width: 300,
    backgroundColor: 'rgba(27,28,59,0.68)',
    borderRadius: 22,
    padding: 18,
    marginRight: 14,
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.18)',
    overflow: 'hidden',
  },
  rideGlow: {
    position: 'absolute',
    top: -18,
    right: -18,
    width: 120,
    height: 120,
    borderRadius: 999,
  },
  rideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  rideAvatar: {
    width: 48,
    height: 48,
    borderRadius: 999,
  },
  rideName: {
    color: '#E1E0FF',
    fontSize: 18,
    fontWeight: '700',
  },
  rideTag: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  routeText: {
    color: '#C3CAAD',
    fontSize: 14,
  },
  routeStrong: {
    color: '#E1E0FF',
    fontWeight: '700',
  },
  requestButton: {
    marginTop: 12,
    borderRadius: 999,
    overflow: 'hidden',
  },
  requestGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  requestText: {
    color: '#151F00',
    fontWeight: '800',
    fontSize: 14,
  },
  socialPanel: {
    paddingRight: 12,
  },
  socialCard: {
    width: 300,
    backgroundColor: 'rgba(27,28,59,0.68)',
    borderRadius: 24,
    padding: 22,
    marginRight: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,179,176,0.18)',
  },
  socialCardAlt: {
    width: 240,
    backgroundColor: 'rgba(9,10,41,0.82)',
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.18)',
  },
  socialTitle: {
    color: '#E1E0FF',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10,
  },
  socialDescription: {
    color: '#C3CAAD',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 14,
  },
  socialTag: {
    color: '#FFB3B0',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
