import React, { useState, useRef, useEffect } from 'react';
import { Message, Role } from './types';
import Header from './components/Header';
import MessageBubble from './components/MessageBubble';
import InputArea from './components/InputArea';
import Background from './components/Background';
import { sendMessageToGemini } from './services/geminiService';

const INITIAL_MESSAGE: Message = {
  id: 'init-1',
  role: Role.MODEL,
  text: "Hey! I’m your study wizard. ✨\n\nAsk me to explain a topic, walk you through a problem, or even create a quick practice quiz. Type your question below and press Enter.",
};

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom whenever messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(text);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: Role.MODEL,
        text: responseText,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: Role.MODEL,
        text: "⚠️ Something went wrong talking to QwizWiz's brain. Please try again.",
        isError: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen text-gray-200 font-sans overflow-hidden relative selection:bg-accentPurple/30">
      {/* Background layer: Fixed position, behind everything (z-0 in its own context, but layout relies on stacking) */}
      <Background />
      
      <Header />

      <main className="flex-1 flex flex-col items-center p-0 sm:p-3 sm:pb-0 overflow-hidden w-full relative z-10">
        {/* Chat Shell */}
        <div className="w-full max-w-[960px] flex flex-col flex-1 sm:rounded-2xl sm:border sm:border-slate-500/20 bg-slate-900/60 backdrop-blur-xl shadow-2xl overflow-hidden relative transition-all duration-500">
          
          {/* Header Strip inside Chat Shell */}
          <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3 bg-white/5">
            <div className="text-sm font-semibold flex items-center gap-2">
              <span className="text-[0.7rem] uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-slate-400/50 text-gray-200">
                Chat
              </span>
              <span>Ask QwizWiz anything about school.</span>
            </div>
            <div className="text-xs text-gray-300/85 hidden sm:block italic">
              Try: "explain photosynthesis simply"
            </div>
          </div>

          {/* Scrollable Chat Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-5 space-y-5 relative"
          >
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            
            {isLoading && (
              <div className="flex gap-3 items-start animate-pulse opacity-70">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-bubbleWiz shadow-wiz text-white text-sm">
                  🪄
                </div>
                <div className="bg-bubbleWiz px-4 py-3 rounded-[18px] rounded-tl-md border border-slate-400/35 text-sm text-gray-400 italic">
                  QwizWiz is thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <InputArea onSend={handleSendMessage} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
};

export default App;