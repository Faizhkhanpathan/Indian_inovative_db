import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const cities = [
  { id: "delhi", name: "Delhi NCR", lat: 28.6139, lng: 77.209 },
  { id: "mumbai", name: "Mumbai", lat: 19.076, lng: 72.8777 },
  { id: "pune", name: "Pune", lat: 18.5204, lng: 73.8567 },
  { id: "nagpur", name: "Nagpur", lat: 21.1458, lng: 79.0882 },
];

interface CitySelectorProps {
  value: string;
  onChange: (city: string) => void;
}

const CitySelector = ({ value, onChange }: CitySelectorProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[160px] rounded-sm bg-card/50 backdrop-blur-xl ring-1 ring-border border-0 text-foreground font-mono text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="bg-card/95 backdrop-blur-xl border-border rounded-sm">
        {cities.map((city) => (
          <SelectItem key={city.id} value={city.id} className="font-mono text-xs text-foreground">
            {city.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export { cities };
export default CitySelector;
