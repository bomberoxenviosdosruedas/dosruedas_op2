
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bike, Zap, DollarSign, Briefcase, TrendingUp, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-delivery');

  const services = [
    {
      title: "Servicio Express",
      desc: "Entregas en menos de 45 minutos. Ideal para urgencias y documentos.",
      icon: <Zap className="h-8 w-8 text-accent" />,
      link: "/servicios/express",
      color: "bg-orange-50"
    },
    {
      title: "Low-Cost",
      desc: "La opción más económica. Entregas programadas en el mismo día.",
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      link: "/servicios/low-cost",
      color: "bg-yellow-50"
    },
    {
      title: "Mensajería Fija",
      desc: "Cadetes exclusivos por jornada. Optimizá los envíos de tu empresa.",
      icon: <Briefcase className="h-8 w-8 text-blue-500" />,
      link: "/servicios/moto-fija",
      color: "bg-blue-50"
    },
    {
      title: "Plan Emprendedores",
      desc: "Tarifas preferenciales y logística integral para tu e-commerce.",
      icon: <TrendingUp className="h-8 w-8 text-green-500" />,
      link: "/servicios/emprendedores",
      color: "bg-green-50"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImg?.imageUrl || ''}
            alt="Hero delivery"
            fill
            className="object-cover opacity-40"
            priority
            data-ai-hint="delivery motorcycle city"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 mb-6 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Logística 100% Segura</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-white mb-6 leading-[1.1]">
              Envios <span className="text-primary italic">DosRuedas</span> <br />
              <span className="text-4xl md:text-5xl opacity-90">Logística que fluye.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-lg">
              Soluciones de transporte rápido para particulares y empresas. Olvidate del tráfico, nosotros nos encargamos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/cotizador">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-8 h-14 text-lg font-bold shadow-lg shadow-accent/20">
                  Cotizar mi Envío
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/servicios/express">
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-14 px-8 text-lg">
                  Nuestros Servicios
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-headline mb-6">Redefiniendo el Transporte Urbano</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              En DosRuedas Flow, entendemos que el tiempo es tu recurso más valioso. Por eso, hemos diseñado una infraestructura logística flexible que se adapta a cada necesidad, desde el envío urgente de un documento hasta la gestión integral de despachos para tiendas online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center group">
              <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Clock className="h-8 w-8 text-primary group-hover:text-slate-900 transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">Velocidad Extrema</h3>
              <p className="text-slate-500 text-sm">Nuestra red de cadetes estratégicamente ubicados garantiza tiempos de retiro récord.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="h-16 w-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                <ShieldCheck className="h-8 w-8 text-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">Seguridad Total</h3>
              <p className="text-slate-500 text-sm">Seguimiento en tiempo real y garantía de cuidado para cada uno de tus paquetes.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="h-16 w-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-slate-900 transition-colors">
                <DollarSign className="h-8 w-8 text-slate-900 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">Costos Claros</h3>
              <p className="text-slate-500 text-sm">Sin sorpresas. Cotizá online y pagá el precio justo basado en la distancia real.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-headline mb-4 italic">Elegí tu Plan de Envío</h2>
              <p className="text-slate-600">Tenemos una solución para cada tipo de necesidad y presupuesto.</p>
            </div>
            <Link href="/cotizador" className="text-accent font-bold flex items-center gap-2 hover:underline">
              Ir al cotizador interactivo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <Link key={idx} href={service.link}>
                <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className={`h-16 w-16 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3 font-headline">{service.title}</h3>
                    <p className="text-slate-500 text-sm mb-6 flex-grow">
                      {service.desc}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:text-accent">
                      Saber más <ArrowRight className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900 rounded-[2.5rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 blur-[100px]" />
            
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-headline font-bold text-white mb-8">¿Listo para enviar tu primer paquete?</h2>
              <p className="text-slate-400 text-lg mb-10">
                Unite a los miles de usuarios y empresas que ya confían en nuestra red logística. Rápido, simple y al mejor precio.
              </p>
              <Link href="/cotizador">
                <Button size="lg" className="bg-primary text-slate-900 hover:bg-primary/90 h-16 px-10 text-xl font-bold rounded-full">
                  Comenzar ahora
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
