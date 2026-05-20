import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown, ShieldCheck, Zap } from 'lucide-react';

export default function HeroAnimado() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-32" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -ml-64 -mb-32" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-100 shadow-sm mb-8 animate-fade-in">
          <Zap className="h-4 w-4 text-accent" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Mensajería & Delivery Confiable</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-headline font-bold text-slate-900 mb-8 tracking-tighter animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Envíos <span className="text-accent italic decoration-primary underline-offset-8">DosRuedas</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Tu solución integral de logística urbana en Mar del Plata. Conectamos tu negocio con tus clientes de forma rápida, segura y económica.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Link href="/cotizador">
            <Button size="lg" className="bg-primary text-slate-900 hover:bg-accent hover:text-white h-16 px-10 text-lg font-bold rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95">
              Cotizar Envío
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <ShieldCheck className="h-5 w-5 text-green-500" />
            <span>100% Asegurado</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-300">
        <ChevronDown className="h-8 w-8" />
      </div>
    </section>
  );
}