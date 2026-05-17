import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function VerifyPage() {
  const router = useRouter();
  const { email, fullName, phoneNumber, from } = useLocalSearchParams<{
    email?: string;
    fullName?: string;
    phoneNumber?: string;
    from?: string;
  }>();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(59);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (resendTimer <= 0) return;

    const timer = setTimeout(() => {
      setResendTimer((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendTimer]);

  const handleCodeChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, "").slice(-1);
    const nextCode = [...code];
    nextCode[index] = digit;
    setCode(nextCode);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (!digit && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setCode(["", "", "", "", "", ""]);
    setResendTimer(59);
    inputRefs.current[0]?.focus();
  };

  const handleVerify = () => {
    const otp = code.join("");
    if (otp.length !== 6) return;

    if (from === "login") {
    router.push("/(tabs)/home");
      return;
    }

    router.push({
      pathname: "/profile",
      params: {
        fullName: fullName || "",
        email: email || "",
      },
    });
  };

  const recipientText = email
    ? email
    : phoneNumber
      ? `+91 xxxxxx${String(phoneNumber).slice(-2)}`
      : "your email";

  const resendLabel = `Resend in 00:${String(Math.max(resendTimer, 0)).padStart(2, "0")}`;
  const isComplete = code.every((digit) => digit.length === 1);

  return (
    <LinearGradient
      colors={["#0f102f", "#14153a", "#0f102f"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style="light" />

        <View
          style={{
            position: "absolute",
            top: 120,
            left: -90,
            width: 260,
            height: 260,
            borderRadius: 999,
            backgroundColor: "rgba(196, 255, 14, 0.08)",
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: -40,
            right: -80,
            width: 300,
            height: 300,
            borderRadius: 999,
            backgroundColor: "rgba(255, 179, 176, 0.08)",
          }}
        />

        <View
          style={{
            paddingHorizontal: 24,
            paddingTop: 8,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Pressable
            onPress={() => router.back()}
            style={{ width: 32, height: 32, justifyContent: "center" }}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#C4FF0E" />
          </Pressable>

          <Text
            style={{
              color: "#C4FF0E",
              fontSize: 20,
              fontWeight: "800",
              letterSpacing: 3,
            }}
          >
            SPLLIT
          </Text>

          <View style={{ width: 32 }} />
        </View>

        <View
          style={{
            flex: 1,
            paddingHorizontal: 24,
            paddingTop: 40,
            paddingBottom: 28,
          }}
        >
          <View style={{ marginBottom: 32 }}>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 36,
                fontWeight: "700",
                letterSpacing: -1,
                marginBottom: 12,
              }}
            >
              Check your inbox
            </Text>
            <Text
              style={{
                color: "#C3CAAD",
                fontSize: 16,
                lineHeight: 24,
              }}
            >
              We&apos;ve sent a 6-digit code to {recipientText}. Please enter it below to verify your account.
            </Text>
          </View>

          <View style={{ alignItems: "center", marginBottom: 32 }}>
            <View
              style={{
                position: "absolute",
                top: 14,
                width: 190,
                height: 190,
                borderRadius: 999,
                backgroundColor: "rgba(165, 215, 0, 0.12)",
              }}
            />
            <LinearGradient
              colors={["rgba(188,246,0,0.12)", "rgba(255,179,176,0.12)"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: 132,
                height: 132,
                borderRadius: 28,
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.12)",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(27,28,59,0.6)",
              }}
            >
              <MaterialCommunityIcons name="email-outline" size={64} color="#BCF600" />
              <View
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: "#FFB3B0",
                }}
              />
            </LinearGradient>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              gap: 8,
              marginBottom: 28,
            }}
          >
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                value={digit}
                onChangeText={(text) => handleCodeChange(text, index)}
                maxLength={1}
                keyboardType="number-pad"
                placeholder="0"
                placeholderTextColor="rgba(196,255,14,0.35)"
                textAlign="center"
                style={{
                  flex: 1,
                  aspectRatio: 1,
                  borderRadius: 16,
                  backgroundColor: "rgba(27,28,59,0.6)",
                  borderWidth: 1,
                  borderColor: digit ? "#BCF600" : "rgba(255,255,255,0.08)",
                  color: "#BCF600",
                  fontSize: 26,
                  fontWeight: "700",
                }}
              />
            ))}
          </View>

          <Pressable
            onPress={handleVerify}
            disabled={!isComplete}
            style={({ pressed }) => ({
              borderRadius: 999,
              overflow: "hidden",
              marginBottom: 28,
              opacity: !isComplete ? 0.5 : pressed ? 0.92 : 1,
              transform: [{ scale: pressed ? 0.99 : 1 }],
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
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.25,
                shadowRadius: 24,
                elevation: 10,
              }}
            >
              <Text
                style={{
                  color: "#151F00",
                  fontSize: 18,
                  fontWeight: "800",
                }}
              >
                Verify
              </Text>
            </LinearGradient>
          </Pressable>

          <View style={{ alignItems: "center" }}>
            <Pressable onPress={handleResend} disabled={resendTimer > 0}>
              <Text
                style={{
                  color: resendTimer > 0 ? "#C3CAAD" : "#BCF600",
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
                Didn&apos;t receive a code?{" "}
                <Text style={{ color: resendTimer > 0 ? "#BCF600" : "#BCF600" }}>
                  {resendTimer > 0 ? resendLabel : "Resend now"}
                </Text>
              </Text>
            </Pressable>
          </View>

          <View
            style={{
              marginTop: "auto",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              opacity: 0.45,
            }}
          >
            <MaterialCommunityIcons name="lock-outline" size={14} color="#E1E0FF" />
            <Text
              style={{
                color: "#E1E0FF",
                fontSize: 11,
                fontWeight: "700",
                letterSpacing: 2,
              }}
            >
              END-TO-END ENCRYPTED
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
