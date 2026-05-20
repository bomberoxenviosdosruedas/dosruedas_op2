
'use client';

import React from 'react';

export default function SocialHero() {
  return (
    <section className="bg-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-slate-900 tracking-tighter">
            Comunidad <span className="text-accent italic">DosRuedas</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
            Conectate con nuestra red logística. Seguí nuestro día a día, novedades y casos de éxito corporativo en Mar del Plata.
          </p>
        </div>
      </div>
    </section>
  );
}
