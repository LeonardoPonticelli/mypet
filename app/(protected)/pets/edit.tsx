import { Text } from "react-native";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";

export default function EditPetScreen() {
  return (
    <Screen>
      <ScreenHeader title="Editar pet" subtitle="Tela preparada para o CRUD completo do perfil." />
      <Text>Em seguida esta tela sera conectada ao Supabase e upload de midia.</Text>
    </Screen>
  );
}
