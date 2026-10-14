import { StyleSheet } from 'react-native';

import { CHAT_ACCENT } from '../data/mockChats';

export const styles = StyleSheet.create({
  actionButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(57,57,243,0.16)',
    borderRadius: 26,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  actionGroup: {
    flexDirection: 'row',
    gap: 14,
  },
  backRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minWidth: 128,
  },
  bio: {
    color: '#f8fafc',
    fontSize: 19,
    lineHeight: 26,
  },
  bioDate: {
    color: '#8d92a4',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 8,
  },
  editText: {
    color: CHAT_ACCENT,
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'right',
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#0c0d18',
    borderBottomColor: '#202236',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    color: '#f8fafc',
    flex: 1,
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 0,
    textAlign: 'center',
  },
  hero: {
    alignItems: 'center',
    backgroundColor: '#181a2a',
    height: 330,
    justifyContent: 'center',
  },
  heroInitials: {
    color: '#f8fafc',
    fontSize: 72,
    fontWeight: '900',
    letterSpacing: 0,
  },
  linkText: {
    color: CHAT_ACCENT,
    fontSize: 18,
    fontWeight: '700',
  },
  mediaCount: {
    color: '#8d92a4',
    fontSize: 18,
    fontWeight: '800',
  },
  name: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
  },
  phone: {
    color: '#8d92a4',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
  },
  profile: {
    alignItems: 'center',
    backgroundColor: '#0c0d18',
    borderBottomColor: '#202236',
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 16,
    padding: 20,
  },
  profileCopy: {
    flex: 1,
  },
  row: {
    alignItems: 'center',
    backgroundColor: '#0c0d18',
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  rowDivider: {
    backgroundColor: '#202236',
    height: 1,
    marginLeft: 88,
  },
  rowIcon: {
    alignItems: 'center',
    borderRadius: 10,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  rowLabel: {
    color: '#f8fafc',
    flex: 1,
    fontSize: 19,
    fontWeight: '700',
  },
  screen: {
    backgroundColor: '#070812',
    flex: 1,
  },
  section: {
    backgroundColor: '#0c0d18',
    borderBottomColor: '#202236',
    borderBottomWidth: 1,
    padding: 20,
  },
  sectionGap: {
    backgroundColor: '#070812',
    height: 14,
  },
});
