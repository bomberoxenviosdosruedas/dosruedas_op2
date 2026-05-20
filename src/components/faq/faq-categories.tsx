
'use client';

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Info } from 'lucide-react';

const faqs = {
  general: [
    { q: "¿En qué zonas de Mar del Plata operan?", a: "Operamos en todo el ejido urbano de Mar del Plata, incluyendo zonas periféricas como Sierra de los Padres y Santa Clara del Mar con tarifas diferenciales." },
    { q: "¿Qué tipos de vehículos utilizan?", a: "Contamos con una flota diversa de motos para envíos rápidos y utilitarios ligeros para bultos de mayor tamaño o ruteo masivo." }
  ],
  pagos: [
    { q: "¿Cuáles son los medios de pago aceptados?", a: "Aceptamos efectivo, transferencias bancarias, Mercado Pago y para clientes corporativos contamos con facturación mensual (cuenta corriente)." },
    { q: "¿Los precios incluyen IVA?", a: "Todas nuestras cotizaciones en el sitio web son finales. Emitimos Factura A y B según la necesidad del cliente." }
  ],
  proceso: [
    { 
      q: "¿Qué sucede si el destinatario no está presente o rechaza el producto?", 
      a: "Si tu comprador rechaza el producto en el domicilio, la devolución del paquete a tu tienda o local se realiza totalmente SIN CARGO.",
      highlight: true
    },
    { q: "¿Puedo realizar el seguimiento de mi envío?", a: "Sí, todos nuestros envíos cuentan con seguimiento por GPS en tiempo real que se comparte vía WhatsApp al momento del retiro." }
  ]
};

export default function FaqCategories() {
  return (
    <section className="py-12 bg-slate-50 pb-24">
      <div className="container mx-auto px-4">
        <Tabs defaultValue="general" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 h-16 bg-white shadow-sm border border-slate-100 rounded-2xl p-2 mb-12">
            <TabsTrigger value="general" className="rounded-xl font-bold text-xs uppercase tracking-widest">Servicios</TabsTrigger>
            <TabsTrigger value="pagos" className="rounded-xl font-bold text-xs uppercase tracking-widest">Precios</TabsTrigger>
            <TabsTrigger value="proceso" className="rounded-xl font-bold text-xs uppercase tracking-widest">Proceso</TabsTrigger>
          </TabsList>
          
          <TabsContent value="general" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.general.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white border-none rounded-2xl px-6 shadow-sm">
                  <AccordionTrigger className="text-left font-bold text-slate-900 hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-slate-500 leading-relaxed pb-6">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>

          <TabsContent value="pagos" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.pagos.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white border-none rounded-2xl px-6 shadow-sm">
                  <AccordionTrigger className="text-left font-bold text-slate-900 hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-slate-500 leading-relaxed pb-6">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>

          <TabsContent value="proceso" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.proceso.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className={`border-none rounded-2xl px-6 shadow-sm ${faq.highlight ? 'bg-accent/5 ring-1 ring-accent/20' : 'bg-white'}`}>
                  <AccordionTrigger className="text-left font-bold text-slate-900 hover:no-underline">
                    <span className="flex items-center gap-2">
                      {faq.highlight && <Info className="h-4 w-4 text-accent shrink-0" />}
                      {faq.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed pb-6 font-medium">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
