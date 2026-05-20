
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, ShieldCheck, Activity, CloudRain, CheckCircle2, ShoppingCart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function EnviosFlexPage() {
  const flexImg = PlaceHolderImages.find(img => img.id === 'hero-delivery');

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 border border-blue-100 mb-2">
              <ShoppingCart className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">E-Commerce Expert</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-slate-900 leading-tight">
              ENVÍOS FLEX MERCADOLIBRE: <span className="text-accent italic">POTENCIÁ TU REPUTACIÓN</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Somos expertos en la logística de MercadoLibre. Optimizamos tus entregas Same-Day para que tu medidor siempre esté en verde.
            </p>
            <div className="flex flex-wrap gap-4">
               <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-none px-4 py-2 text-sm font-bold flex items-center gap-2">
                <CloudRain className="h-4 w-4" />
                Recargo por lluvia: SOLO 30% para clientes Flex
              </Badge>
            </div>
            <div className="flex gap-4 pt-4">
              <Link href="/contacto">
                <Button size="lg" className="bg-accent text-white hover:bg-accent/90 h-16 px-10 text-lg font-bold rounded-2xl shadow-xl shadow-accent/20">
                  CONECTAR MI TIENDA FLEX
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative group animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-blue-500/10 rounded-[3rem] rotate-3 transition-transform group-hover:rotate-1" />
            <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image
                src={flexImg?.imageUrl || 'https://picsum.photos/seed/flex/800/600'}
                alt="MercadoLibre Flex"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-ai-hint="delivery motorbike city"
              />
            </div>
          </div>
        </div>

        {/* Niveles Corporativos */}
        <div className="py-24">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-accent">Tu crecimiento, nuestra meta</h2>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-slate-900">TABLA DE SEGMENTACIÓN</h2>
          </div>

          <Tabs defaultValue="nivel1" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 h-20 bg-white shadow-lg rounded-2xl p-2 mb-12">
              <TabsTrigger value="nivel1" className="rounded-xl font-bold data-[state=active]:bg-slate-900 data-[state=active]:text-white">Nivel 1</TabsTrigger>
              <TabsTrigger value="nivel2" className="rounded-xl font-bold data-[state=active]:bg-slate-900 data-[state=active]:text-white">Nivel 2</TabsTrigger>
              <TabsTrigger value="nivel3" className="rounded-xl font-bold data-[state=active]:bg-slate-900 data-[state=active]:text-white">Nivel 3</TabsTrigger>
            </TabsList>
            
            <TabsContent value="nivel1">
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                <CardContent className="p-12 md:p-16 space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="bg-slate-100 p-4 rounded-2xl"><Package className="h-8 w-8 text-slate-500" /></div>
                    <div>
                      <h3 className="text-3xl font-bold">De 1 a 4 envíos</h3>
                      <p className="text-slate-500 font-medium">Ideal para quienes inician en el mundo de Flex.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                      <span className="font-semibold text-slate-700">Retiro sin costo</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                      <span className="font-semibold text-slate-700">Etiquetado gratuito</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="nivel2">
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                <CardContent className="p-12 md:p-16 space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="bg-blue-50 p-4 rounded-2xl"><Activity className="h-8 w-8 text-blue-500" /></div>
                    <div>
                      <h3 className="text-3xl font-bold">Más de 5 envíos diarios</h3>
                      <p className="text-slate-500 font-medium">Beneficios de prioridad y soporte dedicado.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl">
                      <CheckCircle2 className="h-5 w-5 text-blue-500" />
                      <span className="font-semibold text-slate-700">Prioridad en ruteo</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl">
                      <CheckCircle2 className="h-5 w-5 text-blue-500" />
                      <span className="font-semibold text-slate-700">Soporte por WhatsApp directo</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="nivel3">
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-slate-900 text-white">
                <CardContent className="p-12 md:p-16 space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="bg-accent p-4 rounded-2xl"><ShieldCheck className="h-8 w-8 text-slate-900" /></div>
                    <div>
                      <h3 className="text-3xl font-bold text-white">Más de 10 envíos (Grandes Cuentas)</h3>
                      <p className="text-slate-400 font-medium">Solución logística avanzada y recolección programada a medida.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                      <span className="font-semibold">Account Manager exclusivo</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                      <span className="font-semibold">Dashboard de analítica avanzada</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
