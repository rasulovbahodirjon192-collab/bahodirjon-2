import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Search, 
  Code, 
  Megaphone, 
  BadgeDollarSign, 
  Palette, 
  DollarSign, 
  Users, 
  CheckCircle2, 
  X, 
  Sparkles,
  HandMetal,
  Building,
  Info
} from 'lucide-react';

import { Job } from './types';
import { MOCK_JOBS, JOB_CATEGORIES, REGIONS } from './data';
import { useApp } from './context/ThemeLanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import JobCard from './components/JobCard';
import CartDrawer from './components/CartDrawer';
import JobModal from './components/JobModal';
import PostJobModal from './components/PostJobModal';

export default function App() {
  const { t, language } = useApp();

  // Main jobs state initialized with mock jobs, with persistence support
  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('ishtop_jobs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return MOCK_JOBS;
      }
    }
    return MOCK_JOBS;
  });

  // Saved jobs state (the cart)
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('ishtop_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Filter and search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [salaryFilter, setSalaryFilter] = useState('all'); // all, low, mid, high
  const [classificationFilter, setClassificationFilter] = useState<'all' | 'modern' | 'ordinary' | 'state'>('all');

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Custom visual notification state
  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'info' | 'error';
    visible: boolean;
  }>({
    message: '',
    type: 'success',
    visible: false
  });

  // Persist jobs changes
  useEffect(() => {
    localStorage.setItem('ishtop_jobs', JSON.stringify(jobs));
  }, [jobs]);

  // Persist cart changes
  useEffect(() => {
    localStorage.setItem('ishtop_cart', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  // Helper to show custom toasts
  const showNotification = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setNotification({
      message,
      type,
      visible: true
    });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, visible: false }));
    }, 4500);
  };

  // Toggle saving to cart/savat
  const handleSaveToggle = (jobId: string) => {
    const targetJob = jobs.find(j => j.id === jobId);
    if (!targetJob) return;

    const targetTitle = targetJob.title[language] || targetJob.title.uz;

    if (savedJobIds.includes(jobId)) {
      setSavedJobIds(prev => prev.filter(id => id !== jobId));
      showNotification(
        language === 'uz' 
          ? `"${targetTitle}" savatdan olib tashlandi` 
          : language === 'ru' 
          ? `"${targetTitle}" удалено из корзины` 
          : `"${targetTitle}" removed from saved list`, 
        'info'
      );
    } else {
      setSavedJobIds(prev => [...prev, jobId]);
      showNotification(
        language === 'uz' 
          ? `"${targetTitle}" ishlar savatiga qo'shildi!` 
          : language === 'ru' 
          ? `"${targetTitle}" добавлено в корзину!` 
          : `"${targetTitle}" added to saved list!`, 
        'success'
      );
    }
  };

  // Remove from cart explicitly
  const handleRemoveFromCart = (jobId: string) => {
    setSavedJobIds(prev => prev.filter(id => id !== jobId));
    const targetJob = jobs.find(j => j.id === jobId);
    if (targetJob) {
      const targetTitle = targetJob.title[language] || targetJob.title.uz;
      showNotification(
        language === 'uz' 
          ? `"${targetTitle}" savatdan olib tashlandi` 
          : language === 'ru' 
          ? `"${targetTitle}" удалено из корзины` 
          : `"${targetTitle}" removed from saved list`, 
        'info'
      );
    }
  };

  const handleClearCart = () => {
    setSavedJobIds([]);
    showNotification(
      language === 'uz'
        ? "Barcha saqlangan ishlar savatdan tozalandi"
        : language === 'ru'
        ? "Все сохраненные вакансии удалены из корзины"
        : "All saved jobs cleared from your cart", 
      "info"
    );
  };

  // Apply success callback
  const handleApplySuccess = (jobTitle: string, applicantName: string) => {
    showNotification(t('applySuccessMsg', { name: applicantName, title: jobTitle }), 'success');
  };

  // Bulk apply success
  const handleBulkApplySuccess = (jobTitles: string[]) => {
    showNotification(t('bulkApplySuccessMsg', { count: jobTitles.length }), 'success');
  };

  // Add employer custom job
  const handleAddJob = (newJob: Job) => {
    setJobs(prev => [newJob, ...prev]);
    const jobTitle = newJob.title[language] || newJob.title.uz;
    showNotification(t('jobPostedSuccess', { title: jobTitle }), 'success');
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedLocation('all');
    setSelectedCategory('all');
    setSelectedType('all');
    setSalaryFilter('all');
    setClassificationFilter('all');
    showNotification(t('clearFiltersToast'), 'info');
  };

  // Scroll to search listings (CTA Trigger)
  const handleScrollToSearch = () => {
    const section = document.getElementById('jobs-explorer');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter logic
  const filteredJobs = jobs.filter(job => {
    // 1. Classification check
    if (classificationFilter !== 'all' && job.classification !== classificationFilter) {
      return false;
    }

    // 2. Category check
    if (selectedCategory !== 'all' && job.category !== selectedCategory) {
      return false;
    }

    // 3. Location / Region check
    if (selectedLocation !== 'all') {
      if (selectedLocation === 'Remote') {
        if (job.type !== 'Remote') {
          return false;
        }
      } else {
        if (job.region !== selectedLocation) {
          return false;
        }
      }
    }

    // 4. Job Type check
    if (selectedType !== 'all' && job.type !== selectedType) {
      return false;
    }

    // 5. Text Search check
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchTitle = (job.title[language] || job.title.uz).toLowerCase().includes(query);
      const matchCompany = job.company.toLowerCase().includes(query);
      const matchDesc = (job.description[language] || job.description.uz).toLowerCase().includes(query);
      const matchReqs = job.requirements.some(r => (r[language] || r.uz).toLowerCase().includes(query));
      if (!matchTitle && !matchCompany && !matchDesc && !matchReqs) {
        return false;
      }
    }

    // 6. Salary range filter estimation
    if (salaryFilter !== 'all' && job.minSalary) {
      if (salaryFilter === 'low' && job.minSalary >= 5000000) return false;
      if (salaryFilter === 'mid' && (job.minSalary < 5000000 || job.minSalary > 12000000)) return false;
      if (salaryFilter === 'high' && job.minSalary <= 12000000) return false;
    }

    return true;
  });

  // Get jobs object for saved IDs
  const savedJobs = jobs.filter(j => savedJobIds.includes(j.id));

  // Category Icon helper
  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="h-4 w-4 text-blue-500" />;
      case 'Megaphone': return <Megaphone className="h-4 w-4 text-orange-500" />;
      case 'BadgeDollarSign': return <BadgeDollarSign className="h-4 w-4 text-emerald-500" />;
      case 'Palette': return <Palette className="h-4 w-4 text-purple-500" />;
      case 'DollarSign': return <DollarSign className="h-4 w-4 text-amber-500" />;
      case 'Users': return <Users className="h-4 w-4 text-pink-500" />;
      default: return <Briefcase className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col antialiased transition-colors duration-200">
      
      {/* Custom visual notification toast */}
      {notification.visible && (
        <div 
          id="custom-toast"
          className="fixed top-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl px-5 py-3.5 shadow-xl transition-all duration-300 border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
        >
          <div className={`rounded-full p-1.5 ${
            notification.type === 'success' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600' : notification.type === 'error' ? 'bg-red-50 dark:bg-red-950/40 text-red-600' : 'bg-blue-50 dark:bg-blue-950/40 text-blue-600'
          }`}>
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <span className="font-sans text-xs font-semibold leading-normal max-w-sm">
            {notification.message}
          </span>
          <button 
            onClick={() => setNotification(p => ({ ...p, visible: false }))}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main navigation */}
      <Navbar 
        savedCount={savedJobIds.length} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenPostJob={() => setIsPostJobOpen(true)}
      />

      {/* Hero Welcome & Search section with CTA */}
      <Hero 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        onExploreClick={handleScrollToSearch}
        onPostJobClick={() => setIsPostJobOpen(true)}
        totalJobsCount={jobs.length}
      />

      {/* Core search filtering & Job grid layout */}
      <main id="jobs-explorer" className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Classifications segment cards (Zamonaviy, Oddiy, Davlat) as requested */}
        <div className="mb-10">
          <div className="mb-4">
            <h3 className="font-sans text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{t('classificationTitle')}</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {/* All */}
            <button
              onClick={() => {
                setClassificationFilter('all');
                showNotification(t('classAll'), 'info');
              }}
              className={`flex flex-col text-left p-4 rounded-2xl border transition cursor-pointer active:scale-[0.98] ${
                classificationFilter === 'all'
                  ? 'border-slate-400 dark:border-slate-500 bg-white dark:bg-slate-900 shadow-md ring-1 ring-slate-400/55'
                  : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 mb-2">
                <Briefcase className="h-4 w-4" />
              </div>
              <span className="font-sans text-sm font-bold text-slate-900 dark:text-white">{t('classAll')}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">{t('catalogHeading')}</span>
            </button>

            {/* Modern */}
            <button
              onClick={() => {
                setClassificationFilter('modern');
                showNotification(t('classModern'), 'success');
              }}
              className={`flex flex-col text-left p-4 rounded-2xl border transition cursor-pointer active:scale-[0.98] ${
                classificationFilter === 'modern'
                  ? 'border-indigo-400 dark:border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/20 shadow-md ring-1 ring-indigo-400/50'
                  : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 mb-2">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-sans text-sm font-bold text-slate-900 dark:text-white">{t('classModern')}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-normal">{t('classModernDesc')}</span>
            </button>

            {/* Ordinary */}
            <button
              onClick={() => {
                setClassificationFilter('ordinary');
                showNotification(t('classOrdinary'), 'success');
              }}
              className={`flex flex-col text-left p-4 rounded-2xl border transition cursor-pointer active:scale-[0.98] ${
                classificationFilter === 'ordinary'
                  ? 'border-amber-400 dark:border-amber-500 bg-amber-50/20 dark:bg-amber-950/20 shadow-md ring-1 ring-amber-400/50'
                  : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 mb-2">
                <HandMetal className="h-4 w-4" />
              </div>
              <span className="font-sans text-sm font-bold text-slate-900 dark:text-white">{t('classOrdinary')}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-normal">{t('classOrdinaryDesc')}</span>
            </button>

            {/* State */}
            <button
              onClick={() => {
                setClassificationFilter('state');
                showNotification(t('classState'), 'success');
              }}
              className={`flex flex-col text-left p-4 rounded-2xl border transition cursor-pointer active:scale-[0.98] ${
                classificationFilter === 'state'
                  ? 'border-emerald-400 dark:border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20 shadow-md ring-1 ring-emerald-400/50'
                  : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mb-2">
                <Building className="h-4 w-4" />
              </div>
              <span className="font-sans text-sm font-bold text-slate-900 dark:text-white">{t('classState')}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-normal">{t('classStateDesc')}</span>
            </button>
          </div>
        </div>

        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-sans text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t('catalogHeading')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-450 mt-0.5">
              {t('catalogSub', { count: filteredJobs.length })}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t('labelFilterBy')}:</span>
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-750 dark:text-slate-250 outline-none transition hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer"
            >
              <option value="all">{t('allEmployments')}</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Remote">Remote</option>
              <option value="Internship">Internship</option>
            </select>

            <select
              value={salaryFilter}
              onChange={e => setSalaryFilter(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-750 dark:text-slate-250 outline-none transition hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer"
            >
              <option value="all">{t('allSalaries')}</option>
              <option value="low">{t('upTo5Mln')}</option>
              <option value="mid">{t('from5to12Mln')}</option>
              <option value="high">{t('above12Mln')}</option>
            </select>
          </div>
        </div>

        {/* Categories Fast Filter Bar */}
        <div className="mb-8 flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-none">
          {JOB_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const translatedCatName = cat.name[language] || cat.name.uz;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  showNotification(translatedCatName, 'info');
                }}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer active:scale-95 ${
                  isSelected 
                    ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-md' 
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-800/80'
                }`}
              >
                {renderCategoryIcon(cat.iconName)}
                <span>{translatedCatName}</span>
              </button>
            );
          })}
        </div>

        {/* Search status summary */}
        {(searchQuery || selectedLocation !== 'all' || selectedCategory !== 'all' || selectedType !== 'all' || salaryFilter !== 'all' || classificationFilter !== 'all') && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-colors">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">{t('activeFilters')}</span>
              {searchQuery && (
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  {t('textFilter')}: &quot;{searchQuery}&quot;
                  <button onClick={() => setSearchQuery('')} className="hover:text-red-500 font-bold ml-1 text-sm">×</button>
                </span>
              )}
              {selectedLocation !== 'all' && (
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  {t('regionFilter')}: {selectedLocation === 'Remote' ? 'Remote' : (REGIONS.find(r => r.id === selectedLocation)?.name[language] || selectedLocation)}
                  <button onClick={() => setSelectedLocation('all')} className="hover:text-red-500 font-bold ml-1 text-sm">×</button>
                </span>
              )}
              {selectedCategory !== 'all' && (
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  {t('categoryFilter')}: {JOB_CATEGORIES.find(c => c.id === selectedCategory)?.name[language]}
                  <button onClick={() => setSelectedCategory('all')} className="hover:text-red-500 font-bold ml-1 text-sm">×</button>
                </span>
              )}
              {selectedType !== 'all' && (
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  {t('typeFilter')}: {selectedType}
                  <button onClick={() => setSelectedType('all')} className="hover:text-red-500 font-bold ml-1 text-sm">×</button>
                </span>
              )}
              {classificationFilter !== 'all' && (
                <span className="rounded-lg bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                  {t('classificationTitle')}: {classificationFilter === 'modern' ? t('classModern') : classificationFilter === 'ordinary' ? t('classOrdinary') : t('classState')}
                  <button onClick={() => setClassificationFilter('all')} className="hover:text-red-500 font-bold ml-1 text-sm">×</button>
                </span>
              )}
              {salaryFilter !== 'all' && (
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  {t('salaryFilterLabel')}: {salaryFilter === 'low' ? '<5 mln' : salaryFilter === 'mid' ? '5-12 mln' : '>12 mln'}
                  <button onClick={() => setSalaryFilter('all')} className="hover:text-red-500 font-bold ml-1 text-sm">×</button>
                </span>
              )}
            </div>

            <button
              id="clear-filters-text-btn"
              onClick={handleResetFilters}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition cursor-pointer"
            >
              {t('clearAllFilters')}
            </button>
          </div>
        )}

        {/* Job Listings Grid */}
        {filteredJobs.length === 0 ? (
          <div id="no-jobs-found" className="flex flex-col items-center justify-center text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 transition-colors">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 mb-4">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="font-sans text-base font-bold text-slate-900 dark:text-white">{t('noJobs')}</h3>
            <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">
              {t('noJobsSub')}
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 rounded-xl bg-slate-950 dark:bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition cursor-pointer"
            >
              {t('showAllJobs')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={savedJobIds.includes(job.id)}
                onSaveToggle={handleSaveToggle}
                onViewDetails={(j) => setSelectedJob(j)}
              />
            ))}
          </div>
        )}

      </main>

      {/* Savat Cart Drawer Side-panel overlay */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        savedJobs={savedJobs}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onViewJob={(job) => {
          setSelectedJob(job);
          setIsCartOpen(false);
        }}
        onBulkApplySuccess={handleBulkApplySuccess}
      />

      {/* Selected Job details modal overlay */}
      {selectedJob && (
        <JobModal
          job={selectedJob}
          isOpen={!!selectedJob}
          onClose={() => setSelectedJob(null)}
          isSaved={savedJobIds.includes(selectedJob.id)}
          onSaveToggle={handleSaveToggle}
          onApplySuccess={handleApplySuccess}
        />
      )}

      {/* Post a Job Modal Overlay */}
      <PostJobModal 
        isOpen={isPostJobOpen}
        onClose={() => setIsPostJobOpen(false)}
        onAddJob={handleAddJob}
      />

      {/* Visual Footer */}
      <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-10 transition-colors">
        <div className="mx-auto max-w-7xl px-4 text-center text-slate-500 dark:text-slate-400 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 text-slate-800 dark:text-white font-bold mb-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs">
              I
            </div>
            <span>IshTop Platformasi</span>
          </div>
          <p className="text-xs">
            {t('footerText', { year: new Date().getFullYear() })}
          </p>
          <p className="mt-1 font-mono text-[9px] text-slate-400 dark:text-slate-500">
            {t('footerMeta')}
          </p>
        </div>
      </footer>
    </div>
  );
}
