
'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Zap, Eye } from 'lucide-react';

const values = [
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Seguridad",
    desc: "Protocolos estrictos de manejo de carga y seguros integrales para cada bulto transportado."
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Puntualidad",
    desc: "Compromiso inquebrantable con los horarios pactados. El tiempo de tu negocio es nuestra prioridad."
  },
  {
    icon: <Eye className="h-8 w-8" />,
    title: "Transparencia",
    desc: "Trazabilidad completa y comunicación honesta en cada etapa del proceso logístico."
  }
];

export default function CompanyValues() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-headline font-bold text-slate-900 uppercase tracking-tighter">Nuestros Valores</h2>
          <div className="w-20 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <Card key={i} className="border-none shadow-sm hover:-translate-y-2 transition-all duration-300 rounded-[2rem] overflow-hidden group">
              <CardContent className="p-10 text-center space-y-6">
                <div className="w-16 h-16 bg-white shadow-inner rounded-2xl flex items-center justify-center mx-auto text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-500">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
