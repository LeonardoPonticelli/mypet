const formatAgeLabel = (months: number) => {
  if (months < 12) return `${months} meses`;
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  if (!remainingMonths) {
    return years === 1 ? "1 ano" : `${years} anos`;
  }

  return `${years}a ${remainingMonths}m`;
};

export const petAgeOptions = [
  { label: "Nao informar agora", value: "" },
  ...Array.from({ length: 240 }, (_, index) => {
    const months = index + 1;
    return {
      label: formatAgeLabel(months),
      value: String(months),
    };
  }),
];

export const petWeightOptions = [
  { label: "Nao informar agora", value: "" },
  ...Array.from({ length: 160 }, (_, index) => {
    const weight = ((index + 1) * 0.5).toFixed(1);
    return {
      label: `${weight} kg`,
      value: weight,
    };
  }),
];
