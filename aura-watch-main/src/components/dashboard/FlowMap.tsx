import React, { useEffect, useState, useCallback, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Wind, ShieldAlert, Zap, Radio } from 'lucide-react';

// --- Types & Interfaces ---
interface AQIData {
  Station: string;
  Latitude: number;
  Longitude: number;
  PM2_5: number;
  PM10: number;
  trend: 'up' | 'down' | 'stable';
}

// --- Simulation Constants ---
const POLLUTION_SOURCES = [
  { name: "Punjab Ingress", lat: 30.90, lon: 75.85, color: '#ff4444' },
  { name: "Industrial Corridor", lat: 28.39, lon: 77.30, color: '#ff8800' }
];

const STATIONS: AQIData[] = [
  { Station: "Anand Vihar", Latitude: 28.66, Longitude: 77.31, PM2_5: 210, PM10: 320, trend: 'up' },
  { Station: "Dwarka Sec 8", Latitude: 28.57, Longitude: 77.07, PM2_5: 140, PM10: 210, trend: 'stable' },
  { Station: "ITO Delhi", Latitude: 28.63, Longitude: 77.24, PM2_5: 185, PM10: 280, trend: 'up' },
  { Station: "Sector 62 Noida", Latitude: 28.62, Longitude: 77.38, PM2_5: 160, PM10: 240, trend: 'down' },
  { Station: "Cyber City GGM", Latitude: 28.49, Longitude: 77.09, PM2_5: 190, PM10: 290, trend: 'up' }
];

const FlowMap: React.FC = () => {
  const mapRef = useRef<L.Map | null>(null);
  const [aqiData, setAqiData] = useState<AQIData[]>(STATIONS);
  const [simLog, setSimLog] = useState<string[]>(["Neural Grid Active", "Flow Analysis Initialized"]);
  const [loading, setLoading] = useState(true);

  const getAQIColor = (val: number) => {
    if (val > 200) return '#ff3333';
    if (val > 150) return '#ff8800';
    return '#00ff88';
  };

  // 1. Simulation Logic: UI Updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAqiData(prev => prev.map(s => ({
        ...s,
        PM2_5: Math.max(100, s.PM2_5 + (Math.floor(Math.random() * 6) - 2)),
        trend: Math.random() > 0.5 ? 'up' : 'down'
      })));
      
      const events = ["Vector Stream High", "Ingress Detected", "Grid Saturation 84%", "Thermal Inversion"];
      setSimLog(prev => [events[Math.floor(Math.random() * events.length)], ...prev.slice(0, 3)]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 2. Neon Flow Line Animation
  const createFlowLine = useCallback((map: L.Map, from: [number, number], to: [number, number], color: string) => {
    const pathOptions = {
      color: color,
      weight: 2,
      opacity: 0.6,
      dashArray: '10, 20',
      lineCap: 'round' as L.LineCap
    };

    const polyline = L.polyline([from, to], pathOptions).addTo(map);

    // Animation loop for dash offset
    let offset = 0;
    const animate = () => {
      offset -= 1;
      polyline.setStyle({ dashOffset: offset.toString() });
      if (mapRef.current) {
        requestAnimationFrame(animate);
      }
    };
    animate();

    // Add a pulsing glow at the source
    L.circleMarker(from, {
      radius: 6,
      fillColor: color,
      color: '#fff',
      weight: 1,
      fillOpacity: 0.8
    }).addTo(map);
  }, []);

  // 3. Map Initialization
  useEffect(() => {
    const map = L.map('sim-map', { 
      zoomControl: false,
      attributionControl: false 
    }).setView([28.65, 77.15], 9);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(map);
    mapRef.current = map;
    setLoading(false);

    // Initialize all flow lines at once
    POLLUTION_SOURCES.forEach(source => {
      STATIONS.forEach(station => {
        createFlowLine(map, [source.lat, source.lon], [station.Latitude, station.Longitude], source.color);
      });
    });

    // Add Station Markers
    STATIONS.forEach(s => {
      const marker = L.circleMarker([s.Latitude, s.Longitude], {
        radius: 8,
        fillColor: getAQIColor(s.PM2_5),
        color: '#fff',
        weight: 2,
        fillOpacity: 0.9
      }).addTo(map);
      marker.bindTooltip(s.Station, { permanent: false, direction: 'top' });
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [createFlowLine]);

  return (
    <div className="relative w-full h-[600px] bg-black rounded-3xl overflow-hidden border border-slate-800 font-mono text-white shadow-2xl">
      
      {/* HUD Header */}
      <div className="absolute top-6 left-6 z-[1000] pointer-events-none">
        <div className="bg-slate-900/90 backdrop-blur-md border-l-4 border-cyan-500 p-4 rounded-r-xl shadow-2xl">
          <div className="flex items-center gap-3">
            <Radio className="text-cyan-400 animate-pulse" size={20} />
            <h1 className="text-lg font-black tracking-tighter uppercase italic text-cyan-50">
              NCR_Flow_Matrix
            </h1>
          </div>
          <div className="text-[9px] text-cyan-500/70 font-bold mt-1 tracking-[0.4em] uppercase">
            Constant Ingress Visualization
          </div>
        </div>
      </div>

      {/* Main Map */}
      <div id="sim-map" className="absolute inset-0 z-0" />

      {/* Left Sidebar: Telemetry */}
      <div className="absolute left-6 bottom-10 z-[1000] w-64 pointer-events-none">
        <div className="bg-black/80 backdrop-blur-md border border-slate-800 p-4 rounded-xl pointer-events-auto">
          <div className="text-[10px] font-black text-slate-500 uppercase mb-3 flex items-center gap-2">
            <Zap size={12} className="text-yellow-500" /> Vector Feed
          </div>
          <div className="space-y-1.5">
            {simLog.map((log, i) => (
              <div key={i} className="text-[9px] font-mono flex items-center gap-2 text-slate-400">
                <span className="text-cyan-600 font-bold">»</span> {log}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar: Node Data */}
      <div className="absolute right-6 top-6 z-[1000] w-56 pointer-events-none">
        <div className="bg-black/80 backdrop-blur-md border border-slate-800 p-4 rounded-xl pointer-events-auto">
          <h3 className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest border-b border-slate-800 pb-2">Sensor Array</h3>
          <div className="space-y-4">
            {aqiData.map((station) => (
              <div key={station.Station} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-slate-300 font-bold">{station.Station}</span>
                  <span className="text-slate-500">{station.PM2_5}</span>
                </div>
                <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full"
                    animate={{ 
                      width: `${(station.PM2_5 / 400) * 100}%`,
                      backgroundColor: getAQIColor(station.PM2_5),
                      boxShadow: `0 0 10px ${getAQIColor(station.PM2_5)}`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extreme Alert */}
      <div className="absolute bottom-8 right-8 z-[1000]">
        <div className="bg-slate-950 border border-red-500/50 p-4 rounded-lg backdrop-blur-md flex items-center gap-4">
            <div className="p-2 bg-red-500/20 rounded-full">
                <ShieldAlert className="text-red-500 animate-bounce" size={20} />
            </div>
            <div>
                <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">Atmospheric Breach</p>
                <p className="text-[9px] text-slate-500 uppercase">Redirecting Scrubbers...</p>
            </div>
        </div>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[2000] bg-black flex flex-col items-center justify-center"
          >
            <Activity className="text-cyan-500 animate-spin mb-4" size={32} />
            <p className="text-[10px] tracking-[0.5em] text-cyan-500 uppercase font-black">Building Vector Grid</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FlowMap;