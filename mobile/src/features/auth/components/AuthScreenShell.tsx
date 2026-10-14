import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, useWindowDimensions } from 'react-native';
import { Text, XStack, YStack } from 'tamagui';

import { styles } from './AuthScreenShell.styles';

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
