# Reporte de Auditoría GIS y Ruteo: Repositorio V2 (dosruedas_op2)

## 1. Infraestructura de Mapas Detectada
- **Librería de Renderizado:** Se ha migrado exitosamente de Google Maps a **Leaflet** utilizando el wrapper **react-leaflet** para la integración con React/Next.js en el nuevo flujo de cotización. Esto garantiza la independencia de librerías de pago.
- **Consumo de Tiles (Capas de Mapa):** Se utiliza el proveedor **CartoDB** con la variante **Dark Matter**, que se alinea perfectamente con la estética "premium dark mode" de la aplicación.
- **Snippet de implementación:**
```tsx
// src/components/calculator/route-map.tsx
import { MapContainer, TileLayer, Polyline, Marker, useMap } from 'react-leaflet';

<TileLayer
  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
/>
```

## 2. Lógica de Autocompletado y Búsqueda de Direcciones
- **API de Geocodificación Usada:** Se implementó la **Photon API** (basada en Nominatim/OpenStreetMap), la cual es gratuita y no requiere llaves de API.
- **Parámetros de Restricción Mar del Plata:** El código aplica una restricción geográfica mediante un Bounding Box (bbox) y la inyección forzada del string ", Mar del Plata" en la consulta para garantizar resultados locales.
- **Snippet de implementación:**
```tsx
// src/app/cotizar/page.tsx
const fetchSuggestions = async (query: string, type: 'origin' | 'destination') => {
  if (query.length < 3) return;
  try {
    // Mar del Plata Bbox approx: -57.65,-38.08,-57.50,-37.90
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query + ', Mar del Plata')}&bbox=-57.65,-38.08,-57.50,-37.90&limit=5`;
    const res = await fetch(url);
    const data = await res.json();
    // ...
  }
```

## 3. Motor de Ruteo, Polilíneas y Cálculo de KM
- **Servicio de Ruteo (Routing Engine):** Se utiliza **OSRM (Open Source Routing Machine)** a través de su demo server público para procesar las rutas de conducción.
- **Dibujo de Rutas en Pantalla:** El componente `RouteMap` recibe un array de coordenadas (`routeGeometry`) y utiliza el componente `<Polyline />` de react-leaflet para renderizar el trayecto con un color ámbar personalizado (`#f59e0b`).
- **Tratamiento de Datos:** La distancia se extrae de la respuesta de OSRM en metros y se convierte a kilómetros. La duración se convierte de segundos a minutos para el cálculo de tiempos.
- **Snippet de ruteo:**
```tsx
// src/app/cotizar/page.tsx
const url = `https://router.project-osrm.org/route/v1/driving/${originCoords[1]},${originCoords[0]};${destinationCoords[1]},${destinationCoords[0]}?overview=full&geometries=geojson`;
const res = await fetch(url);
const data = await res.json();

if (data.code === 'Ok' && data.routes.length > 0) {
  const route = data.routes[0];
  const distKm = route.distance / 1000;
  // ...
}
```

## 4. Coordenadas de Enfoque y Centro Operativo
- **Mapeo de Coordenadas de Mar del Plata:** El mapa interactivo se inicializa en `[-38.0055, -57.5426]`. Se observa una ligera desviación respecto a las coordenadas objetivo solicitadas (`-37.9951, -57.6432`), aunque ambas se ubican dentro del ejido urbano de Mar del Plata.
- **Nivel de Zoom y Comportamiento Responsivo:**
    - Zoom inicial: `zoom={13}` (superior al `12` sugerido, ofreciendo mejor detalle inicial).
    - El mapa cuenta con un componente `MapUpdater` que ajusta automáticamente el zoom y el encuadre (`map.fitBounds`) cuando se calcula una ruta.
    - El componente de contacto (`contact-map.tsx`) utiliza un `iframe` de Google Maps en modo grayscale para el mapa estático de cobertura.

## 5. Acoplamiento de Negocio e Integración de IA
- **Conexión con Inteligencia Artificial (Genkit Flows):** El flujo `shipping-service-recommender-flow.ts` actúa como un consultor inteligente. Recibe la distancia calculada por el motor GIS y la urgencia del usuario para determinar el mejor servicio. La IA actúa como recomendador semántico basado en datos geográficos precisos.
- **Lógica de Tarifas y Alertas:**
    - **Recargo por Lluvia:** Implementado como un switch que añade un 50% extra al subtotal.
    - **Bultos Extra:** Suma un costo fijo de $1800 por unidad.
    - **UI/UX:** Se utilizan esqueletos de carga y manejo de errores mediante Toasts ante fallos de ruteo.
- **Snippet de lógica de tarifas:**
```tsx
// src/app/cotizar/page.tsx
const base = serviceType === 'express' ? 150 : 90;
const kmRate = serviceType === 'express' ? 30 : 15;
const kmPrice = Math.round(distKm * kmRate);
const subtotal = base + kmPrice;
const rainExtra = isRaining ? Math.round(subtotal * 0.5) : 0;
const packageExtra = extraPackages * 1800;
const total = subtotal + rainExtra + packageExtra;
```

**CONCLUSIÓN DE AUDITORÍA:** Se confirma la coexistencia de dos implementaciones. El archivo `src/app/cotizador/page.tsx` mantiene la arquitectura legacy (Google Maps), mientras que `src/app/cotizar/page.tsx` implementa la nueva arquitectura Open Source solicitada, cumpliendo con la independencia de APIs de pago y la optimización para Mar del Plata.
