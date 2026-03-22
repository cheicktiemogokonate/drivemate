import "@/global.css";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  const [loaded] = useFonts({
    Syne_800: require("../assets/fonts/Syne-ExtraBold.ttf"),
  });
  if (!loaded) return null;
  SplashScreen.hideAsync();
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      {/* <Stack.Screen name="(conductor)" />
      <Stack.Screen name="(mentor)" />
      <Stack.Screen name="mentor" options={{ presentation: "modal" }} />
      <Stack.Screen name="session" options={{ presentation: "card" }} /> */}
    </Stack>
  );
}
