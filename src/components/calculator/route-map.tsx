
'use client';

import React from 'react';
import { GoogleMap, DirectionsRenderer } from '@react-google-maps/api';

interface RouteMapProps {
  directions: google.maps.DirectionsResult | null;
}

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '2rem',
};

const center = {
  lat: -38.0055, // Mar del Plata Center
  lng: -57.5426,
};

const options = {
  disableDefaultUI: true,
  zoomControl: true,
  styles: [
    {
      "featureType": "all",
      "elementType": "geometry.fill",
      "stylers": [{"weight": "2.00"}]
    },
    {
      "featureType": "all",
      "elementType": "geometry.stroke",
      "stylers": [{"color": "#9c9c9c"}]
    },
    {
      "featureType": "all",
      "elementType": "labels.text",
      "stylers": [{"visibility": "on"}]
    },
    {
      "featureType": "landscape",
      "elementType": "all",
      "stylers": [{"color": "#f2f2f2"}]
    },
    {
      "featureType": "poi",
      "elementType": "all",
      "stylers": [{"visibility": "off"}]
    },
    {
      "featureType": "road",
      "elementType": "all",
      "stylers": [{"saturation": -100}, {"lightness": 45}]
    },
    {
      "featureType": "road.highway",
      "elementType": "all",
      "stylers": [{"visibility": "simplified"}]
    },
    {
      "featureType": "road.arterial",
      "elementType": "labels.icon",
      "stylers": [{"visibility": "off"}]
    },
    {
      "featureType": "transit",
      "elementType": "all",
      "stylers": [{"visibility": "off"}]
    },
    {
      "featureType": "water",
      "elementType": "all",
      "stylers": [{"color": "#ffd200"}, {"visibility": "on"}]
    }
  ],
};

export default function RouteMap({ directions }: RouteMapProps) {
  return (
    <div className="w-full h-full relative group">
      <div className="absolute inset-0 bg-primary/5 rounded-[2rem] -rotate-1 group-hover:rotate-0 transition-transform duration-500" />
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={13}
        center={center}
        options={options}
      >
        {directions && <DirectionsRenderer directions={directions} options={{
          polylineOptions: {
            strokeColor: '#f59e0b',
            strokeWeight: 6,
            strokeOpacity: 0.8
          }
        }} />}
      </GoogleMap>
    </div>
  );
}
