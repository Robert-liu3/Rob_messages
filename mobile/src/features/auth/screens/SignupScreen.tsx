import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Input, Spinner, Text, XStack, YStack } from 'tamagui';

import { ApiError } from '@/src/api/client';
import { signupUser } from '../api/authApi';
import { AuthScreenShell } from '../components/AuthScreenShell';

export function SignupScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
      await signupUser({
        username: username.trim(),
        email: email.trim(),
        password,
      });
      router.replace('/login');
    } catch (error) {
      console.log('Signup failed:', error);
      setErrors(
        error instanceof ApiError
          ? error.messages
          : [error instanceof Error ? error.message : 'Unable to create your account.']
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function validateForm() {
    const nextErrors: string[] = [];

    if (!username.trim()) nextErrors.push('Username is required.');
    if (username.trim().length > 0 && username.trim().length < 6) {
      nextErrors.push('Username must be at least 6 characters.');
    }
    if (!email.trim()) nextErrors.push('Email is required.');
    if (password.length < 6) nextErrors.push('Password must be at least 6 characters.');
    if (password !== confirmPassword) nextErrors.push('Passwords do not match.');

    return nextErrors;
  }

  return (
    <AuthScreenShell
      title="Create account"
      subtitle="Sign up to start messaging."
      errorMessages={errors}>
      <YStack gap="$3.5">
        <Input
          autoCapitalize="words"
          autoComplete="username"
          fontSize="$5"
          onChangeText={setUsername}
          placeholder="Username"
          placeholderTextColor="$gray9"
          size="$5"
          style={{ borderRadius: 14, height: 54 }}
          value={username}
        />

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

        <Input
          autoCapitalize="none"
          fontSize="$5"
          onChangeText={setConfirmPassword}
          placeholder="Confirm password"
          placeholderTextColor="$gray9"
          secureTextEntry
          size="$5"
          style={{ borderRadius: 14, height: 54 }}
          value={confirmPassword}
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
                Creating account
              </Text>
            </XStack>
          ) : (
            'Sign up'
          )}
        </Button>

        <Button
          chromeless
          color="$blue10"
          fontSize="$4"
          fontWeight="700"
          onPress={() => router.push('/login')}
          pressStyle={{ opacity: 0.65 }}>
          Already have an account? Log in
        </Button>
      </YStack>
    </AuthScreenShell>
  );
}
