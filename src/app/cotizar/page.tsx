'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Bike, 
  MapPin, 
  Navigation, 
  CloudRain, 
  Package, 
  Calculator, 
  Loader2, 
  ChevronRight,
  Info,
  DollarSign,
  Sparkles
} from 'lucide-react';
import RouteMap from '@/components/calculator/route-map';
import { cn } from '@/lib/utils';

const libraries: ("places")[] = ["places"];

export default function CotizarPage() {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    libraries,
  });

  const { toast } = useToast();
  
  // States
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [serviceType, setServiceType] = useState<'express' | 'low-cost'>('express');
  const [isRaining, setIsRaining] = useState(false);
  const [extraPackages, setExtraPackages] = useState(0);
  
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [distance, setDistance] = useState<string | null>(null);
  const [duration, setDuration] = useState<string | null>(null);
  const [calculating, setCalculating] = useState(false);
  const [priceDetails, setPriceDetails] = useState<{
    base: number;
    kmPrice: number;
    rainExtra: number;
    packageExtra: number;
    total: number;
  } | null>(null);

  const originRef = useRef<google.maps.places.Autocomplete | null>(null);
  const destRef = useRef<google.maps.places.Autocomplete | null>(null);

  const calculateRoute = useCallback(async () => {
    if (!origin || !destination) return;

    setCalculating(true);
    const directionsService = new google.maps.DirectionsService();

    try {
      const result = await directionsService.route({
        origin,
        destination,
        travelMode: google.maps.TravelMode.DRIVING,
      });

      if (result.routes[0].legs[0]) {
        const leg = result.routes[0].legs[0];
        setDirections(result);
        setDistance(leg.distance?.text || null);
        setDuration(leg.duration?.text || null);
        
        const distKm = (leg.distance?.value || 0) / 1000;
        
        // Logística de tarifas
        const base = serviceType === 'express' ? 150 : 90;
        const kmRate = serviceType === 'express' ? 30 : 15;
        const kmPrice = Math.round(distKm * kmRate);
        
        const subtotal = base + kmPrice;
        const rainExtra = isRaining ? Math.round(subtotal * 0.5) : 0;
        const packageExtra = extraPackages * 1800;
        
        const total = subtotal + rainExtra + packageExtra;

        setPriceDetails({
          base,
          kmPrice,
          rainExtra,
          packageExtra,
          total
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error de Ruteo",
        description: "No se pudo calcular la ruta entre las direcciones proporcionadas.",
      });
      console.error(error);
    } finally {
      setCalculating(false);
    }
  }, [origin, destination, serviceType, isRaining, extraPackages, toast]);

  // Restricciones para Mar del Plata
  const autocompleteOptions = {
    componentRestrictions: { country: 'ar' },
    bounds: new google.maps.LatLngBounds(
      new google.maps.LatLng(-38.1, -57.7),
      new google.maps.LatLng(-37.9, -57.4)
    ),
    fields: ['formatted_address', 'geometry'],
  };

  if (loadError) return <div className="p-20 text-center">Error al cargar Google Maps. Verifique su API Key.</div>;
  if (!isLoaded) return <div className="h-screen flex items-center justify-center bg-slate-50"><Loader2 className="animate-spin h-12 w-12 text-amber-500" /></div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-amber-600 font-black uppercase text-xs tracking-[0.3em]">
              <Sparkles className="h-4 w-4" /> Inteligencia Logística
            </div>
            <h1 className="text-5xl md:text-8xl font-headline font-bold text-slate-900 tracking-tighter leading-none">
              COTIZADOR <span className="text-amber-500 italic underline decoration-amber-200 underline-offset-8">SMART</span>
            </h1>
            <p className="text-slate-500 text-xl font-medium max-w-xl">Calculá el costo exacto de tu logística urbana en Mar del Plata con tecnología GIS avanzada.</p>
          </div>
          <div className="hidden lg:flex items-center gap-4 bg-white px-8 py-4 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
            <Info className="h-5 w-5 text-amber-500" />
            Tarifas actualizadas 2026
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Panel de Formulario (Izquierda) */}
          <div className="lg:col-span-5 space-y-8">
            <Card className="premium-card bg-white p-2">
              <CardHeader className="bg-slate-900 text-white p-10 rounded-[1.8rem] mb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-amber-500 rounded-2xl text-slate-900 shadow-lg shadow-amber-500/20">
                    <Calculator className="h-8 w-8" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold uppercase tracking-tight">Parámetros</CardTitle>
                    <CardDescription className="text-slate-400 font-medium">Configurá los detalles de tu envío.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                {/* Direcciones */}
                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Punto de Retiro (Origen)</Label>
                    <div className="relative group">
                      <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-amber-500 group-focus-within:scale-110 transition-transform" />
                      <Autocomplete
                        onLoad={(autocomplete) => (originRef.current = autocomplete)}
                        onPlaceChanged={() => setOrigin(originRef.current?.getPlace().formatted_address || '')}
                        options={autocompleteOptions}
                      >
                        <Input 
                          placeholder="Calle y número en Mar del Plata..." 
                          className="h-16 pl-14 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 transition-all font-medium"
                          value={origin}
                          onChange={(e) => setOrigin(e.target.value)}
                        />
                      </Autocomplete>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Punto de Entrega (Destino)</Label>
                    <div className="relative group">
                      <Navigation className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-amber-500 group-focus-within:scale-110 transition-transform" />
                      <Autocomplete
                        onLoad={(autocomplete) => (destRef.current = autocomplete)}
                        onPlaceChanged={() => setDestination(destRef.current?.getPlace().formatted_address || '')}
                        options={autocompleteOptions}
                      >
                        <Input 
                          placeholder="Destino final..." 
                          className="h-16 pl-14 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 transition-all font-medium"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </Autocomplete>
                    </div>
                  </div>
                </div>

                {/* Opciones de Servicio */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Tipo de Servicio</Label>
                    <Select value={serviceType} onValueChange={(v: any) => setServiceType(v)}>
                      <SelectTrigger className="h-16 rounded-2xl border-slate-100 bg-slate-50 font-bold focus:ring-amber-500/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-slate-100">
                        <SelectItem value="express" className="font-bold py-3">Express Inmediato</SelectItem>
                        <SelectItem value="low-cost" className="font-bold py-3">LowCost 24h</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Bultos Extra</Label>
                    <div className="relative group">
                      <Package className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-amber-500 transition-colors" />
                      <Input 
                        type="number" 
                        min={0}
                        className="h-16 pl-14 rounded-2xl border-slate-100 bg-slate-50 font-bold"
                        value={extraPackages}
                        onChange={(e) => setExtraPackages(parseInt(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                </div>

                {/* Toggle Lluvia */}
                <div className="flex items-center justify-between p-6 bg-amber-50/50 rounded-3xl border border-amber-100 transition-all hover:bg-amber-50">
                  <div className="flex items-center gap-4">
                    <div className={cn("p-3 rounded-2xl transition-colors shadow-sm", isRaining ? "bg-blue-500 text-white" : "bg-white text-amber-500")}>
                      <CloudRain className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-base font-black text-slate-900 uppercase tracking-tight">¿Está lloviendo?</p>
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Recargo del 50% aplicado</p>
                    </div>
                  </div>
                  <Switch checked={isRaining} onCheckedChange={setIsRaining} className="data-[state=checked]:bg-blue-500 scale-125" />
                </div>

                <Button 
                  className="w-full h-20 bg-amber-500 text-slate-900 hover:bg-slate-900 hover:text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-amber-500/20 transition-all active:scale-95 group overflow-hidden relative"
                  onClick={calculateRoute}
                  disabled={calculating || !origin || !destination}
                >
                  <span className="relative z-10 flex items-center gap-3">
                    {calculating ? <Loader2 className="animate-spin h-7 w-7" /> : "CALCULAR RUTA Y TARIFA"}
                    {!calculating && <ChevronRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />}
                  </span>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Mapa y Resultados (Derecha) */}
          <div className="lg:col-span-7 h-[700px] lg:h-[850px] relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
            <RouteMap directions={directions} />

            {/* Pricing Card Over Map */}
            {priceDetails && !calculating && (
              <div className="absolute top-8 left-8 right-8 lg:left-auto lg:right-8 lg:w-96 animate-fade-in">
                <Card className="border-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] rounded-[3rem] overflow-hidden bg-white/95 backdrop-blur-xl border border-white/20">
                  <div className="bg-slate-900 p-6 flex justify-between items-center text-white">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-amber-500">Desglose Final</span>
                    <Bike className="h-6 w-6 text-amber-500" />
                  </div>
                  <CardContent className="p-10 space-y-8">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Distancia</span>
                        <p className="text-xl font-black text-slate-900">{distance}</p>
                      </div>
                      <div className="space-y-1 text-right">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tiempo Est.</span>
                        <p className="text-xl font-black text-slate-900">{duration}</p>
                      </div>
                    </div>
                    
                    <div className="h-px bg-slate-100" />

                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-slate-400">
                        <span>Concepto</span>
                        <span>Monto</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-600 font-medium">
                        <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full" /> Tarifa Base:</span>
                        <span className="text-slate-900 font-black">${priceDetails.base}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-600 font-medium">
                        <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full" /> Kilometraje:</span>
                        <span className="text-slate-900 font-black">${priceDetails.kmPrice}</span>
                      </div>
                      {priceDetails.rainExtra > 0 && (
                        <div className="flex justify-between items-center text-blue-600 font-bold px-4 py-2 bg-blue-50 rounded-xl">
                          <span className="flex items-center gap-2"><CloudRain className="h-4 w-4" /> Recargo Lluvia (50%):</span>
                          <span>+${priceDetails.rainExtra}</span>
                        </div>
                      )}
                      {priceDetails.packageExtra > 0 && (
                        <div className="flex justify-between items-center text-amber-600 font-bold px-4 py-2 bg-amber-50 rounded-xl">
                          <span className="flex items-center gap-2"><Package className="h-4 w-4" /> Bultos Excedentes:</span>
                          <span>+${priceDetails.packageExtra}</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-slate-50 p-8 rounded-[2rem] text-center space-y-3 shadow-inner border border-slate-100">
                      <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Total Estimado ARS</p>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-2xl font-black text-amber-600 mt-2">$</span>
                        <span className="text-6xl font-black text-slate-900 tracking-tighter">
                          {priceDetails.total.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <Button className="w-full h-20 bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-900 rounded-[1.8rem] font-black text-lg transition-all shadow-xl group">
                      SOLICITAR ESTE ENVÍO
                      <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}