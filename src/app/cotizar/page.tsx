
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
  DollarSign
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
  if (!isLoaded) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin h-10 w-10 text-accent" /></div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-slate-900 tracking-tighter">
              COTIZADOR <span className="text-accent italic">SMART</span>
            </h1>
            <p className="text-slate-500 font-medium">Calculá el costo real de tu logística en segundos.</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Info className="h-4 w-4 text-accent" />
            Tarifas actualizadas 2026
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Panel de Formulario (Izquierda) */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
              <CardHeader className="bg-slate-900 text-white p-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent rounded-xl text-slate-900">
                    <Calculator className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Parámetros del Envío</CardTitle>
                    <CardDescription className="text-slate-400">Ingresá los detalles para el cálculo.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                {/* Direcciones */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Punto de Retiro</Label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-accent" />
                      <Autocomplete
                        onLoad={(autocomplete) => (originRef.current = autocomplete)}
                        onPlaceChanged={() => setOrigin(originRef.current?.getPlace().formatted_address || '')}
                        options={autocompleteOptions}
                      >
                        <Input 
                          placeholder="Calle y número en Mar del Plata..." 
                          className="pl-12 h-14 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all"
                          value={origin}
                          onChange={(e) => setOrigin(e.target.value)}
                        />
                      </Autocomplete>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Punto de Entrega</Label>
                    <div className="relative">
                      <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-accent" />
                      <Autocomplete
                        onLoad={(autocomplete) => (destRef.current = autocomplete)}
                        onPlaceChanged={() => setDestination(destRef.current?.getPlace().formatted_address || '')}
                        options={autocompleteOptions}
                      >
                        <Input 
                          placeholder="Destino final..." 
                          className="pl-12 h-14 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </Autocomplete>
                    </div>
                  </div>
                </div>

                {/* Opciones de Servicio */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Servicio</Label>
                    <Select value={serviceType} onValueChange={(v: any) => setServiceType(v)}>
                      <SelectTrigger className="h-14 rounded-2xl border-slate-100 bg-slate-50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="express">Express Inmediato</SelectItem>
                        <SelectItem value="low-cost">LowCost 24h</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Bultos Extra</Label>
                    <div className="relative">
                      <Package className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input 
                        type="number" 
                        min={0}
                        className="pl-10 h-14 rounded-2xl border-slate-100 bg-slate-50"
                        value={extraPackages}
                        onChange={(e) => setExtraPackages(parseInt(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                </div>

                {/* Toggle Lluvia */}
                <div className="flex items-center justify-between p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <div className="flex items-center gap-3">
                    <CloudRain className={cn("h-6 w-6 transition-colors", isRaining ? "text-blue-500" : "text-amber-500")} />
                    <div>
                      <p className="text-sm font-bold text-slate-900">¿Está lloviendo?</p>
                      <p className="text-xs text-slate-500">Recargo del 50% por seguridad</p>
                    </div>
                  </div>
                  <Switch checked={isRaining} onCheckedChange={setIsRaining} />
                </div>

                <Button 
                  className="w-full h-16 bg-accent text-slate-900 hover:bg-slate-900 hover:text-white rounded-2xl font-bold text-lg shadow-xl shadow-accent/20 transition-all active:scale-95"
                  onClick={calculateRoute}
                  disabled={calculating || !origin || !destination}
                >
                  {calculating ? <Loader2 className="animate-spin h-6 w-6" /> : "Calcular Ruta y Tarifa"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Mapa y Resultados (Derecha) */}
          <div className="lg:col-span-7 h-[600px] lg:h-[750px] relative">
            <RouteMap directions={directions} />

            {/* Pricing Card Over Map */}
            {priceDetails && !calculating && (
              <div className="absolute top-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-80 animate-fade-in">
                <Card className="border-none shadow-2xl rounded-3xl overflow-hidden bg-white/95 backdrop-blur-md">
                  <div className="bg-accent p-4 flex justify-between items-center">
                    <span className="text-xs font-black uppercase tracking-widest text-slate-900">Desglose Final</span>
                    <Bike className="h-5 w-5 text-slate-900" />
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-500">Distancia:</span>
                      <span className="text-slate-900">{distance}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-500">Tiempo est.:</span>
                      <span className="text-slate-900">{duration}</span>
                    </div>
                    
                    <div className="h-px bg-slate-100 my-2" />

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                        <span>Concepto</span>
                        <span>Monto</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Tarifa Base:</span>
                        <span className="font-bold">${priceDetails.base}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Kilometraje:</span>
                        <span className="font-bold">${priceDetails.kmPrice}</span>
                      </div>
                      {priceDetails.rainExtra > 0 && (
                        <div className="flex justify-between text-sm text-blue-600">
                          <span className="flex items-center gap-1">Recargo Lluvia (50%):</span>
                          <span className="font-bold">+${priceDetails.rainExtra}</span>
                        </div>
                      )}
                      {priceDetails.packageExtra > 0 && (
                        <div className="flex justify-between text-sm text-amber-600">
                          <span>Bultos Excedentes:</span>
                          <span className="font-bold">+${priceDetails.packageExtra}</span>
                        </div>
                      )}
                    </div>

                    <div className="h-px bg-slate-200 my-4" />

                    <div className="text-center space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Estimado</p>
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-xl font-bold text-slate-400">$</span>
                        <span className="text-5xl font-black text-slate-900 tracking-tighter">
                          {priceDetails.total.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <Button className="w-full h-14 bg-slate-900 text-white hover:bg-accent hover:text-slate-900 rounded-xl font-bold mt-4 group">
                      Confirmar y Solicitar
                      <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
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
