import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function WelcomePage() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0e27' }}>
      <StatusBar style="light" />

      {/* Radial gradient overlay */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '100%',
          height: '60%',
          backgroundColor: 'rgba(74, 0, 224, 0.2)',
          borderRadius: 999,
          opacity: 0.6,
        }}
      />

      {/* Logo + Tagline Centered */}
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 32,
        }}
      >
        {/* Logo */}
        <Image
          source={require('../assets/logo.png')}
          style={{
            width: 300,
            height: 350,
            resizeMode: 'contain',
            marginBottom: -45,
          }}
        />

        {/* Tagline */}
        <Text
          style={{
            color: '#e1e0ff',
            fontSize: 22,
            fontWeight: '600',
            letterSpacing: 0.5,
            marginTop: -10,
          }}
        >
          Connect. Split. Save
        </Text>
      </View>

      {/* Content Section */}
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 32,
          paddingBottom: 24,
        }}
      >

        {/* Action Buttons */}
        <View style={{ width: '100%', maxWidth: 340, gap: 16 }}>
          {/* Sign Up Button with gradient */}
          <Pressable onPress={() => router.push('/signup')}>
            <LinearGradient
              colors={['#d4ff00', '#00f2ff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                width: '100%',
                paddingVertical: 16,
                borderRadius: 999,
                alignItems: 'center',
                shadowColor: '#d4ff00',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.4,
                shadowRadius: 20,
                elevation: 10,
              }}
            >
              <Text
                style={{
                  color: '#000',
                  fontSize: 18,
                  fontWeight: '700',
                }}
              >
                Sign Up
              </Text>
            </LinearGradient>
          </Pressable>

          {/* Log In Button */}
          <Pressable
            onPress={() => router.push('/login')}
            style={{
              width: '100%',
              paddingVertical: 16,
              borderRadius: 999,
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.3)',
            }}
          >
            <Text
              style={{
                color: '#fff',
                fontSize: 18,
                fontWeight: '700',
              }}
            >
              Log In
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Footer */}
      <View
        style={{
          paddingBottom: 40,
          alignItems: 'center',
          paddingHorizontal: 32,
        }}
      >
        <Text
          style={{
            color: '#9CA3AF',
            fontSize: 12,
            textAlign: 'center',
            lineHeight: 18,
          }}
        >
          By continuing, you agree to our{' '}
          <Text
            style={{ textDecorationLine: 'underline', color: '#9CA3AF' }}
            onPress={() => router.push('/policy')}
          >
            Terms
          </Text>{' '}
          and{' '}
          <Text
            style={{ textDecorationLine: 'underline', color: '#9CA3AF' }}
            onPress={() => router.push('/policy')}
          >
            Privacy Policy
          </Text>
          .
        </Text>
      </View>
    </SafeAreaView>
  );
}