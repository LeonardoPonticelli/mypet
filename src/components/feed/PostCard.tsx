import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import { CommentThread } from "@/components/feed/CommentThread";
import { Avatar } from "@/components/ui/Avatar";
import { colors, spacing } from "@/constants/theme";
import { useDeletePost, useReportPost, useTogglePostLike } from "@/hooks/use-feed";
import { useAuthStore } from "@/store/auth-store";
import type { FeedPost } from "@/types/view-models";
import { compactCount } from "@/utils/format";

type PostCardProps = {
  post: FeedPost;
};

export const PostCard = ({ post }: PostCardProps) => {
  const toggleLike = useTogglePostLike();
  const deletePost = useDeletePost();
  const reportPost = useReportPost();
  const userId = useAuthStore((state) => state.user?.id);
  const isOwner = userId === post.owner.id;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${post.pet.name}: ${post.caption ?? "Confira este post no app."}`,
      });
    } catch {
      Alert.alert("Nao foi possivel compartilhar", "Tente novamente.");
    }
  };

  const handleDelete = () => {
    Alert.alert("Excluir post", "Tem certeza que deseja excluir este post?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await deletePost.mutateAsync({ postId: post.id });
          } catch (error) {
            Alert.alert("Erro ao excluir", error instanceof Error ? error.message : "Tente novamente.");
          }
        },
      },
    ]);
  };

  const handleReport = async () => {
    try {
      await reportPost.mutateAsync({ postId: post.id });
      Alert.alert("Denuncia enviada", "Obrigado por avisar. Vamos analisar o conteudo.");
    } catch (error) {
      Alert.alert("Erro ao denunciar", error instanceof Error ? error.message : "Tente novamente.");
    }
  };

  const openPostMenu = () => {
    const actions: { text: string; onPress?: () => void; style?: "default" | "cancel" | "destructive" }[] = [
      { text: "Compartilhar", onPress: handleShare },
      { text: "Denunciar", onPress: handleReport },
      { text: "Cancelar", style: "cancel" },
    ];

    if (isOwner) {
      actions.unshift({ text: "Excluir", onPress: handleDelete, style: "destructive" });
    }

    Alert.alert("Acoes do post", "Escolha uma opcao", actions);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerInfo}>
          <Avatar uri={post.pet.avatar_url} />
          <View>
            <Text style={styles.petName}>{post.pet.name}</Text>
            <Text style={styles.ownerName}>@{post.owner.username ?? post.owner.name}</Text>
          </View>
        </View>
        <Pressable onPress={openPostMenu} hitSlop={10}>
          <Feather name="more-horizontal" size={20} color={colors.textMuted} />
        </Pressable>
      </View>
      {post.media.length ? (
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
          {post.media.map((item) => (
            <Image key={item.id} source={{ uri: item.file_url }} style={styles.media} contentFit="cover" />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.captionOnlyMedia}>
          <Text style={styles.captionOnlyLabel}>Post publicado sem midia anexada.</Text>
        </View>
      )}
      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <Pressable
            style={styles.action}
            onPress={() => toggleLike.mutate({ postId: post.id, likedByViewer: post.stats.likedByViewer })}
          >
            <Feather name="heart" size={22} color={post.stats.likedByViewer ? colors.primary : colors.text} />
          </Pressable>
          <View style={styles.action}>
            <Feather name="message-circle" size={22} color={colors.text} />
          </View>
        </View>
        <Pressable style={styles.action} onPress={handleShare}>
          <Feather name="send" size={22} color={colors.text} />
        </Pressable>
      </View>
      <View style={styles.body}>
        <Text style={styles.stats}>{compactCount(post.stats.likes)} curtidas</Text>
        {!!post.caption && <Text style={styles.caption}>{post.caption}</Text>}
        <Text style={styles.comments}>{compactCount(post.stats.comments)} comentarios</Text>
        <CommentThread postId={post.id} />
      </View>
    </View>
  );
};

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
  captionOnlyMedia: {
    height: 160,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.surfaceMuted,
  },
  captionOnlyLabel: {
    color: colors.textMuted,
    textAlign: "center",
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
