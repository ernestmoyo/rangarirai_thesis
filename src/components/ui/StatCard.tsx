import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface StatCardProps {
  value: string;
  label: string;
  description?: string;
  color?: "coral" | "teal" | "amber" | "purple" | "primary";
}

const colorMap = {
  coral: "from-accent-coral/10 to-accent-coral/5 border-accent-coral/20 text-accent-coral",
  teal: "from-accent-teal/10 to-accent-teal/5 border-accent-teal/20 text-accent-teal",
  amber: "from-accent-amber/10 to-accent-amber/5 border-accent-amber/20 text-accent-amber",
  purple: "from-accent-purple/10 to-accent-purple/5 border-accent-purple/20 text-accent-purple",
  primary: "from-primary-100 to-primary-50 border-primary-200 text-primary-700 dark:from-primary-900/30 dark:to-primary-900/10 dark:border-primary-800 dark:text-primary-300",
};

export default function StatCard({ value, label, description, color = "primary" }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className={`bg-gradient-to-br ${colorMap[color]} border rounded-2xl p-6 text-center`}
    >
      <div className={`text-3xl sm:text-4xl font-extrabold mb-2 ${colorMap[color].split(" ").pop()}`}>
        {value}
      </div>
      <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 mb-1">
        {label}
      </div>
      {description && (
        <div className="text-xs text-neutral-500 dark:text-neutral-400">{description}</div>
      )}
    </motion.div>
  );
}
