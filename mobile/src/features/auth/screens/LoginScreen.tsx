import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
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

        <Button
          disabled={isSubmitting}
          onPress={handleSubmit}
          pressStyle={{ backgroundColor: '#1d4ed8', scale: 0.99 }}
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
