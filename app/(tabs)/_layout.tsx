// app/(tabs)/_layout.tsx
import React from 'react';
import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: 16,
          height: 64,
          borderRadius: 999,
          backgroundColor: 'rgba(26, 27, 59, 0.95)',
          borderTopColor: 'transparent',
          elevation: 0,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
        },
        tabBarActiveTintColor: '#C4FF0E',
        tabBarInactiveTintColor: '#6B7280',
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="home"
        options={{
          title: '',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 999,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: focused ? '#C4FF0E' : 'transparent',
                shadowColor: focused ? '#C4FF0E' : 'transparent',
                shadowOpacity: 0.4,
                shadowRadius: 12,
                elevation: focused ? 8 : 0,
              }}
            >
              <MaterialCommunityIcons name="home" size={22} color={focused ? '#151F00' : color} />
            </View>
          ),
        }}
      />

      {/* Explore */}
      <Tabs.Screen
        name="prebooks"
        options={{
          title: '',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 999,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: focused ? '#C4FF0E' : 'transparent',
                shadowColor: focused ? '#C4FF0E' : 'transparent',
                shadowOpacity: 0.4,
                shadowRadius: 12,
                elevation: focused ? 8 : 0,
              }}
            >
              <MaterialCommunityIcons name="magnify" size={22} color={focused ? '#151F00' : color} />
            </View>
          ),
        }}
      />

      {/* Trips */}
      <Tabs.Screen
        name="spllit"
        options={{
          title: '',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 999,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: focused ? '#C4FF0E' : 'transparent',
                shadowColor: focused ? '#C4FF0E' : 'transparent',
                shadowOpacity: 0.4,
                shadowRadius: 12,
                elevation: focused ? 8 : 0,
              }}
            >
              <MaterialCommunityIcons name="bookmark-outline" size={22} color={focused ? '#151F00' : color} />
            </View>
          ),
        }}
      />

      {/* Messages */}
      <Tabs.Screen
        name="chats"
        options={{
          title: '',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 999,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: focused ? '#C4FF0E' : 'transparent',
                shadowColor: focused ? '#C4FF0E' : 'transparent',
                shadowOpacity: 0.4,
                shadowRadius: 12,
                elevation: focused ? 8 : 0,
              }}
            >
              <MaterialCommunityIcons name="chat-outline" size={22} color={focused ? '#151F00' : color} />
            </View>
          ),
        }}
      />

      {/* Hidden Notifications Route */}
      <Tabs.Screen
        name="notifications"
        options={{
          href: null,
        }}
      />

      {/* Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          title: '',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 999,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: focused ? '#C4FF0E' : 'transparent',
                shadowColor: focused ? '#C4FF0E' : 'transparent',
                shadowOpacity: 0.4,
                shadowRadius: 12,
                elevation: focused ? 8 : 0,
              }}
            >
              <MaterialCommunityIcons name="account-outline" size={22} color={focused ? '#151F00' : color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
