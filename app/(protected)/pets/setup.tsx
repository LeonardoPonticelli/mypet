import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import type { z } from "zod";
import { AppButton } from "@/components/ui/AppButton";
import { AppInput } from "@/components/ui/AppInput";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { spacing } from "@/constants/theme";
import { petSchema } from "@/schemas/profile";

type FormValues = z.infer<typeof petSchema>;

export default function PetSetupScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(petSchema),
    defaultValues: {
      name: "",
      breed: "",
      color: "",
      size: "medium",
      sex: "male",
      bio: "",
      city: "",
      state: "",
    },
  });

  return (
    <Screen scrollable>
      <ScreenHeader title="Primeiro pet" subtitle="Crie o perfil inicial para entrar no app." />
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
          name="breed"
          render={({ field }) => (
            <AppInput label="Raca" value={field.value} onChangeText={field.onChange} error={errors.breed?.message} />
          )}
        />
        <Controller
          control={control}
          name="bio"
          render={({ field }) => (
            <AppInput label="Bio" value={field.value} onChangeText={field.onChange} multiline error={errors.bio?.message} />
          )}
        />
        <AppButton label="Continuar" onPress={handleSubmit(async () => router.replace("/(protected)/(tabs)"))} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
});
