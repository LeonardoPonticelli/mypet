import { Feather } from "@expo/vector-icons";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { FinderDeck, type FinderDeckHandle } from "@/components/finder/FinderDeck";
import { PetCard } from "@/components/finder/PetCard";
import { AppInput } from "@/components/ui/AppInput";
import { AppSelect } from "@/components/ui/AppSelect";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { colors, spacing } from "@/constants/theme";
import { useCurrentPet, useFinderPets } from "@/hooks/use-pets";
import { formatFinderIntent, formatSpecies } from "@/utils/format";

export default function FinderScreen() {
  const deckRef = useRef<FinderDeckHandle>(null);
  const currentPetQuery = useCurrentPet();
  const currentPet = currentPetQuery.data;
  const [sex, setSex] = useState<"male" | "female">("male");
  const [intent, setIntent] = useState<"companionship" | "adoption">("companionship");
  const [maxDistanceKm, setMaxDistanceKm] = useState("30");
  const companionshipDisabled = currentPet ? !currentPet.available_for_companionship : false;

  useEffect(() => {
    if (companionshipDisabled && intent === "companionship") {
      setIntent("adoption");
    }
  }, [companionshipDisabled, intent]);

  const filters = useMemo(
    () => ({
      sex,
      intent,
      maxDistanceKm: maxDistanceKm ? Number(maxDistanceKm) : undefined,
    }),
    [intent, maxDistanceKm, sex],
  );
  const finderQuery = useFinderPets(filters);
  const cards = finderQuery.data ?? [];

  return (
    <Screen>
      <ScreenHeader title="Finder" subtitle="Descubra pets proximos do seu estilo." />
      <View style={styles.content}>
        {currentPet ? (
          <>
            <View style={styles.filters}>
              <Text style={styles.helperText}>
                Seu perfil atual: {currentPet.name} ({formatSpecies(currentPet.species)})
              </Text>
              <AppSelect
                label="Objetivo"
                value={intent}
                onChange={setIntent}
                options={[
                  {
                    label: formatFinderIntent("companionship"),
                    value: "companionship",
                    disabled: companionshipDisabled,
                  },
                  { label: formatFinderIntent("adoption"), value: "adoption" },
                ]}
              />
              <AppSelect
                label="Sexo"
                value={sex}
                onChange={setSex}
                options={[
                  { label: "Macho", value: "male" },
                  { label: "Femea", value: "female" },
                ]}
              />
              <AppInput
                label="Distancia maxima (km)"
                value={maxDistanceKm}
                onChangeText={setMaxDistanceKm}
                placeholder="30"
              />
              <Text style={styles.helperText}>
                O filtro de distancia usa coordenadas quando existirem; sem isso, prioriza pets da mesma cidade.
              </Text>
            </View>
            {cards.length ? (
              <>
                <View style={styles.deck}>
                  <FinderDeck
                    ref={deckRef}
                    cards={cards}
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
              <EmptyState title="Sem pets por aqui" description="Ajuste os filtros para descobrir novos perfis." />
            )}
          </>
        ) : (
          <EmptyState title="Configure seu pet" description="Cadastre um pet para liberar o Finder e aplicar filtros reais." />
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
  filters: {
    gap: spacing.md,
  },
  deck: {
    flex: 1,
    minHeight: 420,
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
  helperText: {
    color: colors.textMuted,
    lineHeight: 18,
  },
});
