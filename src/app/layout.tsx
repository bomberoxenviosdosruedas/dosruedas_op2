import type { Metadata, Viewport } from 'next';
import './globals.css';
import OptimizedHeader from '@/components/homenew/optimized-header';
import NewFooter from '@/components/homenew/footer';

export const metadata: Metadata = {
  title: 'Envíos DosRuedas | Mensajería & Delivery Confiable en Mar del Plata',
  description: 'Tu solución integral de logística urbana en Mar del Plata. Conectamos tu negocio con tus clientes de forma rápida, segura y económica.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[#050810] text-slate-400 flex flex-col min-h-screen" suppressHydrationWarning>
        <OptimizedHeader />
        <main className="flex-grow">
          {children}
        </main>
        <NewFooter />
      </body>
    </html>
  );
}
