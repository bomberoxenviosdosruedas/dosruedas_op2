
import Link from 'next/link';
import { Bike, Instagram, Facebook, MessageCircle, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function NewFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 text-white">
            <div className="bg-primary p-2 rounded-lg">
              <Bike className="h-6 w-6 text-slate-900" />
            </div>
            <span className="font-headline text-2xl font-bold tracking-tighter uppercase">Envíos DosRuedas</span>
          </Link>
          <p className="text-sm leading-relaxed max-w-xs">
            "tu solución confiable" en mensajería y logística urbana. Conectando Mar del Plata con eficiencia y seguridad.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="p-2 bg-slate-900 rounded-full hover:bg-primary hover:text-slate-900 transition-all">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="#" className="p-2 bg-slate-900 rounded-full hover:bg-primary hover:text-slate-900 transition-all">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="p-2 bg-slate-900 rounded-full hover:bg-primary hover:text-slate-900 transition-all">
              <MessageCircle className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Servicios</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/servicios/envios-express" className="hover:text-primary transition-colors flex items-center gap-2 group"><ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all" /> Envíos Express</Link></li>
            <li><Link href="/servicios/envios-lowcost" className="hover:text-primary transition-colors flex items-center gap-2 group"><ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all" /> Envíos LowCost</Link></li>
            <li><Link href="/servicios/enviosflex" className="hover:text-primary transition-colors flex items-center gap-2 group"><ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all" /> Envíos Flex (ML)</Link></li>
            <li><Link href="/servicios/plan-emprendedores" className="hover:text-primary transition-colors flex items-center gap-2 group"><ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all" /> Plan Emprendedores</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Navegación</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/" className="hover:text-primary transition-colors">Inicio</Link></li>
            <li><Link href="/cotizador" className="hover:text-primary transition-colors">Cotizador</Link></li>
            <li><Link href="/contacto" className="hover:text-primary transition-colors">Contacto</Link></li>
            <li><Link href="/vision" className="hover:text-primary transition-colors">Nosotros</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Contacto Directo</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3"><MapPin className="h-5 w-5 text-primary shrink-0" /> Mar del Plata, Buenos Aires</li>
            <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary shrink-0" /> hola@enviosdosruedas.com</li>
            <li className="flex items-center gap-3"><MessageCircle className="h-5 w-5 text-primary shrink-0" /> WhatsApp: +54 9 223 1234567</li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pt-12 border-t border-slate-900 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Envíos DosRuedas. Todos los derechos reservados. Mar del Plata, Argentina.</p>
      </div>
    </footer>
  );
}
