import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Input, Spinner, Text, XStack, YStack } from 'tamagui';

import { ApiError } from '@/src/api/client';
import { signupUser } from '../api/authApi';
import { AuthScreenShell } from '../components/AuthScreenShell';
import { styles } from './AuthForm.styles';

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
      subtitle="Set up your profile and start messaging in a few seconds."
      errorMessages={errors}>
      <YStack style={styles.form}>
        <Input
          autoCapitalize="words"
          autoComplete="username"
          onChangeText={setUsername}
          placeholder="Username"
          placeholderTextColor="$color10"
          style={styles.input}
          value={username}
        />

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

        <Input
          autoCapitalize="none"
          onChangeText={setConfirmPassword}
          placeholder="Confirm password"
          placeholderTextColor="$color10"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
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
                Creating account
              </Text>
            </XStack>
          ) : (
            <Text style={styles.primaryButtonText}>Sign up</Text>
          )}
        </Button>

        <Button
          chromeless
          onPress={() => router.push('/login')}
          pressStyle={{ opacity: 0.65 }}
          style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Already have an account? Log in</Text>
        </Button>
      </YStack>
    </AuthScreenShell>
  );
}
