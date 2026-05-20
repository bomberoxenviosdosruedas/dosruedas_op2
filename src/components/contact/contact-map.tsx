
'use client';

import React from 'react';

export default function ContactMap() {
  // Coordenadas aproximadas de zona comercial centro de Mar del Plata
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3143.6826646849887!2d-57.552638824104925!3d-37.99616887193026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584d9426f497f1f%3A0x6b810167c1e5a59!2sMar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar";

  return (
    <div className="w-full aspect-square md:aspect-video lg:aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group relative">
      <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors z-10 pointer-events-none" />
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="grayscale group-hover:grayscale-0 transition-all duration-700"
      />
      <div className="absolute bottom-6 left-6 right-6 z-20">
        <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Zona de Cobertura</p>
          <p className="text-xs font-bold text-slate-900">Operamos en todo el ejido urbano de Mar del Plata y alrededores.</p>
        </div>
      </div>
    </div>
  );
}
