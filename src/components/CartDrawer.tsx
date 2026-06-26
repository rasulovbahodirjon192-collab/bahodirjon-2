import React, { useState } from 'react';
import { X, Trash2, CheckCircle2, ShoppingBag, ArrowRight, User, Phone, Mail, FileText, AlertCircle } from 'lucide-react';
import { Job } from '../types';
import { useApp } from '../context/ThemeLanguageContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedJobs: Job[];
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onViewJob: (job: Job) => void;
  onBulkApplySuccess: (jobTitles: string[]) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  savedJobs,
  onRemoveFromCart,
  onClearCart,
  onViewJob,
  onBulkApplySuccess
}: CartDrawerProps) {
  const { t, language } = useApp();
  const [isBulkApplying, setIsBulkApplying] = useState(false);
  const [validationError, setValidationError] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    resumeUploaded: false,
    resumeName: ''
  });
  const [dragActive, setDragActive] = useState(false);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setValidationError('');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setFormData(prev => ({
        ...prev,
        resumeUploaded: true,
        resumeName: file.name
      }));
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValidationError('');
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData(prev => ({
        ...prev,
        resumeUploaded: true,
        resumeName: file.name
      }));
    }
  };

  const handleApplyAllSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim() || !formData.resumeUploaded) {
      setValidationError(t('requiredFieldsAlert'));
      return;
    }

    setValidationError('');
    // Apply success logic
    const titles = savedJobs.map(j => j.title[language] || j.title.uz);
    onBulkApplySuccess(titles);
    setIsBulkApplying(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      resumeUploaded: false,
      resumeName: ''
    });
    onClearCart();
    onClose();
  };

  return (
    <div id="cart-drawer-overlay" className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm">
      {/* Click outside to close */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      <div id="cart-drawer-content" className="relative flex h-full w-full max-w-md flex-col bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 shadow-2xl transition-transform duration-300">
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="font-sans text-base font-bold text-slate-900 dark:text-white">{t('cartTitle')}</h2>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              {savedJobs.length} {t('cartCountSuffix')}
            </span>
          </div>
          <button
            id="close-cart-btn"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {isBulkApplying ? (
            /* Bulk application form view */
            <div id="bulk-apply-form" className="space-y-5">
              <div>
                <h3 className="font-sans text-sm font-bold text-slate-900 dark:text-white">{t('applyFormTitle')}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {t('applyFormSub', { count: savedJobs.length })}
                </p>
                <ul className="mt-2.5 space-y-1 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2.5 text-xs text-slate-700 dark:text-slate-300 max-h-24 overflow-y-auto border border-slate-100 dark:border-slate-800/30">
                  {savedJobs.map(j => (
                    <li key={j.id} className="flex items-center gap-1.5 truncate">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0"></span>
                      <span className="truncate font-semibold">{j.title[language] || j.title.uz}</span>
                      <span className="text-slate-400 text-[10px] shrink-0">({j.company})</span>
                    </li>
                  ))}
                </ul>
              </div>

              {validationError && (
                <div className="flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 p-3 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <form onSubmit={handleApplyAllSubmit} className="space-y-4">
                {/* Full name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    {t('labelFullName')} *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder={t('placeholderFullName')}
                      value={formData.fullName}
                      onChange={e => {
                        setValidationError('');
                        setFormData(p => ({ ...p, fullName: e.target.value }));
                      }}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 pl-10 pr-4 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    {t('labelPhone')} *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+998 90 123 45 67"
                      value={formData.phone}
                      onChange={e => {
                        setValidationError('');
                        setFormData(p => ({ ...p, phone: e.target.value }));
                      }}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 pl-10 pr-4 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    {t('labelEmail')} *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="misol@pochta.uz"
                      value={formData.email}
                      onChange={e => {
                        setValidationError('');
                        setFormData(p => ({ ...p, email: e.target.value }));
                      }}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 pl-10 pr-4 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>
                </div>

                {/* Drag and Drop File Upload */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    {t('labelResume')} *
                  </label>
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition cursor-pointer ${
                      dragActive 
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' 
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileInput}
                      className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
                    />
                    <FileText className="h-8 w-8 text-slate-400 mb-2" />
                    {formData.resumeUploaded ? (
                      <div className="text-xs">
                        <p className="font-semibold text-emerald-600 dark:text-emerald-400">{t('resumeUploadSuccess')}</p>
                        <p className="mt-0.5 truncate max-w-[280px] italic text-slate-700 dark:text-slate-300">{formData.resumeName}</p>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <p className="font-semibold text-slate-700 dark:text-slate-300">{t('resumePlaceholder')}</p>
                        <p className="mt-0.5">{t('resumeLimit')}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setValidationError('');
                      setIsBulkApplying(false);
                    }}
                    className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 transition"
                  >
                    {t('btnBack')}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-blue-600 dark:bg-blue-600 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 dark:hover:bg-blue-500 transition"
                  >
                    {t('btnSubmitApplication')}
                  </button>
                </div>
              </form>
            </div>
          ) : savedJobs.length === 0 ? (
            /* Empty state */
            <div id="cart-empty-state" className="flex h-[75%] flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-sans text-base font-bold text-slate-900 dark:text-white">{t('cartEmptyTitle')}</h3>
              <p className="mt-1 max-w-[280px] text-xs text-slate-500 dark:text-slate-400">
                {t('cartEmptySub')}
              </p>
              <button
                id="empty-cart-back-btn"
                onClick={onClose}
                className="mt-6 rounded-xl bg-slate-900 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-blue-550 transition cursor-pointer"
              >
                {t('backToJobs')}
              </button>
            </div>
          ) : (
            /* List of Saved Jobs */
            <div id="cart-items-list" className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{t('cartListTitle')}</span>
                <button
                  id="clear-all-cart-btn"
                  onClick={onClearCart}
                  className="font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                >
                  {t('clearCart')}
                </button>
              </div>

              <div className="space-y-3">
                {savedJobs.map((job) => (
                  <div
                    key={job.id}
                    className="group relative flex gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-850 p-3 shadow-sm hover:border-slate-200 dark:hover:border-slate-700 transition"
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${job.logoBg} font-sans text-xs font-extrabold text-white`}>
                      {job.company.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4
                        onClick={() => onViewJob(job)}
                        className="truncate font-sans text-xs font-bold text-slate-900 dark:text-white cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                      >
                        {job.title[language] || job.title.uz}
                      </h4>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">{job.company}</p>
                      <p className="mt-1 font-mono text-[10px] font-semibold text-blue-600 dark:text-blue-400">{job.salary}</p>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => onRemoveFromCart(job.id)}
                        className="rounded-md p-1 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-red-500 dark:hover:text-red-400 transition cursor-pointer"
                        title={t('removeStateCart')}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onViewJob(job)}
                        className="flex items-center gap-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
                      >
                        {t('details')} <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer with action */}
        {savedJobs.length > 0 && !isBulkApplying && (
          <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <div className="mb-4 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>{t('cartTitle')}:</span>
              <span className="font-bold text-slate-900 dark:text-white">{savedJobs.length} {t('cartCountSuffix')}</span>
            </div>
            <button
              id="cart-submit-bulk-btn"
              onClick={() => setIsBulkApplying(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/15 hover:bg-blue-700 dark:hover:bg-blue-500 transition cursor-pointer active:scale-[0.98]"
            >
              {t('applyAllInCart')}
              <CheckCircle2 className="h-4 w-4" />
            </button>
            <p className="mt-2 text-center text-[10px] text-slate-400 dark:text-slate-500">
              {t('bulkApplySub', { count: savedJobs.length })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
