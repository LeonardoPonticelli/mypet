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
import { useSignIn } from "@/hooks/use-auth";
import { loginSchema } from "@/schemas/auth";

type FormValues = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const signIn = useSignIn();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await signIn.mutateAsync(values);
      router.replace("/(protected)/(tabs)");
    } catch (error) {
      Alert.alert("Erro ao entrar", error instanceof Error ? error.message : "Tente novamente.");
    }
  });

  return (
    <Screen scrollable>
      <ScreenHeader title="Entrar" subtitle="Acesse sua conta para continuar." />
      <View style={styles.form}>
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
        <AppButton label="Entrar" onPress={onSubmit} isLoading={signIn.isPending} />
        <Link href="/(public)/forgot-password">Esqueci minha senha</Link>
        <Text>
          Nao tem conta? <Link href="/(public)/register">Cadastre-se</Link>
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
