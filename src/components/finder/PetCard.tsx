import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/constants/theme";
import type { FinderCardModel } from "@/types/view-models";
import { formatAgeLabel, formatWeight } from "@/utils/format";

type PetCardProps = {
  pet: FinderCardModel;
};

export const PetCard = ({ pet }: PetCardProps) => (
  <View style={styles.card}>
    <Image source={{ uri: pet.avatar_url ?? undefined }} style={styles.image} contentFit="cover" />
    <View style={styles.overlay}>
      <Text style={styles.name}>{pet.name}</Text>
      <Text style={styles.meta}>
        {pet.breed ?? "Raça nao informada"} • {formatAgeLabel(pet.age_months)}
      </Text>
      <Text style={styles.meta}>
        {pet.color ?? "Cor nao informada"} • {formatWeight(pet.weight_kg)} • {pet.size}
      </Text>
      {!!pet.bio && (
        <Text numberOfLines={3} style={styles.bio}>
          {pet.bio}
        </Text>
      )}
      <Text style={styles.location}>
        {[pet.city, pet.state].filter(Boolean).join(", ") || "Localizacao privada"}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 32,
    overflow: "hidden",
    backgroundColor: colors.surfaceMuted,
  },
  image: {
    flex: 1,
  },
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.xl,
    backgroundColor: "rgba(0,0,0,0.38)",
    gap: spacing.xs,
  },
  name: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
  },
  meta: {
    color: "#F3F4F6",
    fontSize: 14,
  },
  bio: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 20,
  },
  location: {
    color: "#E5E7EB",
    fontSize: 13,
  },
});
