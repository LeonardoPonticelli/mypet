import { z } from "zod";

export const createPostSchema = z.object({
  caption: z.string().max(500).optional().or(z.literal("")),
});

export const commentSchema = z.object({
  body: z.string().min(1, "Digite um comentario.").max(280),
});

export const finderFiltersSchema = z.object({
  breed: z.string().optional().or(z.literal("")),
  color: z.string().optional().or(z.literal("")),
  minWeight: z.coerce.number().min(0).max(120).optional(),
  maxWeight: z.coerce.number().min(0).max(120).optional(),
  minAge: z.coerce.number().min(0).max(360).optional(),
  maxAge: z.coerce.number().min(0).max(360).optional(),
  size: z.enum(["small", "medium", "large"]).optional(),
  sex: z.enum(["male", "female"]).optional(),
  city: z.string().optional().or(z.literal("")),
});

export const messageRequestSchema = z.object({
  body: z.string().min(1, "Digite uma mensagem.").max(500),
});

export const messageSchema = z.object({
  body: z.string().min(1, "Digite uma mensagem.").max(1000),
});
