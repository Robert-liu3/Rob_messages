import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

import { AppTheme } from '@/constants/theme';

export const CHAT_ACCENT = AppTheme.accent;

export type Conversation = {
  id: string;
  name: string;
  date: string;
  preview: string;
  avatar: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
  iconColor?: string;
  unreadCount?: number;
};

export const conversations: Conversation[] = [
  {
    id: 'martha',
    name: 'Martha Craig',
    date: '10/28/19',
    preview: 'Photo',
    avatar: 'MC',
    icon: 'camera',
    iconColor: '#9ca3af',
  },
  {
    id: 'andrew',
    name: 'Andrew Parker',
    date: '11/16/19',
    preview: 'What kind of strategy is better?',
    avatar: 'AP',
    icon: 'checkmark-done',
    iconColor: '#3b82f6',
  },
  {
    id: 'karen',
    name: 'Karen Castillo',
    date: '11/15/19',
    preview: '0:14',
    avatar: 'KC',
    icon: 'mic',
    iconColor: '#22c55e',
    unreadCount: 2,
  },
  {
    id: 'maximillian',
    name: 'Maximillian Jacobson',
    date: '10/30/19',
    preview: 'Bro, I have a good idea!',
    avatar: 'MJ',
    icon: 'checkmark-done',
    iconColor: '#3b82f6',
  },
  {
    id: 'tabitha',
    name: 'Tabitha Potter',
    date: '8/25/19',
    preview: 'Actually I wanted to check with you about your online business plan...',
    avatar: 'TP',
  },
  {
    id: 'maisy',
    name: 'Maisy Humphrey',
    date: '8/20/19',
    preview: 'Welcome, to make design process faster, look at Pixsellz',
    avatar: 'MH',
    icon: 'checkmark-done',
    iconColor: '#3b82f6',
  },
  {
    id: 'kieron',
    name: 'Kieron Dotson',
    date: '7/29/19',
    preview: 'Ok, have a good trip!',
    avatar: 'KD',
    icon: 'checkmark-done',
    iconColor: '#3b82f6',
  },
];

export type ChatMessage =
  | {
      id: string;
      text: string;
      time: string;
      mine?: boolean;
      type?: 'text';
    }
  | {
      id: string;
      fileName: string;
      fileSize: string;
      time: string;
      mine: true;
      type: 'file';
    };

export const chatMessages: ChatMessage[] = [
  { id: 'm1', text: 'Good bye!', time: '17:47', mine: true },
  { id: 'm2', text: 'Good morning!', time: '10:10', mine: true },
  { id: 'm3', text: 'Japan looks amazing!', time: '10:10', mine: true },
  { id: 'm4', fileName: 'IMG_0475', fileSize: '2.4 MB - png', time: '10:15', mine: true, type: 'file' },
  { id: 'm5', fileName: 'IMG_0481', fileSize: '2.8 MB - png', time: '10:15', mine: true, type: 'file' },
  { id: 'm6', text: 'Do you know what time is it?', time: '11:40' },
  { id: 'm7', text: "It's morning in Tokyo", time: '11:43', mine: true },
  { id: 'm8', text: 'What is the most popular meal in Japan?', time: '11:45' },
  { id: 'm9', text: 'Do you like it?', time: '11:45' },
  { id: 'm10', text: 'I think top two are:', time: '11:50', mine: true },
  { id: 'm11', fileName: 'IMG_0483', fileSize: '2.8 MB - png', time: '11:51', mine: true, type: 'file' },
  { id: 'm12', fileName: 'IMG_0484', fileSize: '2.6 MB - png', time: '11:51', mine: true, type: 'file' },
];
