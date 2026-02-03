import React from 'react';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: ViewState.DASHBOARD, icon: 'home', label: 'Inicio' },
    { view: ViewState.EXERCISES, icon: 'fitness_center', label: 'Ejercicios' }, 
    { view: ViewState.RECOVERY, icon: 'battery_charging_full', label: 'Recuperar' },
    { view: ViewState.NUTRITION, icon: 'restaurant_menu', label: 'Nutrición' },
    { view: ViewState.PROFILE, icon: 'person', label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 px-6 pb-6 pt-2 bg-gradient-to-t from-background-dark via-background-dark to-transparent">
      <nav className="glass-panel rounded-full px-6 py-3 flex justify-between items-center shadow-2xl relative bg-surface-card/90">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setView(item.view)}
            className="flex flex-col items-center gap-1 transition-all duration-300 relative group"
          >
            <span className={`material-symbols-outlined transition-all duration-300 ${
              currentView === item.view 
                ? 'text-primary material-symbols-filled -translate-y-1' 
                : 'text-gray-500 group-hover:text-gray-300'
            }`}>
              {item.icon}
            </span>
            <span className={`text-[9px] font-bold uppercase tracking-tight transition-colors duration-300 ${
              currentView === item.view ? 'text-primary' : 'text-gray-500'
            }`}>
              {item.label}
            </span>
            
            {/* Active Indicator Dot */}
            <span className={`absolute -bottom-1 w-1 h-1 rounded-full bg-primary transition-all duration-300 ${
                currentView === item.view ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}></span>
          </button>
        ))}
      </nav>
    </div>
  );
};