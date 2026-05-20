import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown, ShieldCheck, Zap } from 'lucide-react';

export default function HeroAnimado() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050810]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] -mr-64 -mt-32" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -ml-64 -mb-32" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-white mb-10 animate-fade-in backdrop-blur-sm">
          <Zap className="h-4 w-4 text-amber-500 fill-amber-500" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Mensajería & Delivery Confiable</span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-headline font-bold text-white mb-10 tracking-tighter animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Envíos <span className="text-amber-500 italic relative">
            DosRuedas
            <span className="absolute -bottom-2 left-0 w-full h-2 bg-amber-500/20 -z-10 rounded-full blur-sm" />
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 mb-14 max-w-2xl mx-auto leading-relaxed font-medium animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Tu solución integral de logística urbana en Mar del Plata. Conectamos tu negocio con tus clientes de forma rápida, segura y económica.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Link href="/cotizar">
            <Button size="lg" className="bg-amber-500 text-slate-950 hover:bg-amber-400 h-16 px-12 text-xl font-black rounded-lg shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all hover:scale-105 active:scale-95 group">
              COTIZAR ENVÍO
              <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <div className="flex items-center gap-3 text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] px-6 py-3 border border-white/5 rounded-lg bg-white/[0.02]">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span>100% Asegurado</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-800">
        <ChevronDown className="h-10 w-10" />
      </div>
    </section>
  );
}
