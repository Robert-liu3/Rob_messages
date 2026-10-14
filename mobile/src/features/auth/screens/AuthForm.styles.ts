import { StyleSheet } from 'react-native';

import { AppTheme } from '@/constants/theme';

export const styles = StyleSheet.create({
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
    backgroundColor: AppTheme.surfaceRaised,
    borderColor: '#2a2d49',
    borderRadius: 16,
    borderWidth: 1,
    color: AppTheme.text,
    fontSize: 16,
    height: 56,
    paddingHorizontal: 16,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: AppTheme.accent,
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
    color: AppTheme.accent,
    fontSize: 15,
    fontWeight: '800',
  },
});
