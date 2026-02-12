import { useState, useRef } from "react";
import { glossary } from "../data/glossary";

interface InfoTooltipProps {
  term: string;
  children?: React.ReactNode;
}

export default function InfoTooltip({ term, children }: InfoTooltipProps) {
  const [show, setShow] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const entry = glossary[term];
  if (!entry) return <>{children || term}</>;

  const handleEnter = () => {
    clearTimeout(timeoutRef.current);
    setShow(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setShow(false), 200);
  };

  return (
    <span
      className="relative inline-block"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >
      <span
        className="border-b border-dashed border-primary-400 dark:border-primary-500 text-primary-700 dark:text-primary-300 cursor-help"
        tabIndex={0}
        role="button"
        aria-describedby={`tooltip-${term}`}
      >
        {children || entry.term}
      </span>

      {show && (
        <span
          id={`tooltip-${term}`}
          role="tooltip"
          className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs leading-relaxed rounded-xl shadow-xl pointer-events-none"
        >
          <span className="font-bold block mb-1">{entry.term}</span>
          {entry.definition}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-neutral-900 dark:border-t-neutral-100" />
        </span>
      )}
    </span>
  );
}
