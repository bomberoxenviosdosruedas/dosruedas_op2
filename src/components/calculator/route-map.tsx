
'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for Leaflet default icons in Next.js
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

interface RouteMapProps {
  originCoords: [number, number] | null;
  destinationCoords: [number, number] | null;
  routeGeometry: [number, number][] | null;
}

function MapUpdater({ origin, destination, geometry }: { 
  origin: [number, number] | null; 
  destination: [number, number] | null;
  geometry: [number, number][] | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (geometry && geometry.length > 0) {
      const bounds = L.latLngBounds(geometry);
      map.fitBounds(bounds, { padding: [50, 50] });
    } else if (origin) {
      map.setView(origin, 14);
    }
  }, [origin, destination, geometry, map]);

  return null;
}

export default function RouteMap({ originCoords, destinationCoords, routeGeometry }: RouteMapProps) {
  const center: [number, number] = [-38.0055, -57.5426]; // Mar del Plata Center

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer 
        center={center} 
        zoom={13} 
        scrollWheelZoom={true} 
        className="w-full h-full"
        zoomControl={false}
      >
        {/* CartoDB Dark Matter Tiles */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        <MapUpdater origin={originCoords} destination={destinationCoords} geometry={routeGeometry} />

        {originCoords && <Marker position={originCoords} />}
        {destinationCoords && <Marker position={destinationCoords} />}
        {routeGeometry && (
          <Polyline 
            positions={routeGeometry} 
            pathOptions={{ color: '#f59e0b', weight: 5, opacity: 0.8 }} 
          />
        )}
      </MapContainer>
    </div>
  );
}
