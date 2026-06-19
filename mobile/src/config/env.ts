import Constants from 'expo-constants';
import { Platform } from 'react-native';

const configuredApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;
const expoDevelopmentHost = getExpoDevelopmentHost();
const fallbackHost = Platform.select({
  android: '10.0.2.2',
  default: 'localhost',
});

export const API_BASE_URL =
  configuredApiBaseUrl?.replace(/\/$/, '') ||
  `http://${expoDevelopmentHost ?? fallbackHost}:4000`;

function getExpoDevelopmentHost(): string | undefined {
  const hostUri = Constants.expoConfig?.hostUri;

  if (!hostUri) return undefined;

  try {
    const url = new URL(hostUri.includes('://') ? hostUri : `http://${hostUri}`);
    return url.hostname;
  } catch {
    return undefined;
  }
}
