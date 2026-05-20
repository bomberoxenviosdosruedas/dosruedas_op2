
'use client';

import React from 'react';
import { Star } from 'lucide-react';

export default function FaqHero() {
  return (
    <section className="bg-slate-50 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-100 shadow-sm animate-fade-in">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-xs font-black text-slate-900">4.9 estrellas en Google Reviews</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-headline font-bold text-slate-900 tracking-tighter">
            Centro de <span className="text-accent italic">Soporte</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium">
            Resolvé tus dudas de forma inmediata y conocé nuestra operativa.
          </p>
        </div>
      </div>
    </section>
  );
}
