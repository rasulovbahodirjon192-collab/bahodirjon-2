import React, { useState } from 'react';
import { X, MapPin, Phone, Mail, FileText, User, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { Job } from '../types';
import { useApp } from '../context/ThemeLanguageContext';
import { REGIONS } from '../data';

interface JobModalProps {
  job: Job;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onSaveToggle: (id: string) => void;
  onApplySuccess: (jobTitle: string, applicantName: string) => void;
}

export default function JobModal({
  job,
  isOpen,
  onClose,
  isSaved,
  onSaveToggle,
  onApplySuccess
}: JobModalProps) {
  const { t, language } = useApp();
  const [activeTab, setActiveTab] = useState<'details' | 'apply'>('details');
  const [validationError, setValidationError] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    coverLetter: '',
    resumeUploaded: false,
    resumeName: ''
  });
  const [dragActive, setDragActive] = useState(false);

  if (!isOpen) return null;

  // Find region object
  const regionObj = REGIONS.find(r => r.id === job.region);
  const localizedRegion = regionObj ? regionObj.name[language] : job.region;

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim() || !formData.resumeUploaded) {
      setValidationError(t('requiredFieldsAlert'));
      return;
    }
    
    setValidationError('');
    onApplySuccess(job.title[language] || job.title.uz, formData.fullName);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      coverLetter: '',
      resumeUploaded: false,
      resumeName: ''
    });
    setActiveTab('details');
    onClose();
  };

  return (
    <div id="job-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-slate-950/80 p-4 backdrop-blur-sm overflow-y-auto">
      {/* Click outside to close */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      <div id="job-modal-content" className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl transition-all max-h-[90vh] flex flex-col">
        
        {/* Header Section */}
        <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 p-6 pb-5 shrink-0">
          <div className="flex items-center gap-4">
            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${job.logoBg} font-sans text-base font-extrabold text-white shadow-sm`}>
              {job.company.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="font-sans text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                {job.title[language] || job.title.uz}
              </h2>
              <p className="font-sans text-sm font-medium text-slate-500 dark:text-slate-400">{job.company}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-slate-400 dark:text-slate-450">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {localizedRegion}
                </span>
                <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-bold">
                  {job.salary}
                </span>
              </div>
            </div>
          </div>
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition"
          >
            <X className="h-5.5 w-5.5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-6 shrink-0 bg-slate-50/50 dark:bg-slate-850/50">
          <button
            onClick={() => setActiveTab('details')}
            className={`border-b-2 px-4 py-3 text-xs font-bold tracking-wide uppercase transition ${
              activeTab === 'details'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            {t('tabDetails')}
          </button>
          <button
            onClick={() => setActiveTab('apply')}
            className={`border-b-2 px-4 py-3 text-xs font-bold tracking-wide uppercase transition ${
              activeTab === 'apply'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            {t('tabApply')}
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'details' ? (
            /* Detailed view of requirements and benefits */
            <div className="space-y-6">
              {/* Job Description */}
              <div>
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  {t('aboutProject')}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50/50 dark:bg-slate-850/40 rounded-xl p-4 border border-slate-100/60 dark:border-slate-800/60">
                  {job.description[language] || job.description.uz}
                </p>
              </div>

              {/* Requirements list */}
              <div>
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  {t('candidateReqs')}
                </h3>
                <ul className="grid grid-cols-1 gap-2">
                  {job.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{req[language] || req.uz}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responsibilities list */}
              {job.responsibilities && job.responsibilities.length > 0 && (
                <div>
                  <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                    {t('coreResponsibilities')}
                  </h3>
                  <ul className="grid grid-cols-1 gap-2">
                    {job.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-600" />
                        <span>{resp[language] || resp.uz}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Benefits list */}
              {job.benefits && job.benefits.length > 0 && (
                <div>
                  <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                    {t('offeredBenefits')}
                  </h3>
                  <div className="rounded-xl border border-emerald-100 dark:border-emerald-950/40 bg-emerald-50/40 dark:bg-emerald-950/20 p-4">
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {job.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-450" />
                          <span>{benefit[language] || benefit.uz}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Employer Direct Contacts */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-5">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                  {t('directContacts')}
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={`tel:${job.contactPhone}`}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                  >
                    <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <div>
                      <span className="block font-semibold text-[9px] text-slate-400 uppercase">{t('telLabel')}</span>
                      <span className="font-semibold">{job.contactPhone}</span>
                    </div>
                  </a>
                  <a
                    href={`mailto:${job.contactEmail}`}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                  >
                    <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <div>
                      <span className="block font-semibold text-[9px] text-slate-400 uppercase">{t('emailLabel')}</span>
                      <span className="font-semibold truncate block max-w-[180px]">{job.contactEmail}</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Apply Form View */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-blue-50/50 dark:bg-blue-950/20 rounded-xl p-4 text-xs text-slate-700 dark:text-slate-300 border border-blue-100 dark:border-blue-900/40 leading-relaxed">
                {t('applyingForPrefix')} <strong>{job.company}</strong> {t('applyingForMid')} <strong>{job.title[language] || job.title.uz}</strong> {t('applyingForSuffix')}
              </div>

              {validationError && (
                <div className="flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 p-3 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  {t('labelFullName')} *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder={t('placeholderFullName')}
                    value={formData.fullName}
                    onChange={e => {
                      setValidationError('');
                      setFormData(p => ({ ...p, fullName: e.target.value }));
                    }}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 pl-10 pr-4 text-xs text-slate-950 dark:text-white focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    {t('labelEmail')} *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="misol@pochta.uz"
                      value={formData.email}
                      onChange={e => {
                        setValidationError('');
                        setFormData(p => ({ ...p, email: e.target.value }));
                      }}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 pl-10 pr-4 text-xs text-slate-950 dark:text-white focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 outline-none transition"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    {t('labelPhone')} *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+998 90 999 88 77"
                      value={formData.phone}
                      onChange={e => {
                        setValidationError('');
                        setFormData(p => ({ ...p, phone: e.target.value }));
                      }}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 py-2.5 pl-10 pr-4 text-xs text-slate-950 dark:text-white focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 outline-none transition"
                    />
                  </div>
                </div>
              </div>

              {/* Cover Letter */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  {t('coverLetterLabel')}
                </label>
                <textarea
                  rows={3}
                  placeholder={t('coverLetterPlaceholder')}
                  value={formData.coverLetter}
                  onChange={e => setFormData(p => ({ ...p, coverLetter: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-xs text-slate-950 dark:text-white bg-slate-50 dark:bg-slate-850 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-blue-500 outline-none transition resize-none"
                />
              </div>

              {/* Resume File Upload (Usability Pattern compliant) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  {t('labelResume')} *
                </label>
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition cursor-pointer ${
                    dragActive 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' 
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required={!formData.resumeUploaded}
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
                  />
                  <Upload className="h-8 w-8 text-slate-400 mb-2" />
                  {formData.resumeUploaded ? (
                    <div>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{t('resumeUploadSuccess')}</p>
                      <p className="text-xs text-slate-700 dark:text-slate-300 italic mt-0.5 truncate max-w-[400px]">{formData.resumeName}</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t('resumePlaceholder')}</p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{t('resumeLimit')}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setValidationError('');
                    setActiveTab('details');
                  }}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 py-3 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  {t('btnBack')}
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white hover:bg-blue-700 transition"
                >
                  {t('btnSubmit')}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer (Sticky) */}
        <div className="border-t border-slate-100 dark:border-slate-800 p-6 flex items-center justify-between bg-slate-50/30 dark:bg-slate-850/20 shrink-0 rounded-b-2xl">
          <div>
            <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">{t('selectedStateCart')}</span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {isSaved ? t('selectedStateCart') : t('notSelectedStateCart')}
            </span>
          </div>

          <div className="flex gap-2">
            {/* Toggle cart/save state */}
            <button
              onClick={() => onSaveToggle(job.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold border transition cursor-pointer active:scale-95 ${
                isSaved
                  ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {isSaved ? t('removeStateCart') : t('saveToCart')}
            </button>

            {activeTab === 'details' && (
              <button
                onClick={() => setActiveTab('apply')}
                className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition cursor-pointer active:scale-95"
              >
                {t('applyNow')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
