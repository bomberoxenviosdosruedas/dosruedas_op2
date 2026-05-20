
import Link from 'next/link';
import { Bike, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 text-white">
            <div className="bg-primary p-1.5 rounded-lg">
              <Bike className="h-6 w-6 text-slate-900" />
            </div>
            <span className="font-headline text-xl font-bold tracking-tighter">DosRuedas <span className="text-primary">Flow</span></span>
          </Link>
          <p className="text-sm leading-relaxed">
            Revolucionando la logística urbana con entregas rápidas, seguras y económicas. Tu envío en manos expertas.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></Link>
            <Link href="#" className="hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
            <Link href="#" className="hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Servicios</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/servicios/express" className="hover:text-white transition-colors">Envío Express</Link></li>
            <li><Link href="/servicios/low-cost" className="hover:text-white transition-colors">Low-Cost 24h</Link></li>
            <li><Link href="/servicios/moto-fija" className="hover:text-white transition-colors">Mensajería Fija</Link></li>
            <li><Link href="/servicios/emprendedores" className="hover:text-white transition-colors">Plan Emprendedores</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Empresa</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="#" className="hover:text-white transition-colors">Sobre Nosotros</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Preguntas Frecuentes</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Trabajá con nosotros</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Términos y Condiciones</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contacto</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" /> +54 9 11 1234-5678</li>
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" /> hola@dosruedasflow.com</li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary" /> Av. Corrientes 1234, CABA</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-slate-800 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Envios DosRuedas. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
