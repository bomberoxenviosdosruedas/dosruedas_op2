import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, DollarSign, Package, ShoppingBag, ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "Envíos Express",
    desc: "Prioridad absoluta y certeza total. Diseñado para operaciones de alta criticidad horaria. Vos elegís el rango exacto de entrega con solo 2 horas de anticipación.",
    icon: <Zap className="h-8 w-8" />,
    link: "/servicios/envios-express",
    accentColor: "text-red-500",
    hoverBorder: "hover:border-red-500/40"
  },
  {
    title: "Envíos LowCost",
    desc: "Rentabilidad y ruteo masivo. Variabilizá tus costos logísticos. Ingresá tus pedidos antes de las 13:00 hs y garantizamos entrega en el día.",
    icon: <DollarSign className="h-8 w-8" />,
    link: "/servicios/envios-lowcost",
    accentColor: "text-cyan-500",
    hoverBorder: "hover:border-cyan-500/40"
  },
  {
    title: "Envíos Flex (MeLi)",
    desc: "Potenciá tu reputación al máximo. Somos expertos en MercadoLibre. Cumplimos tus acuerdos de nivel de servicio (SLAs) Same-Day para que tu termómetro esté en verde.",
    icon: <Package className="h-8 w-8" />,
    link: "/servicios/enviosflex",
    accentColor: "text-[#FFEB3B]",
    hoverBorder: "hover:border-[#FFEB3B]/40"
  },
  {
    title: "E-Commerce & 3PL",
    desc: "Tercerización y cuentas corrientes. Más que un envío, somos tu depósito. Soluciones escalables para PyMEs con facturación mensual centralizada.",
    icon: <ShoppingBag className="h-8 w-8" />,
    link: "/servicios/plan-emprendedores",
    accentColor: "text-emerald-500",
    hoverBorder: "hover:border-emerald-500/40"
  }
];

export default function ServicesOverview() {
  return (
    <section className="py-24 md:py-32 bg-[#050810] relative">
      <div className="absolute inset-0 bg-blue-500/5 rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24 space-y-6">
          <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-500">Soluciones Integrales</h2>
          <h2 className="text-4xl md:text-7xl font-headline font-bold text-white tracking-tighter uppercase">Logística Inteligente</h2>
          <div className="w-24 h-1 bg-amber-500/50 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <Card key={idx} className={`bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.05] ${service.hoverBorder} group overflow-hidden`}>
              <CardContent className="p-10 flex flex-col h-full">
                <div className={`h-16 w-16 rounded-xl bg-white/5 flex items-center justify-center mb-10 ${service.accentColor} transition-transform duration-500 group-hover:scale-110`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-6 text-white font-headline uppercase leading-tight">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-12 flex-grow font-medium">
                  {service.desc}
                </p>
                <Link href={service.link}>
                  <Button variant="ghost" className="p-0 h-auto hover:bg-transparent text-white font-black text-[10px] uppercase tracking-widest gap-2 group/btn">
                    Saber más 
                    <ArrowUpRight className="h-4 w-4 text-amber-500 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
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
