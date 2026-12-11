'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

/**
 * Returns the portal root inside [data-app] so all Modals, Slide-Over Drawers,
 * Select Popovers, and Tooltips automatically inherit theme & accent CSS variables.
 */
export function getAppPortalRoot() {
  if (typeof document === 'undefined') return null;
  return document.getElementById('app-portal-root') || document.body;
}

const ThemeContext = createContext({
  theme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
  plan: 'starter',
  setPlan: () => {},
  themeMounted: false,
});

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  defaultPlan = 'starter',
  storageKey = 'ui-template-theme',
}) {
  const [theme, setThemeState] = useState(defaultTheme);
  const [plan, setPlan] = useState(defaultPlan);
  const [themeMounted, setThemeMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') {
        setThemeState(saved);
      } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        setThemeState('dark');
      }
    } catch {
      // Ignore storage restrictions
    }
    setThemeMounted(true);
  }, [storageKey]);

  useEffect(() => {
    if (!themeMounted || typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme, themeMounted, storageKey]);

  const setTheme = useCallback((nextTheme) => {
    if (nextTheme === 'light' || nextTheme === 'dark') {
      setThemeState(nextTheme);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        plan,
        setPlan,
        themeMounted,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export default ThemeProvider;

