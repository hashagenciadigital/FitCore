import React, { useState } from 'react';

interface Exercise {
    id: number;
    name: string;
    category: 'STRENGTH' | 'CARDIO' | 'MOBILITY';
    target: string;
    difficulty: string;
    sets: string;
    image: string;
    video?: string;
    instructions: string[];
    tips: string;
    contraindications: string;
}

export const Exercises: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'STRENGTH' | 'CARDIO' | 'MOBILITY'>('ALL');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [addedToRoutine, setAddedToRoutine] = useState<Set<number>>(new Set());
  
  // States for custom volume adjustments
  const [customSets, setCustomSets] = useState(3);
  const [customReps, setCustomReps] = useState(12);

  const exercises: Exercise[] = [
    { 
        id: 1, 
        name: 'Press Militar', 
        category: 'STRENGTH', 
        target: 'Hombros', 
        difficulty: 'Intermedio', 
        sets: '4x12', 
        image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop',
        video: 'https://cdn.coverr.co/videos/coverr-gym-workout-2634/1080p.mp4',
        instructions: [
            'Mantén el core apretado y los glúteos contraídos para proteger la espalda baja.',
            'Empuja la barra verticalmente pasando cerca de tu nariz.',
            'Bloquea los codos arriba y mete ligeramente la cabeza entre los brazos.',
            'Baja controladamente (2-3 segundos) hasta la clavícula.'
        ],
        tips: 'Contrae fuertemente los glúteos antes de empujar; esto crea una base sólida y evita que arquees la espalda baja.',
        contraindications: 'Evitar si hay lesión aguda de manguito rotador o pinzamiento subacromial.'
    },
    { 
        id: 2, 
        name: 'Sentadilla Búlgara', 
        category: 'STRENGTH', 
        target: 'Piernas', 
        difficulty: 'Avanzado', 
        sets: '3x10', 
        image: 'https://images.unsplash.com/photo-1434608519344-49d77a699ded?q=80&w=2074&auto=format&fit=crop',
        instructions: [
            'Coloca el empeine del pie trasero en un banco o soporte.',
            'Mantén el torso ligeramente inclinado hacia adelante para mayor activación de glúteo.',
            'Baja hasta que la rodilla trasera casi toque el suelo.',
            'Empuja con el talón de la pierna delantera para subir.'
        ],
        tips: 'Si sientes mucha tensión en el cuádriceps de la pierna trasera, baja la altura del banco o soporte.',
        contraindications: 'Precaución con dolor patelar o inestabilidad de rodilla.'
    },
    { 
        id: 3, 
        name: 'HIIT Sprints', 
        category: 'CARDIO', 
        target: 'Full Body', 
        difficulty: 'Alta', 
        sets: '20 min', 
        image: 'https://images.unsplash.com/photo-1538805060512-e28285769c73?q=80&w=2067&auto=format&fit=crop',
        instructions: [
            'Calienta 5 minutos con trote suave.',
            'Sprint máximo esfuerzo durante 30 segundos.',
            'Descanso activo (caminar) durante 90 segundos.',
            'Repite el ciclo 8 veces.'
        ],
        tips: 'No frenes de golpe al terminar el sprint; desacelera progresivamente para evitar lesiones musculares.',
        contraindications: 'No recomendado para personas con hipertensión no controlada o problemas cardíacos sin supervisión.'
    },
    { 
        id: 4, 
        name: 'Estiramiento 90/90', 
        category: 'MOBILITY', 
        target: 'Cadera', 
        difficulty: 'Baja', 
        sets: '2 min', 
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
        instructions: [
            'Siéntate en el suelo con una pierna delante y otra detrás, ambas rodillas a 90 grados.',
            'Mantén la espalda recta e inclínate hacia la pierna delantera.',
            'Sostén 1 minuto y cambia de lado.',
            'Intenta rotar internamente la pierna trasera para mayor intensidad.'
        ],
        tips: 'Usa bloques de yoga bajo las manos si no puedes mantener la espalda recta al inclinarte.',
        contraindications: 'Evitar si hay dolor agudo en la cápsula de la cadera o reemplazo de cadera reciente.'
    },
    { 
        id: 5, 
        name: 'Peso Muerto Rumano', 
        category: 'STRENGTH', 
        target: 'Isquios', 
        difficulty: 'Intermedio', 
        sets: '3x12', 
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
        instructions: [
            'Pies a la anchura de caderas, barra pegada a los muslos.',
            'Inicia el movimiento empujando la cadera hacia atrás (bisagra de cadera).',
            'Mantén las rodillas semi-flexionadas pero fijas.',
            'Baja hasta sentir un estiramiento profundo en los isquios, manteniendo la espalda neutra.',
            'Sube contrayendo glúteos e isquios.'
        ],
        tips: 'Imagina que quieres cerrar una puerta detrás de ti con tu trasero; el movimiento es horizontal (cadera atrás), no vertical (sentadilla).',
        contraindications: 'Hernias discales activas o dolor lumbar agudo (consultar profesional).'
    },
  ];

  const filteredExercises = filter === 'ALL' ? exercises : exercises.filter(e => e.category === filter);

  const handleOpenModal = (ex: Exercise) => {
    setSelectedExercise(ex);
    
    // Parse sets and reps logic
    let s = 3; 
    let r = 10;
    const setsStr = ex.sets.toLowerCase();
    
    if (setsStr.includes('x')) {
        const parts = setsStr.split('x');
        s = parseInt(parts[0]) || 3;
        r = parseInt(parts[1]) || 12;
    } else if (setsStr.includes('min')) {
        s = 1;
        r = parseInt(setsStr) || 20;
    }
    
    setCustomSets(s);
    setCustomReps(r);
    
    setIsLoading(true);
    // Simular latencia de red (1.5s)
    setTimeout(() => {
        setIsLoading(false);
    }, 1500);
  };

  const handleCloseModal = () => {
      setSelectedExercise(null);
      setIsLoading(false);
  };

  const handleAddToRoutine = () => {
    if (selectedExercise) {
        setAddedToRoutine(prev => {
            const newSet = new Set(prev);
            if (newSet.has(selectedExercise.id)) {
                newSet.delete(selectedExercise.id);
            } else {
                newSet.add(selectedExercise.id);
            }
            return newSet;
        });
    }
  };

  const isAdded = selectedExercise ? addedToRoutine.has(selectedExercise.id) : false;

  return (
    <div className="pb-32 animate-fade-in relative">
        <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md px-6 py-4 border-b border-white/5">
            <h1 className="text-2xl font-black tracking-tight text-white uppercase italic">
                Librería <span className="text-primary">Elite</span>
            </h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                Catálogo de Movimientos Técnicos
            </p>
            
            {/* Filters */}
            <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
                {[
                    { key: 'ALL', label: 'Todos' },
                    { key: 'STRENGTH', label: 'Fuerza' },
                    { key: 'CARDIO', label: 'Cardio' },
                    { key: 'MOBILITY', label: 'Movilidad' }
                ].map((f) => (
                    <button
                        key={f.key}
                        onClick={() => setFilter(f.key as any)}
                        className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors border ${
                            filter === f.key 
                            ? 'bg-white text-background-dark border-white' 
                            : 'bg-transparent text-gray-500 border-gray-800 hover:border-gray-600'
                        }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>
        </header>

        <div className="px-6 py-6 space-y-4">
            {filteredExercises.map((ex) => (
                <div 
                    key={ex.id} 
                    onClick={() => handleOpenModal(ex)}
                    className="group relative h-48 rounded-2xl overflow-hidden bg-surface-card border border-white/5 cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.98]"
                >
                    {/* Background Image */}
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url("${ex.image}")` }}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                        <div className="flex justify-between items-end">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${
                                        ex.category === 'STRENGTH' ? 'bg-primary text-background-dark' :
                                        ex.category === 'CARDIO' ? 'bg-blue-500 text-white' : 'bg-accent-green text-background-dark'
                                    }`}>
                                        {ex.category === 'STRENGTH' ? 'Hipertrofia' : ex.category}
                                    </span>
                                    <span className="text-[10px] text-gray-300 uppercase tracking-widest font-bold">• {ex.target}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white leading-tight">{ex.name}</h3>
                            </div>
                            <div className="text-right">
                                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Series</p>
                                <p className="text-xl font-black text-primary">{ex.sets}</p>
                            </div>
                        </div>
                    </div>

                    {/* Action Button */}
                    <button className={`absolute top-4 right-4 size-8 rounded-full backdrop-blur border flex items-center justify-center transition-colors ${
                        addedToRoutine.has(ex.id) 
                        ? 'bg-accent-green text-background-dark border-accent-green' 
                        : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                    }`}>
                        <span className="material-symbols-outlined text-lg">{addedToRoutine.has(ex.id) ? 'check' : 'visibility'}</span>
                    </button>
                </div>
            ))}
        </div>

        {/* Modal Overlay */}
        {selectedExercise && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-fade-in">
                <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={handleCloseModal}></div>
                
                <div className="bg-surface-dark border border-white/10 rounded-3xl w-full max-w-md max-h-[85vh] overflow-y-auto relative z-10 shadow-2xl flex flex-col transition-all duration-300">
                    
                    {isLoading ? (
                        /* Skeleton Loader */
                        <div className="animate-pulse w-full h-full flex flex-col relative">
                            {/* Working Close Button even during loading */}
                            <button 
                                onClick={handleCloseModal}
                                className="absolute top-4 right-4 z-20 size-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>

                            {/* Header Skeleton */}
                            <div className="h-56 bg-white/5 w-full shrink-0 relative flex items-center justify-center">
                                <span className="material-symbols-outlined text-white/10 text-6xl">movie</span>
                            </div>
                            
                            <div className="p-6 space-y-6 flex-1">
                                {/* Title Skeleton */}
                                <div className="space-y-3">
                                    <div className="flex gap-2">
                                        <div className="h-5 w-20 bg-white/10 rounded-full"></div>
                                        <div className="h-5 w-24 bg-white/10 rounded-full"></div>
                                    </div>
                                    <div className="h-8 w-3/4 bg-white/10 rounded-lg"></div>
                                    <div className="h-4 w-1/2 bg-white/5 rounded-lg"></div>
                                </div>

                                {/* Instructions Skeleton */}
                                <div className="space-y-4">
                                    <div className="h-4 w-32 bg-white/10 rounded"></div>
                                    <div className="space-y-3">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="flex gap-3">
                                                <div className="size-4 bg-white/10 rounded-full shrink-0"></div>
                                                <div className="h-3 w-full bg-white/5 rounded"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                
                                {/* Tip Skeleton */}
                                <div className="h-16 bg-white/5 rounded-xl border border-white/5"></div>

                                {/* Volume Control Skeleton */}
                                <div className="h-28 bg-white/5 rounded-2xl border border-white/5"></div>

                                {/* Contraindications Skeleton */}
                                <div className="h-24 bg-white/5 rounded-xl border border-white/5"></div>
                            </div>
                        </div>
                    ) : (
                        /* Content */
                        <>
                            {/* Modal Header / Video Player */}
                            <div className="relative h-56 shrink-0 bg-black">
                                {selectedExercise.video ? (
                                    <>
                                        <video 
                                            src={selectedExercise.video} 
                                            className="absolute inset-0 w-full h-full object-cover"
                                            controls
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                        />
                                        <button 
                                            onClick={handleCloseModal}
                                            className="absolute top-4 right-4 z-10 size-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                                        >
                                            <span className="material-symbols-outlined">close</span>
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <div className="absolute inset-0 bg-cover bg-center animate-fade-in" style={{ backgroundImage: `url("${selectedExercise.image}")` }}></div>
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center group cursor-pointer animate-fade-in">
                                            <div className="size-16 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center transition-transform group-hover:scale-110">
                                                <span className="material-symbols-outlined text-4xl text-white ml-1">play_arrow</span>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={handleCloseModal}
                                            className="absolute top-4 right-4 size-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                                        >
                                            <span className="material-symbols-outlined">close</span>
                                        </button>
                                    </>
                                )}
                            </div>

                            <div className="p-6 space-y-6 animate-fade-in">
                                {/* Title & Stats */}
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${
                                            selectedExercise.category === 'STRENGTH' ? 'bg-primary text-background-dark' :
                                            selectedExercise.category === 'CARDIO' ? 'bg-blue-500 text-white' : 'bg-accent-green text-background-dark'
                                        }`}>
                                            {selectedExercise.category}
                                        </span>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{selectedExercise.difficulty}</span>
                                    </div>
                                    <h2 className="text-3xl font-black text-white leading-none uppercase italic mb-1">{selectedExercise.name}</h2>
                                    <p className="text-sm text-gray-400 font-medium">Zona Objetivo: <span className="text-white">{selectedExercise.target}</span></p>
                                </div>

                                {/* Instructions */}
                                <div>
                                    <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-base">format_list_numbered</span>
                                        Ejecución Técnica
                                    </h3>
                                    <ul className="space-y-3">
                                        {selectedExercise.instructions.map((step, idx) => (
                                            <li key={idx} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                                                <span className="text-primary font-bold">{idx + 1}.</span>
                                                {step}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Pro Tip */}
                                <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4">
                                    <h3 className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mb-1 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm">lightbulb</span>
                                        Tip Elite
                                    </h3>
                                    <p className="text-xs text-blue-100/80 leading-relaxed italic">
                                        "{selectedExercise.tips}"
                                    </p>
                                </div>
                                
                                {/* Volume Config */}
                                <div className="bg-surface-card border border-white/5 rounded-2xl p-4">
                                    <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-base">tune</span>
                                        Configurar Volumen
                                    </h3>
                                    <div className="flex gap-4">
                                        {/* Sets */}
                                        <div className="flex-1 bg-background-dark/50 rounded-xl p-3 border border-white/5 flex flex-col items-center">
                                             <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-1">Series</span>
                                             <div className="flex items-center gap-3 w-full justify-between px-2">
                                                <button 
                                                    onClick={() => setCustomSets(prev => Math.max(1, prev - 1))}
                                                    className="size-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors active:scale-90"
                                                >
                                                    <span className="material-symbols-outlined text-base">remove</span>
                                                </button>
                                                <span className="text-xl font-black text-white">{customSets}</span>
                                                <button 
                                                    onClick={() => setCustomSets(prev => Math.min(10, prev + 1))}
                                                    className="size-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors active:scale-90"
                                                >
                                                    <span className="material-symbols-outlined text-base">add</span>
                                                </button>
                                             </div>
                                        </div>

                                        {/* Reps */}
                                        <div className="flex-1 bg-background-dark/50 rounded-xl p-3 border border-white/5 flex flex-col items-center">
                                             <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-1">
                                                {selectedExercise.sets.toLowerCase().includes('min') ? 'Minutos' : 'Reps'}
                                             </span>
                                             <div className="flex items-center gap-3 w-full justify-between px-2">
                                                <button 
                                                    onClick={() => setCustomReps(prev => Math.max(1, prev - 1))}
                                                    className="size-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors active:scale-90"
                                                >
                                                    <span className="material-symbols-outlined text-base">remove</span>
                                                </button>
                                                <span className="text-xl font-black text-white">{customReps}</span>
                                                <button 
                                                    onClick={() => setCustomReps(prev => prev + 1)}
                                                    className="size-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors active:scale-90"
                                                >
                                                    <span className="material-symbols-outlined text-base">add</span>
                                                </button>
                                             </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Contraindications */}
                                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                                    <h3 className="text-red-400 font-bold uppercase tracking-widest text-[10px] mb-1 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm">warning</span>
                                        Precaución
                                    </h3>
                                    <p className="text-xs text-red-200/80 leading-relaxed">
                                        {selectedExercise.contraindications}
                                    </p>
                                </div>
                            </div>

                            {/* Footer Action */}
                            <div className="p-4 border-t border-white/5 bg-surface-card sticky bottom-0">
                                <button 
                                    onClick={handleAddToRoutine}
                                    className={`w-full py-3 font-black uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 ${
                                        isAdded 
                                        ? 'bg-accent-green hover:bg-green-400 text-background-dark shadow-accent-green/20' 
                                        : 'bg-primary hover:bg-orange-600 text-background-dark shadow-primary/20'
                                    }`}
                                >
                                    <span className="material-symbols-outlined">
                                        {isAdded ? 'check_circle' : 'add_circle'}
                                    </span>
                                    {isAdded ? 'Añadido' : 'Añadir a Rutina'}
                                </button>
                            </div>
                        </>
                    )}

                </div>
            </div>
        )}
    </div>
  );
};