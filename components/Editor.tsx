
import React, { useState, useEffect } from 'react';
import { Lesson } from '../types';
import ResultLine from './ResultLine';
import { checkText } from '../services/geminiService';

interface EditorProps {
  lesson: Lesson;
  onBack: () => void;
  onSave: (lesson: Lesson) => void;
}

const Editor: React.FC<EditorProps> = ({ lesson, onBack, onSave }) => {
  const [title, setTitle] = useState(lesson.title);
  const [content, setContent] = useState(lesson.content);
  const [results, setResults] = useState<string[]>(lesson.results);
  const [isLoading, setIsLoading] = useState(false);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  const handleCheck = async () => {
    if (!content.trim()) return;
    setIsLoading(true);
    try {
      const checkedLines = await checkText(content);
      setResults(checkedLines);
    } catch (err) {
      alert("Xatolik yuz berdi. Iltimos qaytadan urunib ko'ring.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    onSave({
      ...lesson,
      title: title || 'Untitled Lesson',
      content,
      results,
      status: results.length > 0 ? 'CHECKED' : 'DRAFT'
    });
  };

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden font-inter">
      {/* Navbar */}
      <header className="h-20 border-b border-slate-100 flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-8">
          <button onClick={onBack} className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-xl font-semibold text-slate-800 border-none bg-transparent placeholder:text-slate-200 w-80 focus:outline-none"
            placeholder="Untitled Lesson"
          />
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            className="px-8 py-3 text-sm font-bold text-slate-600 bg-white border border-slate-100 rounded-xl hover:bg-slate-50 transition-all active:scale-95"
          >
            Saqlash
          </button>
          <button
            onClick={handleCheck}
            disabled={isLoading || !content.trim()}
            className={`px-8 py-3 text-sm font-bold text-white rounded-xl transition-all active:scale-95 shadow-lg shadow-violet-100 ${
              isLoading || !content.trim() ? 'bg-slate-200' : 'bg-[#a78bfa] hover:bg-[#8b5cf6]'
            }`}
          >
            {isLoading ? 'TEKSHIRILMOQDA...' : 'CHECK WRITING'}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Input Column */}
        <section className="flex-1 border-r border-slate-50 flex flex-col">
          <div className="h-12 border-b border-slate-50 flex items-center justify-between px-10 bg-white">
            <span className="text-[11px] font-bold text-slate-300 tracking-[0.1em] uppercase">INPUT TEXT</span>
            <span className="text-[11px] font-bold text-slate-300 tracking-[0.1em] uppercase">{wordCount} WORDS</span>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1 p-10 text-2xl leading-[1.6] text-slate-800 placeholder:text-slate-200 resize-none font-light focus:outline-none"
            placeholder="Matnni bu yerga kiriting..."
          />
        </section>

        {/* Result Column */}
        <section className="flex-1 flex flex-col bg-white">
          <div className="h-12 border-b border-slate-50 flex items-center px-10 bg-white">
            <span className="text-[11px] font-bold text-slate-300 tracking-[0.1em] uppercase">RESULT CONSOLE</span>
          </div>
          <div className="flex-1 overflow-y-auto">
            {results.length > 0 ? (
              <div className="divide-y divide-slate-50">
                {results.map((line, idx) => (
                  <ResultLine key={idx} line={line} />
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center text-slate-200">
                {isLoading ? (
                  <div className="animate-pulse flex flex-col items-center gap-4">
                    <div className="h-4 w-72 bg-slate-50 rounded-full"></div>
                    <div className="h-4 w-48 bg-slate-50 rounded-full"></div>
                  </div>
                ) : (
                  <p className="italic font-mono text-sm tracking-tight opacity-40">Natijalar bu yerda ko'rsatiladi</p>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Editor;
