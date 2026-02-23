import { createContext, useContext, useState, type ReactNode } from "react"
import { translations, type Lang } from "@/lib/translations"

type TranslationShape = typeof translations[Lang]

interface LanguageContextType {
  lang: Lang
  setLang: (lang: Lang) => void
  t: TranslationShape
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("mk")
  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
