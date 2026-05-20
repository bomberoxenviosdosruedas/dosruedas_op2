import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle, FileText } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="bg-white/[0.02] backdrop-blur-md border border-white/[0.05] rounded-2xl p-12 md:p-24 relative overflow-hidden text-center">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-10">
            <h2 className="text-3xl md:text-6xl font-headline font-bold text-white tracking-tighter leading-tight">
              ¿LISTO PARA ESCALAR LA LOGÍSTICA DE TU E-COMMERCE?
            </h2>
            <p className="text-slate-400 text-lg md:text-xl font-medium">
              Olvidate de la gestión de paquetes y enfocate en vender más. Dejá la distribución urbana en manos de expertos.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <Link href="https://wa.me/5492236602699" target="_blank">
                <Button size="lg" className="bg-amber-500 text-slate-950 hover:bg-amber-400 h-16 px-10 text-lg font-black rounded-lg w-full sm:w-auto shadow-lg shadow-amber-500/10 transition-all active:scale-95">
                  <MessageCircle className="mr-2 h-6 w-6" />
                  CONTACTO WHATSAPP
                </Button>
              </Link>
              <Link href="/servicios/envios-lowcost">
                <Button size="lg" variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 h-16 px-10 text-lg font-black rounded-lg w-full sm:w-auto transition-all active:scale-95">
                  <FileText className="mr-2 h-6 w-6" />
                  VER TARIFAS
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
