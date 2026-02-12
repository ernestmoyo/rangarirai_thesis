import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface DegradationCurveChartProps {
  data: Array<Record<string, number>>;
  lines: Array<{ dataKey: string; color: string; name: string; strokeDasharray?: string }>;
  xKey?: string;
  xLabel?: string;
  yLabel?: string;
  title?: string;
}

export default function DegradationCurveChart({
  data,
  lines,
  xKey = "time",
  xLabel = "Time (min)",
  yLabel = "Relative Protein Level",
  title,
}: DegradationCurveChartProps) {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
      {title && (
        <h4 className="text-sm font-bold text-neutral-800 dark:text-neutral-200 mb-4">{title}</h4>
      )}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey={xKey}
            label={{ value: xLabel, position: "bottom", offset: 0, style: { fontSize: 12, fill: "#6b7280" } }}
            tick={{ fontSize: 11 }}
          />
          <YAxis
            label={{ value: yLabel, angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 12, fill: "#6b7280" } }}
            tick={{ fontSize: 11 }}
            domain={[0, 1.1]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255,255,255,0.95)",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "12px",
            }}
            formatter={(value: number | undefined) => [value != null ? value.toFixed(2) : "", ""]}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
          />
          {lines.map((line) => (
            <Line
              key={line.dataKey}
              type="monotone"
              dataKey={line.dataKey}
              stroke={line.color}
              strokeWidth={2.5}
              strokeDasharray={line.strokeDasharray}
              dot={{ r: 4, fill: line.color }}
              activeDot={{ r: 6 }}
              name={line.name}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
