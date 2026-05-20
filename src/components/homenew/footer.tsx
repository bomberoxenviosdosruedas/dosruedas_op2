'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bike, Instagram, Facebook, MessageCircle, Mail, MapPin } from 'lucide-react';

export default function NewFooter() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#050810] text-slate-500 pt-32 pb-16 border-t border-white/[0.05]">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="space-y-8">
          <Link href="/" className="flex items-center gap-3 text-white group">
            <div className="bg-amber-500 p-2.5 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-amber-500/20">
              <Bike className="h-7 w-7 text-slate-950" />
            </div>
            <span className="font-headline text-3xl font-bold tracking-tighter uppercase">Envíos <span className="text-amber-500">DosRuedas</span></span>
          </Link>
          <p className="text-sm leading-relaxed max-w-xs font-medium text-slate-500 italic">
            "Tu solución confiable" en mensajería y logística urbana. Conectando Mar del Plata con eficiencia y seguridad absoluta.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="p-3 bg-white/[0.03] border border-white/[0.08] text-white rounded-lg hover:bg-amber-500 hover:text-slate-950 transition-all">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="#" className="p-3 bg-white/[0.03] border border-white/[0.08] text-white rounded-lg hover:bg-amber-500 hover:text-slate-950 transition-all">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="p-3 bg-white/[0.03] border border-white/[0.08] text-white rounded-lg hover:bg-amber-500 hover:text-slate-950 transition-all">
              <MessageCircle className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-black mb-10 uppercase text-[10px] tracking-[0.4em]">Logística</h4>
          <ul className="space-y-5 text-[10px] font-black uppercase tracking-widest">
            <li><Link href="/servicios/envios-express" className="hover:text-amber-500 transition-colors flex items-center gap-2 group">Express</Link></li>
            <li><Link href="/servicios/envios-lowcost" className="hover:text-amber-500 transition-colors flex items-center gap-2 group">LowCost</Link></li>
            <li><Link href="/servicios/enviosflex" className="hover:text-amber-500 transition-colors flex items-center gap-2 group">Flex MeLi</Link></li>
            <li><Link href="/servicios/plan-emprendedores" className="hover:text-amber-500 transition-colors flex items-center gap-2 group">Emprendedores</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black mb-10 uppercase text-[10px] tracking-[0.4em]">Navegación</h4>
          <ul className="space-y-5 text-[10px] font-black uppercase tracking-widest">
            <li><Link href="/" className="hover:text-amber-500 transition-colors">Inicio</Link></li>
            <li><Link href="/cotizar" className="hover:text-amber-500 transition-colors">Cotizador</Link></li>
            <li><Link href="/nosotros/sobre-nosotros" className="hover:text-amber-500 transition-colors">Nosotros</Link></li>
            <li><Link href="/nosotros/preguntas-frecuentes" className="hover:text-amber-500 transition-colors">Soporte</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black mb-10 uppercase text-[10px] tracking-[0.4em]">Corporativo</h4>
          <ul className="space-y-6 text-sm font-medium">
            <li className="flex items-start gap-4 group">
              <MapPin className="h-5 w-5 text-amber-500 shrink-0" />
              <span className="text-slate-400">Mar del Plata, Argentina.</span>
            </li>
            <li className="flex items-center gap-4 group">
              <Mail className="h-5 w-5 text-amber-500 shrink-0" />
              <span className="text-slate-400 text-xs">hola@enviosdosruedas.com</span>
            </li>
            <li className="flex items-center gap-4 group">
              <MessageCircle className="h-5 w-5 text-amber-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">WhatsApp</span>
                <span className="text-white font-bold text-xs">+54 9 223 660-2699</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pt-16 border-t border-white/5 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-800">
          &copy; {currentYear ?? 2024} Envíos DosRuedas &bull; Mar del Plata
        </p>
      </div>
    </footer>
  );
}
