import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  timeLabel: string;
  accent: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  actionLabel?: string;
  group: 'Today' | 'Earlier';
  category: 'All' | 'Lift' | 'Social';
  unread?: boolean;
};

const notifications: NotificationItem[] = [
  {
    id: 'ride-confirmed',
    title: 'Ride Confirmed',
    message: 'Traveling with Priya to Downtown tomorrow.',
    timeLabel: '2 mins ago',
    accent: '#BCF600',
    icon: 'car-outline',
    actionLabel: 'Chat now',
    group: 'Today',
    category: 'Lift',
    unread: true,
  },
  {
    id: 'saarang-live',
    title: 'Saarang Live',
    message: 'Pro show starting in 30 mins. 200+ people checked in.',
    timeLabel: '15 mins ago',
    accent: '#FFB3B0',
    icon: 'music-note-outline',
    actionLabel: 'Join live',
    group: 'Today',
    category: 'Social',
  },
  {
    id: 'community-unlocked',
    title: 'Community Unlocked',
    message: 'You unlocked Stanford University community. Explore now.',
    timeLabel: 'Yesterday',
    accent: '#C3CAAD',
    icon: 'lock-open-outline',
    group: 'Earlier',
    category: 'All',
  },
  {
    id: 'profile-verified',
    title: 'Profile Verified',
    message: 'Your profile verification was successful.',
    timeLabel: '2 days ago',
    accent: '#C3CAAD',
    icon: 'account-circle-outline',
    group: 'Earlier',
    category: 'All',
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [filter, setFilter] = React.useState<'All' | 'Lift' | 'Social'>('All');

  const filtered = notifications.filter((item) => filter === 'All' || item.category === filter);
  const todayItems = filtered.filter((item) => item.group === 'Today');
  const earlierItems = filtered.filter((item) => item.group === 'Earlier');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.glowTopRight} />
      <View style={styles.glowBottomLeft} />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <MaterialCommunityIcons name="chevron-left" size={24} color="#8B92B2" />
          </Pressable>
          <Text style={styles.headerTitle}>Activity</Text>
        </View>
        <Pressable>
          <Text style={styles.headerAction}>Mark all as read</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.segmentedControl}>
          {(['All', 'Lift', 'Social'] as const).map((item) => (
            <Pressable
              key={item}
              onPress={() => setFilter(item)}
              style={[styles.segmentButton, filter === item && styles.segmentButtonActive]}
            >
              <Text style={[styles.segmentText, filter === item && styles.segmentTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today</Text>
          {todayItems.length === 0 ? (
            <Text style={styles.emptyText}>No updates yet.</Text>
          ) : (
            todayItems.map((item) => (
              <NotificationCard key={item.id} item={item} />
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Earlier</Text>
          {earlierItems.length === 0 ? (
            <Text style={styles.emptyText}>No earlier notifications.</Text>
          ) : (
            earlierItems.map((item) => (
              <NotificationCard key={item.id} item={item} muted />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function NotificationCard({ item, muted }: { item: NotificationItem; muted?: boolean }) {
  return (
    <Pressable style={[styles.card, muted && styles.cardMuted]}>
      <View style={[styles.cardGlow, { backgroundColor: `${item.accent}33` }]} />
      <View style={[styles.iconWrap, { borderColor: `${item.accent}55` }]}>
        <MaterialCommunityIcons name={item.icon} size={24} color={item.accent} />
        {item.unread ? <View style={styles.unreadDot} /> : null}
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardText}>
          <Text style={[styles.cardTitle, { color: item.accent }]}>{item.title}:</Text> {item.message}
        </Text>
        <View style={styles.cardMeta}>
          <Text style={styles.cardTime}>{item.timeLabel}</Text>
          {item.actionLabel ? (
            <Text style={[styles.cardAction, { color: item.accent }]}>{item.actionLabel}</Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f102f',
  },
  glowTopRight: {
    position: 'absolute',
    top: -120,
    right: -120,
    width: 260,
    height: 260,
    borderRadius: 999,
    backgroundColor: 'rgba(196,255,14,0.08)',
  },
  glowBottomLeft: {
    position: 'absolute',
    bottom: -160,
    left: -140,
    width: 280,
    height: 280,
    borderRadius: 999,
    backgroundColor: 'rgba(255,107,107,0.06)',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(15,16,47,0.85)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#C4FF0E',
    fontSize: 20,
    fontWeight: '700',
  },
  headerAction: {
    color: '#A5D700',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 28,
    gap: 18,
  },
  segmentedControl: {
    marginTop: 6,
    padding: 4,
    flexDirection: 'row',
    borderRadius: 999,
    backgroundColor: 'rgba(49,50,82,0.6)',
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.2)',
    gap: 6,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: 'center',
  },
  segmentButtonActive: {
    backgroundColor: 'rgba(53,54,87,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.25)',
  },
  segmentText: {
    color: '#C3CAAD',
    fontWeight: '600',
    fontSize: 12,
  },
  segmentTextActive: {
    color: '#E1E0FF',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    color: '#C3CAAD',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    paddingLeft: 4,
  },
  emptyText: {
    color: '#8D9479',
    fontSize: 13,
    paddingLeft: 4,
  },
  card: {
    backgroundColor: 'rgba(27,28,59,0.6)',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    gap: 14,
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.18)',
    overflow: 'hidden',
  },
  cardMuted: {
    opacity: 0.8,
  },
  cardGlow: {
    position: 'absolute',
    left: -40,
    top: '50%',
    width: 80,
    height: 80,
    borderRadius: 999,
    opacity: 0.35,
    transform: [{ translateY: -40 }],
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#090A29',
    borderWidth: 1,
  },
  unreadDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: '#BCF600',
    borderWidth: 2,
    borderColor: '#1b1c3b',
  },
  cardBody: {
    flex: 1,
  },
  cardText: {
    color: '#E1E0FF',
    fontSize: 14,
    lineHeight: 20,
  },
  cardTitle: {
    fontWeight: '700',
  },
  cardMeta: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTime: {
    color: '#C3CAAD',
    fontSize: 11,
  },
  cardAction: {
    fontSize: 11,
    fontWeight: '700',
  },
});
