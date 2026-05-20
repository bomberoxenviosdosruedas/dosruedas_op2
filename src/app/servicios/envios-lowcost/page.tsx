
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, CheckCircle2, ArrowRight, Zap, MapPin, Truck } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function EnviosLowCostPage() {
  const lowCostImg = PlaceHolderImages.find(img => img.id === 'low-cost-service');

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8 animate-fade-in">
            <Badge className="bg-emerald-100 text-emerald-600 hover:bg-emerald-100 border-none px-4 py-1 text-xs font-bold uppercase tracking-widest">
              Ahorro Inteligente
            </Badge>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-slate-900 leading-tight">
              ENVÍOS LOWCOST: <span className="text-primary italic">MÁXIMA RENTABILIDAD</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Variabilizá tus costos logísticos con nuestro servicio de ruteo masivo inteligente. La mejor tarifa de Mar del Plata sin sacrificar seguridad.
            </p>
            <div className="bg-white border-l-4 border-accent p-6 rounded-2xl shadow-sm">
              <p className="text-slate-900 font-bold text-lg">
                "Ingresá tus pedidos antes de las 13:00 hs y garantizamos entrega en el día."
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="/cotizar/lowcost">
                <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 h-16 px-10 text-lg font-bold rounded-2xl shadow-xl shadow-slate-200">
                  COTIZAR ENVÍO LOWCOST
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative group animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-primary/10 rounded-[3rem] -rotate-3 transition-transform group-hover:rotate-0" />
            <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image
                src={lowCostImg?.imageUrl || 'https://picsum.photos/seed/lowcost/800/600'}
                alt="Low Cost Delivery"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-ai-hint="delivery package economy"
              />
            </div>
          </div>
        </div>

        {/* Cómo funciona - Timeline */}
        <div className="py-24">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-headline font-bold text-slate-900 mb-4 uppercase tracking-tighter">Cómo funciona</h2>
            <p className="text-slate-500">Eficiencia algorítmica aplicada a cada kilómetro.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
             {/* Desktop Connector Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10" />
            
            {[
              { icon: <Zap />, label: "1. Carga del pedido", desc: "A través de nuestra App o Web antes de las 13:00hs." },
              { icon: <MapPin />, label: "2. Retiro unificado", desc: "Pasamos por tu local o depósito en una ventana horaria fija." },
              { icon: <Truck />, label: "3. Ruteo inteligente", desc: "Nuestro algoritmo agrupa envíos por zonas optimizadas." },
              { icon: <CheckCircle2 />, label: "4. Entrega en el día", desc: "Tus clientes reciben su paquete antes de finalizar la jornada." }
            ].map((step, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-all text-center space-y-4 border border-slate-100">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto text-slate-900">
                  {React.cloneElement(step.icon as React.ReactElement, { className: "h-8 w-8" })}
                </div>
                <h4 className="font-bold text-slate-900">{step.label}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Banner CTA */}
        <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-slate-900 relative z-10 uppercase tracking-tight">
            ¿TENÉS MÁS DE 20 ENVÍOS POR SEMANA?
          </h2>
          <p className="text-slate-800 text-lg md:text-xl font-medium relative z-10">
            Accedé a tarifas corporativas preferenciales y cuenta corriente.
          </p>
          <div className="relative z-10 flex justify-center">
            <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 h-16 px-12 text-lg font-bold rounded-2xl">
              HABLAR CON UN ASESOR <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
