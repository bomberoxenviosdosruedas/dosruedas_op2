
'use client';

import React from 'react';

export default function ContactHero() {
  return (
    <section className="bg-slate-900 py-20 md:py-32 relative overflow-hidden">
      {/* Micro-gradiente decorativo */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -mr-64 -mt-32" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -ml-64 -mb-32" />
      
      <div className="container mx-auto px-4 relative z-10 text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-headline font-bold text-white tracking-tighter animate-fade-in">
          Contacto <span className="text-accent italic">Comercial</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium animate-fade-in" style={{ animationDelay: '0.1s' }}>
          ¿Listo para escalar tu negocio? Hablá con un asesor logístico y diseñemos un esquema tarifario a tu medida.
        </p>
      </div>
    </section>
  );
}
