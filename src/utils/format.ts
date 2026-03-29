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
