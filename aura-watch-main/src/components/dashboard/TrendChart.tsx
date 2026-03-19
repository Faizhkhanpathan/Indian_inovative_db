import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const data = [
  { time: "00:00", aqi: 180 },
  { time: "04:00", aqi: 210 },
  { time: "08:00", aqi: 280 },
  { time: "12:00", aqi: 320 },
  { time: "16:00", aqi: 290 },
  { time: "20:00", aqi: 250 },
  { time: "Now", aqi: 310 },
  { time: "+4h", aqi: 340 },
  { time: "+8h", aqi: 280 },
  { time: "+12h", aqi: 220 },
  { time: "+16h", aqi: 190 },
  { time: "+20h", aqi: 170 },
  { time: "+24h", aqi: 160 },
];

const TrendChart = () => {
  return (
    <div className="panel p-4 h-full">
      <p className="metric-label mb-3">24-Hour AQI Trend & Prediction</p>
      <ResponsiveContainer width="100%" height={120}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(199 89% 48%)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(199 89% 48%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="time"
            tick={{ fontSize: 9, fill: "hsl(215 16% 47%)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 9, fill: "hsl(215 16% 47%)" }}
            axisLine={false}
            tickLine={false}
            width={30}
          />
          <Area
            type="monotone"
            dataKey="aqi"
            stroke="hsl(199 89% 48%)"
            strokeWidth={2}
            fill="url(#aqiGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
