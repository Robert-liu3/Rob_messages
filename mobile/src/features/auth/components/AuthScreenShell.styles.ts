import { StyleSheet } from 'react-native';

import { AppTheme } from '@/constants/theme';

export const styles = StyleSheet.create({
  brand: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(57,57,243,0.18)',
    borderColor: 'rgba(57,57,243,0.36)',
    borderRadius: 999,
    borderWidth: 1,
    color: AppTheme.text,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  copyColumn: {
    flex: 1,
    gap: 12,
    maxWidth: 420,
    width: '100%',
  },
  errorBox: {
    backgroundColor: '#2a1218',
    borderColor: '#7f1d1d',
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
    padding: 14,
  },
  errorText: {
    color: '#fecaca',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  formCard: {
    backgroundColor: AppTheme.surface,
    borderColor: AppTheme.border,
    borderRadius: 24,
    borderWidth: 1,
    elevation: 8,
    gap: 16,
    maxWidth: 430,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.22,
    shadowRadius: 32,
    width: '100%',
  },
  heroBackground: {
    backgroundColor: AppTheme.accent,
    height: 320,
    left: 0,
    opacity: 0.88,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  layout: {
    alignItems: 'center',
    alignSelf: 'center',
    maxWidth: 940,
    width: '100%',
  },
  screen: {
    backgroundColor: AppTheme.background,
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 17,
    lineHeight: 24,
  },
  title: {
    color: 'white',
    fontWeight: '900',
    letterSpacing: 0,
  },
});
