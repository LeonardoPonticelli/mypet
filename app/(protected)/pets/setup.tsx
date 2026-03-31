import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, StyleSheet, View } from "react-native";
import type { z } from "zod";
import { PetBreedField } from "@/components/pets/PetBreedField";
import { AppButton } from "@/components/ui/AppButton";
import { AppInput } from "@/components/ui/AppInput";
import { AppSearchSelect } from "@/components/ui/AppSearchSelect";
import { AppSelect } from "@/components/ui/AppSelect";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { AppSwitchRow } from "@/components/ui/AppSwitchRow";
import { brazilianStates, citiesByState } from "@/constants/brazilian-locations";
import { petAgeOptions, petWeightOptions } from "@/constants/pet-form-options";
import { spacing } from "@/constants/theme";
import { useCreatePet, useCurrentPet } from "@/hooks/use-pets";
import { petSchema } from "@/schemas/profile";
import { useAuthStore } from "@/store/auth-store";

type FormValues = z.infer<typeof petSchema>;

export default function PetSetupScreen() {
  const userId = useAuthStore((state) => state.user?.id);
  const currentPetQuery = useCurrentPet();
  const createPet = useCreatePet();
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(petSchema),
    defaultValues: {
      name: "",
      species: "dog",
      breed: "",
      color: "",
      weight_kg: undefined,
      age_months: undefined,
      size: "medium",
      sex: "male",
      vaccinated: true,
      available_for_companionship: true,
      available_for_adoption: false,
      bio: "",
      city: "",
      state: "",
    },
  });
  const selectedSpecies = watch("species");
  const selectedState = watch("state");
  const selectedCity = watch("city");
  const cityOptions = (selectedState ? citiesByState[selectedState] ?? [] : []).map((city) => ({
    label: city,
    value: city,
  }));

  useEffect(() => {
    if (selectedCity && !cityOptions.some((option) => option.value === selectedCity)) {
      setValue("city", "");
    }
  }, [cityOptions, selectedCity, setValue]);

  useEffect(() => {
    if (currentPetQuery.data) {
      router.replace("/(protected)/(tabs)/profile");
    }
  }, [currentPetQuery.data]);

  const onSubmit = handleSubmit(async (values) => {
    if (!userId) {
      Alert.alert("Sessao ausente", "Faca login novamente para cadastrar o pet.");
      router.replace("/(public)/login");
      return;
    }

    try {
      await createPet.mutateAsync({
        ownerUserId: userId,
        name: values.name,
        species: values.species,
        breed: values.breed,
        color: values.color,
        weightKg: values.weight_kg,
        ageMonths: values.age_months,
        size: values.size,
        sex: values.sex,
        vaccinated: values.vaccinated,
        availableForCompanionship: values.available_for_companionship,
        availableForAdoption: values.available_for_adoption,
        bio: values.bio,
        city: values.city,
        state: values.state,
      });
      router.replace("/(protected)/(tabs)/profile");
    } catch (error) {
      Alert.alert("Erro ao salvar pet", error instanceof Error ? error.message : "Tente novamente.");
    }
  }, (invalidValues) => {
    const firstMessage = Object.values(invalidValues)[0]?.message;
    Alert.alert("Revise o formulario", firstMessage ?? "Confira os dados obrigatorios antes de continuar.");
  });

  return (
    <Screen scrollable>
      <ScreenHeader title="Primeiro pet" subtitle="Cada conta possui um unico pet para montar o perfil social." />
      <View style={styles.form}>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <AppInput label="Nome do pet" value={field.value} onChangeText={field.onChange} error={errors.name?.message} />
          )}
        />
        <Controller
          control={control}
          name="species"
          render={({ field }) => (
            <AppSelect
              label="Tipo"
              value={field.value}
              onChange={field.onChange}
              options={[
                { label: "Cachorro", value: "dog" },
                { label: "Gato", value: "cat" },
              ]}
            />
          )}
        />
        <Controller
          control={control}
          name="breed"
          render={({ field }) => (
            <PetBreedField
              species={selectedSpecies}
              value={field.value ?? ""}
              onChange={field.onChange}
              error={errors.breed?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="bio"
          render={({ field }) => (
            <AppInput label="Bio" value={field.value} onChangeText={field.onChange} multiline error={errors.bio?.message} />
          )}
        />
        <Controller
          control={control}
          name="age_months"
          render={({ field }) => (
            <AppSearchSelect
              label="Idade"
              value={field.value?.toString() ?? ""}
              onChange={(selected) => field.onChange(selected ? Number(selected) : undefined)}
              options={petAgeOptions}
              placeholder="Selecione a idade"
              emptyMessage="Nenhuma idade encontrada."
            />
          )}
        />
        <Controller
          control={control}
          name="weight_kg"
          render={({ field }) => (
            <AppSearchSelect
              label="Peso"
              value={field.value?.toFixed(1) ?? ""}
              onChange={(selected) => field.onChange(selected ? Number(selected) : undefined)}
              options={petWeightOptions}
              placeholder="Selecione o peso"
              emptyMessage="Nenhum peso encontrado."
            />
          )}
        />
        <Controller
          control={control}
          name="sex"
          render={({ field }) => (
            <AppSelect
              label="Sexo"
              value={field.value}
              onChange={field.onChange}
              options={[
                { label: "Macho", value: "male" },
                { label: "Femea", value: "female" },
              ]}
            />
          )}
        />
        <Controller
          control={control}
          name="size"
          render={({ field }) => (
            <AppSelect
              label="Porte"
              value={field.value}
              onChange={field.onChange}
              options={[
                { label: "Pequeno", value: "small" },
                { label: "Medio", value: "medium" },
                { label: "Grande", value: "large" },
              ]}
            />
          )}
        />
        <Controller
          control={control}
          name="state"
          render={({ field }) => (
            <AppSearchSelect
              label="Estado"
              value={field.value ?? ""}
              onChange={field.onChange}
              options={brazilianStates.map((state) => ({ label: state.label, value: state.value }))}
              placeholder="Selecione o estado"
              emptyMessage="Nenhum estado encontrado."
            />
          )}
        />
        <Controller
          control={control}
          name="city"
          render={({ field }) => (
            <AppSearchSelect
              label="Cidade"
              value={field.value ?? ""}
              onChange={field.onChange}
              options={cityOptions}
              placeholder={selectedState ? "Selecione a cidade" : "Escolha primeiro o estado"}
              emptyMessage="Nenhuma cidade encontrada para esse estado."
              disabled={!selectedState}
            />
          )}
        />
        <Controller
          control={control}
          name="vaccinated"
          render={({ field }) => (
            <AppSwitchRow
              label="Vacinado"
              description="Marque se o pet esta com as vacinas em dia."
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        <Controller
          control={control}
          name="available_for_companionship"
          render={({ field }) => (
            <AppSwitchRow
              label="Disponivel para companhia"
              description="Se desligado, o Finder nao mostrara este pet no filtro de companhia."
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        <Controller
          control={control}
          name="available_for_adoption"
          render={({ field }) => (
            <AppSwitchRow
              label="Disponivel para adocao"
              description="Permite aparecer para quem procura pets disponiveis para adocao."
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        <AppButton label="Continuar" onPress={onSubmit} isLoading={createPet.isPending} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
});
