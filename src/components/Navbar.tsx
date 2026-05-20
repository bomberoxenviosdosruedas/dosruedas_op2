
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Bike, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Bike className="h-6 w-6" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tighter">DosRuedas <span className="text-accent">Flow</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/servicios/express" className="text-sm font-medium hover:text-accent transition-colors">Express</Link>
          <Link href="/servicios/low-cost" className="text-sm font-medium hover:text-accent transition-colors">Low-Cost</Link>
          <Link href="/servicios/moto-fija" className="text-sm font-medium hover:text-accent transition-colors">Empresas</Link>
          <Link href="/servicios/emprendedores" className="text-sm font-medium hover:text-accent transition-colors">Emprendedores</Link>
          <Link href="/cotizador">
            <Button variant="default" className="font-semibold bg-accent text-accent-foreground hover:bg-accent/90">
              Cotizar Envío
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-border p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <Link href="/servicios/express" className="text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Servicio Express</Link>
          <Link href="/servicios/low-cost" className="text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Servicio Low-Cost</Link>
          <Link href="/servicios/moto-fija" className="text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Mensajería Fija</Link>
          <Link href="/servicios/emprendedores" className="text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Plan Emprendedores</Link>
          <Link href="/cotizador" onClick={() => setIsOpen(false)}>
            <Button className="w-full bg-accent text-accent-foreground">Cotizar Ahora</Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
