import { Redirect, Stack } from "expo-router";
import { useAuthStore } from "@/store/auth-store";

export default function ProtectedLayout() {
  const { isBootstrapped, isAuthenticated } = useAuthStore();

  if (!isBootstrapped) return null;
  if (!isAuthenticated) return <Redirect href="/(public)/login" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
