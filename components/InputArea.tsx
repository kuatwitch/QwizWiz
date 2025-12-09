import React, { useState, useRef, useEffect } from 'react';

interface InputAreaProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSend, isLoading }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    adjustHeight();
  }, [text]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!text.trim() || isLoading) return;

    onSend(text.trim());
    setText('');
    
    // Reset height manually after clear
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="border-t border-white/10 p-3 pb-4 bg-slate-900/30 backdrop-blur-md transition-colors duration-300">
      <form 
        onSubmit={handleSubmit}
        className="max-w-[960px] mx-auto w-full flex items-end gap-2 p-1.5 pl-4 bg-slate-950/40 backdrop-blur-md rounded-3xl border border-white/10 shadow-lg focus-within:border-accentPurple/60 focus-within:bg-slate-900/60 focus-within:shadow-glow transition-all duration-300"
      >
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder={isLoading ? "QwizWiz is thinking..." : "What do you need help with?"}
          disabled={isLoading}
          className="flex-1 bg-transparent border-none resize-none py-2 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-0 max-h-[120px] leading-6 drop-shadow-sm"
        />
        <button
          type="submit"
          disabled={!text.trim() || isLoading}
          className="w-[38px] h-[38px] mb-[2px] rounded-full flex items-center justify-center shrink-0 border-none cursor-pointer bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] from-sky-400 to-accentPurple text-slate-900 shadow-btn hover:-translate-y-px hover:scale-105 active:scale-95 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-transform duration-100 ease-out"
          title="Send"
        >
          <span className="text-lg pb-0.5 pl-0.5">➤</span>
        </button>
      </form>
    </div>
  );
};

export default InputArea;