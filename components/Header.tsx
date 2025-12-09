import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex-shrink-0 border-b border-slate-400/20 bg-gradient-to-r from-slate-900/95 to-blue-800/70 backdrop-blur-md px-5 py-3 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-2.5">
        <span className="text-3xl drop-shadow-[0_0_8px_rgba(248,250,252,0.7)]">🪄</span>
        <div>
          <div className="font-extrabold tracking-widest uppercase text-base text-gray-100">
            QwizWiz
          </div>
          <div className="text-xs text-gray-400 hidden sm:block">
            Futuristic study chat — just ask.
          </div>
        </div>
      </div>
      <div className="text-xs text-gray-400 hidden sm:block">
        Be a wiz at every quiz.
      </div>
    </header>
  );
};

export default Header;