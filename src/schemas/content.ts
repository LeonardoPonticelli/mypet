import { z } from "zod";

export const createPostSchema = z.object({
  caption: z.string().max(500).optional().or(z.literal("")),
});

export const commentSchema = z.object({
  body: z.string().min(1, "Digite um comentario.").max(280),
});

export const finderFiltersSchema = z.object({
  sex: z.enum(["male", "female"]).optional(),
  intent: z.enum(["companionship", "adoption"]),
  maxDistanceKm: z.coerce.number().min(1).max(500).optional(),
});

export const messageRequestSchema = z.object({
  body: z.string().min(1, "Digite uma mensagem.").max(500),
});

export const messageSchema = z.object({
  body: z.string().min(1, "Digite uma mensagem.").max(1000),
});

export const createCommentReactionSchema = z.object({
  emoji: z.enum(["happy", "sad", "heart", "cry"]),
});
