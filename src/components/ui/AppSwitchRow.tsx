import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing } from "@/constants/theme";

type AppSwitchRowProps = {
  label: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

export const AppSwitchRow = ({ label, description, value, onChange }: AppSwitchRowProps) => (
  <Pressable style={styles.row} onPress={() => onChange(!value)}>
    <View style={styles.content}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
    <View style={[styles.toggle, value && styles.toggleActive]}>
      <View style={[styles.knob, value && styles.knobActive]} />
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
    gap: spacing.xs,
  },
  label: {
    color: colors.text,
    fontWeight: "700",
  },
  description: {
    color: colors.textMuted,
    lineHeight: 18,
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: radii.pill,
    backgroundColor: colors.border,
    padding: 3,
  },
  toggleActive: {
    backgroundColor: colors.secondary,
  },
  knob: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.surface,
  },
  knobActive: {
    marginLeft: 20,
  },
});
