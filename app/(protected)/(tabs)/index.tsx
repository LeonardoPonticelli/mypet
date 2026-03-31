import { ScrollView, StyleSheet, View } from "react-native";
import { PostCard } from "@/components/feed/PostCard";
import { PostComposer } from "@/components/feed/PostComposer";
import { StoryBubble } from "@/components/feed/StoryBubble";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { spacing } from "@/constants/theme";
import { useFeed } from "@/hooks/use-feed";
import { useCurrentPet } from "@/hooks/use-pets";

export default function FeedScreen() {
  const feedQuery = useFeed();
  const currentPetQuery = useCurrentPet();
  const posts = feedQuery.data ?? [];
  const stories = posts.slice(0, 8).map((post) => ({
    pet: post.pet,
    hasUnseen: false,
  }));

  return (
    <Screen scrollable>
      <ScreenHeader title="Feed" subtitle="Acompanhe seu pet e os pets que voce segue." />
      {currentPetQuery.data ? <PostComposer petId={currentPetQuery.data.id} /> : null}
      <View style={styles.storySection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storyRow}>
          {stories.map((story) => (
            <StoryBubble
              key={story.pet.id}
              name={story.pet.name}
              avatarUrl={story.pet.avatar_url}
              hasUnseen={story.hasUnseen}
            />
          ))}
        </ScrollView>
      </View>
      {posts.length ? (
        <View style={styles.feedList}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </View>
      ) : (
        <EmptyState title="Seu feed esta vazio" description="Publique o primeiro post ou siga alguns pets para ver movimento." />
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
