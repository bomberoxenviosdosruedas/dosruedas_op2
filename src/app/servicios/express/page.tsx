
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Zap, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ExpressService() {
  const serviceImg = PlaceHolderImages.find(img => img.id === 'express-service');

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-accent border border-orange-200 mb-6">
              <Zap className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Urgencia Máxima</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">Servicio <span className="text-accent">Express</span></h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Cuando el tiempo es oro, nuestro Servicio Express es tu mejor aliado. Diseñado para entregas críticas que necesitan ser resueltas en minutos, no en horas.
            </p>
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-primary/20 p-1 rounded-full"><CheckCircle2 className="h-5 w-5 text-slate-900" /></div>
                <p className="text-slate-700">Retiro en menos de 15 minutos desde la solicitud.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-primary/20 p-1 rounded-full"><CheckCircle2 className="h-5 w-5 text-slate-900" /></div>
                <p className="text-slate-700">Entrega directa sin paradas intermedias.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-primary/20 p-1 rounded-full"><CheckCircle2 className="h-5 w-5 text-slate-900" /></div>
                <p className="text-slate-700">Notificación inmediata al momento de la entrega.</p>
              </div>
            </div>
            <Link href="/cotizador">
              <Button size="lg" className="bg-accent text-white hover:bg-accent/90 px-10 h-14 font-bold text-lg">
                Cotizar Envío Express
              </Button>
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
            <Image
              src={serviceImg?.imageUrl || ''}
              alt="Express Delivery"
              fill
              className="object-cover"
              data-ai-hint="delivery motorbike fast"
            />
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-[3rem] p-12 md:p-20">
          <h2 className="text-3xl font-headline mb-12 text-center">¿Cómo funciona?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="h-16 w-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">1. Solicitud</h3>
              <p className="text-slate-400">Ingresá origen y destino en nuestro cotizador y seleccioná "Express".</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">2. Retiro Veloz</h3>
              <p className="text-slate-400">El cadete más cercano recibe la alerta y se dirige al punto de origen de inmediato.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">3. Entrega Directa</h3>
              <p className="text-slate-400">Tu paquete viaja de forma exclusiva para llegar a destino en tiempo récord.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
