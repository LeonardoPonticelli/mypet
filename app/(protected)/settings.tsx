import { Text } from "react-native";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";

export default function SettingsScreen() {
  return (
    <Screen>
      <ScreenHeader title="Configuracoes" subtitle="Conta, privacidade, bloqueios e moderacao." />
      <Text>Estrutura inicial pronta para logout, bloqueios e edicao de perfil do usuario.</Text>
    </Screen>
  );
}
