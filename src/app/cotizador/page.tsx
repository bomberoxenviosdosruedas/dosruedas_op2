
"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Bike, MapPin, Navigation, Info, Zap, DollarSign, Calculator, Sparkles, Loader2 } from 'lucide-react';
import { recommendShippingService, ShippingServiceRecommenderOutput } from '@/ai/flows/shipping-service-recommender-flow';

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

export default function CotizadorPage() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [service, setService] = useState<'express' | 'low-cost'>('express');
  const [urgency, setUrgency] = useState<'urgent' | 'standard' | 'flexible'>('standard');
  const [distance, setDistance] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<ShippingServiceRecommenderOutput | null>(null);
  const [price, setPrice] = useState<number | null>(null);

  const mapRef = useRef<HTMLDivElement>(null);
  const googleMap = useRef<google.maps.Map | null>(null);
  const directionsRenderer = useRef<google.maps.DirectionsRenderer | null>(null);

  useEffect(() => {
    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      script.onload = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }
  }, []);

  const initMap = () => {
    if (!mapRef.current) return;
    
    googleMap.current = new google.maps.Map(mapRef.current, {
      center: { lat: -34.6037, lng: -58.3816 }, // Buenos Aires default
      zoom: 12,
      styles: [
        {
          "featureType": "all",
          "elementType": "labels.text.fill",
          "stylers": [{"color": "#7c93a3"}]
        },
        {
          "featureType": "water",
          "elementType": "geometry",
          "stylers": [{"color": "#c8d7d4"}]
        }
      ]
    });

    directionsRenderer.current = new google.maps.DirectionsRenderer();
    directionsRenderer.current.setMap(googleMap.current);

    const originInput = document.getElementById('origin-input') as HTMLInputElement;
    const destInput = document.getElementById('dest-input') as HTMLInputElement;

    if (originInput && destInput) {
      const originAutocomplete = new google.maps.places.Autocomplete(originInput);
      const destAutocomplete = new google.maps.places.Autocomplete(destInput);

      originAutocomplete.addListener('place_changed', () => {
        const place = originAutocomplete.getPlace();
        setOrigin(place.formatted_address || '');
      });

      destAutocomplete.addListener('place_changed', () => {
        const place = destAutocomplete.getPlace();
        setDestination(place.formatted_address || '');
      });
    }
  };

  const calculateRoute = async () => {
    if (!origin || !destination) return;

    setLoading(true);
    const directionsService = new google.maps.DirectionsService();

    directionsService.route(
      {
        origin: origin,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      async (result, status) => {
        if (status === google.maps.DirectionsStatus.OK && result) {
          directionsRenderer.current?.setDirections(result);
          const distKm = (result.routes[0].legs[0].distance?.value || 0) / 1000;
          setDistance(distKm);

          // Calculate price
          let calculatedPrice = 0;
          if (service === 'express') {
            calculatedPrice = 150 + distKm * 30;
          } else {
            calculatedPrice = 90 + distKm * 15;
          }
          setPrice(Math.round(calculatedPrice));

          // Get AI Recommendation
          try {
            const aiRecommendation = await recommendShippingService({
              distanceKm: distKm,
              urgency: urgency,
              originAddress: origin,
              destinationAddress: destination
            });
            setRecommendation(aiRecommendation);
          } catch (err) {
            console.error("AI Recommendation failed", err);
          }
        } else {
          alert('No se pudo calcular la ruta. Verifique las direcciones.');
        }
        setLoading(false);
      }
    );
  };

  return (
    <div className="py-12 bg-background min-h-[90vh]">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-headline font-bold mb-2">Smart Quote</h1>
          <p className="text-slate-500">Calculá el costo exacto de tu envío con tecnología inteligente.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Side */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-none shadow-xl glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-accent" />
                  Detalles del Envío
                </CardTitle>
                <CardDescription>Ingresá los puntos de retiro y entrega.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="origin-input">Punto de Retiro (Origen)</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <Input
                        id="origin-input"
                        placeholder="Calle, número, ciudad..."
                        className="pl-10"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dest-input">Punto de Entrega (Destino)</Label>
                    <div className="relative">
                      <Navigation className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <Input
                        id="dest-input"
                        placeholder="Calle, número, ciudad..."
                        className="pl-10"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Servicio</Label>
                    <Select value={service} onValueChange={(val: any) => setService(val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="express">Express</SelectItem>
                        <SelectItem value="low-cost">Low-Cost</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Urgencia</Label>
                    <Select value={urgency} onValueChange={(val: any) => setUrgency(val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Prioridad" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="urgent">Urgente</SelectItem>
                        <SelectItem value="standard">Estandard</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  className="w-full bg-accent text-white hover:bg-accent/90 h-12 font-bold"
                  onClick={calculateRoute}
                  disabled={loading || !origin || !destination}
                >
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Calcular Ruta y Precio"}
                </Button>
              </CardContent>
            </Card>

            {/* Results Display */}
            {distance !== null && !loading && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
                <Card className="bg-slate-900 text-white border-none shadow-2xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Bike className="h-24 w-24" />
                  </div>
                  <CardContent className="p-8">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Presupuesto Estimado</span>
                      <div className={`px-3 py-1 rounded-full text-xs font-bold ${service === 'express' ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-primary'}`}>
                        {service.toUpperCase()}
                      </div>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-primary">${price}</span>
                      <span className="text-slate-400 text-sm">ARS</span>
                    </div>
                    <div className="mt-6 flex gap-6 text-sm text-slate-300">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{distance.toFixed(1)} km calculados</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Info className="h-4 w-4 text-primary" />
                        <span>Entrega {service === 'express' ? 'Hoy mismo' : 'En 24h'}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-8 bg-white text-slate-900 hover:bg-slate-100 font-bold h-12">
                      Solicitar este Envío
                    </Button>
                  </CardContent>
                </Card>

                {/* AI Recommendation */}
                {recommendation && (
                  <Card className="border-accent/30 bg-accent/5 border animate-pulse-slow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 text-accent font-bold mb-3">
                        <Sparkles className="h-5 w-5" />
                        <span>Recomendación Inteligente</span>
                      </div>
                      <p className="text-sm font-medium text-slate-900 mb-2">
                        Sugerimos usar el servicio <span className="underline decoration-accent font-bold uppercase">{recommendation.recommendedService}</span>.
                      </p>
                      <p className="text-xs text-slate-600 italic">
                        "{recommendation.justification}"
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>

          {/* Map Side */}
          <div className="lg:col-span-7 h-[600px] lg:h-auto rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
            <div ref={mapRef} className="w-full h-full min-h-[500px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
