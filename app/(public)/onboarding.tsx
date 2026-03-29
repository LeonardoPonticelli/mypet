import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/ui/AppButton";
import { Screen } from "@/components/ui/Screen";
import { colors, spacing } from "@/constants/theme";

export default function OnboardingScreen() {
  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.kicker}>PetMatch Social</Text>
        <Text style={styles.title}>Instagram, Tinder e Reels para pets em uma experiencia so.</Text>
        <Text style={styles.subtitle}>
          Crie perfis, publique momentos, encontre novos pets e transforme likes mutuos em conversas.
        </Text>
      </View>

      <View style={styles.actions}>
        <Link href="/(public)/register" asChild>
          <AppButton label="Criar conta" onPress={() => undefined} />
        </Link>
        <Link href="/(public)/login" asChild>
          <AppButton label="Entrar" onPress={() => undefined} variant="ghost" />
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    flex: 1,
    justifyContent: "center",
    gap: spacing.lg,
  },
  kicker: {
    color: colors.secondary,
    fontWeight: "700",
    fontSize: 16,
  },
  title: {
    color: colors.text,
    fontWeight: "900",
    fontSize: 36,
    lineHeight: 42,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
});
