import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown, ShieldCheck, Zap } from 'lucide-react';

export default function HeroAnimado() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] -mr-64 -mt-32" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-slate-200/20 rounded-full blur-[120px] -ml-64 -mb-32" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white mb-10 animate-fade-in shadow-2xl shadow-slate-900/20">
          <Zap className="h-4 w-4 text-amber-400 fill-amber-400" />
          <span className="text-xs font-black uppercase tracking-[0.2em]">Mensajería & Delivery Confiable</span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-headline font-bold text-slate-900 mb-10 tracking-tighter animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Envíos <span className="text-amber-500 italic relative">
            DosRuedas
            <span className="absolute -bottom-2 left-0 w-full h-2 bg-amber-200 -z-10 rounded-full opacity-50" />
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 mb-14 max-w-2xl mx-auto leading-relaxed font-medium animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Tu solución integral de logística urbana en Mar del Plata. Conectamos tu negocio con tus clientes de forma rápida, segura y económica.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Link href="/cotizar">
            <Button size="lg" className="bg-amber-500 text-slate-900 hover:bg-slate-900 hover:text-white h-20 px-12 text-xl font-black rounded-[2rem] shadow-2xl shadow-amber-500/30 transition-all hover:scale-105 active:scale-95 group">
              COTIZAR ENVÍO
              <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <div className="flex items-center gap-3 text-slate-500 font-bold uppercase text-xs tracking-widest px-6 py-3 border-2 border-slate-100 rounded-2xl">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span>100% Asegurado</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-200">
        <ChevronDown className="h-10 w-10" />
      </div>
    </section>
  );
}