import type { ReelItem } from "@/types/view-models";

export const mockReels: ReelItem[] = [
  {
    id: "reel-1",
    pet_id: "pet-1",
    caption: "Zoomies pos-banho",
    video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail_url: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    pet: {
      id: "pet-1",
      name: "Luna",
      avatar_url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
      slug: "luna",
    },
    stats: {
      likes: 90,
      comments: 12,
      likedByViewer: false,
    },
  },
];
