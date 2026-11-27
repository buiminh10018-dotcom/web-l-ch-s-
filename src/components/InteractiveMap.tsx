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
  const onSelectRef = useRef(onSelectLocation);
  const prevLocationsCountRef = useRef<number>(locations.length);

  useEffect(() => {
    onSelectRef.current = onSelectLocation;
  }, [onSelectLocation]);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [15.5, 108.5],
      zoom: 5,
      minZoom: 4,
      maxZoom: 12,
      scrollWheelZoom: true
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);

    // Explicit Vietnamese sovereignty labels for Hoàng Sa & Trường Sa using DivIcon
    const createSovereigntyMarker = (lat: number, lng: number, label: string) => {
      const icon = L.divIcon({
        className: 'sovereignty-div-icon',
        html: `<div class="sovereignty-badge">${label}</div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 12]
      });
      return L.marker([lat, lng], { icon, interactive: false }).addTo(map);
    };

    createSovereigntyMarker(16.9, 112.0, 'Quần đảo Hoàng Sa (Đà Nẵng, Việt Nam)');
    createSovereigntyMarker(8.15, 111.92, 'Quần đảo Trường Sa (Khánh Hòa, Việt Nam)');

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      window.clearTimeout(timer);
      resizeObserver?.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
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

      marker.bindTooltip(
        `<strong>${loc.name}</strong><br/><span style="font-size:11px">${loc.period}</span>`,
        {
          direction: 'top',
          offset: [0, -6]
        }
      );

      marker.on('click', () => {
        onSelectRef.current(loc);
      });

      marker.addTo(layer);
    });

    if (prevLocationsCountRef.current !== locations.length && locations.length > 0) {
      const bounds = L.latLngBounds(locations.map((l) => [l.lat, l.lng] as [number, number]));
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 7, animate: true });
    }
    prevLocationsCountRef.current = locations.length;
  }, [locations, selectedId]);

  useEffect(() => {
    if (!selectedId || !mapInstanceRef.current) return;
    const target = locations.find((l) => l.id === selectedId);
    if (target) {
      mapInstanceRef.current.panTo([target.lat, target.lng], { animate: true });
    }
  }, [selectedId, locations]);

  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border border-[#E5DEC9] shadow-md z-10 bg-[#E5E7EB]`}
    >
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};
