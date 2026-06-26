export interface MultilingualText {
  uz: string;
  ru: string;
  en: string;
}

export interface Job {
  id: string;
  title: MultilingualText;
  company: string;
  logoBg: string; // Tailwind background color class for logo initial, e.g., 'bg-indigo-600'
  region: string; // e.g., 'tashkent', 'samarkand', 'andijan', etc.
  classification: 'modern' | 'ordinary' | 'state';
  category: string;
  type: 'Full-time' | 'Part-time' | 'Remote' | 'Internship';
  salary: string;
  minSalary?: number; // for sorting/filtering numeric ranges
  postedDate: MultilingualText;
  description: MultilingualText;
  requirements: MultilingualText[];
  responsibilities: MultilingualText[];
  benefits: MultilingualText[];
  contactPhone: string;
  contactEmail: string;
}

export interface SavedJob {
  jobId: string;
  savedAt: string;
}

export interface JobCategory {
  id: string;
  name: MultilingualText;
  iconName: string; // Lucide icon identifier
  count: number;
}

export interface ApplicationForm {
  fullName: string;
  email: string;
  phone: string;
  resumeName: string;
  coverLetter: string;
}
