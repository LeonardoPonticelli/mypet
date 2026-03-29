import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { colors, spacing } from "@/constants/theme";
import type { FeedPost } from "@/types/view-models";
import { compactCount } from "@/utils/format";

type PostCardProps = {
  post: FeedPost;
};

export const PostCard = ({ post }: PostCardProps) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <View style={styles.headerInfo}>
        <Avatar uri={post.pet.avatar_url} />
        <View>
          <Text style={styles.petName}>{post.pet.name}</Text>
          <Text style={styles.ownerName}>@{post.owner.username ?? post.owner.name}</Text>
        </View>
      </View>
      <Feather name="more-horizontal" size={20} color={colors.textMuted} />
    </View>
    <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
      {post.media.map((item) => (
        <Image key={item.id} source={{ uri: item.file_url }} style={styles.media} contentFit="cover" />
      ))}
    </ScrollView>
    <View style={styles.actions}>
      <View style={styles.leftActions}>
        <Pressable style={styles.action}>
          <Feather name="heart" size={22} color={colors.primary} />
        </Pressable>
        <Pressable style={styles.action}>
          <Feather name="message-circle" size={22} color={colors.text} />
        </Pressable>
      </View>
      <Pressable style={styles.action}>
        <Feather name="bookmark" size={22} color={colors.text} />
      </Pressable>
    </View>
    <View style={styles.body}>
      <Text style={styles.stats}>{compactCount(post.stats.likes)} curtidas</Text>
      {!!post.caption && <Text style={styles.caption}>{post.caption}</Text>}
      <Text style={styles.comments}>{compactCount(post.stats.comments)} comentarios</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.lg,
  },
  headerInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  petName: {
    color: colors.text,
    fontWeight: "700",
  },
  ownerName: {
    color: colors.textMuted,
    fontSize: 12,
  },
  media: {
    width: 320,
    height: 360,
    backgroundColor: colors.surfaceMuted,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  leftActions: {
    flexDirection: "row",
    gap: spacing.md,
  },
  action: {
    paddingVertical: spacing.sm,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  stats: {
    color: colors.text,
    fontWeight: "700",
  },
  caption: {
    color: colors.text,
  },
  comments: {
    color: colors.textMuted,
  },
});
