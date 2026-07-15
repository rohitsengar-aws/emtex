import { useEffect, useRef, useState } from "react";
import type { Office } from "@/components/offices-dialog";

export function OfficeMap({ offices, focusId }: { offices: Office[]; focusId?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<Record<string, any>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      // Fix default marker icons for Vite bundling
      const iconUrl = (await import("leaflet/dist/images/marker-icon.png")).default;
      const iconRetinaUrl = (await import("leaflet/dist/images/marker-icon-2x.png")).default;
      const shadowUrl = (await import("leaflet/dist/images/marker-shadow.png")).default;
      // @ts-expect-error private
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, { scrollWheelZoom: false }).setView([22.9, 82.5], 5);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);

      const bounds = L.latLngBounds([]);
      for (const o of offices) {
        const m = L.marker(o.coords).addTo(map);
        const tel = o.phone.replace(/[\s-]/g, "");
        m.bindPopup(
          `<div style="font-family:inherit;min-width:180px">
            <div style="font-weight:700;font-size:14px">${o.city}${o.isHead ? ' <span style="font-size:10px;background:#f97316;color:#fff;padding:2px 6px;border-radius:9999px;margin-left:4px">HEAD</span>' : ""}</div>
            ${o.address ? `<div style="font-size:12px;color:#555;margin-top:4px">${o.address}</div>` : ""}
            <div style="margin-top:6px"><a href="tel:${tel}" style="color:#f97316;font-weight:600;font-size:13px">${o.phone}</a></div>
          </div>`
        );
        markersRef.current[o.id] = m;
        bounds.extend(o.coords);
      }
      map.fitBounds(bounds, { padding: [40, 40] });
      mapRef.current = map;
      setReady(true);
    })();
    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markersRef.current = {};
      }
    };
  }, [offices]);

  useEffect(() => {
    if (!ready || !focusId) return;
    const marker = markersRef.current[focusId];
    const map = mapRef.current;
    if (marker && map) {
      map.flyTo(marker.getLatLng(), 11, { duration: 0.8 });
      marker.openPopup();
    }
  }, [focusId, ready]);

  return <div ref={containerRef} className="h-[460px] w-full rounded-xl border border-border bg-muted" />;
}
