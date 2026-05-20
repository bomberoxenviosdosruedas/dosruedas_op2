
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  Sparkles,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Dynamic import for Leaflet map to avoid SSR issues
const RouteMap = dynamic(() => import('@/components/calculator/route-map'), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-slate-900 animate-pulse flex items-center justify-center text-slate-500">Cargando Mapa...</div>
});

interface Suggestion {
  name: string;
  display_name: string;
  lat: number;
  lng: number;
}

export default function CotizarPage() {
  const { toast } = useToast();
  
  // Form states
  const [origin, setOrigin] = useState('');
  const [originCoords, setOriginCoords] = useState<[number, number] | null>(null);
  const [originSuggestions, setOriginSuggestions] = useState<Suggestion[]>([]);
  
  const [destination, setDestination] = useState('');
  const [destinationCoords, setDestinationCoords] = useState<[number, number] | null>(null);
  const [destinationSuggestions, setDestinationSuggestions] = useState<Suggestion[]>([]);
  
  const [serviceType, setServiceType] = useState<'express' | 'low-cost'>('express');
  const [isRaining, setIsRaining] = useState(false);
  const [extraPackages, setExtraPackages] = useState(0);
  
  // Results states
  const [routeGeometry, setRouteGeometry] = useState<[number, number][] | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [calculating, setCalculating] = useState(false);
  const [priceDetails, setPriceDetails] = useState<{
    base: number;
    kmPrice: number;
    rainExtra: number;
    packageExtra: number;
    total: number;
  } | null>(null);

  // Photon API Geocoding restricted to Mar del Plata
  const fetchSuggestions = async (query: string, type: 'origin' | 'destination') => {
    if (query.length < 3) return;
    try {
      // Mar del Plata Bbox approx: -57.65,-38.08,-57.50,-37.90
      const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query + ', Mar del Plata')}&bbox=-57.65,-38.08,-57.50,-37.90&limit=5`;
      const res = await fetch(url);
      const data = await res.json();
      
      const suggestions: Suggestion[] = data.features.map((f: any) => ({
        name: f.properties.name || f.properties.street || 'Ubicación',
        display_name: `${f.properties.name || ''} ${f.properties.street || ''} ${f.properties.housenumber || ''}`.trim() || f.properties.city,
        lat: f.geometry.coordinates[1],
        lng: f.geometry.coordinates[0]
      }));

      if (type === 'origin') setOriginSuggestions(suggestions);
      else setDestinationSuggestions(suggestions);
    } catch (err) {
      console.error("Geocoding error", err);
    }
  };

  const handleSelectSuggestion = (s: Suggestion, type: 'origin' | 'destination') => {
    if (type === 'origin') {
      setOrigin(s.display_name);
      setOriginCoords([s.lat, s.lng]);
      setOriginSuggestions([]);
    } else {
      setDestination(s.display_name);
      setDestinationCoords([s.lat, s.lng]);
      setDestinationSuggestions([]);
    }
  };

  // OSRM Routing
  const calculateRoute = async () => {
    if (!originCoords || !destinationCoords) {
      toast({
        variant: "destructive",
        title: "Datos incompletos",
        description: "Por favor, selecciona direcciones válidas de la lista.",
      });
      return;
    }

    setCalculating(true);
    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${originCoords[1]},${originCoords[0]};${destinationCoords[1]},${destinationCoords[0]}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.code === 'Ok' && data.routes.length > 0) {
        const route = data.routes[0];
        const distKm = route.distance / 1000;
        const durMin = route.duration / 60;
        
        // Geometry format [lat, lng] for Leaflet
        const coords: [number, number][] = route.geometry.coordinates.map((c: any) => [c[1], c[0]]);
        
        setRouteGeometry(coords);
        setDistance(distKm);
        setDuration(Math.round(durMin));

        // Tarifa Logic
        const base = serviceType === 'express' ? 150 : 90;
        const kmRate = serviceType === 'express' ? 30 : 15;
        const kmPrice = Math.round(distKm * kmRate);
        const subtotal = base + kmPrice;
        const rainExtra = isRaining ? Math.round(subtotal * 0.5) : 0;
        const packageExtra = extraPackages * 1800;
        const total = subtotal + rainExtra + packageExtra;

        setPriceDetails({ base, kmPrice, rainExtra, packageExtra, total });
      } else {
        throw new Error("No se pudo calcular la ruta");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error de Ruteo",
        description: "No se pudo trazar la ruta entre los puntos seleccionados.",
      });
    } finally {
      setCalculating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050810] pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <div className="flex items-center gap-2 text-amber-500 font-black uppercase text-[10px] tracking-[0.4em] mb-4">
            <Sparkles className="h-4 w-4" /> Logística Open Source
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-white tracking-tighter leading-none mb-4">
            COTIZADOR <span className="text-amber-500 italic">SMART</span>
          </h1>
          <p className="text-slate-400 text-lg font-medium max-w-xl">Cálculos precisos con OpenStreetMap y ruteo OSRM.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Side */}
          <div className="lg:col-span-5 space-y-8">
            <Card className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl overflow-hidden">
              <CardHeader className="bg-white/[0.02] p-8 border-b border-white/[0.05]">
                <CardTitle className="text-xl font-bold uppercase text-white flex items-center gap-3">
                  <Calculator className="h-6 w-6 text-amber-500" /> Parámetros
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                
                {/* Origin Input */}
                <div className="space-y-3 relative">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Origen</Label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-500 z-10" />
                    <Input 
                      placeholder="Calle y altura en Mar del Plata..." 
                      className="h-14 pl-12 rounded-lg border-white/[0.08] bg-white/[0.02] text-white focus:bg-white/[0.05] focus:ring-amber-500/20 transition-all font-medium"
                      value={origin}
                      onChange={(e) => {
                        setOrigin(e.target.value);
                        fetchSuggestions(e.target.value, 'origin');
                      }}
                    />
                  </div>
                  {originSuggestions.length > 0 && (
                    <div className="absolute z-50 w-full bg-slate-900 border border-white/10 rounded-lg mt-1 shadow-2xl overflow-hidden">
                      {originSuggestions.map((s, i) => (
                        <div 
                          key={i} 
                          className="p-3 hover:bg-white/5 cursor-pointer text-sm text-slate-300 border-b border-white/5 last:border-0"
                          onClick={() => handleSelectSuggestion(s, 'origin')}
                        >
                          {s.display_name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Destination Input */}
                <div className="space-y-3 relative">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Destino</Label>
                  <div className="relative group">
                    <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-500 z-10" />
                    <Input 
                      placeholder="Calle y altura en Mar del Plata..." 
                      className="h-14 pl-12 rounded-lg border-white/[0.08] bg-white/[0.02] text-white focus:bg-white/[0.05] focus:ring-amber-500/20 transition-all font-medium"
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        fetchSuggestions(e.target.value, 'destination');
                      }}
                    />
                  </div>
                  {destinationSuggestions.length > 0 && (
                    <div className="absolute z-50 w-full bg-slate-900 border border-white/10 rounded-lg mt-1 shadow-2xl overflow-hidden">
                      {destinationSuggestions.map((s, i) => (
                        <div 
                          key={i} 
                          className="p-3 hover:bg-white/5 cursor-pointer text-sm text-slate-300 border-b border-white/5 last:border-0"
                          onClick={() => handleSelectSuggestion(s, 'destination')}
                        >
                          {s.display_name}
                        </div>
                      ))}
                    </div>
                  )}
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
                  disabled={calculating || !originCoords || !destinationCoords}
                >
                  {calculating ? <Loader2 className="animate-spin h-6 w-6" /> : "CALCULAR RUTA"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Map Side */}
          <div className="lg:col-span-7 h-[600px] lg:h-[750px] relative rounded-2xl overflow-hidden border border-white/[0.05] shadow-2xl z-0">
            <RouteMap 
              originCoords={originCoords} 
              destinationCoords={destinationCoords} 
              routeGeometry={routeGeometry} 
            />

            {/* Pricing Details Overlay */}
            {priceDetails && !calculating && (
              <div className="absolute top-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-80 z-10 animate-fade-in">
                <Card className="bg-slate-950/90 backdrop-blur-xl border border-white/[0.1] rounded-2xl overflow-hidden shadow-2xl">
                  <div className="bg-white/[0.03] p-5 border-b border-white/[0.05] flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500">Estimación OSRM</span>
                    <Bike className="h-5 w-5 text-amber-500" />
                  </div>
                  <CardContent className="p-8 space-y-6">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400 font-medium">Distancia</span>
                      <span className="text-white font-black">{distance?.toFixed(2)} km</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400 font-medium">Tiempo</span>
                      <span className="text-white font-black">{duration} min</span>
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
                          <span>Recargo Lluvia (50%)</span>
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
