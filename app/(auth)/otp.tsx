// app/verify.tsx
import { useRef, useState } from "react";
import {
  NativeSyntheticEvent,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Verify() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Passer au suivant si un chiffre est entré
    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<{ key: string }>,
    index: number,
  ) => {
    // Revenir en arrière si on efface
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white px-6 pt-16">
      <Text className="text-2xl font-semibold text-center mb-3">
        Vérifier votre compte
      </Text>

      <Text className="text-gray-400 mt-2 text-base text-center">
        Nous avons envoyé un code à votre numéro
      </Text>

      {/* OTP */}
      <View className="flex-row justify-between mt-10">
        {[...Array(4)].map((_, i) => (
          <TextInput
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            value={otp[i]}
            maxLength={1}
            keyboardType="number-pad"
            onChangeText={(text) => handleChange(text, i)}
            onKeyPress={(e) => handleKeyPress(e, i)}
            className="w-16 h-16 border rounded-xl text-center text-xl"
          />
        ))}
      </View>

      <View className="flex-row justify-center gap-1 mt-6">
        <Text className="text-gray-400 text-sm text-center">
          Vous n&apos;avez pas reçu de code?
        </Text>
        <TouchableOpacity>
          <Text className="text-accent text-sm text-center">
            Renvoyer le code
          </Text>
        </TouchableOpacity>
      </View>

      {/* Submit */}
      <TouchableOpacity className="bg-primary py-4 rounded-full mt-10">
        <Text className="text-white text-center font-semibold">Continuer</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
