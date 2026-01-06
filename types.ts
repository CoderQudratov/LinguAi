
export interface Lesson {
  id: string;
  title: string;
  content: string;
  results: string[];
  date: string;
  status: 'CHECKED' | 'DRAFT';
}

export interface User {
  name: string;
  email: string;
}
