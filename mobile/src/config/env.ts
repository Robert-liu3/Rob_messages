import { Platform } from 'react-native';

const configuredApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

console.log('EXPO_PUBLIC_API_BASE_URL:', process.env.EXPO_PUBLIC_API_BASE_URL);

export const API_BASE_URL =
  configuredApiBaseUrl ||
  Platform.select({
    android: 'https://10.0.2.2:4001',
    default: 'https://localhost:4001',
  });

console.log('API_BASE_URL:', API_BASE_URL);
