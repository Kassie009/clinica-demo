import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { es } from './es'
import { en } from './en'

const LanguageContext = createContext(null)

const KEY = 'onvexa_demo_lang'
const hasStorage = typeof window !== 'undefined'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => (hasStorage && localStorage.getItem(KEY)) || 'es')

  useEffect(() => {
    localStorage.setItem(KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (key, vars = {}) => {
        let text = (lang === 'en' ? en[key] : es[key]) ?? es[key] ?? key
        for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v)
        return text
      },
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  return useContext(LanguageContext)
}

/** Interruptor visible ES/EN (RF-CL-02) */
export function LanguageSwitch({ dark = false }) {
  const { lang, setLang } = useLang()
  return (
    <div
      className={`flex items-center rounded-full border p-0.5 text-xs font-semibold ${
        dark ? 'border-white/20 bg-white/10 text-white' : 'border-navy-200 bg-navy-50 text-navy-800'
      }`}
    >
      {['es', 'en'].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1 uppercase transition ${
            lang === l
              ? dark
                ? 'bg-white text-navy-900'
                : 'bg-navy-800 text-white shadow-sm'
              : 'opacity-60 hover:opacity-100'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
