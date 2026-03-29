import { StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing } from "@/constants/theme";

type MessageBubbleProps = {
  body: string;
  mine?: boolean;
};

export const MessageBubble = ({ body, mine }: MessageBubbleProps) => (
  <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
    <Text style={[styles.body, mine && styles.mineText]}>{body}</Text>
  </View>
);

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "80%",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.lg,
  },
  mine: {
    alignSelf: "flex-end",
    backgroundColor: colors.primary,
  },
  theirs: {
    alignSelf: "flex-start",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  body: {
    color: colors.text,
    lineHeight: 20,
  },
  mineText: {
    color: colors.surface,
  },
});
