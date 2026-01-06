
import { User, Lesson } from '../types';

const USERS_KEY = 'linguist_ai_users';
const LESSONS_KEY = 'linguist_ai_lessons';
const CURRENT_USER_KEY = 'linguist_ai_current_user';

export const storageService = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser: (user: User) => {
    const users = storageService.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  },

  getLessons: (userId: string): Lesson[] => {
    const data = localStorage.getItem(LESSONS_KEY);
    if (!data) return [];
    const allLessons: Lesson[] = JSON.parse(data);
    return allLessons.filter(l => l.userId === userId).sort((a, b) => b.createdAt - a.createdAt);
  },

  saveLesson: (lesson: Lesson) => {
    const data = localStorage.getItem(LESSONS_KEY);
    let allLessons: Lesson[] = data ? JSON.parse(data) : [];
    const index = allLessons.findIndex(l => l.id === lesson.id);
    if (index > -1) {
      allLessons[index] = lesson;
    } else {
      allLessons.push(lesson);
    }
    localStorage.setItem(LESSONS_KEY, JSON.stringify(allLessons));
  },

  deleteLesson: (lessonId: string) => {
    const data = localStorage.getItem(LESSONS_KEY);
    if (!data) return;
    let allLessons: Lesson[] = JSON.parse(data);
    allLessons = allLessons.filter(l => l.id !== lessonId);
    localStorage.setItem(LESSONS_KEY, JSON.stringify(allLessons));
  }
};
