"use client";

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';

export type Theme = 'soft-pink-romance' | 'dark-love-night' | 'royal-purple-glow' | 'passion-red';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('soft-pink-romance');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
        const savedTheme = localStorage.getItem('valentine-theme') as Theme | null;
        if (savedTheme && ['soft-pink-romance', 'dark-love-night', 'royal-purple-glow', 'passion-red'].includes(savedTheme)) {
            setThemeState(savedTheme);
            document.documentElement.className = savedTheme;
        } else {
            document.documentElement.className = 'soft-pink-romance';
        }
    } catch (error) {
        // localStorage is not available
        document.documentElement.className = 'soft-pink-romance';
    }
  }, []);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    try {
        localStorage.setItem('valentine-theme', newTheme);
        document.documentElement.className = newTheme;
    } catch (error) {
        // localStorage is not available
    }
  }, []);

  const value = { theme, setTheme };

  if (!isMounted) {
    return (
      <body className="font-body antialiased">
        {children}
      </body>
    );
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
