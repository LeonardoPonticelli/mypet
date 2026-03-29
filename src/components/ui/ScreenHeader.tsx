import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/constants/theme";

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
};

export const ScreenHeader = ({ title, subtitle, rightSlot }: ScreenHeaderProps) => (
  <View style={styles.row}>
    <View style={styles.column}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
    {rightSlot}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
  },
  column: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontWeight: "800",
    fontSize: 28,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
  },
});
