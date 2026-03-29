export const APP_CONFIG = {
  name: "PetMatch Social",
  tagline: "Rede social para pets e seus humanos",
  storageBuckets: {
    avatars: "avatars",
    petMedia: "pet-media",
    postMedia: "post-media",
    stories: "stories",
    reels: "reels",
  },
} as const;

export const PAGINATION = {
  feedPageSize: 10,
  commentsPageSize: 20,
  reelsPageSize: 8,
  finderBatchSize: 20,
  chatsPageSize: 20,
} as const;
