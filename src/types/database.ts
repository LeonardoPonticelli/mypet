export type UUID = string;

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
  avatar_url: string | null;
  gallery_urls: string[];
  breed: string | null;
  color: string | null;
  weight_kg: number | null;
  age_months: number | null;
  size: "small" | "medium" | "large";
  sex: "male" | "female";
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
