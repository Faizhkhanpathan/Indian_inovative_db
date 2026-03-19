import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface SimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
  target?: string;
  intensity?: string;
}

const simulationData: Record<string, { eta: string; impact: string; velocity: string; confidence: string }> = {
  Punjab: { eta: "3h 12m", impact: "+45 PM2.5", velocity: "14km/h SE", confidence: "94.2%" },
  Haryana: { eta: "2h 08m", impact: "+62 PM2.5", velocity: "18km/h E", confidence: "91.7%" },
  "UP East": { eta: "5h 30m", impact: "+28 PM2.5", velocity: "9km/h NW", confidence: "87.3%" },
  Rajasthan: { eta: "8h 15m", impact: "+15 PM2.5", velocity: "6km/h NE", confidence: "72.8%" },
  Gujarat: { eta: "6h 45m", impact: "+22 PM2.5", velocity: "11km/h S", confidence: "80.1%" },
  default: { eta: "4h 00m", impact: "+30 PM2.5", velocity: "10km/h", confidence: "85.0%" },
};

const PollutionSimulator = ({ isOpen, onClose, source = "Unknown", target = "Delhi", intensity = "medium" }: SimulatorProps) => {
  const [timeRange, setTimeRange] = useState<"current" | "4h" | "8h">("current");
  const data = simulationData[source] || simulationData.default;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          className="absolute right-0 top-0 bottom-0 w-80 bg-card/95 backdrop-blur-xl ring-1 ring-border z-20 flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">Pollution Flow Simulator</span>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground text-sm">✕</button>
            </div>
            <p className="font-mono text-sm font-bold text-foreground">
              {source} → {target}
            </p>
            <span className={`inline-block mt-1 text-[10px] font-bold uppercase tracking-[0.15em] ${
              intensity === "high" ? "text-danger" : intensity === "medium" ? "text-warning" : "text-safe"
            }`}>
              {intensity.toUpperCase()} THREAT VECTOR
            </span>
          </div>

          {/* Metrics */}
          <div className="p-4 space-y-4 flex-1 overflow-auto">
            <div className="grid grid-cols-2 gap-3">
              <div className="panel p-3">
                <p className="metric-label">Arrival ETA</p>
                <p className="font-mono text-lg font-bold text-danger tabular-nums mt-1">{data.eta}</p>
              </div>
              <div className="panel p-3">
                <p className="metric-label">Impact</p>
                <p className="font-mono text-lg font-bold text-warning tabular-nums mt-1">{data.impact}</p>
              </div>
              <div className="panel p-3">
                <p className="metric-label">Velocity</p>
                <p className="font-mono text-sm font-bold text-foreground tabular-nums mt-1">{data.velocity}</p>
              </div>
              <div className="panel p-3">
                <p className="metric-label">Confidence</p>
                <p className="font-mono text-sm font-bold text-primary tabular-nums mt-1">{data.confidence}</p>
              </div>
            </div>

            {/* Time Selector */}
            <div>
              <p className="metric-label mb-2">Prediction Window</p>
              <div className="flex gap-1">
                {(["current", "4h", "8h"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTimeRange(t)}
                    className={`flex-1 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] font-mono rounded-sm transition-all duration-200 ${
                      timeRange === t
                        ? "bg-primary/20 text-primary ring-1 ring-primary/30"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t === "current" ? "NOW" : t}
                  </button>
                ))}
              </div>
            </div>

            {/* Spread visualization */}
            <div className="panel p-3">
              <p className="metric-label mb-2">Atmospheric Spread</p>
              <div className="relative h-32 overflow-hidden rounded-sm">
                <svg viewBox="0 0 200 100" className="w-full h-full">
                  <defs>
                    <radialGradient id="spread">
                      <stop offset="0%" stopColor="hsl(0 84% 60%)" stopOpacity="0.6" />
                      <stop offset="50%" stopColor="hsl(38 92% 50%)" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                  </defs>
                  <motion.ellipse
                    cx="100"
                    cy="50"
                    initial={{ rx: 20, ry: 15 }}
                    animate={{
                      rx: timeRange === "current" ? 30 : timeRange === "4h" ? 55 : 80,
                      ry: timeRange === "current" ? 20 : timeRange === "4h" ? 35 : 50,
                    }}
                    transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
                    fill="url(#spread)"
                  />
                  <circle cx="100" cy="50" r="3" fill="hsl(199 89% 48%)" />
                  <text x="100" y="70" textAnchor="middle" fontSize="8" fill="hsl(215 16% 47%)" fontFamily="monospace">
                    {target}
                  </text>
                </svg>
              </div>
            </div>

            {/* Source info */}
            <div className="panel p-3">
              <p className="metric-label mb-2">Source Intelligence</p>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type</span>
                  <span className="text-foreground">Stubble Combustion</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sector</span>
                  <span className="text-foreground">{source}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-danger">ACTIVE</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PollutionSimulator;
