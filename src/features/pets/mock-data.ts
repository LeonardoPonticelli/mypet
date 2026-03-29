import type { Pet } from "@/types/database";

export const mockCurrentPet: Pet = {
  id: "pet-1",
  owner_user_id: "user-1",
  name: "Luna",
  slug: "luna",
  avatar_url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
  gallery_urls: [],
  breed: "Vira-lata",
  color: "Caramelo",
  weight_kg: 12,
  age_months: 36,
  size: "medium",
  sex: "female",
  bio: "Especialista em cochilos de janela e aventuras no parque.",
  city: "Sao Paulo",
  state: "SP",
  latitude: null,
  longitude: null,
  is_primary: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};
