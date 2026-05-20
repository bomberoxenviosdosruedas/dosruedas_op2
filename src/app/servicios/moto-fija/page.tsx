
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Briefcase, Users, Calendar, BarChart3, ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function MotoFijaService() {
  const serviceImg = PlaceHolderImages.find(img => img.id === 'moto-fija');

  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">Mensajería <span className="text-accent">Corporativa</span></h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Personal exclusivo para tu empresa. Olvidate de buscar cadetes cada vez que necesitás un envío. Contratá una moto fija por jornada y optimizá tu operación diaria.
          </p>
        </div>

        <div className="relative w-full h-[500px] rounded-[3rem] overflow-hidden mb-24 shadow-2xl">
          <Image
            src={serviceImg?.imageUrl || ''}
            alt="Corporate Delivery Fleet"
            fill
            className="object-cover"
            data-ai-hint="delivery fleet motorcycles"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
            <div className="text-white max-w-xl">
              <h2 className="text-3xl font-bold mb-4">Tu propia flota, sin los costos de mantenimiento.</h2>
              <p className="opacity-80">Nosotros gestionamos los vehículos, el combustible y el personal. Vos solo gestionás tus envíos.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            { icon: <Users />, title: "Personal Exclusivo", desc: "Un cadete que conoce tu empresa y tus rutas habituales." },
            { icon: <Calendar />, title: "Planes Mensuales", desc: "Tarifas planas para un mejor control de tu presupuesto." },
            { icon: <Briefcase />, title: "Imagen Profesional", desc: "Personal uniformado con la seriedad que tu marca merece." },
            { icon: <BarChart3 />, title: "Reportes Detallados", desc: "Análisis mensual de todos los movimientos realizados." },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-accent mb-4">
                {cloneElement(item.icon as React.ReactElement, { className: "h-8 w-8" })}
              </div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-primary rounded-[2rem] p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="text-3xl font-headline font-bold mb-4">Solicitá un Asesor Corporativo</h2>
            <p className="text-slate-800">Analizamos tus necesidades logísticas y te ofrecemos un plan a medida para tu negocio.</p>
          </div>
          <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 rounded-full px-8 h-14 font-bold">
            Hablar con Ventas <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function cloneElement(element: React.ReactElement, props: any) {
  return <element.type {...element.props} {...props} />;
}
