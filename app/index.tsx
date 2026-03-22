// import { useAuthStore } from "@/src/features/auth/store";
import { Redirect } from "expo-router";

export default function Index() {
  // const { token, role } = useAuthStore();
  // if (!token) return <Redirect href="/(auth)/welcome" />;
  // if (role === "mentor") return <Redirect href="/(mentor)/agenda" />;
  // return <Redirect href="/(conductor)" />;
  return <Redirect href="/(auth)/index" />;
}
