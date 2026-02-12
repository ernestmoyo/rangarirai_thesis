import { motion } from "framer-motion";
import { ChevronDown, Dna } from "lucide-react";
import { heroContent } from "../data/thesisContent";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary-500/10"
            style={{
              width: 100 + i * 80,
              height: 100 + i * 80,
              left: `${15 + i * 15}%`,
              top: `${10 + i * 12}%`,
            }}
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.05, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent-teal/20 border border-accent-teal/30 mb-8"
        >
          <Dna className="w-10 h-10 text-accent-teal" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
        >
          {heroContent.title.split(" ").map((word, i) => (
            <span
              key={i}
              className={
                word === "FBXO45" ? "text-accent-teal" : word === "Switch" ? "text-accent-coral" : ""
              }
            >
              {word}{" "}
            </span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-primary-200 max-w-3xl mx-auto mb-8 leading-relaxed"
        >
          {heroContent.subtitle}
        </motion.p>

        {/* Author info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-4"
        >
          <p className="text-white font-semibold text-lg">{heroContent.author}</p>
          <p className="text-primary-300 text-sm mt-1">{heroContent.department}</p>
          <p className="text-primary-400 text-sm">{heroContent.institution}</p>
        </motion.div>

        {/* Thesis title */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-xs text-primary-400 max-w-2xl mx-auto mt-6 italic"
        >
          {heroContent.thesisTitle}
        </motion.p>

        {/* Scroll indicator */}
        <motion.a
          href="#why-it-matters"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-primary-300 hover:text-white transition-colors"
          >
            <span className="text-xs mb-2 uppercase tracking-wider">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
