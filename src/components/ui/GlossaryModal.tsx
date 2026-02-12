import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, X, Search } from "lucide-react";
import { glossary } from "../data/glossary";

export default function GlossaryModal() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const entries = Object.values(glossary).filter(
    (entry) =>
      entry.term.toLowerCase().includes(search.toLowerCase()) ||
      entry.definition.toLowerCase().includes(search.toLowerCase())
  );

  const categoryColors = {
    protein: "bg-accent-teal/10 text-accent-teal",
    technique: "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300",
    drug: "bg-accent-coral/10 text-accent-coral",
    concept: "bg-accent-amber/10 text-accent-amber",
    mutation: "bg-accent-purple/10 text-accent-purple",
    assay: "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300",
  };

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-xl transition-colors"
        aria-label="Open glossary"
      >
        <BookOpen className="w-4 h-4" />
        <span className="hidden sm:inline text-sm font-medium">Glossary</span>
      </button>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0.2 }}
              className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-auto sm:w-full sm:max-w-lg max-h-[80vh] bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
                <h2 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary-500" />
                  Scientific Glossary
                </h2>
                <button
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search */}
              <div className="px-6 py-3 border-b border-neutral-200 dark:border-neutral-700">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Search terms..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              {/* Entries */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                {entries.map((entry) => (
                  <div
                    key={entry.term}
                    className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm text-neutral-900 dark:text-white">
                        {entry.term}
                      </span>
                      <span
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${categoryColors[entry.category]}`}
                      >
                        {entry.category}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {entry.definition}
                    </p>
                  </div>
                ))}
                {entries.length === 0 && (
                  <p className="text-center text-sm text-neutral-400 py-8">
                    No matching terms found
                  </p>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
