import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ROLES = [
  {
    id: "driver",
    title: "Conducteur",
    description: "Apprenez et améliorez votre conduite",
    icon: "car-outline",
  },
  {
    id: "mentor",
    title: "Mentor",
    description: "Accompagnez et formez les élèves",
    icon: "school-outline",
  },
];

export default function SelectRoleScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 p-5 bg-background items-center">
      {/* Header */}
      <Text className="text-text text-2xl font-bold mt-14 text-center mb-5">
        Qui êtes-vous ?
      </Text>
      <Text className="text-gray-500 mt-2 text-center mb-12 text-lg">
        Choisissez votre rôle pour personnaliser votre expérience
      </Text>

      {/* Cards */}
      <View className="flex-row gap-4">
        {ROLES.map((role) => {
          const isActive = selected === role.id;

          return (
            <TouchableOpacity
              key={role.id}
              style={[
                isActive && {
                  borderColor: "#ff8400",
                },
              ]}
              onPress={() => setSelected(role.id)}
              activeOpacity={0.8}
              className="flex-1 rounded-2xl p-5 border-2 bg-secondary border-gray-200"
            >
              <View className="bg-background mb-3 border-gray-200 h-14 w-14 flex items-center justify-center rounded-lg">
                <Ionicons
                  name={role.icon as any}
                  size={32}
                  color={isActive ? "#cf4307" : "#130e01"}
                />
              </View>

              <Text className="text-text mb-2 font-bold text-lg">
                {role.title}
              </Text>

              <Text className="text-[#6B7280] text-sm">{role.description}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* CTA */}
      <TouchableOpacity
        style={[!selected && { opacity: 0.5 }]}
        disabled={!selected}
        className="w-full bg-primary py-4 rounded-full mt-auto"
        onPress={() => router.push("/phone")}
      >
        <Text className="text-white font-bold text-xl text-center">
          Continuer
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
