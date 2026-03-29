import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { colors, radii, spacing } from "@/constants/theme";

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  isLoading?: boolean;
  disabled?: boolean;
};

export const AppButton = ({
  label,
  onPress,
  variant = "primary",
  isLoading,
  disabled,
}: AppButtonProps) => (
  <Pressable
    disabled={disabled || isLoading}
    onPress={onPress}
    style={({ pressed }) => [
      styles.base,
      variantStyles[variant],
      pressed && styles.pressed,
      (disabled || isLoading) && styles.disabled,
    ]}
  >
    {isLoading ? (
      <ActivityIndicator color={variant === "ghost" ? colors.text : colors.surface} />
    ) : (
      <Text style={[styles.label, labelStyles[variant]]}>{label}</Text>
    )}
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.md,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.92,
  },
  disabled: {
    opacity: 0.6,
  },
});

const variantStyles = StyleSheet.create({
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.secondary },
  ghost: { backgroundColor: colors.surfaceMuted },
  danger: { backgroundColor: colors.danger },
});

const labelStyles = StyleSheet.create({
  primary: { color: colors.surface },
  secondary: { color: colors.surface },
  ghost: { color: colors.text },
  danger: { color: colors.surface },
});
