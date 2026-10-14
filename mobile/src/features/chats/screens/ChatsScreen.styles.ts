import { StyleSheet } from 'react-native';

import { CHAT_ACCENT } from '../data/mockChats';

export const styles = StyleSheet.create({
  actionLink: {
    color: CHAT_ACCENT,
    fontSize: 17,
    fontWeight: '700',
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#252841',
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 28,
    borderWidth: 1,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  avatarText: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '800',
  },
  bottomBar: {
    alignItems: 'center',
    backgroundColor: '#0c0d18',
    borderColor: '#202236',
    borderTopWidth: 1,
    flexDirection: 'row',
    height: 76,
    justifyContent: 'space-around',
    paddingBottom: 10,
  },
  bottomItem: {
    alignItems: 'center',
    gap: 4,
    minWidth: 58,
  },
  bottomLabel: {
    color: '#7f8497',
    fontSize: 12,
    fontWeight: '700',
  },
  bottomLabelActive: {
    color: CHAT_ACCENT,
  },
  content: {
    flex: 1,
  },
  composeButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(57,57,243,0.14)',
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  date: {
    color: '#8b90a3',
    fontSize: 14,
    fontWeight: '700',
  },
  divider: {
    backgroundColor: '#202236',
    height: 1,
    marginLeft: 74,
  },
  header: {
    backgroundColor: '#0c0d18',
    borderBottomColor: '#202236',
    borderBottomWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  headerActions: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  list: {
    backgroundColor: '#0a0b14',
  },
  listContent: {
    paddingBottom: 12,
  },
  preview: {
    color: '#8d92a4',
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
  },
  previewRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
    marginTop: 4,
  },
  row: {
    alignItems: 'center',
    backgroundColor: '#0a0b14',
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  rowBody: {
    flex: 1,
    minWidth: 0,
  },
  rowHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  screen: {
    backgroundColor: '#0a0b14',
    flex: 1,
  },
  search: {
    alignItems: 'center',
    backgroundColor: '#161827',
    borderColor: '#242744',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchText: {
    color: '#7f8497',
    fontSize: 15,
    fontWeight: '600',
  },
  title: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
  },
  unreadBadge: {
    alignItems: 'center',
    backgroundColor: CHAT_ACCENT,
    borderRadius: 10,
    height: 20,
    justifyContent: 'center',
    minWidth: 20,
    paddingHorizontal: 6,
  },
  unreadText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '900',
  },
  userName: {
    color: '#f8fafc',
    flex: 1,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
  },
});
