import { useState } from "react";
import MetricModule from "@/components/dashboard/MetricModule";
import FlowMap from "@/components/dashboard/FlowMap";
import PredictionCard from "@/components/dashboard/PredictionCard";
import TrendChart from "@/components/dashboard/TrendChart";
import BottomPanel from "@/components/dashboard/BottomPanel";
import CitySelector from "@/components/dashboard/CitySelector";
import TimeFilter from "@/components/dashboard/TimeFilter";
import VisualizationToggle from "@/components/dashboard/VisualizationToggle";
import PollutionSimulator from "@/components/dashboard/PollutionSimulator";
import AlertBadge from "@/components/dashboard/AlertBadge";

const cityData: Record<string, { aqi: number; pm25: number; pm10: number; no2: number; co: number; wind: number; windDir: string }> = {
  delhi: { aqi: 312, pm25: 142, pm10: 245, no2: 68, co: 2.4, wind: 14, windDir: "NW" },
  mumbai: { aqi: 145, pm25: 62, pm10: 98, no2: 42, co: 1.2, wind: 18, windDir: "W" },
  pune: { aqi: 120, pm25: 48, pm10: 78, no2: 35, co: 0.9, wind: 12, windDir: "SW" },
  nagpur: { aqi: 195, pm25: 88, pm10: 156, no2: 52, co: 1.8, wind: 8, windDir: "E" },
};

const getStatus = (v: number, thresholds: [number, number]): "safe" | "warning" | "danger" => {
  if (v <= thresholds[0]) return "safe";
  if (v <= thresholds[1]) return "warning";
  return "danger";
};

const Index = () => {
  const [city, setCity] = useState("delhi");
  const [timeFilter, setTimeFilter] = useState("live");
  const [vizLayer, setVizLayer] = useState("aqi");
  const [simulatorOpen, setSimulatorOpen] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState<{ source: string; target: string; intensity: string } | null>(null);

  const d = cityData[city] || cityData.delhi;

  return (
    <div className="h-screen overflow-hidden bg-background p-3 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="font-mono text-sm font-bold tracking-tight text-foreground">Indian_Inovation</h1>
          <span className="text-[10px] font-mono text-muted-foreground tracking-[0.15em] uppercase">AI Pollution Intelligence</span>
          <AlertBadge level={d.aqi > 200 ? "hazardous" : d.aqi > 100 ? "moderate" : "safe"} />
        </div>
        <div className="flex items-center gap-2">
          <VisualizationToggle value={vizLayer} onChange={setVizLayer} />
          <TimeFilter value={timeFilter} onChange={setTimeFilter} />
          <CitySelector value={city} onChange={setCity} />
        </div>
      </div>

      {/* Top Metrics */}
      <div className="flex gap-3">
        <MetricModule label="AQI" value={d.aqi} unit="index" status={getStatus(d.aqi, [100, 200])} trend="up" trendValue="+12%" />
        <MetricModule label="PM2.5" value={d.pm25} unit="µg/m³" status={getStatus(d.pm25, [60, 120])} trend="up" trendValue="+8.3" />
        <MetricModule label="PM10" value={d.pm10} unit="µg/m³" status={getStatus(d.pm10, [100, 200])} trend="up" trendValue="+15" />
        <MetricModule label="NO₂" value={d.no2} unit="ppb" status={getStatus(d.no2, [40, 60])} trend="stable" trendValue="±2" />
        <MetricModule label="CO" value={d.co} unit="ppm" status={getStatus(d.co, [1, 2])} trend="down" trendValue="-0.3" />
        <MetricModule label="Wind" value={`${d.wind}`} unit={`km/h ${d.windDir}`} status="safe" trend="stable" trendValue={d.windDir} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex gap-3 min-h-0">
        {/* Map */}
        <div className="flex-1 relative">
          <FlowMap
            city={city}
            onFlowClick={(flow) => {
              setSelectedFlow({ source: flow.source, target: flow.target, intensity: flow.intensity });
              setSimulatorOpen(true);
            }}
          />
          <PollutionSimulator
            isOpen={simulatorOpen}
            onClose={() => setSimulatorOpen(false)}
            source={selectedFlow?.source}
            target={selectedFlow?.target}
            intensity={selectedFlow?.intensity}
          />
        </div>

        {/* Side panel */}
        <div className="w-72 flex flex-col gap-3">
          <PredictionCard
            title="Incoming Threat"
            value="3h 12m"
            subtitle="Pollution from Haryana → Delhi"
            urgent={d.aqi > 200}
          />
          <PredictionCard
            title="Next 4H AQI Prediction"
            value={`${Math.round(d.aqi * 1.1)}`}
            subtitle="AI confidence: 94.2%"
          />
          <PredictionCard
            title="Wind Shift Alert"
            value="NW → SE"
            subtitle="Expected wind direction change at 00:00"
          />
          <div className="flex-1">
            <TrendChart />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="h-[160px]">
        <BottomPanel aqi={d.aqi} />
      </div>

      {/* System status bar */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-4 text-[9px] font-mono text-muted-foreground uppercase tracking-[0.15em]">
          <span>System Status: <span className="text-safe">OPERATIONAL</span></span>
          <span>Last Update: <span className="text-foreground">2s ago</span></span>
          <span>Data Sources: <span className="text-foreground">12 active</span></span>
        </div>
        <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-[0.15em]">
          AETHER-VIGIL v2.1.0 • AI-POWERED ATMOSPHERIC INTELLIGENCE
        </div>
      </div>
    </div>
  );
};

export default Index;
