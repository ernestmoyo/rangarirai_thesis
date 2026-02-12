import { motion } from "framer-motion";
import { Award, Shield, Pill, Repeat, Sparkles } from "lucide-react";
import { takeHomeMessages } from "../data/thesisContent";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: Shield,
  pill: Pill,
  repeat: Repeat,
  sparkles: Sparkles,
};

const colors = [
  "from-accent-teal/10 to-accent-teal/5 border-accent-teal/20",
  "from-accent-coral/10 to-accent-coral/5 border-accent-coral/20",
  "from-accent-purple/10 to-accent-purple/5 border-accent-purple/20",
  "from-accent-amber/10 to-accent-amber/5 border-accent-amber/20",
];

const iconColors = [
  "text-accent-teal",
  "text-accent-coral",
  "text-accent-purple",
  "text-accent-amber",
];

export default function TakeHome() {
  return (
    <section id="take-home" className="py-24 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Award className="w-6 h-6 text-accent-teal" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              Take-Home Messages
            </h2>
          </div>
        </motion.div>

        {/* Key takeaway cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-6xl mx-auto">
          {takeHomeMessages.map((msg, i) => {
            const IconComp = iconMap[msg.icon] || Shield;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-gradient-to-br ${colors[i]} border rounded-2xl p-6 text-center`}
              >
                <IconComp className={`w-8 h-8 ${iconColors[i]} mx-auto mb-4`} />
                <h3 className="font-bold text-neutral-900 dark:text-white mb-2 text-sm">
                  {msg.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {msg.message}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Citation block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-neutral-50 dark:bg-neutral-800 rounded-2xl p-8 border border-neutral-200 dark:border-neutral-700"
        >
          <h3 className="font-bold text-neutral-900 dark:text-white mb-4 text-sm uppercase tracking-wider">
            Citation
          </h3>
          <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">
            Makuku, R. (2025).{" "}
            <em>
              Investigating the Regulatory Role of FBXO45 in Estrogen Receptor Alpha (ER&#945;) Protein
              Stability and Fulvestrant-Mediated Degradation in Breast Cancer.
            </em>{" "}
            Master&apos;s Thesis, Wright State University, Department of Biochemistry and Molecular Biology.
          </p>

          <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6">
            <h3 className="font-bold text-neutral-900 dark:text-white mb-3 text-sm uppercase tracking-wider">
              About the Researcher
            </h3>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-2">
              <strong>Dr. Rangarirai Makuku</strong> — Wright State University
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Department of Biochemistry and Molecular Biology. Research focused on ubiquitin-proteasome
              regulation of hormone receptor signaling in breast cancer.
            </p>
            <a
              href="mailto:rangarirai.makuku@gmail.com"
              className="inline-flex items-center gap-1 mt-3 text-sm text-primary-600 dark:text-primary-400 hover:underline"
            >
              rangarirai.makuku@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
