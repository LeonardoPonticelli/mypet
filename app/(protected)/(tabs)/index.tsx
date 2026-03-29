import { ScrollView, StyleSheet, View } from "react-native";
import { PostCard } from "@/components/feed/PostCard";
import { StoryBubble } from "@/components/feed/StoryBubble";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { spacing } from "@/constants/theme";
import { mockFeedPosts, mockStoryGroups } from "@/features/feed/mock-data";

export default function FeedScreen() {
  return (
    <Screen scrollable>
      <ScreenHeader title="Feed" subtitle="Acompanhe os pets que voce segue." />
      <View style={styles.storySection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storyRow}>
          {mockStoryGroups.map((story) => (
            <StoryBubble
              key={story.pet.id}
              name={story.pet.name}
              avatarUrl={story.pet.avatar_url}
              hasUnseen={story.hasUnseen}
            />
          ))}
        </ScrollView>
      </View>
      {mockFeedPosts.length ? (
        <View style={styles.feedList}>
          {mockFeedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </View>
      ) : (
        <EmptyState title="Seu feed esta vazio" description="Siga alguns pets para ver novas publicacoes." />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  storySection: {
    marginHorizontal: -spacing.lg,
  },
  storyRow: {
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  feedList: {
    gap: spacing.lg,
  },
});
