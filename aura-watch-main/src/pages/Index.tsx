import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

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

const TOKEN = "a9ba869244b5698a888bd2cf16fb4b895d0d4f75";

const getStatus = (v: number, thresholds: [number, number]) => {
  if (v <= thresholds[0]) return "safe";
  if (v <= thresholds[1]) return "warning";
  return "danger";
};

const Index = () => {
  const navigate = useNavigate();

  const [city, setCity] = useState("delhi");
  const [timeFilter, setTimeFilter] = useState("live");
  const [vizLayer, setVizLayer] = useState("aqi");
  const [simulatorOpen, setSimulatorOpen] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState<any>(null);
  const [data, setData] = useState<any>(null);
  const [activeMetric, setActiveMetric] = useState<string | null>(null);

  const fetchAQI = async () => {
    try {
      const res = await fetch(`https://api.waqi.info/feed/${city}/?token=${TOKEN}`);
      const json = await res.json();
      const d = json.data;

      setData({
        aqi: d.aqi || 0,
        pm25: d.iaqi?.pm25?.v || 0,
        pm10: d.iaqi?.pm10?.v || 0,
        no2: d.iaqi?.no2?.v || 0,
        co: d.iaqi?.co?.v || 0,
        wind: d.iaqi?.w?.v || 0,
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAQI();
    const interval = setInterval(fetchAQI, 60000);
    return () => clearInterval(interval);
  }, [city]);

  if (!data) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#05080f] text-green-400 font-mono">
        Loading live data...
      </div>
    );
  }

  const d = data;

  return (
    <div className="h-screen flex flex-col gap-4 p-4 text-white 
      bg-gradient-to-b from-[#05080f] to-[#02040a]">

      {/* HEADER */}
      <div className="grid grid-cols-3 items-center px-4 py-3 rounded-xl
        bg-white/5 border border-white/10 backdrop-blur-md">

        {/* LEFT */}
        <div className="flex items-center gap-3">
          <img src="/India_Inovate.jpg" className="w-9 h-9 rounded-full" />
          <div>
            <h1 className="text-sm font-semibold text-green-400">
              Indian Innovation
            </h1>
            <span className="text-[10px] text-gray-400">
              Pollution Intelligence
            </span>
          </div>
          <AlertBadge
            level={d.aqi > 200 ? "hazardous" : d.aqi > 100 ? "moderate" : "safe"}
          />
        </div>

        {/* CENTER */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/delhi-ncr")}
            className="px-4 py-1.5 text-xs font-medium text-green-400
            border border-green-400/30 rounded-full
            hover:bg-green-400/10 transition"
          >
            NCR Wards
          </motion.button>
        </div>

        {/* RIGHT */}
        <div className="flex justify-end gap-2">
          <VisualizationToggle value={vizLayer} onChange={setVizLayer} />
          <TimeFilter value={timeFilter} onChange={setTimeFilter} />
          <CitySelector value={city} onChange={setCity} />
        </div>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-6 gap-3">
        {[
          { key: "aqi", label: "AQI", value: d.aqi, unit: "index", status: getStatus(d.aqi, [100, 200]) },
          { key: "pm25", label: "PM2.5", value: d.pm25, unit: "µg/m³", status: getStatus(d.pm25, [60, 120]) },
          { key: "pm10", label: "PM10", value: d.pm10, unit: "µg/m³", status: getStatus(d.pm10, [100, 200]) },
          { key: "no2", label: "NO₂", value: d.no2, unit: "ppb", status: getStatus(d.no2, [40, 60]) },
          { key: "co", label: "CO", value: d.co, unit: "ppm", status: getStatus(d.co, [1, 2]) },
          { key: "wind", label: "Wind", value: d.wind, unit: "km/h", status: "safe" }
        ].map((m, i) => (
          <motion.div
            key={m.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setActiveMetric(m.key)}
            className={`cursor-pointer rounded-xl border border-white/10 
            hover:bg-white/5 transition ${
              activeMetric === m.key ? "border-green-400" : ""
            }`}
          >
            <MetricModule {...m} />
          </motion.div>
        ))}
      </div>

      {/* MAIN */}
      <div className="flex-1 flex gap-4 min-h-0">

        {/* MAP */}
        <div className="flex-1 rounded-xl overflow-hidden border border-white/10">
          <FlowMap
            city={city}
            onFlowClick={(flow) => {
              setSelectedFlow(flow);
              setSimulatorOpen(true);
            }}
          />
        </div>

        {/* SIDE PANEL */}
        <div className="w-72 flex flex-col gap-3">

          <PredictionCard title="Incoming Threat" value="3h 12m" subtitle="Haryana → Delhi" />
          <PredictionCard title="Next 4H AQI" value={`${Math.round(d.aqi * 1.1)}`} subtitle="AI confidence: 94%" />
          <PredictionCard title="Wind Shift" value="NW → SE" subtitle="Expected change" />

          <div className="flex-1 border border-white/10 rounded-xl p-2">
            <TrendChart />
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="h-[140px] border border-white/10 rounded-xl p-2">
        <BottomPanel aqi={d.aqi} />
      </div>
    </div>
  );
};

export default Index;