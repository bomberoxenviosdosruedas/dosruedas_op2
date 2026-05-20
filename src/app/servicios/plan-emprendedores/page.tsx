
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Warehouse, Box, LineChart, CreditCard, ChevronRight, ShoppingBag, Heart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function PlanEmprendedoresPage() {
  const entrepreneurImg = PlaceHolderImages.find(img => img.id === 'entrepreneurs');

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8 animate-fade-in">
            <Badge className="bg-purple-100 text-purple-600 hover:bg-purple-100 border-none px-4 py-1 text-xs font-bold uppercase tracking-widest">
              Logística B2B
            </Badge>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-slate-900 leading-tight">
              E-COMMERCE & 3PL: <span className="text-accent italic">SOLUCIONES INTEGRALES</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Tercerización y cuentas corrientes. Más que un envío, somos tu depósito. Soluciones escalables para PyMEs con facturación mensual centralizada.
            </p>
            <div className="flex gap-4">
              <Link href="/contacto">
                <Button size="lg" className="bg-accent text-white hover:bg-accent/90 h-16 px-10 text-lg font-bold rounded-2xl shadow-xl shadow-accent/20">
                  REGISTRAR MI TIENDA
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative group animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-accent/10 rounded-[3rem] rotate-3 transition-transform group-hover:rotate-1" />
            <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image
                src={entrepreneurImg?.imageUrl || 'https://picsum.photos/seed/business/800/600'}
                alt="Entrepreneur Logistics"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-ai-hint="small business packing"
              />
            </div>
          </div>
        </div>

        {/* Beneficios B2B */}
        <div className="py-24">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-slate-900 mb-4 tracking-tighter uppercase">Beneficios Corporativos</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: <Warehouse />,
                title: "Almacenamiento Integrado",
                desc: "Guardamos tus productos en nuestras instalaciones seguras. Olvidate de alquilar depósitos costosos."
              },
              {
                icon: <Box />,
                title: "Picking & Packing Profesional",
                desc: "Preparamos tus pedidos con los más altos estándares de calidad y seguridad."
              },
              {
                icon: <LineChart />,
                title: "Control de Stock en Tiempo Real",
                desc: "Dashboard avanzado para que siempre sepas cuánto inventario tenés disponible."
              },
              {
                icon: <CreditCard />,
                title: "Gestión de Cuentas Corrientes",
                desc: "Centralizamos tu facturación con cierres mensuales detallados para una administración simple."
              }
            ].map((benefit, idx) => (
              <Card key={idx} className="border-none shadow-sm hover:shadow-2xl transition-all duration-500 group overflow-hidden bg-white rounded-[2.5rem]">
                <CardContent className="p-12 flex items-start gap-8">
                  <div className="bg-slate-50 p-6 rounded-3xl text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 scale-110">
                    {React.cloneElement(benefit.icon as React.ReactElement, { className: "h-8 w-8" })}
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-slate-900 font-headline">{benefit.title}</h3>
                    <p className="text-slate-500 leading-relaxed font-medium">{benefit.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer CTA Section */}
        <div className="mt-20">
          <div className="bg-slate-900 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -ml-32 -mt-32" />
            <h2 className="text-3xl md:text-6xl font-headline font-bold text-white mb-10 leading-tight">
              IMPULSÁ TU NEGOCIO <br />AL <span className="text-accent">SIGUIENTE NIVEL</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Dejá la logística en manos de profesionales y dedicate a lo que mejor sabés hacer: vender y crear.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button size="lg" className="bg-accent text-white hover:bg-white hover:text-slate-900 h-16 px-12 text-lg font-bold rounded-2xl transition-all">
                SOLICITAR ASESORÍA
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-16 px-12 text-lg font-bold rounded-2xl">
                DESCARGAR BROCHURE
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
