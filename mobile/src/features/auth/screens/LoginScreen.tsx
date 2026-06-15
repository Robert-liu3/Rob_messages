import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Input, Spinner, Text, XStack, YStack } from 'tamagui';

import { ApiError } from '@/src/api/client';
import { loginUser } from '../api/authApi';
import { AuthScreenShell } from '../components/AuthScreenShell';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    const validationErrors = validateForm();

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    setIsSubmitting(true);

    try {
      await loginUser({ email: email.trim(), password });
      router.replace('/chats');
    } catch (error) {
      setErrors(error instanceof ApiError ? error.messages : ['Unable to log in.']);
    } finally {
      setIsSubmitting(false);
    }
  }

  function validateForm() {
    const nextErrors: string[] = [];

    if (!email.trim()) nextErrors.push('Email is required.');
    if (!password) nextErrors.push('Password is required.');

    return nextErrors;
  }

  return (
    <AuthScreenShell
      title="Welcome back"
      subtitle="Log in to continue your conversations."
      errorMessages={errors}>
      <YStack gap="$3.5">
        <Input
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          fontSize="$5"
          inputMode="email"
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor="$gray9"
          size="$5"
          style={{ borderRadius: 14, height: 54 }}
          value={email}
        />

        <Input
          autoCapitalize="none"
          fontSize="$5"
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor="$gray9"
          secureTextEntry
          size="$5"
          style={{ borderRadius: 14, height: 54 }}
          value={password}
        />

        <Button
          bg="$blue10"
          color="white"
          disabled={isSubmitting}
          fontSize="$5"
          fontWeight="700"
          onPress={handleSubmit}
          pressStyle={{ bg: '$blue9', scale: 0.99 }}
          style={{ borderRadius: 14, height: 54, marginTop: 4 }}>
          {isSubmitting ? (
            <XStack gap="$2" style={{ alignItems: 'center' }}>
              <Spinner color="white" />
              <Text color="white" fontWeight="700">
                Logging in
              </Text>
            </XStack>
          ) : (
            'Log in'
          )}
        </Button>

        <Button
          chromeless
          color="$blue10"
          fontSize="$4"
          fontWeight="700"
          onPress={() => router.push('/signup')}
          pressStyle={{ opacity: 0.65 }}>
          Need an account? Sign up
        </Button>
      </YStack>
    </AuthScreenShell>
  );
}
