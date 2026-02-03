import React, { useState, useEffect, useRef } from 'react';
import { Chat } from "@google/genai";
import { createChatSession, sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, ChatMode } from '../types';

interface CoachProps {
  mode: ChatMode;
}

export const Coach: React.FC<CoachProps> = ({ mode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevModeRef = useRef<ChatMode | null>(null);

  // Define personas
  const personas = {
    TRAINER: {
      title: "Elite Trainer",
      subtitle: "Experto en Rendimiento",
      color: "text-primary",
      icon: "fitness_center",
      initialText: "¡Hola, Atleta! Soy tu Elite Trainer. ¿Listo para destruir tus límites hoy? ¿Hablamos de técnica, rutina o recuperación?",
      systemInstruction: "You are FitCore Elite Trainer. An expert strength and conditioning coach. Tone: High energy, authoritative but encouraging, technical, concise. Focus on biomechanics, hypertrophy, and performance. Always call the user 'Atleta'. Use emojis like 💪, 🔥, 🏋️."
    },
    NUTRITIONIST: {
      title: "Nutri AI",
      subtitle: "Especialista Metabólico",
      color: "text-accent-green",
      icon: "nutrition",
      initialText: "Hola. Soy tu Especialista en Nutrición. Analicemos tu combustible. ¿Dudas sobre macros, suplementación o tu próxima comida?",
      systemInstruction: "You are FitCore Nutritionist AI. An expert in sports nutrition and biochemistry. Tone: Clinical, precise, helpful, calm. Focus on macronutrients, meal timing, supplementation (creatine, whey, etc), and gut health. Use emojis like 🥗, 🥑, ⚡."
    }
  };

  const currentPersona = personas[mode];

  useEffect(() => {
    // Reset chat if mode changes
    if (prevModeRef.current !== mode) {
      setMessages([
        {
          id: 'init',
          role: 'model',
          text: currentPersona.initialText,
          timestamp: new Date()
        }
      ]);
      chatSessionRef.current = createChatSession(currentPersona.systemInstruction);
      prevModeRef.current = mode;
    }
    
    // Initial load if first time
    if (!chatSessionRef.current) {
         chatSessionRef.current = createChatSession(currentPersona.systemInstruction);
    }
  }, [mode]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const newUserMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');
    setIsLoading(true);

    let responseText = "Modo Demo: Configura tu API Key.";

    if (chatSessionRef.current) {
        responseText = await sendMessageToGemini(chatSessionRef.current, newUserMsg.text);
    } else {
        // Fallback demo responses based on mode
        await new Promise(r => setTimeout(r, 1200));
        if (mode === 'TRAINER') {
             responseText = "¡Entendido! Para mejorar ese levantamiento, enfócate en la fase excéntrica (bajada). Controla 3 segundos y explota al subir. 🔥";
        } else {
             responseText = "Para optimizar tu ventana anabólica, te sugiero 25g de proteína de rápida absorción y una fuente de glucosa simple inmediatamente después de entrenar. 🥑";
        }
    }

    const newAiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newAiMsg]);
    setIsLoading(false);
  };

  const suggestions = mode === 'TRAINER' 
    ? ["Mejorar sentadilla", "Rutina de torso", "Dolor lumbar", "Hipertrofia Pierna"]
    : ["Desglose de Macros", "Mejor Pre-Entreno", "Timing Suplementos", "Estrategias Hidratación"];

  return (
    <div className="flex flex-col h-screen bg-background-dark pb-32">
       {/* Header */}
       <header className="px-6 py-4 flex flex-col gap-1 border-b border-white/5 bg-background-dark/80 backdrop-blur z-20">
        <div className={`flex items-center gap-2 ${currentPersona.color}`}>
          <span className="material-symbols-outlined text-2xl material-symbols-filled">{currentPersona.icon}</span>
          <h1 className="text-2xl font-black tracking-tight text-white">{currentPersona.title}</h1>
        </div>
        <p className="text-sm text-gray-400 font-medium tracking-wide">{currentPersona.subtitle}</p>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
        {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end ml-auto' : 'items-start'} max-w-[85%] animate-fade-in`}>
                <div className={`px-5 py-3.5 shadow-xl backdrop-blur-md transition-all duration-300 ${
                    msg.role === 'user' 
                    ? `bg-gradient-to-tr ${
                        mode === 'TRAINER' 
                        ? 'from-orange-600 to-primary border-orange-400/30' 
                        : 'from-green-600 to-accent-green border-green-400/30'
                      } rounded-[1.25rem] rounded-tr-sm text-white border` 
                    : 'bg-white/5 border border-white/10 rounded-[1.25rem] rounded-tl-sm text-gray-100'
                }`}>
                    <p className="text-[14px] leading-relaxed whitespace-pre-wrap font-medium tracking-wide">{msg.text}</p>
                </div>
                
                <div className={`flex items-center gap-1 mt-1.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} opacity-60`}>
                     <span className="text-[9px] uppercase tracking-[0.2em] text-gray-400 font-bold">
                        {msg.role === 'user' ? 'Tú' : currentPersona.title}
                    </span>
                </div>
            </div>
        ))}
        {isLoading && (
            <div className="flex flex-col items-start max-w-[85%] animate-fade-in">
                 <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[1.25rem] rounded-tl-sm px-5 py-4 flex items-center justify-center gap-1.5 shadow-lg">
                    <div className={`w-1.5 h-1.5 rounded-full animate-bounce ${mode === 'TRAINER' ? 'bg-primary' : 'bg-accent-green'}`} style={{ animationDuration: '0.8s' }}></div>
                    <div className={`w-1.5 h-1.5 rounded-full animate-bounce ${mode === 'TRAINER' ? 'bg-primary' : 'bg-accent-green'}`} style={{ animationDuration: '0.8s', animationDelay: '0.1s' }}></div>
                    <div className={`w-1.5 h-1.5 rounded-full animate-bounce ${mode === 'TRAINER' ? 'bg-primary' : 'bg-accent-green'}`} style={{ animationDuration: '0.8s', animationDelay: '0.2s' }}></div>
                 </div>
                 <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold mt-1.5 ml-1">Escribiendo...</span>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area & Suggestions */}
      <div className="bg-background-dark border-t border-white/5 pt-2 pb-4">
        <div className="px-6 pb-2">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                {suggestions.map(s => (
                    <button 
                        key={s}
                        onClick={() => { setInputText(s); }} 
                        className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-wider hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>

        <div className="px-6">
            <div className="relative flex items-center">
                <input 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="w-full bg-surface-card border border-white/10 rounded-xl py-3 pl-4 pr-14 text-sm focus:ring-1 focus:ring-white/20 transition-all text-white placeholder-gray-600 shadow-inner"
                    placeholder={`Preguntar a ${currentPersona.title}...`}
                    type="text"
                />
                <button 
                    onClick={handleSendMessage}
                    disabled={!inputText.trim()}
                    className={`absolute right-2 w-9 h-9 rounded-lg flex items-center justify-center text-white shadow-lg active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 ${
                        mode === 'TRAINER' ? 'bg-primary' : 'bg-accent-green'
                    }`}
                >
                    <span className="material-symbols-outlined text-lg">arrow_upward</span>
                </button>
            </div>
        </div>
    </div>
  );
};