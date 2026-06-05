"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "en" | "cs";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  toggle: () => {},
});

const STORAGE_KEY = "finora-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (saved === "en" || saved === "cs") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, l);
      document.documentElement.lang = l;
    }
  }, []);

  const toggle = useCallback(() => setLang(lang === "en" ? "cs" : "en"), [lang, setLang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

/**
 * Per-component bilingual dictionary helper. Keeps each page/component
 * self-contained (no shared global dictionary to edit).
 *
 *   const t = useDict({ en: { title: "Hello" }, cs: { title: "Ahoj" } });
 *   <h1>{t.title}</h1>
 */
export function useDict<T>(dict: { en: T; cs: T }): T {
  const { lang } = useLang();
  return dict[lang];
}

/** Non-hook variant for when you already hold `lang`. */
export function pick<T>(lang: Lang, dict: { en: T; cs: T }): T {
  return dict[lang];
}
