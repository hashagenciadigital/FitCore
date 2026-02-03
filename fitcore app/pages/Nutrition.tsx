import React, { useState } from 'react';

export const Nutrition: React.FC = () => {
  const [budget, setBudget] = useState<'Modesto' | 'Regular' | 'Alto'>('Regular');
  const [reminders, setReminders] = useState<Record<string, boolean>>({
      creatine: false,
      magnesium: false,
      omega3: false
  });

  const toggleReminder = (id: string) => {
      setReminders(prev => ({
          ...prev,
          [id]: !prev[id]
      }));
  };

  const supplements = [
      { id: 'creatine', name: 'Creatina Monohidrato', time: 'Post-Entreno', dose: '5g', icon: 'flash_on', color: 'text-primary' },
      { id: 'magnesium', name: 'Glicinato de Magnesio', time: 'Pre-Sueño (30 min)', dose: '400mg', icon: 'bedtime', color: 'text-purple-400' },
      { id: 'omega3', name: 'Omega-3 (EPA/DHA)', time: 'Con Desayuno', dose: '2g', icon: 'water_drop', color: 'text-blue-400' }
  ];

  return (
    <div className="pb-32 animate-fade-in px-6 pt-6">
       <header className="mb-8">
            <h1 className="text-2xl font-black tracking-tight text-white uppercase italic">
                Nutrición <span className="text-primary">Inteligente</span>
            </h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.15em]">
                Optimización de macros y longevidad
            </p>
       </header>

       {/* Budget Toggle */}
       <div className="flex p-1 bg-surface-card border border-white/5 rounded-2xl mb-8">
            {['Modesto', 'Regular', 'Alto'].map((b) => (
                <button
                    key={b}
                    onClick={() => setBudget(b as any)}
                    className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
                        budget === b 
                        ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                        : 'text-gray-500 hover:text-white'
                    }`}
                >
                    {b}
                </button>
            ))}
       </div>

       {/* Supplement Reminders */}
       <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-white">
                    <span className="material-symbols-outlined text-sm">notifications_active</span>
                    <h2 className="font-black text-sm uppercase tracking-[0.2em]">Cronograma Suplementos</h2>
                </div>
                <span className="text-[9px] bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-400 font-bold uppercase tracking-wider">
                    {Object.values(reminders).filter(Boolean).length} Activos
                </span>
            </div>

            <div className="space-y-3">
                {supplements.map((supp) => (
                    <div key={supp.id} className="bg-surface-card border border-white/5 rounded-xl p-4 flex items-center justify-between group hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className={`size-10 rounded-full bg-white/5 flex items-center justify-center ${supp.color}`}>
                                <span className="material-symbols-outlined">{supp.icon}</span>
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-sm leading-tight">{supp.name}</h3>
                                <div className="flex gap-2 mt-1">
                                    <span className="text-[10px] text-gray-400 font-medium bg-white/5 px-1.5 rounded">{supp.time}</span>
                                    <span className={`text-[10px] font-bold ${supp.color}`}>{supp.dose}</span>
                                </div>
                            </div>
                        </div>
                        
                        <button 
                            onClick={() => toggleReminder(supp.id)}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${
                                reminders[supp.id] ? 'bg-accent-green' : 'bg-white/10'
                            }`}
                        >
                            <div className={`absolute top-1 left-1 size-4 rounded-full bg-white shadow transition-transform duration-300 ${
                                reminders[supp.id] ? 'translate-x-6' : 'translate-x-0'
                            }`}></div>
                        </button>
                    </div>
                ))}
            </div>
       </section>

       {/* Meals */}
       <section className="space-y-5 mb-8">
            <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined material-symbols-filled text-sm">bolt</span>
                <h2 className="font-black text-sm uppercase tracking-[0.2em] text-white">Plan Sugerido</h2>
            </div>
            
            <div className="space-y-4">
                {[
                    { type: 'Desayuno', title: 'Yogur Griego & Frutas', desc: 'Yogur sin azúcar + Granola + Frutos rojos', icon: 'restaurant' },
                    { type: 'Almuerzo', title: 'Pollo a la Plancha', desc: '150g Pechuga + Quinoa + Ensalada verde', icon: 'fitness_center' },
                    { type: 'Cena', title: 'Wrap de Pavo', desc: 'Tortilla integral + Jamón de pavo + Queso fresco', icon: 'nights_stay' }
                ].map((meal, i) => (
                    <div key={i} className="p-5 bg-surface-card border border-white/5 rounded-3xl group hover:border-primary/30 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-black tracking-[0.2em] text-primary uppercase">{meal.type}</span>
                            <span className="material-symbols-outlined text-gray-600 text-sm">{meal.icon}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white">{meal.title}</h3>
                        <p className="text-sm text-gray-400 mt-1">{meal.desc}</p>
                    </div>
                ))}
            </div>
       </section>

       {/* Bio Hack */}
       <section className="p-6 bg-accent-green/5 border border-accent-green/20 rounded-3xl relative overflow-hidden mb-8">
            <div className="flex items-center gap-2 mb-3 text-accent-green">
                <span className="material-symbols-outlined material-symbols-filled">eco</span>
                <h3 className="font-black text-sm uppercase tracking-widest">Intercambio Bio Natural</h3>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed font-medium relative z-10">
                Si no quieres usar suplementos industriales, prueba esto: Sustituye la proteína en polvo por 4 claras de huevo o 100g de requesón magro.
            </p>
       </section>

       {/* Quick Question */}
       <div className="bg-surface-card border border-white/5 rounded-[2rem] p-5">
            <div className="flex gap-4 mb-4">
                <div className="size-10 bg-primary rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                     <span className="material-symbols-outlined text-white">auto_awesome</span>
                </div>
                <div>
                    <p className="text-sm text-gray-200">¿Dudas sobre la <span className="text-primary font-bold">creatina</span> hoy?</p>
                </div>
            </div>
            <div className="flex gap-2">
                 <input className="w-full bg-background-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary" placeholder="Preguntar..." />
                 <button className="size-12 rounded-xl bg-primary flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">send</span>
                 </button>
            </div>
       </div>
    </div>
  );
};