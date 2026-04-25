/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ThemeType {
  DARK = 'dark',
  LIGHT = 'light',
  MODERN = 'modern',
}

export interface WebsiteCode {
  html: string;
  css: string;
  js: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  code?: WebsiteCode;
  timestamp: number;
}

export interface AppState {
  messages: ChatMessage[];
  currentCode: WebsiteCode | null;
  activeTab: 'preview' | 'html' | 'css' | 'js';
  isGenerating: boolean;
  theme: ThemeType;
}
