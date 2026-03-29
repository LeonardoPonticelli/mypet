import type { Pet, Post, Profile, Reel, Story, UUID } from "@/types/database";

export type FeedPost = Post & {
  pet: Pick<Pet, "id" | "name" | "avatar_url" | "slug">;
  owner: Pick<Profile, "id" | "name" | "username">;
  media: {
    id: UUID;
    file_url: string;
    sort_order: number;
    media_kind: "image" | "video";
  }[];
  stats: {
    likes: number;
    comments: number;
    likedByViewer: boolean;
  };
};

export type StoryGroup = {
  pet: Pick<Pet, "id" | "name" | "avatar_url">;
  stories: Story[];
  hasUnseen: boolean;
};

export type ReelItem = Reel & {
  pet: Pick<Pet, "id" | "name" | "avatar_url" | "slug">;
  stats: {
    likes: number;
    comments: number;
    likedByViewer: boolean;
  };
};

export type FinderCardModel = Pick<
  Pet,
  | "id"
  | "name"
  | "avatar_url"
  | "breed"
  | "color"
  | "weight_kg"
  | "age_months"
  | "size"
  | "bio"
  | "city"
  | "state"
>;
