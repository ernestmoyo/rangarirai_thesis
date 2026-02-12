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

interface ProliferationChartProps {
  data: Array<Record<string, number>>;
  title?: string;
}

export default function ProliferationChart({ data, title }: ProliferationChartProps) {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
      {title && (
        <h4 className="text-sm font-bold text-neutral-800 dark:text-neutral-200 mb-4">{title}</h4>
      )}
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="day"
            label={{ value: "Day", position: "bottom", offset: 0, style: { fontSize: 12, fill: "#6b7280" } }}
            tick={{ fontSize: 11 }}
          />
          <YAxis
            label={{ value: "Relative Cell Number", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 12, fill: "#6b7280" } }}
            tick={{ fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255,255,255,0.95)",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "12px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
          <Line
            type="monotone"
            dataKey="sgCTRL"
            stroke="#2ec4b6"
            strokeWidth={2.5}
            dot={{ r: 4 }}
            name="Control (sgCTRL)"
          />
          <Line
            type="monotone"
            dataKey="sgFBXO45"
            stroke="#ef6461"
            strokeWidth={2.5}
            dot={{ r: 4 }}
            name="FBXO45 KO (sgFBXO45)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
