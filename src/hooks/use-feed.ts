import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { socialService } from "@/services/api/social-service";
import { useAuthStore } from "@/store/auth-store";

export const feedKeys = {
  all: ["feed"] as const,
  list: (userId?: string | null) => [...feedKeys.all, "list", userId] as const,
  comments: (postId: string, userId?: string | null) => [...feedKeys.all, "comments", postId, userId] as const,
  petPosts: (petId?: string | null, userId?: string | null) => [...feedKeys.all, "pet-posts", petId, userId] as const,
  reels: (userId?: string | null) => [...feedKeys.all, "reels", userId] as const,
};

export const useFeed = () => {
  const userId = useAuthStore((state) => state.user?.id);

  return useQuery({
    queryKey: feedKeys.list(userId),
    queryFn: () => socialService.getFeed(userId),
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);

  return useMutation({
    mutationFn: socialService.createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: feedKeys.list(userId) });
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
    },
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);

  return useMutation({
    mutationFn: ({ postId }: { postId: string }) => socialService.deletePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: feedKeys.list(userId) });
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
    },
  });
};

export const useTogglePostLike = () => {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);

  return useMutation({
    mutationFn: ({ postId, likedByViewer }: { postId: string; likedByViewer: boolean }) =>
      socialService.togglePostLike(postId, userId!, likedByViewer),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: feedKeys.list(userId) });
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
    },
  });
};

export const usePostComments = (postId: string) => {
  const userId = useAuthStore((state) => state.user?.id);

  return useQuery({
    queryKey: feedKeys.comments(postId, userId),
    queryFn: () => socialService.getComments(postId, userId),
  });
};

export const useCreateComment = (postId: string) => {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);

  return useMutation({
    mutationFn: ({ body, parentCommentId }: { body: string; parentCommentId?: string | null }) =>
      socialService.createComment({
        postId,
        userId: userId!,
        body,
        parentCommentId,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: feedKeys.comments(postId, userId) });
      queryClient.invalidateQueries({ queryKey: feedKeys.list(userId) });
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
    },
  });
};

export const useReactToComment = (postId: string) => {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);

  return useMutation({
    mutationFn: ({ commentId, emoji }: { commentId: string; emoji: "happy" | "sad" | "heart" | "cry" }) =>
      socialService.reactToComment(commentId, userId!, emoji),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: feedKeys.comments(postId, userId) });
    },
  });
};

export const usePetPosts = (petId?: string | null) => {
  const userId = useAuthStore((state) => state.user?.id);

  return useQuery({
    queryKey: feedKeys.petPosts(petId, userId),
    enabled: Boolean(petId),
    queryFn: () => socialService.getPostsByPet(petId!, userId),
  });
};

export const useReels = () => {
  const userId = useAuthStore((state) => state.user?.id);

  return useQuery({
    queryKey: feedKeys.reels(userId),
    queryFn: () => socialService.getReels(userId),
  });
};

export const useReportPost = () => {
  const userId = useAuthStore((state) => state.user?.id);

  return useMutation({
    mutationFn: ({ postId }: { postId: string }) =>
      socialService.reportPost({
        postId,
        reporterUserId: userId!,
      }),
  });
};
