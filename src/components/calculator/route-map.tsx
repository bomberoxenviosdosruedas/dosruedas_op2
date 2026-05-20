'use client';

import React from 'react';
import { GoogleMap, DirectionsRenderer } from '@react-google-maps/api';

interface RouteMapProps {
  directions: google.maps.DirectionsResult | null;
}

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

const center = {
  lat: -38.0055, 
  lng: -57.5426,
};

const options = {
  disableDefaultUI: true,
  zoomControl: true,
  styles: [
    { "elementType": "geometry", "stylers": [{ "color": "#121721" }] },
    { "elementType": "labels.text.fill", "stylers": [{ "color": "#4d5d7a" }] },
    { "elementType": "labels.text.stroke", "stylers": [{ "color": "#121721" }] },
    { "featureType": "administrative", "elementType": "geometry.stroke", "stylers": [{ "color": "#2c364c" }] },
    { "featureType": "administrative.land_parcel", "elementType": "labels.text.fill", "stylers": [{ "color": "#4d5d7a" }] },
    { "featureType": "landscape.natural", "elementType": "geometry", "stylers": [{ "color": "#0d1117" }] },
    { "featureType": "poi", "elementType": "geometry", "stylers": [{ "color": "#121721" }] },
    { "featureType": "poi", "elementType": "labels.text.fill", "stylers": [{ "color": "#4d5d7a" }] },
    { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#1b2331" }] },
    { "featureType": "road.highway", "elementType": "geometry", "stylers": [{ "color": "#232d3f" }] },
    { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#050810" }] }
  ],
};

export default function RouteMap({ directions }: RouteMapProps) {
  return (
    <div className="w-full h-full relative">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={13}
        center={center}
        options={options}
      >
        {directions && <DirectionsRenderer directions={directions} options={{
          polylineOptions: {
            strokeColor: '#f59e0b',
            strokeWeight: 5,
            strokeOpacity: 0.9
          },
          markerOptions: {
            visible: true
          }
        }} />}
      </GoogleMap>
    </div>
  );
}
