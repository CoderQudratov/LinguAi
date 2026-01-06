
import React from 'react';
import { User, Lesson } from '../types';
import { Button } from './Button';
import { storageService } from '../services/storageService';

interface DashboardProps {
  user: User;
  lessons: Lesson[];
  onNewLesson: () => void;
  onSelectLesson: (lesson: Lesson) => void;
  onLogout: () => void;
  onDeleteLesson: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  lessons, 
  onNewLesson, 
  onSelectLesson, 
  onLogout,
  onDeleteLesson
}) => {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Xush kelibsiz, {user.name}</h1>
          <p className="text-slate-500 mt-2 text-lg">Ingliz tili matnlaringizni tekshiring</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={onLogout}>Chiqish</Button>
          <Button onClick={onNewLesson} className="px-6 py-6 text-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Yangi Dars
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lessons.length === 0 ? (
          <div className="col-span-full py-24 text-center bg-white rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Hali darslar yo'q</h3>
            <p className="text-slate-500 mb-8 max-w-sm mx-auto">Birinchi matningizni tekshirish uchun "Yangi Dars" tugmasini bosing.</p>
            <Button onClick={onNewLesson} size="lg">Boshlash</Button>
          </div>
        ) : (
          lessons.map(lesson => (
            <div 
              key={lesson.id}
              className="group bg-white rounded-2xl border border-slate-200 p-8 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all cursor-pointer relative flex flex-col h-64"
              onClick={() => onSelectLesson(lesson)}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-900 truncate pr-8">{lesson.title}</h3>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteLesson(lesson.id);
                  }}
                  className="text-slate-300 hover:text-red-500 p-2 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <p className="text-slate-500 text-sm line-clamp-3 mb-auto font-serif italic">
                "{lesson.originalText || 'Bo\'sh matn...'}"
              </p>
              <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{formatDate(lesson.createdAt)}</span>
                {lesson.feedback ? (
                  <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded tracking-tighter uppercase">Checked</span>
                ) : (
                  <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded tracking-tighter uppercase">Draft</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
