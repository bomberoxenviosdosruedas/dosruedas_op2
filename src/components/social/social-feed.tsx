
'use client';

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, MessageCircle, Instagram, Facebook, ArrowUpRight, Bike } from 'lucide-react';
import { type SocialPost } from '@/types/social-post';

const mockPosts: SocialPost[] = [
  {
    id: '1',
    platform: 'instagram',
    imageUrl: 'https://picsum.photos/seed/post1/600/600',
    caption: 'Entrega Express completada en tiempo récord en el centro de Mardel. ¡La lluvia no nos detiene! 🛵⛈️',
    likes: 124,
    comments: 12,
    date: 'Hace 2 horas',
    link: '#'
  },
  {
    id: '2',
    platform: 'facebook',
    imageUrl: 'https://picsum.photos/seed/post2/600/800',
    caption: 'Sumamos nuevos beneficios para emprendedores que venden por Mercado Libre Flex. ¡Consultá nuestras tarifas corporativas! 📈',
    likes: 89,
    comments: 5,
    date: 'Ayer',
    link: '#'
  },
  {
    id: '3',
    platform: 'instagram',
    imageUrl: 'https://picsum.photos/seed/post3/600/600',
    caption: 'Nuestra flota sigue creciendo. Más motos, más velocidad, la misma confianza de siempre. 🏁',
    likes: 245,
    comments: 28,
    date: 'Hace 3 días',
    link: '#'
  },
  {
    id: '4',
    platform: 'instagram',
    imageUrl: 'https://picsum.photos/seed/post4/600/600',
    caption: '¿Vendes online? Dejá la logística en nuestras manos y dedicate a crear. 📦✨',
    likes: 156,
    comments: 9,
    date: 'Hace 1 semana',
    link: '#'
  }
];

export default function SocialFeed() {
  return (
    <section className="py-12 bg-white pb-24">
      <div className="container mx-auto px-4">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {mockPosts.map((post) => (
            <Card key={post.id} className="break-inside-avoid border-none shadow-xl rounded-[2rem] overflow-hidden group bg-slate-50 transition-all hover:shadow-2xl">
              <div className="p-4 flex items-center justify-between border-b border-slate-100 bg-white">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <Bike className="h-5 w-5 text-slate-900" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 uppercase">Envíos DosRuedas</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{post.date}</p>
                  </div>
                </div>
                {post.platform === 'instagram' ? <Instagram className="h-5 w-5 text-pink-600" /> : <Facebook className="h-5 w-5 text-blue-600" />}
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image 
                  src={post.imageUrl}
                  alt="Social Post"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint="delivery motorbike city"
                />
              </div>
              <CardContent className="p-6 space-y-4 bg-white">
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  "{post.caption}"
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
                      <Heart className="h-4 w-4 fill-slate-100" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
                      <MessageCircle className="h-4 w-4" /> {post.comments}
                    </span>
                  </div>
                  <a href={post.link} className="text-xs font-black text-accent flex items-center gap-1 hover:underline">
                    VER ORIGINAL <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
