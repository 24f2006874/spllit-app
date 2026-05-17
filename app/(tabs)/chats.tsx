import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

interface ChatItem {
  id: string;
  name: string;
  badge: string;
  lastMessage: string;
  route: string;
  time: string;
  unread: number;
  isOnline: boolean;
  type: 'ride' | 'experience';
  isGroup?: boolean;
}

export default function ChatsScreen() {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState<'rides' | 'experiences'>('rides');

  const chats: ChatItem[] = [
    {
      id: '1',
      name: 'Alex',
      badge: 'Quiet Reader',
      lastMessage: 'Great. I\'ll be in a silver Prius near the cafe.',
      route: 'SF to Palo Alto',
      time: '2:15 PM',
      unread: 1,
      isOnline: true,
      type: 'ride',
    },
    {
      id: '2',
      name: 'Sarah',
      badge: 'Music Lover',
      lastMessage: 'Hey! Looking forward to the ride...',
      route: 'NYC to Boston',
      time: '1:30 PM',
      unread: 2,
      isOnline: true,
      type: 'ride',
    },
    {
      id: '3',
      name: 'Mike',
      badge: 'Early Bird',
      lastMessage: 'Confirmed.',
      route: 'LA to San Diego',
      time: 'Yesterday',
      unread: 0,
      isOnline: true,
      type: 'ride',
    },
    {
      id: '4',
      name: 'Desert Safari Crew',
      badge: 'Group Chat',
      lastMessage: 'Ali: Bring a light jacket, nights get chilly in the dunes.',
      route: 'Midnight Desert Safari',
      time: '4:40 PM',
      unread: 4,
      isOnline: true,
      type: 'experience',
      isGroup: true,
    },
    {
      id: '5',
      name: 'Cooking Class Circle',
      badge: 'Group Chat',
      lastMessage: 'Maria: We start prep at 7 sharp. Come hungry.',
      route: 'Traditional Cooking Class',
      time: 'Tue',
      unread: 1,
      isOnline: true,
      type: 'experience',
      isGroup: true,
    },
  ];

  const filteredChats = chats.filter((chat) =>
    activeTab === 'rides' ? chat.type === 'ride' : chat.type === 'experience'
  );

  const getBadgeIcon = (badge: string) => {
    switch (badge) {
      case 'Quiet Reader':
        return 'book-outline';
      case 'Music Lover':
        return 'music';
      case 'Early Bird':
        return 'weather-sunny';
      case 'Group Chat':
        return 'account-group-outline';
      default:
        return 'account-circle-outline';
    }
  };

  const renderChatItem = ({ item }: { item: ChatItem }) => (
    <Pressable
      onPress={() =>
        router.push({
          pathname: '/chat-detail',
          params: {
            id: item.id,
            name: item.name,
            type: item.type,
            isGroup: item.isGroup ? 'true' : 'false',
          },
        })
      }
      style={styles.chatItem}
    >
      <LinearGradient
        colors={['rgba(27, 28, 59, 0.6)', 'rgba(27, 28, 59, 0.3)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.chatItemGradient}
      >
        <View style={styles.avatarContainer}>
          <View style={[styles.profileFallback, item.isGroup && styles.groupFallback]}>
            {item.isGroup ? (
              <MaterialCommunityIcons name="account-group-outline" size={22} color="#BCF600" />
            ) : (
              <Text style={styles.profileFallbackText}>{item.name[0]}</Text>
            )}
          </View>
          {item.isOnline && <View style={styles.statusDot} />}
        </View>

        <View style={styles.chatContent}>
          <View style={styles.nameRow}>
            <View style={styles.nameSection}>
              <Text style={styles.nameText}>{item.name}</Text>
              <View style={styles.badgeContainer}>
                <MaterialCommunityIcons
                  name={getBadgeIcon(item.badge)}
                  size={9}
                  color="#C3CAAD"
                />
                <Text style={styles.badgeText}>{item.badge}</Text>
              </View>
            </View>
            <Text style={styles.timeText}>{item.time}</Text>
          </View>

          <Text style={styles.messagePreview} numberOfLines={2}>
            {item.lastMessage}
          </Text>

          <View style={styles.footerRow}>
            <Text style={styles.routeText}>{item.route}</Text>
            {item.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unread}</Text>
              </View>
            )}
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>

        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <MaterialCommunityIcons
              name="magnify"
              size={18}
              color="#9CA3AF"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search chats"
              placeholderTextColor="rgba(156, 163, 175, 0.5)"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          <Pressable style={styles.filterButton}>
            <MaterialCommunityIcons name="tune" size={24} color="#9CA3AF" />
          </Pressable>
        </View>

        <View style={styles.segmentedControl}>
          <Pressable
            style={[styles.segment, activeTab === 'rides' && styles.segmentActive]}
            onPress={() => setActiveTab('rides')}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === 'rides' && styles.segmentTextActive,
              ]}
            >
              Rides
            </Text>
          </Pressable>
          <Pressable
            style={[styles.segment, activeTab === 'experiences' && styles.segmentActive]}
            onPress={() => setActiveTab('experiences')}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === 'experiences' && styles.segmentTextActive,
              ]}
            >
              Experiences
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={filteredChats}
        renderItem={renderChatItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No chats here yet</Text>
            <Text style={styles.emptyText}>
              {activeTab === 'rides'
                ? 'Your ride conversations will appear here.'
                : 'Your experience group chats will appear here.'}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F102F',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 18,
  },
  title: {
    color: '#E1E0FF',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1b1c3b',
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#E1E0FF',
    fontSize: 13,
    paddingVertical: 12,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#1b1c3b',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: '#0F102F',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    padding: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  segmentActive: {
    backgroundColor: '#2d2e51',
  },
  segmentText: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '500',
  },
  segmentTextActive: {
    color: '#E1E0FF',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 100,
  },
  chatItem: {
    marginVertical: 6,
  },
  chatItemGradient: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.15)',
    gap: 12,
  },
  avatarContainer: {
    position: 'relative',
    marginTop: 2,
  },
  profileFallback: {
    width: 56,
    height: 56,
    borderRadius: 999,
    backgroundColor: '#1b1c3b',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#262747',
  },
  groupFallback: {
    backgroundColor: '#20224a',
  },
  profileFallbackText: {
    color: '#BCF600',
    fontWeight: '800',
    fontSize: 18,
  },
  statusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 999,
    backgroundColor: '#BCF600',
    borderWidth: 2,
    borderColor: '#0F102F',
  },
  chatContent: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  nameSection: {
    flex: 1,
  },
  nameText: {
    color: '#E1E0FF',
    fontSize: 14,
    fontWeight: '600',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 4,
    backgroundColor: 'rgba(45, 46, 81, 0.5)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.15)',
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: '#C3CAAD',
    fontSize: 8,
    fontWeight: '500',
  },
  timeText: {
    color: '#9CA3AF',
    fontSize: 11,
  },
  messagePreview: {
    color: '#C3CAAD',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 6,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  routeText: {
    color: '#6B7280',
    fontSize: 10,
  },
  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#C4FF0E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: {
    color: '#0F102F',
    fontSize: 9,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    color: '#E1E0FF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
});
