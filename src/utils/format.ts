export const formatAgeLabel = (months?: number | null) => {
  if (!months) return "Idade nao informada";
  if (months < 12) return `${months}m`;

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  return remainingMonths ? `${years}a ${remainingMonths}m` : `${years}a`;
};

export const formatWeight = (weight?: number | null) =>
  weight ? `${weight.toFixed(1)} kg` : "Peso nao informado";

export const compactCount = (value: number) => {
  if (value < 1000) return String(value);
  if (value < 1000000) return `${(value / 1000).toFixed(1)}k`;
  return `${(value / 1000000).toFixed(1)}M`;
};

export const formatSpecies = (species: "dog" | "cat") => (species === "dog" ? "Cachorro" : "Gato");

export const formatFinderIntent = (intent: "companionship" | "adoption") =>
  intent === "companionship" ? "Companhia" : "Adocao";

export const formatReactionEmoji = (emoji: "happy" | "sad" | "heart" | "cry") => {
  switch (emoji) {
    case "happy":
      return "\u{1F642}";
    case "sad":
      return "\u{1F622}";
    case "heart":
      return "\u2764\uFE0F";
    case "cry":
      return "\u{1F62D}";
  }
};
