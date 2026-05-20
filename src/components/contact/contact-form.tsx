
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, MessageSquare, Loader2, Send } from 'lucide-react';

export default function ContactForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulación de envío
    setTimeout(() => {
      toast({
        title: "Mensaje Enviado",
        description: "Tu consulta ha sido recibida. Un asesor se contactará con vos a la brevedad.",
      });
      setFormData({ name: '', email: '', message: '' });
      setLoading(false);
    }, 1500);
  };

  return (
    <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
      <CardHeader className="p-10 pb-0">
        <div className="space-y-2">
          <CardTitle className="text-3xl font-headline font-bold text-slate-900 uppercase tracking-tighter">
            ¿Tenés alguna consulta?
          </CardTitle>
          <CardDescription className="text-slate-500 text-lg font-medium">
            Completá el formulario y te responderemos a la brevedad.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-slate-400">Nombre *</Label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-accent transition-colors" />
              <Input 
                id="name"
                required
                placeholder="Ingresá tu nombre..."
                className="h-14 pl-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white focus:border-accent transition-all"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-slate-400">Email *</Label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-accent transition-colors" />
              <Input 
                id="email"
                type="email"
                required
                placeholder="ejemplo@correo.com"
                className="h-14 pl-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white focus:border-accent transition-all"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-slate-400">Mensaje *</Label>
            <div className="relative group">
              <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-slate-400 group-focus-within:text-accent transition-colors" />
              <Textarea 
                id="message"
                required
                placeholder="¿En qué podemos ayudarte?"
                className="min-h-[150px] pl-12 pt-4 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white focus:border-accent transition-all resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>
          </div>

          <Button 
            disabled={loading}
            className="w-full h-16 bg-slate-900 text-white hover:bg-accent hover:text-slate-900 rounded-2xl font-black text-lg transition-all active:scale-95 shadow-xl shadow-slate-200"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Enviar Mensaje
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
