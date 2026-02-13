import React, { useState, useRef, KeyboardEvent } from 'react';
import { Plus } from 'lucide-react';
import { QuadrantId } from '../types';
import { useStore } from '../store';
import { translations } from '../utils/translations';

interface TaskInputProps {
  onAdd: (content: string) => void;
  quadrant: QuadrantId;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onAdd }) => {
  const [content, setContent] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { language } = useStore();
  const t = translations[language];

  const handleSubmit = () => {
    if (!content.trim()) return;
    onAdd(content.trim());
    setContent('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'Escape') {
      setContent('');
      textareaRef.current?.blur();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  return (
    <div className="relative mt-2">
      <textarea
        ref={textareaRef}
        value={content}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={t.actions.add}
        rows={1}
        className="w-full bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-xl px-4 py-3 pr-10 text-[15px] placeholder-gray-500 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none overflow-hidden transition-all duration-200"
        style={{ minHeight: '44px' }}
      />
      <button
        onClick={handleSubmit}
        disabled={!content.trim()}
        className="absolute right-2 bottom-2.5 p-1.5 rounded-full text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
      >
        <Plus size={18} />
      </button>
    </div>
  );
};