
import React, { useEffect, useRef } from 'react';

interface MapDisplayProps {
  location: { lat: number; lng: number } | null;
}

const MapDisplay: React.FC<MapDisplayProps> = ({ location }) => {
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  useEffect(() => {
    // Dynamically load Leaflet because it needs the window object
    const L = (window as any).L;
    if (!L || !location) return;

    if (!mapRef.current) {
      mapRef.current = L.map('map').setView([location.lat, location.lng], 15);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(mapRef.current);
    } else {
      mapRef.current.setView([location.lat, location.lng]);
    }

    if (markerRef.current) {
      markerRef.current.setLatLng([location.lat, location.lng]);
    } else {
      markerRef.current = L.marker([location.lat, location.lng]).addTo(mapRef.current)
        .bindPopup('Lokasi Pasangan Tercinta ❤️')
        .openPopup();
    }
  }, [location]);

  return (
    <div className="w-full h-[400px] rounded-2xl shadow-lg border-4 border-rose-200 overflow-hidden" id="map">
      {!location && (
        <div className="flex items-center justify-center h-full bg-rose-100 text-rose-500 font-medium">
          Menunggu koordinat lokasi...
        </div>
      )}
    </div>
  );
};

export default MapDisplay;
