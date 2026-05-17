import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/welcome');
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0f102f' }}>
      <StatusBar style="light" />

      {/* Mesh gradient background */}
      <LinearGradient
        colors={[
          'rgba(188, 246, 0, 0.15)',
          'transparent',
          'rgba(255, 179, 176, 0.1)',
        ]}
        start={{ x: 0.15, y: 0.5 }}
        end={{ x: 0.85, y: 0.3 }}
        style={{ flex: 1 }}
      >
        {/* Atmospheric light bleed - top right */}
        <View
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 384,
            height: 384,
            backgroundColor: 'rgba(188, 246, 0, 0.05)',
            borderRadius: 999,
            opacity: 0.5,
          }}
        />

        {/* Atmospheric light bleed - bottom left */}
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: 384,
            height: 384,
            backgroundColor: 'rgba(255, 179, 176, 0.05)',
            borderRadius: 999,
            opacity: 0.5,
          }}
        />

        {/* Main Content */}
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <Image
            source={require('../assets/logo.png')}
            style={{ width: 350, height: 350, resizeMode: 'contain' }}
          />

          <Text
            style={{
              color: '#e1e0ff',
              fontSize: 18,
              fontWeight: '600',
              marginTop: -40,
              letterSpacing: 0.5,
            }}
          >
            Connect. Split. Save
          </Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
