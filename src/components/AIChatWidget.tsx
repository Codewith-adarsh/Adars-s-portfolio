'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Brain, Send, User, Bot, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

const PRESET_QUESTIONS = [
  {
    question: "What are Adarsh's key skills?",
    answer:
      'Adarsh specializes in Generative AI, LLM Applications, RAG systems, and Full Stack Development with React, Next.js, FastAPI, and Python. He has hands-on experience building production-grade AI applications and scalable web systems.',
  },
  {
    question: 'Tell me about his AI projects',
    answer:
      'Adarsh has built production-grade AI applications including Manage One AI (task management with Gemini API), Solar AI Rooftop Analyzer (computer vision with ~85% accuracy), and an ESG Data Platform. He\'s also working on an AI College Counselor using RAG and ChromaDB.',
  },
  {
    question: 'What tech stack does he use?',
    answer:
      'Primary stack: Python, TypeScript, React, Next.js, FastAPI, MySQL, MongoDB. AI: Gemini API, ChromaDB, OpenCV. Tools: Git, GitHub, Vercel, Docker. He works across the full stack with a focus on AI integration.',
  },
  {
    question: 'Is he open to opportunities?',
    answer:
      'Yes! Adarsh is actively seeking Software Engineering, AI Engineering, and Full Stack Development roles. He\'s open to both full-time positions and exciting project collaborations. Contact him at codewithadarsh0@gmail.com',
  },
];

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      content: "Hi! I'm Adarsh's AI assistant. Ask me anything about his skills, projects, or availability!",
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handlePresetClick = (preset: (typeof PRESET_QUESTIONS)[0]) => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: preset.question },
      { role: 'bot', content: preset.answer },
    ]);
  };

  const handleCustomInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: inputValue },
      {
        role: 'bot',
        content:
          "Thanks for your question! This is a demo assistant with pre-configured responses. For detailed answers, please reach out to Adarsh directly at codewithadarsh0@gmail.com",
      },
    ]);
    setInputValue('');
  };

  const showPresets = messages.length <= 1;

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen((p) => !p)}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Ask About Adarsh"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-2xl animate-ping bg-primary/20 pointer-events-none" />
        )}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(10, 10, 28, 0.85)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(99, 102, 241, 0.15)',
              boxShadow: '0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(99, 102, 241, 0.1)',
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.06]">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary/15">
                <Brain className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-text-primary">Ask About Adarsh</p>
                <p className="text-[0.6875rem] text-text-muted flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  AI-powered assistant
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-white/[0.06] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'bot' && (
                    <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center mt-0.5">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[0.8125rem] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-primary/20 text-indigo-100 rounded-tr-md'
                        : 'bg-white/[0.04] text-text-secondary rounded-tl-md border border-white/[0.05]'
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-accent/15 flex items-center justify-center mt-0.5">
                      <User className="h-4 w-4 text-accent" />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Preset Questions */}
              {showPresets && (
                <div className="space-y-2 pt-2">
                  {PRESET_QUESTIONS.map((preset, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      onClick={() => handlePresetClick(preset)}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl text-[0.8125rem] text-indigo-300 bg-primary/[0.06] border border-primary/10 hover:bg-primary/[0.12] hover:border-primary/20 transition-all"
                    >
                      {preset.question}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleCustomInput}
              className="flex items-center gap-2 px-4 py-3 border-t border-white/[0.06]"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-primary/30 transition-colors"
              />
              <button
                type="submit"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/15 text-primary hover:bg-primary/25 transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
