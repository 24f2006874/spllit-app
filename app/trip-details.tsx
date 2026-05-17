import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  Image,
  ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function TripDetailsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backdrop} />

      <LinearGradient
        colors={['rgba(15, 16, 47, 0.8)', 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Pressable onPress={() => router.back()}>
            <MaterialCommunityIcons name="close" size={24} color="#C4FF0E" />
          </Pressable>
          <Text style={styles.headerTitle}>Trip Details</Text>
          <View style={{ width: 24 }} />
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.bottomSheet}
        contentContainerStyle={styles.bottomSheetContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dragHandle} />

        <View style={styles.titleRow}>
          <Text style={styles.sheetTitle}>Trip Details</Text>
          <Pressable onPress={() => router.back()}>
            <MaterialCommunityIcons name="close" size={24} color="#E1E0FF" />
          </Pressable>
        </View>

        <View style={styles.mapContainer}>
          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACVUpvQTvkzvodLXqTtL35VfvaHSdQtaK486A1jRP8oqVpScja-_-RgnNWGKNISeKfwVuNyBG_BYwG0D8kzO1yN7PNj1P2EBIkkdk1jtAQHz9MyNMjqxJYLUf0gUDVA-pHGB_VLe6H50klgyh4dn12Q1SJ7o4xfA3zDjfyzQoAaRyuZ2fGp5K4lpXRFZcB7dn-bvRAFIwqOR7Zhpz3mhTth8tPYaeafzMMWb3GUyDxNBJ3BvlhlL2Ob_ZcA4q294VQ3pY9bg77bldv',
            }}
            style={styles.mapImage}
          />
          <LinearGradient
            colors={['transparent', 'rgba(15, 16, 47, 0.3)']}
            style={styles.mapOverlay}
          />
        </View>

        <LinearGradient
          colors={['rgba(27, 28, 59, 0.6)', 'rgba(27, 28, 59, 0.3)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.infoCard}
        >
          <View style={styles.infoRow}>
            <MaterialCommunityIcons name="calendar-today" size={20} color="#C3CAAD" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Date & Time</Text>
              <Text style={styles.infoValue}>Tomorrow, 8:00 AM</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <MaterialCommunityIcons name="my-location" size={20} color="#BCF600" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Pickup</Text>
              <Text style={styles.infoValue}>450 Serra Mall, Stanford, CA</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <MaterialCommunityIcons name="map-marker" size={20} color="#C3CAAD" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Dropoff</Text>
              <Text style={styles.infoValue}>101 Embarcadero Rd, Palo Alto, CA</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.fareRow}>
            <Text style={styles.fareLabel}>Estimated Fare Split</Text>
            <Text style={styles.fareValue}>Rs 1,040</Text>
          </View>
        </LinearGradient>

        <Pressable style={styles.changeButton}>
          <MaterialCommunityIcons name="pencil-circle" size={18} color="#E1E0FF" />
          <Text style={styles.changeButtonText}>Request</Text>
        </Pressable>

        <Pressable style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Cancel Trip</Text>
        </Pressable>

        <Pressable style={styles.safetyLink}>
          <MaterialCommunityIcons name="shield-check-outline" size={14} color="#6B7280" />
          <Text style={styles.safetyText}>Report a safety concern</Text>
        </Pressable>

        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F102F',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(9, 10, 41, 0.5)',
    zIndex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 28,
    paddingBottom: 16,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#E1E0FF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  bottomSheet: {
    flex: 1,
    zIndex: 50,
  },
  bottomSheetContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
  },
  dragHandle: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(225, 224, 255, 0.2)',
    alignSelf: 'center',
    marginVertical: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sheetTitle: {
    color: '#E1E0FF',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  mapContainer: {
    width: '100%',
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    backgroundColor: '#0F102F',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  infoCard: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.15)',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginVertical: 8,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    color: '#C3CAAD',
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 2,
  },
  infoValue: {
    color: '#E1E0FF',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(141, 148, 121, 0.1)',
    marginVertical: 8,
  },
  fareRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  fareLabel: {
    color: '#C3CAAD',
    fontSize: 13,
    fontWeight: '500',
  },
  fareValue: {
    color: '#C4FF0E',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  changeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(225, 224, 255, 0.2)',
    backgroundColor: 'rgba(38, 39, 71, 0.4)',
    marginBottom: 12,
  },
  changeButtonText: {
    color: '#E1E0FF',
    fontSize: 14,
    fontWeight: '600',
  },
  cancelButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 999,
    marginBottom: 12,
  },
  cancelButtonText: {
    color: '#FFB4AB',
    fontSize: 13,
    fontWeight: '600',
  },
  safetyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 12,
  },
  safetyText: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '500',
  },
});
