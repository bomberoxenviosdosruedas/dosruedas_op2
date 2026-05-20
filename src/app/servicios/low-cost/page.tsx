
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DollarSign, Clock, LayoutGrid, CheckCircle2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LowCostService() {
  const serviceImg = PlaceHolderImages.find(img => img.id === 'low-cost-service');

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 lg:order-1 relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
            <Image
              src={serviceImg?.imageUrl || ''}
              alt="Low Cost Delivery"
              fill
              className="object-cover"
              data-ai-hint="delivery package person"
            />
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-100 text-slate-900 border border-yellow-200 mb-6">
              <DollarSign className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Ahorro Inteligente</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6 italic">Servicio <span className="text-primary">Low-Cost</span></h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              La logística más eficiente para envíos que no requieren inmediatez absoluta. Optimizamos rutas para ofrecerte la tarifa más baja del mercado manteniendo la calidad de DosRuedas Flow.
            </p>
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-primary/20 p-1 rounded-full"><CheckCircle2 className="h-5 w-5 text-slate-900" /></div>
                <p className="text-slate-700">Entregas garantizadas en el mismo día (Same Day).</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-primary/20 p-1 rounded-full"><CheckCircle2 className="h-5 w-5 text-slate-900" /></div>
                <p className="text-slate-700">Tarifa fija por kilómetro más competitiva.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-primary/20 p-1 rounded-full"><CheckCircle2 className="h-5 w-5 text-slate-900" /></div>
                <p className="text-slate-700">Ideal para compras online y envíos no urgentes.</p>
              </div>
            </div>
            <Link href="/cotizador">
              <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 px-10 h-14 font-bold text-lg">
                Cotizar Envío Económico
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
            <LayoutGrid className="h-10 w-10 text-primary mb-6" />
            <h3 className="text-2xl font-bold mb-4 font-headline">Rutas Inteligentes</h3>
            <p className="text-slate-600">Nuestro algoritmo agrupa envíos por zonas, permitiendo que un mismo cadete realice múltiples entregas, bajando drásticamente el costo para vos.</p>
          </div>
          <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
            <Clock className="h-10 w-10 text-primary mb-6" />
            <h3 className="text-2xl font-bold mb-4 font-headline">Flexibilidad Horaria</h3>
            <p className="text-slate-600">Retiramos en una ventana horaria amplia para asegurar que siempre haya un conductor disponible al precio más bajo.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
