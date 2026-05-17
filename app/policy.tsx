import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";

export default function PolicyPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: "#333" }}>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "#FF9500", fontSize: 16, fontWeight: "600" }}>← Back</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 24 }}>
        {/* Terms of Service */}
        <Text style={{ color: "white", fontSize: 24, fontWeight: "600", marginBottom: 16 }}>
          Terms of Service
        </Text>
        <Text style={{ color: "#999", fontSize: 14, lineHeight: 20, marginBottom: 24 }}>
          Welcome to Spllit. These Terms of Service (&quot;Terms&quot;) govern your use of our application and services. By accessing or using Spllit, you agree to be bound by these Terms.{"\n\n"}
          1. Use of Service{"\n"}
          You agree to use this service only for lawful purposes and in a way that does not infringe upon the rights of others or restrict their use and enjoyment of the service.{"\n\n"}
          2. User Accounts{"\n"}
          You are responsible for maintaining the confidentiality of your account information and password.{"\n\n"}
          3. Prohibited Conduct{"\n"}
          You agree not to engage in any conduct that restricts or inhibits anyone&apos;s use or enjoyment of the service.
        </Text>

        {/* Privacy Policy */}
        <Text style={{ color: "white", fontSize: 24, fontWeight: "600", marginBottom: 16 }}>
          Privacy Policy
        </Text>
        <Text style={{ color: "#999", fontSize: 14, lineHeight: 20, marginBottom: 24 }}>
          At Spllit, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.{"\n\n"}
          1. Information We Collect{"\n"}
          We may collect information about you in a variety of ways, including when you provide it directly to us.{"\n\n"}
          2. Use of Your Information{"\n"}
          We use your information to operate, maintain, and provide to you the features of the service.{"\n\n"}
          3. Disclosure of Your Information{"\n"}
          We will not disclose your information to third parties without your consent, except as required by law.{"\n\n"}
          4. Security{"\n"}
          We use administrative, technical, and physical security measures to protect your personal information.
        </Text>

        {/* Additional Info */}
        <Text style={{ color: "#666", fontSize: 12, textAlign: "center", marginBottom: 24 }}>
          Last Updated: November 2025{"\n"}
          Version 1.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}