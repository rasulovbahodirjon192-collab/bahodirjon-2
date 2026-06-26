import React from 'react';
import { Search, MapPin, Sparkles, ArrowRight, Laptop } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { REGIONS } from '../data';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  onExploreClick: () => void;
  onPostJobClick: () => void;
  totalJobsCount: number;
}

export default function Hero({
  searchQuery,
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  onExploreClick,
  onPostJobClick,
  totalJobsCount
}: HeroProps) {
  const { t, language } = useApp();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedLocation(e.target.value);
  };

  return (
    <section id="hero-section" className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 py-16 sm:py-20 lg:py-24 transition-colors duration-200">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 z-0 opacity-40 dark:opacity-20">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Main Copy Area */}
          <div className="text-left lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 px-3 py-1 text-xs font-bold text-blue-700 dark:text-blue-400">
              <Sparkles className="h-3 w-3 text-blue-600 dark:text-blue-400" />
              <span>{t('heroBadge')}</span>
            </div>

            <h1 className="mt-4 font-sans text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              {t('heroTitleMain')} <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                {t('heroTitleAccent')}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
              {t('heroSub')}
            </p>

            {/* Clear CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                id="hero-cta-explore"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 dark:bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/10 transition hover:bg-blue-700 dark:hover:bg-blue-500 active:scale-95"
              >
                {t('exploreNow')}
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <button
                id="hero-cta-post"
                onClick={onPostJobClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-6 py-3.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-95"
              >
                {t('postAnAd')}
              </button>
            </div>

            {/* Micro Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800/80 pt-8">
              <div>
                <span className="block font-sans text-2xl font-bold text-slate-900 dark:text-white">{totalJobsCount}+</span>
                <span className="block font-sans text-xs text-slate-500 dark:text-slate-400">{t('statsActive')}</span>
              </div>
              <div>
                <span className="block font-sans text-2xl font-bold text-slate-900 dark:text-white">3</span>
                <span className="block font-sans text-xs text-slate-500 dark:text-slate-400">{t('statsTypes')}</span>
              </div>
              <div>
                <span className="block font-sans text-2xl font-bold text-slate-900 dark:text-white">100%</span>
                <span className="block font-sans text-xs text-slate-500 dark:text-slate-400">{t('statsChecked')}</span>
              </div>
            </div>
          </div>

          {/* Search Card Container */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl shadow-slate-100 dark:shadow-none transition-colors">
              <div className="mb-4">
                <h3 className="font-sans text-lg font-bold text-slate-900 dark:text-white">{t('quickSearch')}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t('quickSearchSub')}</p>
              </div>

              <div className="space-y-4">
                {/* Search Text Input */}
                <div>
                  <label htmlFor="hero-search-input" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    {t('labelKeyword')}
                  </label>
                  <div className="relative">
                    <Search className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                    <input
                      id="hero-search-input"
                      type="text"
                      placeholder={t('placeholderKeyword')}
                      value={searchQuery}
                      onChange={handleSearchChange}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 pr-4 pl-10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 outline-none transition"
                    />
                  </div>
                </div>

                {/* Location Select Dropdown */}
                <div>
                  <label htmlFor="hero-location-select" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    {t('labelRegion')}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                    <select
                      id="hero-location-select"
                      value={selectedLocation}
                      onChange={handleLocationChange}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 pr-4 pl-10 text-sm text-slate-900 dark:text-white appearance-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 outline-none transition cursor-pointer"
                    >
                      <option value="all">{t('optionAllRegions')}</option>
                      {REGIONS.map((reg) => (
                        <option key={reg.id} value={reg.id}>
                          {reg.name[language] || reg.name.uz}
                        </option>
                      ))}
                      <option value="Remote">Masofaviy (Remote)</option>
                    </select>
                  </div>
                </div>

                {/* Trigger Button to list */}
                <button
                  id="hero-search-trigger-btn"
                  onClick={onExploreClick}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:hover:bg-blue-500 active:scale-[0.98]"
                >
                  {t('btnShowResults')}
                </button>
              </div>

              {/* Informative Help Label */}
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-blue-50/50 dark:bg-blue-900/10 p-3 text-xs text-slate-600 dark:text-slate-300">
                <Laptop className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                <span>{t('helpRemote')}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
