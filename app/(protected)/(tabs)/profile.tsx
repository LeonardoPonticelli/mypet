import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { AppButton } from "@/components/ui/AppButton";
import { Screen } from "@/components/ui/Screen";
import { colors, radii, spacing } from "@/constants/theme";
import { mockCurrentPet } from "@/features/pets/mock-data";
import { formatAgeLabel, formatWeight } from "@/utils/format";

export default function ProfileScreen() {
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.row}>
            <Avatar uri={mockCurrentPet.avatar_url} size={92} />
            <View style={styles.stats}>
              <Stat label="Posts" value="24" />
              <Stat label="Seguidores" value="312" />
              <Stat label="Seguindo" value="180" />
            </View>
          </View>
          <Text style={styles.name}>{mockCurrentPet.name}</Text>
          <Text style={styles.bio}>{mockCurrentPet.bio}</Text>
          <Text style={styles.meta}>
            {mockCurrentPet.breed} • {formatAgeLabel(mockCurrentPet.age_months)} • {formatWeight(mockCurrentPet.weight_kg)}
          </Text>
          <View style={styles.actions}>
            <AppButton label="Editar perfil" onPress={() => router.push("/(protected)/pets/edit")} variant="ghost" />
            <Pressable style={styles.iconButton} onPress={() => router.push("/(protected)/settings")}>
              <Feather name="settings" size={18} color={colors.text} />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.surface,
    borderRadius: 30,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  row: {
    flexDirection: "row",
    gap: spacing.lg,
    alignItems: "center",
  },
  stats: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stat: {
    alignItems: "center",
    gap: spacing.xs,
  },
  statValue: {
    color: colors.text,
    fontWeight: "800",
    fontSize: 20,
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: 12,
  },
  name: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "800",
  },
  bio: {
    color: colors.text,
    lineHeight: 20,
  },
  meta: {
    color: colors.textMuted,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.md,
  },
  iconButton: {
    width: 52,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
  },
});
