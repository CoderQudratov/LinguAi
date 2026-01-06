
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Lesson {
  id: string;
  userId: string;
  title: string;
  originalText: string;
  correctedText?: string;
  feedback?: string;
  overallComment?: string;
  createdAt: number;
  updatedAt: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  LESSON_EDITOR = 'LESSON_EDITOR',
  AUTH = 'AUTH'
}
