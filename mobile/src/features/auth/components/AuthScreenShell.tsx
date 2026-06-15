import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, YStack } from 'tamagui';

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
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 24,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <YStack gap="$6">
          <YStack gap="$2">
            <Text color="$color" fontSize="$10" fontWeight="800" letterSpacing={0} lineHeight="$10">
              {title}
            </Text>
            <Text color="$gray10" fontSize="$5" lineHeight="$5">
              {subtitle}
            </Text>
          </YStack>

          {errorMessages.length > 0 && (
            <YStack
              bg="$red3"
              borderColor="$red6"
              borderWidth={1}
              gap="$1.5"
              style={{ borderRadius: 14, padding: 14 }}>
              {errorMessages.map((message) => (
                <Text key={message} color="$red11" fontSize="$3" lineHeight="$4">
                  {message}
                </Text>
              ))}
            </YStack>
          )}

          {children}
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
