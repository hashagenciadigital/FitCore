import React, { useState } from 'react';
import { ViewState, ChatMode } from '../types';

interface FloatingChatButtonProps {
  setView: (view: ViewState) => void;
  setChatMode: (mode: ChatMode) => void;
  currentView: ViewState;
}

export const FloatingChatButton: React.FC<FloatingChatButtonProps> = ({ setView, setChatMode, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Hide FAB if we are already in the Coach view to avoid clutter, 
  // or keep it to switch modes easily. Let's keep it but maybe minimize it.
  // For this design, we'll keep it visible but manage the state.

  const handleSelectMode = (mode: ChatMode) => {
    setChatMode(mode);
    setView(ViewState.COACH);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Options - Trainer */}
      <div className={`transition-all duration-300 ease-out flex items-center gap-3 pointer-events-auto ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
         <span className="bg-surface-dark/90 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded backdrop-blur border border-white/10 shadow-lg">
            Trainer
         </span>
         <button 
            onClick={() => handleSelectMode('TRAINER')}
            className="size-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white shadow-lg border border-white/20 hover:scale-110 transition-transform"
         >
            <span className="material-symbols-outlined">fitness_center</span>
         </button>
      </div>

      {/* Options - Nutritionist */}
      <div className={`transition-all duration-300 ease-out delay-75 flex items-center gap-3 pointer-events-auto ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
         <span className="bg-surface-dark/90 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded backdrop-blur border border-white/10 shadow-lg">
            Nutri IA
         </span>
         <button 
            onClick={() => handleSelectMode('NUTRITIONIST')}
            className="size-12 rounded-full bg-gradient-to-br from-green-600 to-accent-green flex items-center justify-center text-white shadow-lg border border-white/20 hover:scale-110 transition-transform"
         >
            <span className="material-symbols-outlined">nutrition</span>
         </button>
      </div>

      {/* Main FAB */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`pointer-events-auto size-16 rounded-2xl bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(244,133,37,0.4)] border border-white/20 transition-all duration-300 active:scale-95 ${isOpen ? 'rotate-45' : 'hover:-translate-y-1'}`}
      >
        <span className="material-symbols-outlined text-3xl">chat_bubble</span>
      </button>
    </div>
  );
};