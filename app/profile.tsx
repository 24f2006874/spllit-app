import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActionSheetIOS,
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Camera from "expo-camera";
import * as ImagePicker from "expo-image-picker";

const travelStyles = [
  "Backpacker",
  "Luxury",
  "Slow Travel",
  "Adventure",
  "Cultural",
  "Foodie",
];

export default function ProfilePage() {
  const router = useRouter();
  const { fullName, email } = useLocalSearchParams<{
    fullName?: string;
    email?: string;
  }>();
  const [bio, setBio] = useState("");
  const [selectedStyles, setSelectedStyles] = useState<string[]>(["Luxury", "Adventure"]);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [cameraPermission, requestCameraPermission] = Camera.useCameraPermissions();

  const goNext = () => {
    router.push({
      pathname: "/profile-picture",
        params: {
        fullName: fullName || "",
        email: email || "",
        bio,
        selectedStyles: JSON.stringify(selectedStyles),
        profileImage: profileImage || "",
      },
    });
  };

  const handleTakePhoto = async () => {
    const permission = await requestCameraPermission();
    const granted = permission?.granted ?? cameraPermission?.granted;

    if (!granted) {
      Alert.alert("Permission needed", "Camera permission is required to take a photo.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleChooseFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission needed", "Gallery permission is required to upload a photo.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleAddPhoto = () => {
    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ["Cancel", "Take a picture", "Upload from gallery"],
          cancelButtonIndex: 0,
        },
        (buttonIndex) => {
          if (buttonIndex === 1) handleTakePhoto();
          if (buttonIndex === 2) handleChooseFromGallery();
        }
      );
      return;
    }

    Alert.alert("Add Photo", "Choose how you want to add your profile photo.", [
      { text: "Cancel", style: "cancel" },
      { text: "Take a picture", onPress: handleTakePhoto },
      { text: "Upload from gallery", onPress: handleChooseFromGallery },
    ]);
  };

  const toggleStyle = (style: string) => {
    setSelectedStyles((current) =>
      current.includes(style)
        ? current.filter((item) => item !== style)
        : [...current, style]
    );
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
            paddingHorizontal: 24,
            paddingTop: 14,
            paddingBottom: 132,
            maxWidth: 720,
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 18,
            }}
          >
            <Pressable
              onPress={() => router.back()}
              style={{ width: 36, height: 36, alignItems: "center", justifyContent: "center" }}
            >
              <MaterialCommunityIcons name="arrow-left" size={24} color="#C4FF0E" />
            </Pressable>
          </View>

          <View style={{ marginBottom: 32 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <Text
                style={{
                  color: "#C3CAAD",
                  fontSize: 12,
                  fontWeight: "800",
                  letterSpacing: 2,
                }}
              >
                STEP 1 OF 3
              </Text>
              <Text
                style={{
                  color: "#BCF600",
                  fontSize: 12,
                  fontWeight: "800",
                  letterSpacing: 2,
                }}
              >
                33% COMPLETE
              </Text>
            </View>

            <View
              style={{
                height: 5,
                backgroundColor: "#313252",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <LinearGradient
                colors={["#BCF600", "#A5D700"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  width: "33%",
                  height: "100%",
                  borderRadius: 999,
                }}
              />
            </View>
          </View>

          <View style={{ marginBottom: 36 }}>
            <Text
              style={{
                color: "#E1E0FF",
                fontSize: 38,
                fontWeight: "700",
                letterSpacing: -1,
                marginBottom: 10,
              }}
            >
              Tell us about yourself
            </Text>
            <Text
              style={{
                color: "#C3CAAD",
                fontSize: 16,
                lineHeight: 24,
              }}
            >
              Let&apos;s craft your digital identity. Add a few details to personalize your experience.
            </Text>
            {fullName ? (
              <Text
                style={{
                  color: "#BCF600",
                  fontSize: 14,
                  fontWeight: "700",
                  marginTop: 10,
                }}
              >
                Setting up {fullName}
              </Text>
            ) : null}
          </View>

          <View style={{ gap: 36 }}>
            <View style={{ alignItems: "center", gap: 12 }}>
              <Pressable
                onPress={handleAddPhoto}
                style={{
                  width: 128,
                  height: 128,
                  borderRadius: 999,
                  backgroundColor: "#171837",
                  borderWidth: 1,
                  borderColor: "rgba(67,73,51,0.35)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={{
                    position: "absolute",
                    width: 148,
                    height: 148,
                    borderRadius: 999,
                    backgroundColor: "rgba(188,246,0,0.06)",
                  }}
                />
                {profileImage ? (
                  <Image
                    source={{ uri: profileImage }}
                    style={{
                      width: 128,
                      height: 128,
                      borderRadius: 999,
                    }}
                  />
                ) : (
                  <MaterialCommunityIcons name="camera-outline" size={40} color="#C3CAAD" />
                )}
              </Pressable>
              <Text
                style={{
                  color: "#C3CAAD",
                  fontSize: 12,
                  fontWeight: "700",
                  letterSpacing: 2,
                  marginTop: 6,
                }}
              >
                ADD PHOTO
              </Text>
            </View>

            <View style={{ gap: 12 }}>
              <Text
                style={{
                  color: "#C3CAAD",
                  fontSize: 12,
                  fontWeight: "700",
                  letterSpacing: 2,
                }}
              >
                BIO
              </Text>
              <View
                style={{
                  borderRadius: 18,
                  backgroundColor: "#090A29",
                  borderWidth: 1,
                  borderColor: "rgba(67,73,51,0.35)",
                  padding: 4,
                }}
              >
                <TextInput
                  multiline
                  numberOfLines={4}
                  placeholder="Write a short bio about who you are..."
                  placeholderTextColor="rgba(195,202,173,0.45)"
                  value={bio}
                  onChangeText={setBio}
                  textAlignVertical="top"
                  style={{
                    minHeight: 120,
                    color: "#E1E0FF",
                    fontSize: 16,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                  }}
                />
              </View>
            </View>

            <View style={{ gap: 16 }}>
              <Text
                style={{
                  color: "#C3CAAD",
                  fontSize: 12,
                  fontWeight: "700",
                  letterSpacing: 2,
                }}
              >
                SELECT YOUR TRAVEL STYLE
              </Text>

              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
                {travelStyles.map((style) => {
                  const active = selectedStyles.includes(style);

                  return (
                    <Pressable
                      key={style}
                      onPress={() => toggleStyle(style)}
                      style={{
                        paddingHorizontal: 18,
                        paddingVertical: 12,
                        borderRadius: 999,
                        backgroundColor: active ? "rgba(188,246,0,0.1)" : "#1B1C3B",
                        borderWidth: 1,
                        borderColor: active ? "rgba(188,246,0,0.5)" : "rgba(67,73,51,0.4)",
                      }}
                    >
                      <Text
                        style={{
                          color: active ? "#BCF600" : "#E1E0FF",
                          fontSize: 14,
                          fontWeight: "600",
                        }}
                      >
                        {style}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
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
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: -40,
              bottom: 0,
            }}
          />

          <View
            style={{
              maxWidth: 720,
              width: "100%",
              alignSelf: "center",
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
          >
            <Pressable onPress={goNext}>
              <Text style={{ color: "#C3CAAD", fontSize: 15, fontWeight: "700" }}>
                Skip for now
              </Text>
            </Pressable>

            <Pressable
              onPress={goNext}
              style={({ pressed }) => ({
                flex: 1,
                borderRadius: 999,
                overflow: "hidden",
                opacity: pressed ? 0.94 : 1,
                transform: [{ scale: pressed ? 0.99 : 1 }],
              })}
            >
              <LinearGradient
                colors={["#BCF600", "#A5D700"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  paddingVertical: 16,
                  alignItems: "center",
                  shadowColor: "#BCF600",
                  shadowOffset: { width: 0, height: 10 },
                  shadowOpacity: 0.22,
                  shadowRadius: 22,
                  elevation: 10,
                }}
              >
                <Text
                  style={{
                    color: "#151F00",
                    fontSize: 14,
                    fontWeight: "800",
                    letterSpacing: 1.5,
                  }}
                >
                  CONTINUE
                </Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
