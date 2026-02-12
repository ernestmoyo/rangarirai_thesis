import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUp, ToggleLeft, ToggleRight } from "lucide-react";
import { mutantVsWTComparison } from "../data/chartData";

export default function MolecularSwitch() {
  const [showMutant, setShowMutant] = useState(false);
  const current = showMutant ? mutantVsWTComparison.mutant : mutantVsWTComparison.wildType;

  return (
    <div className="bg-gradient-to-br from-primary-50 to-white dark:from-primary-900/20 dark:to-neutral-800 rounded-3xl p-8 border border-primary-200 dark:border-primary-800">
      <div className="text-center mb-8">
        <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white mb-2">
          The FBXO45 Molecular Switch
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Toggle to see how FBXO45 behaves differently in wild-type vs mutant ERα
        </p>
      </div>

      {/* Toggle */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <span
          className={`text-sm font-semibold transition-colors ${
            !showMutant ? "text-accent-teal" : "text-neutral-400"
          }`}
        >
          Wild-Type ERα
        </span>
        <button
          onClick={() => setShowMutant(!showMutant)}
          className="relative w-16 h-8 rounded-full bg-neutral-200 dark:bg-neutral-700 transition-colors"
          aria-label="Toggle between wild-type and mutant"
        >
          <motion.div
            className={`absolute top-1 w-6 h-6 rounded-full shadow-md ${
              showMutant ? "bg-accent-purple" : "bg-accent-teal"
            }`}
            animate={{ left: showMutant ? 34 : 4 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </button>
        <span
          className={`text-sm font-semibold transition-colors ${
            showMutant ? "text-accent-purple" : "text-neutral-400"
          }`}
        >
          Mutant ERα
        </span>
      </div>

      {/* Content cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={showMutant ? "mutant" : "wt"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid sm:grid-cols-2 gap-4"
        >
          {/* FBXO45 Role */}
          <div className={`rounded-2xl p-6 text-center ${
            showMutant
              ? "bg-accent-purple/10 border border-accent-purple/20"
              : "bg-accent-teal/10 border border-accent-teal/20"
          }`}>
            <div className="mb-3">
              {showMutant ? (
                <ToggleRight className="w-8 h-8 text-accent-purple mx-auto" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-accent-teal mx-auto" />
              )}
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
              FBXO45 Role
            </p>
            <p className={`text-2xl font-extrabold ${
              showMutant ? "text-accent-purple" : "text-accent-teal"
            }`}>
              {current.fbxo45Role}
            </p>
          </div>

          {/* ERα Effect */}
          <div className="rounded-2xl p-6 text-center bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
            <div className="mb-3">
              {current.kdEffectDirection === "up" ? (
                <ArrowUp className="w-8 h-8 text-accent-coral mx-auto" />
              ) : (
                <ArrowDown className="w-8 h-8 text-accent-teal mx-auto" />
              )}
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
              When FBXO45 is Removed
            </p>
            <p className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
              {current.kdEffect}
            </p>
          </div>

          {/* Proliferation */}
          <div className="rounded-2xl p-6 text-center bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
              Cell Growth
            </p>
            <p className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
              {current.proliferationEffect}
            </p>
          </div>

          {/* Therapeutic Strategy */}
          <div className={`rounded-2xl p-6 text-center ${
            showMutant
              ? "bg-accent-purple/5 border border-accent-purple/20"
              : "bg-accent-teal/5 border border-accent-teal/20"
          }`}>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
              Therapeutic Strategy
            </p>
            <p className={`text-sm font-bold ${
              showMutant ? "text-accent-purple" : "text-accent-teal"
            }`}>
              {current.therapeuticStrategy}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
