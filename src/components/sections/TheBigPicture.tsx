import { motion } from "framer-motion";
import { Puzzle } from "lucide-react";
import { useAudience } from "../../contexts/AudienceContext";
import { discussionContent } from "../data/thesisContent";
import AccordionPanel from "../ui/AccordionPanel";
import MolecularSwitch from "../interactive/MolecularSwitch";

export default function TheBigPicture() {
  const { isExpert } = useAudience();

  const topics = [
    discussionContent.novelRegulator,
    discussionContent.dualRole,
    discussionContent.fulvestrantMechanism,
    discussionContent.therapeuticImplications,
  ];

  return (
    <section id="big-picture" className="py-24 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Puzzle className="w-6 h-6 text-accent-purple" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              The Big Picture
            </h2>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            What these findings mean for breast cancer treatment
          </p>
        </motion.div>

        {/* Interactive switch summary */}
        <div className="max-w-3xl mx-auto mb-16">
          <MolecularSwitch />
        </div>

        {/* Discussion dual-role infographic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-16"
        >
          <div className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-700">
            {/* Wild-type side */}
            <div className="bg-gradient-to-br from-accent-teal/10 to-accent-teal/5 p-8">
              <h3 className="text-lg font-extrabold text-accent-teal mb-4">Wild-Type ERα</h3>
              <ul className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                <li className="flex items-start gap-2">
                  <span className="text-accent-teal font-bold mt-0.5">→</span>
                  FBXO45 = <strong>Degrader</strong>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-teal font-bold mt-0.5">→</span>
                  Decreases ERα levels
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-teal font-bold mt-0.5">→</span>
                  Reduces proliferation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-teal font-bold mt-0.5">→</span>
                  Enhances fulvestrant sensitivity
                </li>
                <li className="flex items-start gap-2 mt-4 pt-4 border-t border-accent-teal/20">
                  <span className="text-accent-teal font-bold mt-0.5">Rx</span>
                  <strong>Enhance FBXO45</strong> → Better drug response
                </li>
              </ul>
            </div>

            {/* Mutant side */}
            <div className="bg-gradient-to-br from-accent-purple/10 to-accent-purple/5 p-8">
              <h3 className="text-lg font-extrabold text-accent-purple mb-4">Mutant ERα (Y537S/D538G)</h3>
              <ul className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                <li className="flex items-start gap-2">
                  <span className="text-accent-purple font-bold mt-0.5">→</span>
                  FBXO45 = <strong>Stabilizer</strong>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-purple font-bold mt-0.5">→</span>
                  Increases ERα levels
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-purple font-bold mt-0.5">→</span>
                  Increases proliferation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-purple font-bold mt-0.5">→</span>
                  Reduces fulvestrant sensitivity
                </li>
                <li className="flex items-start gap-2 mt-4 pt-4 border-t border-accent-purple/20">
                  <span className="text-accent-purple font-bold mt-0.5">Rx</span>
                  <strong>Inhibit FBXO45</strong> → Re-sensitize tumors
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Discussion topics */}
        <div className="max-w-3xl mx-auto space-y-4">
          {topics.map((topic, i) => (
            <AccordionPanel key={i} title={topic.title} defaultOpen={i === 0}>
              <p>{isExpert ? topic.expert : topic.general}</p>
            </AccordionPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
