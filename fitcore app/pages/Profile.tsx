import React from 'react';

export const Profile: React.FC = () => {
  return (
    <div className="pb-32 animate-fade-in">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between">
            <span className="material-symbols-outlined text-white">settings</span>
            <h2 className="text-white text-lg font-bold">Perfil Elite</h2>
            <span className="material-symbols-outlined text-white">share</span>
        </header>

        <div className="px-4 mt-4 flex flex-col items-center gap-6">
            {/* Avatar */}
            <div className="flex flex-col items-center">
                 <div className="relative">
                    <div className="absolute -inset-2 rounded-full border-[3px] border-primary/20 animate-spin-slow"></div>
                    <div className="size-32 rounded-full border-4 border-background-dark overflow-hidden relative z-10">
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_LvypNyI8_FoRqGFiPsCoXI6VAGt2gPkILCdRKtnrn3sFhfasqxQWswo-EdJW_2hzHttccmzpU-ee7zf3PXzZUm8I2lMQlKxppmlcYpNefPaMuFAylt6az8OH6LxlktXaONPzOTEn8bzl-YSegNXfxoPWXQwg_olgKB-rhAKVLrvWolOgHCCAWY6pPJhVJ2-daVzGpvmxFcKodtUdrNBoMfRCf98yKLz1ayByVUUeM2wAUmGXM6MDV56N3TpwUyrUFccfJ9zlgOw" className="w-full h-full object-cover" alt="Profile" />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest z-20 shadow-lg border-2 border-background-dark">
                        MAESTRO
                    </div>
                 </div>
                 <h2 className="text-2xl font-black mt-4 text-white">Alex Sterling</h2>
                 <div className="flex items-center gap-1 text-gray-400 text-xs font-bold uppercase tracking-wider mt-1">
                    <span className="material-symbols-outlined text-primary text-sm material-symbols-filled">verified</span>
                    Master Coach
                 </div>

                 <button className="mt-5 px-6 py-2 rounded-full bg-surface-card border border-white/10 hover:bg-white/5 active:scale-95 transition-all text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg">
                    <span className="material-symbols-outlined text-base">edit_square</span>
                    Editar Perfil
                 </button>
            </div>

            {/* Level Card */}
            <div className="w-full bg-surface-card border border-white/5 rounded-xl p-4 flex justify-between items-center">
                <div>
                    <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Nivel de Longevidad</p>
                    <p className="text-primary text-3xl font-black">94<span className="text-sm text-gray-600">/100</span></p>
                </div>
                <div className="flex -space-x-2">
                     {[1,2,3].map(i => (
                        <div key={i} className="size-8 rounded-full bg-white/10 border-2 border-background-dark flex items-center justify-center">
                            <span className="material-symbols-outlined text-xs text-white">bolt</span>
                        </div>
                     ))}
                </div>
            </div>

            {/* Badges */}
            <div className="w-full">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold italic uppercase text-white">Medallas</h3>
                    <span className="text-primary text-xs font-bold">Ver Todo</span>
                </div>
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                    {[
                        { icon: 'fitness_center', label: '100 Entrenos', color: 'from-primary to-yellow-500' },
                        { icon: 'electric_bolt', label: 'Pico Metabólico', color: 'from-primary to-orange-400' },
                        { icon: 'shield', label: 'Hierro', color: 'from-primary to-yellow-600' }
                    ].map((badge, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 shrink-0 w-24">
                            <div className={`size-20 rounded-full p-1 bg-gradient-to-tr ${badge.color}`}>
                                <div className="w-full h-full rounded-full bg-surface-card flex items-center justify-center border-2 border-background-dark">
                                    <span className="material-symbols-outlined text-3xl text-primary">{badge.icon}</span>
                                </div>
                            </div>
                            <p className="text-[10px] font-bold text-center text-white leading-tight uppercase">{badge.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Stats */}
            <div className="w-full space-y-3">
                 <h3 className="text-lg font-bold italic uppercase text-white">Análisis Elite</h3>
                 <div className="flex gap-3">
                    <div className="flex-1 bg-surface-card p-4 rounded-xl border border-white/5">
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Racha</p>
                        <p className="text-2xl font-black text-white">450 <span className="text-primary text-xs">Días</span></p>
                    </div>
                    <div className="flex-1 bg-surface-card p-4 rounded-xl border border-white/5">
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Volumen</p>
                        <p className="text-2xl font-black text-white">12.4 <span className="text-primary text-xs">M lbs</span></p>
                    </div>
                 </div>
            </div>
        </div>
    </div>
  );
};