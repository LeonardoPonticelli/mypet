import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(2, "Informe seu nome."),
  username: z.string().min(3).max(24).optional().or(z.literal("")),
  bio: z.string().max(160).optional().or(z.literal("")),
});

export const petSchema = z.object({
  name: z.string().min(2, "Informe o nome do pet."),
  species: z.enum(["dog", "cat"]),
  breed: z.string().optional().or(z.literal("")),
  color: z.string().optional().or(z.literal("")),
  weight_kg: z.coerce.number().min(0).max(120).nullable().optional(),
  age_months: z.coerce.number().min(0).max(360).nullable().optional(),
  size: z.enum(["small", "medium", "large"]),
  sex: z.enum(["male", "female"]),
  vaccinated: z.boolean(),
  available_for_companionship: z.boolean(),
  available_for_adoption: z.boolean(),
  bio: z.string().max(220).optional().or(z.literal("")),
  city: z.string().optional().or(z.literal("")),
  state: z.string().optional().or(z.literal("")),
});
