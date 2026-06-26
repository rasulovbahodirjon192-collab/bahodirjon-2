import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, TRANSLATIONS } from '../i18n';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  t: (key: keyof typeof TRANSLATIONS['uz'], replacements?: Record<string, string | number>) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Read initial states from localStorage with safe fallbacks
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('ishtop_lang');
    if (saved === 'uz' || saved === 'ru' || saved === 'en') {
      return saved as Language;
    }
    return 'uz';
  });

  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('ishtop_theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return 'light'; // default theme is light
  });

  // Apply dark class to document element on theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('ishtop_theme', theme);
  }, [theme]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('ishtop_lang', lang);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Translation helper with template replacement support, e.g. "Total {count} jobs"
  const t = (key: keyof typeof TRANSLATIONS['uz'], replacements?: Record<string, string | number>): string => {
    const dictionary = TRANSLATIONS[language] || TRANSLATIONS['uz'];
    let text = dictionary[key] || TRANSLATIONS['uz'][key] || String(key);
    
    if (replacements) {
      Object.entries(replacements).forEach(([placeholder, value]) => {
        text = text.replace(new RegExp(`{${placeholder}}`, 'g'), String(value));
      });
    }
    return text;
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, theme, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
