"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface FontScaleOption {
  id: string;
  label: string;
  value: number;
}

// "Large" is the default, matching the native app.
export const FONT_SCALE_OPTIONS: FontScaleOption[] = [
  { id: "small", label: "Small", value: 0.85 },
  { id: "default", label: "Default", value: 1 },
  { id: "large", label: "Large", value: 1.2 },
  { id: "xlarge", label: "Extra Large", value: 1.45 },
];

const DEFAULT_ID = "large";
const STORAGE_KEY = "pws/fontScaleId";

interface SettingsValue {
  fontScaleId: string;
  fontScale: number;
  setFontScaleId: (id: string) => void;
}

const SettingsContext = createContext<SettingsValue | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [fontScaleId, setId] = useState<string>(DEFAULT_ID);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && FONT_SCALE_OPTIONS.some((o) => o.id === saved)) setId(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const setFontScaleId = (id: string) => {
    setId(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* ignore */
    }
  };

  const fontScale =
    (FONT_SCALE_OPTIONS.find((o) => o.id === fontScaleId) ?? FONT_SCALE_OPTIONS[1]).value;

  return (
    <SettingsContext.Provider value={{ fontScaleId, fontScale, setFontScaleId }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within a SettingsProvider");
  return ctx;
}
