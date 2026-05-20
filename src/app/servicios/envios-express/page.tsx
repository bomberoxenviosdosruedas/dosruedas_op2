
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Clock, CloudRain, Package, CheckCircle2, ChevronRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function EnviosExpressPage() {
  const expressImg = PlaceHolderImages.find(img => img.id === 'express-service');

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8 animate-fade-in">
            <Badge className="bg-amber-100 text-amber-600 hover:bg-amber-100 border-none px-4 py-1 text-xs font-bold uppercase tracking-widest">
              Urgencia Máxima
            </Badge>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-slate-900 leading-tight">
              ENVÍOS EXPRESS <span className="text-accent italic">INMEDIATOS</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              La solución premium para operaciones de alta criticidad horaria. Vos tenés el control total: elegí el rango exacto de entrega con certeza absoluta.
            </p>
            <div className="flex gap-4">
              <Link href="/cotizar/express">
                <Button size="lg" className="bg-accent text-white hover:bg-accent/90 h-16 px-10 text-lg font-bold rounded-2xl shadow-xl shadow-accent/20">
                  COTIZÁ TU ENVÍO EXPRESS
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative group animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-accent/10 rounded-[3rem] rotate-3 transition-transform group-hover:rotate-1" />
            <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image
                src={expressImg?.imageUrl || 'https://picsum.photos/seed/express/800/600'}
                alt="Express Delivery"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-ai-hint="fast delivery"
              />
            </div>
          </div>
        </div>

        {/* Condiciones Operativas */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-headline font-bold text-slate-900 mb-4 uppercase tracking-tighter">Condiciones Operativas Especiales</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="h-10 w-10 text-accent" />,
                title: "Tolerancia: 10 min en puerta",
                desc: "Evita demoras logísticas. Nuestro sistema optimiza cada segundo para cumplir con tu urgencia.",
                bg: "bg-white"
              },
              {
                icon: <CloudRain className="h-10 w-10 text-accent" />,
                title: "Recargo lluvia: 50%",
                desc: "Garantiza el seguro y cuidado de los cadetes en condiciones climáticas adversas. Priorizamos la seguridad.",
                bg: "bg-white"
              },
              {
                icon: <Package className="h-10 w-10 text-accent" />,
                title: "Bulto excedente: +$1.800",
                desc: "Parámetros: superior a 5kg o 40cm. Gestionamos paquetes de gran tamaño con equipamiento especial.",
                bg: "bg-white"
              }
            ].map((card, idx) => (
              <Card key={idx} className="border-none shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 rounded-[2rem] overflow-hidden">
                <CardContent className="p-10 text-center space-y-6">
                  <div className="bg-slate-50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-accent/10 transition-colors">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Proceso */}
        <div className="bg-slate-900 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -mr-48 -mt-48" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight">¿POR QUÉ ELEGIR <span className="text-accent italic">EXPRESS</span>?</h2>
              <p className="text-slate-400 text-lg">Cuando el tiempo es el factor determinante, eliminamos todas las variables de incertidumbre.</p>
              <ul className="space-y-4">
                {[
                  "Retiro en menos de 15 minutos",
                  "Rastreo en tiempo real punto a punto",
                  "Notificación de entrega instantánea",
                  "Prioridad sobre toda la flota operativa"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-bold">Solicitud</span>
                  <Badge variant="outline" className="text-accent border-accent uppercase text-[10px]">Paso 01</Badge>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-bold">Asignación Automática AI</span>
                  <Badge variant="outline" className="text-accent border-accent uppercase text-[10px]">Paso 02</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold">Entrega Certificada</span>
                  <Badge variant="outline" className="text-accent border-accent uppercase text-[10px]">Paso 03</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
