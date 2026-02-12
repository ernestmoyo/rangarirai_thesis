import { useState, useEffect } from "react";
import { List } from "lucide-react";

const sections = [
  { id: "hero", label: "Introduction" },
  { id: "why-it-matters", label: "Why It Matters" },
  { id: "background", label: "Background" },
  { id: "the-question", label: "The Question" },
  { id: "methods", label: "Methods" },
  { id: "key-findings", label: "Key Findings" },
  { id: "big-picture", label: "Big Picture" },
  { id: "whats-next", label: "What's Next" },
  { id: "take-home", label: "Take Home" },
];

export default function TableOfContents() {
  const [active, setActive] = useState("hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setVisible(!visible)}
        className="hidden xl:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 p-2 rounded-lg bg-white dark:bg-neutral-800 shadow-lg border border-neutral-200 dark:border-neutral-700 text-neutral-500 hover:text-primary-600 transition-colors"
        aria-label="Toggle table of contents"
      >
        <List className="w-4 h-4" />
      </button>

      {/* TOC panel */}
      {visible && (
        <div className="hidden xl:block fixed left-12 top-1/2 -translate-y-1/2 z-40">
          <nav className="bg-white dark:bg-neutral-800 rounded-xl shadow-xl border border-neutral-200 dark:border-neutral-700 p-4 w-48">
            <ul className="space-y-1">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setVisible(false)}
                    className={`block px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      active === id
                        ? "bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                        : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
