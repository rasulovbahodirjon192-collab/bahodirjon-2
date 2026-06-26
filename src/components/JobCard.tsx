import React from 'react';
import { MapPin, Calendar, Bookmark, BookmarkCheck, ChevronRight, Sparkles, HandMetal, Building } from 'lucide-react';
import { Job } from '../types';
import { useApp } from '../context/ThemeLanguageContext';
import { REGIONS } from '../data';

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onSaveToggle: (jobId: string) => void;
  onViewDetails: (job: Job) => void;
}

export default function JobCard({ job, isSaved, onSaveToggle, onViewDetails }: JobCardProps) {
  const { t, language } = useApp();

  // Find region object
  const regionObj = REGIONS.find(r => r.id === job.region);
  const localizedRegion = regionObj ? regionObj.name[language] : job.region;

  // Format Type badging styles
  const getTypeBadgeStyles = (type: Job['type']) => {
    switch (type) {
      case 'Full-time':
        return 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-100 dark:border-blue-900/50';
      case 'Part-time':
        return 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-100 dark:border-amber-900/50';
      case 'Remote':
        return 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-100 dark:border-purple-900/50';
      case 'Internship':
        return 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 border-rose-100 dark:border-rose-900/50';
      default:
        return 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-100 dark:border-slate-700';
    }
  };

  const getTranslatedType = (type: Job['type']) => {
    switch (type) {
      case 'Full-time': return language === 'uz' ? 'To‘liq kun' : language === 'ru' ? 'Полный день' : 'Full-time';
      case 'Part-time': return language === 'uz' ? 'Yarim kun' : language === 'ru' ? 'Частичная' : 'Part-time';
      case 'Remote': return language === 'uz' ? 'Masofaviy' : language === 'ru' ? 'Удаленная' : 'Remote';
      case 'Internship': return language === 'uz' ? 'Amaliyot' : language === 'ru' ? 'Стажировка' : 'Internship';
      default: return type;
    }
  };

  const getLogoInitials = (name: string) => {
    return name
      .split(' ')
      .map(w => w[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  // Get classification label & style
  const getClassificationStyles = (classification: Job['classification']) => {
    const defaultStyle = {
      icon: <Sparkles className="h-3 w-3" />,
      label: t('classModern'),
      class: 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
    };

    if (!classification) return defaultStyle;

    switch (classification) {
      case 'modern':
        return {
          icon: <Sparkles className="h-3 w-3" />,
          label: t('classModern'),
          class: 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
        };
      case 'ordinary':
        return {
          icon: <HandMetal className="h-3 w-3" />,
          label: t('classOrdinary'),
          class: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
        };
      case 'state':
        return {
          icon: <Building className="h-3 w-3" />,
          label: t('classState'),
          class: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
        };
      default:
        return defaultStyle;
    }
  };

  const classStyle = getClassificationStyles(job.classification);

  return (
    <div
      id={`job-card-${job.id}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg dark:hover:shadow-none hover:shadow-slate-100/60"
    >
      <div>
        {/* Header: Company Initials Logo & Favorite Bookmark */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${job.logoBg} font-sans text-sm font-extrabold text-white shadow-sm transition-transform group-hover:scale-105`}>
              {getLogoInitials(job.company)}
            </div>
            <div>
              <span className="block font-sans text-xs font-semibold text-slate-500 dark:text-slate-400">{job.company}</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <MapPin className="h-3 w-3 text-slate-400" />
                <span className="font-sans text-[11px] text-slate-500 dark:text-slate-400">{localizedRegion}</span>
              </div>
            </div>
          </div>

          {/* Bookmark Button linked to Cart */}
          <button
            id={`save-btn-${job.id}`}
            onClick={() => onSaveToggle(job.id)}
            className={`rounded-xl p-2 transition-all active:scale-90 ${
              isSaved
                ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
            title={isSaved ? t('selectedStateCart') : t('notSelectedStateCart')}
          >
            {isSaved ? <BookmarkCheck className="h-4.5 w-4.5" /> : <Bookmark className="h-4.5 w-4.5" />}
          </button>
        </div>

        {/* Job Title */}
        <h3 className="mt-4 font-sans text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {job.title[language] || job.title.uz}
        </h3>

        {/* Badges Line (Type, Category, Classification) */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {/* Classification Badge (Modern/Ordinary/State) */}
          <span className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-bold tracking-wide ${classStyle.class}`}>
            {classStyle.icon}
            <span>{classStyle.label}</span>
          </span>

          <span className={`rounded-lg border px-2 py-0.5 text-[10px] font-bold ${getTypeBadgeStyles(job.type)}`}>
            {getTranslatedType(job.type)}
          </span>

          <span className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-400">
            {job.category === 'it' 
              ? 'IT' 
              : job.category === 'marketing' 
              ? 'Marketing' 
              : job.category === 'sales' 
              ? (language === 'uz' ? 'Sotuv' : language === 'ru' ? 'Продажи' : 'Sales') 
              : job.category === 'design' 
              ? (language === 'uz' ? 'Dizayn' : language === 'ru' ? 'Дизайн' : 'Design') 
              : job.category === 'finance' 
              ? (language === 'uz' ? 'Moliya' : language === 'ru' ? 'Финансы' : 'Finance') 
              : (language === 'uz' ? 'Ta’lim/Tibbiyot' : language === 'ru' ? 'Образование/Мед' : 'Edu/Health')}
          </span>
        </div>

        {/* Short Teaser Description */}
        <p className="mt-3.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {job.description[language] || job.description.uz}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <span className="block text-[9px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">{t('salaryLabel')}</span>
            <span className="font-sans text-[12px] font-bold text-slate-950 dark:text-slate-100 whitespace-nowrap">{job.salary}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Quick save action */}
            <button
              onClick={() => onSaveToggle(job.id)}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer active:scale-95 ${
                isSaved
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {isSaved ? t('inCart') : t('saveToCart')}
            </button>
            
            <button
              id={`view-details-${job.id}`}
              onClick={() => onViewDetails(job)}
              className="inline-flex items-center gap-1 rounded-xl bg-slate-900 dark:bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition cursor-pointer active:scale-95"
            >
              {t('details')}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
