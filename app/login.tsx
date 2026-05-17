import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { handleGoogleOAuth, handleAppleOAuth } from "@/src/services/oauth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Error", "Please enter your password");
      return;
    }

    setLoading(true);

    try {
      router.push({
        pathname: "/verify",
        params: { email, from: "login" },
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      const result = await handleGoogleOAuth();
      if (result?.success) {
        router.replace("/(tabs)/home");
      } else {
        Alert.alert("Google Login Failed", result?.error || "Could not sign in with Google.");
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    setAppleLoading(true);
    try {
      const result = await handleAppleOAuth();
      if (result?.success) {
        router.replace("/(tabs)/home");
      } else {
        Alert.alert("Apple Login Failed", result?.error || "Could not sign in with Apple.");
      }
    } finally {
      setAppleLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#0f102f", "#121433", "#0f102f"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style="light" />

        <View
          style={{
            position: "absolute",
            top: "-8%",
            right: "-10%",
            width: 240,
            height: 240,
            borderRadius: 999,
            backgroundColor: "rgba(188,246,0,0.06)",
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "-10%",
            width: 300,
            height: 300,
            borderRadius: 999,
            backgroundColor: "rgba(255,179,176,0.08)",
          }}
        />

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingVertical: 20,
            maxWidth: 480,
            width: "100%",
            alignSelf: "center",
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <Pressable
              onPress={() => router.back()}
              style={{ width: 36, height: 36, alignItems: "center", justifyContent: "center" }}
            >
              <MaterialCommunityIcons name="arrow-left" size={24} color="#C4FF0E" />
            </Pressable>
          </View>

          <View
            style={{
              flex: 1,
              justifyContent: "center",
            }}
          >
            <View
              style={{
                alignItems: "center",
                marginTop: 24,
                marginBottom: 56,
              }}
            >
              <View
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  backgroundColor: "rgba(49,50,82,0.45)",
                  borderWidth: 1,
                  borderColor: "rgba(67,73,51,0.22)",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 28,
                }}
              >
                <MaterialCommunityIcons name="lock" size={28} color="#BCF600" />
              </View>

              <Text
                style={{
                  color: "#E1E0FF",
                  fontSize: 36,
                  fontWeight: "700",
                  letterSpacing: -1,
                  marginBottom: 8,
                }}
              >
                Welcome back
              </Text>
              <Text
                style={{
                  color: "#C3CAAD",
                  fontSize: 14,
                }}
              >
                Secure Access to Spllit
              </Text>
            </View>

            <View style={{ gap: 18 }}>
              <View style={{ gap: 8 }}>
                <Text style={{ color: "#E1E0FF", fontSize: 14, fontWeight: "600" }}>
                  Email
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "rgba(9,10,41,0.6)",
                    borderWidth: 1,
                    borderColor: emailFocused ? "#A5D700" : "rgba(67,73,51,0.35)",
                    borderRadius: 18,
                    paddingHorizontal: 16,
                    paddingVertical: 15,
                  }}
                >
                  <MaterialCommunityIcons
                    name="email-outline"
                    size={20}
                    color={emailFocused ? "#BCF600" : "#C3CAAD"}
                  />
                  <TextInput
                    placeholder="Email Address"
                    placeholderTextColor="rgba(195,202,173,0.45)"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    style={{
                      flex: 1,
                      marginLeft: 12,
                      color: "#E1E0FF",
                      fontSize: 16,
                    }}
                  />
                </View>
              </View>

              <View style={{ gap: 8 }}>
                <Text style={{ color: "#E1E0FF", fontSize: 14, fontWeight: "600" }}>
                  Password
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "rgba(9,10,41,0.6)",
                    borderWidth: 1,
                    borderColor: passwordFocused ? "#A5D700" : "rgba(67,73,51,0.35)",
                    borderRadius: 18,
                    paddingHorizontal: 16,
                    paddingVertical: 15,
                  }}
                >
                  <MaterialCommunityIcons
                    name="key-variant"
                    size={20}
                    color={passwordFocused ? "#BCF600" : "#C3CAAD"}
                  />
                  <TextInput
                    placeholder="Password"
                    placeholderTextColor="rgba(195,202,173,0.45)"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    style={{
                      flex: 1,
                      marginLeft: 12,
                      color: "#E1E0FF",
                      fontSize: 16,
                    }}
                  />
                  <Pressable onPress={() => setShowPassword((current) => !current)}>
                    <MaterialCommunityIcons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color="#C3CAAD"
                    />
                  </Pressable>
                </View>
              </View>

              <View style={{ alignItems: "flex-end", marginTop: -4 }}>
                <Pressable>
                  <Text style={{ color: "rgba(225,224,255,0.7)", fontSize: 14 }}>
                    Forgot password?
                  </Text>
                </Pressable>
              </View>

              <Pressable
                onPress={handleLogin}
                disabled={loading}
                style={({ pressed }) => ({
                  borderRadius: 999,
                  overflow: "hidden",
                  marginTop: 8,
                  opacity: pressed || loading ? 0.92 : 1,
                  transform: [{ scale: pressed || loading ? 0.99 : 1 }],
                })}
              >
                <LinearGradient
                  colors={["#BCF600", "#A5D700"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    paddingVertical: 18,
                    alignItems: "center",
                    shadowColor: "#BCF600",
                    shadowOffset: { width: 0, height: 8 },
                    shadowOpacity: 0.2,
                    shadowRadius: 20,
                    elevation: 8,
                  }}
                >
                  {loading ? (
                    <ActivityIndicator color="#151F00" size="small" />
                  ) : (
                    <Text
                      style={{
                        color: "#151F00",
                        fontSize: 18,
                        fontWeight: "800",
                      }}
                    >
                      Log In
                    </Text>
                  )}
                </LinearGradient>
              </Pressable>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 16,
                marginTop: 28,
                marginBottom: 18,
              }}
            >
              <View style={{ flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.08)" }} />
              <Text
                style={{
                  color: "#C3CAAD",
                  fontSize: 10,
                  fontWeight: "700",
                  letterSpacing: 2,
                }}
              >
                OR
              </Text>
              <View style={{ flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.08)" }} />
            </View>

            <View style={{ flexDirection: "row", gap: 14 }}>
              <Pressable
                onPress={handleGoogleLogin}
                disabled={googleLoading}
                style={({ pressed }) => ({
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  backgroundColor: pressed || googleLoading ? "rgba(255,255,255,0.1)" : "rgba(27,28,59,0.6)",
                  borderWidth: 1,
                  borderColor: "rgba(67,73,51,0.25)",
                  borderRadius: 18,
                  paddingVertical: 16,
                  opacity: googleLoading ? 0.75 : 1,
                })}
              >
                {googleLoading ? (
                  <ActivityIndicator color="#E1E0FF" size="small" />
                ) : (
                  <>
                    <View
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 11,
                        backgroundColor: "#4285F4",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text style={{ color: "#fff", fontSize: 12, fontWeight: "800" }}>G</Text>
                    </View>
                    <Text style={{ color: "#E1E0FF", fontSize: 14, fontWeight: "700" }}>
                      Google
                    </Text>
                  </>
                )}
              </Pressable>

              <Pressable
                onPress={handleAppleLogin}
                disabled={appleLoading}
                style={({ pressed }) => ({
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  backgroundColor: pressed || appleLoading ? "rgba(255,255,255,0.1)" : "rgba(27,28,59,0.6)",
                  borderWidth: 1,
                  borderColor: "rgba(67,73,51,0.25)",
                  borderRadius: 18,
                  paddingVertical: 16,
                  opacity: appleLoading ? 0.75 : 1,
                })}
              >
                {appleLoading ? (
                  <ActivityIndicator color="#E1E0FF" size="small" />
                ) : (
                  <>
                    <MaterialCommunityIcons name="apple" size={20} color="#E1E0FF" />
                    <Text style={{ color: "#E1E0FF", fontSize: 14, fontWeight: "700" }}>
                      Apple
                    </Text>
                  </>
                )}
              </Pressable>
            </View>
          </View>

          <View style={{ alignItems: "center", marginTop: 36 }}>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                backgroundColor: "rgba(27,28,59,0.6)",
                borderWidth: 1,
                borderColor: "rgba(67,73,51,0.25)",
                borderRadius: 999,
                paddingHorizontal: 22,
                paddingVertical: 14,
              }}
            >
              <MaterialCommunityIcons name="face-recognition" size={20} color="#BCF600" />
              <Text style={{ color: "#E1E0FF", fontSize: 14, fontWeight: "600" }}>
                Use Face ID
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}
