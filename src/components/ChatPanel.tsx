import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ChatMessage } from '../types.ts';
import { cn } from '../lib/utils.ts';
import { motion, AnimatePresence } from 'motion/react';

interface ChatPanelProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isGenerating: boolean;
}

export default function ChatPanel({ messages, onSendMessage, isGenerating }: ChatPanelProps) {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isGenerating) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#11141b]">
      <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex-shrink-0">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">New Interface</h2>
        <p className="text-xs text-gray-500">Spark your next website project.</p>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx}
              className={cn(
                "flex flex-col gap-2 max-w-[90%]",
                msg.role === 'user' ? "self-end items-end" : "self-start items-start"
              )}
            >
              <div className={cn(
                "px-4 py-2.5 text-sm shadow-sm",
                msg.role === 'user' 
                  ? "bg-indigo-600 text-white rounded-[20px] rounded-br-none" 
                  : "bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 rounded-[20px] rounded-bl-none"
              )}>
                <div className="markdown-body prose prose-sm dark:prose-invert max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
              <span className="text-[10px] text-gray-400 font-medium px-2">
                {msg.role === 'user' ? 'Client' : 'Agent'}
              </span>
            </motion.div>
          ))}
          
          {isGenerating && (
            <div className="self-start flex flex-col gap-2 animate-pulse">
               <div className="bg-gray-100 dark:bg-slate-800 rounded-[20px] rounded-bl-none px-4 py-3 flex items-center gap-3">
                <Loader2 className="animate-spin text-indigo-500" size={14} />
                <span className="text-[11px] text-gray-500 font-medium tracking-tight">Drafting components...</span>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-gray-100 dark:border-slate-800">
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Describe your website..."
            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none min-h-[50px] transition-all"
            rows={2}
          />
          <button
            type="submit"
            disabled={!input.trim() || isGenerating}
            className="absolute bottom-3 right-3 bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-all active:scale-95 shadow-md"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
