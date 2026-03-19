import { motion } from "framer-motion";

interface MetricModuleProps {
  label: string;
  value: number | string;
  unit: string;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  status?: "safe" | "warning" | "danger";
}

const statusColors: Record<string, string> = {
  safe: "text-safe glow-safe",
  warning: "text-warning glow-warning",
  danger: "text-danger glow-danger",
};

const trendIcons: Record<string, string> = {
  up: "▲",
  down: "▼",
  stable: "●",
};

const MetricModule = ({ label, value, unit, trend = "stable", trendValue, status = "safe" }: MetricModuleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel panel-hover group p-3 flex-1 min-w-[140px]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <p className="metric-label">{label}</p>
      <div className="flex items-baseline gap-2 mt-1">
        <span className={`font-mono text-2xl font-bold tabular-nums ${statusColors[status] || "text-foreground"}`}>
          {value}
        </span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
      {trend && trendValue && (
        <div className={`flex items-center gap-1 mt-1 text-xs ${
          trend === "up" ? "text-danger" : trend === "down" ? "text-safe" : "text-muted-foreground"
        }`}>
          <span className="text-[10px]">{trendIcons[trend]}</span>
          <span className="font-mono tabular-nums">{trendValue}</span>
        </div>
      )}
    </motion.div>
  );
};

export default MetricModule;
