import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { MapLocation } from '../types';

interface InteractiveMapProps {
  locations: MapLocation[];
  selectedId: string | null;
  onSelectLocation: (loc: MapLocation) => void;
  heightClass?: string;
}

const TOPIC_COLORS: Record<MapLocation['topic'], string> = {
  'tay-nam': '#B91C1C',
  'phia-bac': '#14213D',
  'bien-dao': '#0369A1'
};

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  locations,
  selectedId,
  onSelectLocation,
  heightClass = 'h-[480px] sm:h-[560px]'
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [15.5, 108.5],
      zoom: 5,
      minZoom: 4,
      maxZoom: 11,
      scrollWheelZoom: true
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 18
    }).addTo(map);

    // Explicit Vietnamese sovereignty labels for Hoàng Sa & Trường Sa
    L.tooltip({
      permanent: true,
      direction: 'top',
      className: 'sovereignty-label',
      offset: [0, -10]
    })
      .setLatLng([16.5, 112.0])
      .setContent('Quần đảo Hoàng Sa (Đà Nẵng, Việt Nam)')
      .addTo(map);

    L.tooltip({
      permanent: true,
      direction: 'bottom',
      className: 'sovereignty-label',
      offset: [0, 10]
    })
      .setLatLng([8.644, 111.919])
      .setContent('Quần đảo Trường Sa (Khánh Hòa, Việt Nam)')
      .addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = markersLayerRef.current;
    const map = mapInstanceRef.current;
    if (!layer || !map) return;

    layer.clearLayers();

    locations.forEach((loc) => {
      const isSelected = loc.id === selectedId;
      const color = TOPIC_COLORS[loc.topic];

      const marker = L.circleMarker([loc.lat, loc.lng], {
        radius: isSelected ? 11 : 8,
        fillColor: color,
        color: isSelected ? '#FBBF24' : '#FFFFFF',
        weight: isSelected ? 3.5 : 2,
        opacity: 1,
        fillOpacity: 0.92
      });

      marker.bindTooltip(`<strong>${loc.name}</strong><br/><span style="font-size:11px">${loc.period}</span>`, {
        direction: 'top',
        offset: [0, -6]
      });

      marker.on('click', () => {
        onSelectLocation(loc);
      });

      marker.addTo(layer);
    });
  }, [locations, selectedId, onSelectLocation]);

  useEffect(() => {
    if (!selectedId || !mapInstanceRef.current) return;
    const target = locations.find((l) => l.id === selectedId);
    if (target) {
      mapInstanceRef.current.panTo([target.lat, target.lng], { animate: true });
    }
  }, [selectedId, locations]);

  return (
    <div className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border border-[#E5DEC9] shadow-md z-10`}>
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};
