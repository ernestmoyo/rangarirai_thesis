import { motion } from "framer-motion";
import { Rocket, Link, Tag, Map, Search, Target, Activity } from "lucide-react";
import { futureDirections } from "../data/thesisContent";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  link: Link,
  tag: Tag,
  map: Map,
  search: Search,
  target: Target,
  activity: Activity,
};

export default function WhatsNext() {
  return (
    <section id="whats-next" className="py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket className="w-6 h-6 text-accent-amber" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              What&apos;s Next?
            </h2>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Future research directions building on these discoveries
          </p>
        </motion.div>

        {/* Research roadmap */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-teal via-primary-500 to-accent-purple hidden sm:block" />

            <div className="space-y-8">
              {futureDirections.map((item, i) => {
                const IconComp = iconMap[item.icon] || Target;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-6"
                  >
                    <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-xl bg-white dark:bg-neutral-800 border-2 border-primary-300 dark:border-primary-700 flex items-center justify-center shadow-sm">
                      <IconComp className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1 bg-white dark:bg-neutral-800 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-700 shadow-sm">
                      <h3 className="font-bold text-neutral-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
