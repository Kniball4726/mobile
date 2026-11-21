import { useState, useEffect, useCallback, useRef } from 'react';

const THEME_STORAGE_KEY = 'justi_theme_v1';

export function useTheme() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) return saved === 'dark';
      return (
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    } catch {
      return false;
    }
  });
  const isFirstRender = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    if (!isFirstRender.current) {
      root.classList.add('theme-switching');
    }
    isFirstRender.current = false;

    if (isDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      localStorage.setItem(THEME_STORAGE_KEY, 'light');
    }

    // Forzar recálculo inmediato sin animar colores intermedios, luego liberar transiciones
    void root.offsetHeight;
    const raf = requestAnimationFrame(() => {
      root.classList.remove('theme-switching');
    });
    return () => cancelAnimationFrame(raf);
  }, [isDark]);

  const toggleDarkMode = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return { isDark, toggleDarkMode };
}
