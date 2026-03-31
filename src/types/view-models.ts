import type {
  CommentReactionEmoji,
  FinderIntent,
  Pet,
  Post,
  PostComment,
  Profile,
  Reel,
  Story,
  UUID,
} from "@/types/database";

export type FeedPost = Post & {
  pet: Pick<Pet, "id" | "name" | "avatar_url" | "slug">;
  owner: Pick<Profile, "id" | "name" | "username" | "avatar_url">;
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

export type FeedComment = PostComment & {
  user: Pick<Profile, "id" | "name" | "username" | "avatar_url">;
  reactions: {
    emoji: CommentReactionEmoji;
    count: number;
    reactedByViewer: boolean;
  }[];
  replies: FeedComment[];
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
  | "species"
  | "avatar_url"
  | "breed"
  | "color"
  | "weight_kg"
  | "age_months"
  | "size"
  | "sex"
  | "vaccinated"
  | "available_for_companionship"
  | "available_for_adoption"
  | "bio"
  | "city"
  | "state"
>;

export type FinderFilters = {
  sex?: "male" | "female";
  intent: FinderIntent;
  maxDistanceKm?: number;
};
