
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Bike, Menu, X, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function OptimizedHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Express', href: '/servicios/envios-express' },
    { name: 'LowCost', href: '/servicios/envios-lowcost' },
    { name: 'Flex', href: '/servicios/enviosflex' },
    { name: 'Emprendedores', href: '/servicios/plan-emprendedores' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "glass-morphism py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
            <Bike className="h-6 w-6 text-slate-900" />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tighter text-slate-900">
            Envíos <span className="text-accent italic">DosRuedas</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link href="/cotizador">
            <Button className="bg-slate-900 text-white hover:bg-slate-800 font-bold px-6 rounded-full">
              Cotizar
            </Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <Link href="tel:+5492231234567">
            <Button size="icon" variant="ghost" className="text-accent">
              <Phone className="h-5 w-5" />
            </Button>
          </Link>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-900">
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[70px] bg-white z-40 p-6 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/cotizador" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-primary text-slate-900 text-lg h-14 font-bold rounded-2xl">
                Cotizar Envío
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
