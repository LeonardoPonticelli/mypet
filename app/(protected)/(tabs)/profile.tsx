import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { PostCard } from "@/components/feed/PostCard";
import { Avatar } from "@/components/ui/Avatar";
import { AppButton } from "@/components/ui/AppButton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { colors, radii, spacing } from "@/constants/theme";
import { usePetPosts } from "@/hooks/use-feed";
import { useCurrentPet, useProfileStats } from "@/hooks/use-pets";
import { formatAgeLabel, formatWeight } from "@/utils/format";

export default function ProfileScreen() {
  const currentPetQuery = useCurrentPet();
  const pet = currentPetQuery.data;
  const postsQuery = usePetPosts(pet?.id);
  const statsQuery = useProfileStats();

  return (
    <Screen scrollable>
      {!pet ? (
        <View style={styles.emptySection}>
          <View style={styles.emptyHeader}>
            <Pressable style={styles.iconButton} onPress={() => router.push("/(protected)/settings")}>
              <Feather name="settings" size={18} color={colors.text} />
            </Pressable>
          </View>
          <EmptyState
            title="Nenhum pet cadastrado"
            description="Voce ja consegue abrir as configuracoes pelo topo e sair da conta. Quando quiser, complete o perfil do seu cachorro ou gato."
          />
          <AppButton label="Cadastrar meu pet" onPress={() => router.push("/(protected)/pets/setup")} />
        </View>
      ) : (
        <>
          <View style={styles.hero}>
            <View style={styles.row}>
              <Avatar uri={pet.avatar_url} size={92} />
              <View style={styles.stats}>
                <Stat label="Posts" value={String(statsQuery.data?.posts ?? postsQuery.data?.length ?? 0)} />
                <Stat label="Seguidores" value={String(statsQuery.data?.followers ?? 0)} />
                <Stat label="Seguindo" value={String(statsQuery.data?.following ?? 0)} />
              </View>
            </View>
            <Text style={styles.name}>{pet.name}</Text>
            <Text style={styles.bio}>{pet.bio}</Text>
            <Text style={styles.meta}>
              {pet.breed ?? "Raca nao informada"} | {formatAgeLabel(pet.age_months)} | {formatWeight(pet.weight_kg)}
            </Text>
            <Text style={styles.meta}>
              {[pet.city, pet.state].filter(Boolean).join(" - ") || "Localizacao nao informada"}
            </Text>
            <View style={styles.actions}>
              <AppButton label="Editar perfil" onPress={() => router.push("/(protected)/pets/edit")} variant="ghost" />
              <Pressable style={styles.iconButton} onPress={() => router.push("/(protected)/settings")}>
                <Feather name="settings" size={18} color={colors.text} />
              </Pressable>
            </View>
          </View>
          <View style={styles.postsSection}>
            <Text style={styles.sectionTitle}>Posts</Text>
            {postsQuery.data?.length ? (
              postsQuery.data.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <EmptyState
                title="Nenhum post ainda"
                description="Publique no Feed e os posts tambem aparecerao aqui no perfil."
              />
            )}
          </View>
        </>
      )}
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
  emptySection: {
    gap: spacing.lg,
  },
  emptyHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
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
    alignItems: "center",
  },
  postsSection: {
    gap: spacing.lg,
  },
  sectionTitle: {
    color: colors.text,
    fontWeight: "800",
    fontSize: 20,
  },
  iconButton: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
  },
});
