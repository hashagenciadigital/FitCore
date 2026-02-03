import React from 'react';
import { BottomNav } from './BottomNav';
import { FloatingChatButton } from './FloatingChatButton';
import { ViewState, ChatMode } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  setView: (view: ViewState) => void;
  setChatMode: (mode: ChatMode) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, setChatMode }) => {
  return (
    <div className="min-h-screen bg-background-dark text-white font-body selection:bg-primary/30">
      <main className="min-h-screen w-full max-w-[480px] mx-auto bg-background-dark shadow-2xl relative">
        {children}
        <FloatingChatButton setView={setView} setChatMode={setChatMode} currentView={currentView} />
        <BottomNav currentView={currentView} setView={setView} />
      </main>
    </div>
  );
};