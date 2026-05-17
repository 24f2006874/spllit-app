import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const starterInterests = [
  { label: "Hiking", icon: "hiking" },
  { label: "Photography", icon: "camera-outline" },
  { label: "Nightlife", icon: "party-popper" },
  { label: "Foodie", icon: "silverware-fork-knife" },
  { label: "Yoga", icon: "meditation" },
  { label: "Scuba Diving", icon: "fish" },
  { label: "Art & Culture", icon: "palette-outline" },
  { label: "Road Trips", icon: "car-outline" },
  { label: "Local Cuisine", icon: "food-outline" },
  { label: "Backpacking", icon: "bag-personal-outline" },
];

export default function InterestsPage() {
  const router = useRouter();
  const { fullName, email, bio, selectedStyles, profileImage } = useLocalSearchParams<{
    fullName?: string;
    email?: string;
    bio?: string;
    selectedStyles?: string;
    profileImage?: string;
  }>();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Hiking",
    "Foodie",
    "Road Trips",
  ]);
  const [customInterest, setCustomInterest] = useState("");

  const toggleInterest = (label: string) => {
    setSelectedInterests((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    );
  };

  const addCustomInterest = () => {
    const value = customInterest.trim();
    if (!value) return;

    if (!selectedInterests.includes(value)) {
      setSelectedInterests((current) => [...current, value]);
    }

    setCustomInterest("");
  };

  const goNextWithData = () => {
    router.push({
      pathname: "/profile-preview",
      params: {
        fullName: fullName || "",
        email: email || "",
        bio: bio || "",
        selectedStyles: selectedStyles || "[]",
        selectedInterests: JSON.stringify(selectedInterests),
        profileImage: profileImage || "",
      },
    });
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

        <View
          style={{
            position: "absolute",
            top: -80,
            left: -80,
            width: 260,
            height: 260,
            borderRadius: 999,
            backgroundColor: "rgba(188,246,0,0.05)",
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: -100,
            right: -80,
            width: 340,
            height: 340,
            borderRadius: 999,
            backgroundColor: "rgba(255,179,176,0.06)",
          }}
        />

        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 14,
            paddingBottom: 142,
            maxWidth: 520,
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 28,
            }}
          >
            <Pressable
              onPress={() => router.back()}
              style={{ width: 36, height: 36, alignItems: "center", justifyContent: "center" }}
            >
              <MaterialCommunityIcons name="arrow-left" size={24} color="#C4FF0E" />
            </Pressable>

            <View style={{ flex: 1, marginLeft: 14, flexDirection: "row", alignItems: "center", gap: 14 }}>
              <View
                style={{
                  flex: 1,
                  height: 6,
                  backgroundColor: "#090A29",
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <LinearGradient
                  colors={["#BCF600", "#BCF600", "#D2FF62"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{ width: "66%", height: "100%" }}
                />
              </View>
              <Text style={{ color: "#BCF600", fontSize: 12, fontWeight: "800", letterSpacing: 1.5 }}>
                66%
              </Text>
            </View>
          </View>

          <View style={{ marginBottom: 30 }}>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 38,
                fontWeight: "700",
                letterSpacing: -1,
                marginBottom: 12,
              }}
            >
              What drives you?
            </Text>
            <Text
              style={{
                color: "#C3CAAD",
                fontSize: 16,
                lineHeight: 24,
              }}
            >
              Select the interests that spark your wanderlust. We use these to curate your perfect itinerary.
            </Text>
          </View>

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 22 }}>
            {starterInterests.map((interest) => {
              const active = selectedInterests.includes(interest.label);

              return (
                <Pressable
                  key={interest.label}
                  onPress={() => toggleInterest(interest.label)}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 8,
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    borderRadius: 14,
                    backgroundColor: active ? "rgba(188,246,0,0.1)" : "#090A29",
                    borderWidth: 1,
                    borderColor: active ? "rgba(188,246,0,0.35)" : "rgba(67,73,51,0.22)",
                  }}
                >
                  <MaterialCommunityIcons
                    name={interest.icon as any}
                    size={18}
                    color={active ? "#BCF600" : "#C3CAAD"}
                  />
                  <Text
                    style={{
                      color: active ? "#BCF600" : "#C3CAAD",
                      fontSize: 14,
                      fontWeight: active ? "700" : "500",
                    }}
                  >
                    {interest.label}
                  </Text>
                </Pressable>
              );
            })}

            {selectedInterests
              .filter((interest) => !starterInterests.some((item) => item.label === interest))
              .map((interest) => (
                <Pressable
                  key={interest}
                  onPress={() => toggleInterest(interest)}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 8,
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    borderRadius: 14,
                    backgroundColor: "rgba(188,246,0,0.1)",
                    borderWidth: 1,
                    borderColor: "rgba(188,246,0,0.35)",
                  }}
                >
                  <MaterialCommunityIcons name="star-four-points-outline" size={18} color="#BCF600" />
                  <Text style={{ color: "#BCF600", fontSize: 14, fontWeight: "700" }}>{interest}</Text>
                </Pressable>
              ))}
          </View>

          <View style={{ marginBottom: 32, gap: 10 }}>
            <Text
              style={{
                color: "#C3CAAD",
                fontSize: 12,
                fontWeight: "700",
                letterSpacing: 1.5,
              }}
            >
              ADD YOUR OWN
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
              }}
            >
              <TextInput
                placeholder="Write your own interest"
                placeholderTextColor="rgba(195,202,173,0.45)"
                value={customInterest}
                onChangeText={setCustomInterest}
                style={{
                  flex: 1,
                  backgroundColor: "#090A29",
                  borderWidth: 1,
                  borderColor: "rgba(67,73,51,0.22)",
                  borderRadius: 16,
                  color: "#E1E0FF",
                  fontSize: 15,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                }}
              />
              <Pressable
                onPress={addCustomInterest}
                style={{
                  backgroundColor: "rgba(188,246,0,0.12)",
                  borderWidth: 1,
                  borderColor: "rgba(188,246,0,0.35)",
                  borderRadius: 14,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                }}
              >
                <Text style={{ color: "#BCF600", fontWeight: "800", fontSize: 13 }}>ADD</Text>
              </Pressable>
            </View>
          </View>

          <View
            style={{
              position: "relative",
              borderRadius: 26,
              overflow: "hidden",
              borderWidth: 1,
              borderColor: "rgba(67,73,51,0.18)",
              backgroundColor: "rgba(27,28,59,0.65)",
              padding: 22,
            }}
          >
            <View
              style={{
                position: "absolute",
                top: -26,
                right: -26,
                width: 120,
                height: 120,
                borderRadius: 999,
                backgroundColor: "rgba(255,179,176,0.12)",
              }}
            />

            <View style={{ flexDirection: "row", gap: 14, marginBottom: 18 }}>
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 999,
                  backgroundColor: "#313252",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MaterialCommunityIcons name="shield-account-outline" size={24} color="#BCF600" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "700", marginBottom: 6 }}>
                  Verify Identity
                </Text>
                <Text style={{ color: "#C3CAAD", fontSize: 14, lineHeight: 21 }}>
                  Boost your trip approval. Verified profiles are{" "}
                  <Text style={{ color: "#FFDAD8", fontWeight: "700" }}>3x more likely</Text> to get booked.
                </Text>
              </View>
            </View>

            <Pressable
              onPress={goNextWithData}
              style={{
                backgroundColor: "rgba(53,54,87,0.28)",
                borderRadius: 999,
                paddingVertical: 14,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <Text style={{ color: "#E1E0FF", fontSize: 14, fontWeight: "800", letterSpacing: 1 }}>
                VERIFY NOW
              </Text>
              <MaterialCommunityIcons name="check-decagram-outline" size={18} color="#E1E0FF" />
            </Pressable>
          </View>
        </ScrollView>

        <View
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            paddingHorizontal: 24,
            paddingTop: 18,
            paddingBottom: 24,
          }}
        >
          <LinearGradient
            colors={["rgba(15,16,47,0)", "rgba(15,16,47,0.92)", "#0f102f"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ position: "absolute", left: 0, right: 0, top: -42, bottom: 0 }}
          />

          <View
            style={{
              maxWidth: 520,
              width: "100%",
              alignSelf: "center",
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
          >
            <Pressable onPress={goNextWithData}>
              <Text style={{ color: "#C3CAAD", fontSize: 15, fontWeight: "700" }}>Skip for now</Text>
            </Pressable>

            <Pressable
              onPress={goNextWithData}
              style={({ pressed }) => ({
                flex: 1,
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
                  paddingVertical: 16,
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Text style={{ color: "#151F00", fontSize: 14, fontWeight: "800", letterSpacing: 1.4 }}>
                  NEXT
                </Text>
                <MaterialCommunityIcons name="arrow-right" size={18} color="#151F00" />
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
