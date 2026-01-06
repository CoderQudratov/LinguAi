
import React from 'react';

interface ResultLineProps {
  line: string;
}

const ResultLine: React.FC<ResultLineProps> = ({ line }) => {
  const parseContent = (text: string) => {
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    const regex = /~~(.*?)~~|\((.*?)\)/g;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }

      if (match[1]) {
        // Strikethrough for errors
        parts.push(
          <span key={`strike-${match.index}`} className="text-red-500/80 line-through decoration-red-400/50 px-0.5 italic">
            {match[1]}
          </span>
        );
      } else if (match[2]) {
        // Parentheses for corrections
        parts.push(
          <span key={`correct-${match.index}`} className="text-emerald-600 font-bold bg-white/60 px-1 rounded mx-0.5">
            {match[2]}
          </span>
        );
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts;
  };

  // Parse format: "<index>. <sentence> | <STATUS>"
  const parts = line.split('|');
  const mainContent = parts[0]?.trim() || '';
  const status = parts[1]?.trim() || '✅';

  // Extract index prefix if present (e.g., "1. ")
  const indexMatch = mainContent.match(/^(\d+\.\s+)(.*)$/);
  const prefix = indexMatch ? indexMatch[1] : '';
  const sentence = indexMatch ? indexMatch[2] : mainContent;

  const isError = status === '❌';
  const bgColor = isError ? 'bg-red-50/80 hover:bg-red-100/60' : 'bg-emerald-50/50 hover:bg-emerald-100/40';
  const borderColor = isError ? 'border-red-100' : 'border-emerald-100';

  return (
    <div className={`py-6 px-10 border-b ${borderColor} transition-colors ${bgColor} group flex justify-between items-center gap-4`}>
      <div className="text-xl leading-[1.6] text-slate-800 whitespace-pre-wrap font-medium tracking-tight flex-1">
        {prefix && <span className="text-slate-400 font-mono text-sm mr-2">{prefix}</span>}
        {parseContent(sentence)}
      </div>
      <div className={`text-xl flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${
        isError ? 'bg-red-100/50' : 'bg-emerald-100/50'
      }`}>
        {status}
      </div>
    </div>
  );
};

export default ResultLine;
