
import React, { useState } from 'react';
import { Lesson } from '../types';
import { Button } from './Button';
import { aiService } from '../services/aiService';

interface LessonEditorProps {
  lesson: Lesson;
  onSave: (updatedLesson: Lesson) => void;
  onBack: () => void;
}

export const LessonEditor: React.FC<LessonEditorProps> = ({ lesson, onSave, onBack }) => {
  const [title, setTitle] = useState(lesson.title);
  const [text, setText] = useState(lesson.originalText);
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState<string[]>(lesson.feedback ? JSON.parse(lesson.feedback) : []);

  const handleCheck = async () => {
    if (!text.trim()) return;
    
    setIsChecking(true);
    try {
      const response = await aiService.checkText(text);
      const parsedLines = aiService.parseResponse(response);
      
      const updated: Lesson = {
        ...lesson,
        title,
        originalText: text,
        feedback: JSON.stringify(parsedLines), // Using feedback field to store the lines
        updatedAt: Date.now()
      };
      
      setResults(parsedLines);
      onSave(updated);
    } catch (error) {
      console.error('Check failed:', error);
      alert('Tizimda xatolik yuz berdi. Iltimos qaytadan urining.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col font-sans">
      {/* Top Header */}
      <header className="h-16 border-b border-slate-200 px-6 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7 7-7" />
            </svg>
          </button>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-lg font-semibold text-slate-800 border-none outline-none focus:ring-0 bg-transparent w-64"
            placeholder="Dars nomi..."
          />
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => onSave({...lesson, title, originalText: text})}>Saqlash</Button>
          <Button isLoading={isChecking} onClick={handleCheck} disabled={!text.trim()} className="min-w-[140px]">
            CHECK WRITING
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {/* Editor Side */}
        <div className="flex-1 flex flex-col border-r border-slate-100 p-6 overflow-hidden">
          <div className="mb-2 text-xs font-bold text-slate-400 uppercase tracking-widest flex justify-between">
            <span>INPUT TEXT</span>
            <span>{text.split(/\s+/).filter(Boolean).length} WORDS</span>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Matnni bu yerga kiriting..."
            className="flex-1 w-full text-xl leading-relaxed text-slate-700 font-serif border-none outline-none focus:ring-0 resize-none p-0 scrollbar-hide"
          />
        </div>

        {/* Results Side */}
        <div className="flex-1 bg-slate-50 flex flex-col overflow-hidden">
          <div className="p-6 pb-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            RESULT CONSOLE
          </div>
          <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-1 font-mono text-sm">
            {isChecking ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p>TEKSHIRILMOQDA...</p>
              </div>
            ) : results.length > 0 ? (
              results.map((line, idx) => {
                const isCorrect = line.includes('→ ✅');
                return (
                  <div key={idx} className={`p-2 rounded border ${isCorrect ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                    {line}
                  </div>
                );
              })
            ) : (
              <div className="h-full flex items-center justify-center text-slate-300 italic">
                Natijalar bu yerda ko'rsatiladi
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
