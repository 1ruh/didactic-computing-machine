export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system'
}

export enum MessageType {
  TEXT = 'text',
  CODE = 'code', // For Luau scripts
  IMAGE = 'image', // For Thumbnails
  ERROR = 'error'
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  type: MessageType;
  timestamp: number;
  metadata?: {
    codeLanguage?: string; // e.g., 'lua'
    imageUrl?: string;
  };
}

export interface Project {
  id: string;
  name: string;
  updatedAt: number;
  type: 'script' | 'thumbnail' | 'ui' | 'general';
  messages: ChatMessage[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}