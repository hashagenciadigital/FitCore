import React from 'react';

export const Insights: React.FC = () => {
  return (
    <div className="pb-32 animate-fade-in">
        <header className="sticky top-0 z-30 bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between">
            <span className="material-symbols-outlined text-white">arrow_back_ios</span>
            <div className="text-center">
                 <h2 className="text-white text-lg font-bold">Perspectivas</h2>
                 <p className="text-[10px] uppercase text-primary font-bold">Análisis Real-Time</p>
            </div>
            <span className="material-symbols-outlined text-white">ios_share</span>
        </header>

        <div className="p-6 flex flex-col items-center">
             {/* Score Circle */}
             <div className="relative size-48 rounded-full border-2 border-primary/20 flex items-center justify-center bg-primary/5 shadow-[0_0_30px_rgba(244,133,37,0.1)]">
                <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-spin" style={{ animationDuration: '3s' }}></div>
                <div className="text-center z-10">
                    <p className="text-xs uppercase tracking-widest text-primary font-bold">Longevidad</p>
                    <p className="text-6xl font-black text-white leading-none my-1 drop-shadow-[0_0_10px_rgba(244,133,37,0.5)]">88</p>
                    <p className="text-xs text-gray-400">Top 5%</p>
                </div>
             </div>
        </div>

        <div className="px-6 space-y-6">
            {/* Neuromuscular */}
            <div>
                 <h3 className="text-white text-lg font-bold flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-primary">vital_signs</span>
                    Recuperación Neuro
                 </h3>
                 <div className="flex justify-between items-end mb-2">
                    <p className="text-3xl font-bold text-white">92%</p>
                    <span className="text-[10px] font-bold bg-primary/20 text-primary px-2 py-1 rounded-full uppercase">Zona Naranja</span>
                 </div>
                 <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-orange-600 to-primary w-[92%] shadow-[0_0_10px_#f48525]"></div>
                 </div>
                 <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                    Fatiga sistémica baja. Eficiencia del SNC máxima para movimientos explosivos.
                 </p>
            </div>

            {/* Metabolic Graph */}
            <div className="glass-panel p-5 rounded-2xl border border-white/5">
                <div className="flex justify-between items-start mb-4">
                     <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Salud Metabólica</p>
                     <span className="text-accent-green text-sm font-bold bg-accent-green/10 px-2 py-0.5 rounded">+2.4%</span>
                </div>
                
                <div className="h-32 w-full relative">
                     <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <defs>
                            <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style={{ stopColor: '#f48525', stopOpacity: 0.3 }} />
                            <stop offset="100%" style={{ stopColor: '#f48525', stopOpacity: 0 }} />
                            </linearGradient>
                        </defs>
                        <path d="M0,80 C20,80 20,40 40,50 C60,60 60,30 80,20 C90,15 100,10 100,10 L100,100 L0,100 Z" fill="url(#grad1)" />
                        <path d="M0,80 C20,80 20,40 40,50 C60,60 60,30 80,20 C90,15 100,10 100,10" fill="none" stroke="#f48525" strokeWidth="2" />
                     </svg>
                </div>
            </div>

            {/* Expert Verdict */}
            <div className="bg-gradient-to-br from-primary/20 to-transparent p-5 rounded-2xl border border-primary/30">
                 <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-primary">psychology</span>
                    <h3 className="font-bold text-white">Veredicto</h3>
                 </div>
                 <p className="text-sm text-gray-200 leading-relaxed">
                    Tu HRV muestra tendencia a la baja. <span className="text-primary font-bold">Acción:</span> Aumenta magnesio y prioriza 15 min de descanso NSDR antes de las 4 PM.
                 </p>
            </div>
        </div>
    </div>
  );
};