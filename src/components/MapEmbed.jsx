import { CONFIG } from "../data/config";

const { lat, lon } = CONFIG.location;
const bbox = [lon - 0.085, lat - 0.055, lon + 0.085, lat + 0.055].map((n) => n.toFixed(4)).join("%2C");

export const MAP_LINK = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=13/${lat}/${lon}`;

export default function MapEmbed({ height }) {
  return (
    <iframe
      className="map"
      style={height ? { height } : undefined}
      title="Mapa de ubicación de Mapes's Wallets"
      loading="lazy"
      src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`}
    />
  );
}
