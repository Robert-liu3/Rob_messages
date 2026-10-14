import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

import { CHAT_ACCENT, type ChatMessage, chatMessages } from '../data/mockChats';
import { styles } from './ChatThreadScreen.styles';

export function ChatThreadScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons color={CHAT_ACCENT} name="chevron-back" size={32} />
        </Pressable>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>MC</Text>
        </View>

        <Pressable onPress={() => router.push('/contact-info')} style={styles.headerCopy}>
          <Text numberOfLines={1} style={styles.headerTitle}>
            Martha Craig
          </Text>
          <Text numberOfLines={1} style={styles.headerSubtitle}>
            tap here for contact info
          </Text>
        </Pressable>

        <View style={styles.headerActions}>
          <Pressable style={styles.actionIcon}>
            <Ionicons color={CHAT_ACCENT} name="videocam" size={21} />
          </Pressable>
          <Pressable style={styles.actionIcon}>
            <Ionicons color={CHAT_ACCENT} name="call" size={21} />
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} style={styles.scroll}>
        <View style={[styles.patternDot, styles.patternDotLarge]} />
        <View style={[styles.patternDot, styles.patternDotLeft]} />

        <View style={styles.dateChip}>
          <Text style={styles.dateText}>Fri, Jul 26</Text>
        </View>

        {chatMessages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </ScrollView>

      <View style={styles.composer}>
        <Ionicons color={CHAT_ACCENT} name="add" size={34} />
        <View style={styles.composerField}>
          <Text style={styles.composerPlaceholder}>Message</Text>
          <Ionicons color={CHAT_ACCENT} name="happy-outline" size={23} />
        </View>
        <Ionicons color={CHAT_ACCENT} name="camera-outline" size={30} />
        <Ionicons color={CHAT_ACCENT} name="mic-outline" size={30} />
      </View>
    </SafeAreaView>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isFile = message.type === 'file';

  return (
    <View style={[styles.bubble, message.mine ? styles.bubbleMine : styles.bubbleIncoming]}>
      {isFile ? (
        <View style={styles.fileCard}>
          <View style={styles.fileInfo}>
            <Ionicons color="white" name="document-text-outline" size={30} />
            <Text numberOfLines={1} style={styles.fileName}>
              {message.fileName}
            </Text>
          </View>
          <View style={styles.messageMeta}>
            <Text style={styles.fileMeta}>{message.fileSize}</Text>
            <Text style={styles.messageTime}>{message.time}</Text>
            <Ionicons color="#dbeafe" name="checkmark-done" size={17} />
          </View>
        </View>
      ) : (
        <>
          <Text style={styles.bubbleText}>{message.text}</Text>
          <View style={styles.messageMeta}>
            <Text style={styles.messageTime}>{message.time}</Text>
            {message.mine && <Ionicons color="#dbeafe" name="checkmark-done" size={17} />}
          </View>
        </>
      )}
    </View>
  );
}
