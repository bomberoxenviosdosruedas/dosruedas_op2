
'use client';

import React from 'react';
import Image from 'next/image';

export default function WhoWeAre() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-slate-900 border border-primary/20">
              <span className="text-xs font-bold uppercase tracking-widest">Nuestra Esencia</span>
            </div>
            <h2 className="text-4xl font-headline font-bold text-slate-900 leading-tight">
              Tu aliado confiable en mensajería y delivery en Mar del Plata
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              Envíos DosRuedas se posiciona en el mercado como tu Partner Logístico Especializado. Entendemos que la eficiencia operativa en la entrega es el pilar fundamental de la experiencia del cliente final.
            </p>
            <p className="text-slate-500">
              Nacimos con la misión de profesionalizar el sector de mensajería urbana, integrando tecnología de ruteo avanzada con un equipo humano comprometido con la excelencia.
            </p>
          </div>
          <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-slate-50">
            <Image 
              src="https://picsum.photos/seed/about-team/800/600"
              alt="Equipo Envíos DosRuedas"
              fill
              className="object-cover"
              data-ai-hint="delivery team office"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
