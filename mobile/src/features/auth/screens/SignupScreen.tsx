import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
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
          placeholderTextColor="#94a3b8"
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
          placeholderTextColor="#94a3b8"
          style={styles.input}
          value={email}
        />

        <Input
          autoCapitalize="none"
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor="#94a3b8"
          secureTextEntry
          style={styles.input}
          value={password}
        />

        <Input
          autoCapitalize="none"
          onChangeText={setConfirmPassword}
          placeholder="Confirm password"
          placeholderTextColor="#94a3b8"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
        />

        <Button
          disabled={isSubmitting}
          onPress={handleSubmit}
          pressStyle={{ backgroundColor: '#1d4ed8', scale: 0.99 }}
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

const styles = StyleSheet.create({
  buttonContent: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.72,
  },
  form: {
    gap: 14,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderColor: '#dbe3ef',
    borderRadius: 16,
    borderWidth: 1,
    color: '#0f172a',
    fontSize: 16,
    height: 56,
    paddingHorizontal: 16,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#2563eb',
    borderRadius: 16,
    height: 56,
    justifyContent: 'center',
    marginTop: 4,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: '800',
  },
});
