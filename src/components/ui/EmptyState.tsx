import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/constants/theme";

type EmptyStateProps = {
  title: string;
  description: string;
};

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.description}>{description}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: spacing.xl,
  },
  title: {
    color: colors.text,
    fontWeight: "700",
    fontSize: 18,
  },
  description: {
    color: colors.textMuted,
    lineHeight: 20,
  },
});
