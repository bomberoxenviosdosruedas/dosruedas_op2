
'use client';

import React from 'react';
import ContactHero from '@/components/contact/contact-hero';
import ContactInfo from '@/components/contact/contact-info';
import ContactForm from '@/components/contact/contact-form';
import BusinessHours from '@/components/contact/business-hours';
import ContactMap from '@/components/contact/contact-map';

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <ContactHero />
      
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Columna Izquierda: Info y Formulario */}
            <div className="lg:col-span-7 space-y-12">
              <ContactForm />
              <BusinessHours />
            </div>

            {/* Columna Derecha: Contacto Directo y Mapa */}
            <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
              <ContactInfo />
              <ContactMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
