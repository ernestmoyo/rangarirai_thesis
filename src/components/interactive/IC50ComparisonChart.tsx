import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { doseResponseData } from "../data/chartData";

export default function IC50ComparisonChart() {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
      <h4 className="text-sm font-bold text-neutral-800 dark:text-neutral-200 mb-2">
        Dose-Response: Fulvestrant Sensitivity &plusmn; FBXO45
      </h4>
      <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
        IC&#8325;&#8320; shift: 255.4 nM &rarr; 280.8 nM (rightward shift = more resistance)
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={doseResponseData} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="conc"
            scale="log"
            domain={["auto", "auto"]}
            label={{
              value: "Fulvestrant (nM)",
              position: "bottom",
              offset: 0,
              style: { fontSize: 12, fill: "#6b7280" },
            }}
            tick={{ fontSize: 11 }}
            tickFormatter={(v) => (v === 0 ? "0" : `${v}`)}
          />
          <YAxis
            label={{
              value: "Cell Viability (%)",
              angle: -90,
              position: "insideLeft",
              offset: 10,
              style: { fontSize: 12, fill: "#6b7280" },
            }}
            tick={{ fontSize: 11 }}
            domain={[0, 110]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255,255,255,0.95)",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "12px",
            }}
            formatter={(value: number | undefined) => [`${value ?? 0}%`, ""]}
            labelFormatter={(v) => `${v} nM`}
          />
          <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
          <ReferenceLine
            y={50}
            stroke="#94a3b8"
            strokeDasharray="4 4"
            label={{ value: "IC₅₀", position: "right", style: { fontSize: 11, fill: "#94a3b8" } }}
          />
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
