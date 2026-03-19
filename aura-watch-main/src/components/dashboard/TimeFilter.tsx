interface TimeFilterProps {
  value: string;
  onChange: (v: string) => void;
}

const options = [
  { id: "live", label: "LIVE" },
  { id: "4h", label: "4H" },
  { id: "24h", label: "24H" },
];

const TimeFilter = ({ value, onChange }: TimeFilterProps) => {
  return (
    <div className="flex items-center gap-0.5 rounded-sm bg-card/50 backdrop-blur-xl ring-1 ring-border p-0.5">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={`px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] font-mono rounded-sm transition-all duration-200 ${
            value === opt.id
              ? "bg-primary/20 text-primary ring-1 ring-primary/30"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};

export default TimeFilter;
