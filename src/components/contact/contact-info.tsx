
'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, ShieldAlert, MessageCircle } from 'lucide-react';

export default function ContactInfo() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hola, me gustaría obtener información comercial y un esquema tarifario para mi negocio...");
    window.open(`https://wa.me/5492236602699?text=${message}`, '_blank');
  };

  return (
    <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
      <CardContent className="p-10 space-y-8">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-slate-900 font-headline uppercase tracking-tighter">Envíos DosRuedas</h3>
          <p className="text-slate-500 font-medium">Atención inmediata y personalizada para empresas.</p>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4 group">
            <div className="p-3 bg-slate-50 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Teléfono Principal</p>
              <p className="text-slate-900 font-bold">223-660-2699</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="p-3 bg-slate-50 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Correo Electrónico</p>
              <p className="text-slate-900 font-bold">comercial@enviosdosruedas.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="p-3 bg-slate-50 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Base Operativa</p>
              <p className="text-slate-900 font-bold">Mar del Plata, Buenos Aires</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="p-3 bg-slate-50 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Soporte Técnico</p>
              <p className="text-slate-900 font-bold text-sm">Disponible 24/7 para cuentas corporativas</p>
            </div>
          </div>
        </div>

        <Button 
          onClick={handleWhatsAppClick}
          className="w-full h-16 bg-[#25D366] hover:bg-[#128C7E] text-white font-black text-lg rounded-2xl shadow-xl shadow-green-200 transition-all active:scale-95 flex gap-3"
        >
          <MessageCircle className="h-6 w-6" />
          Contactar por WhatsApp
        </Button>
      </CardContent>
    </Card>
  );
}
