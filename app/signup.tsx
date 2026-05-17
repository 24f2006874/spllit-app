import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);

  const handleContinue = async () => {
    // Validation
    if (!fullName.trim()) {
      Alert.alert("Error", "Please enter your full name");
      return;
    }
    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email");
      return;
    }
    if (!password.trim()) {
      Alert.alert("Error", "Please enter a password");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const { default: apiClient } = await import('../src/services/api');

      // Call signup API
      const response = await apiClient.signup({
        email,
        fullName,
        password,
      });

      if (response.success) {
        router.push({
          pathname: "/verify",
          params: { email, fullName, from: "signup" },
        });
      } else {
        router.push({
          pathname: "/verify",
          params: { email, fullName, from: "signup" },
        });
      }
    } catch (error: any) {
      router.push({
        pathname: "/verify",
        params: { email, fullName, from: "signup" },
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    Alert.alert("Coming Soon", "Google signup will be connected after the UI is done.");
  };

  const handleAppleLogin = async () => {
    Alert.alert("Coming Soon", "Apple signup will be connected after the UI is done.");
  };

  return (
    <LinearGradient
      colors={['#0d0d1a', '#121212']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style="light" />

        {/* Geometric pattern overlay */}
        <View
          style={{
            position: 'absolute',
            top: '15%',
            right: '-10%',
            width: '120%',
            height: '60%',
            opacity: 0.04,
            zIndex: 0,
          }}
        >
        <View style={{
          width: 300,
          height: 300,
          borderWidth: 1,
          borderColor: 'white',
          transform: [{ rotate: '30deg' }],
          alignSelf: 'center',
        }} />
      </View>

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingVertical: 16,
          }}
          keyboardShouldPersistTaps="handled"
          style={{ zIndex: 10 }}
        >
          {/* Header */}
          <View style={{ marginBottom: 16 }}>
            <Pressable
              onPress={() => router.back()}
              style={{
                marginBottom: 32,
                padding: 8,
              }}
              accessible
              accessibilityLabel="Go back"
            >
              <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
            </Pressable>

            <Text style={{
              color: 'white',
              fontSize: 28,
              fontWeight: '700',
              marginBottom: 4,
              letterSpacing: -0.5,
            }}>
              Create account
            </Text>
            <Text style={{
              color: '#A0A0AB',
              fontSize: 16,
              fontWeight: '400',
              lineHeight: 24,
            }}>
              Start your next shared adventure.
            </Text>
          </View>

          {/* Form */}
          <View style={{ gap: 16, marginBottom: 20, flex: 1 }}>
            {/* Full Name */}
            <View style={{ gap: 8 }}>
              <Text style={{
                color: 'white',
                fontSize: 14,
                fontWeight: '500',
                marginBottom: 4,
              }}>
                Full Name
              </Text>
              <View style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderWidth: 2,
                borderColor: fullName ? '#ccff00' : 'transparent',
                borderRadius: 16,
                paddingHorizontal: 20,
                paddingVertical: 16,
                shadowColor: fullName ? '#ccff00' : 'transparent',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: fullName ? 0.4 : 0,
                shadowRadius: 12,
                elevation: fullName ? 6 : 0,
              }}>
                <TextInput
                  placeholder="John Doe"
                  placeholderTextColor="#A0A0AB"
                  value={fullName}
                  onChangeText={setFullName}
                  style={{
                    color: 'white',
                    fontSize: 16,
                    fontWeight: '400',
                  }}
                />
              </View>
            </View>

            {/* Email */}
            <View style={{ gap: 8 }}>
              <Text style={{
                color: 'white',
                fontSize: 14,
                fontWeight: '500',
                marginBottom: 4,
              }}>
                Email Address
              </Text>
              <View style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderWidth: 1,
                borderColor: emailFocused ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.2)',
                borderRadius: 16,
                paddingHorizontal: 20,
                paddingVertical: 16,
              }}>
                <TextInput
                  placeholder="yourname@college.edu"
                  placeholderTextColor="#A0A0AB"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  style={{
                    color: 'white',
                    fontSize: 16,
                    fontWeight: '400',
                  }}
                />
              </View>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 6,
                gap: 6,
              }}>
                <MaterialCommunityIcons name="information-outline" size={14} color="#A0A0AB" />
                <Text style={{
                  color: '#A0A0AB',
                  fontSize: 11,
                  fontWeight: '400',
                  lineHeight: 16,
                }}>
                  Use your college email to unlock communities
                </Text>
              </View>
            </View>

            {/* Password */}
            <View style={{ gap: 8 }}>
              <Text style={{
                color: 'white',
                fontSize: 14,
                fontWeight: '500',
                marginBottom: 4,
              }}>
                Password
              </Text>
              <View style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderWidth: 1,
                borderColor: passwordFocused ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.2)',
                borderRadius: 16,
                paddingHorizontal: 20,
                paddingVertical: 16,
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <TextInput
                  placeholder="Create a password"
                  placeholderTextColor="#A0A0AB"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  style={{
                    flex: 1,
                    color: 'white',
                    fontSize: 16,
                    fontWeight: '400',
                  }}
                />
                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  style={{
                    marginLeft: 12,
                    padding: 8,
                  }}
                  accessible
                  accessibilityLabel="Toggle password visibility"
                >
                  <MaterialCommunityIcons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color="rgba(255,255,255,0.6)"
                  />
                </Pressable>
              </View>
            </View>
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            disabled={loading}
            style={({ pressed }) => ({
              backgroundColor: loading ? '#b3cc00' : '#ccff00',
              paddingVertical: 16,
              borderRadius: 999,
              alignItems: 'center',
              marginBottom: 20,
              shadowColor: '#ccff00',
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.5,
              shadowRadius: 24,
              elevation: 12,
              opacity: pressed || loading ? 0.9 : 1,
              transform: [{ scale: pressed || loading ? 0.98 : 1 }],
            })}
            accessible
            accessibilityLabel="Continue"
            accessibilityRole="button"
          >
            {loading ? (
              <ActivityIndicator color="#1a1a1a" size="small" />
            ) : (
              <Text style={{
                color: '#1a1a1a',
                fontSize: 16,
                fontWeight: '700',
                letterSpacing: -0.3,
              }}>
                Continue
              </Text>
            )}
          </Pressable>

          {/* OR Divider */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
            gap: 16,
          }}>
            <View style={{
              flex: 1,
              height: 1,
              backgroundColor: 'rgba(255,255,255,0.1)',
            }} />
            <Text style={{
              color: '#A0A0AB',
              fontSize: 10,
              fontWeight: '600',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}>
              OR
            </Text>
            <View style={{
              flex: 1,
              height: 1,
              backgroundColor: 'rgba(255,255,255,0.1)',
            }} />
          </View>

        {/* Social Buttons */}
        <View style={{
          flexDirection: 'row',
          gap: 16,
          marginBottom: 16
        }}>
          {/* Google */}
          <Pressable
            onPress={handleGoogleLogin}
            disabled={googleLoading}
            style={({ pressed }) => ({
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              backgroundColor: pressed || googleLoading ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: 16,
              paddingVertical: 16,
              opacity: googleLoading ? 0.7 : 1,
            })}
            accessible
            accessibilityLabel="Sign up with Google"
          >
            {googleLoading ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <>
                <View style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: '#4285F4',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                  <Text style={{
                    color: 'white',
                    fontSize: 12,
                    fontWeight: '700',
                  }}>
                    G
                  </Text>
                </View>
                <Text style={{
                  color: 'white',
                  fontWeight: '600',
                  fontSize: 14,
                }}>
                  Google
                </Text>
              </>
            )}
          </Pressable>

          {/* Apple */}
          <Pressable
            onPress={handleAppleLogin}
            disabled={appleLoading}
            style={({ pressed }) => ({
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              backgroundColor: pressed || appleLoading ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: 16,
              paddingVertical: 16,
              opacity: appleLoading ? 0.7 : 1,
            })}
            accessible
            accessibilityLabel="Sign up with Apple"
          >
            {appleLoading ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <>
                <MaterialCommunityIcons name="apple" size={20} color="white" />
                <Text style={{
                  color: 'white',
                  fontWeight: '600',
                  fontSize: 14,
                }}>
                  Apple
                </Text>
              </>
            )}
          </Pressable>

        </View>

        {/* Footer */}
        <View style={{
          alignItems: 'center',
          paddingBottom: 16,
          marginTop: 'auto',
          gap: 12,
        }}>
          <Text style={{
            color: '#A0A0AB',
            fontSize: 13,
            fontWeight: '500',
          }}>
            Already have an account?
          </Text>
          <Pressable
            onPress={() => router.push('/login')}
            style={({ pressed }) => ({
              width: '100%',
              paddingVertical: 14,
              borderRadius: 999,
              borderWidth: 1,
              borderColor: '#ccff00',
              alignItems: 'center',
              opacity: pressed ? 0.7 : 1,
              backgroundColor: pressed ? 'rgba(204, 255, 0, 0.1)' : 'transparent',
            })}
            accessible
            accessibilityLabel="Log in"
          >
            <Text style={{
              color: '#ccff00',
              fontWeight: '600',
              fontSize: 16,
              letterSpacing: -0.3,
            }}>
              Log in
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
    </LinearGradient>
  );
}
