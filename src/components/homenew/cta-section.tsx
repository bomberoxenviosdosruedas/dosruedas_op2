import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle, FileText } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center shadow-2xl">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-10">
            <h2 className="text-3xl md:text-6xl font-headline font-bold text-white tracking-tighter leading-tight">
              ¿LISTO PARA ESCALAR LA LOGÍSTICA DE TU E-COMMERCE?
            </h2>
            <p className="text-slate-400 text-lg md:text-xl font-medium">
              Olvidate de la gestión de paquetes y enfocate en vender más. Dejá la distribución urbana en manos de expertos.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <Link href="https://wa.me/5492231234567" target="_blank">
                <Button size="lg" className="bg-primary text-slate-900 hover:bg-white h-16 px-10 text-lg font-bold rounded-2xl w-full sm:w-auto">
                  <MessageCircle className="mr-2 h-6 w-6" />
                  CONTACTANOS POR WHATSAPP
                </Button>
              </Link>
              <Link href="/servicios">
                <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 h-16 px-10 text-lg font-bold rounded-2xl w-full sm:w-auto">
                  <FileText className="mr-2 h-6 w-6" />
                  VER TARIFAS 2026
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}