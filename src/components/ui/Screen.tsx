import { PropsWithChildren } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing } from "@/constants/theme";

type ScreenProps = PropsWithChildren<{
  scrollable?: boolean;
}>;

export const Screen = ({ children, scrollable = false }: ScreenProps) => {
  const insets = useSafeAreaInsets();
  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={[
        styles.scrollContent,
        {
          paddingTop: spacing.lg + insets.top,
          paddingBottom: spacing.lg + insets.bottom,
        },
      ]}
    >
      {children}
    </ScrollView>
  ) : (
    <View
      style={[
        styles.content,
        {
          paddingTop: spacing.lg + insets.top,
          paddingBottom: spacing.lg + insets.bottom,
        },
      ]}
    >
      {children}
    </View>
  );

  return (
    <View style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {content}
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
  },
});
