import { motion } from "framer-motion";
import AlertBadge from "./AlertBadge";

interface BottomPanelProps {
  aqi: number;
}

const getAqiCategory = (aqi: number) => {
  if (aqi <= 50) return { label: "Good", level: "safe" as const };
  if (aqi <= 100) return { label: "Moderate", level: "moderate" as const };
  if (aqi <= 200) return { label: "Unhealthy", level: "moderate" as const };
  if (aqi <= 300) return { label: "Very Unhealthy", level: "hazardous" as const };
  return { label: "Hazardous", level: "hazardous" as const };
};

const sources = [
  { name: "Stubble Burning", pct: 34, color: "bg-danger" },
  { name: "Vehicle Emissions", pct: 28, color: "bg-warning" },
  { name: "Industrial", pct: 22, color: "bg-primary" },
  { name: "Dust & Construction", pct: 11, color: "bg-muted-foreground" },
  { name: "Other", pct: 5, color: "bg-muted" },
];

const BottomPanel = ({ aqi }: BottomPanelProps) => {
  const category = getAqiCategory(aqi);

  return (
    <div className="grid grid-cols-3 gap-3 h-full">
      {/* AQI Score */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="panel panel-hover p-4 flex items-center gap-4"
      >
        <div className={`font-mono text-5xl font-black tracking-tighter tabular-nums ${
          aqi > 200 ? "text-danger glow-danger" : aqi > 100 ? "text-warning glow-warning" : "text-safe glow-safe"
        }`}>
          {aqi}
        </div>
        <div>
          <p className="metric-label">Air Quality Index</p>
          <p className="font-mono text-sm font-bold text-foreground mt-1">{category.label}</p>
          <div className="mt-2">
            <AlertBadge level={category.level} />
          </div>
        </div>
      </motion.div>

      {/* Source Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="panel panel-hover p-4"
      >
        <p className="metric-label mb-3">Source Contribution</p>
        <div className="space-y-2">
          {sources.map((s) => (
            <div key={s.name} className="flex items-center gap-2">
              <div className="flex-1">
                <div className="flex justify-between mb-0.5">
                  <span className="text-[10px] text-muted-foreground font-mono">{s.name}</span>
                  <span className="text-[10px] text-foreground font-mono font-bold tabular-nums">{s.pct}%</span>
                </div>
                <div className="h-1 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${s.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${s.pct}%` }}
                    transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Risk Prediction */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="panel panel-hover p-4 ring-danger/20"
      >
        <p className="metric-label mb-2">Risk Prediction</p>
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-danger mt-1.5 animate-pulse-glow" />
            <div>
              <p className="text-xs font-mono font-bold text-danger">SEVERE INGRESS DETECTED</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Pollution wave from Punjab sector arriving in 3h 12m</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-warning mt-1.5" />
            <div>
              <p className="text-xs font-mono font-bold text-warning">ELEVATED RISK</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">AQI expected to breach 350 within next 6 hours</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
            <div>
              <p className="text-xs font-mono font-bold text-primary">WIND SHIFT</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">NW winds expected to shift to SE by midnight</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BottomPanel;
