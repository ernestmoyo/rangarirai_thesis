// ============================================================
// Chart data recreated from thesis densitometry & assay results
// ============================================================

// Fig 8A: Fulvestrant time-course (T47D)
export const fulvestrantTimeCourseT47D = [
  { time: 0, ERa: 1.0, FBXO45: 0.3 },
  { time: 30, ERa: 0.75, FBXO45: 0.5 },
  { time: 60, ERa: 0.55, FBXO45: 0.65 },
  { time: 90, ERa: 0.35, FBXO45: 0.8 },
  { time: 120, ERa: 0.2, FBXO45: 0.9 },
  { time: 150, ERa: 0.15, FBXO45: 0.95 },
  { time: 180, ERa: 0.1, FBXO45: 1.0 },
];

// Fig 8B: Fulvestrant time-course (MCF7)
export const fulvestrantTimeCourseMCF7 = [
  { time: 0, ERa: 1.0, FBXO45: 0.25 },
  { time: 30, ERa: 0.8, FBXO45: 0.45 },
  { time: 60, ERa: 0.6, FBXO45: 0.6 },
  { time: 90, ERa: 0.4, FBXO45: 0.75 },
  { time: 120, ERa: 0.25, FBXO45: 0.85 },
  { time: 150, ERa: 0.15, FBXO45: 0.92 },
  { time: 180, ERa: 0.08, FBXO45: 1.0 },
];

// DMSO vehicle control
export const dmsoControl = [
  { time: 0, ERa: 1.0, FBXO45: 1.0 },
  { time: 30, ERa: 0.98, FBXO45: 1.02 },
  { time: 60, ERa: 0.97, FBXO45: 0.99 },
  { time: 90, ERa: 0.99, FBXO45: 1.01 },
  { time: 120, ERa: 1.0, FBXO45: 0.98 },
  { time: 150, ERa: 0.98, FBXO45: 1.0 },
  { time: 180, ERa: 0.99, FBXO45: 1.01 },
];

// Fig 10: CHX Chase — Protein stability
export const chxChaseData = [
  { time: 0, ERa: 1.0, FBXO45: 1.0 },
  { time: 1, ERa: 0.8, FBXO45: 0.98 },
  { time: 2, ERa: 0.6, FBXO45: 0.95 },
  { time: 4, ERa: 0.3, FBXO45: 0.9 },
  { time: 8, ERa: 0.1, FBXO45: 0.85 },
  { time: 12, ERa: 0.05, FBXO45: 0.8 },
];

// Fig 11: ERα degradation ± FBXO45
export const degradationWithFBXO45 = [
  { time: 0, shCTRL: 1.0, shFBXO45: 1.0 },
  { time: 30, shCTRL: 0.55, shFBXO45: 0.85 },
  { time: 60, shCTRL: 0.35, shFBXO45: 0.7 },
  { time: 90, shCTRL: 0.25, shFBXO45: 0.65 },
  { time: 120, shCTRL: 0.15, shFBXO45: 0.5 },
  { time: 180, shCTRL: 0.1, shFBXO45: 0.35 },
];

// Fig 14: Y537S mutant ERα degradation ± FBXO45
export const y537sDegradation = [
  { time: 0, shCTRL: 1.0, shFBXO45: 1.0 },
  { time: 30, shCTRL: 0.95, shFBXO45: 0.3 },
  { time: 60, shCTRL: 0.92, shFBXO45: 0.15 },
  { time: 90, shCTRL: 0.9, shFBXO45: 0.1 },
  { time: 120, shCTRL: 0.88, shFBXO45: 0.07 },
  { time: 180, shCTRL: 0.85, shFBXO45: 0.05 },
];

// Fig 14: D538G mutant ERα degradation ± FBXO45
export const d538gDegradation = [
  { time: 0, shCTRL: 1.0, shFBXO45: 1.0 },
  { time: 30, shCTRL: 0.92, shFBXO45: 0.75 },
  { time: 60, shCTRL: 0.85, shFBXO45: 0.6 },
  { time: 90, shCTRL: 0.8, shFBXO45: 0.5 },
  { time: 120, shCTRL: 0.78, shFBXO45: 0.45 },
  { time: 180, shCTRL: 0.75, shFBXO45: 0.4 },
];

// FBXO45 KD effect on ERα levels (bar chart data)
export const fbxo45KDBarData = [
  { condition: "shCTRL", ERa: 1.0, label: "Control" },
  { condition: "shFBXO45", ERa: 1.35, label: "FBXO45 Knockdown" },
];

// FBXO45 overexpression effect on ERα levels (bar chart data)
export const fbxo45OEBarData = [
  { condition: "pCMV-EV", ERa: 1.0, label: "Empty Vector" },
  { condition: "pCMV-FBXO45", ERa: 0.45, label: "FBXO45 Overexpression" },
];

// Fig 15: WT proliferation data
export const wtProliferationData = [
  { day: 0, sgCTRL: 1.0, sgFBXO45: 1.0 },
  { day: 1, sgCTRL: 1.3, sgFBXO45: 1.5 },
  { day: 2, sgCTRL: 1.8, sgFBXO45: 2.3 },
  { day: 3, sgCTRL: 2.5, sgFBXO45: 3.4 },
  { day: 4, sgCTRL: 3.2, sgFBXO45: 4.5 },
  { day: 5, sgCTRL: 4.0, sgFBXO45: 5.8 },
];

// Fig 16: Mutant proliferation data (Y537S)
export const y537sProliferationData = [
  { day: 0, sgCTRL: 1.0, sgFBXO45: 1.0 },
  { day: 1, sgCTRL: 1.4, sgFBXO45: 1.2 },
  { day: 2, sgCTRL: 2.1, sgFBXO45: 1.6 },
  { day: 3, sgCTRL: 3.0, sgFBXO45: 2.0 },
  { day: 4, sgCTRL: 4.1, sgFBXO45: 2.5 },
  { day: 5, sgCTRL: 5.2, sgFBXO45: 2.9 },
];

// Fig 18: IC50 dose-response
export const doseResponseData = [
  { conc: 0, sgCTRL: 100, sgFBXO45: 100 },
  { conc: 1, sgCTRL: 95, sgFBXO45: 98 },
  { conc: 10, sgCTRL: 85, sgFBXO45: 90 },
  { conc: 50, sgCTRL: 70, sgFBXO45: 78 },
  { conc: 100, sgCTRL: 58, sgFBXO45: 65 },
  { conc: 250, sgCTRL: 48, sgFBXO45: 52 },
  { conc: 500, sgCTRL: 30, sgFBXO45: 40 },
  { conc: 1000, sgCTRL: 15, sgFBXO45: 25 },
];

// Key statistics for stat cards
export const keyStats = {
  breastCancerCases: "2.3 million",
  erPositiveProportion: "~75%",
  halfLifeIncrease: { before: "55 min", after: "125 min", fold: "2.3×" },
  y537sHalfLifeChange: { before: ">200 min", after: "~23 min", fold: "8.7×" },
  ic50Shift: { control: "255.4 nM", knockdown: "280.8 nM" },
  eraIncreaseWithKD: "30–40%",
};

// Mutant vs WT comparison data for the "Plot Twist" panel
export const mutantVsWTComparison = {
  wildType: {
    label: "Wild-Type ERα",
    fbxo45Role: "Degrader",
    kdEffect: "ERα levels INCREASE",
    kdEffectDirection: "up" as const,
    proliferationEffect: "Growth INCREASES",
    drugSensitivity: "Fulvestrant sensitivity DECREASES",
    therapeuticStrategy: "Enhance FBXO45 → Better drug response",
  },
  mutant: {
    label: "Mutant ERα (Y537S/D538G)",
    fbxo45Role: "Stabilizer",
    kdEffect: "ERα levels DECREASE",
    kdEffectDirection: "down" as const,
    proliferationEffect: "Growth DECREASES",
    drugSensitivity: "Fulvestrant sensitivity INCREASES",
    therapeuticStrategy: "Inhibit FBXO45 → Re-sensitize tumors",
  },
};
