"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { type Lang, translations } from "@/lib/translations";

type LangContextValue = {
  lang:    Lang;
  setLang: (l: Lang) => void;
  t:       (typeof translations)[Lang];
};

const LangContext = createContext<LangContextValue>({
  lang:    "FR",
  setLang: () => {},
  t:       translations["FR"],
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("FR");
  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
