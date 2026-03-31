import { router } from "expo-router";
import { Alert, StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/ui/AppButton";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { spacing } from "@/constants/theme";
import { authService } from "@/services/api/auth-service";

export default function SettingsScreen() {
  const signOut = async () => {
    try {
      await authService.signOut();
      router.replace("/(public)/login");
    } catch (error) {
      Alert.alert("Erro ao sair", error instanceof Error ? error.message : "Tente novamente.");
    }
  };

  return (
    <Screen>
      <ScreenHeader title="Configuracoes" subtitle="Conta, privacidade, bloqueios e moderacao." />
      <View style={styles.content}>
        <Text>Esta tela agora ja permite logout e fica pronta para bloqueios, moderacao e preferencias.</Text>
        <AppButton label="Sair da conta" onPress={signOut} variant="danger" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
  },
});
