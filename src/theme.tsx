import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'leo-theme'

/**
 * Theme state. Light is always the default — never prefers-color-scheme.
 * The choice persists in localStorage; an inline script in <head> applies
 * the stored theme before first paint, so there is no flash. This hook only
 * syncs the React state with what the script already applied.
 */
export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(STORAGE_KEY)
    } catch {
      stored = null
    }
    if (stored === 'dark' || stored === 'light') {
      setTheme(stored)
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute('content', theme)
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Storage unavailable (private mode): the theme still applies.
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  }, [])

  return { theme, toggleTheme }
}

/**
 * Inline <head> script (string form, rendered by the root route). Runs
 * before the body is parsed: marks the document as JS-enabled (the theme
 * toggle and the mobile menu are JS controls and stay hidden without it)
 * and applies the stored theme before first paint.
 */
export const THEME_BOOT_SCRIPT = `(function(){try{document.documentElement.classList.add('js');if(location.hash)document.documentElement.classList.add('anchor-load');var t=localStorage.getItem('${STORAGE_KEY}');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute('content',t);}var r=localStorage.getItem('leo-rail');if(r==='collapsed'||r==='expanded'){document.documentElement.setAttribute('data-rail',r);}}catch(e){}})();`
