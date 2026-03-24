"use client";
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";

const generateTrend = () => {
  let value = 200;

  return Array.from({ length: 12 }).map((_, i) => {
    value += Math.random() * 40 - 20;

    return {
      time: i < 6 ? `${i * 4}:00` : `+${(i - 5) * 4}h`,
      aqi: Math.round(Math.max(50, value)),
    };
  });
};

export default function WardsMap() {
  const params = useSearchParams();
  const region = params.get("region") || "delhi";

  const [data, setData] = useState(generateTrend());

  useEffect(() => {
    setData(generateTrend());
  }, [region]);

  return (
    <div className="min-h-screen p-8 
      bg-gradient-to-b from-[#05080f] to-[#02040a] text-white">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-green-400 capitalize">
          {region} - Air Quality Trends
        </h1>
        <p className="text-xs text-gray-400">
          Live + forecasted trend (simulated)
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 gap-6">

        {["AQI", "PM2.5", "PM10", "Wind"].map((metric, i) => (
          <motion.div
            key={metric}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-4 rounded-xl border border-white/10 
            bg-[#0b111c]/80 backdrop-blur-md"
          >
            <h2 className="text-sm text-gray-300 mb-3">{metric}</h2>

            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={data}>
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fontSize: 10, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                  width={30}
                />

                <Tooltip
                  contentStyle={{
                    background: "rgba(0,0,0,0.7)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="aqi"
                  stroke="#4ade80"
                  fillOpacity={0.2}
                  fill="#4ade80"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        ))}

      </div>
    </div>
  );
}