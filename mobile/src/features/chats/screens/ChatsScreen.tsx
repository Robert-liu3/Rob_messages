import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ComponentProps } from 'react';
import { FlatList, Pressable, SafeAreaView, Text, View } from 'react-native';

import { CHAT_ACCENT, type Conversation, conversations } from '../data/mockChats';
import { styles } from './ChatsScreen.styles';

export function ChatsScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerActions}>
          <Text style={styles.actionLink}>Edit</Text>
          <Text style={styles.title}>Chats</Text>
          <Pressable style={styles.composeButton}>
            <Ionicons color={CHAT_ACCENT} name="create-outline" size={22} />
          </Pressable>
        </View>

        <View style={styles.search}>
          <Ionicons color="#7f8497" name="search" size={17} />
          <Text style={styles.searchText}>Search conversations</Text>
        </View>

        <View style={styles.headerActions}>
          <Text style={styles.actionLink}>Broadcast Lists</Text>
          <Text style={styles.actionLink}>New Group</Text>
        </View>
      </View>

      <FlatList
        contentContainerStyle={styles.listContent}
        data={conversations}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ConversationRow conversation={item} />}
        style={styles.content}
      />

      <View style={styles.bottomBar}>
        <BottomTab icon="ellipse-outline" label="Status" />
        <BottomTab icon="call-outline" label="Calls" />
        <BottomTab icon="camera-outline" label="Camera" />
        <BottomTab active icon="chatbubbles" label="Chats" />
        <BottomTab icon="settings-outline" label="Settings" />
      </View>
    </SafeAreaView>
  );
}

function ConversationRow({ conversation }: { conversation: Conversation }) {
  const isMartha = conversation.id === 'martha';

  return (
    <Pressable
      onPress={() => {
        if (isMartha) router.push('/chat');
      }}
      style={styles.row}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{conversation.avatar}</Text>
      </View>

      <View style={styles.rowBody}>
        <View style={styles.rowHeader}>
          <Text numberOfLines={1} style={styles.userName}>
            {conversation.name}
          </Text>
          <Text style={styles.date}>{conversation.date}</Text>
          <Ionicons color="#5d6375" name="chevron-forward" size={18} />
        </View>

        <View style={styles.previewRow}>
          {conversation.icon && (
            <Ionicons
              color={conversation.iconColor ?? '#8d92a4'}
              name={conversation.icon}
              size={18}
            />
          )}
          <Text numberOfLines={1} style={styles.preview}>
            {conversation.preview}
          </Text>
          {conversation.unreadCount && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{conversation.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

function BottomTab({
  active,
  icon,
  label,
}: {
  active?: boolean;
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
}) {
  return (
    <View style={styles.bottomItem}>
      <Ionicons color={active ? CHAT_ACCENT : '#8d92a4'} name={icon} size={28} />
      <Text style={[styles.bottomLabel, active && styles.bottomLabelActive]}>{label}</Text>
    </View>
  );
}
