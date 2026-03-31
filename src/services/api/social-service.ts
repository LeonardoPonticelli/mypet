import type { CommentReactionEmoji, Pet, Profile, UUID } from "@/types/database";
import type { FeedComment, FeedPost, ReelItem } from "@/types/view-models";
import { supabase } from "@/services/supabase/client";

type CreatePostInput = {
  petId: string;
  caption?: string;
};

type CreateCommentInput = {
  postId: string;
  userId: string;
  body: string;
  parentCommentId?: string | null;
};

type ReportPostInput = {
  postId: string;
  reporterUserId: string;
};

const mapOwner = (owner: any): Pick<Profile, "id" | "name" | "username" | "avatar_url"> => ({
  id: owner.id,
  name: owner.name,
  username: owner.username,
  avatar_url: owner.avatar_url,
});

const mapPet = (pet: any): Pick<Pet, "id" | "name" | "avatar_url" | "slug"> => ({
  id: pet.id,
  name: pet.name,
  avatar_url: pet.avatar_url,
  slug: pet.slug,
});

const mapFeedPost = (post: any, viewerUserId?: string | null): FeedPost => ({
  id: post.id,
  pet_id: post.pet_id,
  caption: post.caption,
  media_kind: post.media_kind,
  created_at: post.created_at,
  updated_at: post.updated_at,
  pet: mapPet(post.pet),
  owner: mapOwner(post.pet.owner),
  media: (post.post_media ?? []).sort((a: any, b: any) => a.sort_order - b.sort_order),
  stats: {
    likes: post.post_likes?.length ?? 0,
    comments: post.post_comments?.length ?? 0,
    likedByViewer: Boolean(viewerUserId && post.post_likes?.some((like: any) => like.user_id === viewerUserId)),
  },
});

const feedPostSelect = `
  id,
  pet_id,
  caption,
  media_kind,
  created_at,
  updated_at,
  pet:pets!posts_pet_id_fkey(
    id,
    name,
    avatar_url,
    slug,
    owner:profiles!pets_owner_user_id_fkey(id, name, username, avatar_url)
  ),
  post_media(id, file_url, sort_order, media_kind),
  post_likes(user_id),
  post_comments(id)
`;

const buildReactionSummary = (reactions: { emoji: CommentReactionEmoji; user_id: string }[], viewerUserId?: string | null) => {
  const summary = new Map<CommentReactionEmoji, { emoji: CommentReactionEmoji; count: number; reactedByViewer: boolean }>();

  for (const reaction of reactions) {
    const current = summary.get(reaction.emoji) ?? {
      emoji: reaction.emoji,
      count: 0,
      reactedByViewer: false,
    };
    current.count += 1;
    current.reactedByViewer = current.reactedByViewer || reaction.user_id === viewerUserId;
    summary.set(reaction.emoji, current);
  }

  return Array.from(summary.values());
};

export const socialService = {
  async getFeed(viewerUserId?: string | null) {
    if (!viewerUserId) {
      const { data, error } = await supabase
        .from("posts")
        .select(feedPostSelect)
        .order("created_at", { ascending: false })
        .limit(20);

      if (error) throw error;
      return (data ?? []).map((post: any) => mapFeedPost(post, viewerUserId));
    }

    const [followedPetsResult, ownedPetsResult] = await Promise.all([
      supabase.from("follows").select("followed_pet_id").eq("follower_user_id", viewerUserId),
      supabase.from("pets").select("id").eq("owner_user_id", viewerUserId),
    ]);

    if (followedPetsResult.error) throw followedPetsResult.error;
    if (ownedPetsResult.error) throw ownedPetsResult.error;

    const petIds = Array.from(
      new Set([
        ...(followedPetsResult.data ?? []).map((item) => item.followed_pet_id),
        ...(ownedPetsResult.data ?? []).map((item) => item.id),
      ]),
    );

    if (!petIds.length) {
      return [];
    }

    const { data, error } = await supabase
      .from("posts")
      .select(feedPostSelect)
      .in("pet_id", petIds)
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) throw error;

    return (data ?? []).map((post: any) => mapFeedPost(post, viewerUserId));
  },
  async getPostsByPet(petId: string, viewerUserId?: string | null) {
    const { data, error } = await supabase
      .from("posts")
      .select(feedPostSelect)
      .eq("pet_id", petId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return (data ?? []).map((post: any) => mapFeedPost(post, viewerUserId));
  },
  async createPost({ petId, caption }: CreatePostInput) {
    const { data, error } = await supabase
      .from("posts")
      .insert({
        pet_id: petId,
        caption: caption?.trim() || null,
        media_kind: "image",
      })
      .select("id")
      .single();

    if (error) throw error;
    return data.id as UUID;
  },
  async deletePost(postId: string) {
    const { error } = await supabase.from("posts").delete().eq("id", postId);
    if (error) throw error;
  },
  async togglePostLike(postId: string, userId: string, likedByViewer: boolean) {
    if (likedByViewer) {
      const { error } = await supabase.from("post_likes").delete().eq("post_id", postId).eq("user_id", userId);
      if (error) throw error;
      return;
    }

    const { error } = await supabase.from("post_likes").insert({ post_id: postId, user_id: userId });
    if (error) throw error;
  },
  async getComments(postId: string, viewerUserId?: string | null) {
    const { data, error } = await supabase
      .from("post_comments")
      .select(
        `
        id,
        post_id,
        user_id,
        parent_comment_id,
        body,
        created_at,
        updated_at,
        user:profiles!post_comments_user_id_fkey(id, name, username, avatar_url),
        reactions:post_comment_reactions(emoji, user_id)
      `,
      )
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (error) throw error;

    const baseComments = (data ?? []).map((comment: any) => ({
      id: comment.id,
      post_id: comment.post_id,
      user_id: comment.user_id,
      parent_comment_id: comment.parent_comment_id,
      body: comment.body,
      created_at: comment.created_at,
      updated_at: comment.updated_at,
      user: mapOwner(comment.user),
      reactions: buildReactionSummary(comment.reactions ?? [], viewerUserId),
      replies: [] as FeedComment[],
    }));

    const commentsById = new Map(baseComments.map((comment) => [comment.id, comment]));
    const roots: FeedComment[] = [];

    for (const comment of baseComments) {
      if (comment.parent_comment_id) {
        const parent = commentsById.get(comment.parent_comment_id);
        if (parent) {
          parent.replies.push(comment);
          continue;
        }
      }

      roots.push(comment);
    }

    return roots;
  },
  async createComment({ postId, userId, body, parentCommentId }: CreateCommentInput) {
    const { error } = await supabase.from("post_comments").insert({
      post_id: postId,
      user_id: userId,
      parent_comment_id: parentCommentId ?? null,
      body: body.trim(),
    });

    if (error) throw error;
  },
  async reactToComment(commentId: string, userId: string, emoji: CommentReactionEmoji) {
    const { error } = await supabase.from("post_comment_reactions").upsert(
      {
        comment_id: commentId,
        user_id: userId,
        emoji,
      },
      { onConflict: "comment_id,user_id" },
    );

    if (error) throw error;
  },
  async reportPost({ postId, reporterUserId }: ReportPostInput) {
    const { error } = await supabase.from("reports").insert({
      reporter_user_id: reporterUserId,
      target_type: "post",
      target_id: postId,
      reason: "Denuncia enviada pelo menu do post.",
    });

    if (error) throw error;
  },
  async getReels(viewerUserId?: string | null) {
    const { data, error } = await supabase
      .from("reels")
      .select(
        `
        id,
        pet_id,
        caption,
        video_url,
        thumbnail_url,
        created_at,
        updated_at,
        pet:pets!reels_pet_id_fkey(id, name, avatar_url, slug),
        reel_likes(user_id),
        reel_comments(id)
      `,
      )
      .order("created_at", { ascending: false })
      .limit(12);

    if (error) throw error;

    return (data ?? []).map(
      (reel: any): ReelItem => ({
        id: reel.id,
        pet_id: reel.pet_id,
        caption: reel.caption,
        video_url: reel.video_url,
        thumbnail_url: reel.thumbnail_url,
        created_at: reel.created_at,
        updated_at: reel.updated_at,
        pet: mapPet(reel.pet),
        stats: {
          likes: reel.reel_likes?.length ?? 0,
          comments: reel.reel_comments?.length ?? 0,
          likedByViewer: Boolean(viewerUserId && reel.reel_likes?.some((like: any) => like.user_id === viewerUserId)),
        },
      }),
    );
  },
};
