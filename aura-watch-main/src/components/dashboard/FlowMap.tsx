"use client";
import React, { useEffect, useState, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { motion, AnimatePresence } from "framer-motion";
import { Activity } from "lucide-react";

/* ---------------- DATA ---------------- */
const SOURCES = [
  { name: "Punjab Pollution", lat: 30.9, lng: 75.8, strength: 1.5 },
  { name: "Industrial Belt", lat: 28.4, lng: 77.3, strength: 1.2 }
];

const STATIONS = [
  { name: "Anand Vihar", lat: 28.66, lng: 77.31, aqi: 220 },
  { name: "Dwarka", lat: 28.57, lng: 77.07, aqi: 140 },
  { name: "ITO", lat: 28.63, lng: 77.24, aqi: 180 },
  { name: "Noida", lat: 28.62, lng: 77.38, aqi: 160 },
  { name: "Gurgaon", lat: 28.49, lng: 77.09, aqi: 190 }
];

/* ---------------- AQI COLOR ---------------- */
const getFlowColor = (aqi: number) => {
  if (aqi > 200) return "rgba(180,0,255,0.9)";
  if (aqi > 180) return "rgba(255,60,60,0.9)";
  if (aqi > 150) return "rgba(255,140,0,0.8)";
  return "rgba(80,180,255,0.6)";
};

/* ---------------- WIND SIMULATION ---------------- */
const createFlowLayer = (map: L.Map) => {
  const canvas = L.DomUtil.create("canvas") as HTMLCanvasElement;
  const size = map.getSize();

  canvas.width = size.x;
  canvas.height = size.y;
  canvas.style.position = "absolute";
  canvas.style.pointerEvents = "none";

  map.getPanes().overlayPane.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;

  // 🔥 PARTICLES (like real wind system)
  const particles = Array.from({ length: 250 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    life: Math.random() * 100
  }));

  // 🌬️ get wind vector based on nearest source
  const getWindVector = (lat: number, lng: number) => {
    let vx = 0;
    let vy = 0;

    SOURCES.forEach(src => {
      const dx = lat - src.lat;
      const dy = lng - src.lng;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const influence = src.strength / (dist + 0.1);

      vx += influence * dx;
      vy += influence * dy;
    });

    return { vx, vy };
  };

  const animate = () => {
    // ✨ smooth fading trail
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = "rgba(0,0,0,0.92)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "source-over";

    particles.forEach(p => {
      const latlng = map.containerPointToLatLng([p.x, p.y]);

      const { vx, vy } = getWindVector(latlng.lat, latlng.lng);

      // turbulence (natural randomness)
      const noiseX = (Math.random() - 0.5) * 0.2;
      const noiseY = (Math.random() - 0.5) * 0.2;

      const nx = p.x + vx * 0.8 + noiseX;
      const ny = p.y + vy * 0.8 + noiseY;

      // find nearest station → color
      let nearestAQI = 100;
      let minDist = Infinity;

      STATIONS.forEach(s => {
        const d = Math.hypot(latlng.lat - s.lat, latlng.lng - s.lng);
        if (d < minDist) {
          minDist = d;
          nearestAQI = s.aqi;
        }
      });

      const color = getFlowColor(nearestAQI);

      // glow effect
      ctx.shadowBlur = nearestAQI > 180 ? 10 : 4;
      ctx.shadowColor = color;

      ctx.strokeStyle = color;
      ctx.lineWidth = nearestAQI > 180 ? 2 : 1;

      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      p.x = nx;
      p.y = ny;

      // reset particles smoothly
      if (
        p.x < 0 ||
        p.y < 0 ||
        p.x > canvas.width ||
        p.y > canvas.height
      ) {
        p.x = Math.random() * canvas.width;
        p.y = Math.random() * canvas.height;
      }
    });

    requestAnimationFrame(animate);
  };

  animate();
  return () => canvas.remove();
};

/* ---------------- COMPONENT ---------------- */
export default function FlowMap() {
  const mapRef = useRef<L.Map | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const map = L.map("map", {
      zoomControl: false,
      attributionControl: false
    }).setView([28.65, 77.2], 10);

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    ).addTo(map);

    mapRef.current = map;
    setLoading(false);

    // markers
    STATIONS.forEach(s => {
      L.circleMarker([s.lat, s.lng], {
        radius: 8,
        fillColor: getFlowColor(s.aqi),
        color: "#fff",
        weight: 1,
        fillOpacity: 0.9
      })
        .addTo(map)
        .bindPopup(`${s.name} AQI: ${s.aqi}`);
    });

    const cleanup = createFlowLayer(map);

    return () => {
      map.remove();
      cleanup();
    };
  }, []);

  return (
    <div className="relative w-full h-[600px] rounded-3xl overflow-hidden border border-slate-800">

      <div id="map" className="absolute inset-0" />

      <AnimatePresence>
        {loading && (
          <motion.div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10">
            <Activity className="animate-spin text-cyan-400" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-4 left-4 bg-black/40 text-xs px-3 py-2 rounded-xl text-white backdrop-blur-sm">
        🌬 Live Wind Simulation • AQI Driven Flow
      </div>
    </div>
  );
}