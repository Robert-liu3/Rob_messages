import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

import { CHAT_ACCENT } from '../data/mockChats';
import { styles } from './ContactInfoScreen.styles';

const rows = [
  { label: 'Media, Links, and Docs', value: '12', icon: 'images', color: '#3b82f6' },
  { label: 'Starred Messages', value: 'None', icon: 'star', color: '#f59e0b' },
  { label: 'Chat Search', value: '', icon: 'search', color: '#fb923c' },
  { label: 'Mute', value: 'No', icon: 'volume-medium', color: '#22c55e' },
] as const;

export function ContactInfoScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backRow}>
          <Ionicons color={CHAT_ACCENT} name="chevron-back" size={32} />
          <Text numberOfLines={1} style={styles.linkText}>
            Martha Craig
          </Text>
        </Pressable>
        <Text style={styles.headerTitle}>Contact Info</Text>
        <Text style={[styles.editText, { minWidth: 128 }]}>Edit</Text>
      </View>

      <ScrollView>
        <View style={styles.hero}>
          <Text style={styles.heroInitials}>MC</Text>
        </View>

        <View style={styles.profile}>
          <View style={styles.profileCopy}>
            <Text style={styles.name}>Martha Craig</Text>
            <Text style={styles.phone}>+1 202 555 0181</Text>
          </View>
          <View style={styles.actionGroup}>
            <InfoAction icon="chatbubble" />
            <InfoAction icon="videocam" />
            <InfoAction icon="call" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.bio}>Design adds value faster, than it adds cost</Text>
          <Text style={styles.bioDate}>Dec 18, 2018</Text>
        </View>

        <View style={styles.sectionGap} />

        {rows.map((row, index) => (
          <View key={row.label}>
            <View style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: row.color }]}>
                <Ionicons color="white" name={row.icon} size={23} />
              </View>
              <Text style={styles.rowLabel}>{row.label}</Text>
              {row.value ? <Text style={styles.mediaCount}>{row.value}</Text> : null}
              <Ionicons color="#5d6375" name="chevron-forward" size={22} />
            </View>
            {index < rows.length - 1 && <View style={styles.rowDivider} />}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoAction({ icon }: { icon: 'chatbubble' | 'videocam' | 'call' }) {
  return (
    <Pressable style={styles.actionButton}>
      <Ionicons color={CHAT_ACCENT} name={icon} size={24} />
    </Pressable>
  );
}
