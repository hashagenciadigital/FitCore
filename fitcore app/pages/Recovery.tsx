import React, { useState, useEffect, useRef } from 'react';

export const Recovery: React.FC = () => {
  // Timer State
  const [isTimerOpen, setIsTimerOpen] = useState(false);
  const [activeProtocol, setActiveProtocol] = useState('CRYO');
  const [timeLeft, setTimeLeft] = useState(180); // Default 3 mins for Cryo
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  const protocols = [
    { id: 'CRYO', name: 'Crioterapia', duration: 180, icon: 'ac_unit', color: 'text-blue-400' },
    { id: 'SAUNA', name: 'Sauna', duration: 1200, icon: 'hot_tub', color: 'text-orange-400' },
    { id: 'BREATH', name: 'Respiración', duration: 300, icon: 'air', color: 'text-green-400' },
    { id: 'STRETCH', name: 'Estiramiento', duration: 600, icon: 'accessibility_new', color: 'text-purple-400' },
  ];

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      if (timerRef.current) window.clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isRunning, timeLeft]);

  const handleProtocolSelect = (p: typeof protocols[0]) => {
    setActiveProtocol(p.id);
    setIsRunning(false);
    setTimeLeft(p.duration);
  };

  const toggleTimer = () => setIsRunning(!isRunning);
  
  const resetTimer = () => {
    setIsRunning(false);
    const p = protocols.find(x => x.id === activeProtocol);
    if (p) setTimeLeft(p.duration);
  };

  const adjustTime = (seconds: number) => {
    setTimeLeft(prev => Math.max(0, prev + seconds));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pb-32 animate-fade-in">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md px-6 py-4 border-b border-white/5 flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-white uppercase italic">
                    Zona <span className="text-blue-400">Regen</span>
                </h1>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                    Optimización Post-Esfuerzo
                </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full">
                <span className="material-symbols-outlined text-blue-400 text-sm animate-pulse-slow">vital_signs</span>
                <span className="text-xs font-bold text-blue-400">85% Listo</span>
            </div>
        </header>

        <div className="px-6 py-6 space-y-8">
            
            {/* Main Status Card */}
            <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-blue-900/20 rounded-2xl border border-white/10 p-6">
                <div className="flex justify-between items-start z-10 relative">
                    <div>
                        <h2 className="text-white font-bold text-lg">Ventana Anabólica</h2>
                        <p className="text-xs text-gray-400 mt-1 max-w-[200px]">Tu sistema nervioso parasimpático necesita activación para iniciar la reparación.</p>
                    </div>
                    <span className="material-symbols-outlined text-4xl text-blue-500/50">spa</span>
                </div>
                
                <div className="mt-6">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                        <span>Carga Sistémica</span>
                        <span>Baja</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[30%] shadow-[0_0_10px_#3b82f6]"></div>
                    </div>
                </div>
            </div>

            {/* Timed Recovery Protocols (Collapsible) */}
            <div className="bg-surface-card border border-white/5 rounded-2xl overflow-hidden transition-all duration-300">
                <button 
                    onClick={() => setIsTimerOpen(!isTimerOpen)}
                    className="w-full p-4 flex items-center justify-between bg-white/5 hover:bg-white/10 transition-colors"
                >
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-blue-400">timer</span>
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider">Temporizador de Protocolos</h3>
                    </div>
                    <span className={`material-symbols-outlined text-gray-400 transition-transform duration-300 ${isTimerOpen ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
                
                {isTimerOpen && (
                    <div className="p-5 animate-fade-in border-t border-white/5">
                        {/* Protocol Selectors */}
                        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-2">
                            {protocols.map((p) => (
                                <button
                                    key={p.id}
                                    onClick={() => handleProtocolSelect(p)}
                                    className={`px-3 py-2 rounded-xl flex items-center gap-2 shrink-0 transition-all border ${
                                        activeProtocol === p.id 
                                        ? 'bg-blue-600/20 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
                                        : 'bg-white/5 border-transparent text-gray-500 hover:text-gray-300'
                                    }`}
                                >
                                    <span className={`material-symbols-outlined text-lg ${activeProtocol === p.id ? p.color : ''}`}>{p.icon}</span>
                                    <span className="text-xs font-bold uppercase tracking-wide">{p.name}</span>
                                </button>
                            ))}
                        </div>

                        {/* Timer Display */}
                        <div className="flex flex-col items-center justify-center mb-6">
                            <div className="relative">
                                <span className={`text-7xl font-black font-display tabular-nums tracking-tighter ${isRunning ? 'text-white' : 'text-gray-500'}`}>
                                    {formatTime(timeLeft)}
                                </span>
                                {isRunning && (
                                    <span className="absolute -top-2 -right-4 flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                                    </span>
                                )}
                            </div>
                            
                            {/* Time Adjustment Controls */}
                            {!isRunning && (
                                <div className="flex gap-4 mt-2">
                                    <button onClick={() => adjustTime(-60)} className="text-gray-500 hover:text-white text-[10px] font-bold uppercase tracking-widest">- 1 Min</button>
                                    <button onClick={() => adjustTime(60)} className="text-gray-500 hover:text-white text-[10px] font-bold uppercase tracking-widest">+ 1 Min</button>
                                </div>
                            )}
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-center gap-6">
                            <button 
                                onClick={resetTimer}
                                className="size-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                            >
                                <span className="material-symbols-outlined">restart_alt</span>
                            </button>
                            
                            <button 
                                onClick={toggleTimer}
                                className={`size-16 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ${
                                    isRunning 
                                    ? 'bg-red-500/20 text-red-500 border border-red-500/50' 
                                    : 'bg-primary text-background-dark hover:bg-orange-400'
                                }`}
                            >
                                <span className="material-symbols-outlined text-3xl filled">
                                    {isRunning ? 'pause' : 'play_arrow'}
                                </span>
                            </button>

                             {/* Placeholder for symmetry or extra function */}
                             <div className="size-12"></div>
                        </div>
                    </div>
                )}
            </div>

            {/* Protocolos Bio-Hacking Info Grid */}
            <div>
                <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">science</span>
                    Biblioteca Bio-Hacking
                </h3>
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-surface-card border border-white/5 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-blue-500/30 transition-colors">
                        <div className="size-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 mb-1">
                            <span className="material-symbols-outlined">ac_unit</span>
                        </div>
                        <h4 className="text-sm font-bold text-white">Crioterapia</h4>
                        <p className="text-[10px] text-gray-500 leading-tight">Ducha fría o inmersión. 3-5 min a 10°C.</p>
                    </div>
                    <div className="bg-surface-card border border-white/5 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-orange-500/30 transition-colors">
                        <div className="size-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-400 mb-1">
                            <span className="material-symbols-outlined">hot_tub</span>
                        </div>
                        <h4 className="text-sm font-bold text-white">Sauna</h4>
                        <p className="text-[10px] text-gray-500 leading-tight">20 min post-entreno para hormona de crecimiento.</p>
                    </div>
                    <div className="bg-surface-card border border-white/5 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-purple-500/30 transition-colors">
                        <div className="size-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 mb-1">
                            <span className="material-symbols-outlined">bedtime</span>
                        </div>
                        <h4 className="text-sm font-bold text-white">Higiene Sueño</h4>
                        <p className="text-[10px] text-gray-500 leading-tight">Oscuridad total. Temp 18-20°C. 8 horas.</p>
                    </div>
                    <div className="bg-surface-card border border-white/5 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-green-500/30 transition-colors">
                        <div className="size-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 mb-1">
                            <span className="material-symbols-outlined">medication</span>
                        </div>
                        <h4 className="text-sm font-bold text-white">Magnesio</h4>
                        <p className="text-[10px] text-gray-500 leading-tight">400mg Glicinato antes de dormir.</p>
                    </div>
                </div>
            </div>

            {/* Mobility & Stretching */}
            <div>
                <div className="flex justify-between items-end mb-4">
                     <h3 className="text-white font-bold text-lg flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">accessibility_new</span>
                        Movilidad Activa
                    </h3>
                </div>
               
                <div className="space-y-3">
                    {[
                        { name: 'Descompresión Espinal', time: '2 min', target: 'Espalda Baja', img: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2070&auto=format&fit=crop' },
                        { name: 'Apertura de Cadera 90/90', time: '3 min', target: 'Caderas', img: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?q=80&w=2016&auto=format&fit=crop' },
                        { name: 'Rodillo de Espuma', time: '5 min', target: 'Cuádriceps', img: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop' },
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 p-3 bg-surface-card border border-white/5 rounded-xl items-center hover:bg-white/5 transition-colors cursor-pointer">
                            <div className="size-16 rounded-lg bg-cover bg-center shrink-0 border border-white/10" style={{ backgroundImage: `url('${item.img}')` }}></div>
                            <div className="flex-1">
                                <h4 className="text-white font-bold text-sm">{item.name}</h4>
                                <div className="flex gap-2 mt-1">
                                     <span className="text-[10px] font-bold bg-white/10 text-white px-2 py-0.5 rounded">{item.time}</span>
                                     <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider py-0.5">{item.target}</span>
                                </div>
                            </div>
                            <button className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined text-lg">play_arrow</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Fuel Section */}
            <div>
                 <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">local_gas_station</span>
                    Combustible Post-Entreno
                </h3>
                <div className="bg-gradient-to-r from-surface-card to-gray-900 border border-white/5 rounded-xl p-4 flex gap-4">
                    <div className="flex flex-col gap-3 flex-1">
                        <div className="flex items-center gap-3">
                            <div className="size-8 rounded bg-white/10 flex items-center justify-center text-white">
                                <span className="material-symbols-outlined text-sm">water_drop</span>
                            </div>
                            <div>
                                <p className="text-white text-xs font-bold">Creatina Monohidrato</p>
                                <p className="text-[10px] text-gray-500">5g Inmediatamente</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="size-8 rounded bg-white/10 flex items-center justify-center text-white">
                                <span className="material-symbols-outlined text-sm">egg_alt</span>
                            </div>
                            <div>
                                <p className="text-white text-xs font-bold">Proteína Rápida</p>
                                <p className="text-[10px] text-gray-500">30g Whey Isolate</p>
                            </div>
                        </div>
                    </div>
                    <div className="w-px bg-white/10"></div>
                    <div className="flex-1 flex flex-col justify-center">
                         <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Tip Pro</p>
                         <p className="text-xs text-white leading-relaxed">
                            Añade una pizca de sal marina al agua para reponer electrolitos perdidos por sudor.
                         </p>
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};