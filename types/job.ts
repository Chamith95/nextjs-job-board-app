export enum JobType {
  FULL_TIME = 'full-time',
  PART_TIME = 'part-time',
  CONTRACT = 'contract',
  INTERNSHIP = 'internship',
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  jobType: JobType;
  description: string;
  requirements?: string;
  salary?: string;
  postedAt: string;
}

export interface JobFormData {
  title: string;
  company: string;
  location: string;
  jobType: JobType;
  description: string;
  requirements?: string;
  salary?: string;
}

export interface JobFilters {
  jobType?: JobType;
  location?: string;
  company?: string;
}
