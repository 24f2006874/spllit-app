import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
}

export default function ChatDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id?: string;
    name?: string;
    type?: 'ride' | 'experience';
    isGroup?: string;
  }>();
  const [messageText, setMessageText] = useState('');
  const isExperienceChat = params.type === 'experience';
  const isGroupChat = params.isGroup === 'true';

  const [messages, setMessages] = useState<ChatMessage[]>(
    isExperienceChat
      ? [
          { id: '1', text: 'Ali: Welcome everyone. We meet at the hotel lobby at 11:30 PM.', isUser: false },
          { id: '2', text: 'I’ll be there 10 minutes early.', isUser: true },
          { id: '3', text: 'Maria: Can we bring a friend if there is space?', isUser: false },
        ]
      : [
          { id: '1', text: 'Hi! Just confirming our ride tomorrow. Does 8 AM still work for you?', isUser: false },
          { id: '2', text: 'Yes, 8 AM is perfect. See you then!', isUser: true },
          { id: '3', text: 'Great. I\'ll be in a silver Prius near the cafe.', isUser: false },
        ]
  );

  const handleSend = () => {
    if (!messageText.trim()) return;

    setMessages((current) => [
      ...current,
      { id: Date.now().toString(), text: messageText.trim(), isUser: true },
    ]);
    setMessageText('');
  };

  const quickActions = isExperienceChat
    ? ['What should I bring?', 'What time do we meet?', 'Any spot left?']
    : ['Running late?', 'Exact pickup spot?', 'Quiet ride preferred?'];

  const renderMessage = ({ item }: { item: ChatMessage }) => (
    <View style={[styles.messageWrapper, item.isUser ? styles.userMessageWrapper : styles.coTravellerWrapper]}>
      <LinearGradient
        colors={
          item.isUser
            ? ['rgba(196, 255, 14, 0.15)', 'rgba(196, 255, 14, 0.05)']
            : ['rgba(27, 28, 59, 0.6)', 'rgba(27, 28, 59, 0.4)']
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.messageBubble, item.isUser ? styles.userBubble : styles.coTravellerBubble]}
      >
        <Text style={styles.messageText}>{item.text}</Text>
      </LinearGradient>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['rgba(12, 16, 47, 0.8)', 'rgba(12, 16, 47, 0.4)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <Pressable onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#E1E0FF" />
          </Pressable>

          <View style={styles.profileSection}>
            <View style={styles.avatarContainer}>
              <View style={styles.profileFallback}>
                {isGroupChat ? (
                  <MaterialCommunityIcons name="account-group-outline" size={18} color="#BCF600" />
                ) : (
                  <Text style={styles.profileFallbackText}>{String(params.name || 'A')[0]}</Text>
                )}
              </View>
              <View style={styles.statusDot} />
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.coTravellerName}>{params.name || 'Alex'}</Text>
              <View style={styles.badgeContainer}>
                <MaterialCommunityIcons
                  name={isExperienceChat ? 'account-group-outline' : 'book-outline'}
                  size={10}
                  color="#C3CAAD"
                />
                <Text style={styles.badgeText}>{isExperienceChat ? 'Group Chat' : 'Quiet Reader'}</Text>
              </View>
            </View>
          </View>

          <View style={styles.actionButtons}>
            <Pressable style={styles.actionButton}>
              <MaterialCommunityIcons name="shield" size={20} color="#C4FF0E" />
            </Pressable>
            <Pressable style={styles.actionButton}>
              <MaterialCommunityIcons name="phone" size={20} color="#E1E0FF" />
            </Pressable>
          </View>
        </View>

        <View style={styles.tripBanner}>
          <View style={styles.tripIcon}>
            <MaterialCommunityIcons name="routes" size={16} color="#BCF600" />
          </View>
          <View style={styles.tripInfo}>
            <Text style={styles.tripRoute}>
              {isExperienceChat ? 'Midnight Desert Safari' : 'SF to Palo Alto'}
            </Text>
            <Text style={styles.tripTime}>
              {isExperienceChat ? 'Tonight 11:30 PM meetup' : 'Tomorrow 8:00 AM'}
            </Text>
          </View>
          <Pressable>
            <MaterialCommunityIcons name="close" size={16} color="#C3CAAD" />
          </Pressable>
        </View>
      </LinearGradient>

      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
      />

      <LinearGradient
        colors={['rgba(15, 16, 47, 0.5)', 'rgba(15, 16, 47, 0.8)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.inputArea}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.quickActionsScroll}
          contentContainerStyle={styles.quickActionsContent}
        >
          {quickActions.map((action) => (
            <Pressable key={action} style={styles.quickAction}>
              <Text style={styles.quickActionText}>{action}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.inputContainer}>
          <Pressable style={styles.inputIcon}>
            <MaterialCommunityIcons name="plus-circle" size={20} color="#C3CAAD" />
          </Pressable>
          <Pressable style={styles.inputIcon}>
            <MaterialCommunityIcons name="image-outline" size={20} color="#C3CAAD" />
          </Pressable>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="rgba(225, 224, 255, 0.3)"
            value={messageText}
            onChangeText={setMessageText}
            multiline
          />
          <Pressable style={styles.sendButton} onPress={handleSend}>
            <MaterialCommunityIcons name="send" size={16} color="#0F102F" />
          </Pressable>
        </View>
      </LinearGradient>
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
    paddingTop: 34,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(141, 148, 121, 0.1)',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  profileSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
    gap: 10,
  },
  avatarContainer: {
    position: 'relative',
  },
  profileFallback: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: '#1b1c3b',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#262747',
  },
  profileFallbackText: {
    color: '#BCF600',
    fontWeight: '800',
    fontSize: 14,
  },
  statusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: '#BCF600',
    borderWidth: 2,
    borderColor: '#0F102F',
  },
  profileInfo: {
    flex: 1,
  },
  coTravellerName: {
    color: '#C4FF0E',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
    backgroundColor: 'rgba(27, 28, 59, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(67, 73, 51, 0.3)',
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: '#C3CAAD',
    fontSize: 8,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: 'rgba(38, 39, 71, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(38, 39, 71, 0.4)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.15)',
    gap: 12,
  },
  tripIcon: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: 'rgba(27, 28, 59, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripInfo: {
    flex: 1,
  },
  tripRoute: {
    color: '#E1E0FF',
    fontSize: 12,
    fontWeight: '600',
  },
  tripTime: {
    color: '#C3CAAD',
    fontSize: 11,
    marginTop: 2,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 10,
  },
  messageWrapper: {
    marginVertical: 4,
  },
  userMessageWrapper: {
    alignItems: 'flex-end',
    paddingRight: 12,
  },
  coTravellerWrapper: {
    alignItems: 'flex-start',
    paddingLeft: 12,
  },
  messageBubble: {
    maxWidth: '85%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
  },
  userBubble: {
    borderTopRightRadius: 4,
    borderColor: 'rgba(196, 255, 14, 0.2)',
  },
  coTravellerBubble: {
    borderTopLeftRadius: 4,
    borderColor: 'rgba(141, 148, 121, 0.15)',
  },
  messageText: {
    color: '#E1E0FF',
    fontSize: 13,
    lineHeight: 18,
  },
  inputArea: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 78,
    borderTopWidth: 1,
    borderTopColor: 'rgba(141, 148, 121, 0.1)',
  },
  quickActionsScroll: {
    marginBottom: 10,
  },
  quickActionsContent: {
    gap: 8,
    paddingRight: 8,
  },
  quickAction: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(27, 28, 59, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
  },
  quickActionText: {
    color: '#C3CAAD',
    fontSize: 11,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: 'rgba(9, 10, 41, 0.9)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.3)',
    gap: 8,
    marginBottom: 12,
  },
  inputIcon: {
    padding: 4,
  },
  input: {
    flex: 1,
    color: '#E1E0FF',
    fontSize: 13,
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: '#BCF600',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
