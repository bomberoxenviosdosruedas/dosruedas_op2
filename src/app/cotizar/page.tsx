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

  const autocompleteOptions = {
    componentRestrictions: { country: 'ar' },
    bounds: new google.maps.LatLngBounds(
      new google.maps.LatLng(-38.1, -57.7),
      new google.maps.LatLng(-37.9, -57.4)
    ),
    fields: ['formatted_address', 'geometry'],
  };

  if (loadError) return <div className="p-20 text-center text-white">Error al cargar Google Maps. Verifique su API Key.</div>;
  if (!isLoaded) return <div className="h-screen flex items-center justify-center bg-[#050810]"><Loader2 className="animate-spin h-12 w-12 text-amber-500" /></div>;

  return (
    <div className="min-h-screen bg-[#050810] pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <div className="flex items-center gap-2 text-amber-500 font-black uppercase text-[10px] tracking-[0.4em] mb-4">
            <Sparkles className="h-4 w-4" /> Inteligencia Logística
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-white tracking-tighter leading-none mb-4">
            COTIZADOR <span className="text-amber-500 italic">SMART</span>
          </h1>
          <p className="text-slate-400 text-lg font-medium max-w-xl">Calculá el costo exacto de tu logística urbana con tecnología GIS avanzada.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Panel de Formulario (Izquierda) */}
          <div className="lg:col-span-5 space-y-8">
            <Card className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl overflow-hidden">
              <CardHeader className="bg-white/[0.02] p-8 border-b border-white/[0.05]">
                <CardTitle className="text-xl font-bold uppercase text-white flex items-center gap-3">
                  <Calculator className="h-6 w-6 text-amber-500" />
                  Parámetros
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Origen</Label>
                    <div className="relative group">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-500 transition-transform group-focus-within:scale-110" />
                      <Autocomplete
                        onLoad={(autocomplete) => (originRef.current = autocomplete)}
                        onPlaceChanged={() => setOrigin(originRef.current?.getPlace().formatted_address || '')}
                        options={autocompleteOptions}
                      >
                        <Input 
                          placeholder="Calle y número..." 
                          className="h-14 pl-12 rounded-lg border-white/[0.08] bg-white/[0.02] text-white focus:bg-white/[0.05] focus:ring-amber-500/20 transition-all font-medium placeholder:text-slate-600"
                          value={origin}
                          onChange={(e) => setOrigin(e.target.value)}
                        />
                      </Autocomplete>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Destino</Label>
                    <div className="relative group">
                      <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-500 transition-transform group-focus-within:scale-110" />
                      <Autocomplete
                        onLoad={(autocomplete) => (destRef.current = autocomplete)}
                        onPlaceChanged={() => setDestination(destRef.current?.getPlace().formatted_address || '')}
                        options={autocompleteOptions}
                      >
                        <Input 
                          placeholder="Calle y número..." 
                          className="h-14 pl-12 rounded-lg border-white/[0.08] bg-white/[0.02] text-white focus:bg-white/[0.05] focus:ring-amber-500/20 transition-all font-medium placeholder:text-slate-600"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </Autocomplete>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Servicio</Label>
                    <Select value={serviceType} onValueChange={(v: any) => setServiceType(v)}>
                      <SelectTrigger className="h-14 rounded-lg border-white/[0.08] bg-white/[0.02] text-white font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-white/[0.08] text-white">
                        <SelectItem value="express">Express</SelectItem>
                        <SelectItem value="low-cost">LowCost</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Bultos Extra</Label>
                    <div className="relative">
                      <Package className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <Input 
                        type="number" 
                        min={0}
                        className="h-14 pl-12 rounded-lg border-white/[0.08] bg-white/[0.02] text-white font-bold"
                        value={extraPackages}
                        onChange={(e) => setExtraPackages(parseInt(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-5 bg-white/[0.02] rounded-xl border border-white/[0.05]">
                  <div className="flex items-center gap-4">
                    <div className={cn("p-2 rounded-lg transition-colors", isRaining ? "bg-amber-500 text-slate-950" : "bg-white/5 text-slate-400")}>
                      <CloudRain className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white uppercase tracking-tight">Lluvia</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase">Recargo 50%</p>
                    </div>
                  </div>
                  <Switch checked={isRaining} onCheckedChange={setIsRaining} className="data-[state=checked]:bg-amber-500" />
                </div>

                <Button 
                  className="w-full h-16 bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-lg font-black text-lg shadow-lg shadow-amber-500/10 transition-all active:scale-95 group"
                  onClick={calculateRoute}
                  disabled={calculating || !origin || !destination}
                >
                  {calculating ? <Loader2 className="animate-spin h-6 w-6" /> : "CALCULAR RUTA"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Mapa y Resultados (Derecha) */}
          <div className="lg:col-span-7 h-[600px] lg:h-[750px] relative rounded-2xl overflow-hidden border border-white/[0.05] shadow-2xl">
            <RouteMap directions={directions} />

            {/* Pricing Card Over Map */}
            {priceDetails && !calculating && (
              <div className="absolute top-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-80 animate-fade-in">
                <Card className="bg-slate-950/90 backdrop-blur-xl border border-white/[0.1] rounded-2xl overflow-hidden shadow-2xl">
                  <div className="bg-white/[0.03] p-5 border-b border-white/[0.05] flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500">Estimación</span>
                    <Bike className="h-5 w-5 text-amber-500" />
                  </div>
                  <CardContent className="p-8 space-y-6">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400 font-medium">Distancia</span>
                      <span className="text-white font-black">{distance}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400 font-medium">Tiempo</span>
                      <span className="text-white font-black">{duration}</span>
                    </div>
                    <div className="h-px bg-white/[0.05]" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Tarifa Base</span>
                        <span className="text-white font-bold">${priceDetails.base}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Kilometraje</span>
                        <span className="text-white font-bold">${priceDetails.kmPrice}</span>
                      </div>
                      {priceDetails.rainExtra > 0 && (
                        <div className="flex justify-between items-center text-xs text-amber-500 font-bold">
                          <span>Recargo Lluvia</span>
                          <span>+${priceDetails.rainExtra}</span>
                        </div>
                      )}
                      {priceDetails.packageExtra > 0 && (
                        <div className="flex justify-between items-center text-xs text-amber-500 font-bold">
                          <span>Bultos</span>
                          <span>+${priceDetails.packageExtra}</span>
                        </div>
                      )}
                    </div>
                    <div className="pt-4 text-center">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Estimado</p>
                      <p className="text-5xl font-black text-amber-500 tracking-tighter">
                        ${priceDetails.total.toLocaleString()}
                      </p>
                    </div>
                    <Button className="w-full h-14 bg-white text-slate-950 hover:bg-slate-200 rounded-lg font-black transition-all">
                      SOLICITAR MENSAJERO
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
