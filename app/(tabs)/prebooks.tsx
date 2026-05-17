import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

type LocationCard = {
  id: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  title: string;
  address: string;
  tag: string;
};

const locations: LocationCard[] = [
  {
    id: '1',
    icon: 'home-outline',
    title: 'Home',
    address: '1428 Elm Street, Apt 4B',
    tag: 'Recent',
  },
  {
    id: '2',
    icon: 'briefcase-outline',
    title: 'Neo Corp HQ',
    address: 'Sector 7G, Downtown',
    tag: 'Frequent',
  },
];

export default function PrebooksScreen() {
  const router = useRouter();
  const [destination, setDestination] = React.useState('');

  return (
    <SafeAreaView style={styles.container}>
      {/* Map Background */}
      <Image
        source={{
          uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkKhWhXDTfRoLsWaAC6Lhf1uQaV96oBPVSuYJY5T3TTiepBGbeNx71pAM9ika68radL2BEZzfNEQbuqvXDLe7sESz6-472tCfhZ5_VQkOAF42maY4bSSKM3u5gtHKZfhxz_eYHxsjl6m0kr2jqrN0HWN6LEH9Thl9U8mdJMraKZmPSrfeZhExvX8p-e8doxFBbkTfO-Xb5jO0GNLBpo6pIQ4D-QkQIxjvXkMEV3iFxC9P28URCdxnn8wWnc_rz18vl467AnEl8RFhP',
        }}
        style={styles.mapBackground}
      />
      <View style={styles.mapOverlay} />
      <LinearGradient
        colors={['rgba(15,16,47,0.78)', 'rgba(15,16,47,0.28)', 'rgba(15,16,47,0.9)']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.gradientOverlay}
      />

      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerButton} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={22} color="#C4FF0E" />
        </Pressable>
        <Text style={styles.headerTitle}>VOYAGER</Text>
        <Pressable
          style={styles.profileButton}
          onPress={() => router.push('/(tabs)/profile')}
        >
          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5KsjoKzAmlEWKYB3n2WeFlam-HI8jvmFk9e37bIqJAlz39AxvavJ0Wkkg2oRsla_YD3p_8RCXd4XXvLyBoZUgEhLU-WS4VytEaHZ-ALVKH2mbonpGoj78zfOStSZ0zXIlzyzfVoigpDnewYaJUpYzJE63UkObO5cTWgJL_9uYbXW9GLbEBoaK58rzpP-gObPvcUx9jP582-S8fcEVFMYLrwNRzFTnmSLisvMrmiCGYv8IX3cKS7iImc0iAJqDKqH6Lczrr1aRDftt',
            }}
            style={styles.profileImage}
          />
        </Pressable>
      </View>

      {/* Floating Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <MaterialCommunityIcons name="magnify" size={20} color="#C3CAAD" />
          <TextInput
            style={styles.searchInput}
            placeholder="Where are you going?"
            placeholderTextColor="#C3CAAD"
            value={destination}
            onChangeText={setDestination}
          />
          <Pressable>
            <MaterialCommunityIcons name="clock-outline" size={20} color="#A5D700" />
          </Pressable>
        </View>
      </View>

      {/* Floating Location Cards */}
      <View style={styles.cardsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardsList}>
          {locations.map((location) => (
            <Pressable key={location.id} style={styles.locationCard}>
              <View style={styles.cardIconWrap}>
                <MaterialCommunityIcons name={location.icon} size={20} color="#BCF600" />
              </View>
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{location.title}</Text>
                  <Text style={styles.cardTag}>{location.tag}</Text>
                </View>
                <Text style={styles.cardAddress}>{location.address}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* FAB Button */}
      <Pressable style={styles.fab} onPress={() => router.push('/create-ride')}>
        <MaterialCommunityIcons name="plus" size={28} color="#151F00" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f102f',
    overflow: 'hidden',
  },
  mapBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 16, 47, 0.4)',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  header: {
    position: 'absolute',
    top: 18,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    zIndex: 10,
  },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(27, 28, 59, 0.68)',
    borderWidth: 1,
    borderColor: 'rgba(67, 73, 51, 0.2)',
  },
  headerTitle: {
    color: '#C4FF0E',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2.4,
  },
  profileButton: {
    width: 42,
    height: 42,
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#262747',
    backgroundColor: 'rgba(27, 28, 59, 0.68)',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  searchContainer: {
    position: 'absolute',
    top: 126,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    zIndex: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(27, 28, 59, 0.7)',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: 'rgba(67, 73, 51, 0.2)',
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 12,
    color: '#E1E0FF',
    fontSize: 14,
  },
  cardsContainer: {
    position: 'absolute',
    bottom: 148,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  cardsList: {
    paddingHorizontal: 16,
    gap: 14,
    paddingRight: 12,
  },
  locationCard: {
    width: 286,
    backgroundColor: 'rgba(27, 28, 59, 0.7)',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(67, 73, 51, 0.2)',
    flexDirection: 'row',
    gap: 12,
    minHeight: 104,
  },
  cardIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: '#353657',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  cardTitle: {
    color: '#E1E0FF',
    fontSize: 16,
    fontWeight: '700',
  },
  cardTag: {
    color: '#C3CAAD',
    fontSize: 10,
    fontWeight: '600',
    backgroundColor: '#1b1c3b',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  cardAddress: {
    color: '#C3CAAD',
    fontSize: 13,
    lineHeight: 18,
  },
  fab: {
    position: 'absolute',
    bottom: 130,
    alignSelf: 'center',
    width: 60,
    height: 60,
    borderRadius: 999,
    backgroundColor: '#BCF600',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 25,
    shadowColor: '#BCF600',
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
});
