"use client";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, ReferenceLine } from "recharts";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Props = {
  metric: string; // "aqi", "pm25", etc.
};

const generateData = (metric: string) => {
  const base =
    metric === "pm25" ? 120 :
    metric === "pm10" ? 180 :
    metric === "no2" ? 60 :
    metric === "co" ? 2 :
    250;

  let value = base;

  return Array.from({ length: 13 }).map((_, i) => {
    const noise = Math.random() * 40 - 20;
    value = Math.max(20, value + noise);

    return {
      time:
        i < 6
          ? `${i * 4}:00`
          : i === 6
          ? "Now"
          : `+${(i - 6) * 4}h`,
      value: Math.round(value),
      type: i <= 6 ? "past" : "future",
    };
  });
};

const TrendChart = ({ metric }: Props) => {
  const [data, setData] = useState(generateData(metric));

  useEffect(() => {
    setData(generateData(metric));
  }, [metric]);

  return (
    <motion.div
      key={metric}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative h-full p-4 rounded-xl
        bg-[#0b111c]/80 backdrop-blur-md border border-white/10"
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <p className="text-[11px] text-gray-400 tracking-wide">
            24H TREND
          </p>
          <p className="text-xs text-white capitalize">
            {metric}
          </p>
        </div>

        <span className="text-[10px] text-gray-500">
          Forecast included
        </span>
      </div>

      <ResponsiveContainer width="100%" height={130}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="pastFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#4ade80" stopOpacity={0} />
            </linearGradient>

            <linearGradient id="futureFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity={0} />
            </linearGradient>
          </defs>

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
              background: "rgba(15,15,20,0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "8px",
              fontSize: "11px",
            }}
          />

          {/* past data */}
          <Area
            type="monotone"
            dataKey="value"
            stroke="#4ade80"
            strokeWidth={2}
            fill="url(#pastFill)"
            isAnimationActive
          />

          {/* divider for NOW */}
          <ReferenceLine
            x="Now"
            stroke="rgba(255,255,255,0.2)"
            strokeDasharray="3 3"
          />

          {/* future overlay */}
          <Area
            type="monotone"
            dataKey="value"
            stroke="#60a5fa"
            strokeWidth={2}
            fill="url(#futureFill)"
            dot={false}
            isAnimationActive
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default TrendChart;