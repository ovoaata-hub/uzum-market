import { useState, useEffect, useRef } from "react";

const punktlar = [
  {
    id: 1,
    nomi: "Toshkent sh., Mirobod tumani, Mehrjon ko'chasi, 2 uy",
    manzil: "Toshkent sh., Mirobod tumani, Mehrjon ko'chasi, 2 uy",
    kiyib_korish: true,
    lat: 41.2995,
    lng: 69.2401,
    ish_vaqti: {
      Dushanba: "10:00 - 20:00",
      Seshanba: "10:00 - 20:00",
      Chorshanba: "10:00 - 20:00",
      Payshanba: "10:00 - 20:00",
      Juma: "10:00 - 20:00",
      Shanba: "10:00 - 20:00",
      Yakshanba: "10:00 - 20:00",
    },
  },
  {
    id: 2,
    nomi: "Toshkent sh., Yashnobod tumani, 2 mavzesi, 6 uy",
    manzil: "Toshkent sh., Yashnobod tumani, 2 mavzesi, 6 uy",
    kiyib_korish: true,
    lat: 41.2856,
    lng: 69.2677,
    ish_vaqti: {
      Dushanba: "10:00 - 20:00",
      Seshanba: "10:00 - 20:00",
      Chorshanba: "10:00 - 20:00",
      Payshanba: "10:00 - 20:00",
      Juma: "10:00 - 20:00",
      Shanba: "10:00 - 20:00",
      Yakshanba: "10:00 - 20:00",
    },
  },
  {
    id: 3,
    nomi: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 14",
    manzil: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 14",
    kiyib_korish: false,
    lat: 41.2946,
    lng: 69.2068,
    ish_vaqti: {
      Dushanba: "09:00 - 19:00",
      Seshanba: "09:00 - 19:00",
      Chorshanba: "09:00 - 19:00",
      Payshanba: "09:00 - 19:00",
      Juma: "09:00 - 19:00",
      Shanba: "09:00 - 19:00",
      Yakshanba: "Dam olish",
    },
  },
  {
    id: 4,
    nomi: "Toshkent sh., Yunusobod tumani, 19-mavze, 8 uy",
    manzil: "Toshkent sh., Yunusobod tumani, 19-mavze, 8 uy",
    kiyib_korish: true,
    lat: 41.3367,
    lng: 69.2842,
    ish_vaqti: {
      Dushanba: "10:00 - 21:00",
      Seshanba: "10:00 - 21:00",
      Chorshanba: "10:00 - 21:00",
      Payshanba: "10:00 - 21:00",
      Juma: "10:00 - 21:00",
      Shanba: "10:00 - 21:00",
      Yakshanba: "10:00 - 21:00",
    },
  },
];

// Leaflet CDN orqali yuklash
function useLeaflet() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.L) { setReady(true); return; }

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => setReady(true);
    document.head.appendChild(script);
  }, []);

  return ready;
}

export default function TopshirishPunkti() {
  const [selected, setSelected] = useState(punktlar[0]);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const leafletReady = useLeaflet();

  // Map yaratish
  useEffect(() => {
    if (!leafletReady || !mapRef.current) return;
    if (mapInstanceRef.current) return;

    const L = window.L;

    const map = L.map(mapRef.current, {
      center: [41.3, 69.25],
      zoom: 12,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(map);

    mapInstanceRef.current = map;

    // Markerlar qo'shish
    punktlar.forEach((p) => {
      const isSelected = p.id === selected.id;

      const icon = L.divIcon({
        className: "",
        html: `<div style="
          width: ${isSelected ? "14px" : "12px"};
          height: ${isSelected ? "14px" : "12px"};
          background: ${isSelected ? "#2563eb" : "#64748b"};
          border: 2.5px solid #fff;
          border-radius: 50%;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
        "></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      const marker = L.marker([p.lat, p.lng], { icon })
        .addTo(map)
        .on("click", () => setSelected(p));

      markersRef.current.push({ id: p.id, marker });
    });
  }, [leafletReady]);

  // Tanlangan punkt o'zgarganda marker va map yangilash
  useEffect(() => {
    if (!mapInstanceRef.current || !window.L) return;
    const L = window.L;

    markersRef.current.forEach(({ id, marker }) => {
      const isSelected = id === selected.id;
      const icon = L.divIcon({
        className: "",
        html: `<div style="
          width: ${isSelected ? "16px" : "12px"};
          height: ${isSelected ? "16px" : "12px"};
          background: ${isSelected ? "#2563eb" : "#94a3b8"};
          border: 2.5px solid #fff;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          transition: all 0.2s;
        "></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      marker.setIcon(icon);
    });

    mapInstanceRef.current.flyTo([selected.lat, selected.lng], 14, {
      animate: true,
      duration: 0.8,
    });
  }, [selected]);

  return (
    <div className="container min-h-screen bg-white px-6 py-8 font-sans">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6 tracking-tight">
        Topshirish punkti
      </h1>

      <div className="flex gap-0 border border-gray-200 rounded-2xl overflow-hidden shadow-sm" style={{ height: "600px" }}>

        {/* Chap: Punktlar ro'yxati */}
        <div className="w-[420px] shrink-0 overflow-y-auto border-r border-gray-200">
          {punktlar.map((p, i) => (
            <div
              key={p.id}
              onClick={() => setSelected(p)}
              className={`px-5 py-5 cursor-pointer transition-colors
                ${selected.id === p.id ? "bg-blue-50" : "bg-white hover:bg-gray-50"}
                ${i !== 0 ? "border-t border-gray-200" : ""}
              `}
            >
              {/* Nomi */}
              <p className={`font-bold text-sm leading-snug mb-3
                ${selected.id === p.id ? "text-blue-700" : "text-gray-900"}
              `}>
                {p.nomi}
              </p>

              {/* Kiyib ko'rish */}
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>{p.kiyib_korish ? "Kiyib ko'rish joyi bor" : "Kiyib ko'rish joyi yo'q"}</span>
              </div>

              {/* Manzil */}
              <div className="flex items-start gap-2 text-gray-500 text-xs mb-3">
                <svg className="mt-0.5 shrink-0" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{p.manzil}</span>
              </div>

              {/* Ish vaqti */}
              <div className="flex items-start gap-2 text-xs text-gray-500">
                <svg className="mt-0.5 shrink-0" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div className="flex flex-col gap-0.5">
                  {Object.entries(p.ish_vaqti).map(([kun, vaqt]) => (
                    <div key={kun} className="flex gap-1">
                      <span className="w-24 text-gray-500">{kun}:</span>
                      <span className={`font-medium ${vaqt === "Dam olish" ? "text-red-400" : "text-gray-700"}`}>
                        {vaqt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* O'ng: Map */}
        <div className="flex-1 relative bg-gray-100">
          {!leafletReady && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
            </div>
          )}
          <div ref={mapRef} className="w-full h-full" />
        </div>
      </div>
    </div>
  );
}