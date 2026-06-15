import { StyleSheet, Text, View } from 'react-native';

export function ChatsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>Messages</Text>
      <Text style={styles.title}>Your chats will appear here.</Text>
      <Text style={styles.body}>
        Login and signup are connected. The next step is building conversations, message storage,
        and realtime delivery.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  eyebrow: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  title: {
    color: '#0f172a',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0,
    marginBottom: 10,
  },
  body: {
    color: '#64748b',
    fontSize: 16,
    lineHeight: 24,
  },
});
