
import React from 'react';
import { Lesson, User } from '../types';

interface DashboardProps {
  user: User;
  lessons: Lesson[];
  onNewLesson: () => void;
  onSelectLesson: (lesson: Lesson) => void;
  onLogout: () => void;
  onDeleteLesson: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, lessons, onNewLesson, onSelectLesson, onLogout, onDeleteLesson }) => {
  return (
    <div className="max-w-6xl mx-auto p-6 md:p-12 space-y-12 bg-[#fcfdfe] min-h-screen">
      <header className="flex flex-wrap justify-between items-start gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold text-[#1e293b] tracking-tight">Xush kelibsiz, {user.name}</h1>
          <p className="text-slate-400 font-medium text-lg">Ingliz tili matnlaringizni tekshiring</p>
        </div>
        <div className="flex items-center gap-8">
          <button onClick={onLogout} className="text-slate-400 font-medium hover:text-red-500 transition-colors">Chiqish</button>
          <button
            onClick={onNewLesson}
            className="flex items-center gap-2 px-6 py-4 bg-[#7c3aed] text-white font-bold rounded-2xl hover:bg-[#6d28d9] transition-all active:scale-[0.98] shadow-lg shadow-violet-100"
          >
            <span className="text-2xl leading-none font-light">+</span>
            <span className="ml-1">Yangi Dars</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            onClick={() => onSelectLesson(lesson)}
            className="group relative bg-white border border-slate-100 rounded-[1.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:border-violet-100 transition-all cursor-pointer flex flex-col justify-between h-[280px]"
          >
            <button
              onClick={(e) => { e.stopPropagation(); onDeleteLesson(lesson.id); }}
              className="absolute top-6 right-6 p-2 text-slate-200 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-800">{lesson.title || 'Untitled Lesson'}</h3>
              <p className="text-slate-400 text-sm italic line-clamp-4 leading-relaxed font-light">
                "{lesson.content || "Matn hali kiritilmagan..."}"
              </p>
            </div>
            <div className="flex justify-between items-center pt-6">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">{lesson.date}</span>
              <span className={`px-4 py-1.5 text-[10px] font-bold rounded-lg tracking-wider ${lesson.status === 'CHECKED' ? 'bg-[#7c3aed] text-white' : 'bg-slate-50 text-slate-300'}`}>
                {lesson.status}
              </span>
            </div>
          </div>
        ))}
        {lessons.length === 0 && (
          <div className="col-span-full py-32 flex flex-col items-center justify-center text-slate-200 space-y-4">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <p className="font-medium text-slate-300">Hozircha darslar mavjud emas.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
