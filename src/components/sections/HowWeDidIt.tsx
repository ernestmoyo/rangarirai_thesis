import { motion } from "framer-motion";
import { Microscope, Dna, FlaskConical, BarChart3, ArrowRight } from "lucide-react";
import { useAudience } from "../../contexts/AudienceContext";
import { methodsContent } from "../data/thesisContent";
import AccordionPanel from "../ui/AccordionPanel";

const pipelineSteps = [
  { icon: Microscope, label: "Cell Lines", key: "cellLines" as const, color: "bg-accent-teal" },
  { icon: Dna, label: "Genetic Tools", key: "geneticTools" as const, color: "bg-primary-500" },
  { icon: FlaskConical, label: "Treatments", key: "treatments" as const, color: "bg-accent-coral" },
  { icon: BarChart3, label: "Readouts", key: "readouts" as const, color: "bg-accent-amber" },
];

export default function HowWeDidIt() {
  const { isExpert } = useAudience();

  return (
    <section id="methods" className="py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <FlaskConical className="w-6 h-6 text-accent-teal" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              How We Did It
            </h2>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            The experimental pipeline from cells to conclusions
          </p>
        </motion.div>

        {/* Visual pipeline */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16">
          {pipelineSteps.map((step, i) => (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center gap-4"
            >
              <div className="flex flex-col items-center">
                <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center shadow-lg mb-2`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  {step.label}
                </span>
              </div>
              {i < pipelineSteps.length - 1 && (
                <ArrowRight className="w-5 h-5 text-neutral-400 hidden md:block" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Method details */}
        <div className="max-w-3xl mx-auto space-y-4">
          {pipelineSteps.map((step) => {
            const method = methodsContent[step.key];
            return (
              <AccordionPanel key={step.key} title={method.title}>
                <p>{isExpert ? method.expert : method.general}</p>
              </AccordionPanel>
            );
          })}
        </div>
      </div>
    </section>
  );
}
