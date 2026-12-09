import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "fr" | "en" | "ar";

function detectLang(): Lang {
  if (typeof window === "undefined") return "fr";
  try {
    const s = localStorage.getItem("hoska-lang") as Lang;
    if (s && ["fr", "en", "ar"].includes(s)) return s;
    const b = navigator.language.toLowerCase();
    if (b.startsWith("ar")) return "ar";
    if (b.startsWith("en")) return "en";
  } catch {}
  return "fr";
}

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LangCtx = createContext<LangCtx>({ lang: "fr", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, _set] = useState<Lang>(detectLang);

  function setLang(l: Lang) {
    _set(l);
    try { localStorage.setItem("hoska-lang", l); } catch {}
  }

  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}

export const useLanguage = () => useContext(LangCtx);
