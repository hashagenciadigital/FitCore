import React from 'react';

export const Dashboard: React.FC = () => {
  const workoutHistory = [
    { id: 1, title: 'Torso Potencia', date: 'Ayer', duration: '55 min', type: 'strength', intensity: 'Alta' },
    { id: 2, title: 'HIIT Metabólico', date: '20 Oct', duration: '30 min', type: 'cardio', intensity: 'Media' },
    { id: 3, title: 'Pierna Hipertrofia', date: '18 Oct', duration: '65 min', type: 'strength', intensity: 'Brutal' },
  ];

  return (
    <div className="pb-32 animate-fade-in">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background-dark/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
            <div className="size-10 rounded-full border-2 border-primary overflow-hidden">
                <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2ZXQK-Qxafa-xm2x7HhJUCTOXMPgrGR52ghuBH7nnVvYhdxGVT6yiKNcMWGYRH8_P8G2HLbD_P5w5fGixL4xxO-WgHyDdb2wkqIIde-6KhbjN1SWpI2-9TiCGqMQ97TmbyNi6xLimns8L0Mcn9tVAqJiL7COElyuRFQ9etFp4cOXMMw7YIFgEENnxhFfcOwRNWIa28F-Q01zOzzlNkEWBmW2oJygVlcMZroalLWxXhXxSf_h1zfhAyEZ0gwPecglBT7qIJH4bL3s" 
                    alt="User"
                    className="w-full h-full object-cover"
                />
            </div>
            <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Miembro Elite</p>
                <h2 className="text-white text-lg font-bold leading-tight">Misión de Hoy</h2>
            </div>
        </div>
        <button className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <div className="px-6 space-y-6 mt-6">
        {/* Main Progress Card */}
        <div className="bg-gradient-to-br from-surface-card to-[#1a120c] rounded-2xl p-6 border border-white/5 relative overflow-hidden group">
            <div className="relative z-10 flex justify-between items-center">
                <div className="flex-1">
                    <h2 className="text-white text-2xl font-bold leading-tight mb-1 font-display">Hipertrofia Mesomorfo</h2>
                    <p className="text-primary font-bold text-xs tracking-widest uppercase mb-6">Día 4: Potencia Máxima</p>
                    
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-end">
                            <p className="text-gray-300 text-xs font-medium">Progreso Diario</p>
                            <p className="text-primary text-xl font-bold">75%</p>
                        </div>
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" style={{ width: '75%' }}></div>
                        </div>
                    </div>
                </div>
                
                {/* Radial Progress */}
                <div className="ml-4 relative flex items-center justify-center shrink-0 size-20">
                   <svg className="w-full h-full -rotate-90">
                        <circle className="text-white/10" cx="40" cy="40" r="36" strokeWidth="6" stroke="currentColor" fill="transparent" />
                        <circle className="text-primary" cx="40" cy="40" r="36" strokeWidth="6" stroke="currentColor" fill="transparent" strokeDasharray="226" strokeDashoffset="56" strokeLinecap="round" />
                   </svg>
                   <span className="absolute text-white font-bold text-lg">75%</span>
                </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        </div>

        {/* AI Workout Recommendation */}
        <div>
            <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary animate-pulse-slow">smart_toy</span>
                <h3 className="text-white text-lg font-bold">Inteligencia Táctica</h3>
            </div>
            <div className="bg-gradient-to-r from-surface-card to-primary/5 border border-primary/20 rounded-2xl p-5 relative overflow-hidden shadow-[0_0_15px_rgba(244,133,37,0.05)]">
                <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none">
                    <span className="material-symbols-outlined text-8xl">neurology</span>
                </div>
                
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-3">
                        <span className="text-[10px] font-black tracking-widest text-primary uppercase bg-primary/10 px-2 py-1 rounded border border-primary/10">Análisis en Tiempo Real</span>
                    </div>
                    <h4 className="text-white text-xl font-bold mb-2 font-display">Microciclo de Choque</h4>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4 font-medium">
                        Tu recuperación de sueño (92%) permite un aumento de intensidad hoy. La IA sugiere añadir <span className="text-white font-bold text-primary">2 series de cluster</span> en Press Militar.
                    </p>
                    
                    <div className="flex gap-3">
                         <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl py-2.5 text-xs font-bold uppercase tracking-wider transition-colors text-gray-400">
                            Ignorar
                         </button>
                         <button className="flex-1 bg-primary hover:bg-orange-600 text-background-dark rounded-xl py-2.5 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                            <span className="material-symbols-outlined text-lg">add_circle</span>
                            Aplicar
                         </button>
                    </div>
                </div>
            </div>
        </div>

        {/* Workout Card */}
        <div>
            <h3 className="text-white text-lg font-bold mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">fitness_center</span> 
                Programa Activo
            </h3>
            <div className="group rounded-2xl overflow-hidden bg-surface-card border border-white/5 transition-transform active:scale-[0.99]">
                <div className="h-40 bg-cover bg-center relative" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuC1WSORUcqaWTObYWfvG_lLX3jj_KRdPHJmLrEmwwI0E9hNGAKl9LvVpIA-EOst_0zl-ZsAlJxx7uVEw5xhurNedz5EkhB5iSk95Y7pl8Se00a_T_85bmdfWSa4Pywc4DlE4CKSX76f_IZc3v0g7xPZuFgKTe2spk-ugOHr3VtWu1rZ5lGJGxDv2Pj5n25gdSXhkGoHCc7uBQqV8WNt5zpCMTfhIj3zlQTEOmw-abyRY3uDfzN0Hf6HXZHlniQbknng1pqSL1v1DyE")`}}>
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-card to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                        <span className="bg-primary/20 text-primary border border-primary/30 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest backdrop-blur-md">
                            Fuerza y Potencia
                        </span>
                    </div>
                </div>
                <div className="p-5 flex flex-col gap-4">
                    <div>
                        <h4 className="text-white text-xl font-bold">Fuerza de Piernas</h4>
                        <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                            Enfoque en movimientos concéntricos explosivos y fases excéntricas controladas.
                        </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
                        <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-lg">timer</span>
                            45 Min
                        </div>
                        <div className="flex items-center gap-1 text-primary">
                            <span className="material-symbols-outlined text-lg">bolt</span>
                            Alta Intensidad
                        </div>
                    </div>
                    <button className="w-full h-12 bg-primary hover:bg-orange-600 rounded-lg flex items-center justify-center gap-2 text-background-dark font-bold uppercase tracking-wide transition-colors">
                        <span className="material-symbols-outlined">play_arrow</span>
                        Comenzar
                    </button>
                </div>
            </div>
        </div>

        {/* Scientific Insights */}
        <div>
            <div className="flex justify-between items-end mb-3">
                 <h3 className="text-white text-lg font-bold">Perspectivas Científicas</h3>
                 <button className="text-primary text-xs font-bold uppercase tracking-wider">Detalles</button>
            </div>
           
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-card p-4 rounded-xl border border-white/5 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                        <span className="material-symbols-outlined text-accent-green">vital_signs</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase">Recuperación</span>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">88%</p>
                        <p className="text-[10px] text-accent-green font-bold uppercase mt-1">Óptimo</p>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-accent-green w-[88%]"></div>
                    </div>
                </div>
                <div className="bg-surface-card p-4 rounded-xl border border-white/5 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                        <span className="material-symbols-outlined text-primary">psychology</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase">Carga Neuro</span>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">Mod</p>
                        <p className="text-[10px] text-primary font-bold uppercase mt-1">Listo para Pico</p>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[60%]"></div>
                    </div>
                </div>
            </div>

            <div className="mt-4 bg-surface-card p-4 rounded-xl border border-white/5 flex items-center gap-4">
                <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined">science</span>
                </div>
                <div>
                    <p className="text-xs text-white font-bold mb-0.5">Alerta de Biomarcadores</p>
                    <p className="text-[11px] text-gray-400 leading-snug">
                        Cortisol a la baja. Ventana óptima para hipertrofia en 2 horas.
                    </p>
                </div>
            </div>
        </div>

        {/* Workout History Section */}
        <div>
            <h3 className="text-white text-lg font-bold mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-gray-400">history</span> 
                Historial Reciente
            </h3>
            <div className="flex flex-col gap-3">
                {workoutHistory.map((workout) => (
                    <div key={workout.id} className="bg-surface-card border border-white/5 p-4 rounded-xl flex items-center justify-between group hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className={`size-10 rounded-full flex items-center justify-center ${
                                workout.type === 'strength' ? 'bg-primary/10 text-primary' : 'bg-accent-green/10 text-accent-green'
                            }`}>
                                <span className="material-symbols-outlined">
                                    {workout.type === 'strength' ? 'fitness_center' : 'directions_run'}
                                </span>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm leading-tight">{workout.title}</h4>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[10px] text-gray-500 uppercase tracking-wide font-bold">{workout.date}</span>
                                    <span className="text-[10px] text-gray-600">•</span>
                                    <span className="text-[10px] text-gray-400 font-medium">{workout.duration}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                workout.intensity === 'Brutal' 
                                ? 'bg-red-500/10 text-red-500 border-red-500/20' 
                                : workout.intensity === 'Alta'
                                    ? 'bg-primary/10 text-primary border-primary/20'
                                    : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                            }`}>
                                {workout.intensity}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};