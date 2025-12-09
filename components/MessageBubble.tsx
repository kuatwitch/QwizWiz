import React from 'react';
import { Message, Role } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isWiz = message.role === Role.MODEL;

  return (
    <div className={`flex gap-3 items-start ${isWiz ? '' : 'justify-end'}`}>
      {/* Avatar for Wiz (Left) */}
      {isWiz && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm bg-[radial-gradient(circle_at_top,#4f46e5,#7c3aed)] shadow-wiz text-white">
          🪄
        </div>
      )}

      {/* Bubble */}
      <div
        className={`
          max-w-[85%] sm:max-w-[70%] px-4 py-3 rounded-[18px] text-[0.95rem] leading-relaxed relative border
          ${isWiz 
            ? 'bg-bubbleWiz border-slate-400/35 rounded-tl-md text-gray-100' 
            : 'bg-bubbleUser border-sky-500/40 rounded-tr-md text-gray-100'}
          ${message.isError ? 'border-red-500/50 bg-red-900/10' : ''}
        `}
      >
        <span className="block text-[0.65rem] uppercase tracking-widest mb-1.5 text-gray-400 font-semibold">
          {isWiz ? 'QwizWiz' : 'You'}
        </span>
        <p className="whitespace-pre-wrap break-words">{message.text}</p>
      </div>

      {/* Avatar for User (Right) */}
      {!isWiz && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm bg-[radial-gradient(circle_at_top,#0f172a,#020617)] border border-slate-400/60 text-gray-200">
          👤
        </div>
      )}
    </div>
  );
};

export default MessageBubble;