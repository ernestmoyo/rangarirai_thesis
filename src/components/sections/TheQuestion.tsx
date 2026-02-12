import { motion } from "framer-motion";
import { HelpCircle, Target, FlaskConical } from "lucide-react";
import { useAudience } from "../../contexts/AudienceContext";
import { hypothesisContent } from "../data/thesisContent";

export default function TheQuestion() {
  const { isExpert } = useAudience();

  return (
    <section id="the-question" className="py-24 bg-white dark:bg-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="w-6 h-6 text-accent-amber" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              The Central Question
            </h2>
          </div>
        </motion.div>

        {/* Hypothesis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/20 rounded-3xl p-8 sm:p-12 mb-16 border border-primary-200 dark:border-primary-800"
        >
          <div className="absolute top-6 left-6 text-6xl font-extrabold text-primary-200 dark:text-primary-800 leading-none select-none">
            ?
          </div>
          <div className="relative">
            <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-3">
              Hypothesis
            </p>
            <p className="text-xl sm:text-2xl font-bold text-primary-900 dark:text-primary-100 leading-relaxed">
              {hypothesisContent.mainHypothesis}
            </p>
          </div>
        </motion.div>

        {/* Research Aims */}
        <div className="grid md:grid-cols-2 gap-8">
          {hypothesisContent.aims.map((aim, i) => (
            <motion.div
              key={aim.number}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-neutral-50 dark:bg-neutral-800 rounded-2xl p-8 border border-neutral-200 dark:border-neutral-700"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/50">
                  {i === 0 ? (
                    <FlaskConical className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  ) : (
                    <Target className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  )}
                </div>
                <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
                  Aim {aim.number}
                </p>
              </div>
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
                {aim.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {isExpert ? aim.expert : aim.general}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
