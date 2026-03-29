import { Redirect } from "expo-router";
import { useAuthStore } from "@/store/auth-store";

export default function IndexScreen() {
  const { isBootstrapped, isAuthenticated } = useAuthStore();

  if (!isBootstrapped) return null;

  return <Redirect href={isAuthenticated ? "/(protected)/(tabs)" : "/(public)/onboarding"} />;
}
