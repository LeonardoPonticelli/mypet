import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { petsService } from "@/services/api/pets-service";
import { useAuthStore } from "@/store/auth-store";
import type { FinderFilters } from "@/types/view-models";

export const petKeys = {
  all: ["pets"] as const,
  current: (userId?: string | null) => [...petKeys.all, "current", userId] as const,
  finder: (userId?: string | null, filters?: FinderFilters) => [...petKeys.all, "finder", userId, filters] as const,
  profileStats: (userId?: string | null, petId?: string | null) => [...petKeys.all, "profile-stats", userId, petId] as const,
};

export const useCurrentPet = () => {
  const userId = useAuthStore((state) => state.user?.id);

  return useQuery({
    queryKey: petKeys.current(userId),
    enabled: Boolean(userId),
    queryFn: () => petsService.getCurrentPet(userId!),
  });
};

export const useCreatePet = () => {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);

  return useMutation({
    mutationFn: petsService.createPet,
    onSuccess: (pet) => {
      queryClient.setQueryData(petKeys.current(userId), pet);
      queryClient.invalidateQueries({ queryKey: petKeys.current(userId) });
    },
  });
};

export const useUpdatePet = () => {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);

  return useMutation({
    mutationFn: ({ petId, ...input }: { petId: string } & Parameters<typeof petsService.updatePet>[1]) =>
      petsService.updatePet(petId, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: petKeys.current(userId) });
      queryClient.invalidateQueries({ queryKey: petKeys.all });
    },
  });
};

export const useFinderPets = (filters: FinderFilters) => {
  const currentPetQuery = useCurrentPet();

  return useQuery({
    queryKey: petKeys.finder(currentPetQuery.data?.owner_user_id, filters),
    enabled: Boolean(currentPetQuery.data),
    queryFn: () => petsService.getFinderPets(currentPetQuery.data!, filters),
  });
};

export const useProfileStats = () => {
  const userId = useAuthStore((state) => state.user?.id);
  const currentPetQuery = useCurrentPet();

  return useQuery({
    queryKey: petKeys.profileStats(userId, currentPetQuery.data?.id),
    enabled: Boolean(userId && currentPetQuery.data?.id),
    queryFn: () => petsService.getProfileStats(userId!, currentPetQuery.data!.id),
  });
};
