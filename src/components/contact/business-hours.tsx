
'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Calendar } from 'lucide-react';

export default function BusinessHours() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="border-none shadow-xl rounded-[2rem] bg-white overflow-hidden group">
        <CardContent className="p-8 flex items-center gap-6">
          <div className="p-4 bg-slate-50 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Días Operativos</p>
            <h4 className="text-lg font-bold text-slate-900">Lunes a Sábado</h4>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-xl rounded-[2rem] bg-white overflow-hidden group">
        <CardContent className="p-8 flex items-center gap-6">
          <div className="p-4 bg-slate-50 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
            <Clock className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Horarios de Atención</p>
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-slate-700">Lunes - Viernes: 9:00 hs a 18:00 hs</p>
              <p className="text-sm font-bold text-slate-700">Sábados: 9:00 hs a 13:00 hs</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
