import { motion } from "framer-motion";
import { Users, GraduationCap } from "lucide-react";
import { useAudience } from "../../contexts/AudienceContext";

interface AudienceToggleProps {
  compact?: boolean;
}

export default function AudienceToggle({ compact = false }: AudienceToggleProps) {
  const { mode, setMode } = useAudience();

  if (compact) {
    return (
      <button
        onClick={() => setMode(mode === "general" ? "expert" : "general")}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
        aria-label={`Switch to ${mode === "general" ? "expert" : "general"} mode`}
      >
        {mode === "general" ? (
          <>
            <Users className="w-3 h-3" />
            <span className="hidden sm:inline">General</span>
          </>
        ) : (
          <>
            <GraduationCap className="w-3 h-3" />
            <span className="hidden sm:inline">Expert</span>
          </>
        )}
      </button>
    );
  }

  return (
    <div className="inline-flex items-center bg-neutral-100 dark:bg-neutral-800 rounded-full p-1">
      <button
        onClick={() => setMode("general")}
        className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          mode === "general" ? "text-white" : "text-neutral-500 dark:text-neutral-400"
        }`}
      >
        {mode === "general" && (
          <motion.div
            layoutId="audience-toggle"
            className="absolute inset-0 bg-primary-600 rounded-full"
            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          />
        )}
        <span className="relative flex items-center gap-2">
          <Users className="w-4 h-4" />
          General Public
        </span>
      </button>
      <button
        onClick={() => setMode("expert")}
        className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          mode === "expert" ? "text-white" : "text-neutral-500 dark:text-neutral-400"
        }`}
      >
        {mode === "expert" && (
          <motion.div
            layoutId="audience-toggle"
            className="absolute inset-0 bg-primary-600 rounded-full"
            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          />
        )}
        <span className="relative flex items-center gap-2">
          <GraduationCap className="w-4 h-4" />
          Expert
        </span>
      </button>
    </div>
  );
}
