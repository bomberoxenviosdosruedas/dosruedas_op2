
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { TrendingUp, ShoppingBag, Truck, Heart, ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function EmprendedoresService() {
  const serviceImg = PlaceHolderImages.find(img => img.id === 'entrepreneurs');

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold mb-8 italic">Plan <span className="text-accent">Emprendedores</span></h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Sabemos que cada paquete es un sueño cumplido. Por eso creamos un servicio pensado específicamente para quienes están haciendo crecer su negocio.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <p className="text-3xl font-bold text-accent mb-1">-20%</p>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Descuento fijo</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <p className="text-3xl font-bold text-primary mb-1">∞ Envios</p>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Sin mínimo mensual</p>
              </div>
            </div>
            <Link href="/cotizador">
              <Button size="lg" className="bg-accent text-white hover:bg-accent/90 px-10 h-16 text-lg font-bold rounded-full">
                Registrar mi Tienda
              </Button>
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
            <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image
                src={serviceImg?.imageUrl || ''}
                alt="Entrepreneur packing"
                fill
                className="object-cover"
                data-ai-hint="small business packing"
              />
            </div>
          </div>
        </div>

        <div className="space-y-32">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8">
                <ShoppingBag className="h-8 w-8 text-blue-500" />
              </div>
              <h2 className="text-3xl font-headline font-bold mb-6">Integración con tu Tienda</h2>
              <p className="text-lg text-slate-600 mb-8">
                ¿Vendes por Instagram, WhatsApp o Tiendanube? Te facilitamos la vida con nuestra plataforma de gestión de envíos simplificada. Carga tus pedidos en segundos.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-medium"><Heart className="h-5 w-5 text-accent" /> Retiro a domicilio sin cargo</li>
                <li className="flex items-center gap-3 font-medium"><Heart className="h-5 w-5 text-accent" /> Cobro de contra-reembolso</li>
                <li className="flex items-center gap-3 font-medium"><Heart className="h-5 w-5 text-accent" /> Seguimiento para tus clientes</li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 bg-slate-100 aspect-video rounded-3xl flex items-center justify-center overflow-hidden">
               <Image 
                  src="https://picsum.photos/seed/shop/800/600" 
                  alt="Shop integration" 
                  width={800} 
                  height={600} 
                  className="object-cover h-full w-full"
                  data-ai-hint="online shop integration"
               />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
