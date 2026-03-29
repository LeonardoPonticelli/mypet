import { StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { colors, spacing } from "@/constants/theme";

type ChatListItemProps = {
  title: string;
  lastMessage: string;
  unreadCount?: number;
  avatarUrl?: string | null;
};

export const ChatListItem = ({ title, lastMessage, unreadCount, avatarUrl }: ChatListItemProps) => (
  <View style={styles.row}>
    <Avatar uri={avatarUrl} size={56} />
    <View style={styles.content}>
      <Text style={styles.title}>{title}</Text>
      <Text numberOfLines={1} style={styles.lastMessage}>
        {lastMessage}
      </Text>
    </View>
    {unreadCount ? (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{unreadCount}</Text>
      </View>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  content: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontWeight: "700",
  },
  lastMessage: {
    color: colors.textMuted,
  },
  badge: {
    minWidth: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
  },
  badgeText: {
    color: colors.surface,
    fontWeight: "700",
    fontSize: 12,
  },
});
