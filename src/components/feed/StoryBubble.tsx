import { Pressable, StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { colors, radii, spacing } from "@/constants/theme";

type StoryBubbleProps = {
  name: string;
  avatarUrl?: string | null;
  hasUnseen?: boolean;
  onPress?: () => void;
};

export const StoryBubble = ({ name, avatarUrl, hasUnseen, onPress }: StoryBubbleProps) => (
  <Pressable onPress={onPress} style={styles.container}>
    <View style={[styles.ring, hasUnseen && styles.ringActive]}>
      <Avatar uri={avatarUrl} size={64} />
    </View>
    <Text numberOfLines={1} style={styles.label}>
      {name}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    width: 82,
    gap: spacing.sm,
    alignItems: "center",
  },
  ring: {
    padding: 3,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  ringActive: {
    borderColor: colors.primary,
  },
  label: {
    color: colors.text,
    fontSize: 12,
  },
});
