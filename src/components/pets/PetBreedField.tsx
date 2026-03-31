import { useMemo } from "react";
import { AppInput } from "@/components/ui/AppInput";
import { AppSearchSelect } from "@/components/ui/AppSearchSelect";
import { OTHER_BREED_VALUE, petBreedsBySpecies } from "@/constants/pet-breeds";
import type { PetSpecies } from "@/types/database";

type PetBreedFieldProps = {
  species: PetSpecies;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export const PetBreedField = ({ species, value, onChange, error }: PetBreedFieldProps) => {
  const breeds = petBreedsBySpecies[species];
  const isKnownBreed = breeds.includes(value);
  const selectedValue = isKnownBreed ? value : value ? OTHER_BREED_VALUE : "";

  const options = useMemo(
    () => [
      { label: "Nao informar agora", value: "" },
      ...breeds.map((breed) => ({ label: breed, value: breed })),
      { label: "Outra raça", value: OTHER_BREED_VALUE },
    ],
    [breeds],
  );

  return (
    <>
      <AppSearchSelect
        label="Raça"
        value={selectedValue}
        onChange={(selected) => {
          if (selected === OTHER_BREED_VALUE) {
            onChange(value && !isKnownBreed ? value : "");
            return;
          }

          onChange(selected);
        }}
        options={options}
        placeholder="Selecione a raça"
        emptyMessage="Nenhuma raça encontrada."
      />
      {selectedValue === OTHER_BREED_VALUE ? (
        <AppInput
          label="Digite a raça"
          value={value}
          onChangeText={onChange}
          placeholder={species === "dog" ? "Ex.: Whippet" : "Ex.: Devon Rex"}
          error={error}
        />
      ) : null}
    </>
  );
};
