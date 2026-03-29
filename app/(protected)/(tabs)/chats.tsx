import { StyleSheet, View } from "react-native";
import { ChatListItem } from "@/components/chat/ChatListItem";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { spacing } from "@/constants/theme";
import { mockChats } from "@/features/chat/mock-data";

export default function ChatsScreen() {
  return (
    <Screen scrollable>
      <ScreenHeader title="Chats" subtitle="Conversas liberadas por match ou pedidos aceitos." />
      <View style={styles.list}>
        {mockChats.map((chat) => (
          <ChatListItem
            key={chat.id}
            title={chat.title}
            lastMessage={chat.lastMessage}
            unreadCount={chat.unreadCount}
            avatarUrl={chat.avatarUrl}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
});
