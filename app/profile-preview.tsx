import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import storage from "../src/services/storage";

function parseList(value?: string) {
  if (!value) return [] as string[];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function ProfilePreviewPage() {
  const router = useRouter();
  const { bio, fullName, email, selectedStyles, selectedInterests, profileImage } = useLocalSearchParams<{
    bio?: string;
    fullName?: string;
    email?: string;
    selectedStyles?: string;
    selectedInterests?: string;
    profileImage?: string;
  }>();

  const styles = parseList(selectedStyles);
  const interests = parseList(selectedInterests);
  const previewChips = [...styles, ...interests].slice(0, 6);
  const trustScore = Math.min(100, 20 + styles.length * 10 + interests.length * 8 + (profileImage ? 20 : 0));
  const displayName = fullName?.trim() || "Spllit User";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "SU";

  const handleFinish = async () => {
    const profile = {
      fullName: displayName,
      email: email || "",
      bio: bio || "",
      profileImage: profileImage || "",
      selectedStyles: styles,
      selectedInterests: interests,
      trustScore,
    };

    await storage.setItem("spllit_profile", JSON.stringify(profile));
    router.replace("/(tabs)/home");
  };

  return (
    <LinearGradient
      colors={["#0f102f", "#131538", "#0f102f"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style="light" />

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 18,
            paddingBottom: 36,
          }}
        >
          <View style={{ marginBottom: 30 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <Text style={{ color: "#C3CAAD", fontSize: 10, fontWeight: "800", letterSpacing: 1.4 }}>
                SETUP PHASE
              </Text>
              <Text style={{ color: "#BCF600", fontSize: 10, fontWeight: "800", letterSpacing: 1.4 }}>
                100% COMPLETE
              </Text>
            </View>

            <View
              style={{
                width: "100%",
                height: 6,
                backgroundColor: "#313252",
                borderRadius: 999,
                overflow: "hidden",
                marginBottom: 26,
              }}
            >
              <LinearGradient
                colors={["#BCF600", "#A5D700"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ width: "100%", height: "100%" }}
              />
            </View>

            <Pressable
              onPress={() => router.back()}
              style={{ width: 36, height: 36, alignItems: "center", justifyContent: "center", marginBottom: 18 }}
            >
              <MaterialCommunityIcons name="arrow-left" size={24} color="#C4FF0E" />
            </Pressable>

            <Text style={{ color: "#E1E0FF", fontSize: 38, fontWeight: "700", lineHeight: 44 }}>
              Profile Setup{"\n"}
              <Text style={{ color: "#C3CAAD", fontSize: 30 }}>Final Preview</Text>
            </Text>
          </View>

          <View style={{ flex: 1, justifyContent: "center" }}>
            <View
              style={{
                backgroundColor: "rgba(27,28,59,0.6)",
                borderRadius: 28,
                padding: 28,
                borderWidth: 1,
                borderColor: "rgba(67,73,51,0.2)",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  position: "absolute",
                  width: 280,
                  height: 280,
                  borderRadius: 999,
                  backgroundColor: "rgba(188,246,0,0.08)",
                  top: 20,
                }}
              />

              <View style={{ position: "relative", marginBottom: 20 }}>
                <LinearGradient
                  colors={["rgba(188,246,0,0.8)", "#313252"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={{
                    width: 128,
                    height: 128,
                    borderRadius: 999,
                    padding: 4,
                  }}
                >
                  <View
                    style={{
                      flex: 1,
                      borderRadius: 999,
                      backgroundColor: "#090A29",
                      overflow: "hidden",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {profileImage ? (
                      <Image
                        source={{ uri: profileImage }}
                        style={{ width: "100%", height: "100%" }}
                      />
                    ) : (
                      <LinearGradient
                        colors={["#1B1C3B", "#313252"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                          width: "100%",
                          height: "100%",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Text style={{ color: "#BCF600", fontSize: 38, fontWeight: "800" }}>{initials}</Text>
                      </LinearGradient>
                    )}
                  </View>
                </LinearGradient>

                <View
                  style={{
                    position: "absolute",
                    right: 4,
                    bottom: 4,
                    backgroundColor: "#353657",
                    borderRadius: 999,
                    padding: 6,
                    borderWidth: 2,
                    borderColor: "#1B1C3B",
                  }}
                >
                  <MaterialCommunityIcons name="check-decagram" size={18} color="#BCF600" />
                </View>
              </View>

              <Text style={{ color: "#FFFFFF", fontSize: 30, fontWeight: "800", marginBottom: 20 }}>{displayName}</Text>

              <View
                style={{
                  width: "100%",
                  backgroundColor: "rgba(9,10,41,0.7)",
                  borderRadius: 18,
                  padding: 18,
                  marginBottom: 18,
                  borderWidth: 1,
                  borderColor: "rgba(67,73,51,0.15)",
                }}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <MaterialCommunityIcons name="shield-account-outline" size={16} color="#C3CAAD" />
                    <Text style={{ color: "#C3CAAD", fontSize: 11, fontWeight: "800", letterSpacing: 1.4 }}>
                      TRUST SCORE
                    </Text>
                  </View>
                  <Text style={{ color: "#E1E0FF", fontSize: 14, fontWeight: "800" }}>
                    {trustScore}<Text style={{ color: "rgba(195,202,173,0.5)" }}>/100</Text>
                  </Text>
                </View>

                <View style={{ height: 10, backgroundColor: "#262747", borderRadius: 999, overflow: "hidden" }}>
                  <LinearGradient
                    colors={["#901822", "#FFB3B0"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{ width: `${trustScore}%`, height: "100%" }}
                  />
                </View>
              </View>

              {bio ? (
                <Text
                  style={{
                    color: "#C3CAAD",
                    fontSize: 14,
                    lineHeight: 22,
                    textAlign: "center",
                    marginBottom: 18,
                  }}
                >
                  {bio}
                </Text>
              ) : null}

              <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
                {previewChips.length > 0 ? (
                  previewChips.map((chip) => (
                    <View
                      key={chip}
                      style={{
                        paddingHorizontal: 14,
                        paddingVertical: 9,
                        backgroundColor: "rgba(53,54,87,0.3)",
                        borderRadius: 999,
                        borderWidth: 1,
                        borderColor: "rgba(67,73,51,0.18)",
                      }}
                    >
                      <Text style={{ color: "#E1E0FF", fontSize: 13, fontWeight: "600" }}>{chip}</Text>
                    </View>
                  ))
                ) : (
                  <View
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 9,
                      backgroundColor: "rgba(53,54,87,0.3)",
                      borderRadius: 999,
                    }}
                  >
                    <Text style={{ color: "#E1E0FF", fontSize: 13, fontWeight: "600" }}>Explorer</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={{ paddingHorizontal: 24, paddingBottom: 28, paddingTop: 14 }}>
          <Pressable
            onPress={handleFinish}
            style={({ pressed }) => ({
              borderRadius: 999,
              overflow: "hidden",
              opacity: pressed ? 0.95 : 1,
              transform: [{ scale: pressed ? 0.99 : 1 }],
            })}
          >
            <LinearGradient
              colors={["#BCF600", "#A5D700"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                height: 56,
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "row",
                gap: 8,
              }}
            >
              <Text style={{ color: "#151F00", fontSize: 18, fontWeight: "800" }}>Looks Good!</Text>
              <MaterialCommunityIcons name="arrow-right" size={20} color="#151F00" />
            </LinearGradient>
          </Pressable>

          <Text style={{ color: "#C3CAAD", fontSize: 12, textAlign: "center", marginTop: 16 }}>
            You can edit your profile anytime.
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
