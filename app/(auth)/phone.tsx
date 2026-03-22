// app/signin.tsx
import { useRouter } from "expo-router";

import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignIn() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-white px-6 pt-16">
      <Text className="text-2xl font-semibold text-center">
        Entrer votre numéro
      </Text>
      <Text className="text-gray-400 mt-2 text-lg text-center">
        Entrer votre numéro de téléphone
      </Text>

      {/* Input */}
      <View className="mt-6 border rounded-xl px-4 py-3 flex-row items-center">
        <Text className="mr-2 text-lg">🇨🇮 +225</Text>
        <TextInput
          placeholder="07 00 00 00 00"
          keyboardType="phone-pad"
          className="flex-1"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
        />
      </View>

      {/* Button */}
      <TouchableOpacity
        onPress={() => router.push("/otp")}
        className="bg-primary py-4 rounded-full mt-12"
      >
        <Text className="text-white text-center font-semibold">Continuer</Text>
      </TouchableOpacity>

      {/* Social */}
      <Text className="text-center text-gray-400 mt-6">Autre compte</Text>

      <View className="flex-row justify-center gap-6 mt-4">
        <View className="bg-gray-100 px-6 py-3 rounded-lg">
          <Text>f</Text>
        </View>
        <View className="bg-gray-100 px-6 py-3 rounded-lg">
          <Text>G</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
