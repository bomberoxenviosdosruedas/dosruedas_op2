
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Zap } from 'lucide-react';

export default function NewsletterSignup() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -ml-32 -mt-32" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md rounded-[3rem] p-12 md:p-16 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-accent font-bold uppercase text-xs tracking-[0.3em]">
                <Zap className="h-4 w-4" /> Newsletter
              </div>
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-white tracking-tighter">
                Suscribite a nuestras <br />novedades logísticas
              </h2>
              <p className="text-slate-400 font-medium">
                Recibí promociones exclusivas y actualizaciones de servicios para tu negocio.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input 
                    placeholder="Tu correo electrónico..." 
                    className="h-14 pl-12 bg-white/10 border-white/10 text-white placeholder:text-slate-500 rounded-2xl focus:ring-accent"
                  />
                </div>
                <Button className="h-14 px-8 bg-accent text-slate-900 hover:bg-white font-black rounded-2xl transition-all">
                  SUSCRIBIRME
                </Button>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-center sm:text-left">
                * No hacemos spam. Solo info relevante.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
