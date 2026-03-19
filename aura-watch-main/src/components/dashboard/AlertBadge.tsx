interface AlertBadgeProps {
  level: "safe" | "moderate" | "hazardous";
}

const config = {
  safe: { label: "SAFE", className: "bg-safe/10 text-safe ring-safe/30" },
  moderate: { label: "MODERATE", className: "bg-warning/10 text-warning ring-warning/30" },
  hazardous: { label: "HAZARDOUS", className: "bg-danger/10 text-danger ring-danger/30 animate-pulse-glow" },
};

const AlertBadge = ({ level }: AlertBadgeProps) => {
  const { label, className } = config[level];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] ring-1 ${className}`}>
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
};

export default AlertBadge;
