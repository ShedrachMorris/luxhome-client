"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Property } from "@/types/property";


const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});


function FitBounds({ properties }: { properties: Property[] }) {
  const map = useMap();
  useEffect(() => {
    if (properties.length === 0) return;
    const validProperties = properties.filter(
      (p) =>
        p.coordinates &&
        p.coordinates.coordinates &&
        p.coordinates.coordinates.length >= 2
    );

    const bounds = L.latLngBounds(
      validProperties.map((p) => [
        p.coordinates.coordinates[1],
        p.coordinates.coordinates[0],
      ])
    );
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [properties, map]);
  return null;
}

interface MapLeafletProps {
  properties: Property[];
}

export default function MapLeaflet({ properties }: MapLeafletProps) {
  // Default to Lagos roughly if no properties
  const defaultPosition: [number, number] = [6.5244, 3.3792];

  const validProperties = properties.filter(
    (p) =>
      p.coordinates &&
      p.coordinates.coordinates &&
      p.coordinates.coordinates.length >= 2
  );

  return (
    <div className="w-full h-[400px] bg-slate-100 z-0 relative">
      <MapContainer
        center={defaultPosition}
        zoom={12}
        scrollWheelZoom={false}
        className="w-full h-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {validProperties.map((prop) => (
          <Marker
            key={prop._id}
            position={[
              prop.coordinates.coordinates[1],
              prop.coordinates.coordinates[0],
            ]}
            icon={customIcon}
          >
            <Popup>
              <strong>{prop.title}</strong>
              <br />
              {prop.location}
              <br />₦{prop.price.toLocaleString()}
            </Popup>
          </Marker>
        ))}
        {<FitBounds properties={validProperties} />}
      </MapContainer>
    </div>
  );
}
