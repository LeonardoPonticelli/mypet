import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { colors } from "@/constants/theme";

type AvatarProps = {
  uri?: string | null;
  size?: number;
};

export const Avatar = ({ uri, size = 48 }: AvatarProps) => (
  <View style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
    {uri ? <Image source={{ uri }} style={StyleSheet.absoluteFillObject} contentFit="cover" /> : null}
  </View>
);

const styles = StyleSheet.create({
  frame: {
    backgroundColor: colors.surfaceMuted,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: colors.surface,
  },
});
