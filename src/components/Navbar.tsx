import React, { useState } from 'react';
import { Briefcase, ShoppingBag, Plus, Sun, Moon, Globe, Check } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { Language } from '../i18n';

interface NavbarProps {
  savedCount: number;
  onOpenCart: () => void;
  onOpenPostJob: () => void;
}

export default function Navbar({ savedCount, onOpenCart, onOpenPostJob }: NavbarProps) {
  const { language, setLanguage, theme, toggleTheme, t } = useApp();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'uz', name: 'O‘zbekcha', flag: '🇺🇿' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇺🇸' }
  ];

  const currentLangObj = languages.find(l => l.code === language) || languages[0];

  return (
    <header id="app-header" className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 dark:bg-blue-600 text-white shadow-sm transition-colors">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <span className="font-sans text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Ish<span className="text-blue-600 dark:text-blue-400">Top</span>
            </span>
            <span className="block font-mono text-[9px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 leading-none">
              {t('appSubName')}
            </span>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Post a Job CTA */}
          <button
            id="nav-post-job-btn"
            onClick={onOpenPostJob}
            className="hidden items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-95 sm:flex"
          >
            <Plus className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
            {t('postJob')}
          </button>

          {/* Theme Switcher Button */}
          <button
            id="theme-switcher-btn"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition active:scale-95"
            title={theme === 'dark' ? t('themeLight') : t('themeDark')}
          >
            {theme === 'dark' ? (
              <Sun className="h-4.5 w-4.5 text-yellow-500" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-slate-600" />
            )}
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              id="lang-dropdown-btn"
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition active:scale-95"
            >
              <Globe className="h-4 w-4" />
              <span>{currentLangObj.flag}</span>
              <span className="hidden md:inline">{currentLangObj.name}</span>
            </button>

            {isLangMenuOpen && (
              <>
                {/* Backdrop to close click */}
                <div 
                  className="fixed inset-0 z-50 cursor-default" 
                  onClick={() => setIsLangMenuOpen(false)} 
                />
                
                <div className="absolute right-0 mt-2 z-50 w-40 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-1.5 shadow-xl">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                        language === lang.code
                          ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </div>
                      {language === lang.code && <Check className="h-3.5 w-3.5" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Cart Trigger Button - "Savat" */}
          <button
            id="nav-cart-btn"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-900 transition hover:bg-slate-800 dark:hover:bg-slate-200 active:scale-95"
            aria-label="Saqlangan ishlar savati"
          >
            <div className="relative">
              <ShoppingBag className="h-4 w-4 text-white dark:text-slate-800" />
              {savedCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 dark:bg-blue-600 text-[10px] font-bold text-white ring-2 ring-slate-900 dark:ring-white">
                  {savedCount}
                </span>
              )}
            </div>
            <span className="hidden font-sans sm:inline">{t('cartTitle')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
