import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack>
        {/* Onboarding Screens */}
        <Stack.Screen 
          name="splash" 
          options={{ headerShown: false }} 
        />
        
        <Stack.Screen 
          name="welcome" 
          options={{ headerShown: false }} 
        />

        {/* Auth Screens */}
        <Stack.Screen 
          name="login" 
          options={{ headerShown: false }} 
        />

        <Stack.Screen 
          name="signup" 
          options={{ headerShown: false }} 
        />

        <Stack.Screen 
          name="verify" 
          options={{ headerShown: false }} 
        />

        {/* Profile Setup */}
        <Stack.Screen 
          name="profile" 
          options={{ headerShown: false }} 
        />

        <Stack.Screen 
          name="profile-picture" 
          options={{ headerShown: false }} 
        />

        <Stack.Screen
          name="profile-preview"
          options={{ headerShown: false }}
        />

        {/* Main App */}
        <Stack.Screen 
          name="(tabs)" 
          options={{ headerShown: false }} 
        />

        <Stack.Screen
          name="create-ride"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="create-experience"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="chat-detail"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="trip-details"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="edit-profile"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="settings"
          options={{ headerShown: false }}
        />

        {/* Other */}
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', headerShown: false }}
        />

        <Stack.Screen 
          name="policy" 
          options={{ headerShown: false }} 
        />
      </Stack>
    </SafeAreaProvider>
  );
}
