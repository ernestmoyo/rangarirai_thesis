import { motion } from "framer-motion";
import { Heart, TrendingUp, AlertTriangle, Lightbulb } from "lucide-react";
import { useAudience } from "../../contexts/AudienceContext";
import { whyItMattersContent } from "../data/thesisContent";
import StatCard from "../ui/StatCard";
import AudienceToggle from "../ui/AudienceToggle";

export default function WhyItMatters() {
  const { isExpert } = useAudience();
  const content = isExpert ? whyItMattersContent.expert : whyItMattersContent.general;

  return (
    <section id="why-it-matters" className="py-24 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-6 h-6 text-accent-coral" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              Why It Matters
            </h2>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto mb-6">
            Understanding the significance of this research
          </p>
          <AudienceToggle />
        </motion.div>

        {/* Stats row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <StatCard
            value="2.3M"
            label="New Cases Per Year"
            description="Breast cancer diagnoses worldwide"
            color="coral"
          />
          <StatCard
            value="~75%"
            label="ERα-Positive"
            description="Of breast cancers driven by estrogen receptor"
            color="teal"
          />
          <StatCard
            value="2.3×"
            label="Slower Degradation"
            description="ERα half-life increase without FBXO45"
            color="amber"
          />
          <StatCard
            value="8.7×"
            label="Faster in Mutants"
            description="Mutant ERα degradation without FBXO45"
            color="purple"
          />
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="prose prose-lg dark:prose-invert max-w-none">
            {content.split("\n\n").map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* Key insight cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
          {[
            {
              icon: TrendingUp,
              title: "The Problem",
              text: "Most breast cancers depend on ERα, but current treatments eventually stop working",
              color: "text-accent-coral",
            },
            {
              icon: AlertTriangle,
              title: "The Challenge",
              text: "Mutations in ERα make it permanently active, causing drug resistance",
              color: "text-accent-amber",
            },
            {
              icon: Lightbulb,
              title: "The Discovery",
              text: "FBXO45 acts as a molecular switch — helping or hindering treatment depending on the tumor type",
              color: "text-accent-teal",
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-neutral-50 dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700"
            >
              <card.icon className={`w-8 h-8 ${card.color} mb-4`} />
              <h3 className="font-bold text-neutral-900 dark:text-white mb-2">{card.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
