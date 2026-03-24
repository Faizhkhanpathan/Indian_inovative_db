"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
const TOKEN = "a9ba869244b5698a888bd2cf16fb4b895d0d4f75";

type WardData = {
  name: string;
  api: string;
  aqi: number;
  pm25: number;
  pm10: number;
  wind: number;
};
const wardStations: WardData[] = [
  // 🏙️ DELHI (zones instead of wards)
  { name: "North Delhi", api: "delhi", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "South Delhi", api: "india-delhi", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Central Delhi", api: "delhi-us-embassy", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "East Delhi", api: "delhi-anand-vihar", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "West Delhi", api: "delhi-dwarka", aqi: 0, pm25: 0, pm10: 0, wind: 0 },

  // 🏢 HARYANA NCR
  { name: "Gurgaon", api: "gurgaon", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Faridabad", api: "faridabad", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Sonipat", api: "sonipat", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Panipat", api: "panipat", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Rohtak", api: "rohtak", aqi: 0, pm25: 0, pm10: 0, wind: 0 },

  // 🏗️ UTTAR PRADESH NCR
  { name: "Noida", api: "noida", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Greater Noida", api: "greater-noida", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Ghaziabad", api: "ghaziabad", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Meerut", api: "meerut", aqi: 0, pm25: 0, pm10: 0, wind: 0 },

  // 🌄 RAJASTHAN NCR
  { name: "Alwar", api: "alwar", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
  { name: "Bhiwadi", api: "bhiwadi", aqi: 0, pm25: 0, pm10: 0, wind: 0 },
];
const getAQILevel = (aqi: number) => {
  if (aqi <= 100) return { label: "Good", color: "bg-green-400" };
  if (aqi <= 200) return { label: "Moderate", color: "bg-yellow-400" };
  return { label: "Hazardous", color: "bg-red-400" };
};

export default function DelhiNCRWards() {
  const navigate = useNavigate(); 
  const [data, setData] = useState<WardData[]>(wardStations);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const results = await Promise.all(
          wardStations.map(async (w) => {
            const res = await fetch(
              `https://api.waqi.info/feed/${w.api}/?token=${TOKEN}`
            );
            const json = await res.json();
            const d = json.data;

            return {
              ...w,
              aqi: d?.aqi || 0,
              pm25: d?.iaqi?.pm25?.v || 0,
              pm10: d?.iaqi?.pm10?.v || 0,
              wind: d?.iaqi?.w?.v || 0,
            };
          })
        );

        setData(results);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen p-8 
      bg-gradient-to-b from-[#05080f] to-[#02040a] text-white">

 {/* HEADER */}
 
<div className="mb-8 text-center">
  {/* 🔙 GO BACK BUTTON */}


  {/* TITLE */}
  <h1 className="text-xl font-semibold text-green-400 tracking-wide">
    Delhi NCR Air Quality
  </h1>

  <p className="text-xs text-gray-400 mt-1">
    Live station-based monitoring (updates every 60s)
  </p>

  {/* 🔥 MAPS ATTRIBUTE (CENTERED) */}
 <div className="mt-4 flex justify-center">
  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full 
    bg-white/5 border border-white/10 backdrop-blur-md">

    <span className="text-[10px] text-gray-400 mr-2">
      Maps
    </span>

    {["Delhi", "Noida", "Gurgaon", "Faridabad", "Ghaziabad"].map((region) => (
      <button
        key={region}
        onClick={() =>
          navigate(`/wards-map?region=${region.toLowerCase()}`)
        }
        className="text-[11px] px-2 py-[2px] rounded-full 
        text-gray-300 hover:text-white hover:bg-white/10 
        transition"
      >
        {region}
      </button>
    ))}
  </div>
</div>

</div>
  <button
    onClick={() => window.history.back()}
    className="mb-3 text-xs px-3 py-1.5 rounded-full 
    bg-white/5 border border-white/10 text-gray-300 
    hover:text-white hover:bg-white/10 transition"
  >
    ← Go Back
  </button>
      {/* GRID */}
      <div className="grid grid-cols-3 gap-6">

        {data.map((ward, i) => {
          const level = getAQILevel(ward.aqi);

          return (
            <motion.div
              key={ward.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group rounded-xl border border-white/10 
              bg-[#0b111c]/80 backdrop-blur-md p-5 
              hover:border-white/20 transition"
            >
              {/* TOP */}
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-sm font-medium text-gray-200">
                  {ward.name}
                </h2>

                <span className={`text-[10px] px-2 py-[2px] rounded-full text-black ${level.color}`}>
                  {level.label}
                </span>
              </div>

              {/* AQI */}
              <div className="mb-4">
                <div className="text-2xl font-semibold tracking-tight">
                  {ward.aqi}
                </div>
                <div className="text-[10px] text-gray-400">AQI Index</div>
              </div>

              {/* METRICS */}
              <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-300">
                <div>PM2.5</div>
                <div className="text-right">{ward.pm25}</div>

                <div>PM10</div>
                <div className="text-right">{ward.pm10}</div>

                <div>Wind</div>
                <div className="text-right">{ward.wind} km/h</div>
              </div>

              {/* PROGRESS BAR */}
              <div className="mt-4 h-[3px] bg-white/10 rounded overflow-hidden">
                <motion.div
                  className={`h-full ${level.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(ward.aqi, 300) / 3}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </motion.div>
          );
        })}

      </div>
    </div>
  );
}