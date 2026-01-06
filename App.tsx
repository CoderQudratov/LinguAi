
import React, { useState, useEffect } from 'react';
import { User, Lesson, View } from './types';
import { storageService } from './services/storageService';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { LessonEditor } from './components/LessonEditor';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>(View.AUTH);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    const currentUser = storageService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setCurrentView(View.DASHBOARD);
      setLessons(storageService.getLessons(currentUser.id));
    }
  }, []);

  const handleAuth = (loggedInUser: User) => {
    storageService.setCurrentUser(loggedInUser);
    setUser(loggedInUser);
    setLessons(storageService.getLessons(loggedInUser.id));
    setCurrentView(View.DASHBOARD);
  };

  const handleLogout = () => {
    storageService.setCurrentUser(null);
    setUser(null);
    setLessons([]);
    setCurrentView(View.AUTH);
  };

  const handleNewLesson = () => {
    if (!user) return;
    const newLesson: Lesson = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      title: 'Untitled Lesson',
      originalText: '',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    setActiveLesson(newLesson);
    setCurrentView(View.LESSON_EDITOR);
  };

  const handleSelectLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setCurrentView(View.LESSON_EDITOR);
  };

  const handleSaveLesson = (updatedLesson: Lesson) => {
    storageService.saveLesson(updatedLesson);
    setLessons(storageService.getLessons(user!.id));
    setActiveLesson(updatedLesson);
  };

  const handleDeleteLesson = (id: string) => {
    if (window.confirm('Are you sure you want to delete this lesson?')) {
      storageService.deleteLesson(id);
      setLessons(storageService.getLessons(user!.id));
    }
  };

  const navigateBack = () => {
    setCurrentView(View.DASHBOARD);
    setActiveLesson(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {currentView === View.AUTH && <Auth onAuth={handleAuth} />}
      
      {currentView === View.DASHBOARD && user && (
        <Dashboard 
          user={user} 
          lessons={lessons} 
          onNewLesson={handleNewLesson}
          onSelectLesson={handleSelectLesson}
          onLogout={handleLogout}
          onDeleteLesson={handleDeleteLesson}
        />
      )}

      {currentView === View.LESSON_EDITOR && activeLesson && (
        <LessonEditor 
          lesson={activeLesson}
          onSave={handleSaveLesson}
          onBack={navigateBack}
        />
      )}
    </div>
  );
};

export default App;
