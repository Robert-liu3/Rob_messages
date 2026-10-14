import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Input, Spinner, Text, XStack, YStack } from 'tamagui';

import { ApiError } from '@/src/api/client';
import { loginUser } from '../api/authApi';
import { AuthScreenShell } from '../components/AuthScreenShell';
import { styles } from './AuthForm.styles';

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
      subtitle="Log in to pick up your conversations right where you left them."
      errorMessages={errors}>
      <YStack style={styles.form}>
        <Input
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          inputMode="email"
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor="$color10"
          style={styles.input}
          value={email}
        />

        <Input
          autoCapitalize="none"
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor="$color10"
          secureTextEntry
          style={styles.input}
          value={password}
        />

        <Button
          disabled={isSubmitting}
          onPress={handleSubmit}
          pressStyle={{ background: '#2727c7', scale: 0.99 }}
          style={[styles.primaryButton, isSubmitting && styles.disabledButton]}>
          {isSubmitting ? (
            <XStack style={styles.buttonContent}>
              <Spinner color="white" />
              <Text style={styles.primaryButtonText}>
                Logging in
              </Text>
            </XStack>
          ) : (
            <Text style={styles.primaryButtonText}>Log in</Text>
          )}
        </Button>

        <Button
          chromeless
          onPress={() => router.push('/signup')}
          pressStyle={{ opacity: 0.65 }}
          style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Need an account? Sign up</Text>
        </Button>
      </YStack>
    </AuthScreenShell>
  );
}
