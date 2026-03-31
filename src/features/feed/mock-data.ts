import type { FeedPost, StoryGroup } from "@/types/view-models";

export const mockStoryGroups: StoryGroup[] = [
  {
    pet: {
      id: "pet-1",
      name: "Luna",
      avatar_url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
    },
    stories: [],
    hasUnseen: true,
  },
  {
    pet: {
      id: "pet-2",
      name: "Thor",
      avatar_url: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    },
    stories: [],
    hasUnseen: false,
  },
];

export const mockFeedPosts: FeedPost[] = [
  {
    id: "post-1",
    pet_id: "pet-1",
    caption: "Passeio perfeito no parque hoje.",
    media_kind: "image",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    pet: {
      id: "pet-1",
      name: "Luna",
      avatar_url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
      slug: "luna",
    },
    owner: {
      id: "user-1",
      name: "Marina",
      username: "marina.petlover",
      avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    },
    media: [
      {
        id: "media-1",
        file_url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
        sort_order: 0,
        media_kind: "image",
      },
    ],
    stats: {
      likes: 122,
      comments: 18,
      likedByViewer: true,
    },
  },
];
