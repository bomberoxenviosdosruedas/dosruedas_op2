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
    { name: 'Nosotros', href: '/nosotros/sobre-nosotros' },
    { name: 'Contacto', href: '/contacto' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white/80 backdrop-blur-lg shadow-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-amber-500 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-amber-500/20">
            <Bike className="h-6 w-6 text-slate-900" />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tighter text-slate-900">
            Envíos <span className="text-amber-600 italic">DosRuedas</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-sm font-bold text-slate-600 hover:text-amber-600 transition-colors uppercase tracking-wider"
            >
              {link.name}
            </Link>
          ))}
          <Link href="/cotizar">
            <Button className="bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-900 font-bold px-8 rounded-2xl h-12 shadow-xl shadow-slate-900/10 transition-all">
              COTIZAR
            </Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <Link href="tel:+5492236602699">
            <Button size="icon" variant="ghost" className="text-amber-600">
              <Phone className="h-5 w-5" />
            </Button>
          </Link>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-900 p-2">
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[70px] bg-white z-40 p-8 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-2xl font-bold text-slate-900 border-b border-slate-50 pb-4 flex justify-between items-center group"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
                <Bike className="h-5 w-5 text-amber-500 opacity-0 group-hover:opacity-100 transition-all" />
              </Link>
            ))}
            <Link href="/cotizar" onClick={() => setIsMenuOpen(false)} className="pt-4">
              <Button className="w-full bg-amber-500 text-slate-900 text-lg h-16 font-bold rounded-2xl shadow-xl shadow-amber-500/20">
                COTIZAR ENVÍO
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}