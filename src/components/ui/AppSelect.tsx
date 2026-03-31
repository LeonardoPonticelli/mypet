import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing } from "@/constants/theme";

type Option<T extends string> = {
  label: string;
  value: T;
  disabled?: boolean;
};

type AppSelectProps<T extends string> = {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
};

export const AppSelect = <T extends string>({ label, value, options, onChange }: AppSelectProps<T>) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.options}>
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            disabled={option.disabled}
            onPress={() => onChange(option.value)}
            style={[styles.option, isSelected && styles.optionSelected, option.disabled && styles.optionDisabled]}
          >
            <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  options: {
    flexDirection: "row",
    gap: spacing.sm,
    flexWrap: "wrap",
  },
  option: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceMuted,
  },
  optionDisabled: {
    opacity: 0.45,
  },
  optionLabel: {
    color: colors.text,
    fontWeight: "600",
  },
  optionLabelSelected: {
    color: colors.primary,
  },
});
