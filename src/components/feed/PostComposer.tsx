import { useState } from "react";
import { Alert, StyleSheet, TextInput, View } from "react-native";
import { AppButton } from "@/components/ui/AppButton";
import { colors, radii, spacing } from "@/constants/theme";
import { useCreatePost } from "@/hooks/use-feed";

type PostComposerProps = {
  petId: string;
};

export const PostComposer = ({ petId }: PostComposerProps) => {
  const createPost = useCreatePost();
  const [caption, setCaption] = useState("");

  const submit = async () => {
    if (!caption.trim()) {
      Alert.alert("Post vazio", "Escreva uma legenda para publicar.");
      return;
    }

    try {
      await createPost.mutateAsync({ petId, caption });
      setCaption("");
    } catch (error) {
      Alert.alert("Erro ao publicar", error instanceof Error ? error.message : "Tente novamente.");
    }
  };

  return (
    <View style={styles.card}>
      <TextInput
        value={caption}
        onChangeText={setCaption}
        multiline
        placeholder="Compartilhe uma novidade do seu pet..."
        placeholderTextColor={colors.textMuted}
        style={styles.input}
      />
      <AppButton label="Publicar" onPress={submit} isLoading={createPost.isPending} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    borderRadius: 24,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  input: {
    minHeight: 100,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceMuted,
    padding: spacing.md,
    color: colors.text,
    textAlignVertical: "top",
  },
});
