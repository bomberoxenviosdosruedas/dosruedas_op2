
'use client';

import React from 'react';

export default function AboutHero() {
  return (
    <section className="bg-slate-900 text-white py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-48 -mt-48" />
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-headline font-bold mb-6 tracking-tighter animate-fade-in">
          Sobre <span className="text-accent italic">Nosotros</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Conociendo el motor detrás de la logística más eficiente de Mar del Plata.
        </p>
      </div>
    </section>
  );
}
