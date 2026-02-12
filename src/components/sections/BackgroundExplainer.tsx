import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useAudience } from "../../contexts/AudienceContext";
import { backgroundContent } from "../data/thesisContent";
import { figures } from "../data/figureData";
import FigureCard from "../ui/FigureCard";
import AccordionPanel from "../ui/AccordionPanel";
import InfoTooltip from "../ui/InfoTooltip";

export default function BackgroundExplainer() {
  const { isExpert } = useAudience();

  const bgFigures = figures.filter((f) => f.section === "background");

  return (
    <section id="background" className="py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-primary-500" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              The Science Behind It
            </h2>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Key biological concepts that underpin this research
          </p>
        </motion.div>

        {/* ERα Signaling */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-8"
          >
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              <InfoTooltip term="ERα">ERα</InfoTooltip> — The Estrogen Receptor
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {isExpert ? backgroundContent.eraSignaling.expert : backgroundContent.eraSignaling.general}
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {bgFigures.slice(0, 2).map((fig) => (
              <FigureCard key={fig.id} figure={fig} />
            ))}
          </div>
        </div>

        {/* Endocrine Therapies */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-8"
          >
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              Fighting Breast Cancer — Drug Classes
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {isExpert ? backgroundContent.therapies.expert : backgroundContent.therapies.general}
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto mb-8">
            <FigureCard figure={bgFigures[2]} />
          </div>

          {/* Drug class cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {[
              { name: "SERMs", example: "Tamoxifen", mechanism: "Blocks ERα without destroying it", color: "border-l-primary-500" },
              { name: "Aromatase Inhibitors", example: "Letrozole", mechanism: "Cuts off estrogen production", color: "border-l-accent-amber" },
              { name: "SERDs", example: "Fulvestrant", mechanism: "Destroys ERα protein entirely", color: "border-l-accent-coral" },
              { name: "PROTACs", example: "ARV-471", mechanism: "Hijacks cell recycling to destroy ERα", color: "border-l-accent-purple" },
              { name: "CERANs", example: "H3B-6545", mechanism: "Fully blocks all ERα activity", color: "border-l-accent-teal" },
              { name: "SERCAs", example: "OP-1250", mechanism: "Permanently bonds to and inactivates ERα", color: "border-l-primary-300" },
            ].map((drug) => (
              <motion.div
                key={drug.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`bg-white dark:bg-neutral-800 rounded-xl p-4 border-l-4 ${drug.color} shadow-sm`}
              >
                <p className="font-bold text-sm text-neutral-900 dark:text-white">
                  <InfoTooltip term={drug.name}>{drug.name}</InfoTooltip>
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">e.g. {drug.example}</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-2">{drug.mechanism}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Ubiquitin-Proteasome System */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-8"
          >
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              The Cell&apos;s Recycling System — <InfoTooltip term="UPS">UPS</InfoTooltip>
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {isExpert ? backgroundContent.ups.expert : backgroundContent.ups.general}
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {bgFigures.slice(3, 6).map((fig) => (
              <FigureCard key={fig.id} figure={fig} />
            ))}
          </div>
        </div>

        {/* ESR1 Mutations */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-8"
          >
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              When the Receptor Mutates — <InfoTooltip term="ESR1">ESR1</InfoTooltip> Mutations
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
              {isExpert ? backgroundContent.mutations.expert : backgroundContent.mutations.general}
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            <AccordionPanel title="Y537S Mutation" defaultOpen>
              <p>
                The <InfoTooltip term="Y537S">Y537S</InfoTooltip> mutation replaces a tyrosine with a serine at
                position 537 in the ligand-binding domain. This locks helix 12 in the active position,
                meaning ERα is always "on" even without estrogen. It shows the strongest resistance to
                anti-estrogen therapies.
              </p>
            </AccordionPanel>
            <AccordionPanel title="D538G Mutation">
              <p>
                The <InfoTooltip term="D538G">D538G</InfoTooltip> mutation replaces aspartate with glycine
                at position 538. Like Y537S, it causes constitutive receptor activity, but with moderate
                — rather than severe — resistance to SERDs like fulvestrant.
              </p>
            </AccordionPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
