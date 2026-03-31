import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { colors, radii, spacing } from "@/constants/theme";
import { useCreateComment, usePostComments, useReactToComment } from "@/hooks/use-feed";
import type { FeedComment } from "@/types/view-models";
import { formatReactionEmoji } from "@/utils/format";

type CommentThreadProps = {
  postId: string;
};

const reactionOptions: ("happy" | "sad" | "heart" | "cry")[] = ["happy", "sad", "heart", "cry"];

export const CommentThread = ({ postId }: CommentThreadProps) => {
  const commentsQuery = usePostComments(postId);
  const createComment = useCreateComment(postId);
  const reactToComment = useReactToComment(postId);
  const [draft, setDraft] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const submitComment = async () => {
    const body = draft.trim();
    if (!body) return;

    await createComment.mutateAsync({
      body,
      parentCommentId: replyingTo,
    });
    setDraft("");
    setReplyingTo(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Comentarios</Text>
      <View style={styles.composer}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={replyingTo ? "Responder comentario..." : "Escreva um comentario..."}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
        <Pressable style={styles.sendButton} onPress={submitComment}>
          <Text style={styles.sendButtonLabel}>Enviar</Text>
        </Pressable>
      </View>
      {commentsQuery.data?.length ? (
        <View style={styles.list}>
          {commentsQuery.data.map((comment) => (
            <CommentNode
              key={comment.id}
              comment={comment}
              onReply={setReplyingTo}
              onReact={(commentId, emoji) => reactToComment.mutate({ commentId, emoji })}
            />
          ))}
        </View>
      ) : (
        <Text style={styles.empty}>Ainda nao ha comentarios neste post.</Text>
      )}
    </View>
  );
};

type CommentNodeProps = {
  comment: FeedComment;
  onReply: (commentId: string) => void;
  onReact: (commentId: string, emoji: "happy" | "sad" | "heart" | "cry") => void;
};

const CommentNode = ({ comment, onReply, onReact }: CommentNodeProps) => (
  <View style={styles.commentCard}>
    <View style={styles.commentHeader}>
      <Avatar uri={comment.user.avatar_url} size={32} />
      <View style={styles.commentBody}>
        <Text style={styles.commentAuthor}>@{comment.user.username ?? comment.user.name}</Text>
        <Text style={styles.commentText}>{comment.body}</Text>
      </View>
    </View>
    <View style={styles.commentActions}>
      <Pressable onPress={() => onReply(comment.id)}>
        <Text style={styles.replyAction}>Responder</Text>
      </Pressable>
      <View style={styles.reactionsRow}>
        {reactionOptions.map((emoji) => {
          const summary = comment.reactions.find((reaction) => reaction.emoji === emoji);
          return (
            <Pressable
              key={emoji}
              onPress={() => onReact(comment.id, emoji)}
              style={[styles.reactionChip, summary?.reactedByViewer && styles.reactionChipActive]}
            >
              <Text style={styles.reactionLabel}>
                {formatReactionEmoji(emoji)}
                {summary ? ` ${summary.count}` : ""}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
    {comment.replies.length ? (
      <View style={styles.replies}>
        {comment.replies.map((reply) => (
          <CommentNode key={reply.id} comment={reply} onReply={onReply} onReact={onReact} />
        ))}
      </View>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    marginTop: spacing.md,
  },
  heading: {
    color: colors.text,
    fontWeight: "700",
    fontSize: 16,
  },
  composer: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  sendButton: {
    minWidth: 84,
    borderRadius: radii.md,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  sendButtonLabel: {
    color: colors.surface,
    fontWeight: "700",
  },
  list: {
    gap: spacing.md,
  },
  empty: {
    color: colors.textMuted,
  },
  commentCard: {
    gap: spacing.sm,
    borderLeftWidth: 2,
    borderLeftColor: colors.border,
    paddingLeft: spacing.md,
  },
  commentHeader: {
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "flex-start",
  },
  commentBody: {
    flex: 1,
    gap: spacing.xs,
  },
  commentAuthor: {
    color: colors.text,
    fontWeight: "700",
  },
  commentText: {
    color: colors.text,
    lineHeight: 20,
  },
  commentActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
    alignItems: "center",
    flexWrap: "wrap",
  },
  replyAction: {
    color: colors.secondary,
    fontWeight: "600",
  },
  reactionsRow: {
    flexDirection: "row",
    gap: spacing.xs,
    flexWrap: "wrap",
  },
  reactionChip: {
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
  },
  reactionChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceMuted,
  },
  reactionLabel: {
    color: colors.text,
    fontSize: 12,
  },
  replies: {
    marginLeft: spacing.md,
    gap: spacing.md,
  },
});
