// app/modal.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function ModalScreen() {
  const router = useRouter();
  return (
    <View className="flex-1 bg-black/60 items-center justify-center">
      <View className="w-11/12 bg-white rounded-2xl p-6">
        <Text className="text-lg font-bold mb-2">Start a Search</Text>
        <Text className="text-gray-600 mb-4">We’ll find riders going your way.</Text>

        <TouchableOpacity
          className="bg-blue-600 py-3 rounded-lg items-center"
          onPress={() => router.back()}
        >
          <Text className="text-white font-semibold">Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
