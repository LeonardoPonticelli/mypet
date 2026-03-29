import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Alert, StyleSheet, View } from "react-native";
import type { z } from "zod";
import { AppButton } from "@/components/ui/AppButton";
import { AppInput } from "@/components/ui/AppInput";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { spacing } from "@/constants/theme";
import { useResetPassword } from "@/hooks/use-auth";
import { resetPasswordSchema } from "@/schemas/auth";

type FormValues = z.infer<typeof resetPasswordSchema>;

export default function ForgotPasswordScreen() {
  const resetPassword = useResetPassword();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await resetPassword.mutateAsync(values);
      Alert.alert("Link enviado", "Se o e-mail existir, voce recebera as instrucoes para redefinir a senha.");
    } catch (error) {
      Alert.alert("Erro ao enviar link", error instanceof Error ? error.message : "Tente novamente.");
    }
  });

  return (
    <Screen scrollable>
      <ScreenHeader title="Recuperar senha" subtitle="Enviaremos um link de redefinicao para seu e-mail." />
      <View style={styles.form}>
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <AppInput label="E-mail" value={field.value} onChangeText={field.onChange} error={errors.email?.message} />
          )}
        />
        <AppButton label="Enviar link" onPress={onSubmit} isLoading={resetPassword.isPending} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
});
