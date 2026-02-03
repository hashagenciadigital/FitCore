import React from 'react';

interface LandingProps {
  onStart: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background-dark">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 mix-blend-overlay"
        style={{
          backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCpbq9cR_GJw0aMdYtfuQrGL_2CAbDU0BVuRqmE3AUctNlz52zyDUqteaonuqj_sKbfTRwHESP6IwhrO8-4A9NGUDfRGYF1m_7pYo4EDnuYIvdW92-GYHbQ4UAHchzDYiKIo6nU6vkxTCFmuwNUJ5Xig-ICFJ71eaXdLJM5VQOzHgWv1Iu3aBzkCmZm6Ceqdk6N4xm6gLUdkQ3fFAyAZ497-nWH2duz3WoIEgE8qta79Dxw9Z60g30tfdqzyiZ1438SmfRDSG8siPY")`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background-dark" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-6 flex flex-col h-full justify-between py-12">
        <div className="flex justify-between items-center w-full">
            <h2 className="text-white text-xl font-bold uppercase tracking-widest">
                Fit<span className="text-primary">Core</span>
            </h2>
            <div className="px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white">v4.2.0 Elite</span>
            </div>
        </div>

        <div className="flex flex-col gap-6 mb-20">
             <span className="inline-block self-start px-3 py-1 bg-primary/20 border border-primary/50 text-primary text-xs font-bold uppercase tracking-widest rounded-full mb-2">
                Acceso Élite
            </span>
            <h1 className="text-5xl font-black leading-[0.9] tracking-tight font-display text-white">
                La Ciencia del <span className="text-primary italic">1%</span><br />en tu Bolsillo
            </h1>
            <p className="text-gray-300 text-base font-medium leading-relaxed max-w-xs">
                Entrenamiento, Nutrición y Longevidad respaldados por la Biblioteca Maestra de Expertos.
            </p>

            <div className="flex flex-col gap-4 mt-8">
                <button 
                    onClick={onStart}
                    className="group relative w-full h-14 bg-primary rounded-xl flex items-center justify-center overflow-hidden transition-transform active:scale-95 shadow-[0_0_20px_rgba(244,133,37,0.4)]"
                >
                    <span className="relative z-10 text-background-dark font-black uppercase tracking-wider text-lg">Comenzar Evolución</span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
                <button className="w-full h-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm active:bg-white/10 transition-colors">
                    <span className="text-white font-bold uppercase tracking-wider text-sm">Ya tengo cuenta</span>
                </button>
            </div>
        </div>

        <div className="flex justify-between items-end border-t border-white/10 pt-6">
            <div>
                <p className="text-2xl font-bold text-white">500+</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Expertos</p>
            </div>
            <div>
                <p className="text-2xl font-bold text-white">99%</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Precisión IA</p>
            </div>
            <div>
                <p className="text-2xl font-bold text-white">10k+</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Atletas</p>
            </div>
        </div>
      </div>
    </div>
  );
};