import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Alert, StyleSheet, Text, View } from "react-native";
import type { z } from "zod";
import { AppButton } from "@/components/ui/AppButton";
import { AppInput } from "@/components/ui/AppInput";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { spacing } from "@/constants/theme";
import { useSignUp } from "@/hooks/use-auth";
import { registerSchema } from "@/schemas/auth";

type FormValues = z.infer<typeof registerSchema>;

export default function RegisterScreen() {
  const signUp = useSignUp();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(async ({ confirmPassword: _confirmPassword, ...values }) => {
    try {
      const result = await signUp.mutateAsync(values);

      if (!result?.session) {
        Alert.alert(
          "Conta criada",
          "Sua conta foi criada. Se o Supabase pedir confirmacao de e-mail, confirme e depois faca login para continuar.",
        );
        router.replace("/(public)/login");
        return;
      }

      router.replace("/(protected)/pets/setup");
    } catch (error) {
      Alert.alert("Erro ao criar conta", error instanceof Error ? error.message : "Tente novamente.");
    }
  });

  return (
    <Screen scrollable>
      <ScreenHeader title="Criar conta" subtitle="Monte seu perfil e comece a socializar." />
      <View style={styles.form}>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <AppInput label="Nome" value={field.value} onChangeText={field.onChange} error={errors.name?.message} />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <AppInput
              label="E-mail"
              value={field.value}
              onChangeText={field.onChange}
              placeholder="voce@email.com"
              error={errors.email?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <AppInput
              label="Senha"
              value={field.value}
              onChangeText={field.onChange}
              secureTextEntry
              error={errors.password?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field }) => (
            <AppInput
              label="Confirmar senha"
              value={field.value}
              onChangeText={field.onChange}
              secureTextEntry
              error={errors.confirmPassword?.message}
            />
          )}
        />
        <AppButton label="Criar conta" onPress={onSubmit} isLoading={signUp.isPending} />
        <Text>
          Ja tem conta? <Link href="/(public)/login">Entrar</Link>
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
});
