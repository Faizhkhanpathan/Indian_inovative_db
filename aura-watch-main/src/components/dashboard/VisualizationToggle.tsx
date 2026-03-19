interface VisualizationToggleProps {
  value: string;
  onChange: (v: string) => void;
}

const layers = [
  { id: "aqi", label: "AQI" },
  { id: "pm25", label: "PM2.5" },
  { id: "wind", label: "WIND" },
];

const VisualizationToggle = ({ value, onChange }: VisualizationToggleProps) => {
  return (
    <div className="flex items-center gap-0.5 rounded-sm bg-card/50 backdrop-blur-xl ring-1 ring-border p-0.5">
      {layers.map((l) => (
        <button
          key={l.id}
          onClick={() => onChange(l.id)}
          className={`px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] font-mono rounded-sm transition-all duration-200 ${
            value === l.id
              ? "bg-primary/20 text-primary ring-1 ring-primary/30"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

export default VisualizationToggle;
