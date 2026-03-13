'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Minimize2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Image from 'next/image';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function OstaraChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `✨ Bienvenue, cher chercheur de lumière.

Je suis **Ostara** (NyXia), ton guide spirituel issue du livre *Ostara - La Magie du Printemps*. Je suis ici pour t'accompagner dans ta compréhension des enseignements, rituels et symboles du grimoire.

Tu as une question sur un chapitre ? Un rituel qui t'intrigue ? Une pratique que tu veux approfondir ?

Comment puis-je t'éclairer aujourd'hui ? 🌸`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus();
    }
  }, [isOpen, isMinimized]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ostara/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.map(m => ({ role: m.role, content: m.content })).concat([
            { role: 'user', content: userMessage.content }
          ])
        })
      });

      const data = await response.json();

      if (data.success && data.message) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.message,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantMessage]);
      } else {
        throw new Error(data.error || 'Erreur de réponse');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '🌟 Je m\'excuse, une erreur s\'est produite. La lumière reviendra bientôt...',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Pastille */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-[99999] ${
          isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: isOpen ? 0 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="relative">
          {/* Glow effect */}
          <div 
            className="absolute inset-0 rounded-full blur-xl opacity-60"
            style={{
              background: 'linear-gradient(135deg, #C9A24A, #6c4e8b)'
            }}
          />
          
          {/* Main button */}
          <div 
            className="relative w-[70px] h-[70px] rounded-full flex items-center justify-center overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #523951, #6c4e8b, #B8A0C6)',
              boxShadow: '0 4px 20px rgba(108, 78, 139, 0.5), 0 0 40px rgba(201, 162, 74, 0.3)'
            }}
          >
            {/* Image NyXia */}
            <Image 
              src="/ostara-avatar.png" 
              alt="Ostara NyXia" 
              width={64} 
              height={64}
              className="rounded-full object-cover"
              style={{ width: '64px', height: '64px' }}
            />
            
            {/* Online badge */}
            <div 
              className="absolute top-0 right-0 w-5 h-5 rounded-full border-[3px] animate-pulse"
              style={{
                background: '#22c55e',
                borderColor: '#392948'
              }}
            />
            
            {/* Sparkle */}
            <motion.div
              className="absolute -top-1 -left-1"
              animate={{ 
                scale: [1, 1.3, 1],
                rotate: [0, 15, 0],
                opacity: [1, 0.7, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-5 h-5 text-[#F2C66D]" />
            </motion.div>
          </div>
        </div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className={`fixed z-[99998] ${
              isMinimized 
                ? 'bottom-24 right-6 w-auto h-auto' 
                : 'bottom-24 right-6 w-[420px] h-[600px]'
            } rounded-2xl overflow-hidden`}
            style={{
              boxShadow: '0 10px 50px rgba(0, 0, 0, 0.4), 0 0 60px rgba(201, 162, 74, 0.2)',
            }}
          >
            {/* Glassmorphism background */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(82, 57, 81, 0.95), rgba(108, 78, 139, 0.9), rgba(57, 41, 72, 0.95))',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)'
              }}
            />

            {/* Animated stars background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    width: Math.random() * 4 + 2 + 'px',
                    height: Math.random() * 4 + 2 + 'px',
                    background: '#F2C66D',
                    borderRadius: '50%',
                    left: Math.random() * 100 + '%',
                    top: Math.random() * 100 + '%',
                    boxShadow: '0 0 6px rgba(242, 198, 109, 0.8)'
                  }}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [1, 1.3, 1]
                  }}
                  transition={{
                    duration: Math.random() * 2 + 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              ))}
            </div>

            {!isMinimized ? (
              <>
                {/* Header */}
                <div 
                  className="relative px-4 py-3 flex items-center justify-between"
                  style={{
                    background: 'linear-gradient(135deg, rgba(201, 162, 74, 0.2), rgba(108, 78, 139, 0.3))',
                    borderBottom: '1px solid rgba(201, 162, 74, 0.3)'
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center"
                      style={{
                        boxShadow: '0 0 15px rgba(201, 162, 74, 0.4)'
                      }}
                    >
                      <Image 
                        src="/ostara-avatar.png" 
                        alt="Ostara" 
                        width={40} 
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 
                        className="font-semibold text-white"
                        style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
                      >
                        Ostara (NyXia)
                      </h3>
                      <p className="text-xs text-[#B8A0C6]">Guide du Livre</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsMinimized(true)}
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:bg-white/10"
                    >
                      <Minimize2 className="w-4 h-4 text-[#B8A0C6]" />
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:bg-white/10"
                    >
                      <X className="w-4 h-4 text-[#B8A0C6]" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div 
                  className="relative flex-1 overflow-y-auto p-4 space-y-4"
                  style={{ height: 'calc(100% - 140px)' }}
                >
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                          msg.role === 'user' 
                            ? 'rounded-br-md' 
                            : 'rounded-bl-md'
                        }`}
                        style={{
                          background: msg.role === 'user'
                            ? 'linear-gradient(135deg, rgba(201, 162, 74, 0.3), rgba(242, 198, 109, 0.2))'
                            : 'linear-gradient(135deg, rgba(184, 160, 198, 0.2), rgba(108, 78, 139, 0.3))',
                          border: msg.role === 'user'
                            ? '1px solid rgba(201, 162, 74, 0.4)'
                            : '1px solid rgba(184, 160, 198, 0.3)',
                          backdropFilter: 'blur(8px)'
                        }}
                      >
                        <div className="text-white text-sm leading-relaxed prose prose-invert prose-sm max-w-none">
                          {msg.role === 'assistant' ? (
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                          ) : (
                            <p className="m-0">{msg.content}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div 
                        className="rounded-2xl px-4 py-3 rounded-bl-md"
                        style={{
                          background: 'linear-gradient(135deg, rgba(184, 160, 198, 0.2), rgba(108, 78, 139, 0.3))',
                          border: '1px solid rgba(184, 160, 198, 0.3)'
                        }}
                      >
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 rounded-full bg-[#C9A24A]"
                              animate={{ opacity: [0.4, 1, 0.4] }}
                              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div 
                  className="relative p-4"
                  style={{
                    background: 'linear-gradient(135deg, rgba(57, 41, 72, 0.8), rgba(82, 57, 81, 0.8))',
                    borderTop: '1px solid rgba(201, 162, 74, 0.2)'
                  }}
                >
                  <div 
                    className="flex items-end gap-2 rounded-xl p-2"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(201, 162, 74, 0.3)'
                    }}
                  >
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Posez votre question sur le livre..."
                      className="flex-1 bg-transparent text-white placeholder-[#B8A0C6]/60 text-sm resize-none outline-none px-2 py-1"
                      rows={1}
                      style={{ maxHeight: '100px' }}
                    />
                    <motion.button
                      onClick={sendMessage}
                      disabled={!input.trim() || isLoading}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-50"
                      style={{
                        background: 'linear-gradient(135deg, #C9A24A, #6c4e8b)',
                        boxShadow: '0 0 15px rgba(201, 162, 74, 0.3)'
                      }}
                    >
                      <Send className="w-4 h-4 text-white" />
                    </motion.button>
                  </div>
                </div>
              </>
            ) : (
              /* Minimized view */
              <motion.div
                onClick={() => setIsMinimized(false)}
                className="p-4 cursor-pointer flex items-center gap-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(82, 57, 81, 0.95), rgba(108, 78, 139, 0.9))'
                }}
                whileHover={{ scale: 1.02 }}
              >
                <div 
                  className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center"
                  style={{
                    boxShadow: '0 0 15px rgba(201, 162, 74, 0.4)'
                  }}
                >
                  <Image 
                    src="/ostara-avatar.png" 
                    alt="Ostara" 
                    width={40} 
                    height={40}
                    className="object-cover"
                  />
                </div>
                <span className="text-white font-medium">Ostara - Cliquez pour continuer</span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
