import Image from 'next/image';

export default function VisionSection() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="w-20 h-1 bg-primary rounded-full" />
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">NUESTRA VISIÓN</h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              Ser el socio estratégico de cada comercio, PyME y emprendimiento en Mar del Plata, transformando la logística de última milla en una ventaja competitiva transparente y escalable mediante innovación operativa constante.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <span className="text-4xl font-bold text-accent">+10k</span>
                <p className="text-sm text-slate-400 mt-2 font-bold uppercase tracking-widest">Envíos Mensuales</p>
              </div>
              <div>
                <span className="text-4xl font-bold text-accent">99.8%</span>
                <p className="text-sm text-slate-400 mt-2 font-bold uppercase tracking-widest">Entregas Exitosas</p>
              </div>
            </div>
          </div>
          <div className="relative group animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-primary/20 rounded-[3rem] rotate-3 transition-transform group-hover:rotate-1" />
            <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
               <Image 
                src="https://picsum.photos/seed/delivery-vision/800/600" 
                alt="Visión de logística" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-ai-hint="delivery motorbike city"
               />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}