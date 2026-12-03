import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

export default function GeoMap({ geo }) {
  if (!geo || !geo.available || geo.latitude == null) {
    return (
      <p className="hint">
        Location not available{geo && geo.reason ? `: ${geo.reason}` : "."} The backend needs the free GeoLite2 database
        to place the origin IP on the map.
      </p>
    );
  }
  const pos = [geo.latitude, geo.longitude];
  return (
    <>
      <div className="map-wrap">
        <MapContainer center={pos} zoom={4} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
          <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <CircleMarker center={pos} radius={14} pathOptions={{ color: "#E5384A", fillColor: "#E5384A", fillOpacity: 0.55 }}>
            <Popup>
              {geo.ip}
              <br />
              {[geo.city, geo.country].filter(Boolean).join(", ")}
            </Popup>
          </CircleMarker>
        </MapContainer>
      </div>
      <dl className="kv">
        <dt>Origin IP</dt><dd>{geo.ip}</dd>
        <dt>Location</dt><dd>{[geo.city, geo.country].filter(Boolean).join(", ") || "-"}</dd>
        <dt>Network</dt><dd>{geo.asn ? `AS${geo.asn} ${geo.org || ""}` : geo.org || "-"}</dd>
      </dl>
      <p className="hint">Approximate location of the sending server / proxy, not the attacker's physical location.</p>
    </>
  );
}
