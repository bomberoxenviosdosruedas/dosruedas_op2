
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, DollarSign, Package, ShoppingBag, ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "Envíos Express",
    desc: "Prioridad absoluta y certeza total. Diseñado para operaciones de alta criticidad horaria. Vos elegís el rango exacto de entrega con solo 2 horas de anticipación.",
    icon: <Zap className="h-8 w-8 text-amber-500" />,
    link: "/servicios/envios-express",
    bg: "bg-amber-50"
  },
  {
    title: "Envíos LowCost",
    desc: "Rentabilidad y ruteo masivo. Variabilizá tus costos logísticos. Ingresá tus pedidos antes de las 13:00 hs y garantizamos entrega en el día.",
    icon: <DollarSign className="h-8 w-8 text-emerald-500" />,
    link: "/servicios/envios-lowcost",
    bg: "bg-emerald-50"
  },
  {
    title: "Envíos Flex (MercadoLibre)",
    desc: "Potenciá tu reputación al máximo. Somos expertos en MercadoLibre. Cumplimos tus acuerdos de nivel de servicio (SLAs) Same-Day para que tu termómetro esté en verde.",
    icon: <Package className="h-8 w-8 text-blue-500" />,
    link: "/servicios/enviosflex",
    bg: "bg-blue-50"
  },
  {
    title: "E-Commerce & 3PL",
    desc: "Tercerización y cuentas corrientes. Más que un envío, somos tu depósito. Soluciones escalables para PyMEs con facturación mensual centralizada.",
    icon: <ShoppingBag className="h-8 w-8 text-purple-500" />,
    link: "/servicios/plan-emprendedores",
    bg: "bg-purple-50"
  }
];

export default function ServicesOverview() {
  return (
    <section className="py-32 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-accent">Soluciones Integrales</h2>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 uppercase tracking-tighter">SOLUCIONES LOGÍSTICAS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <Card key={idx} className="border-none shadow-sm hover-lift group overflow-hidden bg-white rounded-[2rem]">
              <CardContent className="p-8 flex flex-col h-full">
                <div className={`h-16 w-16 rounded-2xl ${service.bg} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 font-headline uppercase">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-10 flex-grow font-medium">
                  {service.desc}
                </p>
                <Link href={service.link}>
                  <Button variant="ghost" className="p-0 h-auto hover:bg-transparent text-slate-900 font-bold gap-2 group/btn">
                    Saber más 
                    <ArrowUpRight className="h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
