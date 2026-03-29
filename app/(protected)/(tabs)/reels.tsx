import { Dimensions, FlatList, StyleSheet, Text, View } from "react-native";
import { ResizeMode, Video } from "expo-av";
import { Avatar } from "@/components/ui/Avatar";
import { Screen } from "@/components/ui/Screen";
import { colors, spacing } from "@/constants/theme";
import { mockReels } from "@/features/reels/mock-data";

const { height } = Dimensions.get("window");

export default function ReelsScreen() {
  return (
    <Screen>
      <FlatList
        data={mockReels}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Video source={{ uri: item.video_url }} style={styles.video} isLooping resizeMode={ResizeMode.COVER} />
            <View style={styles.overlay}>
              <View style={styles.meta}>
                <Avatar uri={item.pet.avatar_url} />
                <View>
                  <Text style={styles.name}>{item.pet.name}</Text>
                  <Text style={styles.caption}>{item.caption}</Text>
                </View>
              </View>
            </View>
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  item: {
    height: height - 140,
    borderRadius: 32,
    overflow: "hidden",
    marginBottom: spacing.lg,
    backgroundColor: colors.surfaceMuted,
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: spacing.xl,
    backgroundColor: "rgba(0,0,0,0.16)",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  name: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  caption: {
    color: "#E5E7EB",
    maxWidth: 240,
  },
});
