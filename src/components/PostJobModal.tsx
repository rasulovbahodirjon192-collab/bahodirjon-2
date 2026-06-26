import React, { useState } from 'react';
import { X, Plus, Trash2, Briefcase, AlertCircle } from 'lucide-react';
import { Job, MultilingualText } from '../types';
import { useApp } from '../context/ThemeLanguageContext';
import { REGIONS } from '../data';

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddJob: (job: Job) => void;
}

export default function PostJobModal({ isOpen, onClose, onAddJob }: PostJobModalProps) {
  const { t, language } = useApp();
  const [validationError, setValidationError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    category: 'it',
    classification: 'modern' as Job['classification'],
    type: 'Full-time' as Job['type'],
    region: 'tashkent_city',
    salary: '',
    description: '',
    contactPhone: '',
    contactEmail: ''
  });

  const [reqInput, setReqInput] = useState('');
  const [requirements, setRequirements] = useState<string[]>([]);

  const [respInput, setRespInput] = useState('');
  const [responsibilities, setResponsibilities] = useState<string[]>([]);

  const [benefitInput, setBenefitInput] = useState('');
  const [benefits, setBenefits] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleAddRequirement = () => {
    if (reqInput.trim()) {
      setRequirements([...requirements, reqInput.trim()]);
      setReqInput('');
      setValidationError('');
    }
  };

  const handleRemoveRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const handleAddResponsibility = () => {
    if (respInput.trim()) {
      setResponsibilities([...responsibilities, respInput.trim()]);
      setRespInput('');
    }
  };

  const handleRemoveResponsibility = (index: number) => {
    setResponsibilities(responsibilities.filter((_, i) => i !== index));
  };

  const handleAddBenefit = () => {
    if (benefitInput.trim()) {
      setBenefits([...benefits, benefitInput.trim()]);
      setBenefitInput('');
    }
  };

  const handleRemoveBenefit = (index: number) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.company.trim() || !formData.description.trim()) {
      setValidationError(t('requiredFieldsAlert'));
      return;
    }

    if (requirements.length === 0) {
      setValidationError(t('requiredOneReqAlert'));
      return;
    }

    setValidationError('');

    // Select a random modern background color class for the logo visual
    const bgColors = [
      'bg-indigo-600',
      'bg-emerald-600',
      'bg-blue-600',
      'bg-violet-600',
      'bg-rose-600',
      'bg-amber-600',
      'bg-teal-600',
      'bg-pink-600'
    ];
    const randomBg = bgColors[Math.floor(Math.random() * bgColors.length)];

    // Convert flat user text input into a MultilingualText structure so the job stays viewable in all 3 languages
    const createMultilingual = (val: string): MultilingualText => ({
      uz: val,
      ru: val,
      en: val
    });

    const newJob: Job = {
      id: `job-custom-${Date.now()}`,
      title: createMultilingual(formData.title),
      company: formData.company,
      logoBg: randomBg,
      classification: formData.classification,
      category: formData.category,
      type: formData.type,
      region: formData.region,
      salary: formData.salary || (language === 'uz' ? 'Maslahatlashiladi' : language === 'ru' ? 'По договоренности' : 'Negotiable'),
      minSalary: formData.salary ? parseInt(formData.salary.replace(/[^0-9]/g, '')) || 0 : 0,
      postedDate: createMultilingual(language === 'uz' ? 'Bugun' : language === 'ru' ? 'Сегодня' : 'Today'),
      description: createMultilingual(formData.description),
      requirements: requirements.map(req => createMultilingual(req)),
      responsibilities: responsibilities.length > 0 
        ? responsibilities.map(r => createMultilingual(r)) 
        : [createMultilingual(language === 'uz' ? 'Vazifalar suhbat davomida tushuntiriladi' : 'Details will be explained in interview')],
      benefits: benefits.length > 0 
        ? benefits.map(b => createMultilingual(b)) 
        : [createMultilingual(language === 'uz' ? 'Qulay ish sharoiti' : 'Comfortable workspace')],
      contactPhone: formData.contactPhone || '+998 71 100 00 00',
      contactEmail: formData.contactEmail || 'hr@company.uz'
    };

    onAddJob(newJob);
    
    // Reset state
    setFormData({
      title: '',
      company: '',
      category: 'it',
      classification: 'modern',
      type: 'Full-time',
      region: 'tashkent_city',
      salary: '',
      description: '',
      contactPhone: '',
      contactEmail: ''
    });
    setRequirements([]);
    setResponsibilities([]);
    setBenefits([]);
    onClose();
  };

  return (
    <div id="post-job-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-slate-950/85 p-4 backdrop-blur-sm overflow-y-auto">
      {/* Click outside to close */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      <div id="post-job-content" className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl transition-all max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 p-6 pb-5 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-sans text-base font-bold text-slate-900 dark:text-white sm:text-lg">{t('postJobTitle')}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t('postJobSub')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {validationError && (
          <div className="mx-6 mt-4 flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 p-3 text-xs text-red-600 dark:text-red-400 shrink-0">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                {t('formJobName')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder={t('formJobNamePlaceholder')}
                value={formData.title}
                onChange={e => {
                  setValidationError('');
                  setFormData(p => ({ ...p, title: e.target.value }));
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                {t('formCompany')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. U-Tech Solutions"
                value={formData.company}
                onChange={e => {
                  setValidationError('');
                  setFormData(p => ({ ...p, company: e.target.value }));
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                {t('formSoha')} *
              </label>
              <select
                value={formData.category}
                onChange={e => setFormData(p => ({ ...p, category: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition cursor-pointer"
              >
                <option value="it">IT & Software</option>
                <option value="marketing">SMM & Marketing</option>
                <option value="sales">Sales & Commerce</option>
                <option value="design">Design & Creative</option>
                <option value="finance">Finance & Banking</option>
                <option value="hr_edu_medicine">Education & Health</option>
              </select>
            </div>

            {/* Classification */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                {t('classificationTitle')} *
              </label>
              <select
                value={formData.classification}
                onChange={e => setFormData(p => ({ ...p, classification: e.target.value as Job['classification'] }))}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition cursor-pointer font-bold"
              >
                <option value="modern" className="text-indigo-600 dark:text-indigo-400">✨ {t('classModern')}</option>
                <option value="ordinary" className="text-amber-600 dark:text-amber-400">🔧 {t('classOrdinary')}</option>
                <option value="state" className="text-emerald-600 dark:text-emerald-400">🏛️ {t('classState')}</option>
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                {t('formEmploymentType')} *
              </label>
              <select
                value={formData.type}
                onChange={e => setFormData(p => ({ ...p, type: e.target.value as Job['type'] }))}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition cursor-pointer"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Remote">Remote</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            {/* Location Region Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                {t('labelRegion')} *
              </label>
              <select
                value={formData.region}
                onChange={e => setFormData(p => ({ ...p, region: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition cursor-pointer"
              >
                {REGIONS.map((reg) => (
                  <option key={reg.id} value={reg.id}>
                    {reg.name[language] || reg.name.uz}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Salary */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                {t('formSalary')}
              </label>
              <input
                type="text"
                placeholder={t('formSalaryPlaceholder')}
                value={formData.salary}
                onChange={e => setFormData(p => ({ ...p, salary: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>

            {/* Email/Phone */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  {t('formPhone')}
                </label>
                <input
                  type="text"
                  placeholder="+998 90 ..."
                  value={formData.contactPhone}
                  onChange={e => setFormData(p => ({ ...p, contactPhone: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  {t('formEmail')}
                </label>
                <input
                  type="email"
                  placeholder="hr@..."
                  value={formData.contactEmail}
                  onChange={e => setFormData(p => ({ ...p, contactEmail: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 px-3 text-xs text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
              {t('formDesc')} <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              placeholder={t('formDescPlaceholder')}
              value={formData.description}
              onChange={e => {
                setValidationError('');
                setFormData(p => ({ ...p, description: e.target.value }));
              }}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-xs text-slate-950 dark:text-white bg-slate-50 dark:bg-slate-850 outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 transition resize-none"
            />
          </div>

          {/* Dynamic lists for requirements */}
          <div className="space-y-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/30 p-4">
            <h4 className="font-sans text-xs font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">{t('builderTitle')}</h4>
            
            {/* Requirements builder */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                {t('addReq')} <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t('addReqPlaceholder')}
                  value={reqInput}
                  onChange={e => setReqInput(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-1.5 px-3 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={handleAddRequirement}
                  className="rounded-xl bg-slate-900 dark:bg-blue-600 px-3 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition cursor-pointer"
                >
                  {t('btnAdd')}
                </button>
              </div>
              {requirements.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {requirements.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-750 p-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <span className="truncate pr-4">{item}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveRequirement(idx)}
                        className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-semibold cursor-pointer"
                      >
                        {t('btnDelete')}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Responsibilities builder */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                {t('addResp')}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t('addRespPlaceholder')}
                  value={respInput}
                  onChange={e => setRespInput(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-1.5 px-3 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={handleAddResponsibility}
                  className="rounded-xl bg-slate-900 dark:bg-blue-600 px-3 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition cursor-pointer"
                >
                  {t('btnAdd')}
                </button>
              </div>
              {responsibilities.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-750 p-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <span className="truncate pr-4">{item}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveResponsibility(idx)}
                        className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-semibold cursor-pointer"
                      >
                        {t('btnDelete')}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Benefits builder */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                {t('addBenefit')}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t('addBenefitPlaceholder')}
                  value={benefitInput}
                  onChange={e => setBenefitInput(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-1.5 px-3 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={handleAddBenefit}
                  className="rounded-xl bg-slate-900 dark:bg-blue-600 px-3 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition cursor-pointer"
                >
                  {t('btnAdd')}
                </button>
              </div>
              {benefits.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {benefits.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-750 p-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <span className="truncate pr-4">{item}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveBenefit(idx)}
                        className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-semibold cursor-pointer"
                      >
                        {t('btnDelete')}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-3 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 transition"
            >
              {t('btnCancel')}
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white hover:bg-blue-700 transition"
            >
              {t('btnPostAd')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
