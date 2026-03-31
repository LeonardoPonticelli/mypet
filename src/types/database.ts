export type UUID = string;
export type PetSpecies = "dog" | "cat";
export type FinderIntent = "companionship" | "adoption";
export type CommentReactionEmoji = "happy" | "sad" | "heart" | "cry";

export type Profile = {
  id: UUID;
  email: string;
  name: string;
  username: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
};

export type Pet = {
  id: UUID;
  owner_user_id: UUID;
  name: string;
  slug: string;
  species: PetSpecies;
  avatar_url: string | null;
  gallery_urls: string[];
  breed: string | null;
  color: string | null;
  weight_kg: number | null;
  age_months: number | null;
  size: "small" | "medium" | "large";
  sex: "male" | "female";
  vaccinated: boolean;
  available_for_companionship: boolean;
  available_for_adoption: boolean;
  bio: string | null;
  city: string | null;
  state: string | null;
  latitude: number | null;
  longitude: number | null;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
};

export type Post = {
  id: UUID;
  pet_id: UUID;
  caption: string | null;
  media_kind: "image" | "carousel" | "video";
  created_at: string;
  updated_at: string;
};

export type Story = {
  id: UUID;
  pet_id: UUID;
  media_url: string;
  media_kind: "image" | "video";
  expires_at: string;
  created_at: string;
};

export type Reel = {
  id: UUID;
  pet_id: UUID;
  caption: string | null;
  video_url: string;
  thumbnail_url: string | null;
  created_at: string;
  updated_at: string;
};

export type PostComment = {
  id: UUID;
  post_id: UUID;
  user_id: UUID;
  parent_comment_id: UUID | null;
  body: string;
  created_at: string;
  updated_at: string;
};

export type PostCommentReaction = {
  comment_id: UUID;
  user_id: UUID;
  emoji: CommentReactionEmoji;
  created_at: string;
};
