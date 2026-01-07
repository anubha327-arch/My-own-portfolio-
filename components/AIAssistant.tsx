
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Message } from '../types';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Warm welcome! I\'m your Digital Barista at Aura. Looking for a caffeine fix or something sweet to pair with your morning brew?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const initChat = () => {
    if (!chatRef.current) {
      chatRef.current = geminiService.createChat();
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      initChat();
      const response = await chatRef.current.sendMessage({ message: input });
      const assistantMessage: Message = { 
        role: 'assistant', 
        content: response.text || 'My espresso machine is a bit loud, could you repeat that?', 
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Our neural network is having its coffee break. Try again shortly!', timestamp: new Date() }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {isOpen ? (
        <div className="w-80 md:w-96 h-[500px] glass-effect rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border-amber-500/20">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-amber-600/10">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]"></div>
              <span className="font-bold text-sm text-amber-500 uppercase tracking-widest">Digital Barista</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-5 overflow-y-auto space-y-4 text-sm scroll-smooth bg-slate-950/20">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-5 py-3 rounded-2xl ${m.role === 'user' ? 'bg-amber-600 text-white rounded-br-none' : 'bg-slate-800/80 text-slate-200 rounded-bl-none border border-slate-700'}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800/80 px-5 py-3 rounded-2xl animate-pulse flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-5 border-t border-slate-800 bg-[#080a0f]">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our origins..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-5 pr-12 py-3.5 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-600"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-500 hover:text-amber-400 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center shadow-2xl shadow-amber-600/40 hover:scale-105 transition-all group border-4 border-[#0b0e14]"
        >
          <svg className="w-9 h-9 text-white group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.708C19.754 10 20 10.246 20 10.554V14c0 .308-.246.554-.554.554H19M4 4h14v11a4 4 0 01-4 4H8a4 4 0 01-4-4V4zm3 10h10v.25a3.75 3.75 0 11-7.5 0V14z" />
          </svg>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-[#0b0e14] animate-pulse"></div>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
