import { Platform } from 'react-native';

const configuredApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

export const API_BASE_URL =
  configuredApiBaseUrl ||
  Platform.select({
    android: 'http://10.0.2.2:4000',
    default: 'http://localhost:4000',
  });
