import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Clock, Shield, Zap, TrendingDown, AlertTriangle } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useAudience } from "../../contexts/AudienceContext";
import {
  fbxo45KDBarData,
  fbxo45OEBarData,
  fulvestrantTimeCourseT47D,
  fulvestrantTimeCourseMCF7,
  chxChaseData,
  degradationWithFBXO45,
  y537sDegradation,
  wtProliferationData,
  y537sProliferationData,
} from "../data/chartData";
import { figures } from "../data/figureData";
import DegradationCurveChart from "../interactive/DegradationCurveChart";
import ProliferationChart from "../interactive/ProliferationChart";
import IC50ComparisonChart from "../interactive/IC50ComparisonChart";
import WesternBlotViewer from "../interactive/WesternBlotViewer";
import MolecularSwitch from "../interactive/MolecularSwitch";
import FigureCard from "../ui/FigureCard";

function FindingPanel({
  id,
  icon: Icon,
  iconColor,
  number,
  title,
  children,
}: {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="bg-white dark:bg-neutral-800/50 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-700 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-xl ${iconColor} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
            Finding {number}
          </p>
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white">{title}</h3>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

export default function KeyFindings() {
  const { isExpert } = useAudience();
  const [kdOrOE, setKdOrOE] = useState<"kd" | "oe">("kd");
  const [cellLine, setCellLine] = useState<"T47D" | "MCF7">("T47D");

  const barData = kdOrOE === "kd" ? fbxo45KDBarData : fbxo45OEBarData;
  const timeData = cellLine === "T47D" ? fulvestrantTimeCourseT47D : fulvestrantTimeCourseMCF7;

  const fig6 = figures.find((f) => f.id === "fig6")!;
  const fig7 = figures.find((f) => f.id === "fig7")!;
  const fig12 = figures.find((f) => f.id === "fig12")!;

  return (
    <section id="key-findings" className="py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <BarChart3 className="w-6 h-6 text-accent-coral" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              Key Findings
            </h2>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            The experimental results that tell the story of FBXO45
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* ========== Panel 1: FBXO45 Controls ERα ========== */}
          <FindingPanel
            id="finding-1"
            icon={Shield}
            iconColor="bg-accent-teal"
            number={1}
            title="FBXO45 Controls ERα Levels"
          >
            {/* Toggle */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <button
                onClick={() => setKdOrOE("kd")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  kdOrOE === "kd"
                    ? "bg-accent-coral text-white"
                    : "bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300"
                }`}
              >
                Knockdown (Less FBXO45)
              </button>
              <button
                onClick={() => setKdOrOE("oe")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  kdOrOE === "oe"
                    ? "bg-accent-teal text-white"
                    : "bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300"
                }`}
              >
                Overexpression (More FBXO45)
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Bar chart */}
              <div className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-700">
                <h4 className="text-sm font-bold text-neutral-700 dark:text-neutral-300 mb-4">
                  ERα Protein Level
                </h4>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={barData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 1.6]} tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(255,255,255,0.95)",
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="ERa" radius={[8, 8, 0, 0]} name="ERα Level">
                      {barData.map((_, idx) => (
                        <Cell
                          key={idx}
                          fill={idx === 0 ? "#94a3b8" : kdOrOE === "kd" ? "#ef6461" : "#2ec4b6"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 text-center">
                  {kdOrOE === "kd"
                    ? "ERα increases 30-40% when FBXO45 is removed (p < 0.01)"
                    : "ERα decreases significantly when FBXO45 is added (p < 0.05)"}
                </p>
              </div>

              {/* Western blot */}
              <WesternBlotViewer
                src={kdOrOE === "kd" ? fig6.imageFile : fig7.imageFile}
                alt={kdOrOE === "kd" ? fig6.altText : fig7.altText}
                caption={isExpert
                  ? (kdOrOE === "kd" ? fig6.expertCaption : fig7.expertCaption)
                  : (kdOrOE === "kd" ? fig6.caption : fig7.caption)}
              />
            </div>

            <div className="mt-6 bg-accent-teal/10 dark:bg-accent-teal/5 border border-accent-teal/20 rounded-xl p-4">
              <p className="text-sm text-neutral-700 dark:text-neutral-300 font-medium">
                {kdOrOE === "kd"
                  ? "When FBXO45 is removed, ERα accumulates — proving FBXO45 normally helps destroy ERα."
                  : "When FBXO45 is added, ERα decreases — the more FBXO45, the less ERα survives."}
              </p>
            </div>
          </FindingPanel>

          {/* ========== Panel 2: Fulvestrant Activates FBXO45 ========== */}
          <FindingPanel
            id="finding-2"
            icon={Clock}
            iconColor="bg-primary-500"
            number={2}
            title="Fulvestrant Activates FBXO45"
          >
            {/* Cell line toggle */}
            <div className="flex items-center justify-center gap-2 mb-6">
              {(["T47D", "MCF7"] as const).map((cl) => (
                <button
                  key={cl}
                  onClick={() => setCellLine(cl)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    cellLine === cl
                      ? "bg-primary-600 text-white"
                      : "bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300"
                  }`}
                >
                  {cl} Cells
                </button>
              ))}
            </div>

            <DegradationCurveChart
              data={timeData}
              lines={[
                { dataKey: "ERa", color: "#ef6461", name: "ERα" },
                { dataKey: "FBXO45", color: "#2ec4b6", name: "FBXO45" },
              ]}
              xLabel="Time (min)"
              yLabel="Relative Protein Level"
              title={`Fulvestrant Time-Course — ${cellLine}`}
            />

            <div className="mt-6 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-xl p-4">
              <p className="text-sm text-neutral-700 dark:text-neutral-300 font-medium">
                Like a seesaw: as fulvestrant causes ERα to fall, FBXO45 rises. The drug itself triggers
                the machinery that destroys ERα.
              </p>
            </div>
          </FindingPanel>

          {/* ========== Panel 3: FBXO45 is Stable ========== */}
          <FindingPanel
            id="finding-3"
            icon={Shield}
            iconColor="bg-accent-amber"
            number={3}
            title="FBXO45 is a Remarkably Stable Protein"
          >
            <DegradationCurveChart
              data={chxChaseData}
              lines={[
                { dataKey: "ERa", color: "#ef6461", name: "ERα (t½ ≈ 3h)" },
                { dataKey: "FBXO45", color: "#2ec4b6", name: "FBXO45 (t½ > 12h)" },
              ]}
              xLabel="Time (hours)"
              yLabel="Relative Protein Level"
              title="CHX Chase — Protein Stability Comparison"
            />

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-accent-coral/10 rounded-xl p-5 text-center border border-accent-coral/20">
                <p className="text-3xl font-extrabold text-accent-coral">~3h</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">ERα half-life</p>
                <p className="text-xs text-neutral-500 mt-1">Fast-burning candle</p>
              </div>
              <div className="bg-accent-teal/10 rounded-xl p-5 text-center border border-accent-teal/20">
                <p className="text-3xl font-extrabold text-accent-teal">&gt;12h</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">FBXO45 half-life</p>
                <p className="text-xs text-neutral-500 mt-1">Slow-burning torch</p>
              </div>
            </div>
          </FindingPanel>

          {/* ========== Panel 4: Required for Fulvestrant ========== */}
          <FindingPanel
            id="finding-4"
            icon={Zap}
            iconColor="bg-accent-coral"
            number={4}
            title="FBXO45 is Required for Fulvestrant Action"
          >
            <DegradationCurveChart
              data={degradationWithFBXO45}
              lines={[
                { dataKey: "shCTRL", color: "#2ec4b6", name: "Control (t½ ≈ 55 min)" },
                { dataKey: "shFBXO45", color: "#ef6461", name: "FBXO45 KD (t½ ≈ 125 min)", strokeDasharray: "5 5" },
              ]}
              xLabel="Time (min)"
              yLabel="Relative ERα Level"
              title="ERα Degradation ± FBXO45"
            />

            <div className="mt-6 bg-accent-coral/10 dark:bg-accent-coral/5 border border-accent-coral/20 rounded-xl p-5">
              <p className="text-lg font-extrabold text-accent-coral mb-1">2.3× Slower</p>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                Without FBXO45, fulvestrant takes more than twice as long to destroy ERα
                (55 min → 125 min). FBXO45 is essential for the drug to work efficiently.
              </p>
            </div>
          </FindingPanel>

          {/* ========== Panel 5: The Plot Twist ========== */}
          <FindingPanel
            id="finding-5"
            icon={AlertTriangle}
            iconColor="bg-accent-purple"
            number={5}
            title="The Plot Twist — Mutant ERα"
          >
            <MolecularSwitch />

            <div className="mt-8">
              <FigureCard figure={fig12} />
            </div>

            <div className="mt-8">
              <DegradationCurveChart
                data={y537sDegradation}
                lines={[
                  { dataKey: "shCTRL", color: "#7b2d8b", name: "Control (t½ > 200 min)" },
                  { dataKey: "shFBXO45", color: "#ef6461", name: "FBXO45 KD (t½ ≈ 23 min)", strokeDasharray: "5 5" },
                ]}
                xLabel="Time (min)"
                yLabel="Relative Y537S ERα Level"
                title="Y537S Mutant — Degradation Kinetics ± FBXO45"
              />
            </div>

            <div className="mt-6 bg-accent-purple/10 dark:bg-accent-purple/5 border border-accent-purple/20 rounded-xl p-5">
              <p className="text-lg font-extrabold text-accent-purple mb-1">8.7× Faster Degradation</p>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                In Y537S mutant cells, removing FBXO45 causes ERα to degrade 8.7 times faster
                (from &gt;200 min to ~23 min). FBXO45 was actually <strong>protecting</strong> the
                mutant receptor — the exact opposite of its role in normal cells!
              </p>
            </div>
          </FindingPanel>

          {/* ========== Panel 6: Cellular Consequences ========== */}
          <FindingPanel
            id="finding-6"
            icon={TrendingDown}
            iconColor="bg-primary-600"
            number={6}
            title="Cellular Consequences"
          >
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              <ProliferationChart data={wtProliferationData} title="Wild-Type: FBXO45 KO Increases Growth" />
              <ProliferationChart data={y537sProliferationData} title="Y537S Mutant: FBXO45 KO Decreases Growth" />
            </div>

            <IC50ComparisonChart />

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-5 text-center border border-neutral-200 dark:border-neutral-700">
                <p className="text-2xl font-extrabold text-accent-teal">255.4 nM</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">Control IC&#8325;&#8320;</p>
              </div>
              <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-5 text-center border border-neutral-200 dark:border-neutral-700">
                <p className="text-2xl font-extrabold text-accent-coral">280.8 nM</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">FBXO45 KO IC&#8325;&#8320;</p>
              </div>
            </div>
          </FindingPanel>
        </div>
      </div>
    </section>
  );
}
