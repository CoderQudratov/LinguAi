
import React, { useState, useEffect } from 'react';
import { Lesson, User } from './types';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'editor'>('dashboard');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  // Persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('linguist_user');
    const savedLessons = localStorage.getItem('linguist_lessons');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedLessons) setLessons(JSON.parse(savedLessons));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('linguist_user', JSON.stringify(user));
    else localStorage.removeItem('linguist_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('linguist_lessons', JSON.stringify(lessons));
  }, [lessons]);

  const handleLogin = (u: User) => {
    setUser(u);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleNewLesson = () => {
    const newLesson: Lesson = {
      id: Date.now().toString(),
      title: 'Untitled Lesson',
      content: '',
      results: [],
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'DRAFT'
    };
    setActiveLesson(newLesson);
    setCurrentView('editor');
  };

  const handleSelectLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setCurrentView('editor');
  };

  const handleSaveLesson = (updatedLesson: Lesson) => {
    setLessons(prev => {
      const exists = prev.find(l => l.id === updatedLesson.id);
      if (exists) {
        return prev.map(l => l.id === updatedLesson.id ? updatedLesson : l);
      }
      return [updatedLesson, ...prev];
    });
    setActiveLesson(updatedLesson);
  };

  const handleDeleteLesson = (id: string) => {
    if (confirm("Ushbu darsni o'chirmoqchimisiz?")) {
      setLessons(prev => prev.filter(l => l.id !== id));
    }
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  if (currentView === 'editor' && activeLesson) {
    return (
      <Editor
        lesson={activeLesson}
        onBack={() => setCurrentView('dashboard')}
        onSave={handleSaveLesson}
      />
    );
  }

  return (
    <Dashboard
      user={user}
      lessons={lessons}
      onNewLesson={handleNewLesson}
      onSelectLesson={handleSelectLesson}
      onLogout={handleLogout}
      onDeleteLesson={handleDeleteLesson}
    />
  );
};

export default App;
