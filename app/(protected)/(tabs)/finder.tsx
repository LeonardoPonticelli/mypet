import { Feather } from "@expo/vector-icons";
import { useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { FinderDeck, type FinderDeckHandle } from "@/components/finder/FinderDeck";
import { PetCard } from "@/components/finder/PetCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { colors, spacing } from "@/constants/theme";
import { mockFinderPets } from "@/features/finder/mock-data";

export default function FinderScreen() {
  const deckRef = useRef<FinderDeckHandle>(null);

  return (
    <Screen>
      <ScreenHeader title="Finder" subtitle="Descubra pets proximos do seu estilo." />
      <View style={styles.content}>
        {mockFinderPets.length ? (
          <>
            <View style={styles.deck}>
              <FinderDeck
                ref={deckRef}
                cards={mockFinderPets}
                renderCard={(pet) => <PetCard pet={pet} />}
                stackSize={3}
                infinite
              />
            </View>
            <View style={styles.actions}>
              <Pressable style={styles.action} onPress={() => deckRef.current?.swipeLeft()}>
                <Feather name="x" size={28} color={colors.danger} />
              </Pressable>
              <Pressable style={styles.action} onPress={() => deckRef.current?.swipeRight()}>
                <Feather name="heart" size={28} color={colors.success} />
              </Pressable>
            </View>
          </>
        ) : (
          <EmptyState title="Sem pets por aqui" description="Ajuste seus filtros para descobrir novos perfis." />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: spacing.xl,
  },
  deck: {
    flex: 1,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.xl,
    paddingBottom: spacing.xl,
  },
  action: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
