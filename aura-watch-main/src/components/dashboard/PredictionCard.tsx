import { motion } from "framer-motion";

interface PredictionCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: React.ReactNode;
  urgent?: boolean;
}

const PredictionCard = ({ title, value, subtitle, icon, urgent }: PredictionCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`panel p-4 ${urgent ? "ring-danger/30 bg-danger/5" : ""}`}
    >
      {urgent && (
        <div className="absolute inset-0 bg-danger/5 animate-pulse-glow rounded-lg" />
      )}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <p className="metric-label">{title}</p>
          {icon && <span className="text-primary">{icon}</span>}
        </div>
        <p className="font-mono text-xl font-bold text-foreground tabular-nums">{value}</p>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </div>
    </motion.div>
  );
};

export default PredictionCard;
