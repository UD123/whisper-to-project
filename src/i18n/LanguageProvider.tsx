import { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, type Dict } from "./dictionaries";
import { customerDict } from "./customer";
import { HTML_LANG, resolveLang, type Lang } from "./lang";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: dictionaries.en,
});

const STORAGE_KEY = "robotai-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Read the stored preference after hydration to avoid SSR mismatches.
  useEffect(() => {
    setLangState(resolveLang(window.localStorage.getItem(STORAGE_KEY), navigator.language));
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useI18n() {
  return useContext(LanguageContext);
}

/** Shorthand for components that only need the dictionary. */
export function useT() {
  return useContext(LanguageContext).t;
}

/** Sign-in, Profile, license and purchase messages in the current language. */
export function useCustomer() {
  return customerDict[useContext(LanguageContext).lang];
}
