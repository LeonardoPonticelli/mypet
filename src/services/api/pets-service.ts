import type { Pet } from "@/types/database";
import type { FinderCardModel, FinderFilters } from "@/types/view-models";
import { supabase } from "@/services/supabase/client";

type CreatePetInput = {
  ownerUserId: string;
  name: string;
  species: "dog" | "cat";
  avatarUrl?: string | null;
  breed?: string;
  color?: string;
  weightKg?: number | null;
  ageMonths?: number | null;
  size: "small" | "medium" | "large";
  sex: "male" | "female";
  vaccinated: boolean;
  availableForCompanionship: boolean;
  availableForAdoption: boolean;
  bio?: string;
  city?: string;
  state?: string;
};

const sanitizeText = (value?: string | null) => value?.trim() || null;
const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  if (error && typeof error === "object" && "message" in error && typeof error.message === "string") {
    const details =
      "details" in error && typeof error.details === "string" && error.details
        ? ` ${error.details}`
        : "";
    const hint =
      "hint" in error && typeof error.hint === "string" && error.hint
        ? ` ${error.hint}`
        : "";
    return `${error.message}${details}${hint}`.trim();
  }

  return "Erro inesperado ao salvar o pet.";
};

const normalizePetError = (error: unknown) => {
  const rawMessage = getErrorMessage(error);
  const message = rawMessage.toLowerCase();

  if (
    message.includes("column") ||
    message.includes("schema cache") ||
    message.includes("does not exist") ||
    message.includes("could not find")
  ) {
    throw new Error("O banco ainda nao foi atualizado. Aplique as migrations novas do Supabase e tente novamente.");
  }

  if (message.includes("duplicate key") || message.includes("idx_pets_owner_user_unique")) {
    throw new Error("Cada conta pode ter apenas um pet.");
  }

  if (message.includes("row-level security") || message.includes("permission denied")) {
    throw new Error("Nao foi possivel salvar o pet com a sessao atual. Entre novamente e tente mais uma vez.");
  }

  throw new Error(rawMessage);
};

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const createPetSlug = (name: string) => `${slugify(name)}-${Math.random().toString(36).slice(2, 8)}`;

const mapPet = (pet: any): Pet => ({
  ...pet,
  gallery_urls: pet.gallery_urls ?? [],
});

const getCurrentPetInternal = async (userId: string) => {
  const { data, error } = await supabase
    .from("pets")
    .select("*")
    .eq("owner_user_id", userId)
    .order("is_primary", { ascending: false })
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data ? mapPet(data) : null;
};

const calculateDistanceKm = (latA: number, lngA: number, latB: number, lngB: number) => {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRadians(latB - latA);
  const dLng = toRadians(lngB - lngA);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(latA)) * Math.cos(toRadians(latB)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
};

const hasCoordinates = (
  pet: Pick<Pet, "latitude" | "longitude">,
): pet is Pick<Pet, "latitude" | "longitude"> & { latitude: number; longitude: number } =>
  pet.latitude != null && pet.longitude != null;

export const petsService = {
  async getCurrentPet(userId: string) {
    return getCurrentPetInternal(userId);
  },
  async createPet(input: CreatePetInput) {
    try {
      const existingPet = await getCurrentPetInternal(input.ownerUserId);
      if (existingPet) {
        throw new Error("Cada conta pode ter apenas um pet.");
      }

      const payload = {
        owner_user_id: input.ownerUserId,
        name: input.name.trim(),
        slug: createPetSlug(input.name),
        species: input.species,
        avatar_url: input.avatarUrl ?? null,
        breed: sanitizeText(input.breed),
        color: sanitizeText(input.color),
        weight_kg: input.weightKg ?? null,
        age_months: input.ageMonths ?? null,
        size: input.size,
        sex: input.sex,
        vaccinated: input.vaccinated,
        available_for_companionship: input.availableForCompanionship,
        available_for_adoption: input.availableForAdoption,
        bio: sanitizeText(input.bio),
        city: sanitizeText(input.city),
        state: sanitizeText(input.state),
        is_primary: true,
      };

      const { data, error } = await supabase.from("pets").insert(payload).select("*").single();
      if (error) throw error;
      return mapPet(data);
    } catch (error) {
      normalizePetError(error);
    }
  },
  async updatePet(petId: string, input: Partial<CreatePetInput>) {
    try {
      const payload = {
        ...(input.name ? { name: input.name.trim() } : {}),
        ...(input.species ? { species: input.species } : {}),
        ...(input.avatarUrl !== undefined ? { avatar_url: input.avatarUrl ?? null } : {}),
        ...(input.breed !== undefined ? { breed: sanitizeText(input.breed) } : {}),
        ...(input.color !== undefined ? { color: sanitizeText(input.color) } : {}),
        ...(input.weightKg !== undefined ? { weight_kg: input.weightKg ?? null } : {}),
        ...(input.ageMonths !== undefined ? { age_months: input.ageMonths ?? null } : {}),
        ...(input.size ? { size: input.size } : {}),
        ...(input.sex ? { sex: input.sex } : {}),
        ...(input.vaccinated !== undefined ? { vaccinated: input.vaccinated } : {}),
        ...(input.availableForCompanionship !== undefined
          ? { available_for_companionship: input.availableForCompanionship }
          : {}),
        ...(input.availableForAdoption !== undefined ? { available_for_adoption: input.availableForAdoption } : {}),
        ...(input.bio !== undefined ? { bio: sanitizeText(input.bio) } : {}),
        ...(input.city !== undefined ? { city: sanitizeText(input.city) } : {}),
        ...(input.state !== undefined ? { state: sanitizeText(input.state) } : {}),
      };

      const { data, error } = await supabase.from("pets").update(payload).eq("id", petId).select("*").single();
      if (error) throw error;
      return mapPet(data);
    } catch (error) {
      normalizePetError(error);
    }
  },
  async getFinderPets(currentPet: Pet, filters: FinderFilters) {
    let query = supabase
      .from("pets")
      .select("*")
      .neq("id", currentPet.id)
      .eq("species", currentPet.species)
      .order("created_at", { ascending: false });

    if (filters.sex) {
      query = query.eq("sex", filters.sex);
    }

    if (filters.intent === "companionship") {
      query = query.eq("available_for_companionship", true);
    }

    if (filters.intent === "adoption") {
      query = query.eq("available_for_adoption", true);
    }

    const { data, error } = await query.limit(40);
    if (error) throw error;

    return (data ?? [])
      .map((item) => mapPet(item))
      .filter((pet) => {
        if (!filters.maxDistanceKm) return true;

        if (hasCoordinates(currentPet) && hasCoordinates(pet)) {
          const km = calculateDistanceKm(currentPet.latitude, currentPet.longitude, pet.latitude, pet.longitude);
          return km <= filters.maxDistanceKm;
        }

        return pet.city === currentPet.city && pet.state === currentPet.state;
      })
      .map(
        (pet): FinderCardModel => ({
          id: pet.id,
          name: pet.name,
          species: pet.species,
          avatar_url: pet.avatar_url,
          breed: pet.breed,
          color: pet.color,
          weight_kg: pet.weight_kg,
          age_months: pet.age_months,
          size: pet.size,
          sex: pet.sex,
          vaccinated: pet.vaccinated,
          available_for_companionship: pet.available_for_companionship,
          available_for_adoption: pet.available_for_adoption,
          bio: pet.bio,
          city: pet.city,
          state: pet.state,
        }),
      );
  },
  async getProfileStats(userId: string, petId: string) {
    const [postsResult, followersResult, followingResult] = await Promise.all([
      supabase.from("posts").select("id", { count: "exact", head: true }).eq("pet_id", petId),
      supabase.from("follows").select("followed_pet_id", { count: "exact", head: true }).eq("followed_pet_id", petId),
      supabase.from("follows").select("follower_user_id", { count: "exact", head: true }).eq("follower_user_id", userId),
    ]);

    if (postsResult.error) throw postsResult.error;
    if (followersResult.error) throw followersResult.error;
    if (followingResult.error) throw followingResult.error;

    return {
      posts: postsResult.count ?? 0,
      followers: followersResult.count ?? 0,
      following: followingResult.count ?? 0,
    };
  },
};
