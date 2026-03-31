import * as ImagePicker from "expo-image-picker";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import type { z } from "zod";
import { PetBreedField } from "@/components/pets/PetBreedField";
import { Avatar } from "@/components/ui/Avatar";
import { AppButton } from "@/components/ui/AppButton";
import { AppInput } from "@/components/ui/AppInput";
import { AppSearchSelect } from "@/components/ui/AppSearchSelect";
import { AppSelect } from "@/components/ui/AppSelect";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { AppSwitchRow } from "@/components/ui/AppSwitchRow";
import { brazilianStates, citiesByState } from "@/constants/brazilian-locations";
import { petAgeOptions, petWeightOptions } from "@/constants/pet-form-options";
import { colors, radii, spacing } from "@/constants/theme";
import { useCurrentPet, useUpdatePet } from "@/hooks/use-pets";
import { petSchema } from "@/schemas/profile";
import { uploadBase64File } from "@/services/supabase/storage";

export default function EditPetScreen() {
  const petQuery = useCurrentPet();
  const updatePet = useUpdatePet();
  const pet = petQuery.data;
  const { control, handleSubmit, setValue, watch } = useForm<z.infer<typeof petSchema>>({
    resolver: zodResolver(petSchema),
    values: pet
      ? {
          name: pet.name,
          species: pet.species,
          breed: pet.breed ?? "",
          color: pet.color ?? "",
          weight_kg: pet.weight_kg ?? undefined,
          age_months: pet.age_months ?? undefined,
          size: pet.size,
          sex: pet.sex,
          vaccinated: pet.vaccinated,
          available_for_companionship: pet.available_for_companionship,
          available_for_adoption: pet.available_for_adoption,
          bio: pet.bio ?? "",
          city: pet.city ?? "",
          state: pet.state ?? "",
        }
      : undefined,
    defaultValues: {
      name: "",
      species: "dog",
      breed: "",
      color: "",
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

  const pickAvatar = async () => {
    if (!pet) return;

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permissao necessaria", "Permita acesso a galeria para escolher a foto do avatar.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: true,
    });

    if (result.canceled || !result.assets[0]?.base64) {
      return;
    }

    try {
      const asset = result.assets[0];
      const extension = asset.mimeType?.split("/")[1] ?? "jpg";
      const avatarUrl = await uploadBase64File({
        bucket: "avatars",
        path: `pets/${pet.id}/avatar.${extension}`,
        base64: asset.base64 ?? "",
        contentType: asset.mimeType ?? "image/jpeg",
      });

      await updatePet.mutateAsync({
        petId: pet.id,
        avatarUrl,
      });

      Alert.alert("Avatar atualizado", "A foto do perfil foi salva com sucesso.");
    } catch (error) {
      Alert.alert("Erro ao enviar avatar", error instanceof Error ? error.message : "Tente novamente.");
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    if (!pet) return;

    try {
      await updatePet.mutateAsync({
        petId: pet.id,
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
      Alert.alert("Perfil atualizado", "Os dados do pet foram salvos com sucesso.");
    } catch (error) {
      Alert.alert("Erro ao atualizar", error instanceof Error ? error.message : "Tente novamente.");
    }
  });

  return (
    <Screen scrollable>
      <ScreenHeader title="Editar pet" subtitle="Atualize os dados que alimentam perfil, feed e Finder." />
      {pet ? (
        <View style={styles.form}>
          <View style={styles.avatarSection}>
            <Avatar uri={pet.avatar_url} size={112} />
            <Pressable style={styles.avatarButton} onPress={pickAvatar}>
              <Text style={styles.avatarButtonText}>Alterar foto do perfil</Text>
            </Pressable>
          </View>
          <Controller
            control={control}
            name="name"
            render={({ field }) => <AppInput label="Nome" value={field.value} onChangeText={field.onChange} />}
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
              <PetBreedField species={selectedSpecies} value={field.value ?? ""} onChange={field.onChange} />
            )}
          />
          <Controller
            control={control}
            name="bio"
            render={({ field }) => <AppInput label="Bio" value={field.value} onChangeText={field.onChange} multiline />}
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
            name="available_for_companionship"
            render={({ field }) => (
              <AppSwitchRow
                label="Disponivel para companhia"
                description="Controla se o pet entra no Finder para esse objetivo."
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
                description="Controla se o pet pode ser encontrado por quem quer adocao."
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <AppButton label="Salvar alteracoes" onPress={onSubmit} isLoading={updatePet.isPending} />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
  avatarSection: {
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: 24,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatarButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatarButtonText: {
    color: colors.text,
    fontWeight: "700",
  },
});
