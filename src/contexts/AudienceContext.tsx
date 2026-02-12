import { createContext, useContext, useState, type ReactNode } from "react";

type AudienceMode = "general" | "expert";

interface AudienceContextType {
  mode: AudienceMode;
  setMode: (mode: AudienceMode) => void;
  isExpert: boolean;
}

const AudienceContext = createContext<AudienceContextType>({
  mode: "general",
  setMode: () => {},
  isExpert: false,
});

export function AudienceProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<AudienceMode>("general");

  return (
    <AudienceContext.Provider value={{ mode, setMode, isExpert: mode === "expert" }}>
      {children}
    </AudienceContext.Provider>
  );
}

export function useAudience() {
  return useContext(AudienceContext);
}
