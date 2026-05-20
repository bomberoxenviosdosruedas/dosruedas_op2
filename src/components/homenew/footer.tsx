import Link from 'next/link';
import { Bike, Instagram, Facebook, MessageCircle, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function NewFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-32 pb-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="space-y-8">
          <Link href="/" className="flex items-center gap-3 text-white group">
            <div className="bg-amber-500 p-2.5 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-amber-500/20">
              <Bike className="h-7 w-7 text-slate-900" />
            </div>
            <span className="font-headline text-3xl font-bold tracking-tighter uppercase">Envíos <span className="text-amber-500">DosRuedas</span></span>
          </Link>
          <p className="text-lg leading-relaxed max-w-xs font-medium text-slate-500 italic">
            "Tu solución confiable" en mensajería y logística urbana. Conectando Mar del Plata con eficiencia y seguridad absoluta.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-amber-500 hover:text-slate-900 transition-all shadow-lg">
              <Instagram className="h-6 w-6" />
            </Link>
            <Link href="#" className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-amber-500 hover:text-slate-900 transition-all shadow-lg">
              <Facebook className="h-6 w-6" />
            </Link>
            <Link href="#" className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-amber-500 hover:text-slate-900 transition-all shadow-lg">
              <MessageCircle className="h-6 w-6" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-black mb-10 uppercase text-xs tracking-[0.4em]">Soluciones Logísticas</h4>
          <ul className="space-y-5 text-sm font-bold uppercase tracking-widest">
            <li><Link href="/servicios/envios-express" className="hover:text-amber-500 transition-colors flex items-center gap-3 group"><ArrowRight className="h-4 w-4 text-amber-500 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" /> Envíos Express</Link></li>
            <li><Link href="/servicios/envios-lowcost" className="hover:text-amber-500 transition-colors flex items-center gap-3 group"><ArrowRight className="h-4 w-4 text-amber-500 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" /> Envíos LowCost</Link></li>
            <li><Link href="/servicios/enviosflex" className="hover:text-amber-500 transition-colors flex items-center gap-3 group"><ArrowRight className="h-4 w-4 text-amber-500 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" /> Envíos Flex (ML)</Link></li>
            <li><Link href="/servicios/plan-emprendedores" className="hover:text-amber-500 transition-colors flex items-center gap-3 group"><ArrowRight className="h-4 w-4 text-amber-500 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" /> Plan Emprendedores</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black mb-10 uppercase text-xs tracking-[0.4em]">Navegación</h4>
          <ul className="space-y-5 text-sm font-bold uppercase tracking-widest">
            <li><Link href="/" className="hover:text-amber-500 transition-colors">Inicio</Link></li>
            <li><Link href="/cotizar" className="hover:text-amber-500 transition-colors">Cotizador Smart</Link></li>
            <li><Link href="/nosotros/sobre-nosotros" className="hover:text-amber-500 transition-colors">Quiénes Somos</Link></li>
            <li><Link href="/nosotros/preguntas-frecuentes" className="hover:text-amber-500 transition-colors">Soporte FAQs</Link></li>
            <li><Link href="/contacto" className="hover:text-amber-500 transition-colors">Contacto Comercial</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black mb-10 uppercase text-xs tracking-[0.4em]">Atención Corporativa</h4>
          <ul className="space-y-6 text-base font-medium">
            <li className="flex items-start gap-4 group">
              <MapPin className="h-6 w-6 text-amber-500 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-slate-300">Mar del Plata, Buenos Aires, Argentina.</span>
            </li>
            <li className="flex items-center gap-4 group">
              <Mail className="h-6 w-6 text-amber-500 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-slate-300">hola@enviosdosruedas.com</span>
            </li>
            <li className="flex items-center gap-4 group">
              <MessageCircle className="h-6 w-6 text-amber-500 shrink-0 group-hover:scale-110 transition-transform" />
              <div className="flex flex-col">
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">WhatsApp Comercial</span>
                <span className="text-white font-bold">+54 9 223 660-2699</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pt-16 border-t border-slate-900 text-center">
        <p className="text-xs font-black uppercase tracking-[0.5em] text-slate-700">
          &copy; {new Date().getFullYear()} Envíos DosRuedas &bull; Logística Inteligente &bull; Mar del Plata
        </p>
      </div>
    </footer>
  );
}