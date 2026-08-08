import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { Text, XStack, YStack } from 'tamagui';

type AuthScreenShellProps = PropsWithChildren<{
  title: string;
  subtitle: string;
  errorMessages?: string[];
}>;

export function AuthScreenShell({
  title,
  subtitle,
  errorMessages = [],
  children,
}: AuthScreenShellProps) {
  const { width } = useWindowDimensions();
  const isWide = width >= 720;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.screen}>
      <YStack style={styles.heroBackground} />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: isWide ? 40 : 20, paddingVertical: isWide ? 48 : 28 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <XStack
          style={[
            styles.layout,
            {
              flexDirection: isWide ? 'row' : 'column',
              gap: isWide ? 32 : 24,
            },
          ]}>
          <YStack style={styles.copyColumn}>
            <Text style={styles.brand}>Rob Messages</Text>
            <Text style={[styles.title, { fontSize: isWide ? 42 : 34, lineHeight: isWide ? 48 : 40 }]}>
              {title}
            </Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </YStack>

          <YStack style={styles.formCard}>
            {errorMessages.length > 0 && (
              <YStack style={styles.errorBox}>
                {errorMessages.map((message) => (
                  <Text key={message} style={styles.errorText}>
                    {message}
                  </Text>
                ))}
              </YStack>
            )}

            {children}
          </YStack>
        </XStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  brand: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderColor: 'rgba(255,255,255,0.22)',
    borderRadius: 999,
    borderWidth: 1,
    color: 'white',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  copyColumn: {
    flex: 1,
    gap: 12,
    maxWidth: 420,
    width: '100%',
  },
  errorBox: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
    padding: 14,
  },
  errorText: {
    color: '#991b1b',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  formCard: {
    backgroundColor: 'white',
    borderColor: '#e2e8f0',
    borderRadius: 24,
    borderWidth: 1,
    elevation: 8,
    gap: 16,
    maxWidth: 430,
    padding: 20,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.14,
    shadowRadius: 32,
    width: '100%',
  },
  heroBackground: {
    backgroundColor: '#1d4ed8',
    height: 320,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  layout: {
    alignItems: 'center',
    alignSelf: 'center',
    maxWidth: 940,
    width: '100%',
  },
  screen: {
    backgroundColor: '#f8fafc',
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 17,
    lineHeight: 24,
  },
  title: {
    color: 'white',
    fontWeight: '900',
    letterSpacing: 0,
  },
});
