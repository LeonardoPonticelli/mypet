import type { FinderCardModel } from "@/types/view-models";

export const mockFinderPets: FinderCardModel[] = [
  {
    id: "finder-1",
    name: "Nina",
    avatar_url: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d",
    breed: "Shih Tzu",
    color: "Branca",
    weight_kg: 5.2,
    age_months: 26,
    size: "small",
    bio: "Ama passeios, petiscos naturais e cochilos no sol.",
    city: "Sao Paulo",
    state: "SP",
  },
  {
    id: "finder-2",
    name: "Max",
    avatar_url: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8",
    breed: "Golden Retriever",
    color: "Dourado",
    weight_kg: 28,
    age_months: 40,
    size: "large",
    bio: "Energia alta, zero medo de piscina.",
    city: "Campinas",
    state: "SP",
  },
];
