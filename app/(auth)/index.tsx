// app/index.tsx
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Onboarding() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white px-6 justify-between">
      <TouchableOpacity className="self-end mt-12">
        <Text className="text-gray-400">Skip</Text>
      </TouchableOpacity>

      <View className="items-center">
        <Image
          source={require("../../assets/images/mentor_custom.png")}
          className="w-72 h-72"
          resizeMode="contain"
        />

        <Text className="text-xl font-semibold mt-6">Convenience</Text>

        <Text className="text-gray-400 text-center mt-2 px-6">
          Make it easy for you anywhere and anywhere
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => router.push("/welcome")}
        className="bg-primary w-14 h-14 rounded-full items-center justify-center self-center mb-10"
      >
        <Text className="text-white text-xl">→</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
