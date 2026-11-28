"use client"

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react"
import type { Language } from "@/lib/site-data"

export type { Language }

const storageKey = "flp-language"

type LanguageContextValue = {
  language: Language
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

/*
 * The visitor's language lives in localStorage so it survives page changes,
 * reloads and new tabs. `memoryLanguage` keeps the toggle working when
 * storage is unavailable (private mode, blocked storage).
 */
let memoryLanguage: Language = "en"
const listeners = new Set<() => void>()

function readSavedLanguage(): Language | null {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return saved === "en" || saved === "ko" ? saved : null
  } catch {
    return null
  }
}

function getSnapshot(): Language {
  return readSavedLanguage() ?? memoryLanguage
}

// Pages are prerendered in English, so the server and hydration render use it.
function getServerSnapshot(): Language {
  return "en"
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  // Keeps other open tabs in sync.
  window.addEventListener("storage", onChange)

  return () => {
    listeners.delete(onChange)
    window.removeEventListener("storage", onChange)
  }
}

function setStoredLanguage(language: Language) {
  memoryLanguage = language
  try {
    window.localStorage.setItem(storageKey, language)
  } catch {
    // Storage unavailable: memoryLanguage still applies for this visit.
  }
  listeners.forEach((listener) => listener())
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  )

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const toggleLanguage = () => {
    setStoredLanguage(language === "en" ? "ko" : "en")
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }

  return context
}
